export const FIB=['I','IIa','IIx'],COMB=['gordura','glicogenio','fosfocreatina'],NOME=['gordura','glicogênio','fosfocreatina'],VEL=[0,150,205,270],GASTA=[[0,0,0],[7,0,0],[7,11,0],[7,11,14]],TQ=24
// combustível principal enche mais; o segundo da tabela da aula enche um pouco
export const GANHO=[[74,10,0],[0,74,10],[0,0,74]]
const SIT=[[],['Ficar em pé na fila','Caminhar com calma'],['Subir a ladeira de bicicleta','Acelerar na corrida'],['Largar nos 100 m','Saltar o mais alto possível']]
export const FASES=[null,
 {n:'Combustível à vista',par:1,limpa:5,erros:4,fraca:0.71,bate:1.69,gasto:0.956,tre:[[1,1500],[2,2500],0,[1,1000],[3,2300],[2,1700],0,[2,1300],[3,2500],[1,800],0],mina:[0,330,250,190],muro:1497,vida:1,fechado:0,grade:0,vm:1,segunda:1,dose:1.4},
 {n:'Abra caminho',limpa:5,erros:8,bate:3.11,fraca:0.66,nome:0,ritmo:1.35,dupla:0.92,gasto:1.5,tre:[[1,900],[2,2700],0,[3,2300],[1,900],0,[2,2200],0,[2,1500],[3,2900],0],mina:[0,260,200,165],muro:1103,vida:2,fechado:.63,grade:.69,vm:1.3,premia:1,dose:0.99},
 {n:'Vida real',bate:5.57,erros:2,limpa:5,fraca:0.82,nome:0,cinza:1,sit:1,ritmo:1.24,dupla:1,gasto:1.079,tre:[[2,1500],[3,1400],0,[3,1000],[1,1300],0,[3,2300],0,[2,1900],0,[3,2200],[1,900],[3,2500],0],mina:[0,220,170,140],muro:751,vida:2,fechado:0.95,grade:.7,vm:1.7,premia:1,dose:0.9}]
export const PERG=[null,[
['Qual fibra mais resiste ao cansaço?',['Tipo I','Tipo IIa','Tipo IIx'],'A tipo I tem muita mitocôndria e muitos capilares: trabalha por muito tempo.'],
['Qual fibra cansa primeiro?',['Tipo IIx','Tipo IIa','Tipo I'],'A IIx é a mais rápida, mas resiste pouco ao cansaço.'],
['Você aumenta a força aos poucos. Qual fibra costuma entrar primeiro?',['Tipo I','Tipo IIa','Tipo IIx'],'As unidades menores, em geral com fibras tipo I, têm limiar mais baixo e entram primeiro.'],
['A força subiu e as fibras rápidas entraram. E as lentas?',['Continuam ligadas','Desligam nessa hora','Viram fibras rápidas'],'O recrutamento soma: as rápidas entram e as lentas continuam trabalhando.'],
['Qual fibra mais depende da fosfocreatina?',['Tipo IIx','Tipo IIa','Tipo I'],'Fosfocreatina e glicogênio sustentam o esforço muito rápido e curto da IIx.'],
['Qual fibra tem mais mitocôndrias?',['Tipo I','Tipo IIa','Tipo IIx'],'Com muita mitocôndria, a tipo I usa bem o oxigênio e queima gordura.'],
['Qual fibra sustenta a sua postura o dia todo?',['Tipo I','Tipo IIa','Tipo IIx'],'Postura pede pouca força por muito tempo: trabalho para a tipo I.'],
['Que fibra fica no meio: rápida, com resistência moderada?',['Tipo IIa','Tipo IIx','Tipo I'],'A IIa contrai rápido e cansa aos poucos. Usa glicogênio e gordura.']],[
['Por que a fibra tipo I é vermelha?',['Tem muita mioglobina','Tem pouca mitocôndria','Tem muita fosfocreatina'],'A mioglobina guarda oxigênio dentro da fibra e é vermelha.'],
['O que se acumula na fibra e atrapalha as pontes cruzadas?',['Pi, H⁺ e ADP','Oxigênio e gordura','Glicogênio e mioglobina'],'Com Pi, H⁺ e ADP acumulados, as pontes cruzadas e a bomba de Ca²⁺ ficam mais lentas.'],
['De que jeito o músculo faz mais força?',['Liga mais unidades e dispara mais rápido','Troca as fibras lentas por fibras rápidas','Desliga as unidades menores e poupa ATP'],'São dois jeitos: recrutar mais unidades motoras e aumentar a frequência de disparo.'],
['Qual unidade motora costuma entrar por último?',['A de limiar mais alto','A de limiar mais baixo','A que tem menos fibras'],'Limiar alto pede comando forte: em geral são as unidades grandes, de fibras rápidas.'],
['O que faz a cabeça da miosina soltar a actina?',['A chegada de ATP novo','A chegada de mais Ca²⁺','A saída da troponina'],'Sem ATP novo a miosina fica presa. É por isso que o corpo endurece depois da morte.'],
['Para relaxar, o músculo gasta ATP?',['Sim, para guardar o Ca²⁺','Não, relaxar sai de graça','Não, só gasta ao contrair'],'A bomba SERCA usa ATP para devolver o Ca²⁺ ao retículo.'],
['Qual fibra tem mais capilares em volta?',['Tipo I','Tipo IIa','Tipo IIx'],'Mais capilares trazem mais oxigênio, e a tipo I vive dele.'],
['Além da gordura, que combustível a tipo I usa?',['Glicose','Mioglobina','Fosfato inorgânico'],'A tipo I queima ácidos graxos e também glicose.']],[
['Pedalar 2 horas em ritmo moderado depende mais de qual fibra?',['Tipo I','Tipo IIa','Tipo IIx'],'Força moderada por muito tempo combina com a fibra que mais resiste.'],
['No salto máximo, quais fibras trabalham?',['As lentas e as rápidas juntas','Só as rápidas, do tipo IIx','Só as lentas, no começo do salto'],'No esforço máximo as rápidas entram e as lentas continuam ligadas.'],
['Você faz 25 repetições leves até não aguentar. O que pode mudar no fim da série?',['Entram unidades maiores','Só as menores continuam','As fibras mudam de tipo'],'Com a fadiga, o corpo pode recrutar unidades de limiar mais alto, mesmo com carga leve.'],
['Um velocista cansa nos últimos metros. Qual explicação é a mais completa?',['Várias causas ao mesmo tempo','Só falta de ATP no músculo','Só falta de força de vontade'],'Metabólitos, combustível, membrana e comando do cérebro: a fadiga soma várias causas.'],
['Segurar um halter parado gasta ATP?',['Sim, há força sem movimento','Não, porque nada se mexe','Só se o peso for bem grande'],'As pontes cruzadas continuam trabalhando para manter a força.'],
['Em idosos, quais fibras se perdem mais?',['As rápidas, do tipo II','As lentas, do tipo I','As duas na mesma medida'],'Perder fibra rápida derruba a potência: fica difícil levantar depressa da cadeira.'],
['O peito do frango é branco porque ele quase não voa. O que sobra ali?',['Fibras rápidas','Fibras lentas','Músculo cardíaco'],'Carne branca tem pouca mioglobina e mais fibras rápidas. A coxa é mais escura.'],
['Quem corre longa distância costuma ter mais de quê na panturrilha?',['Fibras lentas','Fibras rápidas','Fibras lisas'],'Vem do nascimento e do treino. No velocista é o contrário.']]]
export const lim=(v,a,b)=>Math.max(a,Math.min(b,v))
export function novo(fase=1,sem=Math.random){const F=FASES[fase],s={F,fase,d:0,x:195,alvo:195,t:0,tq:[75,65,65],vidas:3,f:1,est:'rio',posto:[],mina:[],tora:[],tiro:[],ev:[],pontos:0,seco:0,fad:0,cad:0,lado:1,fogo:false,prox:fase>1?480:560,pm:900,pt0:fase>1?700:1250,q:null,usadas:[],certas:0,erradas:0,secas:[0,0,0],pegou:[0,0,0],tr:[],pt:[],pi:0,sem}
 let y=0,c=[0,0,0,0];for(const a of F.tre){if(!a){s.pt.push({y,ab:0});continue}s.tr.push({f:a[0],y0:y,y1:y+a[1],sit:SIT[a[0]][c[a[0]]++%2]});y+=a[1]}
 const L=s.tr.filter(t=>t.y1-t.y0>=1900);s.ilha=L.slice(0,2+(fase>1)).map(t=>({y:t.y0+(t.y1-t.y0)*.38,l:330}));return s}
export const trecho=(s,y)=>s.tr.find(t=>y<t.y1)||s.tr[s.tr.length-1]
export const forca=(s,y)=>{for(const t of s.tr)if(y<t.y1)return t.f;return 1}
export function rio(s,y){let h=0;for(let i=-2;i<=2;i++)h+=[0,150,140,126][forca(s,y+i*70)]/5;let c=195+(178-h)*(.65*Math.sin(y/310)+.35*Math.sin(y/137+1));for(const p of s.pt){const n=lim(1.5-Math.abs(y-p.y)/300,0,1);h+=(98-h)*n;c+=(195-c)*n}return[c-h,c+h]}
export function meiaIlha(i,y){const u=(y-i.y)/i.l;return u<=0||u>=1?0:27*Math.pow(Math.sin(Math.PI*u),.45)}
export function falta(s,k,y){const g=Math.max(GASTA[forca(s,y)][k],GASTA[forca(s,y+500)][k]*.8);return g?s.tq[k]/g:s.tq[k]/2+15}
const perto=(s,y,a,b)=>s.pt.find(q=>y>q.y-a&&y<q.y+b),naIlha=(s,y,m)=>s.ilha.some(i=>y>i.y-m&&y<i.y+i.l+m)
// o rio é montado para dar certo: acompanha o tanque de quem escolhe bem e põe o combustível que vai faltar
function previsto(s,y){const v=s.vt??={y:0,tq:[75,65,65],p:0};for(let z=v.y;z<y;z+=50){const f=forca(s,z);for(let k=0;k<3;k++)v.tq[k]=Math.max(0,v.tq[k]-GASTA[f][k]*(s.F.gasto||1)*50/VEL[f]);if(s.pt[v.p]&&z>=s.pt[v.p].y){v.p++;for(let k=0;k<3;k++)v.tq[k]=Math.min(100,v.tq[k]+35)}}v.y=y;const fq=k=>{let t=0,q=v.tq[k];for(let z=y;z<y+2600;z+=100){const f=forca(s,z),g=GASTA[f][k]*(s.F.gasto||1);q-=g*100/VEL[f];t+=100/VEL[f];if(q<=0)return t}return 20+q/9},o=[0,1,2].map(k=>[fq(k),k]).sort((a,b)=>a[0]-b[0]).map(a=>a[1]);for(let k=0;k<3;k++)v.tq[k]=Math.min(100,v.tq[k]+GANHO[o[0]][k]*.92);return o}
function cria(s){const F=s.F,R=s.sem;let a,b
 while(s.prox<s.d+760){const y=s.prox,pp=perto(s,y,430,190);if(pp){s.prox=pp.y+200;continue}const o=previsto(s,y);[a,b]=rio(s,y)
  if(F.par){const e=R()<.5?-1:1;for(const[k,l]of[[o[0],e],[o[R()<.2?1:2],-e]])s.posto.push({k,y,x:(a+b)/2+l*(b-a)*.27,gr:0});s.prox+=VEL[forca(s,y)]*(F.ritmo||1.8)}
  // fases 2 e 3: trocam de lado e de tipo; em dupla desencontrada, dá para buscar um só. Parte vem presa na grade
  else{let k=o[0];s.lado=s.lado===0?(R()<.5?-1:1):-s.lado;const ilha=naIlha(s,y,60),dupla=R()<F.dupla,l=!dupla&&!ilha&&R()<.35?0:s.lado,par=dupla?y:0,poe=(k,y,l)=>{[a,b]=rio(s,y);s.posto.push({k,y,par,x:(a+b)/2+l*(b-a)*(ilha?.29:.33),gr:R()<F.grade?3:0})}
   if(dupla){let k2=o[2];if(R()<.5)[k,k2]=[k2,k];poe(k,y,s.lado);poe(k2,y+62,-s.lado)}else poe(k,y,l);s.lado=l;s.prox+=VEL[forca(s,y)]*F.ritmo+(dupla?40:0)}}
 // barreiras de toras de margem a margem; nas fases mais altas, sem passagem livre
 while(s.pt0<s.d+760){let y=s.pt0;const bom=!perto(s,y,360,240)&&!naIlha(s,y,70);if(bom){const p=s.posto.find(o=>Math.abs(o.y-y)<62);if(p)y=p.y-64;[a,b]=rio(s,y);const n=Math.max(3,Math.round((b-a-8)/60)),w=(b-a-8)/n,fech=R()<F.fechado,g=Math.floor(R()*n),meia=s.fase===1&&R()<.6;for(let i=0;i<n;i++){if(!fech&&i===g)continue;if(meia&&i%2===g%2)continue;const hp=1+Math.floor(R()*F.vida);s.tora.push({y:y+(i%2?7:-7),x:a+4+w*(i+.5),w:w/2,hp,h0:hp})}}s.pt0+=F.muro*(.75+R()*.5)}
 while(s.pm<s.d+760){const y=s.pm,f=forca(s,y);if(!perto(s,y,380,190)&&!s.posto.some(o=>Math.abs(o.y-y)<60)&&!s.tora.some(o=>Math.abs(o.y-y)<50)&&!naIlha(s,y,60)){[a,b]=rio(s,y);s.mina.push({y,x:a+35+R()*(b-a-70),n:['Pi','H⁺','ADP'][Math.floor(R()*3)],vx:(R()-.5)*[0,30,50,70][f]*F.vm})}s.pm+=F.mina[f]*(.7+R()*.6)}}
export function passo(s,dt){const E=(n,v)=>s.ev.push([n,v]);s.t+=dt;const p=s.pt[s.pi];s.v=0
 if(p&&p.sobe)p.ab=Math.min(1,p.ab+dt/1)
 if(s.est==='q'){s.q.t-=dt;const d=p.y-60-150*Math.max(0,s.q.t/TQ);s.d=d;s.x+=(195-s.x)*Math.min(1,dt*3);s.alvo=s.x;s.vx=0;if(s.q.t<=0){s.erradas++;deve(s);s.est='bate';s.tarde=true}return}
 if(s.est==='bate'){s.d+=230*dt;if(s.d>=p.y-52){s.d=p.y-52;s.vidas--;s.est='batido';E('bateu')}return}
 if(s.est==='abre'){if(p.ab>=.8)s.est='rio';return}
 if(s.est!=='rio')return
 s.f=forca(s,s.d);const g=GASTA[s.f].map(x=>x*(s.F.gasto||1));let vazio=-1
 for(let k=0;k<3;k++){s.tq[k]=Math.max(0,s.tq[k]-g[k]*dt);if(g[k]&&s.tq[k]<=0)vazio=k}
 if(vazio>=0){if(!s.seco){E('seco',vazio);s.secas[vazio]++}s.seco+=dt;if(s.seco>4){s.vidas--;s.seco=0;for(let k=0;k<3;k++)s.tq[k]=Math.max(s.tq[k],55);E('parou',vazio);if(s.vidas<=0){s.est='fim';E('fim',false);return}}}else s.seco=0
 s.fad=Math.max(0,s.fad-dt);const v=VEL[s.f]*(vazio>=0?.6:1)*(s.fad?.72:1);s.v=v;s.d+=v*dt
 const dx=(s.alvo-s.x)*Math.min(1,dt*(s.fad?5:13));s.vx=dx/dt;s.x+=dx
 let[a,b]=rio(s,s.d);if(s.x<a+22||s.x>b-22){s.x=lim(s.x,a+22,b-22);s.alvo=lim(s.alvo,a+16,b-16);if(!(s.ras>0)){E('margem');s.ras=.4}for(let k=0;k<3;k++)if(g[k])s.tq[k]=Math.max(0,s.tq[k]-3*dt)}s.ras-=dt
 for(const i of s.ilha){const w=meiaIlha(i,s.d+20);if(w){const[c0,c1]=rio(s,s.d+20),c=(c0+c1)/2;if(Math.abs(s.x-c)<w+22){s.x=c+(s.x<c?-1:1)*(w+22);s.alvo=s.x}}}
 if(p&&!p.sobe&&p.y-s.d<=210){s.est='q';s.tiro=[];abre(s);E('ponte');return}
 if(p&&p.sobe&&s.d>p.y+170){s.pi++;if(s.pi>=s.pt.length){s.est='fim';E('fim',true);return}}
 cria(s)
 for(const o of s.posto)if(!o.fim&&!o.gr&&Math.abs(o.y-s.d-12)<46&&Math.abs(o.x-s.x)<42){o.fim=1;let par=null;for(const u of s.posto)if(u!==o&&(s.F.par?u.y===o.y:o.par&&u.par===o.par)){u.fim=1;par=u;E('some',u)}s.pegou[o.k]++;const q=[0,1,2].reduce((i,j)=>falta(s,i,s.d)<=falta(s,j,s.d)?i:j);const bom=par?[0,s.F.volta??350].some(v=>falta(s,o.k,s.d-v)<=falta(s,par.k,s.d-v)+(s.F.tol??2)):q===o.k,erro=par&&!bom;let limpou=0;if(erro){s.nerr=(s.nerr||0)+1;s.marc=(s.marc||0)+1;s.sq=0;s.nq=q}else if(bom){s.sq=(s.sq||0)+1;if(s.F.limpa&&s.marc>0&&s.sq%s.F.limpa===0){s.marc--;limpou=1}}const nm=s.marc||0;const dose=bom?s.F.dose||1:s.F.fraca||1;for(let k=0;k<3;k++)s.tq[k]=Math.min(100,s.tq[k]+GANHO[o.k][k]*dose);s.pontos+=bom?20:5;E('pegou',{k:o.k,bom,erro:!!erro,n:nm,limpou,x:o.x,y:o.y});if(erro&&s.F.erros&&s.marc>=s.F.erros){s.marc=0;s.vidas--;E('desgaste',q);if(s.vidas<=0){s.est='fim';E('fim',false);return}}}
 // a lancha atira sem parar enquanto o dedo está na tela
 s.cad-=dt;if(s.fogo&&s.cad<=0){s.cad=.17;s.tiro.push({x:s.x,y:s.d+58,y0:s.d});E('tiro')}
 for(const t of s.tiro){const y0=t.y;t.y+=(620+v)*dt;const bate=(o,w)=>!o.fim&&o.y>y0-14&&o.y<t.y+14&&Math.abs(o.x-t.x)<w
  let m;if(m=s.tora.find(o=>bate(o,o.w+3))){t.fim=1;m.hp--;m.lev=.12;if(m.hp<=0){m.fim=1;s.pontos+=5;E('quebra',m)}else E('acerta',m)}
  else if(m=s.posto.find(o=>o.gr&&bate(o,38))){t.fim=1;m.gr--;m.lev=.12;if(!m.gr){s.pontos+=5;E('solta',m)}else E('acerta',m)}
  else if(m=s.mina.find(o=>bate(o,32))){t.fim=1;m.fim=1;s.pontos+=5;E('boom',m)}
  if(t.y>t.y0+520)t.fim=1}
 for(const m of s.mina){const[l,r]=rio(s,m.y);m.x+=m.vx*dt;if(m.x<l+26||m.x>r-26)m.vx*=-1,m.x=lim(m.x,l+26,r-26);if(!m.fim&&Math.abs(m.y-s.d)<52&&Math.abs(m.x-s.x)<34){m.fim=1;s.fad=2.4;for(let k=0;k<3;k++)if(g[k])s.tq[k]=Math.max(0,s.tq[k]-(s.F.bate??6));E('fadiga',m)}}
 for(const o of s.tora){o.lev-=dt;if(!o.fim&&Math.abs(o.y-s.d-8)<46&&Math.abs(o.x-s.x)<o.w+11){o.fim=1;s.fad=Math.max(s.fad,.9);for(let k=0;k<3;k++)if(g[k])s.tq[k]=Math.max(0,s.tq[k]-(s.F.bate??6));E('tora',o)}}
 for(const n of['posto','mina','tora','tiro'])s[n]=s[n].filter(o=>!o.fim&&o.y>s.d-330)}
const deve=s=>{const D=s.dev??=[];if(!D.includes(s.q.i))D.push(s.q.i)}
function abre(s,rep){const B=PERG[s.fase],D=s.dev??=[],volta=rep?D.length>1||D.length&&D[0]!==s.q?.i:D.length;let L=B.map((_,i)=>i).filter(i=>!s.usadas.includes(i)&&!D.includes(i));if(!L.length){s.usadas=[];L=B.map((_,i)=>i).filter(i=>!D.includes(i));if(!L.length)L=B.map((_,i)=>i)}const i=volta?D.splice(rep&&D[0]===s.q?.i?1:0,1)[0]:L[Math.floor(s.sem()*L.length)];if(!s.usadas.includes(i))s.usadas.push(i);const o=[0,1,2];for(let a=2;a;a--){const b=Math.floor(s.sem()*(a+1));[o[a],o[b]]=[o[b],o[a]]}s.q={i,o,t:TQ,rev:volta?1:0}}
export function responde(s,n){if(s.est!=='q'||n===s.q.risc)return;const ok=s.q.o[n]===0;if(!ok&&s.F.segunda&&s.q.risc===undefined){deve(s);s.q.risc=n;s.q.t=Math.max(s.q.t,14);return'risc'}if(ok){s.certas++;if(s.F.premia&&s.vidas<3&&s.q.risc===undefined){s.vidas++;s.ev.push(['vida'])}s.pontos+=50;s.pt[s.pi].sobe=true;s.est='abre';for(let k=0;k<3;k++)s.tq[k]=Math.min(100,s.tq[k]+35)}else{s.erradas++;deve(s);s.tarde=false;s.est='bate'}return ok}
export function retoma(s){if(s.est!=='batido')return;if(s.vidas<=0){s.est='fim';s.ev.push(['fim',false]);return}abre(s,1);s.est='q';s.ev.push(['ponte'])}
