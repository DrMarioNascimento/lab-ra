import * as M from './sinapse.m.js'
function rng(a){return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const G=r=>Math.sqrt(-2*Math.log(r()+1e-9))*Math.cos(6.283*r())
// er: erro de tempo (s); cad: intervalo entre toques; dist: sabe atirar antes na sinapse longe; seg: usa a inibitória; mira: acerto do toque
const P={sabe:{er:.06,cad:.17,dist:1,seg:.93,mira:.96},mediano:{er:.11,cad:.2,dist:.6,seg:.65,mira:.9},iniciante:{er:.2,cad:.27,dist:.25,seg:.6,mira:.82},'não sabe distância':{er:.07,cad:.17,dist:0,seg:.93,mira:.96},'nunca inibe':{er:.07,cad:.17,dist:1,seg:0,mira:.96},'um tiro só':{er:.07,cad:9,dist:1,seg:.9,mira:.96},metralha:{met:1,cad:.17,mira:.95}}
export function joga(fase,b,seed){b={...b,pr:0};const r=rng(seed*7+1),s=M.novo(fase,rng(seed+99));let alvo=-1,plano=[],prox=0,g=0
 while(s.est!=='fim'&&g++<9e4){if(s.est==='q'){M.responde(s,r()<(b.q??.6)?s.q.o.indexOf(0):s.q.o.findIndex(x=>x))}if(s.est==='le')M.segue(s)
  const o=s.obst[s.ob],toca=i=>{if(r()<b.mira)M.atira(s,i)}
  if(b.met){if(s.t>prox){prox=s.t+b.cad;const E=s.sin.filter(q=>q.a>0&&q.ves>0);if(E[0])toca(E[Math.floor(r()*E.length)].i)}}
  else if(o&&alvo!==o.i&&s.t>o.t-2.9){alvo=o.i;plano=[];if(o.alta){if(r()<b.seg){const t0=o.t-.75+G(r)*b.er;for(const q of s.sin)if(q.a<0)plano.push([t0+(q.x>.5?b.cad:0),q.i],[t0+2*b.cad+(q.x>.5?b.cad:0),q.i])}}
   else{const ch=o.t-.39+G(r)*b.er,E=s.sin.filter(q=>q.a>0),sabe=r()<b.dist;if(fase===1){const n=b.cad>1?1:Math.min(5,b.cad<.24?3:3),q=E[Math.floor(r()*3)];for(let k=0;k<n;k++)plano.push([ch-q.at-.06-(n-1-k)*Math.min(b.cad,.25),q.i])}
    else{const at=sabe?q=>q.at:()=>.4,L=[...E].sort((a,c)=>at(c)-at(a)).slice(0,5);const n=b.cad>1?1:L.length;const base=ch-.08;L.slice(0,n).forEach((q,k)=>plano.push([base-at(q)+(k-(n-1)/2)*.04,q.i]));if(fase===3&&b.cad<1)E.slice(0,2).forEach((q,k)=>plano.push([base-at(q)+.12+k*.05,q.i]))
     plano.sort((a,c)=>a[0]-c[0]);for(let k=1;k<plano.length;k++)plano[k][0]=Math.max(plano[k][0],plano[k-1][0]+b.cad*.55)}}plano.sort((a,c)=>a[0]-c[0])}
  while(plano[0]&&s.t>=plano[0][0])toca(plano.shift()[1]);if(b.seg!==undefined&&b.cad<1&&!plano.length&&o&&!o.alta&&alvo===o.i&&s.salto<0&&s.ref<=0&&s.u<M.LIM&&s.t<o.t-.3&&s.t>(b.pr||0)&&!s.viaja.some(v=>v.a>0)){b.pr=s.t+Math.max(.3,b.cad*1.4);const E=s.sin.filter(q=>q.a>0&&q.ves>0).sort((a,c)=>a.at-c.at)[0];if(E&&r()<.75)toca(E.i)};M.passo(s,.01);s.ev.length=0}return s}
if(process.argv[1].endsWith("sinapse.bots.mjs")){for(const f of[1,2,3]){console.log('== fase',f);for(const n in P){const N=200;let c=0,ok=0,v=0,p=0,T=0,ob=0,e={cedo:0,tarde:0,alto:0};for(let i=0;i<N;i++){const s=joga(f,P[n],i);c+=s.vidas>0;ok+=s.certos;ob+=s.ob;v+=Math.max(0,s.vidas);p+=s.pontos;T+=s.t;for(const k in e)e[k]+=s.erros[k]}console.log(n.padEnd(19),'chega',(c/N*100).toFixed(0).padStart(3)+'%','acerta',(ok/ob*100).toFixed(0)+'%','vidas',(v/N).toFixed(1),'pts',(p/N).toFixed(0),'t',(T/N).toFixed(0),'cedo/tarde/alto',Object.values(e).map(x=>(x/N).toFixed(1)).join('/'))}}
for(const B of M.PERG.slice(1))for(const p of B){const l=p[1].map(x=>x.length);if(l[0]>Math.max(l[1],l[2]))console.log('certa mais longa:',p[0],l)}}
