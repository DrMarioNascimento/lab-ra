// ficha F, bateria no motor: node ficha.mjs N semente variante
import * as M from './motor.js';import{P,joga,rng}from'./bots.js'
const[,,N=300,S=0,V='']=process.argv,G=r=>Math.sqrt(-2*Math.log(r()+1e-9))*Math.cos(6.283*r()),H=['experiente','mediano','iniciante']
const quem=(b,n,i)=>{b={...b};if(H.includes(n)){const r=rng(i*31+7);b.rea*=Math.exp(.18*G(r));b.er*=Math.exp(.2*G(r))}if(V==='lento')b.rea*=1.15;if(V==='apressado'){b.rea*=.85;b.er*=1.12}return b}
const R={};for(const n in P){if(V&&!H.includes(n))continue;let pas=null;R[n]=[];for(const f of[1,2,3]){let c=0,h=0,ap=0,p=0,cc=0,cn=0;const np=[];for(let i=0;i<N;i++){const s=joga(f,quem(P[n],n,i),i+ +S);np[i]=s.venceu;c+=s.venceu;h+=s.hom;p+=M.pontos(s);ap+=!s.venceu||s.hom<=68||s.C<=s.meta+1;if(!pas||pas[i]){cn++;cc+=s.venceu}}R[n].push([c/N*100,cn?cc/cn*100:0,h/N,ap/N*100,p/N]);pas=np}
console.log(n.padEnd(20),R[n].map(v=>`${v[0].toFixed(0).padStart(3)}% (${v[1].toFixed(0).padStart(3)}) hom ${v[2].toFixed(0).padStart(3)} aperto ${v[3].toFixed(0).padStart(3)} pts ${v[4].toFixed(0)}`).join(' | '))}
