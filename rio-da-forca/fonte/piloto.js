import * as M from './motor.js'
// jogador simulado: escolhe combustível (e), mira nos obstáculos (m)
export function piloto(s,b,r,mem,dt){const pp=s.pt[s.pi],pr=s.posto.filter(o=>o.y>s.d+25&&o.y-s.d<430).sort((a,c)=>a.y-c.y);let al=null
 if(pr[0]){const np=s.pegou[0]+s.pegou[1]+s.pegou[2];if(mem.y!==pr[0].y||mem.np!==np){mem.np=np;mem.y=pr[0].y;if(s.F.par){const D=pr.filter(o=>o.y===mem.y);mem.o=b.e<0?D.sort((a,c)=>Math.abs(a.x-s.x)-Math.abs(c.x-s.x))[0]:(D.sort((a,c)=>M.falta(s,a.k,s.d)-M.falta(s,c.k,s.d)),D[r()<b.e?0:1]||D[0])}
  else{const D=s.posto.filter(o=>o.y>s.d+25&&o.y>=pr[0].y&&o.y-pr[0].y<70).sort((a,c)=>M.falta(s,a.k,s.d)-M.falta(s,c.k,s.d));mem.o=b.e<0?pr[0]:D[r()<b.e?0:D.length-1];if(mem.o!==pr[0])mem.y=mem.o.y}}
  al=mem.o}
 let x=al&&!al.fim?al.x:s.x;const T=s.tora.filter(o=>o.y>s.d+40&&o.y-s.d<330&&Math.abs(o.x-s.x)<o.w+16).sort((a,c)=>a.y-c.y)[0],mi=s.mina.find(m=>m.y>s.d+20&&m.y<s.d+230&&Math.abs(m.x-s.x)<44)
 if(T&&T.y<(al?al.y:1e9)&&r()<b.m)x=T.x;else if(mi&&r()<b.m)x=mi.x;s.fogo=b.fogo!==false;const v=290*dt;s.alvo+=M.lim(x-s.alvo,-v,v)}
