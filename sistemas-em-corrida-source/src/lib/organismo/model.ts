export type GroupId =
  | "sensores"
  | "centro"
  | "coracao"
  | "resp"
  | "renal"
  | "endo"
  | "musculo"
  | "pele";

export const GROUP_IDS: GroupId[] = [
  "sensores",
  "centro",
  "coracao",
  "resp",
  "renal",
  "endo",
  "musculo",
  "pele",
];

export type ProvaId = "5k" | "10k" | "meia" | "maratona";

export const PROVAS: { id: ProvaId; nome: string; km: number; ritmo: number }[] = [
  { id: "5k", nome: "5 km", km: 5, ritmo: 12 },
  { id: "10k", nome: "10 km", km: 10, ritmo: 11 },
  { id: "meia", nome: "Meia-maratona", km: 21.0975, ritmo: 10.5 },
  { id: "maratona", nome: "Maratona", km: 42.195, ritmo: 10 },
];

export const ACCELS = [2, 3, 5, 8] as const;

export type Phase = "ready" | "running" | "paused" | "failed" | "finished";

export type Controls = {
  sensores: { ganho: number };
  centro: { sns: number; psns: number };
  coracao: { fc: number; vs: number; tonus: number };
  resp: { fr: number; vc: number };
  renal: { filtracao: number; reabsorcao: number };
  endo: { adrenalina: number; noradrenalina: number; cortisol: number; insulina: number; adh: number; aldo: number };
  musculo: { passada: number; forca: number };
  pele: { suor: number; vaso: number };
};

export type Vitals = {
  ritmo: number;
  dist: number;
  fc: number;
  pas: number;
  pad: number;
  pam: number;
  po2: number;
  pco2: number;
  temp: number;
  glicemia: number;
  dc: number;
  vsEfetivo: number;
  volume: number;
  na: number;
  k: number;
  atp: number;
  fadigaLocal: number;
  fadigaCentral: number;
  rpe: number;
  hz: number;
  hzEnviado: number;
  qHz: number; qEnviado: number; mHz: number; mEnviado: number; co2Central: number;
  snsEf: number; psnsEf: number; neNeural: number; neAdrenal: number; nePlasma: number;
  fcComando: number; vo2: number; demandaO2: number; entrega: number; ritmoPedido: number;
  aguaL: number; suorL: number; urinaL: number; perdaRespL: number; evap: number;
  cao2: number; extracaoO2: number; glicogenio: number;
  ambiente: Ambiente;
  adrenalina: number;
  cortisol: number;
  insulina: number;
  adh: number;
  aldo: number;
  ve: number;
};

export type Severe = {
  glic: number;
  pa: number;
  temp: number;
  o2: number;
  fc: number;
  vol: number;
  k: number;
  gap: number;
};

export type LogLine = { t: number; text: string };

export type Ambiente = { temperatura: number; umidade: number; pressao: number; vento: number; direcao: number; inclinacao: number; radiacao: number };
export type Cenario = "referencia" | "dinamico" | "manual";
export const AMBIENTE_BASE: Ambiente = { temperatura: 20, umidade: 50, pressao: 760, vento: 0, direcao: 0, inclinacao: 0, radiacao: 100 };
export const ENV_LIMITS: Record<keyof Ambiente, [number, number]> = { temperatura:[5,40], umidade:[10,100], pressao:[550,780], vento:[0,40], direcao:[0,360], inclinacao:[-5,8], radiacao:[0,900] };
export type Voto = { provaId: ProvaId; ritmo: number };
export type Votacao = { aberta: boolean; definida: boolean; votos: Partial<Record<GroupId,Voto>>; };
export function resolveVotos(votos: Votacao["votos"]): Voto | null {
  const valid = Object.values(votos).filter((v): v is Voto => !!v && PROVAS.some(p=>p.id===v.provaId) && Number.isFinite(v.ritmo) && v.ritmo>=6 && v.ritmo<=16);
  if(!valid.length) return null;
  const rank = PROVAS.map(p=>({id:p.id,n:valid.filter(v=>v.provaId===p.id).length})).sort((a,b)=>b.n-a.n);
  if(rank[0].n===rank[1].n) return null;
  const votes=valid.filter(v=>v.provaId===rank[0].id).map(v=>v.ritmo).sort((a,b)=>a-b);
  const middle=Math.floor(votes.length/2);
  return {provaId:rank[0].id,ritmo:votes.length%2?votes[middle]:(votes[middle-1]+votes[middle])/2};
}
export type Config = {
  provaId: ProvaId;
  accel: number;
  somAluno: boolean;
  somTelao: boolean;
  ritmoAlvo: number;
  cenario: Cenario;
  ambienteManual: Ambiente;
};

export type SimState = {
  phase: Phase;
  votacao: Votacao;
  config: Config;
  controls: Controls;
  manual: Record<GroupId, boolean>;
  vitals: Vitals;
  simTime: number;
  severe: Severe;
  failReason: string | null;
  log: LogLine[];
  flags: { hot: boolean; lowG: boolean; lowP: boolean; lowO: boolean; hormone: boolean };
};

export function clamp(n: number, a: number, b: number) {
  return Math.max(a, Math.min(b, n));
}

function approach(cur: number, target: number, dt: number, tau: number) {
  return cur + (target - cur) * (1 - Math.exp(-dt / Math.max(0.05, tau)));
}

export function fmt(n: number, digits = 0) {
  if (!Number.isFinite(n)) return "—";
  const sign = n < 0 ? "-" : "";
  const s = Math.abs(n).toFixed(digits);
  const [a, b] = s.split(".");
  const int = a.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return b ? `${sign}${int},${b}` : `${sign}${int}`;
}

export function clock(sec: number) {
  const s = Math.max(0, Math.floor(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  const mm = String(m).padStart(2, "0");
  const ss = String(r).padStart(2, "0");
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

export function provaById(id: ProvaId) {
  return PROVAS.find((p) => p.id === id) ?? PROVAS[1];
}

export function minutesOf(km: number, ritmo: number, accel: number) {
  if (ritmo <= 0.2 || accel <= 0) return Infinity;
  return (km / ritmo) * 60 / accel;
}

function emptyManual(): Record<GroupId, boolean> {
  return {
    sensores: false,
    centro: false,
    coracao: false,
    resp: false,
    renal: false,
    endo: false,
    musculo: false,
    pele: false,
  };
}

export function restControls(): Controls {
  return {
    sensores: { ganho: 1 },
    centro: { sns: 22, psns: 60 },
    coracao: { fc: 68, vs: 72, tonus: 46 },
    resp: { fr: 14, vc: 0.5 },
    renal: { filtracao: 1, reabsorcao: 1.05 },
    endo: { adrenalina: 12, noradrenalina: 10, cortisol: 18, insulina: 40, adh: 35, aldo: 30 },
    musculo: { passada: 1.15, forca: 8 },
    pele: { suor: 12, vaso: 14 },
  };
}

function restVitals(): Vitals {
  return {
    ritmo: 0,
    dist: 0,
    fc: 68,
    pas: 118,
    pad: 76,
    pam: 90,
    po2: 98,
    pco2: 40,
    temp: 37,
    glicemia: 92,
    dc: 5.2,
    vsEfetivo: 76,
    volume: 1,
    na: 140,
    k: 4.2,
    atp: 92,
    fadigaLocal: 4,
    fadigaCentral: 2,
    rpe: 0.5,
    hz: 22.5, hzEnviado: 22.5, qHz:10, qEnviado:10, mHz:10, mEnviado:10, co2Central:10,
    snsEf:22, psnsEf:60, neNeural:.22, neAdrenal:.1, nePlasma:.19, fcComando:68,
    vo2:.245, demandaO2:.245, entrega:1, ritmoPedido:0,
    aguaL:42, suorL:0, urinaL:0, perdaRespL:0, evap:0, cao2:.2, extracaoO2:.245/5.2, glicogenio:400, ambiente:{...AMBIENTE_BASE},
    adrenalina: 12,
    cortisol: 18,
    insulina: 40,
    adh: 35,
    aldo: 30,
    ve: 7,
  };
}

function restSevere(): Severe {
  return { glic: 0, pa: 0, temp: 0, o2: 0, fc: 0, vol: 0, k: 0, gap: 0 };
}

export function createSim(): SimState {
  return {
    phase: "ready",
    votacao:{aberta:false,definida:false,votos:{}},
    config: {
      provaId: "10k",
      accel: 5,
      somAluno: false,
      somTelao: false,
      ritmoAlvo: 11,
      cenario: "referencia", ambienteManual:{...AMBIENTE_BASE},
    },
    controls: restControls(),
    manual: emptyManual(),
    vitals: restVitals(),
    simTime: 0,
    severe: restSevere(),
    failReason: null,
    log: [],
    flags: { hot: false, lowG: false, lowP: false, lowO: false, hormone: false },
  };
}

export function pushLog(s: SimState, text: string) {
  if (s.log[0]?.text === text) return;
  s.log.unshift({ t: s.simTime, text });
  if (s.log.length > 8) s.log.length = 8;
}

export function resetBody(s: SimState) {
  const config = s.config;
  const controls = s.controls;
  const manual = s.manual;
  const next = createSim();
  s.phase = "ready";
  s.votacao.aberta = false;
  s.config = config;
  s.controls = controls;
  s.manual = manual;
  s.vitals = next.vitals;
  s.simTime = 0;
  s.severe = next.severe;
  s.failReason = null;
  s.log = [];
  s.flags = next.flags;
}

export function startRace(s: SimState) {
  if(s.votacao.aberta) return;
  if (s.phase === "failed" || s.phase === "finished") resetBody(s);
  s.phase = "running";
  pushLog(s, "Largada. O corpo saiu do repouso.");
}

export function pauseRace(s: SimState) {
  if (s.phase === "running") s.phase = "paused";
}

export function cadenceOf(forca: number) {
  return 110 + forca * 0.9;
}

export function paceCommand(passada: number, forca: number) {
  const mps = passada * (cadenceOf(forca) / 60);
  return clamp(mps * 3.6, 0, 22);
}

function wantForca(pace: number, passada: number) {
  const cadence = (pace / 3.6) * 60 / Math.max(0.8, passada);
  return clamp((cadence - 110) / 0.9, 0, 100);
}

// Todos os coeficientes não dimensionais são parâmetros pedagógicos, não medições clínicas.
export function ambienteAlvo(s: SimState): Ambiente {
  if(s.config.cenario === "manual") return s.config.ambienteManual;
  if(s.config.cenario !== "dinamico") return AMBIENTE_BASE;
  // Percurso determinístico: transições suaves conforme distância, sem teletransporte de altitude.
  const p=clamp(s.vitals.dist/provaById(s.config.provaId).km,0,1);
  const pulse=(a:number,b:number)=>p<=a||p>=b?0:Math.sin(Math.PI*(p-a)/(b-a));
  const hot=pulse(.12,.70), hill=pulse(.35,.65), wind=pulse(.58,.9);
  // Pressão barométrica vinculada a uma elevação moderada: não simula salto a grande altitude.
  const elevation=35*hill;
  return {temperatura:20+12*hot,umidade:50+30*hot,pressao:760*Math.exp(-elevation/8430),vento:18*wind,direcao:180,inclinacao:3*Math.cos(Math.PI*clamp((p-.35)/.3,0,1))*hill,radiacao:100+550*hot};
}
export function demandaO2(pace:number,e:Ambiente) {
  const speed=Math.max(0,pace)/3.6;
  const angle=e.direcao*Math.PI/180; // 0 favorável, 180 contrário
  const airX=speed-e.vento/3.6*Math.cos(angle), airY=e.vento/3.6*Math.sin(angle);
  const relative=Math.hypot(airX,airY);
  // ACSM: custo em plano e componente de inclinação; arrasto relativo agregado (P).
  const grade=clamp(e.inclinacao/100,-.05,.08);
  const cost=Math.max(.14,.20+.9*grade);
  const drag=clamp(.008*(relative*airX-speed*speed),-.12,.35);
  return .245+70/1000*cost*speed*60*(1+drag);
}
export function sensoryTargets(pam:number,po2:number,pco2:number,intensity:number,fatigue:number) {
  const ref=90+15*clamp(intensity,0,1);
  return {baro:5+35/(1+Math.exp(-(pam-ref)/12)),quimio:clamp(10+20*clamp((pco2-40)/15,-.4,2)+30*clamp((60-po2)/30,0,2),0,100),muscular:clamp(10+30*clamp(intensity,0,1.2)+20*fatigue/100,0,100)};
}
function integrateSensors(s:SimState,dt:number,i:number) {
  const v=s.vitals,g=s.controls.sensores.ganho;
  const t=sensoryTargets(v.pam,v.po2,v.pco2,i,v.fadigaLocal);
  v.hz=t.baro;v.qHz=t.quimio;v.mHz=t.muscular;
  const sent=(old:number,target:number,base:number,max:number)=>approach(old,clamp(base+g*(target-base),0,max),dt,1/g);
  v.hzEnviado=sent(v.hzEnviado,t.baro,22.5,60);v.qEnviado=sent(v.qEnviado,t.quimio,10,100);v.mEnviado=sent(v.mEnviado,t.muscular,10,100);
  v.co2Central=approach(v.co2Central,clamp(10+2*(v.pco2-40),0,100),dt,8);
}
function intensityOf(pace:number,e:Ambiente) {return clamp(demandaO2(pace,e)/3.5,0,1.5);}
function autopilot(s: SimState, dt: number) {
  const v=s.vitals,c=s.controls,alvo=s.config.ritmoAlvo;
  const a=(x:number,y:number,t:number)=>approach(x,y,dt,t);
  if(!s.manual.sensores)c.sensores.ganho=a(c.sensores.ganho,1,3);
  const i=intensityOf(v.ritmoPedido,v.ambiente);
  if(!s.manual.centro){
    // Apenas aferências recebidas, comando motor antecipatório e RPE (não PA/gases crus).
    c.centro.sns=a(c.centro.sns,clamp(15+65*i-3*Math.max(0,v.rpe-8),0,100),4);
    c.centro.psns=a(c.centro.psns,clamp(65-80*i,0,100),4);
  }
  if(!s.manual.coracao){
    c.coracao.fc=a(c.coracao.fc,v.fcComando,3);
    c.coracao.vs=a(c.coracao.vs,clamp(72+50*i,30,110),5);
    c.coracao.tonus=clamp(c.coracao.tonus+dt*.13*(90+15*Math.min(i,1)-v.pam),0,100);
  }
  if(!s.manual.resp){
    const vco2=.85*v.vo2+Math.max(0,i-1)*.3;
    const va=863*vco2/40;
    const f=clamp(12+30*i+Math.max(0,v.qEnviado-10)*.1+Math.max(0,v.co2Central-10)*.06,8,52);
    c.resp.fr=a(c.resp.fr,f,4);
    c.resp.vc=a(c.resp.vc,clamp(va/f+.15+(v.pco2-40)*.025,.35,2.6),4);
  }
  if(!s.manual.renal){
    c.renal.filtracao=a(c.renal.filtracao,clamp(1-2.5*(1-v.volume),.4,1.6),8);
    c.renal.reabsorcao=a(c.renal.reabsorcao,clamp(1.05+2*(1-v.volume),.4,1.5),8);
  }
  if(!s.manual.endo){
    c.endo.adrenalina=a(c.endo.adrenalina,clamp(10+45*i+.8*Math.max(0,80-v.glicemia),0,100),10);
    c.endo.noradrenalina=a(c.endo.noradrenalina,clamp(10+25*i,0,100),10);
    c.endo.insulina=a(c.endo.insulina,clamp(35-25*i+.9*(v.glicemia-90),0,100),10);
    c.endo.cortisol=a(c.endo.cortisol,clamp(15+25*i,0,100),12);
    c.endo.adh=a(c.endo.adh,clamp(25+250*(1-v.volume),0,100),10);
    c.endo.aldo=a(c.endo.aldo,clamp(25+200*(1-v.volume),0,100),12);
  }
  if(!s.manual.pele){
    c.pele.suor=a(c.pele.suor,clamp(14+70*(v.temp-37)+10*i,0,100),6);
    c.pele.vaso=a(c.pele.vaso,clamp(15+45*(v.temp-37),0,100),6);
  }
  if(!s.manual.musculo){
    let want=alvo;
    if(v.atp<55||v.glicemia<65||v.temp>39.1||v.po2<72||v.volume<.83||v.glicogenio<30)want*=.72;
    while(want>6 && demandaO2(want,v.ambiente)>3.05)want-=.1;
    // Compensa perdas moderadas sem ordenar velocidade ilimitada.
    const requested=want/Math.max(.82,v.entrega);
    c.musculo.forca=a(c.musculo.forca,clamp(22+want*3,0,100),5);
    c.musculo.passada=a(c.musculo.passada,clamp(requested/(.06*cadenceOf(c.musculo.forca)),.8,2.2),6);
  }
}

function fail(s: SimState, reason: string) {
  s.phase = "failed";
  s.failReason = reason;
  s.vitals.ritmo = 0;
  pushLog(s, reason);
}

export function step(s: SimState, dtSim: number) {
  if (s.phase !== "running") return;
  const dt = clamp(dtSim, 0, 0.5);
  if (dt <= 0) return;
  const c=s.controls,v=s.vitals;
  const target=ambienteAlvo(s);
  for(const k of Object.keys(ENV_LIMITS) as (keyof Ambiente)[]) {
    if(k==="direcao"){v.ambiente[k]=target[k];continue;}
    const [lo,hi]=ENV_LIMITS[k];v.ambiente[k]=approach(v.ambiente[k],clamp(target[k],lo,hi),dt,15);
  }
  const i=intensityOf(v.ritmoPedido,v.ambiente);
  integrateSensors(s,dt,i);
  autopilot(s,dt);
  const eB=clamp((22.5-v.hzEnviado)/17.5,-1,1), eQ=clamp((v.qEnviado-10)/40,0,1), eM=clamp((v.mEnviado-10)/50,0,1);
  v.snsEf=clamp(c.centro.sns+20*eB+8*eQ+8*eM,0,100);
  v.psnsEf=clamp(c.centro.psns-20*eB-8*eQ,0,100);
  v.neNeural=approach(v.neNeural,v.snsEf/100,dt,2);
  v.neAdrenal=approach(v.neAdrenal,c.endo.noradrenalina/100,dt,60);
  v.nePlasma=approach(v.nePlasma,.75*v.neNeural+.25*v.neAdrenal,dt,45);
  v.adrenalina=approach(v.adrenalina,c.endo.adrenalina,dt,70);
  v.insulina=approach(v.insulina,c.endo.insulina,dt,60);
  v.cortisol=approach(v.cortisol,c.endo.cortisol,dt,200);
  v.adh=approach(v.adh,c.endo.adh,dt,90);
  v.aldo=approach(v.aldo,c.endo.aldo,dt,120);
  v.fcComando=clamp(85+95*v.neNeural-45*v.psnsEf/100+12*v.adrenalina/100+3*(v.temp-37),40,200);
  const gap=Math.abs(c.coracao.fc-v.fcComando);
  v.fc=approach(v.fc,.65*c.coracao.fc+.35*v.fcComando,dt,3);
  const fill=clamp(1-Math.max(0,v.fc-175)/250,.65,1);
  v.vsEfetivo=approach(v.vsEfetivo,clamp(c.coracao.vs*fill*(.75+.25*v.volume)*(1+.10*v.neNeural),20,130),dt,5);
  v.dc=v.fc*v.vsEfetivo/1000;
  // R em mmHg.min/L; vasodilatação metabólica e cutânea compete com SNS.
  const R=17*Math.exp(1.6*(c.coracao.tonus/100-.5)+.6*v.neNeural+.15*v.nePlasma-1.45*i-.45*c.pele.vaso/100);
  v.pam=approach(v.pam,clamp(3+v.dc*R*v.volume,35,180),dt,3.5);
  const pp=clamp(v.vsEfetivo*.52,22,78);v.pas=v.pam+pp*2/3;v.pad=v.pam-pp/3;
  const va=Math.max(.5,(c.resp.vc-.15)*c.resp.fr);v.ve=c.resp.fr*c.resp.vc;
  const vco2=.85*v.vo2+Math.max(0,i-1)*.3;
  v.pco2=approach(v.pco2,clamp(863*vco2/va,12,78),dt,8);
  v.po2=approach(v.po2,clamp(.2095*(v.ambiente.pressao-47)-v.pco2/.8-6,20,130),dt,8);
  const minDt=dt/60;
  // Água corporal e volume efetivo distintos; sem reposição nem ganho renal artificial.
  const sweat=c.pele.suor/100*1.25/60;
  const urine=Math.max(.00015,.0014*c.renal.filtracao/(Math.max(.4,c.renal.reabsorcao)*(1+v.adh/100+v.aldo/200)));
  const breath=.0005+.00002*v.ve;
  v.suorL+=sweat*minDt;v.urinaL+=urine*minDt;v.perdaRespL+=breath*minDt;
  v.aguaL=Math.max(0,v.aguaL-(sweat+urine+breath)*minDt);
  v.volume=clamp(1-(42-v.aguaL)*.075,.6,1);
  v.na=clamp(v.na+(sweat*.6+(v.aldo-30)*.0008)*minDt,120,155);
  v.k=clamp(v.k+((1.05-c.renal.filtracao)*.04-(v.aldo-30)*.001+Math.max(0,v.pco2-48)*.004)*minDt,2.8,7.2);
  // Calor: metabolismo O2, trabalho, perdas secas e evaporação limitada por UR/vento.
  const e=v.ambiente;const rel=Math.hypot(v.ritmo/3.6-e.vento/3.6*Math.cos(e.direcao*Math.PI/180),e.vento/3.6*Math.sin(e.direcao*Math.PI/180));
  const skin=34+.5*(v.temp-37);
  const dry=(skin-e.temperatura)*(7+5*Math.sqrt(rel))*(.4+.6*c.pele.vaso/100);
  const evapCap=Math.max(0,(1-e.umidade/100)*(800+200*Math.sqrt(rel)));
  const evaporated=Math.min(sweat*1000*2430/60,evapCap);v.evap=sweat>0?clamp(evaporated/(sweat*1000*2430/60),0,1):0;
  const metabolic=v.vo2*20100/60;const heat=.77*metabolic+e.radiacao*.14-dry-evaporated-20;
  v.temp=clamp(v.temp+heat*dt/(70*3500),35,42);
  v.ritmoPedido=paceCommand(c.musculo.passada,c.musculo.forca);
  v.demandaO2=demandaO2(v.ritmoPedido,e);
  const sat=1/(1+Math.pow(26.8/Math.max(1,v.po2),2.7));
  const cao2=(1.34*15*sat+.003*v.po2)/100;v.cao2=cao2; // L O2/L de sangue
  const capacity=Math.min(3.5,v.dc*cao2*.85)*clamp(1-.12*c.pele.vaso/100,.8,1);
  const available=clamp(capacity/Math.max(.245,v.demandaO2),.1,1);
  const gluc=clamp((v.glicemia-25)/45,.2,1);
  const thermal=Math.exp(-.12*Math.max(0,v.temp-38.2));
  const iNew=intensityOf(v.ritmoPedido,e);
  const fEq=clamp(.20*iNew+1.8*Math.max(0,iNew-.80)+.5*(1-available),0,1)*100;
  v.fadigaLocal=approach(v.fadigaLocal,fEq,dt,600);
  v.fadigaCentral=approach(v.fadigaCentral,100*clamp(.12*iNew+.2*Math.max(0,v.temp-38),0,1),dt,900);
  v.atp=approach(v.atp,100*clamp(available*gluc,.05,1),dt,20);
  v.entrega=clamp(Math.min(available,v.atp/100,gluc)*(1-.12*v.fadigaLocal/100)*(1-.10*v.fadigaCentral/100)*thermal,.35,1);
  v.ritmo=v.ritmoPedido*v.entrega;
  v.vo2=Math.min(capacity,approach(v.vo2,Math.min(capacity,demandaO2(v.ritmo,e)),dt,12));
  v.extracaoO2=v.vo2/Math.max(.001,v.dc);
  // Reserva de glicogênio agregada (g), consumo proporcional ao metabolismo; P.
  v.glicogenio=Math.max(0,v.glicogenio-Math.max(0,v.vo2-.245)*.65*minDt);
  const reserve=clamp(v.glicogenio/40,0,1);
  const release=.70+reserve*(.25+v.adrenalina*.038+v.cortisol*.014+v.nePlasma*.15+(v.glicemia<70?.7:0));
  const uptake=.42+v.insulina*.03+v.ritmo*.115;
  v.glicemia=clamp(v.glicemia+(release-uptake)*minDt,18,280);
  v.rpe=clamp(10*iNew*.65+v.fadigaLocal/35+v.fadigaCentral/40+Math.max(0,v.temp-37.4)*1.5+Math.max(0,72-v.glicemia)/16+Math.max(0,82-v.po2)/18,0,10);

  v.dist += (v.ritmo * dt) / 3600;
  s.simTime += dt;

  const tick = (key: keyof Severe, on: boolean) => {
    s.severe[key] = on ? s.severe[key] + dt : 0;
  };
  tick("glic", v.glicemia <= 40);
  tick("pa", v.pam < 58 || v.pas < 72);
  tick("temp", v.temp >= 40.5);
  tick("o2", v.po2 < 48);
  tick("fc", (v.fc > 192 || v.fc < 34) && v.ritmo > 2);
  tick("vol", v.volume <= 0.74);
  tick("k", v.k >= 6.3);
  tick("gap", gap > 35 && v.ritmo > 3);

  if (!s.flags.lowG && v.glicemia < 60) {
    s.flags.lowG = true;
    pushLog(s, "Glicemia caindo. Compare a mobilização de glicose e o consumo no esforço.");
  }
  if (v.glicemia > 75) s.flags.lowG = false;
  if (!s.flags.hot && v.temp >= 38.4) {
    s.flags.hot = true;
    pushLog(s, "Temperatura subindo. Compare produção de calor e capacidade de dissipação.");
  }
  if (v.temp < 37.8) s.flags.hot = false;
  if (!s.flags.lowP && v.pam < 75) {
    s.flags.lowP = true;
    pushLog(s, "Pressão baixa. Volume, tônus ou débito não estão dando conta.");
  }
  if (v.pam > 88) s.flags.lowP = false;
  if (!s.flags.lowO && v.po2 < 80) {
    s.flags.lowO = true;
    pushLog(s, "Oxigênio arterial caiu. Compare a ventilação com a pressão atmosférica.");
  }
  if (v.po2 > 90) s.flags.lowO = false;

  const reached = (key: keyof Severe, sec: number) => s.severe[key] + 1e-9 >= sec;
  const corte =
    reached("glic", 8) ? "Hipoglicemia. A glicemia chegou a 40 mg/dL e o atleta desmaiou." :
    reached("temp", 10) ? "Intermação. A temperatura central passou de 40,5 °C." :
    reached("o2", 10) ? "Hipóxia. O oxigênio arterial não sustentou o esforço." :
    reached("pa", 12) ? "Choque. A pressão arterial não sustentou a prova." :
    reached("vol", 10) ? "Hipovolemia. O volume sanguíneo caiu demais." :
    reached("k", 12) ? "Hipercalemia. O potássio alto ameaça o ritmo cardíaco." :
    reached("fc", 8) ? "Colapso cardíaco. A frequência ficou incompatível com o esforço." :
    reached("gap", 45) ? "Descompasso. O coração não obedeceu o comando autonômico." :
    null;

  const prova = provaById(s.config.provaId);
  if (v.dist >= prova.km) {
    v.dist = prova.km;
    v.ritmo = 0;
    s.phase = "finished";
    s.failReason = null;
    if (corte) pushLog(s, "Corte simultâneo à chegada (regra didática): " + corte);
    pushLog(s, "Chegada. O organismo segurou a prova.");
    return;
  }

  if (corte) fail(s, corte);
}

export type Band = "ok" | "warn" | "bad";

export function bandOf(kind: "fc" | "pam" | "po2" | "pco2" | "temp" | "gli" | "vol", n: number): Band {
  if (kind === "fc") return n < 45 || n > 185 ? "bad" : n < 55 || n > 165 ? "warn" : "ok";
  if (kind === "pam") return n < 65 ? "bad" : n < 80 || n > 140 ? "warn" : "ok";
  if (kind === "po2") return n < 60 ? "bad" : n < 85 ? "warn" : "ok";
  if (kind === "pco2") return n < 25 || n > 55 ? "bad" : n < 33 || n > 47 ? "warn" : "ok";
  if (kind === "temp") return n >= 39.5 ? "bad" : n >= 38 ? "warn" : "ok";
  if (kind === "gli") return n <= 50 ? "bad" : n < 70 || n > 160 ? "warn" : "ok";
  return n < 0.8 ? "bad" : n < 0.92 ? "warn" : "ok";
}

export function packState(s: SimState) {
  return {
    phase: s.phase,
    votacao: s.votacao,
    config: s.config,
    controls: s.controls,
    manual: s.manual,
    vitals: s.vitals,
    simTime: s.simTime,
    severe: s.severe,
    failReason: s.failReason,
    log: s.log,
    flags: s.flags,
  };
}

export type Pack = ReturnType<typeof packState>;

export function asPack(raw: unknown): Pack | null {
  if (!raw || typeof raw !== "object") return null;
  const o = raw as Pack;
  if (!o.vitals || !o.controls || !o.config || !o.manual || !o.phase || !o.votacao || !o.vitals.ambiente || !Number.isFinite(o.vitals.vo2) || !Number.isFinite(o.controls.endo?.noradrenalina)) return null;
  return o;
}

export function applyPack(s: SimState, pack: Pack, keep: GroupId | null) {
  const mine = keep ? { ...s.controls[keep] } : null;
  const mineManual = keep ? s.manual[keep] : false;
  s.phase = pack.phase;
  s.votacao = pack.votacao ?? {aberta:false,definida:false,votos:{}};
  s.config = pack.config;
  s.controls = pack.controls;
  s.manual = pack.manual;
  s.vitals = pack.vitals;
  s.simTime = pack.simTime;
  s.severe = pack.severe;
  s.failReason = pack.failReason;
  s.log = pack.log ?? [];
  s.flags = pack.flags ?? s.flags;
  if (keep && mine) {
    Object.assign(s.controls[keep], mine);
    s.manual[keep] = mineManual;
  }
}
