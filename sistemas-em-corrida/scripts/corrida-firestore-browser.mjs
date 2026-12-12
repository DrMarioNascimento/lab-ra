import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { attachTraffic } from './corrida-traffic.mjs';

const appBase = process.env.CORRIDA_URL ?? 'http://127.0.0.1:8080/sistemas-em-corrida/';
const { hostname, protocol, pathname } = new URL(appBase);
assert.ok(pathname.endsWith('/sistemas-em-corrida/'), 'Testar no prefixo publicado, não na raiz.');
assert.ok(['localhost','127.0.0.1','[::1]'].includes(hostname) ||
  (protocol === 'https:' && process.env.CORRIDA_ALLOW_HOSTED === '1'),
  'Use emulador descartável; teste hospedado precisa de autorização e CORRIDA_ALLOW_HOSTED=1.');
const setupPath = process.env.CORRIDA_SETUP;
assert.ok(setupPath, 'Informe CORRIDA_SETUP: módulo local que exporta loginMesa(page, ordinal), sem credenciais no repo.');
const { loginMesa } = await import(pathToFileURL(setupPath));
assert.equal(typeof loginMesa, 'function');
const meter = [];
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
const base=appBase;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH || undefined,args:['--disable-background-timer-throttling','--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const names=['Sensores periféricos','Centro cardiorrespiratório','Coração e vasos','Respiratório','Renal / volume','Endócrino','Músculo / ritmo','Pele / termorregulação'];
const errors=[];
// Synthetic browser-only commands, derived by rounding the pilot at 10 simulated minutes
// to the visible slider increments. Motor baseline: 10.00 km in 54m02s with all slots manual.
// They are not defaults, suggested choices, measured people or clinical targets.
const testCommands=[[1],[68,0],[161,110,29],[37,1.55],[1,1.05],[47,31,23,36,27,27],[1.2,55],[58,38]];
async function setTestCommands(page,i){
  const ranges=await page.locator('.student-panel').getByRole('slider').all();
  assert.equal(ranges.length,testCommands[i].length,names[i]);
  for(const [j,range] of ranges.entries()){
    const value=testCommands[i][j];
    const [min,max,step]=await range.evaluate(input=>[+input.min,+input.max,+input.step]);
    if(Number(await range.inputValue())===value) continue;
    await range.fill(String(value));
    await sleep(200);
    if(Number(await range.inputValue())!==value){
      await range.scrollIntoViewIfNeeded();
      const bb=await range.boundingBox();
      const fraction=(value-min)/(max-min);
      await range.click({position:{x:14+(bb.width-28)*fraction,y:bb.height/2}});
      await sleep(200);
      for(let n=0;n<Math.min(180,Math.ceil((max-min)/step));n++){
        const current=Number(await range.inputValue());
        if(Math.abs(current-value)<step*.05)break;
        await range.press(current<value?'ArrowRight':'ArrowLeft');
        await sleep(150);
      }
    }
    assert.equal(Number(await range.inputValue()),value,names[i]+' controle '+j);
  }
}
const open=async(viewport={width:1280,height:720},label='layout')=>{
  const p=await browser.newPage({viewport});
  p.on('pageerror',e=>errors.push(e.message));
  if(label!=='layout') meter.push(await attachTraffic(p,label));
  await p.goto(base,{waitUntil:'domcontentloaded'});
  return p;
};
const btn=(p,name)=>p.getByRole('button',{name});
async function setAcceleration(host,a) {
  const control=btn(host,new RegExp('^'+a+'×'));
  if(!await control.isVisible()) await host.locator('button.prova-hit').click();
  await control.click();
}
const mobile=[{width:320,height:568},{width:390,height:844},{width:430,height:932}];
try{
  for(const view of (process.env.CORRIDA_SKIP_LAYOUT?[]:mobile)){
    const p=await open(view);
    for(const [i,n] of names.entries()){
      await p.goto(base,{waitUntil:'domcontentloaded'});
      await btn(p,/Sou um grupo/).click();
      await btn(p,new RegExp('^'+n)).click();
      let panel=p.locator('.student-panel');
      await panel.waitFor();
      assert.equal(await panel.getByText(/\bRPE\b/).count()>0,i===1,n);
      assert.equal(await p.locator('.runner').count(),0);
      const w=await p.evaluate(()=>[document.documentElement.clientWidth,document.documentElement.scrollWidth]);
      assert.ok(w[1]<=w[0]+1,n+' '+JSON.stringify(w));
      const ranges=await panel.getByRole('slider').all();
      assert.ok(ranges.length>0,n);
      for(const range of ranges){await range.scrollIntoViewIfNeeded();const bb=await range.boundingBox();assert.ok(bb&&bb.x>=-1&&bb.x+bb.width<=view.width+1,n);}
    }
    if (process.env.CORRIDA_SCREENSHOTS) await p.screenshot({path:process.env.CORRIDA_SCREENSHOTS+"/grupo-"+view.width+".png"});
    console.log('8 telas móveis sem corte horizontal:',view.width);
    await p.close();
  }
  const host=await open(undefined,'mesa-1');
  await loginMesa(host,1);
  if(!await host.locator('code.sala').first().isVisible()) await btn(host,/Abrir sala/).click();
  const code=await host.locator('code.sala').first().textContent();
  assert.match(code,/^[A-Z0-9]{4}$/);
  async function join(role,viewport,label){
    const p=await open(viewport,label);
    await p.locator('#codigo').fill(code);
    await btn(p,new RegExp('Entrar como '+role)).click();
    return p;
  }
  const tv=await join('telão',{width:1920,height:1080},'telão');
  const modelResponse=await tv.request.get(new URL('organismo/corredor.glb',base).href);
  assert.equal(modelResponse.status(),200,'GLB não acessível sob o prefixo publicado');
  assert.equal(createHash('sha256').update(await modelResponse.body()).digest('hex'),
    'ea48038c94cd50bd4ab006c9a011c8472217109d70509f4bb963e359e624e787');
  await tv.getByText('Distância total',{exact:true}).waitFor();
  await tv.locator('.runner-wrap[data-model-status=ready]').waitFor({timeout:30000});
  if (process.env.CORRIDA_SCREENSHOTS) await tv.screenshot({path:process.env.CORRIDA_SCREENSHOTS+"/telao.png"});
  const stage=await tv.locator('.tv-stage').boundingBox();
  assert.ok(stage&&Math.abs(stage.width/stage.height-16/9)<.02,JSON.stringify(stage));
  console.log('Telão 16:9 com modelo 3D carregado');
  if (process.env.CORRIDA_BURST_ONLY === '1') {
    const clients=await Promise.all(names.map((name)=>open(mobile[1],name)));
    await Promise.all(clients.map(async (p,i)=>{
      await p.locator('#codigo').fill(code);
      await btn(p,/Entrar como grupo/).click();
      await btn(p,new RegExp(names[i])).click({timeout:16000});
      await p.getByText('Controle manual · conectado',{exact:true}).waitFor({timeout:16000});
    }));
    const visitor=await join('grupo',mobile[1],'visitante');
    for(const n of names){
      const place=btn(visitor,new RegExp(n));
      const deadline=Date.now()+9000;
      await place.waitFor();
      while(!await place.isDisabled() && Date.now()<deadline) await sleep(250);
      assert.ok(await place.isDisabled(),n+' não preservou a posse no ingresso simultâneo');
    }
    console.log('Oito entradas simultâneas: todos os postos preservados e bloqueados ao 9º participante');
    assert.deepEqual(errors,[]);
    process.exitCode=0;
  } else {
  const gs=[];
  for(const [i,n] of names.entries()){
    const p=await join('grupo',mobile[1],n);
    await btn(p,new RegExp(n)).click();
    await p.locator('.student-panel').waitFor();
    await p.getByText('Controle manual · conectado',{exact:true}).waitFor();
    await setTestCommands(p,i);
    gs.push(p);
    console.log('Controle configurado',n);
  }
  async function votes(k){
    for(const [i,p] of gs.entries()){
      await p.getByRole('combobox',{name:'Distância'}).selectOption(i<k?'10k':'5k');
      await p.getByRole('spinbutton',{name:'Velocidade da meta'}).fill('11');
      const enabled=await btn(p,'Registrar voto').isEnabled();
      const ownership=await p.locator('.group-status').innerText();
      const pace=await p.getByRole('spinbutton',{name:'Velocidade da meta'}).inputValue();
      if(!enabled)console.log('Voto bloqueado antes do clique',names[i],JSON.stringify({ownership,pace,visibility:await p.evaluate(()=>document.visibilityState)}));
      await btn(p,'Registrar voto').click({timeout:8000});
    }
  }
  if(!await btn(gs[0],'Registrar voto').isVisible()) await btn(host,/^Abrir votação$/).click();
  for (const p of gs) await btn(p,'Registrar voto').waitFor();
  await votes(4);
  await host.getByText('8/8 grupos votaram.').waitFor();
  await btn(host,'Apurar e confirmar meta').click();
  await host.getByText(/Sem decisão: empate/).waitFor();
  await btn(host,/Reabrir votação/).click();
  await host.getByText('0/8 grupos votaram.').waitFor();
  for(const p of gs) await btn(p,'Registrar voto').waitFor();
  await votes(5);
  await host.getByText('8/8 grupos votaram.').waitFor();
  await btn(host,'Apurar e confirmar meta').click();
  await host.getByText(/Meta votada: 10 km/).waitFor();
  console.log('Oito grupos: empate e segunda votação confirmados');
  const other=await open(undefined,'mesa-2');await loginMesa(other,2);if(!await other.locator('code.sala').first().isVisible()) await btn(other,/Abrir sala/).click();
  assert.notEqual(await other.locator('code.sala').first().textContent(),code);
  if(!await other.getByText('0/8 grupos votaram.').isVisible()) await btn(other,/^Abrir votação$/).click();
  await other.getByText('0/8 grupos votaram.').waitFor();
  await other.close();
  await host.getByText(/Meta votada: 10 km/).waitFor();
  console.log('Duas salas mantiveram estados independentes');
  await host.bringToFront();
  await host.getByRole('combobox',{name:'Cenário ambiental'}).selectOption('referencia');
  for(const [i,n] of names.entries()){
    const sectionButton=btn(host,new RegExp(n+'.*Grupo assumiu'));
    await sectionButton.click();
    const controls=sectionButton.locator('..').getByRole('slider');
    assert.equal(await controls.count(),testCommands[i].length,n);
    for(const [j,value] of testCommands[i].entries()){
      const slider=controls.nth(j);
      const deadline=Date.now()+9000;
      while(Number(await slider.inputValue())!==value && Date.now()<deadline) await sleep(250);
      assert.equal(Number(await slider.inputValue()),value,n+' comando não chegou à Mesa: '+j);
    }
    await sectionButton.click();
  }
  console.log('Todos os comandos alterados chegaram à Mesa');
  await setAcceleration(host,8);
  await btn(host,/^Largar\b|^Iniciar prova\b/).first().click();
  await tv.getByText('Em prova',{exact:true}).waitFor();
  await btn(host,'Pausar').first().click();
  await tv.getByText('Pausada',{exact:true}).waitFor();
  await btn(host,'Retomar').first().waitFor();
  console.log('Largada e pausa espelhadas');
  await host.reload({waitUntil:'domcontentloaded'});
  await host.locator('code.sala').waitFor();
  assert.equal(await host.locator('code.sala').first().textContent(),code);
  await btn(host,'Retomar').first().waitFor();
  console.log('Mesa recuperou a mesma sala após recarregar');
  await gs[0].close();
  const re=await join('grupo',mobile[1],'sensores-reconectado');
  await btn(re,/Sensores periféricos/).click({timeout:32000});
  await re.getByText('Controle manual · conectado',{exact:true}).waitFor();
  await setTestCommands(re,0);
  console.log('Reassunção explícita do grupo');
  const sampleRate = Number(process.env.CORRIDA_SAMPLE_RATE ?? 0);
  assert.ok(!sampleRate || process.env.CORRIDA_WALL_RACE !== '1', 'Rode a chegada e a amostra de consumo separadamente.');
  if (sampleRate) {
    assert.ok([2,3,5,8].includes(sampleRate));
    await host.getByRole('combobox',{name:'Cenário ambiental'}).selectOption('referencia');
    await setAcceleration(host,sampleRate);
    await host.bringToFront();
    await btn(host,'Retomar').first().click();
    await tv.getByText('Em prova',{exact:true}).waitFor();
    for(const m of meter) m.phase('amostra '+sampleRate+'x prova 240s');
    const until=Date.now()+240_000;
    while(Date.now()<until) {
      await tv.getByText('Em prova',{exact:true}).waitFor({timeout:4000});
      for(const p of [...gs.slice(1),re]) await p.getByText('Controle manual · conectado',{exact:true}).waitFor({timeout:3500});
      await sleep(Math.min(5000,Math.max(0,until-Date.now())));
    }
    await btn(host,'Pausar').first().click();
    await tv.getByText('Pausada',{exact:true}).waitFor();
    for(const m of meter) m.phase('amostra '+sampleRate+'x pausa 60s');
    await sleep(60_000);
    await tv.getByText('Pausada',{exact:true}).waitFor();
    for(const p of [...gs.slice(1),re]) await p.getByText('Controle manual · conectado',{exact:true}).waitFor({timeout:3500});
    for(const m of meter) m.phase('pós amostra');
  }
  if (process.env.CORRIDA_WALL_RACE === '1') {
    // Wall-clock run: keep all real leases and subscriptions connected throughout.
    // Use only 8× simulation acceleration, intentionally no browser clock mocking.
    await host.getByRole('combobox',{name:'Cenário ambiental'}).selectOption('referencia');
    await setAcceleration(host,8);
    await host.bringToFront();
    for(const m of meter) m.phase('prova conectada');
    const began = Date.now();
    await btn(host,'Retomar').first().click();
    await tv.getByText('Em prova',{exact:true}).waitFor();
    while(!await tv.getByText('Chegada',{exact:true}).isVisible() && Date.now()-began<12*60_000) {
      const status=await tv.locator('.tv-header span').innerText();
      assert.equal(status,'Em prova','Prova conectada encerrou sem chegada.');
      for(const p of [...gs.slice(1),re]) await p.getByText('Controle manual · conectado',{exact:true}).waitFor({timeout:3500});
      await sleep(5000);
    }
    await tv.getByText('Chegada',{exact:true}).waitFor({timeout:7000});
    assert.match(await tv.getByText('Percorrida',{exact:true}).locator('..').innerText(),/10[,.]00\s*km/);
    assert.match(await tv.getByText('Restante',{exact:true}).locator('..').innerText(),/0[,.]00\s*km/);
    await tv.getByText(/100[,.]0% concluído/).waitFor();
    for(const p of [...gs.slice(1),re]) await p.getByText('Chegada',{exact:true}).waitFor({timeout:5000});
    console.log('Chegada com 8 clientes em tempo de parede:', ((Date.now()-began)/1000).toFixed(0)+' s');
    if (process.env.CORRIDA_SCREENSHOTS) await tv.screenshot({path:process.env.CORRIDA_SCREENSHOTS+'/chegada-conectada.png'});
  }
  if (process.env.CORRIDA_FULL_RACE === '1') {
    // A second proof: the eight pilots take over when clients disconnect.
    for(const p of [...gs.slice(1),re]) await p.close();
    await host.bringToFront();
    for(const n of names) await btn(host,new RegExp(n+'.*Piloto automático')).waitFor({timeout:18000});
    await btn(host,/^Reiniciar corpo/).click();
    await host.getByRole('combobox',{name:'Cenário ambiental'}).selectOption('referencia');
    await setAcceleration(host,8);
    await tv.getByText('Aguardando largada',{exact:true}).waitFor();
    await host.clock.install();
    await btn(host,/^Largar/).first().click();
    for(let i=0;i<100;i++){
      await host.clock.runFor(10000);
      if(await host.getByText(/^(Chegada|Prova interrompida)$/).count())break;
    }
    await tv.getByText(/^(Chegada|Prova interrompida)$/).waitFor({timeout:15000});
    const outcome=await tv.locator('.tv-header span').innerText();
    console.log('Desfecho no telão:',outcome);
    assert.equal(outcome,'Chegada','A corrida nominal no piloto deve completar 10 km.');
    if (process.env.CORRIDA_SCREENSHOTS) await tv.screenshot({path:process.env.CORRIDA_SCREENSHOTS+"/chegada.png"});
  }
  assert.deepEqual(errors,[]);
  }
} finally {
  console.log('Transporte observado, não operações faturáveis:',JSON.stringify(meter.map(m=>m.stats()),null,2));
  await browser.close();
}
