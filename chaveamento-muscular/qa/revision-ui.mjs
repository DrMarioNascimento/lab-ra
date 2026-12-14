import {startServer} from './server.mjs'
import {chromium} from 'playwright-core'
import binary from '@sparticuz/chromium'
import {doc,getDoc} from 'firebase/firestore'
import {mkdir,writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import * as E from '../engine.js'
import {QUESTIONS} from '../questions.js'

// Focused 1.1 browser scenario. Only the local QA server changes Firebase
// endpoints and Google popup credentials; app.js and its UI are exercised intact.
const service=await startServer()
const browser=await chromium.launch({headless:true,executablePath:await binary.executablePath(),args:binary.args})
const directory='screenshots/revision'
await mkdir(directory,{recursive:true})
const errors=[],checks=[],players=[],finals=new Map()
let host,screen,code,state,questions=0,steps=0,repescagemCaptured=false,eliminatedCaptured=false
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms))
const check=(name,value,detail)=>{assert.ok(value,name+(detail?' '+JSON.stringify(detail):''));checks.push({name,passed:true,...(detail?{detail}:{})})}
const page=async(width=390,height=844)=>{
 const ctx=await browser.newContext({viewport:{width,height},deviceScaleFactor:1})
 const p=await ctx.newPage();p.setDefaultTimeout(25000);p.on('pageerror',e=>errors.push(e.message))
 return {ctx,p}
}
async function batch(items,action,concurrency=5){
 let next=0
 await Promise.all(Array.from({length:Math.min(concurrency,items.length)},async()=>{while(next<items.length){const index=next++;await action(items[index],index)}}))
}
async function read(){
 let result
 await service.testEnv.withSecurityRulesDisabled(async ctx=>{result=JSON.parse((await getDoc(doc(ctx.firestore(),'salas/'+code+'/kv/chave'))).data().j)})
 return result
}
async function until(test,label,timeout=25000){
 const start=Date.now()
 while(!(await test())){if(Date.now()-start>timeout)throw Error('Timeout '+label);await sleep(60)}
}
const click=(p,action)=>p.locator('[data-do="'+action+'"]').first().click()
const capture=(p,name)=>p.screenshot({path:directory+'/'+name+'.png',fullPage:true})
async function restoreHost(){
 await host.p.reload()
 await click(host.p,'teacher')
 await host.p.locator('#resume-code').fill(code)
 await host.p.locator('#resume button').click()
}
async function layout(p,name){
 const result=await p.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,small:[...document.querySelectorAll('button,input,select')].filter(e=>e.offsetParent&&!e.disabled).map(e=>({name:e.textContent?.trim().slice(0,40)||e.id,width:e.getBoundingClientRect().width,height:e.getBoundingClientRect().height})).filter(r=>r.width<43.9||r.height<43.9)}))
 check(name+' sem transbordamento horizontal',result.scroll<=result.width,result)
 check(name+' controles de pelo menos 44 px',!result.small.length,result.small)
}
function choice(s){
 const q=E.question(s),original=QUESTIONS.find(item=>item.id===q.id),right=q.options.indexOf(original.options[original.correct]),wrong=(right+1)%4
 assert.notEqual(right,-1)
 const alive=s.teams.filter(t=>!t.eliminated),winners=new Set()
 for(const match of s.matches.filter(m=>m.a&&m.b)){
  const a=s.teams.find(t=>t.id===match.a),b=s.teams.find(t=>t.id===match.b)
  const winner=alive.length===2&&a.losses!==b.losses?(a.losses>b.losses?match.a:match.b):match.a
  winners.add(winner)
  if(alive.length===2)finals.set(s.stage,{stage:s.stage,label:E.stageLabel(s),losses:[a.losses,b.losses],selectedWinner:winner})
 }
 return person=>winners.has(person.team)?right:wrong
}
async function next(s){
 await click(host.p,'next')
 if(s.phase==='question'){
  await host.p.getByRole('heading',{name:'Encerrar as respostas?',exact:true}).waitFor()
  await click(host.p,'nextConfirmed')
 }
 await until(async()=>(await read()).seq!==s.seq,'transição '+s.phase)
}

try{
 assert.equal(E.VERSION,'1.1.0')
 host=await page(320,844)
 await host.p.goto(service.url)
 await click(host.p,'teacher')
 await host.p.getByRole('heading',{name:'Prepare o campeonato'}).waitFor()
 check('configuração padrão: 35 vagas, tamanho 5 e repescagem',await host.p.locator('#seats').inputValue()==='35'&&await host.p.locator('#team-size').inputValue()==='5'&&await host.p.locator('#format').inputValue()==='repechage')
 await layout(host.p,'configuração 320')
 await capture(host.p,'configuracao-320')
 await host.p.locator('#seats').fill('40')
 await host.p.locator('#team-size').fill('4')
 await host.p.locator('#team-size').dispatchEvent('input')
 check('configuração permite tamanho 4',await host.p.locator('#team-size').inputValue()==='4')
 await host.p.locator('#team-size').fill('6')
 await host.p.locator('#team-size').dispatchEvent('input')
 check('configuração permite tamanho 6',await host.p.locator('#team-size').inputValue()==='6')
 await host.p.locator('#team-size').fill('5')
 await host.p.locator('#questions').selectOption('2')
 await host.p.locator('#sec').selectOption('90')
 await host.p.locator('#setup>button').click()
 await host.p.getByRole('button',{name:'Sortear equipes',exact:true}).waitFor()
 code=new URL(host.p.url()).searchParams.get('professor')
 state=await read()
 check('sala preserva configuração escolhida',state.cfg.seats===40&&state.cfg.teamSize===5&&state.cfg.format==='repechage'&&state.cfg.sec===90)
 screen=await page(1600,900)
 await screen.p.goto(service.url+'?telao='+code)
 await screen.p.locator('.digits').waitFor()
 await batch(Array.from({length:35},(_,i)=>i),async i=>{
  const p=await page(i%2?390:320,844);players[i]=p;p.name='Aluno '+(i+1)
  await p.p.goto(service.url+'?sala='+code)
  await p.p.locator('#nickname').fill(p.name)
  await p.p.locator('[data-do="icon"][data-key="'+i%16+'"]').click()
  await p.p.locator('#identity>button').click()
  await p.p.getByRole('heading',{name:'Você entrou!',exact:true}).waitFor()
 })
 await until(async()=>Object.keys((await read()).people).length===35,'35 alunos reais')
 for(const size of [4,6,5]){
  await host.p.locator('#lobby-team-size').fill(String(size))
  await click(host.p,'formation')
  await until(async()=>(await read()).cfg.teamSize===size,'tamanho '+size)
  state=await read()
  check('formação '+size+' usa 35 presentes e não 40 vagas',state.teams.length===Math.ceil(35/size)&&!state.assigned,{teams:state.teams.length,seats:state.cfg.seats,present:Object.keys(state.people).length})
 }
 await click(host.p,'draw')
 await until(async()=>(await read()).assigned,'sorteio de sete equipes')
 state=await read()
 check('sete equipes com cinco integrantes',state.teams.length===7&&state.teams.every(t=>t.members.length===5))
 await host.p.locator('#lobby-team-size').fill('6')
 await click(host.p,'formation')
 await host.p.getByRole('heading',{name:'Alterar o tamanho das equipes?',exact:true}).waitFor()
 check('alterar formação sorteada aguarda confirmação',(await read()).cfg.teamSize===5)
 await click(host.p,'formationConfirmed')
 await until(async()=>(await read()).cfg.teamSize===6,'alteração confirmada')
 check('alterar tamanho exige novo sorteio',!(await read()).assigned&&await host.p.locator('[data-do="start"]').isDisabled())
 await host.p.locator('#lobby-team-size').fill('5')
 await click(host.p,'formation')
 await until(async()=>(await read()).cfg.teamSize===5,'restaurar cinco')
 await click(host.p,'draw')
 await host.p.getByRole('heading',{name:'Sortear novamente?',exact:true}).waitFor()
 await click(host.p,'redraw')
 await until(async()=>(await read()).assigned,'sorteio definitivo')
 state=await read()
 const assignments=Object.fromEntries(Object.entries(state.people).map(([id,p])=>[id,p.team]))
 await host.p.locator('details[data-key="team-overview"]').evaluate(el=>el.open=true)
 await layout(host.p,'sala 320')
 await capture(host.p,'lobby-formacao-320')
 await host.p.setViewportSize({width:1360,height:900})
 await click(host.p,'start')
 await until(async()=>(await read()).phase==='question','início')
 state=await read()
 assert.deepEqual(Object.fromEntries(Object.entries(state.people).map(([id,p])=>[id,p.team])),assignments)
 check('início mantém exatamente o sorteio revisado',true)
 console.log('35 participantes conectados; configuração e sorteio aprovados.')

 while((state=await read()).phase!=='end'){
  if(++steps>120)throw Error('Campeonato excedeu limite de transições previsto.')
  if(state.phase==='question'){
   questions++
   const current=state.current.key,q=E.question(state),active=E.project(state).playingTeams,pick=choice(state)
   const roster=Object.values(state.people)
   const observers=players.filter(p=>!active.includes(roster.find(x=>x.name===p.name).team))
   await batch(players,async p=>{
    await p.p.waitForFunction(prompt=>document.querySelector('.question-title')?.textContent===prompt,q.prompt)
    const person=roster.find(x=>x.name===p.name)
    if(!active.includes(person.team)){
     await p.p.locator('.spectator').waitFor()
     check('observador sem envio '+current+' '+p.name,await p.p.locator('[data-do="pick"],[data-do="confirm"],[data-do="reaction"]').count()===0)
    }else{
     await p.p.locator('[data-do="pick"][data-key="'+pick(person)+'"]').click()
     await click(p.p,'confirm')
     await p.p.getByText('✓ Resposta confirmada. Aguarde a explicação.',{exact:true}).waitFor()
    }
   })
   await until(async()=>Object.values((await read()).people).filter(p=>active.includes(p.team)).every(p=>p.log[current]),'respostas '+current)
   if(questions===1){
    check('primeira rodada: 30 respondem e cinco aguardam',observers.length===5)
    const observer=observers[0]
    await observer.p.setViewportSize({width:320,height:844})
    await layout(observer.p,'observador 320')
    await capture(observer.p,'observador-320')
    await observer.p.reload()
    await observer.p.locator('.spectator').waitFor()
    check('observador recarrega sem receber controles',await observer.p.locator('[data-do="pick"],[data-do="confirm"]').count()===0)
    const answering=players.find(p=>!observers.includes(p))
    await answering.p.reload()
    await answering.p.getByText('✓ Resposta confirmada. Aguarde a explicação.',{exact:true}).waitFor()
    check('resposta confirmada sobrevive à recarga',await answering.p.locator('[data-do="confirm"]').count()===0)
    const before=await read(),logs=Object.values(before.people).map(p=>p.log)
    await restoreHost()
    await until(async()=>(await read()).paused,'retomada docente pausada')
    await host.p.locator('[data-do="resume"]').waitFor()
    assert.deepEqual(Object.values((await read()).people).map(p=>p.log),logs)
    check('retomada docente preserva equipe, questão e respostas',true)
    await click(host.p,'resume')
    await until(async()=>!(await read()).paused,'retomar docente')
   }
   const eliminated=observers.find(p=>state.teams.find(t=>t.id===roster.find(x=>x.name===p.name).team).eliminated)
   if(eliminated&&!eliminatedCaptured){
    await eliminated.p.setViewportSize({width:320,height:844})
    await layout(eliminated.p,'eliminado observando 320')
    await capture(eliminated.p,'segunda-derrota-320')
    eliminatedCaptured=true
   }
   if(finals.size===2&&[...finals.values()].at(-1).stage===state.stage&&state.q===0){
    const finalist=players.find(p=>active.includes(roster.find(x=>x.name===p.name).team))
    await finalist.p.setViewportSize({width:390,height:844})
    await layout(finalist.p,'final adicional 390')
    await capture(finalist.p,'final-adicional-390')
   }
   await next(await read())
   const finished=await read(),statistics=E.stats(finished).find(row=>row.key===current)
   check('só participantes em disputa contam '+current,statistics.total===roster.filter(p=>active.includes(p.team)).length&&statistics.missing===0,statistics.total)
  }else if(state.phase==='feedback'){
   await host.p.locator('.explanation').waitFor()
   await next(state)
  }else if(state.phase==='stage'){
   if(!repescagemCaptured){
    const team=state.teams.find(t=>t.losses===1&&!t.eliminated)
    if(team){
     const name=Object.values(state.people).find(p=>p.team===team.id).name,p=players.find(p=>p.name===name)
     await p.p.getByRole('heading',{name:'O campeonato continua',exact:true}).waitFor()
     await p.p.setViewportSize({width:390,height:844})
     await p.p.locator('details[data-key="team-overview"]').evaluate(el=>el.open=true)
     await layout(p.p,'repescagem 390')
     await capture(p.p,'repescagem-390')
     repescagemCaptured=true
    }
   }
   await next(state)
  }else throw Error('Fase inesperada '+state.phase)
 }
 check('repescagem exibida após a primeira derrota',repescagemCaptured)
 check('segunda derrota converte equipe em observadora',eliminatedCaptured)
 check('vitória da repescagem provoca final adicional',finals.size===2&&[...finals.values()].at(-1).losses.every(loss=>loss===1),[...finals.values()])
 check('sete equipes classificadas e um campeão',Object.keys(state.placements).length===7&&Object.values(state.placements).filter(p=>p===1).length===1)
 const coverage=[]
 for(const person of Object.values(state.people)){
  const personal=E.personal(state,person),expected=state.questions.filter(q=>state.done.includes(q.key)&&q.activeTeams.includes(person.team)).length
  check('histórico só de oportunidades reais '+person.name,personal.total===expected&&personal.missing===0)
  coverage.push({name:person.name,team:person.team,opportunities:personal.total,answered:personal.answered,missing:personal.missing})
 }
 const champion=state.teams.find(t=>state.placements[t.id]===1)
 const shortest=[...Object.values(state.people)].sort((a,b)=>E.personal(state,a).total-E.personal(state,b).total)[0]
 const examples=[players.find(p=>p.name===Object.values(state.people).find(person=>person.team===champion.id).name),players.find(p=>p.name===shortest.name)]
 for(const p of examples){
  const personal=E.personal(state,Object.values(state.people).find(person=>person.name===p.name))
  await p.p.locator('[data-do="tab"][data-key="review"]').waitFor()
  await p.p.locator('[data-do="tab"][data-key="review"]').click()
  check('balanço individual exclui observação '+p.name,await p.p.locator('.review-item').count()===personal.total)
  await p.p.reload()
  await p.p.locator('[data-do="tab"][data-key="review"]').waitFor()
  await p.p.locator('[data-do="tab"][data-key="review"]').click()
  check('balanço recuperável '+p.name,await p.p.locator('.review-item').count()===personal.total)
 }
 await examples[0].p.setViewportSize({width:390,height:844})
 await examples[0].p.locator('[data-do="tab"][data-key="summary"]').click()
 await layout(examples[0].p,'resultado 390')
 await capture(examples[0].p,'resultado-390')
 await screen.p.locator('[data-do="tab"][data-key="bracket"]').waitFor()
 check('telão permanece sem controles docentes',await screen.p.locator('[data-do="room"],[data-do="pause"],[data-do="next"]').count()===0)
 await restoreHost()
 await host.p.locator('[data-do="csv"]').waitFor()
 check('fechamento docente recuperável',(await read()).phase==='end')
 check('nenhuma exceção JavaScript',errors.length===0,errors)
 const report={ok:true,version:E.VERSION,scope:'Browser 1.1, app.js real, SDK 11.10.0 real, Firestore/Auth emulators and unchanged reference rules',roles:{participants:35,teachers:1,projection:1},capacity:40,requestedTeamSize:5,teams:state.teams.length,format:state.cfg.format,questions,rounds:state.stage+1,grandFinals:[...finals.values()],placements:state.placements,coverage,checks:checks.length,details:checks,errors}
 await writeFile('revision-ui-report.json',JSON.stringify(report,null,2)+'\n')
 console.log(JSON.stringify({ok:true,questions,rounds:state.stage+1,checks:checks.length,errors}))
}catch(error){
 console.error(error)
 for(const [name,p] of [['host',host?.p],['player',players[0]?.p]])if(p)await capture(p,'falha-'+name).catch(()=>{})
 await writeFile('revision-ui-failure.json',JSON.stringify({error:error.message,checks,errors},null,2)+'\n')
 process.exitCode=1
}finally{
 await browser.close()
 await service.close()
}
