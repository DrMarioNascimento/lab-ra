import {startServer} from './server.mjs'
import {chromium} from 'playwright-core'
import binary from '@sparticuz/chromium'
import {doc,getDoc,collection,addDoc,serverTimestamp} from 'firebase/firestore'
import {mkdir,writeFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
import {QUESTIONS} from '../questions.js'

const reportPath=new URL('./teacher-report.json',import.meta.url)
const shotDir=new URL('./teacher-screenshots/',import.meta.url)
await mkdir(shotDir,{recursive:true})
const criteria=[
 'Comandos principais e estado presentes em entrada, espera, pergunta, explicação, etapa e final.',
 'Sem rolagem horizontal nas larguras-alvo da sessão.',
 'Botões e controles principais visíveis com área mínima de44×44px.',
 'Transições de iniciar, pausar, retomar e avançar são confirmadas no estado e na tela.',
 'Editar configuração, abrir retirada e abrir encerramento não executam a ação antes de confirmar.',
 'Recarga e retomada do painel conservam equipes, decisões e fase; retomada pausa a partida.',
 'Balanço docente corresponde ao livro de envios do ensaio; erro e omissão separados.',
 'Duplo acionamento da confirmação de avanço produz uma única transição.',
 'Balanço e histórico permanecem acessíveis após recarga final.',
 'Salas independentes preservam seu próprio estado enquanto outras sessões são conduzidas.'
]
const service=await startServer(8881)
const browser=await chromium.launch({headless:true,executablePath:await binary.executablePath(),args:binary.args})
const sessions=[],errors=[],snapshots=new Map()
const read=async code=>{let result;await service.testEnv.withSecurityRulesDisabled(async context=>{result=JSON.parse((await getDoc(doc(context.firestore(),'salas/'+code+'/kv/chave'))).data().j)});return result}
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms))
const until=async (condition,label,limit=25000)=>{const begin=Date.now();while(Date.now()-begin<limit){if(await condition())return;await sleep(60)}throw Error('Timeout: '+label)}
const click=(p,action)=>p.locator('[data-do="'+action+'"]').first().click()
async function dimensions(p){
 return p.evaluate(()=>({viewport:innerWidth,scroll:document.documentElement.scrollWidth,controls:[...document.querySelectorAll('button,input:not([type=hidden]),select')].filter(e=>e.offsetParent&&!e.disabled).map(e=>({name:e.getAttribute('aria-label')||e.textContent||e.id,width:e.getBoundingClientRect().width,height:e.getBoundingClientRect().height}))}))
}
async function inspect(p,session,phase){
 const d=await dimensions(p)
 const widthOkay=d.scroll<=d.viewport+.5,small=d.controls.filter(c=>c.width<43.9||c.height<43.9)
 session.evidence.push({phase,width:d.viewport,scroll:d.scroll,controls:d.controls.length,small})
 assert.ok(widthOkay,'overflow docente '+phase+' '+JSON.stringify(d))
 assert.equal(small.length,0,'controle docente <44px '+phase+' '+JSON.stringify(small))
}
const createContext=async width=>{
 const ctx=await browser.newContext({viewport:{width,height:width<600?844:900},deviceScaleFactor:1})
 const p=await ctx.newPage();p.setDefaultTimeout(20000);p.on('pageerror',e=>errors.push(e.message))
 return {ctx,p}
}
async function restore(p,code){
 await p.reload();await click(p,'teacher');await p.locator('#resume-code').fill(code)
 await p.locator('#resume button').click()
}
async function send(db,uid,code,message){
 await addDoc(collection(db,'salas/'+code+'/pedidos'),{uid,tipo:message.cmd==='enter'?'entrar':'aluno',j:JSON.stringify(message),em:serverTimestamp()})
}
let activePage=null
try{
 for(let index=0;index<10;index++){
  const width=[320,390,430,1280,1360][index%5],{ctx,p}=await createContext(width);activePage=p
  const session={profile:index+1,width,code:null,criteria:Array(10).fill(null),evidence:[],ledger:[],errors:[]}
  sessions.push(session)
  await p.goto(service.url)
  await click(p,'teacher');await p.getByRole('heading',{name:'Prepare o campeonato',exact:true}).waitFor()
  await p.locator('#seats').fill('4');await p.locator('#seats').dispatchEvent('change')
  await p.locator('#teams').selectOption('4');await p.locator('#questions').selectOption('2');await p.locator('#sec').selectOption('90')
  await inspect(p,session,'preparação')
  assert.equal(new URL(p.url()).searchParams.has('professor'),false,'editar parâmetros não cria sala')
  await p.locator('#setup>button').click();await p.getByRole('button',{name:'Sortear equipes',exact:true}).waitFor()
  const code=new URL(p.url()).searchParams.get('professor');session.code=code
  assert.ok(code,'código efetivamente criado pela interface')
  const students=[]
  for(let j=0;j<4;j++){
   const uid='teacher-check-'+index+'-'+j,db=service.testEnv.authenticatedContext(uid).firestore()
   students.push({uid,db})
   await send(db,uid,code,{cmd:'enter',name:'Equipe '+(j+1),icon:j})
  }
  await until(async()=>Object.keys((await read(code)).people).length===4,'4 inscrições docente '+index)
  await inspect(p,session,'espera')
  assert.equal(await p.locator('.qr').count(),1,'convite visível na espera')
  await click(p,'draw');await until(async()=>(await read(code)).assigned,'sorteio '+index)
  await click(p,'remove');await p.getByRole('heading',{name:'Retirar da sessão?',exact:true}).waitFor()
  assert.ok(Object.values((await read(code)).people).every(person=>!person.out),'abrir modal não retira')
  await inspect(p,session,'confirmação de retirada');await click(p,'close')
  await click(p,'finish');await p.getByRole('heading',{name:'Encerrar a sala?',exact:true}).waitFor()
  assert.equal((await read(code)).phase,'lobby','abrir modal não encerra')
  await click(p,'close');session.criteria[4]=1
  const teams=Object.values((await read(code)).people).map(person=>person.team)
  await click(p,'start');await until(async()=>(await read(code)).phase==='question','início')
  await p.locator('.question-title').waitFor()
  assert.deepEqual(Object.values((await read(code)).people).map(person=>person.team),teams,'início conserva sorteio')
  let state,questionNumber=0,seq
  while((state=await read(code)).phase!=='end'){
   seq=state.seq
   if(state.phase==='question'){
    questionNumber++
    const q=QUESTIONS[state.current.index],rightText=q.options[q.correct]
    await p.getByRole('heading',{name:q.prompt,exact:true}).waitFor();await inspect(p,session,'pergunta '+questionNumber)
    assert.equal(await p.locator('[data-do="pause"],[data-do="next"],[data-do="room"]').count(),3,'professor mantém comandos')
    const shown=await p.locator('.options .option').allTextContents(),correct=shown.findIndex(text=>text.includes(rightText))
    assert.ok(correct>=0,'questão real renderizada corresponde ao estado')
    const entries=[]
    for(let j=0;j<4;j++){
     if(questionNumber===2&&j===3){entries.push({student:j,missing:true,hit:false});continue}
     const pick=questionNumber===1&&j===0?(correct+1)%4:correct
     await send(students[j].db,students[j].uid,code,{cmd:'pick',key:state.current.key,pick})
     entries.push({student:j,missing:false,hit:pick===correct})
    }
    session.ledger.push({key:state.current.key,entries})
    await until(async()=>Object.values((await read(code)).people).filter(person=>person.log[state.current.key]).length===entries.filter(e=>!e.missing).length,'confirmação dos envios')
    if(questionNumber===1){
     const before=await read(code)
     await click(p,'pause');await until(async()=>(await read(code)).paused,'pausa explícita')
     await p.locator('[data-do="resume"]').waitFor()
     await click(p,'resume');await until(async()=>!(await read(code)).paused,'retomada explícita')
     await restore(p,code)
     await p.locator('[data-do="resume"]').waitFor()
     const restored=await read(code)
     assert.ok(restored.paused,'retomada após recarga pausa')
     assert.equal(restored.phase,before.phase,'fase preservada')
     assert.equal(restored.current.key,before.current.key,'questão preservada')
     assert.deepEqual(Object.values(restored.people).map(person=>({team:person.team,log:person.log})),Object.values(before.people).map(person=>({team:person.team,log:person.log})),'decisões/equipes preservadas')
     await inspect(p,session,'retomada após recarga');session.criteria[5]=1
     await click(p,'resume');await until(async()=>!(await read(code)).paused,'retoma após recarga')
    }
    const before=await read(code)
    await click(p,'next');await p.getByRole('heading',{name:'Encerrar as respostas?',exact:true}).waitFor()
    assert.equal((await read(code)).phase,'question','abrir confirmação de avanço não fecha')
    await p.locator('[data-do="nextConfirmed"]').evaluate(el=>{el.click();el.click()})
    await until(async()=>(await read(code)).phase==='feedback','devolutiva')
    const after=await read(code)
    assert.equal(after.seq,before.seq+1,'duplo acionamento só avança uma vez')
    assert.equal(after.done.length,before.done.length+1,'uma questão encerrada uma única vez');session.criteria[7]=1
    await p.locator('.explanation').waitFor()
   }else if(state.phase==='feedback'){
    await p.locator('.explanation').waitFor();await inspect(p,session,'explicação '+questionNumber)
    await click(p,'next');await until(async()=>(await read(code)).seq!==seq,'avanço da explicação')
   }else if(state.phase==='stage'){
    await p.getByRole('heading',{name:'O campeonato continua',exact:true}).waitFor();await inspect(p,session,'intervalo das etapas')
    await click(p,'next');await until(async()=>(await read(code)).seq!==seq,'próxima etapa')
   }else throw Error('Fase não prevista no ensaio docente: '+state.phase)
  }
  await p.locator('[data-do="csv"]').waitFor()
  await inspect(p,session,'balanço final')
  const expected={questions:session.ledger.length,hits:session.ledger.reduce((sum,q)=>sum+q.entries.filter(e=>e.hit).length,0),sent:session.ledger.reduce((sum,q)=>sum+q.entries.filter(e=>!e.missing).length,0),missing:session.ledger.reduce((sum,q)=>sum+q.entries.filter(e=>e.missing).length,0)}
  const metrics=await p.locator('.metric strong').allTextContents()
  assert.deepEqual(metrics.map(text=>text.trim()),[String(expected.questions),expected.hits+' / '+expected.sent,String(expected.missing)],'balanço coerente com os envios programados')
  session.expected=expected;session.criteria[6]=1
  await p.locator('[data-do="tab"][data-key="review"]').click()
  assert.equal(await p.locator('.details-list details').count(),expected.questions,'histórico completo após fechamento')
  await restore(p,code);await p.locator('[data-do="csv"]').waitFor()
  assert.deepEqual(await read(code),state,'recarga final não modifica sessão')
  await p.locator('[data-do="tab"][data-key="review"]').click()
  assert.equal(await p.locator('.details-list details').count(),expected.questions,'histórico completo após recarga final')
  await inspect(p,session,'histórico final após recarga');session.criteria[8]=1
  session.criteria[0]=1;session.criteria[1]=1;session.criteria[2]=1;session.criteria[3]=1
  if(index<3||index===9)await p.screenshot({path:fileURLToPath(new URL('docente-'+(index+1)+'-'+width+'.png',shotDir)),fullPage:true})
  snapshots.set(code,JSON.stringify(await read(code)))
  for(const [other,saved]of snapshots)assert.equal(JSON.stringify(await read(other)),saved,'sessão independente preservada '+other)
  await ctx.close();activePage=null
  console.log(JSON.stringify({progress:index+1,code,width,questions:expected.questions,criteria:session.criteria}))
 }
 // Reabrir uma sala anterior depois da décima também não deve modificar as demais.
 const {ctx,p}=await createContext(1280);activePage=p
 await p.goto(service.url+'?professor='+sessions[0].code);await click(p,'teacher')
 await p.locator('#resume-code').fill(sessions[0].code);await p.locator('#resume button').click();await p.locator('[data-do="csv"]').waitFor()
 for(const [code,saved]of snapshots)assert.equal(JSON.stringify(await read(code)),saved,'isolamento após retomada cruzada '+code)
 await ctx.close();activePage=null
 for(const session of sessions){session.criteria[9]=1;session.score=session.criteria.reduce((a,b)=>a+b,0)}
 assert.equal(errors.length,0,'sem exceções JavaScript na interface docente')
 const average=sessions.reduce((sum,session)=>sum+session.score,0)/sessions.length
 const report={ok:true,role:'Professor que conduz e não joga',scope:'Chromium headless; UI real + transporte Firestore/Auth emulado com regras existentes; quatro estudantes SDK por sessão; sem pessoas reais ou aparelhos físicos',criteria,sessions,average,threshold:9,passed:average>9,errors}
 await writeFile(reportPath,JSON.stringify(report,null,2))
 console.log(JSON.stringify({ok:true,sessions:sessions.length,scores:sessions.map(s=>s.score),average,errors}))
}catch(error){
 if(activePage)await activePage.screenshot({path:fileURLToPath(new URL('falha-docente.png',shotDir)),fullPage:true}).catch(()=>{})
 await writeFile(reportPath,JSON.stringify({ok:false,message:error.message,criteria,sessions,errors},null,2))
 console.error(error);process.exitCode=1
}finally{await browser.close();await service.close()}
