// node valida.js <pasta>
const dir=process.argv[2];global.window={};
require('/home/claude/lab-ra/deducao-fisiologica/motor/patentes.js');
require('/home/claude/lab-ra/deducao-fisiologica/'+dir+'/casos.js');
const C=window.CASOS,E=[];const ids=new Set();let dec=0,lon=0,cur=0,chance=0;
const mede=(ops,ci)=>{dec++;const L=ops.map(o=>o.length);const mx=Math.max(...L),mn=Math.min(...L);if(L[ci]===mx&&L.filter(x=>x===mx).length===1)lon++;if(L[ci]===mn&&L.filter(x=>x===mn).length===1)cur++;chance+=1/ops.length};
for(const c of C){const e=m=>E.push(c.id+': '+m);if(ids.has(c.id))e('id repetido');ids.add(c.id);
 for(const k of['tit','onde','boato','aposta','inv','laudo','virada'])if(!c[k])e('falta '+k);
 const v=c.inv,vi=c.virada;if(!vi.ops[vi.certa])e('virada.certa');vi.ops.forEach((_,i)=>{if(i!==vi.certa&&!(vi.pqs&&vi.pqs[i]))e('virada sem pqs '+i)});mede(vi.ops,vi.certa);
 if(c.aposta.ops&&!c.aposta.ops[c.aposta.certa])e('aposta.certa');
 if(c.selo){if(c.selo.certa!==0||c.selo.ops.length<3)e('selo');mede(c.selo.ops,c.selo.certa)}
 if(v.tipo==='pares'){if(!v.pistas[v.certa])e('certa');v.pistas.forEach((_,i)=>{if(i!==v.certa&&!v.alibis[i])e('sem alibi '+i)});mede(v.pistas,v.certa);if(c.selo)e('pares com selo')}
 else if(v.tipo==='ese'){const t=v.teste;if(!t||!t.ops[t.certa])e('teste');t.ops.forEach((_,i)=>{if(i!==t.certa&&!t.pqs[i])e('teste sem pqs')});mede(t.ops,t.certa);if(!v.mudanca||!v.resultado||!v.leituras)e('ese incompleto');if(!c.selo)e('ese sem selo');if(!c.cenaAntes||!c.cena)e('ese sem cenas')}
 else if(v.tipo==='cadeia'){if(v.elos.length<4)e('poucos elos');if(v.falsos.length!==v.pqf.length)e('pqf');if(v.andares&&v.andares.length!==v.elos.length)e('andares');if(!c.selo)e('cadeia sem selo');if(c.nv===5&&(!c.sentido||!c.dado||!v.andares))e('nv5 incompleto')}
 else if(v.tipo==='suspeitos'){if(c.aposta.ops)e('aposta com ops');const ks=Object.keys(v.alibi).map(Number);if(ks.length!==v.suspeitos.length-1||ks.includes(v.culpado))e('alibi keys');const vals=Object.values(v.alibi);if(new Set(vals).size!==vals.length||vals.includes(v.ruido))e('alibi vals');ks.forEach(k=>{if(!v.porque[k])e('porque '+k)});if(v.pistas.length!==v.suspeitos.length)e('n pistas')}
 else e('tipo '+v.tipo);
 if(!v.lab)e('sem lab');
 const txt=JSON.stringify(c);if(/cai na prova|para a prova|da prova do|nota da|vale nota/i.test(txt))e('palavra proibida');
}
const por=[1,2,3,4,5].map(n=>C.filter(c=>c.nv===n).length);
console.log(dir,'casos',C.length,'por patente',por.join('/'),'erros',E.length);E.forEach(x=>console.log('  '+x));
console.log(' atalho: certa é a mais longa',(lon/dec*100).toFixed(0)+'%','mais curta',(cur/dec*100).toFixed(0)+'%','acaso',(chance/dec*100).toFixed(0)+'%','em',dec,'decisões');
