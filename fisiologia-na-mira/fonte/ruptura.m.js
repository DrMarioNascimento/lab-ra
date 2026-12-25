import {lim,pergunta,espera,freio} from './comum.js'
export {responde,segue} from './comum.js'
export const FASES=[null,
 {n:'Tampão',int:4.7,vel:1.22,dur:56,dano:0.91,armas:['plaq']},
 {n:'Fibrina',int:5.2,vel:1.22,dur:62,dano:0.57,armas:['plaq','fib']},
 {n:'Hora de limpar',int:4.8,vel:1.1,dur:66,dano:0.63,armas:['plaq','fib','plas'],velho:.36}]
export const PERG=[null,[
['O que faz a plaqueta grudar na lesão?',['O colágeno que ficou exposto','A hemoglobina que vazou','O excesso de O₂ que há no sangue'],'O vaso rompido expõe colágeno. O fator de von Willebrand ajuda a prender a plaqueta.'],
['Qual é a primeira resposta do vaso rompido?',['Contrair','Dilatar','Formar fibrina'],'A vasoconstrição diminui a perda logo de início.'],
['Você continuou atirando com a lesão fechada. Qual é o risco?',['Entupir o vaso','Abrir outra lesão','Acabar com as hemácias'],'Tampão grande demais atrapalha o fluxo.'],
['Por que o tampão não cresce pelo vaso saudável?',['O endotélio solta freios, como óxido nítrico','As hemácias empurram todas as plaquetas para longe','A parede do vaso é lisa demais para grudar'],'O endotélio íntegro libera prostaciclina e óxido nítrico, que inibem as plaquetas.'],
['De onde vêm as plaquetas?',['De pedaços do megacariócito','De hemácias que envelheceram','De linfócitos ativados'],'O megacariócito fica na medula óssea e solta fragmentos: as plaquetas.']],[
['O tampão sem fibrina rompeu. O que faltou?',['A rede que prende tudo','Mais oxigênio no tampão','Mais água no plasma'],'A fibrina forma a malha que firma o tampão de plaquetas.'],
['Quem transforma fibrinogênio em fibrina?',['A trombina','A plasmina','A heparina'],'A trombina corta o fibrinogênio, e os fios de fibrina se formam.'],
['Qual vitamina o fígado usa para fazer fatores da coagulação?',['Vitamina K','Vitamina C','Vitamina D'],'Fatores II, VII, IX e X dependem dela.'],
['Qual íon a cascata da coagulação precisa?',['Cálcio','Cloreto','Lítio'],'Sem Ca²⁺ a cascata para. Por isso o tubo de coleta pode levar um quelante.'],
['Na hemofilia A falta qual fator?',['Fator VIII','Fator de von Willebrand','Fibrinogênio'],'O tampão de plaquetas se forma, mas a fibrina demora.']],[
['A lesão cicatrizou. Quem desmancha o coágulo?',['A plasmina','A trombina','A plaqueta'],'A plasmina corta a fibrina: é a fibrinólise.'],
['Dissolver o coágulo cedo demais causa o quê?',['O sangramento volta','O vaso cicatriza antes','As plaquetas se multiplicam'],'Sem a cicatriz pronta, a lesão abre de novo.'],
['Um coágulo se soltou e parou no pulmão. O que é isso?',['Embolia pulmonar','Edema pulmonar','Hemofilia adquirida'],'Trombo é o que fica no lugar. Êmbolo é o que viaja.'],
['Muitas horas sem mexer as pernas aumenta o risco de quê?',['Trombose','Hemofilia','Anemia'],'O sangue fica mais parado na veia. Mexer a panturrilha ajuda.'],
['O que o AAS em dose baixa faz?',['Freia a agregação das plaquetas','Dissolve o coágulo que já está pronto','Aumenta a produção de fibrina'],'O ácido acetilsalicílico bloqueia o tromboxano A₂ da plaqueta.']]]
export function novo(fase=1,sem=Math.random){const F=FASES[fase];const s={F,fase,sem,t:0,est:'corre',ev:[],usadas:[],pontos:0,sangue:1,fluxo:1,les:[],prox:1.2,z0:0,prosQ:[F.dur*.34,F.dur*.68],ultA:0,fech:0,passou:0,exc:0,err:0,id:0,cad:0};s.premio=()=>{s.sangue=Math.min(1,s.sangue+.12);s.fluxo=Math.min(1,s.fluxo+.12)};return s}
export function adia(s,dt){s.t-=dt;for(const l of s.les)l.z=Math.min(l.z,6)}
// z: distância até você (some em 1.6); a: ângulo na parede
export const fresca=l=>!l.velho,fechada=l=>l.velho?l.cl<=0:l.p>=1
export function atira(s,id,arma){if(s.est!=='corre'||s.cad>0)return;s.cad=.11;s.ev.push(['tiro',{id,arma}]);const l=s.les.find(l=>l.id===id);if(!l){s.fluxo-=.03*s.F.dano*freio(s.fluxo);s.err++;s.ev.push(['parede',arma]);return}
 if(l.velho){if(arma==='plas'){l.cl-=.5;if(l.cl<=0&&!l.ok){l.ok=1;s.pontos+=25;s.fluxo=Math.min(1,s.fluxo+.05);s.ev.push(['limpou',l])}else s.ev.push(['acerta',l])}else{l.cl=Math.min(1.6,l.cl+.2);s.fluxo-=.05*s.F.dano*freio(s.fluxo);s.exc++;s.ev.push(['sobra',l])}return}
 if(arma==='plaq'){if(l.p<1){l.p=Math.min(1,l.p+.26);s.ev.push(['acerta',l]);if(l.p>=1){l.tp=0;if(s.F.armas.length===1){l.ok=1;s.fech++;s.pontos+=25;s.ev.push(['fechou',l])}else s.ev.push(['tampou',l])}}else{l.sob=(l.sob||0)+1;s.fluxo-=.055*s.F.dano*freio(s.fluxo);s.exc++;s.ev.push(['sobra',l])}}
 else if(arma==='fib'){if(l.p<1){s.err++;s.ev.push(['cedo',l])}else if(l.f<1){l.f+=.5;s.ev.push(['acerta',l]);if(l.f>=1){l.ok=1;s.fech++;s.pontos+=30;s.ev.push(['fechou',l])}}else{l.sob=(l.sob||0)+1;s.fluxo-=.055*s.F.dano*freio(s.fluxo);s.exc++;s.ev.push(['sobra',l])}}
 else{if(l.p>0||l.f>0){l.p=Math.max(0,l.p-.5);l.f=0;l.ok=0;s.err++;s.ev.push(['abriu',l])}}}
export function passo(s,dt){if(espera(s,dt))return;s.t+=dt;s.cad-=dt;const F=s.F,v=F.vel;s.z0+=v*dt*1.6;s.prox-=dt
 if(s.prox<=0&&s.t<F.dur-6){const velho=F.velho&&s.sem()<F.velho;let a;do a=s.sem()*6.283;while(Math.abs(Math.atan2(Math.sin(a-s.ultA),Math.cos(a-s.ultA)))<.9);s.ultA=a;s.les.push({id:++s.id,a,z:13,p:0,f:0,velho,cl:velho?1:0,g:.8+s.sem()*.35});s.prox=F.int*(1-.28*s.t/F.dur)*(.8+s.sem()*.4)}
 let per=0;for(const l of s.les){l.z-=v*dt;if(!l.velho){const ab=(1-l.p)*l.g;per+=ab*(l.z<11?1:.3);if(l.p>=1&&l.f<1&&F.armas.length>1){l.tp+=dt;if(l.tp>4){l.p=.45;l.tp=0;s.ev.push(['rompeu',l])}}}
  if(l.z<=1.6){l.fim=1;if(l.velho){if(l.cl>0){s.fluxo-=.15*F.dano*freio(s.fluxo);s.passou++;s.ev.push(['ficou',l])}}else if(!l.ok){s.sangue-=F.dano*freio(s.sangue)*(.05+.12*(1-l.p));s.passou++;s.ev.push(['escapou',l])}}}
 s.les=s.les.filter(l=>!l.fim);s.per=per;s.sangue-=F.dano*freio(s.sangue)*per*.018*dt;s.fluxo=Math.min(1,s.fluxo+.011*dt)
 if(s.sangue<=0||s.fluxo<=0){s.causa=s.sangue<=0?'sangue':'fluxo';s.sangue=Math.max(0,s.sangue);s.fluxo=Math.max(0,s.fluxo);s.est='fim';s.ev.push(['fim',false]);return}
 if(s.prosQ[0]<=s.t){s.prosQ.shift();pergunta(s,PERG[s.fase]);return}
 if(s.t>=F.dur&&!s.les.length||s.t>F.dur+5){s.est='fim';s.pontos+=Math.round(s.sangue*60+s.fluxo*60);s.ev.push(['fim',true])}}
