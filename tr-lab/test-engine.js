const E=require('./engine');const assert=require('node:assert/strict');let cases=0;function test(n,f){f();cases++;console.log('PASS '+n)}
test('mediana/quartis/MAD/DP',()=>{let s=E.stats([100,200,300,400,500]);assert.equal(s.median,300);assert.equal(s.q1,200);assert.equal(s.q3,400);assert.equal(s.iqr,200);assert.equal(s.mad,100);assert.equal(s.mean,300);assert.equal(E.stats([]).n,0)});
test('IC binomial exato: n=20, alpha=0.05',()=>{let a=Array.from({length:20},(_,i)=>i+1);let c=E.medianCI(a);assert.deepEqual([c.k,c.lo,c.hi],[6,6,15]);assert.equal(E.medianCI([1,2,3]),null)});
test('tipos de resultado, sem confundir no-go com omissão',()=>{let go={expected:0},ng={expected:null};assert.equal(E.classify(go,0,250),'hit');assert.equal(E.classify(go,1,250),'choice_error');assert.equal(E.classify(ng,null,null),'correct_rejection');assert.equal(E.classify(ng,0,250),'commission');assert.equal(E.classify(go,null,null),'omission');assert.equal(E.classify(go,0,40),'anticipation');assert.equal(E.classify(go,0,null,'waiting'),'anticipation');assert.equal(E.classify(go,0,1600),'late');assert.equal(E.classify(go,null,null,'technical'),'technical')});
for(let type of ['TRS','TRD','TRE'])for(let presentation of ['isolada','combinada','alternada'])for(let mods of [['v','a'],['v','a','t']])test(`${type} ${presentation} ${mods.join('+')}: exposição balanceada`,()=>{let c={type,presentation,mods,focus:'a',choices:2,visual:'shape'};for(let b of E.makeBlocks(c)){for(let i=0;i<100;i++){let cy=E.cycle(b);for(let k of b.conditions)assert.equal(cy.filter(t=>t.stratum===k&&t.expected!==null).length,1);if(type==='TRD')assert(cy.some(t=>t.expected===null));if(type==='TRE')assert.equal(new Set(cy.map(t=>t.expected)).size,b.responses)}}});
test('CPT: exatamente 20% alvos por ciclo',()=>{let b=E.makeBlocks({type:'CPT'})[0];for(let i=0;i<100;i++){let a=E.cycle(b);assert.equal(a.length,5);assert.equal(a.filter(t=>t.expected!==null).length,1)}});
test('adaptativo: consistente vs variável vs insuficiente',()=>{let f=a=>a.map((rt,i)=>({rt,outcome:'hit',stratum:'a',trial:i+1}));assert.equal(E.checkpoint(f(Array(20).fill(250)),['a'],30).ready,true);assert.equal(E.checkpoint(f(Array.from({length:20},(_,i)=>i%2?100:700)),['a'],30).ready,false);assert.equal(E.checkpoint(f(Array(19).fill(250)),['a'],30).ready,false);assert.equal(E.checkpoint(f(Array(20).fill(250)),['a','b'],30).ready,false)});
test('erros e omissões não viram TR zero',()=>{let r=E.describe([{expected:0,outcome:'hit',rt:250},{expected:null,outcome:'correct_rejection',rt:null},{expected:0,outcome:'omission',rt:null},{expected:null,outcome:'commission',rt:180},{expected:0,outcome:'anticipation',rt:30}]);assert.equal(r.n,1);assert.equal(r.median,250);assert.equal(r.accuracy,.5);assert.equal(r.hitRate,.5);assert.equal(r.faRate,.5)});
test('randomização: só ciclos completos, comparação de mediana',()=>{let r=Array.from({length:10},(_,i)=>[{cycle:i,stratum:'A',outcome:'hit',rt:200},{cycle:i,stratum:'B',outcome:'hit',rt:300}]).flat();assert.equal(E.comparePermutation(r,['A','B']).difference,-100);assert.equal(E.comparePermutation(r.slice(1),['A','B']),null);r[1].outcome='omission';assert.equal(E.comparePermutation(r,['A','B']),null)});
test('Spearman com empates e tendência',()=>{assert.equal(E.spearman([1,2,3,4]),1);assert.equal(E.spearman([4,3,2,1]),-1);assert.equal(E.spearman([1,1,1]),null)});

test('Progresso adaptativo não confunde amostra mínima com conclusão',()=>{
  const cfg={stage:'eval',type:'TRS',protocol:'adaptive',completedCycles:20,attempts:20,elapsedMs:70000,limitMs:480000};
  assert.equal(E.trialProgress(cfg),.25);
  assert.ok(E.trialProgress({...cfg,completedCycles:80,attempts:80,elapsedMs:480000})<1);
  assert.ok(E.trialProgress({...cfg,stage:'train',attempts:6})<1);
  assert.ok(E.trialProgress({...cfg,protocol:'fixed',fixed:20})<1);
  assert.ok(E.trialProgress({...cfg,type:'CPT',attempts:60,cptTrials:60})<1);
  assert.equal(E.trialProgress({...cfg,attempts:0,completedCycles:0,elapsedMs:0}),0);
});
test('20 válidas não garantem precisão; séries variáveis seguem avaliadas',()=>{
  const r=Array.from({length:20},(_,i)=>({outcome:'hit',stratum:'A',rt:i%2===0?170:600}));
  assert.equal(E.checkpoint(r,['A'],30).ready,false);
  assert.equal(E.trialProgress({stage:'eval',type:'TRS',protocol:'adaptive',completedCycles:20,attempts:20,elapsedMs:0,limitMs:480000}),.25);
});

console.log(`${cases} testes aprovados.`);
