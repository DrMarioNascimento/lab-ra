import assert from 'node:assert/strict';
import {createSim,startRace,step,pauseRace,resetBody,resolveVotos,sensoryTargets,demandaO2,AMBIENTE_BASE,GROUP_IDS,PROVAS,asPack,packState,applyPack,type SimState,type GroupId} from '../src/lib/organismo/model.ts';
const results:{test:string;result:string;detail:string}[]=[];
function test(name:string,fn:()=>string|void){try{const detail=fn();results.push({test:name,result:'PASS',detail:detail??''});}catch(e){results.push({test:name,result:'FAIL',detail:String(e)});}}
function run(s:SimState,duration:number,dt=.1){startRace(s);for(let i=0;i<Math.ceil(duration/dt)&&s.phase==='running';i++)step(s,dt);return s;}
function summary(s:SimState){return `${s.phase}; ${s.simTime.toFixed(1)} s; ${s.vitals.dist.toFixed(3)} km; FC ${s.vitals.fc.toFixed(1)}; PAM ${s.vitals.pam.toFixed(1)}; T ${s.vitals.temp.toFixed(2)}; glicemia ${s.vitals.glicemia.toFixed(1)}; volume ${(s.vitals.volume*100).toFixed(1)}%; ${s.failReason??'sem falência'}`;}
// Reproduz o acumulador de passo fixo usado pela Mesa, com diversos lotes/frames.
function reference(accel:number,frame:number){const s=createSim();s.config.accel=accel;startRace(s);let acc=0,frames=0,maxT=37,minVol=1,maxHR=0;while(s.phase==='running'&&s.simTime<3600){acc+=frame*accel;while(acc>=.1&&s.phase==='running'){step(s,.1);acc-=.1;maxT=Math.max(maxT,s.vitals.temp);minVol=Math.min(minVol,s.vitals.volume);maxHR=Math.max(maxHR,s.vitals.fc);}if(++frames>4000000)throw Error('tempo limite');}assert.equal(s.phase,'finished');assert.equal(s.vitals.dist,10);assert(s.simTime>=54*60&&s.simTime<=60*60);assert(maxT<39.5&&minVol>.85&&maxHR<=192);assert(s.vitals.glicemia>=70&&s.vitals.glicemia<=130);return s;}
let baseline=0;
test('V06 — 20 execuções nominais / acelerações 2,3,5,8×',()=>{let last:SimState|undefined;for(const accel of [2,3,5,8])for(const frame of [.013,.016,.023,.033,.047]){last=reference(accel,frame);if(!baseline)baseline=last.simTime;assert(Math.abs(last.simTime-baseline)<=.1);}return `20/20 chegadas determinísticas; ${summary(last!)}`;});
test('V02 — transdução barorreflexa e ganho',()=>{const low=sensoryTargets(75,98,40,.5,5),high=sensoryTargets(115,98,40,.5,5);assert(low.baro<high.baro);const r=[.4,1,1.6].map(g=>{const s=createSim();s.manual.sensores=s.manual.centro=true;s.controls.sensores.ganho=g;s.vitals.pam=70;startRace(s);step(s,.1);return s.vitals;});assert(r[0].hzEnviado>r[1].hzEnviado&&r[1].hzEnviado>r[2].hzEnviado);assert(r[0].snsEf<r[1].snsEf&&r[1].snsEf<r[2].snsEf);return `SNS efetivo ${r.map(v=>v.snsEf.toFixed(2)).join(' / ')} com g .4 / 1 / 1.6`;});
test('V03 — reajuste do barorreflexo',()=>{assert(sensoryTargets(105,98,40,.8,5).baro<sensoryTargets(105,98,40,.2,5).baro);});
test('V04 — quimiorrecepção e preservação da ventilação manual',()=>{assert(sensoryTargets(100,50,40,.6,5).quimio>sensoryTargets(100,98,40,.6,5).quimio);assert(sensoryTargets(100,98,55,.6,5).quimio>sensoryTargets(100,98,40,.6,5).quimio);const s=createSim();s.manual.resp=true;s.controls.resp={fr:8,vc:.35};run(s,240);assert.equal(s.controls.resp.fr,8);assert.equal(s.controls.resp.vc,.35);assert(s.vitals.pco2>55||s.phase==='failed');return summary(s);});
test('V05 — noradrenalina neural/adrenal separadas',()=>{const a=createSim(),b=createSim();for(const s of [a,b]){s.manual.endo=s.manual.centro=true;s.controls.centro={sns:40,psns:30};}a.controls.endo.noradrenalina=0;b.controls.endo.noradrenalina=100;startRace(a);startRace(b);step(a,.1);step(b,.1);assert.equal(a.vitals.neNeural,b.vitals.neNeural);assert(b.vitals.neAdrenal>a.vitals.neAdrenal);assert(b.vitals.neAdrenal<.11);return 'NE neural idêntica no primeiro tick; componente adrenal responde progressivamente.';});
test('V07 — ambiente dinâmico muda o desempenho',()=>{const s=createSim();s.config.cenario='dinamico';run(s,5400);assert.equal(s.phase,'finished');assert(s.simTime>baseline);return summary(s);});
test('V07 — vento relativo',()=>{const tail=demandaO2(11,{...AMBIENTE_BASE,vento:18,direcao:0}),head=demandaO2(11,{...AMBIENTE_BASE,vento:18,direcao:180});assert(head>tail);return `favorável ${tail.toFixed(2)} vs contrário ${head.toFixed(2)} L/min de demanda`;});
test('V07 — umidade e evaporação',()=>{const sims=[30,90].map(umidade=>{const s=createSim();s.config.cenario='manual';s.config.ambienteManual={...AMBIENTE_BASE,temperatura:32,umidade};s.manual.pele=true;s.controls.pele={suor:100,vaso:65};return run(s,300);});assert(sims[1].vitals.evap<sims[0].vitals.evap);assert(sims[1].vitals.temp>sims[0].vitals.temp);return `T seca ${sims[0].vitals.temp.toFixed(2)} vs úmida ${sims[1].vitals.temp.toFixed(2)}`;});
test('V07 — pressão atmosférica reduz PO₂',()=>{const sims=[760,560].map(pressao=>{const s=createSim();s.config.cenario='manual';s.config.ambienteManual={...AMBIENTE_BASE,pressao};return run(s,300);});assert(sims[1].vitals.po2<sims[0].vitals.po2);return `PaO2 ${sims[0].vitals.po2.toFixed(1)} vs ${sims[1].vitals.po2.toFixed(1)} mmHg`;});
test('V07 — hipoglicemia por desregulação endócrina',()=>{const s=createSim();s.manual.endo=true;s.controls.endo.insulina=100;s.controls.endo.adrenalina=8;s.manual.musculo=true;s.controls.musculo={passada:1.45,forca:70};run(s,1800);assert.equal(s.phase,'failed');assert.match(s.failReason??'',/Hipoglicemia/);return summary(s);});
test('V08 — todos os oito controles manuais',()=>{for(const g of GROUP_IDS){const s=createSim();s.manual[g]=true;const original=JSON.stringify(s.controls[g]);run(s,60);assert.equal(JSON.stringify(s.controls[g]),original,g);}return '8/8 grupos; pedidos manuais intactos.';});
test('V09 — pausa, reinício, votação',()=>{const s=createSim();s.votacao.aberta=true;startRace(s);assert.equal(s.phase,'ready');s.votacao.aberta=false;startRace(s);step(s,.1);pauseRace(s);const snapshot=JSON.stringify(s);step(s,.1);assert.equal(JSON.stringify(s),snapshot);s.manual.musculo=true;s.controls.musculo.forca=59;resetBody(s);assert.equal(s.simTime,0);assert.equal(s.vitals.dist,0);assert.equal(s.controls.musculo.forca,59);assert(s.manual.musculo);});
test('V10 — água corporal, oferta de O₂ e números finitos',()=>{const s=createSim();startRace(s);let prev=42;for(let i=0;i<36000&&s.phase==='running';i++){step(s,.1);const v=s.vitals;assert(v.aguaL<=prev+1e-9);prev=v.aguaL;assert(Math.abs(42-v.aguaL-v.suorL-v.urinaL-v.perdaRespL)<1e-6);assert(v.vo2<=v.dc*v.cao2+1e-9);for(const n of Object.values(v))if(typeof n==='number')assert(Number.isFinite(n));}return `água perdida ${(42-s.vitals.aguaL).toFixed(3)} L; residual inferior a 1 μL`;});
test('Votação — pluralidade, mediana, empate',()=>{assert.deepEqual(resolveVotos({sensores:{provaId:'10k',ritmo:10},centro:{provaId:'10k',ritmo:12},coracao:{provaId:'5k',ritmo:13}}),{provaId:'10k',ritmo:11});assert.equal(resolveVotos({sensores:{provaId:'10k',ritmo:10},centro:{provaId:'5k',ritmo:12}}),null);assert.equal(resolveVotos({}),null);});
test('Snapshot — serialização e comando local preservado',()=>{const s=createSim();const pack=asPack(JSON.parse(JSON.stringify(packState(s))));assert(pack);const client=createSim();client.manual.musculo=true;client.controls.musculo.forca=82;applyPack(client,pack,'musculo');assert.equal(client.controls.musculo.forca,82);assert.equal(client.manual.musculo,true);assert.equal(asPack({}),null);});
for(const p of PROVAS.filter(p=>p.id!=='10k'))for(const cenario of ['referencia','dinamico'] as const){test(`Exploratório — ${p.nome} / ${cenario}`,()=>{const s=createSim();s.config.provaId=p.id;s.config.ritmoAlvo=p.ritmo;s.config.cenario=cenario;run(s,18000);assert(['finished','failed'].includes(s.phase));return summary(s);});}

test('V01 — 120 s de repouso (teste interno, não é um controle da tela)',()=>{
  const s=createSim();s.manual.musculo=true;s.controls.musculo={passada:0,forca:0};run(s,120);
  const v=s.vitals;assert.equal(v.dist,0);
  assert(v.fc>=60&&v.fc<=85&&v.pam>=75&&v.pam<=100&&v.pco2>=35&&v.pco2<=45);
  return summary(s);
});
test('V07 — hiperventilação e tônus baixo, isoladamente',()=>{
  const control=run(createSim(),300), resp=createSim(), vessels=createSim();
  resp.manual.resp=true;resp.controls.resp={fr:52,vc:2.6};run(resp,300);
  vessels.manual.coracao=true;vessels.controls.coracao.tonus=0;run(vessels,300);
  assert(resp.vitals.pco2<control.vitals.pco2);
  assert(vessels.vitals.pam<control.vitals.pam);
});
test('V10 — chegada e corte simultâneos: registra os dois e prioriza chegada',()=>{
  const s=createSim();startRace(s);s.vitals.temp=41;s.severe.temp=9.95;s.vitals.dist=9.99999;
  step(s,.1);assert.equal(s.phase,'finished');assert.equal(s.vitals.dist,10);
  assert(s.severe.temp>=10);
  assert.match(JSON.stringify(packState(s)),/Corte simultâneo à chegada/);
  const antes=createSim();startRace(antes);antes.vitals.temp=41;antes.severe.temp=9.95;
  step(antes,.1);assert.equal(antes.phase,'failed');
});
console.log(JSON.stringify(results,null,2));if(results.some(r=>r.result==='FAIL'))process.exitCode=1;
