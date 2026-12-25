import * as M from './motor.js'
import {cria3D} from './cena.js'
const {FIB,NOME,GASTA,TQ,PERG,FASES,lim,trecho}=M,$=i=>document.getElementById(i),cv=$('c'),COR=['#e2362b','#ff7fae','#fff'],ABERTAS=window.ABERTAS||/fases=abertas/.test(location.search)
let fase=1,s,ligado=false,ant=0,msg=null,mudo=false,au,aula=9,rec=[0,0,0,0],ult=[0,0,0,0],ser=0,mser=0,chegou=0,visto={},cena
try{rec=JSON.parse(localStorage.rioRec||'[0,0,0,0]');chegou=+localStorage.rioChegou||0;ult=JSON.parse(localStorage.rioUlt||'[0,0,0,0]');mudo=localStorage.rioSom==='0'}catch{}
const grava=()=>{try{localStorage.rioRec=JSON.stringify(rec);localStorage.rioChegou=chegou;localStorage.rioUlt=JSON.stringify(ult);localStorage.rioSom=mudo?'0':'1'}catch{}}
const txSom=()=>{$('som').textContent=mudo?'Som desligado':'Som ligado';$('sm').classList.toggle('mudo',mudo);$('sm').setAttribute('aria-pressed',!mudo)};txSom()
$('tq').innerHTML=FIB.map((n,k)=>`<div class="t" style="--k:${COR[k]}"><b>Motor ${n}</b><small>${NOME[k]}</small><i><u></u></i></div>`).join('')
$('v').innerHTML='<i></i><i></i><i></i>'
const T=[...document.querySelectorAll('.t')],B=T.map(e=>e.querySelector('u')),V=[...$('v').children]
const REG={1:'Os motores são como as fibras do músculo. Pegue o combustível de quem está mais vazio.',2:'Os combustíveis trocam de lado e perdem o nome. Atire na barreira e na grade. Doze combustíveis errados custam uma lancha.',3:'Sem cor e sem aviso: leia a situação e decida. Cada 4 combustíveis errados custam uma lancha; ponte de primeira devolve uma.'}
function capa(){$('fs').innerHTML=[1,2,3].map(n=>{const ab=ABERTAS||n<=chegou+1;return`<button data-n="${n}" aria-pressed="${n===fase}" ${ab?'':'disabled'}><b>${ab?'Fase '+n:'🔒 Fase '+n}</b><small>${ab?(rec[n]?'recorde '+rec[n]:FASES[n].n):'chegue na '+(n-1)}</small></button>`}).join('');for(const b of $('fs').children)b.onclick=()=>{fase=+b.dataset.n;capa();s=M.novo(fase);s.d=330;cena?.zera()};$('rg').innerHTML=`<b>${FASES[fase].n}.</b> ${REG[fase]}`;$('par').hidden=fase===3}
function nota(f,d=.12,q='sine',v=.12,f2=f,a=0){if(mudo||!au)return;const t=au.currentTime+a,o=au.createOscillator(),k=au.createGain();o.type=q;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);k.gain.setValueAtTime(v,t);k.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(k).connect(au.destination);o.start(t);o.stop(t+d)}
const SOM={pegou:()=>{nota(520,.1,'triangle',.13);nota(780,.16,'triangle',.13,780,.08)},tiro:()=>nota(260,.05,'square',.012,120),acerta:()=>nota(420,.05,'square',.025,260),quebra:()=>nota(170,.16,'sawtooth',.06,60),solta:()=>{nota(900,.08,'triangle',.09);nota(1200,.14,'triangle',.09,1200,.07)},boom:()=>nota(140,.2,'sawtooth',.06,45),tora:()=>nota(110,.25,'square',.08,50),fadiga:()=>nota(190,.35,'sawtooth',.07,80),bateu:()=>{nota(120,.7,'sawtooth',.16,32);nota(70,.8,'square',.08,28)},certo:()=>[523,659,784,1046].forEach((f,i)=>nota(f,.2,'triangle',.12,f,i*.09)),seco:()=>{nota(330,.14,'square',.05);nota(250,.2,'square',.05,250,.16)},ponte:()=>nota(420,.3,'triangle',.1,560)}
function diz(t,pri=1,extra=0){const n=performance.now();if(msg&&n<msg.min&&pri<=msg.pri)return;msg={pri,min:n+Math.max(1400,t.length/15*1000),max:n+Math.max(2200,t.length/12*1000)+extra};$('m').textContent=t}
const cala=()=>{msg=null;$('m').textContent=''}
let pn=0;function sobeTxt(t,x,y,c){const e=$('pops').children[pn++%3],[a,b]=cena.tela(x,y);e.textContent=t;e.style.color=c;e.style.left=lim(a,80,cv.clientWidth-80)+'px';e.style.top=Math.max(140,b)+'px';e.className='';void e.offsetWidth;e.className='vai'}
const PEDE=['','Força leve','Mais força','Arrancada!'],QUEM=['','só o motor I','motores I e IIa','os três motores']
let hudF='';function hud(){$('hud').classList.toggle('perg',s.est==='q');const cego=s.F.sit;for(let k=0;k<3;k++){B[k].style.width=s.tq[k]+'%';const on=GASTA[s.f][k]>0;T[k].classList.toggle('on',on||!!cego);T[k].classList.toggle('neutro',!!cego);T[k].classList.toggle('seco',on&&s.tq[k]<16);V[k].classList.toggle('x',k>=s.vidas)}
 const t=trecho(s,s.d),h=cego?t.sit:PEDE[s.f];if(hudF!==h+s.f){hudF=h+s.f;$('f').innerHTML=h+`<small>${cego?'que motores trabalham?':QUEM[s.f]}</small>`;$('f').classList.remove('pisca');void $('f').offsetWidth;$('f').classList.add('pisca')}
 if(s.q)$('rel').firstChild.style.width=lim(s.q.t/TQ*100,0,100)+'%';if(msg&&performance.now()>msg.max)cala()}
function mostraQ(){cala();s.fogo=false;const P=PERG[s.fase][s.q.i],S0=s;$('qt').textContent=P[0];$('op').innerHTML='';s.q.o.forEach((r,n)=>{const b=document.createElement('button');b.textContent=P[1][r];b.onclick=()=>{if(s.est!=='q')return;const ok=M.responde(s,n);if(ok==='risc'){b.className='errada';b.disabled=true;const e=document.createElement('small');e.textContent='Não é essa. Você tem mais uma tentativa.';$('qt').append(e);nota(220,.2,'sawtooth',.05,140);return}[...$('op').children].forEach((e,j)=>{if(s.q.o[j]===0)e.className='certa';else if(j===n)e.className='errada'});if(ok){SOM.certo();diz('Certo! '+P[2],3)}setTimeout(()=>{if(s===S0)$('q').classList.add('fora')},ok?700:450)};$('op').append(b)});$('q').classList.remove('fora')}
const LIC=[['Dedo na tela: a lancha vai junto e atira sem parar',()=>Math.abs(s.x-195)>30],['Pegue o combustível do motor mais vazio: só dá para levar um',()=>s.pegou[0]+s.pegou[1]+s.pegou[2]>0]]
let fAnt=1;const uma=(k,t)=>{if(!visto[k]&&!msg){visto[k]=1;diz(t,2)}}
function eventos(){const S0=s;for(const[n,v]of s.ev.splice(0)){SOM[n]?.()
 if(n==='tiro')cena.clarao()
 if(n==='pegou'){cena.solta(v.x,v.y,18,[COR[v.k],'#ffe07a'],5);const F=s.F.erros;if(v.erro)ser=0;else if(v.bom){ser++;mser=Math.max(mser,ser)}const b5=v.bom&&ser%5===0;if(b5)s.pontos+=10;sobeTxt(v.erro&&F?`o outro faltava mais (${(v.n-1)%F+1} de ${F})`:v.bom?b5?`${ser} seguidos! +10`:`${NOME[v.k]}: na hora certa`:NOME[v.k],v.x,v.y,v.erro?'#ffb3a8':v.bom?'#fff3a0':'#fff')}
 if(n==='desgaste'){cena.tremer(.6);SOM.bateu();diz(`${s.F.erros} combustíveis errados: o motor ${FIB[v]} forçou e você perdeu uma lancha`,4)}
 if(n==='vida')setTimeout(()=>{if(s===S0){nota(1200,.2,'triangle',.1,1500);sobeTxt('Ponte de primeira: +1 lancha',s.x,s.d+60,'#8dffb8')}},900)
 if(n==='some')cena.solta(v.x,v.y,8,['#e8f7ff'],4,70)
 if(n==='acerta')cena.solta(v.x,v.y,4,['#ffe75a','#e3bd84'],2.6,90)
 if(n==='quebra')cena.solta(v.x,v.y,16,['#8a5a2f','#e3bd84','#5a3a1c'],5.5)
 if(n==='solta'){cena.solta(v.x,v.y,18,['#ffcf3a','#39444d','#fff'],4.5);sobeTxt('Solto!',v.x,v.y,'#ffe07a')}
 if(n==='boom')cena.solta(v.x,v.y,20,['#b4f03c','#8d4fc4','#fff'],5)
 if(n==='tora'){cena.tremer(.35);cena.solta(v.x,v.y,18,['#8a5a2f','#e3bd84'],6);uma('tora','Bateu na tora: perdeu combustível. Atire antes de chegar')}
 if(n==='fadiga'){cena.tremer(.35);cena.solta(v.x,v.y,16,['#b4f03c','#5b2a86'],6);diz(v.n+' acumulou: a força caiu por um instante',2)}
 if(n==='margem')cena.tremer(.12)
 if(n==='seco')diz(`Motor ${FIB[v]} sem ${NOME[v]}!`,3)
 if(n==='parou'){cena.tremer(.6);cena.solta(s.x,s.d,34,['#555','#999','#ffb03a'],9);diz(`O motor ${FIB[v]} parou. Você trocou de lancha`,4)}
 if(n==='ponte')mostraQ()
 if(n==='bateu'){cena.tremer(.8);cena.solta(s.x,s.d+20,70,['#ff7a2a','#ffd23e','#fff','#555'],11,200,24);$('q').classList.add('fora');const P=PERG[s.fase][s.q.i];setTimeout(()=>{if(s!==S0)return;$('bt').textContent=s.tarde?'O tempo acabou e você bateu':'A ponte não subiu';$('bp').innerHTML=`Resposta certa: <b>${P[1][0]}</b>.<br>${P[2]}`;$('bs').textContent=s.vidas>0?'Tentar outra pergunta':'Ver o resultado';$('bat').hidden=false},1000)}
 if(n==='fim')setTimeout(()=>{if(s===S0)fecha(v)},v?600:900)}
 if(s.est==='rio'){if(!s.F.sit&&s.f!==fAnt){if(s.f>fAnt)diz(s.f===3?'Arrancada: entrou o motor IIx, e os outros continuam':'Mais força: entrou o motor IIa',2);fAnt=s.f}
  if(aula>=LIC.length){const b=s.tora.find(o=>o.y-s.d<430&&o.y>s.d+120),g=s.posto.find(o=>o.gr&&o.y-s.d<430);if(b)uma('barra','Barreira! Fique na frente de uma tora até ela quebrar');if(g)uma('grade','Combustível preso: atire na grade para soltar')}}}
function fecha(ok){ligado=false;const r0=rec[fase],u0=ult[fase],n=s.pontos>r0;if(n)rec[fase]=s.pontos;ult[fase]=s.pontos;if(ok)chegou=Math.max(chegou,fase);grava();$('ft').textContent=ok?(fase===3?'Você passou pelas três fases!':'Você chegou!'):'A viagem parou aqui';$('fn').textContent=s.pontos+' pontos';$('fr').textContent=r0?(n?`Seu novo recorde! O anterior era ${r0}.`:`Seu recorde é ${r0}.`+(s.pontos>u0?` Foram ${s.pontos-u0} pontos a mais que na partida anterior.`:'')):'Esse é o seu primeiro recorde nesta fase.'
 const k=s.secas.indexOf(Math.max(...s.secas));$('fd').innerHTML=(s.secas[k]?`O motor que mais secou foi o <b>${FIB[k]}</b>: na próxima, busque ${NOME[k]} antes.`:'Nenhum motor ficou sem combustível.')+` Pontes abertas: ${s.certas} de 3.`+(mser>1?` Maior sequência de combustível certo: <b>${mser}</b>.`:'')
 $('fc').innerHTML='<b>No músculo de verdade</b>, o cansaço tem várias causas: Pi, H⁺ e ADP se acumulam, o combustível cai e o comando do cérebro também diminui.'
 const px=$('px');px.hidden=!(ok&&fase<3);px.textContent='Ir para a fase '+(fase+1);$('dn').className=px.hidden?'':'segunda';$('fim').hidden=false}
let nq=0;function quadro(n){requestAnimationFrame(quadro);const ms=n-ant,dt=Math.min(.05,ms/1000||0);ant=n;if(ligado){if(aula<LIC.length){if(LIC[aula][1]()){aula++;cala();if(aula<LIC.length)diz(LIC[aula][0],5,9e3)}else if(!msg)diz(LIC[aula][0],5,9e3)}
  // na primeira partida o rio só corre depois do primeiro gesto
  if(aula===0){const dx=(s.alvo-s.x)*Math.min(1,dt*13);s.vx=dx/dt;s.x+=dx;s.t+=dt}else M.passo(s,dt);eventos();if(ms<200)cena.ritmo(ms)}else s.t+=dt*.6
 hud();const pain=!$('q').classList.contains('fora'),h=cv.clientHeight;cena.desenha(s,dt,{anda:ligado&&s.est!=='q'||s.est==='q'&&ligado,sobe:pain?Math.max(0,$('q').offsetHeight-h*.17):0})}
function comeca(){try{au??=new(window.AudioContext||window.webkitAudioContext)();au.resume()}catch{}cena.zera();s=M.novo(fase);ser=mser=0;cala();fAnt=1;hudF='';if(fase===1&&!rec[1]&&!visto.l){aula=0;visto.l=1}else aula=9;$('q').classList.add('fora');for(const i of['ini','fim','bat','par2'])$(i).hidden=true;ligado=true;window.S=s;if(fase===3)diz('Leia a situação no alto: que motores ela pede?',2)}
let dedo=null;cv.addEventListener('pointerdown',e=>{dedo={i:e.pointerId,x:e.clientX};if(ligado&&s.est==='rio')s.fogo=true;try{cv.setPointerCapture(e.pointerId)}catch{}})
cv.addEventListener('pointermove',e=>{if(!dedo||e.pointerId!==dedo.i)return;const dx=e.clientX-dedo.x;dedo.x=e.clientX;if(!ligado||s.est!=='rio')return;s.fogo=true;s.alvo=lim(s.alvo+dx*390/cv.clientWidth*1.3,15,375)})
for(const n of['pointerup','pointercancel'])cv.addEventListener(n,()=>{dedo=null;s.fogo=false})
addEventListener('keydown',e=>{const d={ArrowLeft:-38,ArrowRight:38}[e.key];if(ligado&&s.est==='rio'){if(d)s.alvo=lim(s.alvo+d,15,375);if(e.key===' ')s.fogo=true}});addEventListener('keyup',e=>{if(e.key===' ')s.fogo=false})
const pausa=()=>{if(ligado&&s.est!=='fim'){ligado=false;s.fogo=false;$('par2').hidden=false}},menu=()=>{ligado=false;for(const i of['fim','par2','bat'])$(i).hidden=true;$('q').classList.add('fora');cala();s=M.novo(fase);s.d=330;cena.zera();capa();$('ini').hidden=false}
$('vai').onclick=$('dn').onclick=comeca;$('px').onclick=()=>{fase++;menu()};$('mn').onclick=$('mn2').onclick=menu;$('pausa').onclick=pausa;$('volta').onclick=()=>{$('par2').hidden=true;ligado=true};$('som').onclick=$('sm').onclick=()=>{mudo=!mudo;txSom();grava()};$('bs').onclick=()=>{$('bat').hidden=true;M.retoma(s);eventos()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pausa()});for(const n of['gesturestart','gesturechange','dblclick'])document.addEventListener(n,e=>e.preventDefault(),{passive:false})
function liga(){try{cena=cria3D(cv)}catch(e){$('ini').querySelector('.cartao').innerHTML='<h2>Este aparelho não abriu o 3D</h2><p>Feche outras abas e tente de novo.</p>';return}
 const tam=()=>cena.tam(cv.parentNode.clientWidth,cv.parentNode.clientHeight,Math.min(2,devicePixelRatio||1));addEventListener('resize',tam);tam();s=M.novo(fase);s.d=330;capa();window.CENA=cena;window.MOTOR=M;requestAnimationFrame(quadro)}
Promise.race([document.fonts?.load('800 40px "Baloo 2"')??0,new Promise(r=>setTimeout(r,1500))]).then(liga,liga)
