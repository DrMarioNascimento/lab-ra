import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const html=fs.readFileSync(new URL('../recuperacao-fisiologia/piloto/index.html',import.meta.url),'utf8');
const ini=html.indexOf('/* ==LOGICA-INICIO== */'),fim=html.indexOf('/* ==LOGICA-FIM== */');
const L=new Function(html.slice(ini,fim)+'\nreturn {QUESTOES,montar,codigoDeSemente,sementeDeCodigo,LETRAS};')();

test('código: ida e volta e detecção de erro',()=>{
 let falhas=0;
 for(let s=1;s<=2000;s++){const seed=(s*2654435761)>>>0,c=L.codigoDeSemente(seed);assert.equal(L.sementeDeCodigo(c),seed);
  const t=c.replace('-','').split('');t[2]=t[2]==='A'?'B':'A';if(L.sementeDeCodigo(t.join(''))!==null)falhas++;}
 assert.ok(falhas/2000<.03);
});
test('dez questões, quatro cenas, gabarito coerente com o limiar',()=>{
 assert.equal(L.QUESTOES.length,10);
 for(let s=1;s<=150;s++)for(let i=0;i<10;i++){
  const m=L.montar(s*7919,i),q=L.QUESTOES[i];
  assert.equal(m.ctxs.length,4);
  m.ctxs.forEach(c=>c.canais.forEach(ch=>{if(ch.tipo==='linha')for(const y of ch.y)assert.ok(Number.isFinite(y));}));
  const esperado=m.ctxs.map((c,j)=>(q.menor?q.metrica(c)<m.limiar:q.metrica(c)>m.limiar)?L.LETRAS[j]:null).filter(Boolean);
  assert.deepEqual(m.gabarito.ids,esperado);
  const margem=Math.max(q.margem[0],0);
  m.ctxs.forEach(c=>assert.ok(Math.abs(q.metrica(c)-m.limiar)>=margem-1e-9||q.metrica(c)>=1e5));
  assert.ok(Number.isFinite(m.gabarito.medida.valor));
 }
});
test('determinismo e variedade entre avaliações',()=>{
 const a=JSON.stringify(L.montar(1234,3).gabarito),b=JSON.stringify(L.montar(1234,3).gabarito);assert.equal(a,b);
 const set=new Set();for(let s=1;s<=200;s++)set.add(JSON.stringify(L.montar(s*31337,0).ctxs.map(c=>c.meta.final.toFixed(2))));
 assert.ok(set.size>190);
});
test('página não entrega valores na tela',()=>{
 assert.ok(!html.includes('<svg'));assert.ok(html.includes('<canvas')||html.includes('createElement'));
 assert.ok(!/id="readout"/.test(html));
 assert.ok(html.includes('Gerar nova avaliação'));
 assert.ok(!/gabarito/.test(html.slice(html.indexOf('<body>'),html.indexOf('<script'))));
});
test('tempo por questão, sem voltar e com reproduções limitadas',()=>{
 assert.ok(/const TEMPO=/.test(html)&&/MAXPLAYS=3/.test(html));
 assert.ok(html.includes("$('prev').hidden=true"));
 assert.ok(html.includes('avancar'));
});
