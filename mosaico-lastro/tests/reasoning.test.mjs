// node tests/reasoning.test.mjs · teste do desenho e do motor, sem avaliar alunos.
import assert from 'node:assert/strict';
import {initial,advance,exportSave,restoreSave} from '../life-engine.js';
import {FIELDS,PROFILES,SECTORS,SOURCES,teams} from '../life-content.js';
import {choicesFor,focusFor,alternativeFor,rerunStage,observe} from '../life-reasoning.js';

assert.ok(SOURCES.every(x => Array.isArray(x) && x.length === 3));
const summary = [];
for (const batch of [0, 1]) {
  const counts = {solo:0,...Object.fromEntries(Object.keys(SECTORS).map(k=>[k,0]))};
  let comparisons = 0, plans = 0;
  for (let i=0; i<10; i++) {
    for (const group of [false,true]) {
      const cfg = {mode:group?'teams':'solo',days:28,profile:Object.keys(PROFILES)[i%5],seed:31+batch*1000+i*29,step:[1,3,7][(i+batch)%3],teamCount:6};
      const panels = teams(6,35), ids=group?panels.map(p=>p.id):[];
      let game = initial(cfg);
      const plan = {...game.plan, sleep:[4.5,6,7,7.5,8][i%5], exercise:[0,20,30][i%3],
        temperature:20+i*2, noise:i%3, demand:[.65,1,1.35][i%3], caffeine:i%3, shade:i%2};
      const response = ['maintain','negotiate','recover'][i%3];
      const predictions = panels.flatMap(panel=>choicesFor(panel,plan,game.plan).map(key=>{
        const {clues}=focusFor(key);
        return {key,plan,response,clue:clues[(i+batch)%2].id,direction:i%3-1};
      }));
      assert.equal(new Set(predictions.map(s=>s.key)).size,FIELDS.length+1);
      game=advance(game,plan,response,cfg.step,ids);
      const data = JSON.stringify(game);
      for (const hypothesis of predictions) {
        const observation=observe(game,0,hypothesis);
        assert.equal(observation.same,true);
        assert.equal(observation.direction,Math.sign(game.state[observation.metric]-game.baseline[observation.metric]));
        assert.ok(observation.values.every((v,j)=>v.day===j+1&&Number.isFinite(v.value)));
        assert.ok(observation.explanation.length>25);
        const alternative=alternativeFor(game,0,hypothesis.key), trial=rerunStage(game,alternative);
        assert.deepEqual(trial.history.map(h=>h.event),game.history.map(h=>h.event));
        assert.equal(trial.day,game.day);
        const toggles = Object.keys(plan).filter(k => trial.plan[k]!==game.plan[k]).length + Number(trial.turns[0].response!==response);
        assert.equal(toggles,1);
        assert.equal(JSON.stringify(game),data);
        comparisons++;
      }
      const moved = observe(game,0,{...predictions[0],plan:{...plan,noise:9}});
      assert.equal(moved.same,false);
      while(!game.ended) game=advance(game,plan,response,cfg.step,ids);
      const last=game.turns.length-1, trial=rerunStage(game,alternativeFor(game,last,'sleep'));
      assert.equal(trial.day,game.day);
      assert.deepEqual(trial.history.slice(0,game.turns[last].start-1),game.history.slice(0,game.turns[last].start-1));
      const raw=exportSave(game);
      assert.doesNotMatch(raw,/think-|direction|hypothesis|clue|transfer/);
      assert.deepEqual(restoreSave(raw).state,game.state);
      plans++;
      if(group) for(const sector of Object.keys(SECTORS)) counts[sector]++; else counts.solo++;
    }
  }
  assert.ok(Object.values(counts).every(n=>n===10));
  summary.push({batch:batch+1,counts,plans,comparisons});
}
// A mesma estratégia pode produzir contraste ou empate, a depender da oportunidade de sono.
const example=(sleep, response)=>{
  let game=initial({days:28,profile:'turnos',step:1,seed:31});
  for(let day=1;day<=7;day++) game=advance(game,{...game.plan,sleep},day===5?response:'maintain');
  return game.state.sleepDebt;
};
assert.ok(example(6.5,'recover') < example(6.5,'negotiate'));
assert.equal(example(8,'recover'),example(8,'negotiate'));
console.log(JSON.stringify({reasoning:summary}));
