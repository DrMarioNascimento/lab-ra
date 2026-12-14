import {startServer} from './server.mjs'
import {chromium} from 'playwright-core'
import binary from '@sparticuz/chromium'
import {doc,getDoc} from 'firebase/firestore'
import {mkdir,writeFile,readFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import * as E from '../engine.js'

// A real one-minute UI session. No timer acceleration, state patch or production
// service is used: only the established localhost SDK/Auth emulator substitutions.
const service=await startServer(),browser=await chromium.launch({headless:true,executablePath:await binary.executablePath(),args:binary.args})
const directory='screenshots/time';await mkdir(directory,{recursive:true})
const checks=[],errors=[],players=[]
let host,screen,code,state,deadline,ok=false
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms))
function check(name,value,detail){assert.ok(value,name+(detail?' '+JSON.stringify(detail):''));checks.push({name,passed:true,...(detail?{detail}:{})})}
async function page(width,height=844){const ctx=await browser.newContext({viewport:{width,height},deviceScaleFactor:1}),p=await ctx.newPage();p.setDefaultTimeout(20000);p.on('pageerror',e=>errors.push(e.message));return {ctx,p}}
async function read(){let s;await service.testEnv.withSecurityRulesDisabled(async ctx=>{s=JSON.parse((await getDoc(doc(ctx.firestore(),'salas/'+code+'/kv/chave'))).data().j)});return s}
async function until(test,label,timeout=15000){const at=Date.now();while(!(await test())){if(Date.now()-at>timeout)throw Error('Timeout '+label);await sleep(35)}}
const click=(p,action)=>p.locator('[data-do="'+action+'"]').first().click()
const capture=(p,name)=>p.screenshot({path:directory+'/'+name+'.png',fullPage:true})
async function layout(p,label){const d=await p.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,small:[...document.querySelectorAll('button,input,select')].filter(e=>e.offsetParent&&!e.disabled).map(e=>({name:e.getAttribute('aria-label')||e.id,width:e.getBoundingClientRect().width,height:e.getBoundingClientRect().height})).filter(e=>e.width<43.9||e.height<43.9)}));check(label+' sem overflow',d.scroll<=d.width,d);check(label+' controles >=44 px',!d.small.length,d.small)}
async function restoreHost(){await host.p.reload();await click(host.p,'teacher');await host.p.locator('#resume-code').fill(code);await host.p.locator('#resume button').click()}
async function answer(p,pick=0){await p.locator('[data-do="pick"][data-key="'+pick+'"]').click();await click(p,'confirm');await p.getByText('✓ Resposta confirmada. Aguarde a explicação.',{exact:true}).waitFor()}
const seconds=text=>{const [m,s]=text.split(':').map(Number);return m*60+s}

try{
 assert.equal(E.VERSION,'1.2.0')
 host=await page(320)
 await host.p.goto(service.url);await click(host.p,'teacher');await host.p.locator('#minutes').waitFor()
 check('tempo configurável de 1 a 120 minutos',await host.p.locator('#minutes').getAttribute('min')==='1'&&await host.p.locator('#minutes').getAttribute('max')==='120')
 await host.p.locator('#seats').fill('4');await host.p.locator('#team-size').fill('2');await host.p.locator('#minutes').fill('1');await host.p.locator('#sec').selectOption('90')
 check('estimativa maior não bloqueia a configuração escolhida',!(await host.p.locator('#setup>button').isDisabled())&&(await host.p.locator('#estimate').innerText()).includes('supera'))
 await layout(host.p,'configuração de tempo 320');await capture(host.p,'configuracao-320')
 await host.p.locator('#setup>button').click();await host.p.locator('#lobby-minutes').waitFor();code=new URL(host.p.url()).searchParams.get('professor')
 screen=await page(1360,900);await screen.p.goto(service.url+'?telao='+code);await screen.p.locator('.digits').waitFor()
 for(let i=0;i<4;i++){
  const p=await page(i%2?390:320);p.name='Minuto '+(i+1);players.push(p)
  await p.p.goto(service.url+'?sala='+code);await p.p.locator('#nickname').fill(p.name);await p.p.locator('[data-do="icon"][data-key="'+i+'"]').click();await p.p.locator('#identity>button').click();await p.p.getByRole('heading',{name:'Você entrou!',exact:true}).waitFor()
 }
 await until(async()=>Object.keys((await read()).people).length===4,'quatro entradas')
 await click(host.p,'draw');await until(async()=>(await read()).assigned,'sorteio')
 const teams=structuredClone((await read()).teams)
 for(const minutes of [2,1]){
  await host.p.locator('#lobby-minutes').fill(String(minutes));await click(host.p,'duration');await until(async()=>(await read()).cfg.minutes===minutes,'aplicar duração')
  state=await read();assert.deepEqual(state.teams,teams);check('duração '+minutes+' mantém formação',state.assigned&&state.deadlineAt===null&&state.timeLimitMs===minutes*60000)
 }
 await layout(host.p,'tempo no lobby 320');await capture(host.p,'lobby-tempo-320')
 await click(host.p,'start');await players[0].p.locator('[data-do="pick"]').first().waitFor()
 state=await read();deadline=state.deadlineAt
 check('um minuto real inicia somente em Iniciar',deadline-state.startedAt===60000)
 for(const [name,p]of [['professor',host.p],['aluno',players[1].p],['telão',screen.p]]){
  await p.locator('#duration-clock').waitFor();check('dois relógios visíveis para '+name,await p.locator('#clock').isVisible()&&seconds(await p.locator('#duration-clock').innerText())>0)
 }
 await layout(players[1].p,'dois relógios 390');await capture(players[1].p,'dois-relogios-390')
 await answer(players[0].p)
 await click(host.p,'next');await host.p.locator('[data-do="nextConfirmed"]').waitFor();await click(host.p,'nextConfirmed')
 await until(async()=>(await read()).phase==='feedback','primeira devolutiva')
 state=await read();check('omissões anteriores são registradas antes do corte',E.stats(state)[0].missing===3)
 const feedbackLeft=seconds(await host.p.locator('#duration-clock').innerText())
 await sleep(1250)
 check('explicação manual consome tempo global',(await read()).phase==='feedback'&&seconds(await host.p.locator('#duration-clock').innerText())<feedbackLeft)
 await click(host.p,'next');await until(async()=>(await read()).phase==='question'&&(await read()).q===1,'segunda pergunta')
 await players[0].p.locator('[data-do="confirm"]').waitFor();await answer(players[0].p,1)
 await click(host.p,'pause');await until(async()=>(await read()).paused,'pausa')
 const paused=await read(),phaseLeft=E.left(paused,Date.now()),globalBefore=seconds(await host.p.locator('#duration-clock').innerText())
 await sleep(1250)
 check('pausa congela a fase e mantém o relógio global correndo',E.left(await read(),Date.now())===phaseLeft&&seconds(await host.p.locator('#duration-clock').innerText())<globalBefore)
 await layout(host.p,'pausa 320');await capture(host.p,'pausa-320')
 await players[1].p.reload();await players[1].p.locator('#duration-clock').waitFor();check('recarga do participante preserva prazo',(await read()).deadlineAt===deadline)
 await restoreHost();await host.p.locator('[data-do="resume"]').waitFor();state=await read()
 check('retomada docente mantém prazo absoluto e respostas',state.paused&&state.deadlineAt===deadline&&Object.values(state.people).filter(p=>p.log[state.current.key]).length===1)
 await host.p.setViewportSize({width:1360,height:900});await layout(host.p,'painel com relógios desktop');await capture(host.p,'pausa-desktop')
 console.log('Prazo de um minuto ativo; configuração, ajuste, dois relógios, pausa e retomada aprovados.')
 await until(()=>Date.now()>=deadline-1700,'proximidade do limite',70000)
 await host.p.locator('#rules').click();await host.p.getByRole('heading',{name:'Como jogar',exact:true}).waitFor()
  await players[1].p.waitForFunction(()=>document.querySelector('#duration-note')?.textContent.startsWith('Tempo esgotado'),null,{timeout:10000})
 check('avanço e retomada bloqueados ao zerar',await host.p.locator('[data-do="resume"]').isDisabled()&&await host.p.locator('[data-do="next"]').isDisabled())
  check('aluno vê o corte antes do balanço',seconds(await players[1].p.locator('#duration-clock').innerText())===0&&await players[1].p.locator('[data-do="confirm"]').isDisabled())
 await capture(players[1].p,'limite-390')
 await until(async()=>(await read()).phase==='end','fechamento por tempo')
 state=await read();await host.p.locator('[data-do="csv"]').waitFor();await players[1].p.locator('.interruption').first().waitFor()
 check('o limite fecha modal e revela o balanço',await host.p.locator('dialog[open]').count()===0)
 check('encerramento é por tempo, sem terceira pergunta',state.finishKind==='time'&&state.cursor===2&&state.deadlineAt===deadline)
 const stats=E.stats(state),cut=stats.at(-1),withoutAnswer=Object.values(state.people).find(p=>p.name===players[1].name),personal=E.personal(state,withoutAnswer)
 check('corte preserva resposta aceita e separa interrupções',cut.n===1&&cut.total===1&&cut.interrupted===3&&cut.missing===0)
 check('omissão anterior permanece separada',stats[0].missing===3&&personal.missing===1&&personal.interrupted===1&&personal.total===1)
 check('rodada incompleta não fabrica campeão',state.champion===null&&Object.keys(state.placements).length===0&&state.stages.at(-1).interrupted)
 await layout(players[1].p,'balanço interrompido 390');await capture(players[1].p,'balanco-interrompido-390')
 await capture(host.p,'balanco-desktop')
 await players[1].p.locator('[data-do="tab"][data-key="review"]').click();await players[1].p.locator('.review-item').nth(1).evaluate(el=>el.open=true)
 check('histórico diferencia omissão e interrupção',await players[1].p.locator('.review-item').count()===2&&(await players[1].p.locator('.review-item').nth(1).innerText()).includes('Interrompida pelo limite'))
 await capture(players[1].p,'registro-interrompido-390')
 await players[1].p.reload();await players[1].p.locator('.interruption').first().waitFor();check('balanço individual sobrevive à recarga',(await read()).finishKind==='time')
 await restoreHost();await host.p.locator('[data-do="csv"]').waitFor();check('balanço docente sobrevive à retomada',(await read()).endedAt===state.endedAt)
 const downloadPromise=host.p.waitForEvent('download');await click(host.p,'csv');const download=await downloadPromise;await download.saveAs(directory+'/resultado-tempo.csv')
 const csv=await readFile(directory+'/resultado-tempo.csv','utf8');check('CSV contém prazo global e interrupções',csv.includes('Prazo global (ms)')&&csv.includes('Interrompida pelo limite'))
 check('nenhuma exceção JavaScript',errors.length===0,errors);ok=true
 const report={ok,version:E.VERSION,scope:'One real minute through app.js, real browser SDK 11.10.0, emulator Auth/Firestore; no time acceleration or production access',roles:{participants:4,teachers:1,projection:1},timeLimitMs:state.timeLimitMs,elapsedAtCloseMs:state.endedAt-state.startedAt,graceMs:state.endedAt-state.deadlineAt,phaseAtCutoff:'question-paused',questions:state.done.length,stats:stats.map(q=>({key:q.key,answered:q.n,opportunities:q.total,missing:q.missing,interrupted:q.interrupted})),checks:checks.length,details:checks,errors}
 await writeFile('time-ui-report.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({ok,checks:checks.length,elapsedAtCloseMs:report.elapsedAtCloseMs,stats:report.stats,errors}))
}catch(error){console.error(error);await writeFile('time-ui-failure.json',JSON.stringify({error:error.message,checks,errors},null,2)+'\n');if(host)await capture(host.p,'falha-host').catch(()=>{});if(players[1])await capture(players[1].p,'falha-aluno').catch(()=>{});process.exitCode=1}
finally{await browser.close();await service.close()}
