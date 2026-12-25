import {lim,pergunta,espera} from './comum.js'
export {responde,segue} from './comum.js'
// Tempo em câmera lenta: 1 s do jogo vale poucos milissegundos no neurônio. Cada tiro representa dezenas de sinapses juntas.
export const LIM=15,REP=-70,SALTO=.78,JAN=[.14,.62]
// sinapse: x,y no desenho (0 a 1, corpo celular embaixo); at = atraso até o cone axonal; a = tamanho do PEPS (+) ou PIPS (-)
const S=(x,y,at,a)=>({x,y,at,a})
export const FASES=[null,
 {n:'Rajada',amp:0.95,vel:5.6,jan:0,n_:8,gap:5.2,tau:1.03,ves:4,rec:0.83,sin:[S(.2,.44,.28,8.6),S(.5,.24,.32,8.6),S(.8,.42,.28,8.6)],osc:.012},
 {n:'Fogo cruzado',amp:1.25,vel:6,n_:10,gap:5.2,tau:0.98,ves:1,rec:1.12,sin:[S(.27,.58,.25,6.4),S(.74,.6,.25,6.4),S(.5,.32,.5,5.6),S(.13,.2,.8,5),S(.87,.18,.8,5)],osc:.018},
 {n:'Segura!',cedo:0,altas:5,amp:1.22,vel:6.4,n_:10,gap:5.2,tau:0.55,ves:1,rec:1.45,sin:[S(.2,.36,.35,7),S(.5,.22,.8,7),S(.82,.34,.35,7),S(.13,.72,.16,-11),S(.87,.72,.16,-11)],osc:.024,ruido:1}]
export const PERG=[null,[
['Dois tiros iguais juntos funcionaram. Espaçados, falharam. Por quê?',['O primeiro efeito já tinha sumido','O segundo tiro saiu bem mais fraco','O limiar subiu entre os dois tiros'],'O PEPS some em pouco tempo. Se o próximo chega logo, eles se somam: é a somação temporal.'],
['O que decide se o neurônio dispara?',['A soma chegar ao limiar','O último sinal que chegou','O tamanho do corpo celular'],'O neurônio soma tudo o que chega. Passou do limiar no começo do axônio, dispara.'],
['Você passou muito do limiar. O potencial de ação fica maior?',['Não, sai do mesmo tamanho','Sim, cresce junto com a soma','Sim, mas só na primeira vez'],'É a lei do tudo ou nada: ou o disparo acontece inteiro, ou não acontece.'],
['Por que o segundo salto não sai logo depois do primeiro?',['É o período refratário do neurônio','Acabou o cálcio dentro do neurônio','O limiar ficou mais fácil de atingir'],'Logo depois do disparo, os canais de Na⁺ precisam se recuperar.'],
['Quanto vale, mais ou menos, o potencial de repouso do neurônio?',['−70 mV','+30 mV','0 mV'],'Por dentro o neurônio fica negativo, perto de −70 mV.']],[
['O que é somação espacial?',['Sinapses diferentes ao mesmo tempo','A mesma sinapse, várias vezes seguidas','Um neurônio que ocupa mais espaço'],'Entradas de lugares diferentes chegam quase juntas e se somam.'],
['Por que atirar primeiro na sinapse mais longe?',['O sinal dela demora mais a chegar','O sinal dela é sempre o maior de todos','Ela tem o limiar mais baixo'],'Quem sai antes e quem sai depois precisam chegar juntos ao cone axonal.'],
['O que acontece com o PEPS enquanto ele anda pelo dendrito?',['Vai perdendo força','Vai ganhando força','Fica sempre igual'],'O PEPS é um potencial graduado: perde tamanho com a distância.'],
['Qual sinal viaja sem perder tamanho?',['O potencial de ação','O potencial do PEPS','O potencial graduado'],'O potencial de ação se refaz ao longo do axônio. Os graduados vão sumindo.'],
['O que faz o terminal soltar o neurotransmissor?',['A entrada de Ca²⁺','A saída de Na⁺ e K⁺','A chegada de ATP'],'O potencial de ação chega ao terminal, o Ca²⁺ entra e as vesículas se abrem.']],[
['O que o PIPS faz com o neurônio?',['Dificulta chegar ao limiar','Dispara o neurônio mais cedo','Deixa o disparo mais forte'],'A inibição segura o potencial longe do limiar.'],
['Por que a sinapse inibitória perto do corpo celular é tão forte?',['Ela age perto de onde se decide','Ela tem mais vesículas que as outras','Ela muda o limiar para sempre'],'Quanto mais perto do cone axonal, maior o peso na soma.'],
['O sinal chegou na hora errada. O que segura o salto?',['Uma sinapse inibitória','Mais uma sinapse excitatória','Esperar o potencial de ação passar'],'O PIPS desconta da soma, e o limiar não é atingido.'],
['Quem costuma excitar o motoneurônio na medula?',['Glutamato','Acetilcolina','GABA'],'Glutamato excita. Glicina e GABA inibem.'],
['Estricnina bloqueia a inibição na medula. O que acontece com o músculo?',['Contrai sem controle','Relaxa por completo','Fica igual, sem mudar nada'],'Sem freio, o motoneurônio dispara demais.']]]
export function novo(fase=1,sem=Math.random){const F=FASES[fase],s={F,fase,t:0,rel:0,u:0,r:0,ref:0,vidas:5,pontos:0,est:'corre',salto:-1,obst:[],ob:0,viaja:[],ev:[],tiros:0,pas:0,seg:0,certos:0,usadas:[],q:null,tombo:0,sem,hist:[],erros:{cedo:0,tarde:0,alto:0},sin:F.sin.map((a,i)=>({...a,i,ves:F.ves,c:0,b:0,brilho:0,fase:sem()*7})),prosQ:[3,6]}
 let t=4.6;const alt=[];if(fase===3)for(let i=1;i<F.n_;i++)alt.push(i);for(let i=alt.length-1;i>0;i--){const j=Math.floor(sem()*(i+1));[alt[i],alt[j]]=[alt[j],alt[i]]}const A=new Set(alt.slice(0,F.altas||5));
 for(let i=0;i<F.n_;i++){s.obst.push({t,alta:A.has(i),i});t+=F.gap*(.9+sem()*.3)}
 // fase 3: rajadas fora de hora. Junto da barra alta, ou cedo demais antes da barreira
 s.ruido=[];if(F.ruido)for(const o of s.obst){if(o.alta)s.ruido.push({t:o.t-1.98-sem()*.15});else if(o.i>0&&sem()<(F.cedo??.2))s.ruido.push({t:o.t-2.55})}
 s.fim=t-F.gap+2.2;s.premio=()=>{if(fase<3&&s.vidas<5)s.vidas++};return s}
export const V=s=>s.pico>0?30:REP+s.u
export const onde=(s,q)=>{const a=s.t*1.1+q.fase;return[q.x+Math.cos(a)*s.F.osc,q.y+Math.sin(a*1.3)*s.F.osc*.9]}
export const janela=o=>[o.t-JAN[1],o.t-JAN[0]]
export function atira(s,i){if(s.est!=='corre')return false;const q=s.sin[i];s.tiros++;if(q.ves<1){s.ev.push(['vazia',q]);return false}q.ves--;q.b=1;s.viaja.push({i,p:0,at:q.at*(q.at>.6?s.F.atf||1:1),a:q.a>0?q.a*(s.F.amp||1)*(s.vidas<=2?1.15:1):q.a});s.ev.push(['tiro',q]);return true}
export function passo(s,dt){const E=(n,v)=>s.ev.push([n,v]);s.rel+=dt
 if(espera(s,dt))return
 s.t+=dt;for(const q of s.sin){q.b=Math.max(0,q.b-dt*4);if(q.ves<s.F.ves){q.c+=dt;if(q.c>=s.F.rec){q.c=0;q.ves++}}}
 for(const r of s.ruido)if(!r.ok&&s.t>=r.t){r.ok=1;const L=s.sin.filter(q=>q.a>0),q=L[Math.floor(s.sem()*L.length)];for(let k=0;k<5;k++)s.viaja.push({i:q.i,p:-k*.16/1.35,at:1.35,a:6.6,ru:1});E('ruido',q)}
 for(const v of s.viaja){v.p+=dt/v.at;if(v.p>=1){v.fim=1;if(s.ref<=0){s.r+=v.a;if(v.a>0&&!v.ru)(s.cheg??=[]).push([s.t,v.i])}E('chega',v)}}s.viaja=s.viaja.filter(v=>!v.fim)
 s.ref=Math.max(0,s.ref-dt);s.pico=Math.max(0,(s.pico||0)-dt);const e=s.r*Math.min(1,dt/.05);s.r-=e;s.u=lim(s.u+e-s.u*dt/s.F.tau,-16,40)
 if(s.u>=LIM&&s.ref<=0){s.pas++;s.juntas=new Set((s.cheg||[]).filter(c=>s.t-c[0]<.4).map(c=>c[1])).size;s.cheg=[];s.pico=.09;s.u=-5;s.r=0;s.ref=.5;E('pa');if(s.salto<0&&s.tombo<=0){s.salto=0;E('salta')}}
 if(s.salto>=0){s.salto+=dt/SALTO;if(s.salto>=1){s.salto=-1;E('pousa')}}s.tombo=Math.max(0,s.tombo-dt)
 const o=s.obst[s.ob];if(o&&s.t>=o.t){s.ob++;const k=s.salto<0?-1:s.salto*SALTO,ok=o.alta?k<.1||k>SALTO-.06:k>=JAN[0]&&k<=JAN[1];o.ok=ok;if(ok){s.certos++;s.gan=0;s.seg++;s[o.alta?'sA':'sB']=1;if(s.seg>=(s.F.altas?2:3)&&(!s.F.altas||s.sA&&s.sB)&&s.vidas<5){s.vidas++;s.gan=1;s.seg=s.sA=s.sB=0}const m=o.alta?1:1-Math.abs(k-.39)/.25,soma=!o.alta&&s.fase===2&&s.juntas>=4,p=(o.alta?25:m>.55?30:20)+(soma?10:0);s.pontos+=p;E('passou',{o,m,p,soma,vida:s.gan})}else{s.vidas--;s.seg=s.sA=s.sB=0;s.minv=Math.min(s.minv??5,s.vidas);s.tombo=.9;s.salto=-1;const por=o.alta?'alto':k<0||k<JAN[0]?(s.t-(s.ultPA??-9)<1.7?'cedo':'tarde'):'cedo';s.erros[por]++;E('bateu',{o,por});if(s.vidas<=0){s.est='fim';E('fim',false);return}}}
 for(const e of s.ev)if(e[0]==='pa')s.ultPA=s.t
 s.hc=(s.hc||0)+dt;if(s.hc>.025){s.hc=0;s.hist.push([V(s),s.t]);if(s.hist.length>170)s.hist.shift()}
 if(s.prosQ[0]===s.ob&&s.salto<0&&s.t>s.obst[s.ob-1].t+.75){s.prosQ.shift();pergunta(s,PERG[s.fase]);return}
 if(s.ob>=s.obst.length&&s.t>s.fim){s.est='fim';s.pontos+=s.vidas*20;E('fim',true)}}
// na lição, o neurônio funciona e a pista espera
export function adia(s,dt){for(const o of s.obst)o.t+=dt;for(const r of s.ruido)r.t+=dt;s.fim+=dt}
