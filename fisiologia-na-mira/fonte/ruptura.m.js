import {lim,pergunta,espera,freio} from './comum.js'
export {responde,segue} from './comum.js'
// bact = segundos entre uma bactéria e outra em cada lesão aberta; inf = quanto cada bactéria que passa tira do "Sangue limpo"; rec = recarga do neutrófilo
export const FASES=[null,
 // int: intervalo entre rupturas; dano: sangramento contínuo; esc: custo fixo da ruptura que passa aberta (esc0: a mais, se passou sem nenhum tiro)
 // bact: intervalo entre bactérias da mesma ruptura; b0: atraso da primeira; nb: máximo por ruptura; bv: velocidade; inf: quanto cada bactéria que passa tira do sangue limpo
 // tp, tf: tiros de plaqueta e de fibrina que fecham a ruptura (sem eles: 4 e 2); ab: sangue perdido no instante em que a ruptura abre
 {n:'Tampão',vel:.95,dur:58,int:9.931,dano:1.1,esc:0.29,esc0:0.106,bact:7.145,b0:2.055,bv:0.63,inf:0.054,armas:['plaq','neu'],nb:1,rec:3},
 {n:'Fibrina',vel:.95,dur:64,int:10.688,dano:0.76,esc:0.342,esc0:0.031,bact:6.621,b0:2.573,bv:0.8,inf:0.074,armas:['plaq','fib','neu'],nb:1,rec:3},
 {n:'Hora de limpar',vel:.95,dur:70,int:11.173,dano:1,esc:0.45,esc0:0.129,bact:6,b0:2.705,bv:0.8,inf:0.08,armas:['plaq','fib','plas','neu'],velho:.3,nb:2,rec:3.1},
 {n:'Invasão',vel:.95,dur:78,int:10.938,dano:0.489,esc:0.405,esc0:0,ab:0.03,kx:1.195,bact:4.321,b0:1.6,bv:0.54,inf:0.3,tp:3,tf:1,armas:['plaq','fib','plas','neu'],velho:.25,nb:3,rec:3.2},
 // fase 5: emb = distância em que o coágulo antigo solta um pedaço; embi = intervalo dos êmbolos que chegam de trás; embd = quanto o êmbolo que passa tira do fluxo; ev = velocidade do êmbolo; eg = quanto ele cresce com plaqueta ou fibrina
 {n:'Êmbolo',vel:.95,dur:86,int:13.603,dano:0.351,esc:0.5,esc0:0.001,ab:0.04,kx:1.5,bact:3.982,b0:0.812,bv:0.511,inf:0.52,embi:11.766,embd:0.4,rf:0.018,ev:0.594,tp:3,tf:1,armas:['plaq','fib','plas','neu'],velho:.34,nb:1,rec:3.2,emb:3.5,eg:.15}]
export const PERG=[null,[
['O que faz a plaqueta grudar na lesão?',['O colágeno que ficou exposto','A hemoglobina que vazou','O excesso de O₂ que há no sangue'],'O vaso rompido expõe colágeno. O fator de von Willebrand ajuda a prender a plaqueta.'],
['Qual é a primeira resposta do vaso rompido?',['Contrair','Dilatar','Formar fibrina'],'A vasoconstrição diminui a perda logo de início.'],
['Você continuou atirando com a lesão fechada. Qual é o risco?',['Entupir o vaso','Abrir outra lesão','Acabar com as hemácias'],'Tampão grande demais atrapalha o fluxo.'],
['Por que o tampão não cresce pelo vaso saudável?',['O endotélio solta freios, como óxido nítrico','As hemácias empurram todas as plaquetas para longe','A parede do vaso é lisa demais para grudar'],'O endotélio íntegro libera prostaciclina e óxido nítrico, que inibem as plaquetas.'],
['De onde vêm as plaquetas?',['De pedaços do megacariócito','De hemácias que envelheceram','De linfócitos ativados'],'O megacariócito fica na medula óssea e solta fragmentos: as plaquetas.'],
['Qual célula do sangue chega primeiro para engolir a bactéria?',['O neutrófilo','O linfócito B','A hemácia jovem'],'O neutrófilo é o leucócito mais numeroso do sangue. Ele engole e digere o invasor: é a fagocitose.']],[
['O tampão sem fibrina rompeu. O que faltou?',['A rede que prende tudo','Mais oxigênio no tampão','Mais água no plasma'],'A fibrina forma a malha que firma o tampão de plaquetas.'],
['Quem transforma fibrinogênio em fibrina?',['A trombina','A plasmina','A heparina'],'A trombina corta o fibrinogênio, e os fios de fibrina se formam.'],
['Qual vitamina o fígado usa para fazer fatores da coagulação?',['Vitamina K','Vitamina C','Vitamina D'],'Fatores II, VII, IX e X dependem dela.'],
['Qual íon a cascata da coagulação precisa?',['Cálcio','Cloreto','Lítio'],'Sem Ca²⁺ a cascata para. Por isso o tubo de coleta pode levar um quelante.'],
['Na hemofilia A falta qual fator?',['Fator VIII','Fator de von Willebrand','Fibrinogênio'],'O tampão de plaquetas se forma, mas a fibrina demora.']],[
['A lesão cicatrizou. Quem desmancha o coágulo?',['A plasmina','A trombina','A plaqueta'],'A plasmina corta a fibrina: é a fibrinólise.'],
['Dissolver o coágulo cedo demais causa o quê?',['O sangramento volta','O vaso cicatriza antes','As plaquetas se multiplicam'],'Sem a cicatriz pronta, a lesão abre de novo.'],
['De onde vem a plasmina?',['Do plasminogênio ativado','Da protrombina ativada','Do fibrinogênio partido'],'O endotélio libera o ativador de plasminogênio tecidual, que transforma o plasminogênio em plasmina.'],
['A parede cicatrizou. Por que o coágulo antigo precisa sair?',['Para o sangue voltar a passar','Para a plaqueta voltar à medula','Para o vaso poder contrair de novo'],'Depois da cicatrização, o coágulo só atrapalha o fluxo.'],
['O que o AAS em dose baixa faz?',['Freia a agregação das plaquetas','Dissolve o coágulo que já está pronto','Aumenta a produção de fibrina'],'O ácido acetilsalicílico bloqueia o tromboxano A₂ da plaqueta.']],[
['A ruptura ficou aberta. Por que isso ajuda a bactéria?',['A barreira do vaso se rompeu','O sangue ficou mais ácido ali','A plaqueta serve de alimento'],'Pele e parede do vaso são barreiras. Com a ruptura aberta, a bactéria tem por onde entrar.'],
['Como o neutrófilo chega ao tecido que está infectado?',['Atravessa a parede do vaso','É levado dentro da hemácia','Sai só pela ruptura aberta'],'Ele rola, gruda no endotélio e passa entre as células: é a diapedese.'],
['Você atirou plaqueta na bactéria e ela seguiu em frente. Por quê?',['O papel principal da plaqueta é fechar a lesão','A plaqueta era pequena demais para a bactéria','Faltou a fibrina para prender a bactéria'],'Plaqueta e fibrina fazem a hemostasia. Quem engole a bactéria é o neutrófilo.'],
['Além de parar o sangramento, o que o tampão bem feito faz?',['Fecha a porta de entrada','Mata a bactéria no sangue','Produz novos neutrófilos'],'Fechar a lesão cedo interrompe a perda de sangue e também a entrada de microrganismos.'],
['Muitos neutrófilos no hemograma costumam indicar o quê?',['Infecção por bactéria','Falta de ferro no sangue','Sangue com pouca plaqueta'],'Na infecção bacteriana a medula óssea libera mais neutrófilos: é a neutrofilia.']],[
['Um coágulo se soltou e parou no pulmão. O que é isso?',['Embolia pulmonar','Edema pulmonar','Hemofilia adquirida'],'Trombo é o que fica no lugar. Êmbolo é o que viaja.'],
['Muitas horas sem mexer as pernas aumenta o risco de quê?',['Trombose','Hemofilia','Anemia'],'O sangue fica mais parado na veia. Mexer a panturrilha ajuda.'],
['Qual é a diferença entre trombo e êmbolo?',['O trombo fica preso; o êmbolo viaja','O trombo é de fibrina; o êmbolo, de plaqueta','O trombo é da artéria; o êmbolo, da veia'],'O êmbolo é um pedaço que se solta e segue pela circulação até entalar num vaso menor.'],
['Um êmbolo saiu de uma veia da perna. Onde ele costuma parar?',['Nos vasos do pulmão','Nos vasos do cérebro','Nos vasos do fígado'],'Da veia ele vai ao lado direito do coração e dali para as artérias pulmonares, que vão afinando.'],
['O que aumenta o risco de formar um trombo?',['Sangue parado, parede lesada e coagulação aumentada','Sangue rápido, parede lisa e pouca plaqueta no sangue','Sangue diluído, vaso dilatado e plasmina em excesso'],'É a tríade de Virchow: estase, lesão do endotélio e sangue mais coagulável.']]]
export function novo(fase=1,sem=Math.random){const F=FASES[fase];const s={F,fase,sem,t:0,est:'corre',ev:[],usadas:[],pontos:0,sangue:1,fluxo:1,les:[],prox:1.2,z0:0,prosQ:[F.dur*.34,F.dur*.68],ultA:0,fech:0,passou:0,exc:0,err:0,id:0,cad:0,bac:[],limpo:1,mort:0,inv:0,neu:3,tn:0,emb:[],dis:0,embp:0,pe:F.embi?F.embi*.7:0};s.premio=()=>{s.sangue=Math.min(1,s.sangue+.12);s.fluxo=Math.min(1,s.fluxo+.12);s.limpo=Math.min(1,s.limpo+.12)};return s}
export function adia(s,dt){s.t-=dt;for(const l of s.les)l.z=Math.min(l.z,6)}
// o alvo do tiro pode ser uma lesão, uma bactéria ou um êmbolo (todos usam o mesmo contador de id)
// êmbolo: pedaço de coágulo que se solta e viaja; nasce do tiro a mais ou do coágulo antigo que ficou sem limpar
const solta=(s,l)=>{if(!s.F.emb||s.emb.length>=3)return;s.emb.push({id:++s.id,a:l.a,q:.85,z:Math.max(l.z,3.6),cl:1,da:(s.sem()-.5)*1.2,qf:.25+s.sem()*.35,f:s.sem()*6.28});s.ev.push(['soltou',l])}
// z: distância até você (some em 1.6); a: ângulo na parede
export const fresca=l=>!l.velho,fechada=l=>l.velho?l.cl<=0:l.p>=1
export function atira(s,id,arma){if(s.est!=='corre'||s.cad>0)return;if(arma==='neu'){if(s.neu<=0){s.cad=.11;s.ev.push(['semneu']);return}s.neu--}s.cad=.11;s.ev.push(['tiro',{id,arma}]);const b=s.bac.find(b=>b.id===id&&!b.fim);if(b){if(arma==='neu'){b.fim=1;s.mort++;s.pontos+=15;s.ev.push(['fago',b])}else{s.err++;s.exc++;s.fluxo-=.05*s.F.dano*(s.F.kx||1)*freio(s.fluxo);s.ev.push(['naomata',b])}return}
 const e=s.emb.find(e=>e.id===id&&!e.fim);if(e){if(arma==='plas'){e.cl-=.5;if(e.cl<=0){e.fim=1;s.dis++;s.pontos+=20;s.ev.push(['dissolveu',e])}else s.ev.push(['acerta',e])}else if(arma==='neu'){s.err++;s.ev.push(['neuvazio'])}else{e.cl=Math.min(1.5,e.cl+(s.F.eg??.3));s.exc++;s.ev.push(['cresceu',e])}return}
 const l=s.les.find(l=>l.id===id);if(arma==='neu'){s.err++;s.ev.push([l?'neulesao':'neuvazio',l]);return}if(!l){s.fluxo-=.03*s.F.dano*(s.F.kx||1)*freio(s.fluxo);s.err++;s.ev.push(['parede',arma]);return}
 if(l.velho){if(arma==='plas'){l.cl-=.5;if(l.cl<=0&&!l.ok){l.ok=1;s.pontos+=25;s.fluxo=Math.min(1,s.fluxo+.05);s.ev.push(['limpou',l])}else s.ev.push(['acerta',l])}else{l.cl=Math.min(1.6,l.cl+.2);s.fluxo-=.05*s.F.dano*(s.F.kx||1)*freio(s.fluxo);s.exc++;s.ev.push(['sobra',l]);solta(s,l)}return}
 if(arma==='plaq'){if(l.p<1){l.p=Math.min(1,l.p+(s.F.tp?1/s.F.tp+.001:.26));s.ev.push(['acerta',l]);if(l.p>=1){l.tp=0;if(!s.F.armas.includes('fib')){l.ok=1;s.fech++;s.pontos+=25;s.ev.push(['fechou',l])}else s.ev.push(['tampou',l])}}else{l.sob=(l.sob||0)+1;s.fluxo-=.055*s.F.dano*(s.F.kx||1)*freio(s.fluxo);s.exc++;s.ev.push(['sobra',l]);solta(s,l)}}
 else if(arma==='fib'){if(l.p<1){s.err++;s.fluxo-=.045*s.F.dano*(s.F.kx||1)*freio(s.fluxo);s.ev.push(['cedo',l])}else if(l.f<1){l.f+=(s.F.tf?1/s.F.tf:.5);s.ev.push(['acerta',l]);if(l.f>=1){l.ok=1;s.fech++;s.pontos+=30;s.ev.push(['fechou',l])}}else{l.sob=(l.sob||0)+1;s.fluxo-=.055*s.F.dano*(s.F.kx||1)*freio(s.fluxo);s.exc++;s.ev.push(['sobra',l]);solta(s,l)}}
 else{if(l.p>0||l.f>0){l.p=Math.max(0,l.p-.5);l.f=0;l.ok=0;s.err++;s.ev.push(['abriu',l])}}}
export function passo(s,dt){if(espera(s,dt))return;s.t+=dt;s.cad-=dt;const F=s.F,v=F.vel;s.z0+=v*dt*1.6;s.prox-=dt
 if(s.prox<=0&&s.t<F.dur-6){const velho=F.velho&&s.sem()<F.velho;let a;do a=s.sem()*6.283;while(Math.abs(Math.atan2(Math.sin(a-s.ultA),Math.cos(a-s.ultA)))<.9);s.ultA=a;s.les.push({id:++s.id,a,z:13,p:0,f:0,velho,cl:velho?1:0,g:.8+s.sem()*.35});if(!velho&&F.ab)s.sangue-=F.ab;s.prox=F.int*(1-.28*s.t/F.dur)*(.8+s.sem()*.4)}
 let per=0;for(const l of s.les){l.z-=v*dt;if(l.velho&&F.emb&&!l.solt&&l.cl>0&&l.z<F.emb){l.solt=1;solta(s,l)}if(!l.velho){const ab=(1-l.p)*l.g;per+=ab*(l.z<11?1:.3);if(l.p>=1&&l.f<1&&F.armas.includes('fib')){l.tp+=dt;if(l.tp>4){l.p=.45;l.tp=0;s.ev.push(['rompeu',l])}}}
  if(l.z<=1.6){l.fim=1;if(l.velho){if(l.cl>0){s.fluxo-=.2*F.dano*freio(s.fluxo);s.passou++;s.ev.push(['ficou',l])}}else if(!l.ok){s.sangue-=(F.esc??.16)*(.15+.85*Math.pow(1-l.p,1.5))+(l.p?0:F.esc0||0);s.passou++;s.ev.push(['escapou',l])}}}
 if(F.bact){if(s.neu<3&&(s.tn+=dt)>=F.rec){s.tn=0;s.neu++}
  for(const l of s.les){if(l.velho||l.p>=1||l.z>11.5||l.z<4||s.fase===1&&l.id===1)continue;l.tb=(l.tb??F.b0??F.bact*.55)-dt;if(l.tb<=0&&(l.nb||0)<(F.nb||3)&&s.bac.length<6){l.tb=F.bact*(.8+s.sem()*.5);l.nb=(l.nb||0)+1;s.bac.push({id:++s.id,a:l.a,q:.9,z:l.z,da:(s.sem()-.5)*1.5,qf:.3+s.sem()*.38,f:s.sem()*6.28});s.ev.push(['entrou',l])}}
  for(const b of s.bac){if(b.fim)continue;b.z-=v*dt*(F.bv||.8);b.q+=(b.qf-b.q)*dt*1.1;b.a+=b.da*dt*.45;if(b.z<=1.9){b.fim=1;s.inv++;s.limpo-=F.inf;s.ev.push(['invadiu',b])}}}s.bac=s.bac.filter(b=>!b.fim)
 if(F.embi&&s.t<F.dur-8&&(s.pe-=dt)<=0){s.pe=F.embi*(.8+s.sem()*.4);if(s.emb.length<3){const e={id:++s.id,a:s.sem()*6.283,q:.5,z:13,cl:1,da:(s.sem()-.5)*1.2,qf:.25+s.sem()*.35,f:s.sem()*6.28,vem:1};s.emb.push(e);s.ev.push(['veio',e])}}
 for(const e of s.emb){if(e.fim)continue;e.z-=v*dt*(F.ev||.8);e.q+=(e.qf-e.q)*dt*1.1;e.a+=e.da*dt*.4;if(e.z<=1.9){e.fim=1;s.embp++;s.fluxo-=F.embd;s.ev.push(['embolia',e])}}s.emb=s.emb.filter(e=>!e.fim)
 s.les=s.les.filter(l=>!l.fim);s.per=per;s.sangue-=F.dano*freio(s.sangue)*per*.018*dt;s.fluxo=Math.min(1,s.fluxo+(F.rf||.011)*dt)
 if(s.sangue<=0||s.fluxo<=0||s.limpo<=0){s.causa=s.sangue<=0?'sangue':s.fluxo<=0?'fluxo':'infec';s.sangue=Math.max(0,s.sangue);s.fluxo=Math.max(0,s.fluxo);s.limpo=Math.max(0,s.limpo);s.est='fim';s.ev.push(['fim',false]);return}
 if(s.prosQ[0]<=s.t){s.prosQ.shift();pergunta(s,PERG[s.fase]);return}
 if(s.t>=F.dur&&!s.les.length&&!s.bac.length&&!s.emb.length||s.t>F.dur+6){s.est='fim';s.pontos+=Math.round(s.sangue*50+s.fluxo*50+s.limpo*50);s.ev.push(['fim',true])}}
