import {startServer} from './server.mjs'
import {chromium} from 'playwright-core'
import binary from '@sparticuz/chromium'
import {doc,getDoc} from 'firebase/firestore'
import {writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import * as E from '../engine.js'
const srv=await startServer(8878),browser=await chromium.launch({headless:true,executablePath:await binary.executablePath(),args:binary.args})
const errors=[],checks=[],contexts=[]
const check=(n,v)=>{assert.ok(v,n);checks.push(n)}
const page=async(w=1366,h=900)=>{const c=await browser.newContext({viewport:{width:w,height:h}});contexts.push(c);const p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));return p}
const read=async code=>{let s;await srv.testEnv.withSecurityRulesDisabled(async c=>{s=JSON.parse((await getDoc(doc(c.firestore(),'salas/'+code+'/kv/chave'))).data().j)});return s}
const until=async(f,name,timeout=20000)=>{let t=Date.now();while(Date.now()-t<timeout){if(await f())return;await new Promise(r=>setTimeout(r,60))}throw Error('Timeout '+name)}
const click=(p,a)=>p.locator('[data-do="'+a+'"]').first().click()
let hp,ps=[],code
try{
 hp=await page();await hp.goto(srv.url);await click(hp,'teacher');await hp.locator('#setup').waitFor()
 await hp.locator('#seats').fill('4');await hp.locator('#teams').selectOption('4');await hp.locator('#questions').selectOption('2');await hp.locator('#sec').selectOption('90')
 await hp.locator('details[data-key="tie"]>summary').click();await hp.locator('#tie').selectOption('reaction');await hp.locator('#stimulus').selectOption('visual')
 await hp.locator('#setup>button').click();await hp.locator('.digits').waitFor();code=new URL(hp.url()).searchParams.get('professor')
 for(let i=0;i<4;i++){const p=await page([320,390,430,390][i],[568,844,932,844][i]);ps.push(p);await p.goto(srv.url+'?sala='+code);await p.locator('#nickname').fill('Reação '+i);await p.locator('[data-do="icon"][data-key="'+i+'"]').click();await p.locator('#identity>button').click();await p.getByRole('heading',{name:'Você entrou!'}).waitFor()}
 await click(hp,'draw');await until(async()=>(await read(code)).assigned,'draw');await click(hp,'start');await until(async()=>(await read(code)).phase==='question','start')
 let stageCount=0,s
 while((s=await read(code)).phase!=='end'){
  const seq=s.seq
  if(s.phase==='question'){
   const q=E.question({...s,done:[...s.done,s.current.key]})
   await Promise.all(ps.map(async p=>{await p.locator('[data-do="pick"]').first().waitFor();await p.locator('[data-do="pick"][data-key="'+q.correct+'"]').click();await click(p,'confirm');await p.getByText('✓ Resposta confirmada. Aguarde a explicação.',{exact:true}).waitFor()}))
   await click(hp,'next');await click(hp,'nextConfirmed');await until(async()=>(await read(code)).phase==='feedback','feedback')
  }else if(s.phase==='feedback'){
   await click(hp,'next');await until(async()=>(await read(code)).seq!==seq,'advance')
  }else if(s.phase==='reaction'){
   stageCount++;await ps[0].locator('[data-do="reactStart"]').waitFor()
   await click(ps[0],'reactStart')
   await click(hp,'pause');await until(async()=>(await read(code)).paused,'pause reaction')
   await until(async()=>await ps[0].locator('[data-do="reactStart"]').isDisabled(),'disabled')
   await click(hp,'resume');await until(async()=>!(await read(code)).paused,'resume reaction')
   await until(async()=>!(await ps[0].locator('[data-do="reactStart"]').isDisabled()),'reaction resumes')
   check('retoma controle reação '+stageCount,true)
   if(stageCount===1){
    await Promise.all(ps.map(async(p,i)=>{
     await click(p,'reactStart')
     for(let k=0;k<4;k++){
      await p.locator('#reaction-zone.go').waitFor({timeout:6000})
      await p.waitForTimeout(180+i*25)
      if(i===1)await p.locator('#reaction-zone').press('Space');else await p.locator('#reaction-zone').click()
      await until(async()=>!(await p.locator('#reaction-zone').getAttribute('class')).includes('go'),'go ends',4000).catch(()=>{})
     }
     await p.getByText(/Tentativas confirmadas/).first().waitFor({timeout:10000})
     check('3 tentativas confirmadas '+i,true)
    }))
    await hp.screenshot({path:'screenshots/reacao-professor.png',fullPage:true})
    await ps[1].screenshot({path:'screenshots/reacao-aluno.png',fullPage:true})
   }else{
    await Promise.all(ps.map(async p=>{await click(p,'reactSkip');await p.getByText(/Tentativas confirmadas/).first().waitFor()}))
    check('indisponibilidade não vira zero',Object.values((await read(code)).people).every(p=>p.reaction[s.reactionKey].median===null))
   }
   await click(hp,'next');await click(hp,'nextConfirmed');await until(async()=>(await read(code)).seq!==seq,'reaction done')
   const done=await read(code)
   check('critério reação '+stageCount,done.stages.at(-1).matches.every(m=>stageCount===1?m.reason.includes('Reação recreativa'):m.reason.includes('sorteio')))
  }else if(s.phase==='stage'){await click(hp,'next');await until(async()=>(await read(code)).seq!==seq,'stage')}
  else throw Error('unexpected '+s.phase)
 }
 check('2 etapas reação',stageCount===2);check('sem erros reação',errors.length===0)
 await writeFile('reaction-report.json',JSON.stringify({ok:true,checks,errors},null,2));console.log(JSON.stringify({ok:true,checks,errors}))
}catch(e){console.error(e);if(hp)await hp.screenshot({path:'screenshots/reacao-falha-host.png',fullPage:true});if(ps[0])await ps[0].screenshot({path:'screenshots/reacao-falha-player.png',fullPage:true});await writeFile('reaction-failure.json',JSON.stringify({error:e.message,checks,errors},null,2));process.exitCode=1}
finally{await browser.close();await srv.close()}

