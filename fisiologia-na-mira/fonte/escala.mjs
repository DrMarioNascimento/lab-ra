// ficha F: bateria no motor. uso: node escala.mjs [jogo] [N] [semente] [variante]
import {rng,responde,segue,lim} from './comum.js'
import {JG,pessoa} from './agentes.js'
import * as BS from './sinapse.bots.mjs'
const [,,qual='todos',N0='300',S0='0',VAR='']=process.argv,N=+N0,S=+S0
const PS={sabe:{er:.06,cad:.17,dist:1,seg:.93,mira:.98,q:.9},mediano:{er:.11,cad:.2,dist:.8,seg:.8,mira:.94,q:.65},iniciante:{er:.2,cad:.27,dist:.6,seg:.6,mira:.88,q:.45},'nao sabe: distancia':{er:.07,cad:.17,dist:0,seg:.93,mira:.98},'nao sabe: inibir':{er:.07,cad:.17,dist:1,seg:0,mira:.98},'um tiro so':{er:.07,cad:9,dist:1,seg:.9,mira:.98},metralha:{met:1,cad:.17,mira:.95}}
const varia=b=>{if(!VAR)return b;b={...b};const f=VAR==='lento'?1.15:VAR==='apressado'?.85:1,c=VAR==='apressado'?.95:VAR==='cauteloso'?1.05:1;for(const k of['rea','cad'])if(b[k]&&b[k]<100)b[k]*=f;for(const k of['e','er'])if(b[k])b[k]*=VAR==='apressado'?1.12:VAR==='cauteloso'?.9:1;for(const k of['c','mi','mira','dist','seg'])if(typeof b[k]==='number')b[k]=Math.min(1,b[k]*c);return b}
const quem=(b,n,i)=>varia(['sabe','mediano','iniciante'].includes(n)?pessoa(b,i):b)
async function um(j,f,n,i,M){let s,min=1,vida;
 if(j==='sinapse'){s=BS.joga(f,quem(PS[n],n,i),i);const r=s.vidas;return{ok:r>0,sobra:Math.max(0,r)/5,min:(s.minv??r)/5,p:s.pontos,t:s.t}}
 const b=quem(JG[j].P[n],n,i),r=rng(i*7+1),m={};s=M.novo(f,rng(i+99));vida=()=>s.vida??s.tec??Math.min(s.sangue,s.fluxo,s.limpo??1);let g=0
 while(s.est!=='fim'&&g++<2e5){if(s.est==='q')responde(s,r()<b.q?s.q.o.indexOf(0):s.q.o.findIndex(x=>x));if(s.est==='le')segue(s);if(s.est==='corre')JG[j].ag(M,s,b,r,m);M.passo(s,.0125);s.ev.length=0;min=Math.min(min,vida())}
 return{ok:vida()>0,sobra:vida(),min,p:s.pontos,t:s.t}}
for(const j of qual==='todos'?['sinapse','pulso','hematose','ruptura','imune']:qual.split(',')){const M=await import(`./${j}.m.js`),P=j==='sinapse'?PS:JG[j].P,R={};console.log('\n== '+j+'  (conclui% (entre quem passou a anterior) | sobra | aperto%)')
 for(const n in P){R[n]=[];let pas=null;for(const f of Array.from({length:M.FASES?M.FASES.length-1:3},(_,i)=>i+1)){let c=0,x=0,a=0,p=0,cc=0,cn=0;const np=[];for(let i=0;i<N;i++){const q=await um(j,f,n,i+S,M);c+=q.ok;np[i]=q.ok;if(!pas||pas[i]){cn++;cc+=q.ok};x+=q.sobra;a+=q.ok&&q.min<.3||!q.ok;p+=q.p}R[n].push([c/N*100,x/N,a/N*100,p/N,cn?cc/cn*100:0]);pas=np}
  console.log(n.padEnd(20),R[n].map(v=>`${v[0].toFixed(0).padStart(3)}(${v[4].toFixed(0).padStart(3)}) ${v[1].toFixed(2)} ${v[2].toFixed(0).padStart(3)} ${v[3].toFixed(0).padStart(4)}`).join('  |  '))}
 const X=[],P3=['sabe','mediano','iniciante'];if(R.iniciante[0][0]<70)X.push('1: iniciante fase 1 '+R.iniciante[0][0].toFixed(0));for(const n of P3)for(let f=1;f<R[n].length;f++){const a=R[n][f-1],b=R[n][f];if(b[0]>a[0]+1||Math.abs(b[0]-a[0])<=1&&b[1]>a[1]+.03)X.push(`2: ${n} fase ${f+1} mais facil`);if(b[4]<50)X.push(`3: ${n} cai demais na fase ${f+1}`)}const U=R.sabe.length-1;if(R.mediano[U][2]<10)X.push('4: sem aperto');if(R.sabe[U][0]<80)X.push('5: experiente '+R.sabe[U][0].toFixed(0));for(const n in R)if(!P3.includes(n))for(let f=P[n].na?P[n].na-1:Math.max(Math.min(2,U),(P[n].de||1)-1);f<=(P[n].na?P[n].na-1:U);f++)if(R[n][f][0]>10)X.push('5: atalho '+n+' fase '+(f+1)+' '+R[n][f][0].toFixed(0))
 if(j==='sinapse'){const t=R['nao sabe: distancia'];if(t[1][0]<=10){const k=X.findIndex(x=>x.includes('distancia'));if(k>=0)X.splice(k,1);console.log('  (nao sabe distancia: barrado na fase 2, que trava a 3)')}}
 console.log(X.length?'FALHA '+X.join(' ; '):'ok: todos os alvos')}
