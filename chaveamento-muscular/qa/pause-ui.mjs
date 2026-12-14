import {startServer} from './server.mjs'
import {chromium} from 'playwright-core'
import binary from '@sparticuz/chromium'
import {doc,getDoc} from 'firebase/firestore'
import {mkdir,writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'

// Targeted visual regression: the phase clock must show frozen numeric seconds
// while paused. This short session stops before expiry and does not replace the
// separately recorded one-minute/37-check integration session.
const service=await startServer(),browser=await chromium.launch({headless:true,executablePath:await binary.executablePath(),args:binary.args})
const directory='screenshots/time-pause';await mkdir(directory,{recursive:true})
const checks=[],errors=[],samples=[]
let host,code,ok=false
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms))
const check=(name,value,detail)=>{assert.ok(value,name+' '+JSON.stringify(detail??''));checks.push({name,passed:true,...(detail?{detail}:{})})}
async function page(width){const ctx=await browser.newContext({viewport:{width,height:width<600?844:900}}),p=await ctx.newPage();p.on('pageerror',e=>errors.push(e.message));return p}
const click=(p,action)=>p.locator('[data-do="'+action+'"]').first().click()
async function read(){let value;await service.testEnv.withSecurityRulesDisabled(async ctx=>{value=JSON.parse((await getDoc(doc(ctx.firestore(),'salas/'+code+'/kv/chave'))).data().j)});return value}
async function until(test,label){const start=Date.now();while(!(await test())){if(Date.now()-start>15000)throw Error('Timeout '+label);await sleep(40)}}
const seconds=text=>{const [m,s]=text.split(':').map(Number);return m*60+s}
async function sample(){return host.evaluate(()=>({phase:document.querySelector('#clock')?.textContent,total:document.querySelector('#duration-clock')?.textContent,width:innerWidth,scroll:document.documentElement.scrollWidth,phaseRect:document.querySelector('#clock')?.getBoundingClientRect().toJSON(),activeElement:{tag:document.activeElement?.tagName,id:document.activeElement?.id,className:document.activeElement?.className}}))}
try{
 host=await page(320);await host.goto(service.url);await click(host,'teacher');await host.locator('#minutes').waitFor()
 await host.locator('#seats').fill('4');await host.locator('#team-size').fill('2');await host.locator('#minutes').fill('1');await host.locator('#sec').selectOption('90')
 check('configuração usa singular 1 minuto',/\b1 minuto\b/.test(await host.locator('#estimate').innerText())&&!/\b1 minutos\b/.test(await host.locator('#estimate').innerText()))
 await host.locator('#setup>button').click();await host.locator('#lobby-minutes').waitFor();code=new URL(host.url()).searchParams.get('professor')
 const lobby=await host.locator('#lobby-time-help').innerText();check('lobby confirma singular 1 minuto',lobby.includes('1 minuto')&&!lobby.includes('1 minutos'))
 for(let i=0;i<4;i++){const p=await page(390);await p.goto(service.url+'?sala='+code);await p.locator('#nickname').fill('Pausa '+(i+1));await p.locator('[data-do="icon"][data-key="'+i+'"]').click();await p.locator('#identity>button').click();await p.getByRole('heading',{name:'Você entrou!',exact:true}).waitFor()}
 await until(async()=>Object.keys((await read()).people).length===4,'entradas')
 await click(host,'draw');await until(async()=>(await read()).assigned,'sorteio')
 await click(host,'start');await host.locator('#duration-clock').waitFor();await click(host,'pause');await until(async()=>(await read()).paused,'pausa')
 for(const width of [320,1360]){
  await host.setViewportSize({width,height:width<600?844:900})
  const before=await sample();await sleep(1350);const after=await sample()
  check('segundos numéricos congelados em '+width,/^\d+s$/.test(before.phase)&&before.phase===after.phase,{before:before.phase,after:after.phase})
  check('relógio global diminui durante pausa em '+width,seconds(after.total)<seconds(before.total),{before:before.total,after:after.total})
  check('contador e selo Pausado visíveis em '+width,await host.locator('#clock').isVisible()&&await host.getByText('Pausado',{exact:true}).isVisible()&&after.phaseRect.width>0&&after.phaseRect.height>0)
  check('sem overflow em '+width,after.scroll<=after.width)
  samples.push({width,before,after})
  await host.screenshot({path:directory+'/pausa-'+(width<600?'320':'desktop')+'.png',fullPage:true})
 }
 const state=await read();check('prova termina antes do limite',state.phase==='question'&&state.paused&&Date.now()<state.deadlineAt)
 check('nenhuma exceção JavaScript',errors.length===0,errors);ok=true
}catch(error){console.error(error);if(host)await host.screenshot({path:directory+'/falha.png',fullPage:true}).catch(()=>{});errors.push(error.message);process.exitCode=1}
finally{
 const report={ok,scope:'Targeted pause-clock visual correction only; real UI/SDK with local emulators, stopped before expiry; separate from the previous 37-check one-minute session',version:'1.2.0',roles:{participants:4,teacher:1},checks:checks.length,details:checks,samples,errors}
 await writeFile('pause-ui-report.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({ok,checks:checks.length,samples,errors}))
 await browser.close();await service.close()
}
