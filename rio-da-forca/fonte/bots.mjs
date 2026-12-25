import * as M from './motor.js';import{piloto}from'./piloto.js'
function rng(a){return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const P={sabe:{e:.95,q:.9,m:.9},mediano:{e:.75,q:.68,m:.6},iniciante:{e:.5,q:.5,m:.35},'pega tudo':{e:-1,q:.68,m:.6},'não atira':{e:.75,q:.68,m:.3,fogo:false},'chuta ponte':{e:.75,q:.33,m:.6}}
for(const fase of[1,2,3]){console.log('== fase',fase);for(const n in P){const b=P[n],N=250;let c=0,T=0,pt=0,v=0,sec=[0,0,0],tq=0,ti=0
 for(let i=0;i<N;i++){const r=rng(i*7+1),s=M.novo(fase,rng(i+99)),mem={};let w=0;while(s.est!=='fim'&&s.t<500){if(s.est==='q'){w+=.05;if(w>8){w=0;const ok=r()<b.q;M.responde(s,ok?s.q.o.indexOf(0):s.q.o.findIndex(x=>x))}}else if(s.est==='batido')M.retoma(s);else if(s.est==='rio')piloto(s,b,r,mem,.05);M.passo(s,.05);for(const e of s.ev.splice(0)){if(e[0]==='tora')tq++;if(e[0]==='tiro')ti++}}
  c+=s.pi>=3;T+=s.t;pt+=s.pontos;v+=s.vidas;for(let k=0;k<3;k++)sec[k]+=s.secas[k]}
 console.log(n.padEnd(12),'chega',(c/N*100).toFixed(0)+'%','t',(T/N).toFixed(0),'pts',(pt/N).toFixed(0),'vidas',(v/N).toFixed(1),'secas',sec.map(x=>(x/N).toFixed(1)).join('/'),'toras batidas',(tq/N).toFixed(1),'tiros',(ti/N).toFixed(0))}}
for(const B of M.PERG.slice(1))for(const p of B){const l=p[1].map(x=>x.length);if(l[0]>Math.max(l[1],l[2]))console.log('certa mais longa:',p[0],l)}
