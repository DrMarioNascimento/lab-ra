import {startServer} from './server.mjs'
import {chromium} from 'playwright-core'
import binary from '@sparticuz/chromium'
import {doc,getDoc} from 'firebase/firestore'
import {mkdir,writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import * as E from '../engine.js'
const service=await startServer()
const browser=await chromium.launch({headless:true,executablePath:await binary.executablePath(),args:binary.args})
await mkdir('screenshots',{recursive:true})
const errors=[],checks=[]
const check=(name,value,detail)=>{assert.ok(value,name+' '+(detail??''));checks.push({name,passed:true,detail})}
const setupPage=async(width=1360,height=900)=>{const ctx=await browser.newContext({viewport:{width,height},deviceScaleFactor:1});const p=await ctx.newPage();p.on('pageerror',e=>errors.push(e.message));return {ctx,p}}
const read=async c=>{let result;await service.testEnv.withSecurityRulesDisabled(async x=>{result=JSON.parse((await getDoc(doc(x.firestore(),'salas/'+c+'/kv/chave'))).data().j)});return result}
const until=async(fn,msg)=>{const t=Date.now();while(Date.now()-t<20000){if(await fn())return;await new Promise(r=>setTimeout(r,70))}throw Error('Timeout '+msg)}
const click=async(p,action)=>p.locator('[data-do="'+action+'"]').first().click()
const layout=async p=>p.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,buttons:[...document.querySelectorAll('button')].filter(e=>e.offsetParent&&!e.disabled).map(e=>({name:e.innerText,rect:e.getBoundingClientRect().toJSON()}))}))
let host,players=[],screen,code
try{
 host=await setupPage()
 await host.p.goto(service.url)
 await click(host.p,'teacher')
 await host.p.getByRole('heading',{name:'Prepare o campeonato'}).waitFor()
 await host.p.locator('#seats').fill('10')
 await host.p.locator('#teams').selectOption(process.env.CHAVE_TEAMS||'4')
 await host.p.locator('#questions').selectOption('2')
 await host.p.locator('#sec').selectOption('90')
 await host.p.locator('#setup>button').click()
 await host.p.getByRole('button',{name:'Sortear equipes',exact:true}).waitFor()
 code=new URL(host.p.url()).searchParams.get('professor')
 let s=await read(code)
 check('config preserva perguntas',s.cfg.questions===2,s.cfg)
 check('config preserva prazo',s.cfg.sec===90)
 check('QR automaticamente visível',await host.p.locator('.qr').count()===1)
 screen=await setupPage(1600,900)
 await screen.p.goto(service.url+'?telao='+code)
 await screen.p.locator('.digits').waitFor()
 for(let i=0;i<10;i++){
  const sizes=[[320,568],[390,844],[430,932],[360,740],[412,915]]
  const p=await setupPage(...sizes[i%sizes.length]);players.push(p)
  await p.p.goto(service.url+'?sala='+code)
  await p.p.locator('#nickname').fill('Aluno '+(i+1))
  await p.p.locator('[data-do="icon"][data-key="'+i+'"]').click()
  await p.p.locator('#identity>button').click()
  await p.p.getByRole('heading',{name:'Você entrou!'}).waitFor()
  const l=await layout(p.p);check('entrada sem overflow '+i,l.scroll<=l.width)
 }
 await until(async()=>Object.keys((await read(code)).people).length===10,'10 alunos')
 await click(host.p,'draw')
 await until(async()=>(await read(code)).assigned,'sorteio')
 await click(host.p,'start')
 await players[0].p.locator('[data-do="pick"]').first().waitFor()
 await host.p.screenshot({path:'screenshots/professor-questao.png',fullPage:true})
 await screen.p.screenshot({path:'screenshots/telao-questao.png',fullPage:true})
 const selections={}
 let rounds=0
 while((s=await read(code)).phase!=='end'){
  const seq=s.seq
  if(s.phase==='question'){
   rounds++
   for(let i=0;i<players.length;i++){
    const p=players[i].p;await p.locator('[data-do="pick"]').first().waitFor()
    const l=await layout(p);check('questão sem overflow '+rounds+'.'+i,l.scroll<=l.width)
    check('alvos >=44 '+rounds+'.'+i,l.buttons.every(b=>b.rect.height>=43.9&&b.rect.width>=43.9))
    const pick=(i+rounds)%4
    const before=Object.values((await read(code)).people).filter(p=>p.log[s.current.key]).length
    await p.locator('[data-do="pick"][data-key="'+pick+'"]').click()
    const after=Object.values((await read(code)).people).filter(p=>p.log[s.current.key]).length
    check('rascunho não envia '+rounds+'.'+i,before===after)
    if(rounds===1){await p.screenshot({path:'screenshots/aluno-'+i+'-selecao.png',fullPage:true})}
    await click(p,'confirm')
    await p.getByText('✓ Resposta confirmada. Aguarde a explicação.',{exact:true}).waitFor()
    selections[i]=pick
    if(rounds===1){
     await p.reload()
     await p.getByText('✓ Resposta confirmada. Aguarde a explicação.',{exact:true}).waitFor()
     check('recarga preserva '+i,await p.locator('[data-do="confirm"]').count()===0)
    }
   }
   await click(host.p,'pause')
   await until(async()=>(await read(code)).paused,'pausa')
   const snap=await read(code)
   await click(host.p,'resume')
   await until(async()=>!(await read(code)).paused,'retoma')
   check('pausa conserva envios '+rounds,JSON.stringify(Object.values(snap.people).map(p=>p.log))===JSON.stringify(Object.values((await read(code)).people).map(p=>p.log)))
   await click(host.p,'next')
   await host.p.getByRole('heading',{name:'Encerrar as respostas?'}).waitFor()
   check('avanço exige confirmação '+rounds,(await read(code)).phase==='question')
   await click(host.p,'nextConfirmed')
   await until(async()=>(await read(code)).phase==='feedback','feedback')
  }else if(s.phase==='feedback'){
   for(let i=0;i<players.length;i++){const player=Object.values(s.people).find(p=>p.name==='Aluno '+(i+1));const rec=E.record(s,player,s.current.key);await players[i].p.locator('.explanation').waitFor();await players[i].p.getByText(rec.hit?'Você acertou':'Vamos rever o mecanismo',{exact:true}).waitFor();check('devolutiva corresponde à escolha '+rounds+'.'+i,(await players[i].p.locator('.explanation').innerText()).includes(rec.explanation))}
   if(rounds===1)await players[0].p.screenshot({path:'screenshots/aluno-feedback.png',fullPage:true})
   await click(host.p,'next')
   await until(async()=>(await read(code)).seq!==seq,'próxima')
  }else if(s.phase==='stage'){
   await click(host.p,'next');await until(async()=>(await read(code)).seq!==seq,'próxima etapa')
  }else throw Error('Fase inesperada '+s.phase)
 }
 for(let i=0;i<players.length;i++){
  const p=players[i].p;await p.locator('[data-do="tab"][data-key="review"]').waitFor()
  await click(p,'tab')
  await p.locator('[data-do="tab"][data-key="review"]').click()
  await p.locator('.review-item').first().waitFor()
  const n=await p.locator('.review-item').count()
  check('histórico completo '+i,n===s.done.length)
  await p.reload();await p.locator('[data-do="tab"][data-key="review"]').waitFor()
  await p.locator('[data-do="tab"][data-key="review"]').click()
  check('fim recarregável '+i,await p.locator('.review-item').count()===n)
 }
 await host.p.screenshot({path:'screenshots/professor-final.png',fullPage:true})
 await players[1].p.screenshot({path:'screenshots/aluno-final.png',fullPage:true})
 check('classificação completa',E.rank(s).every(r=>Number.isInteger(r.place)))
 check('projeção sem controle docente',await screen.p.locator('[data-do="room"],[data-do="pause"],[data-do="next"]').count()===0)
 const downloadPromise=host.p.waitForEvent('download');await click(host.p,'csv');const download=await downloadPromise
 check('CSV baixado',download.suggestedFilename().endsWith('.csv'))
 check('sem exceções',errors.length===0,errors)
 const report={ok:true,code,roles:{participants:10,teachers:1,projection:1},rounds,checks:checks.length,errors,details:checks}
 await writeFile('ui-report.json',JSON.stringify(report,null,2));console.log(JSON.stringify({ok:true,rounds,checks:checks.length,errors}))
} catch(e){console.error(e);for(const [name,p] of [['host',host?.p],['player',players[0]?.p]])if(p)await p.screenshot({path:'screenshots/falha-'+name+'.png',fullPage:true});await writeFile('ui-failure.json',JSON.stringify({message:e.message,checks,errors},null,2));process.exitCode=1}
finally{await browser.close();await service.close()}

