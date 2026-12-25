// procura aleatória das alavancas de jogo (nunca dos valores fisiológicos)
import {rng,responde,segue} from './comum.js'
import {JG,pessoa} from './agentes.js'
import * as BS from './sinapse.bots.mjs'
const [,,j,IT='60',N0='70']=process.argv,N=+N0,M=await import(`./${j}.m.js`)
const D={hematose:[{meta:[.88,.93],dano:[.4,1.1],resp:[2.2,2.9]},{meta:[.89,.92],dano:[1.2,2.4],resp:[2.1,2.6]},{meta:[.81,.84],dano:[.7,1.8],resp:[2.1,2.8],pt:[.4,.8],pe:[.3,.6],troca:[7.5,11],dur:[50,60]}],
pulso:[{faixa:[.14,.2],dano:[.35,1]},{faixa:[.12,.17],dano:[.5,1.2],tol:[2,6]},{faixa:[.14,.2],dano:[.5,1.2],ass:[3.2,5],exc:[.6,1],tol:[2,6],cadaExtra:[8,14]}],
ruptura:[{int:[4.2,5.4],vel:[1.05,1.3],dano:[.5,1.1]},{int:[4.4,6],vel:[1.0,1.3],dano:[.35,1.1]},{int:[4.6,5.8],vel:[1.05,1.25],dano:[.55,1.1]}],
imune:[{int:[1,1.5],vel:[.05,.07],dano:[.4,1.1]},{int:[.95,1.4],vel:[.05,.072],dano:[.4,1.2]},{int:[.95,1.3],vel:[.055,.072],dano:[.7,1.4]}],
sinapse:[{gap:[4.8,5.6],tau:[.65,1.1],rec:[.6,1],amp:[.82,1]},{gap:[4.7,5.4],tau:[.7,1.1],rec:[1,1.4],amp:[1.2,1.45]},{gap:[4.5,5.2],tau:[.55,.9],rec:[.8,1.3],amp:[.9,1.3],n_:[10.6,12.4],altas:[5.6,6.4]}]}[j]
const PS={sabe:{er:.06,cad:.17,dist:1,seg:.93,mira:.96,q:.9},mediano:{er:.11,cad:.2,dist:.6,seg:.65,mira:.9,q:.65},iniciante:{er:.2,cad:.27,dist:.25,seg:.6,mira:.82,q:.45},m:{met:1,cad:.17,mira:.95},a:{er:.07,cad:.17,dist:0,seg:.93,mira:.96},b:{er:.07,cad:.17,dist:1,seg:0,mira:.96}}
const P=j==='sinapse'?PS:JG[j].P,AT=Object.keys(P).filter(n=>!['sabe','mediano','iniciante'].includes(n)&&!/não atira/.test(n)),Q={iniciante:[82,63,58],mediano:[97,88,75],sabe:[100,98,93]};let PAS={}
const quem=(n,i)=>['sabe','mediano','iniciante'].includes(n)?pessoa(P[n],i):P[n];
function mede(n,f){let c=0,nn=0;OKS={};for(let i=0;i<N;i++){if(PAS[n]&&!PAS[n][i])continue;nn++;const c0=c;if(j==='sinapse'){c+=BS.joga(f,quem(n,i+5e3),i+5e3).vidas>0;OKS[i]=c>c0;continue}const b=quem(n,i+5e3),r=rng(i*7+5e3),s=M.novo(f,rng(i+7e3)),m={};let g=0;while(s.est!=='fim'&&g++<2e5){if(s.est==='q')responde(s,r()<b.q?s.q.o.indexOf(0):s.q.o.findIndex(x=>x));if(s.est==='le')segue(s);if(s.est==='corre')JG[j].ag(M,s,b,r,m);M.passo(s,.0125);s.ev.length=0}c+=(s.vida??s.tec??Math.min(s.sangue,s.fluxo))>0;OKS[i]=c>c0}return nn?c/nn*100:0}
let OKS
import fs from 'fs';const FX=JSON.parse(fs.readFileSync('fixa.json'))[j]||{};const FS=(process.argv[5]||'1,2,3').split(',').map(Number);for(let f=1;f<FS[0];f++){Object.assign(M.FASES[f],FX[f]||{});const np={};for(const n of['iniciante','mediano','sabe']){mede(n,f);np[n]=OKS}PAS=np}
const al=rng(11);for(const f of(process.argv[5]||'1,2,3').split(',').map(Number)){let best=[1e9];for(let k=0;k<+IT;k++){const v={};for(const q in D[f-1]){const[a,b]=D[f-1][q];v[q]=+(a+(b-a)*al()).toFixed(3);if(q==='n_'||q==='altas')v[q]=Math.round(v[q])}Object.assign(M.FASES[f],v);let e=0,o={};for(const n of['iniciante','mediano','sabe']){o[n]=mede(n,f);const d=o[n]-Q[n][f-1];e+=d*d*(n==='sabe'?1.5:1);if(e>best[0])break}if(e<best[0]&&(f===3||j==='sinapse'&&f===2))for(const n of AT.filter(n=>j!=='sinapse'||(f===2?0:n==='b'||n==='m'))){o[n]=mede(n,f);e+=Math.max(0,o[n]-5)**2*2}if(e<best[0]){best=[e,v,o]}}Object.assign(M.FASES[f],best[1]);const np={};for(const n of['iniciante','mediano','sabe']){mede(n,f);np[n]=OKS}PAS=np;console.log(j,f,best[0].toFixed(0),JSON.stringify(best[1]),JSON.stringify(best[2]))}
