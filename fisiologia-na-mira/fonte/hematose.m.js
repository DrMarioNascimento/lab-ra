import {lim,pergunta,espera,freio} from './comum.js'
export {responde,segue} from './comum.js'
export const hill=p=>{const a=Math.pow(Math.max(1,p)/27,2.7);return a/(1+a)}
const A=(x,y)=>({x,y})
export const FASES=[null,
 {n:'Repouso',pos:[A(.22,.42),A(.74,.33),A(.5,.7)],pmax:104,ar:3,resp:2.6,met:.8,troca:8.5,meta:0.924,sv:.75,dur:58,dano:0.85},
 {n:'Esforço',pt:0.804,pos:[A(.2,.3),A(.68,.24),A(.82,.55),A(.42,.52),A(.24,.77)],pmax:104,ar:4,resp:2.5,met:.781,troca:7,meta:0.895,sv:.45,dur:62,dano:.78,tampa:1,tb:.333},
 {n:'Altitude',pe:0.546,pt:0.83,pos:[A(.2,.3),A(.68,.24),A(.82,.55),A(.42,.52),A(.24,.77)],pmax:63,ar:4,resp:2.5,met:.88,troca:8.793,meta:0.812,sv:.5,dur:59,dano:1,tampa:1,tb:.353,embolia:1}]
export const PERG=[null,[
['Só sobrou um sopro. Em qual alvéolo ele rende mais?',['No que tem sangue e pouco ar','No que tem ar e pouco sangue','No maior, tanto faz o sangue'],'Troca de gás pede os dois juntos: ar chegando e sangue passando.'],
['O que faz o O₂ passar do alvéolo para o sangue?',['A diferença de pressão parcial','Uma bomba da membrana que gasta ATP','A força do batimento cardíaco'],'O O₂ se difunde de onde a pressão parcial é maior para onde é menor.'],
['Alvéolo com ar e sem sangue: como se chama?',['Espaço morto alveolar','Shunt intrapulmonar','Volume residual do pulmão'],'O ar entra e sai sem trocar gás.'],
['Quem leva quase todo o O₂ no sangue?',['A hemoglobina','O plasma, dissolvido','O bicarbonato'],'Cerca de 98% do O₂ viaja na hemoglobina.'],
['Sangue que passa por alvéolo sem ar sai como?',['Quase igual a como entrou','Bem oxigenado do mesmo jeito','Sem nenhum gás carbônico'],'É o efeito shunt: o sangue passa e não se oxigena.']],[
['No exercício, a hemácia passa mais depressa pelo capilar. E a troca?',['Quase sempre ainda se completa','Nunca chega a se completar direito','Só ocorre na expiração'],'Em pessoa saudável sobra tempo: a troca se completa no começo do capilar.'],
['O alvéolo entupiu. O que o vaso dele faz?',['Contrai e desvia o sangue','Dilata e recebe mais sangue','Continua do mesmo jeito'],'É a vasoconstrição hipóxica: o sangue vai para onde há ar.'],
['Encher demais um alvéolo compensa outro sem ar?',['Não, a hemoglobina já satura','Sim, sobra O₂ para os dois','Sim, se a pessoa respirar fundo'],'Perto de 100% a curva fica plana: não cabe quase nada a mais.'],
['No esforço, a parte de cima do pulmão recebe o quê?',['Mais sangue que no repouso','Menos sangue que no repouso','Só ar, sem nenhum sangue'],'A pressão na artéria pulmonar sobe e abre mais capilares.'],
['O sangue venoso chega mais pobre em O₂ no esforço. Por quê?',['O músculo retirou mais O₂','O pulmão parou de trocar','A hemoglobina foi destruída'],'O músculo extrai mais, e a diferença arteriovenosa aumenta.']],[
['Na altitude, o que cai no ar que você respira?',['A pressão parcial de O₂','A porcentagem de O₂ no ar','A quantidade de hemoglobina'],'O ar continua com 21% de O₂. O que cai é a pressão.'],
['Qual é a primeira resposta do corpo à altitude?',['Respirar mais','Fabricar mais hemácias','Diminuir a frequência cardíaca'],'Os quimiorreceptores percebem o O₂ baixo em minutos. Hemácia nova leva dias.'],
['Um coágulo fechou o vaso de um alvéolo. O que ele vira?',['Espaço morto','Shunt','Alvéolo saturado'],'O ar entra, mas não há sangue para receber o O₂.'],
['Dias na altitude: qual hormônio aumenta?',['Eritropoetina','Hormônio antidiurético','Calcitonina'],'O rim libera eritropoetina, e a medula óssea faz mais hemácias.'],
['Por que na altitude cada queda de pressão pesa mais?',['A curva da hemoglobina fica íngreme','A hemoglobina perde todo o seu ferro','O sangue para de carregar o CO₂ do corpo'],'Abaixo de 60 mmHg, pouca queda na pressão derruba muito a saturação.']]]
export function novo(fase=1,sem=Math.random){const F=FASES[fase],s={F,fase,sem,t:0,est:'corre',ev:[],usadas:[],pontos:0,vida:.75,ar:F.ar,resp:0,sat:.95,prosQ:[F.dur*.33,F.dur*.68],troca:F.troca,usados:0,bons:0,perd:{tampa:0,seco:0,cheio:0},alv:F.pos.map((p,i)=>({...p,i,q:1,qa:1,p:F.pmax*.85,tampa:0,emb:0,b:0}))};s.premio=()=>{s.vida=Math.min(1,s.vida+.15)};sorteia(s,1);return s}
function sorteia(s,ini){const n=s.alv.length,F=s.F,b=n===3?[1.9,.8,.25]:[1.9,1.4,.9,.5,.2];for(let i=n-1;i>0;i--){const j=Math.floor(s.sem()*(i+1));[b[i],b[j]]=[b[j],b[i]]}s.alv.forEach((a,i)=>{a.qa=b[i];a.tampa=0;a.emb=0;if(ini)a.q=b[i]});if(!ini){const L=[...s.alv].sort(()=>s.sem()-.5);if(F.tampa&&s.sem()<(F.pt||.75)){const a=L.pop();a.tampa=1;a.tt=0;s.ev.push(['tampa',a])}if(F.embolia&&s.sem()<(F.pe||.6)){const a=L.pop();a.emb=1;a.qa=0;s.ev.push(['emb',a])}s.ev.push(['troca'])}}
export function adia(s,dt){s.troca+=dt;s.t-=dt}
export function sopra(s,i){if(s.est!=='corre')return;if(s.ar<1){s.ev.push(['sem']);return}s.ar--;s.usados++;const a=s.alv[i];a.b=1;if(a.tampa){s.perd.tampa++;s.vida-=s.F.tb||0;s.ev.push(['bloq',a]);return}if(a.q<.12)s.perd.seco++;else if(a.p>s.F.pmax*.86)s.perd.cheio++;else s.bons++;a.p+=(s.F.pmax-a.p)*.62;s.ev.push(['sopro',a])}
export function passo(s,dt){if(espera(s,dt))return;s.t+=dt;const F=s.F;s.resp+=dt/F.resp;if(s.resp>=1){s.resp=0;s.ar=F.ar;s.ev.push(['inspira'])}s.troca-=dt;if(s.troca<=0){s.troca=F.troca*(.9+s.sem()*.25);sorteia(s)}
 let Q=0,C=0;for(const a of s.alv){a.b=Math.max(0,a.b-dt*3);if(a.tampa){a.tt+=dt;if(a.tt>(F.hpv||3))a.qa=.15}a.q+=(a.qa-a.q)*dt*1.6;a.p-=(a.p-34)*dt*(.03+.23*a.q*F.met);a.s=Math.max(F.sv,hill(a.p));Q+=a.q;C+=a.q*a.s}
 s.sat+=(C/Q-s.sat)*Math.min(1,dt*1.6);const d=s.sat-F.meta;if(s.t>3){if(d>=0){s.vida=Math.min(1,s.vida+.022*dt);s.pf=(s.pf||0)+dt*8;if(s.pf>=1){s.pontos+=Math.floor(s.pf);s.pf%=1}}else s.vida-=F.dano*freio(s.vida)*dt*Math.min(.16,.03+Math.abs(d)*1.5)}
 if(s.vida<=0){s.vida=0;s.est='fim';s.ev.push(['fim',false]);return}if(s.prosQ[0]<=s.t){s.prosQ.shift();pergunta(s,PERG[s.fase]);return}
 if(s.t>=F.dur){s.est='fim';s.pontos+=Math.round(s.vida*100);s.ev.push(['fim',true])}}
