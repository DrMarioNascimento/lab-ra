// Ficha F, bateria no motor: node escala.mjs N [semente] [lento|apressado|cauteloso]
// Lê as regras de dentro do ../index.html (o jogo é um arquivo só) e põe pessoas simuladas para jogar.
import fs from 'fs'
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'),a=html.indexOf("const SEQ=['clasto'"),b=html.indexOf('window.Motor=')
let cod=html.slice(a,b);if(process.env.TROCA)for(const[x,y]of JSON.parse(process.env.TROCA)){if(!cod.includes(x))throw new Error('não achei '+x);cod=cod.replace(x,y)} // TROCA: testa uma mudança de regra sem mexer no jogo
const M=new Function(cod+';return{novo,passo,guarda,reforco,cabe,SEQ,DUR}')()
const rng=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},G=r=>Math.sqrt(-2*Math.log(r()+1e-9))*Math.cos(6.283*r())
// t: segundos para decidir cada peça; ac: chance de tocar no trecho certo quando sabe; sabe: quantas das 5 situações lê na fase 3; q: acerto na pergunta
// ap: chance de aprender uma situação quando erra nela e lê o aviso (suposição)
export const P={sabe:{t:1.15,ac:.97,sabe:5,q:.9,ap:.7},mediano:{t:1.6,ac:.86,sabe:4,q:.68,ap:.6},iniciante:{t:2.1,ac:.68,sabe:3,q:.5,ap:.5},
 // joga no ritmo do mediano e ignora uma regra (guia 1.2)
 'não sabe a ordem':{t:1.6,ac:.86,sabe:0,q:.33},'sabe só o começo':{t:1.6,ac:.86,sabe:2,q:.33},'sempre o da esquerda':{t:1.6,pos:1,q:.33},'repete o último trecho':{t:1.6,rep:1,q:.33},'não usa Guardar':{t:1.6,ac:.86,sabe:4,q:.68,ap:.6,semg:1},'não responde a pergunta':{t:1.6,ac:.86,sabe:4,q:0,ap:.6}}
const H=['sabe','mediano','iniciante']
export function joga(f,b,i,V){const r=rng(i*7+1),g=rng(i*31+7),s=M.novo(f);let t=b.t*(f===2?1.15:f===3?1.35:1)*(H.includes(b.nome)?Math.exp(.15*G(g)):1),ac=(b.ac||0)-(f===2?.04:0);if(H.includes(b.nome))ac=Math.min(.99,ac+.04*G(g));if(V==='lento')t*=1.15;if(V==='apressado'){t*=.85;ac-=.04}if(V==='cauteloso'){t*=1.08;ac=Math.min(.99,ac+.05)}
 // na fase 3 a pessoa lê só algumas situações do osso (as primeiras da ordem são as mais fáceis)
 const K=new Set([0,1,2,3,4].filter(n=>n<b.sabe)),le=n=>f<3||K.has(n);let dec=null,ult=0,min=100,bolhas=0
 while(!s.fim){if(s.peca&&!s.peca.cai){if(dec===null)dec=s.t+t*(.75+.5*r());if(s.t>=dec){dec=null;const k=s.peca.k,C=s.cols,ab=C.map((c,j)=>j).filter(j=>C[j].n<5);let alvo
    if(b.pos)alvo=ab[0]??0;else if(b.rep)alvo=ult
    else{const certos=ab.filter(j=>M.SEQ[C[j].n]===k&&le(C[j].n));
     if(!certos.length&&!b.semg&&!s.trocou&&C.some(c=>c.n<5&&le(c.n))&&M.guarda(s)){dec=s.t+t*.5;continue}
     alvo=certos.length&&r()<ac?certos[Math.floor(r()*certos.length)]:(ab.length?ab[Math.floor(r()*ab.length)]:0)}
    s.peca.c=alvo;s.peca.cai=true;ult=alvo}}
  if(s.bolha&&s.bolha.x>.2&&s.bolha.x<.9&&b.q>0){s.bolha=null;bolhas++;if(r()<b.q)M.reforco(s)}
  M.passo(s,.05,r);if(b.ap)for(const e of s.ev)if(e[0]==='errado'&&r()<b.ap)K.add(M.SEQ.indexOf(e[2]));s.ev.length=0;min=Math.min(min,s.vida)}
 return{ok:s.fim==='chegou',v:s.vida,min,p:Math.round(s.dist),er:s.erros}}
if(process.argv[1].endsWith('escala.mjs')){const N=+(process.argv[2]||400),S=+(process.argv[3]||0),V=process.argv[4],R={};console.log('== osso em ação  (conclui% (entre quem passou a anterior) | sobra | aperto% | metros)')
 for(const n in P){if(V&&!H.includes(n))continue;let pas=null;R[n]=[];for(const f of[1,2,3]){let c=0,x=0,ap=0,p=0,cn=0,cc=0;const np=[];for(let i=0;i<N;i++){const q=joga(f,{...P[n],nome:n},i+S,V);np[i]=q.ok;c+=q.ok;x+=q.v/100;ap+=!q.ok||q.min<30;p+=q.p;if(!pas||pas[i]){cn++;cc+=q.ok}}pas=np;R[n].push([c/N*100,x/N,ap/N*100,p/N,cn?cc/cn*100:0])}
  console.log(n.padEnd(24),R[n].map(v=>`${v[0].toFixed(0).padStart(3)}(${v[4].toFixed(0).padStart(3)}) ${v[1].toFixed(2)} ${v[2].toFixed(0).padStart(3)} ${v[3].toFixed(0)}`).join(' | '))}
 const X=[];if(R.iniciante[0][0]<70)X.push('1: iniciante fase 1 '+R.iniciante[0][0].toFixed(0));for(const n of H)for(let f=1;f<3;f++){const a=R[n][f-1],b=R[n][f];if(b[0]>a[0]+1)X.push(`2: ${n} fase ${f+1} mais facil`);if(b[4]<50)X.push(`3: ${n} cai demais na fase ${f+1}`)}if(R.mediano[2][2]<10)X.push('4: sem aperto');if(R.sabe[2][0]<80)X.push('5: experiente '+R.sabe[2][0].toFixed(0));for(const n in R)if(!H.includes(n)&&!/Guardar|pergunta|começo/.test(n)&&R[n][2][0]>10)X.push('5: atalho '+n+' fase 3 '+R[n][2][0].toFixed(0))
 console.log(X.length?'FALHA '+X.join(' ; '):'ok: todos os alvos')}
