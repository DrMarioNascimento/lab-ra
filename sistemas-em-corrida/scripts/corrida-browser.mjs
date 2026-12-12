import assert from 'node:assert/strict';
import { chromium } from 'playwright';
const base=process.env.CORRIDA_URL ?? 'http://127.0.0.1:8080/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH || undefined,args:['--disable-background-timer-throttling','--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const names=['Sensores periféricos','Centro cardiorrespiratório','Coração e vasos','Respiratório','Renal / volume','Endócrino','Músculo / ritmo','Pele / termorregulação'];
const errors=[];
const open=async(viewport={width:1280,height:720})=>{
  const p=await browser.newPage({viewport});
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto(base,{waitUntil:"networkidle"});
  return p;
};
const btn=(p,name)=>p.getByRole('button',{name});
const mobile=[{width:320,height:568},{width:390,height:844},{width:430,height:932}];
try{
  for(const view of mobile){
    const p=await open(view);
    for(const [i,n] of names.entries()){
      await p.goto(base,{waitUntil:"networkidle"});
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
  const host=await open();await btn(host,/Abrir sala/).click();
  const code=await host.locator('code.sala').first().textContent();
  assert.match(code,/^[A-Z0-9]{4}$/);
  async function join(role,viewport){
    const p=await open(viewport);
    await p.locator('#codigo').fill(code);
    await btn(p,new RegExp('Entrar como '+role)).click();
    return p;
  }
  const tv=await join('telão',{width:1920,height:1080});
  await tv.getByText('Distância total',{exact:true}).waitFor();
  await tv.locator('.runner-wrap[data-model-status=ready]').waitFor({timeout:30000});
  if (process.env.CORRIDA_SCREENSHOTS) await tv.screenshot({path:process.env.CORRIDA_SCREENSHOTS+"/telao.png"});
  const stage=await tv.locator('.tv-stage').boundingBox();
  assert.ok(stage&&Math.abs(stage.width/stage.height-16/9)<.02,JSON.stringify(stage));
  console.log('Telão 16:9 com modelo 3D carregado');
  const gs=await Promise.all(names.map(async n=>{
    const p=await join('grupo',mobile[1]);
    await btn(p,new RegExp(n)).click();
    await btn(p,'Registrar voto').waitFor();
    return p;
  }));
  async function votes(k){
    for(const [i,p] of gs.entries()){
      await p.getByRole('combobox',{name:'Distância'}).selectOption(i<k?'10k':'5k');
      await p.getByRole('spinbutton',{name:'Velocidade da meta'}).fill('11');
      await btn(p,'Registrar voto').click();
    }
  }
  await votes(4);
  await host.getByText('8/8 grupos votaram.').waitFor();
  await btn(host,'Apurar e confirmar meta').click();
  await host.getByText(/Sem decisão: empate/).waitFor();
  await btn(host,/Reabrir votação/).click();
  await host.getByText('0/8 grupos votaram.').waitFor();
  await gs[0].getByText(/0\/8 grupos votaram/).waitFor({timeout:4000}).catch(()=>{});
  await votes(5);
  await host.getByText('8/8 grupos votaram.').waitFor();
  await btn(host,'Apurar e confirmar meta').click();
  await host.getByText(/Meta votada: 10 km/).waitFor();
  console.log('Oito grupos: empate e segunda votação confirmados');
  const other=await open();await btn(other,/Abrir sala/).click();
  assert.notEqual(await other.locator('code.sala').first().textContent(),code);
  await other.getByText('0/8 grupos votaram.').waitFor();
  await other.close();
  await host.getByText(/Meta votada: 10 km/).waitFor();
  console.log('Duas salas mantiveram estados independentes');
  await host.bringToFront();
  await btn(host,/^8×/).click();
  await btn(host,/^Largar\b|^Iniciar prova\b/).first().click();
  await tv.getByText('Em prova',{exact:true}).waitFor();
  await btn(host,'Pausar').first().click();
  await tv.getByText('Pausada',{exact:true}).waitFor();
  await btn(host,'Retomar').first().waitFor();
  console.log('Largada e pausa espelhadas');
  await host.reload({waitUntil:'networkidle'});
  await host.locator('code.sala').waitFor();
  assert.equal(await host.locator('code.sala').first().textContent(),code);
  await btn(host,'Retomar').first().waitFor();
  console.log('Mesa recuperou a mesma sala após recarregar');
  await gs[0].close();
  const re=await join('grupo',mobile[1]);
  await btn(re,/Sensores periféricos/).click({timeout:16000});
  await re.getByText('Controle manual · conectado',{exact:true}).waitFor();
  console.log('Reassunção explícita do grupo');
  if (process.env.CORRIDA_FULL_RACE === '1') {
    // A second proof: the eight pilots take over when clients disconnect.
    for(const p of [...gs.slice(1),re]) await p.close();
    await host.bringToFront();
    for(const n of names) await btn(host,new RegExp(n+'.*Piloto automático')).waitFor({timeout:18000});
    await btn(host,/^Reiniciar corpo/).click();
    await host.getByRole('combobox',{name:'Cenário ambiental'}).selectOption('referencia');
    await btn(host,/^8×/).click();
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
} finally {await browser.close();}
