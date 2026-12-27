import {lim,pergunta,espera,freio} from './comum.js'
export {responde,segue} from './comum.js'
// quem cada defesa resolve
export const ALVO={neutro:['bact'],macro:['resto'],acA:['bA'],acB:['bB'],acC:['bC'],ac:['virus'],tcd8:['inf'],nk:['oculta']}
// sad2: cada célula sua destruída custa sad2 × (quantas já foram); err: custo da defesa errada
export const FASES=[null,
 {n:'Primeira linha',armas:['neutro','macro'],mix:{bact:.62,resto:.24,sadia:.14},int:1.027,vel:0.062,dur:56,dano:0.631,sad2:0.101,err:0.072},
 {n:'Mira específica',armas:['acA','acB','acC'],mix:{bA:.3,bB:.3,bC:.28,sadia:.12},int:1.018,vel:0.07,dur:60,dano:0.578,sad2:0.123,err:0.045},
 {n:'Célula infectada',armas:['ac','tcd8','nk'],mix:{virus:.36,inf:.26,oculta:.2,sadia:.18},int:1.131,vel:0.065,dur:64,dano:0.855,sad2:0.067,err:0.1}]
export const PERG=[null,[
['Quem costuma chegar primeiro à ferida?',['O neutrófilo','O linfócito B','O plasmócito'],'O neutrófilo é o mais numeroso e chega em poucas horas.'],
['O que é fagocitar?',['Engolir e digerir','Soltar anticorpos','Furar a membrana'],'A célula envolve o invasor e o digere por dentro.'],
['A pele ferida ficou vermelha e quente. Por quê?',['Os vasos dilataram','As hemácias morreram','A pele perdeu água'],'Mais sangue chega ao local e traz as defesas. É a inflamação.'],
['Além de engolir, o que o macrófago faz?',['Avisa outras células de defesa','Produz todos os anticorpos','Transporta o O₂ até o tecido ferido'],'Ele libera citocinas e apresenta pedaços do invasor aos linfócitos.'],
['A imunidade inata precisa conhecer o invasor antes?',['Não, reconhece padrões gerais','Sim, precisa de uma vacina antes','Sim, só age na segunda vez'],'Ela já nasce pronta para padrões comuns de microrganismos.']],[
['Seu anticorpo não funcionou no invasor ao lado. Por quê?',['O antígeno dele é outro','Ele era grande demais','O anticorpo já tinha vencido'],'Cada anticorpo encaixa em um antígeno, como chave e fechadura.'],
['Quem fabrica os anticorpos?',['O plasmócito','O neutrófilo','A plaqueta'],'O linfócito B ativado vira plasmócito.'],
['O que o anticorpo grudado na bactéria faz?',['Marca para ser engolida','Transforma em outra bactéria','Alimenta a bactéria'],'É a opsonização: o fagócito reconhece e engole mais fácil.'],
['Por que a segunda infecção costuma ser mais leve?',['Há células de memória','O invasor fica mais fraco','A pele fica mais grossa'],'Na segunda vez a resposta é mais rápida e mais forte.'],
['O que a vacina faz?',['Treina a defesa sem a doença','Coloca anticorpos prontos em você','Mata todos os vírus do corpo'],'Ela apresenta o antígeno e deixa memória.']],[
['Por que o anticorpo não resolve o vírus dentro da célula?',['Ele não entra na célula viva','Ele só reconhece bactérias','Ele precisa de luz para agir'],'O anticorpo pega o vírus livre. A célula infectada fica para o T citotóxico e a NK.'],
['Como o T CD8 sabe que a célula está infectada?',['Ela mostra o antígeno no MHC I','Ela muda de cor por dentro','Ela para de gastar qualquer energia'],'O MHC de classe I exibe pedaços do que a célula está fabricando.'],
['A célula escondeu o MHC. Quem desconfia?',['A célula NK','O T CD8','O plasmócito'],'A NK ataca quem perdeu o sinal de "está tudo bem".'],
['Resposta de defesa exagerada pode causar o quê?',['Dano ao próprio tecido','Falta de antígeno no sangue','Mais espaço para o vírus'],'Defesa boa também sabe parar.'],
['Quem o HIV ataca principalmente?',['O linfócito T CD4','A célula da pele','O glóbulo vermelho'],'Sem o T CD4, a coordenação da defesa cai.']]]
export function novo(fase=1,sem=Math.random){const F=FASES[fase];const s={F,fase,sem,t:0,est:'corre',ev:[],usadas:[],pontos:0,tec:1,ent:[],prox:.8,prosQ:[F.dur*.34,F.dur*.68],seq:0,mseq:0,id:0,mortos:0,errA:0,errS:0,pass:0,cad:0,tiros:[]};s.premio=()=>{s.tec=Math.min(1,s.tec+.15)};return s}
export function adia(s,dt){s.t-=dt}
// o tiro viaja; quem decide é a chegada
export function atira(s,id,arma){if(s.est!=='corre'||s.cad>0)return;const e=s.ent.find(e=>e.id===id);if(!e)return;s.cad=.16;s.tiros.push({id,arma,t:0});s.ev.push(['tiro',{e,arma}])}
function chega(s,q){const e=s.ent.find(e=>e.id===q.id);if(!e||e.fim)return;if(ALVO[q.arma].includes(e.tipo)){e.fim=1;s.mortos++;s.seq++;s.mseq=Math.max(s.mseq,s.seq);const p=10+Math.min(10,s.seq);s.pontos+=p;s.ev.push(['mata',{e,arma:q.arma,p}])}else if(e.tipo==='sadia'){e.fim=1;s.errS++;s.seq=0;s.tec-=s.F.sad2?s.F.sad2*s.errS:(s.F.sad||.1)*s.F.dano*freio(s.tec);s.ev.push(['sadia',e])}else{s.errA++;s.seq=0;s.tec-=(s.F.err||.028)*s.F.dano*freio(s.tec);e.sus=.35;s.ev.push(['errou',{e,arma:q.arma}])}}
export function passo(s,dt){if(espera(s,dt))return;s.t+=dt;s.cad-=dt;const F=s.F,u=s.t/F.dur;s.prox-=dt
 if(s.prox<=0&&s.t<F.dur-5){let r=s.sem(),tipo;for(const k in F.mix){tipo=k;if((r-=F.mix[k])<=0)break}let x;for(let i=0;i<8;i++){x=.1+s.sem()*.8;if(!s.ent.some(e=>e.y<.2&&Math.abs(e.x-x)<.2))break}s.ent.push({id:++s.id,tipo,x,y:-.05,v:F.vel*(1+.7*u)*(.8+s.sem()*.45)*(tipo==='virus'?1.25:1),f:s.sem()*7,sus:0});s.prox=F.int*(1-.42*u)*(.7+s.sem()*.6)}
 for(const e of s.ent){e.sus=Math.max(0,e.sus-dt);e.y+=e.v*dt;e.x=lim(e.x+Math.sin(s.t*1.3+e.f)*.03*dt*2,.07,.93);if(e.y>=1&&!e.fim){e.fim=1;if(e.tipo==='sadia'){s.pontos+=5;s.ev.push(['salva',e])}else{s.tec-=.095*F.dano*freio(s.tec);s.pass++;s.seq=0;s.ev.push(['invade',e])}}}
 for(const q of s.tiros){q.t+=dt/.2;if(q.t>=1){q.fim=1;chega(s,q)}}s.tiros=s.tiros.filter(q=>!q.fim);s.ent=s.ent.filter(e=>!e.fim);s.tec=Math.min(1,s.tec+.004*dt)
 if(s.tec<=0){s.tec=0;s.est='fim';s.ev.push(['fim',false]);return}if(s.prosQ[0]<=s.t){s.prosQ.shift();pergunta(s,PERG[s.fase]);return}
 if(s.t>=F.dur||s.t>F.dur-5&&!s.ent.length){s.est='fim';s.pontos+=Math.round(s.tec*100);s.ev.push(['fim',true])}}
