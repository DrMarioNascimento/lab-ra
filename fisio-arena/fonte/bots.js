import * as M from './motor.js'
const G=r=>Math.sqrt(-2*Math.log(r()+1e-9))*Math.cos(6.283*r())
export const rng=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
// er: erro de mira em graus; rea: tempo entre decisões; alvo: como escolhe
export const P={'primeiro no tecido':{er:4,rea:.35,alvo:'risco',esp:1},'mais perto':{er:4,rea:.35,alvo:'perto',esp:1},'mais novo':{er:4,rea:.35,alvo:'novo',esp:1},parado:{er:4,rea:.35,alvo:'risco',fixo:1},
 experiente:{er:3,rea:.28,alvo:'risco',esp:1,sabe:.97},mediano:{er:7,rea:.5,alvo:'risco',esp:.7,sabe:.8},iniciante:{er:12,rea:.8,alvo:'risco',esp:.35,sabe:.6},metralha:{met:1,rea:.3},'sem anticorpo':{er:4,rea:.35,alvo:'risco',esp:1,op:0},
 // joga bem e ignora uma regra (guia 1.2)
 'não troca na vênula':{er:4,rea:.35,alvo:'risco',esp:1,semtroca:1},'mais perto (mediano)':{er:7,rea:.5,alvo:'perto',esp:.7}}
const seg=(a,b,c,d,f,g,h,k)=>{const o=(p,q,r,s,t,u)=>(r-p)*(u-q)-(s-q)*(t-p);return o(a,b,c,d,f,g)*o(a,b,c,d,h,k)<0&&o(f,g,h,k,a,b)*o(f,g,h,k,c,d)<0}
const corta=(s,x,y,X,Y)=>{const f=s.M.fib.find(f=>seg(x,y,X,Y,f.x1-(f.x2-f.x1)*.2,f.y1-(f.y2-f.y1)*.2,f.x2+(f.x2-f.x1)*.2,f.y2+(f.y2-f.y1)*.2));if(!f)return;const c=s.M.vas[f.n].c,a=c[0],b=c.at(-1);return{x1:a[0],y1:a[1],x2:b[0],y2:b[1]}}
export function age(s,b,r,m){if(s.est!=='corre')return;if(s.t<(m.n||0))return;m.n=s.t+b.rea*(.7+.6*r())*.5;const L=s.bac.filter(q=>!q.res);if(b.met){M.mover(s,Math.cos(s.t),Math.sin(s.t*.7));M.atira(s,r()*6.283);return}
 if(s.M.uso&&s.uso<=(b.sabe>.7?1:0)&&!b.met&&!b.semtroca){const F=s.M.fib.filter(f=>s.M.vas[f.n].t==='v'),f=F[F.length>>1];M.mover(s,(f.x1+f.x2)/2-s.x,(f.y1+f.y2)/2-s.y);return}
 if(b.op!==0&&s.M.kap&&!b.met&&!b.fixo&&s.t>(m.op||0)&&L.some(q=>q.k&&!q.marc&&Math.hypot(q.x-s.x,q.y-s.y)<=7)&&r()<(b.sabe??.9)){M.opsoniza(s);m.op=s.t+b.rea*2}
 if(!L.length){const h=Math.hypot(14-s.x,7-s.y);b.fixo||M.mover(s,h>1?14-s.x:0,h>1?7-s.y:0);return}
 const falta=q=>q.L-q.d,alc=q=>Math.hypot(q.x-s.x,q.y-s.y);
 if(!m.a||!L.includes(m.a)||s.t>(m.r||0)){m.r=s.t+1.2;let k=b.alvo;if(b.sabe!=null&&r()>b.sabe)k='perto';const f={risco:q=>{const t=Math.max(0,alc(q)-(s.M.alc||4))/(s.M.v||4);return t+.3>falta(q)/s.M.vb?999:falta(q)},perto:alc,novo:q=>-falta(q)*-1*-1}[k];m.a=[...L].sort((a,c)=>f(a)-f(c))[0]}
 const a=m.a,[ax,ay]=M.em(s.M.via[a.v],Math.min(a.L-.5,a.d+s.M.vb*Math.min(3,alc(a)/(s.M.v||4)))),d=alc(a)
 const perto=L.filter(q=>Math.hypot(q.x-s.x,q.y-s.y)<M.RESP);if(b.esp&&s.esp<=0&&perto.length>=1&&(perto.length>1||s.carga<1)&&r()<b.esp&&M.especial(s))return
 const ve=M.livre(s,a);if(ve&&s.carga>=1&&d>.9&&s.t>(m.g||0)){const an0=Math.atan2(a.y-s.y,a.x-s.x),ds=G(r)*b.er*.01745,an=Math.abs(ds)<Math.min(.8,.8/d)?an0:an0+ds;const q=M.raio(s,an);if(q.tipo!=='tecido'||r()>.8){M.atira(s,an);m.g=s.t+b.rea}M.mover(s,0,0);return}
 if(b.fixo){M.mover(s,0,0);return}
 let tx=ax,ty=ay;if(d<1.6){tx=s.x*2-a.x;ty=s.y*2-a.y}const f=corta(s,s.x,s.y,tx,ty);if(f){const e=[[f.x1,f.y1,-1],[f.x2,f.y2,1]].map(([x,y,k])=>{const l=Math.hypot(f.x2-f.x1,f.y2-f.y1);return[x+k*(f.x2-f.x1)/l*1.5,y+k*(f.y2-f.y1)/l*1.5]}).filter(([x,y])=>x>0&&x<24&&y>.3&&y<13.7).sort((p,q)=>Math.hypot(p[0]-s.x,p[1]-s.y)+Math.hypot(p[0]-tx,p[1]-ty)-Math.hypot(q[0]-s.x,q[1]-s.y)-Math.hypot(q[0]-tx,q[1]-ty))[0];if(e){tx=e[0];ty=e[1]}}
 M.mover(s,tx-s.x,ty-s.y)}
export function joga(mapa,b,i,troca=i%2){const r=rng(i*7+1),s=M.novo(mapa,troca),m={};while(s.est==='corre'){age(s,b,r,m);M.passo(s);s.ev.length=0}return s}
