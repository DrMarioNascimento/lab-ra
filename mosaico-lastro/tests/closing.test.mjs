// Fechamento (guia de finalização v1.1, rodada 1): cálculos e estados conferidos com casos de resultado oposto.
import assert from 'node:assert/strict';
import { initial, advance, summary, exportSave, restoreSave } from '../life-engine.js';
import { teams, GOAL, MECHANISMS, EVENTS } from '../life-content.js';
import { closingReason, closingResult, closingEvidence, coordination, contributions, fieldChanges, hotDays } from '../life-closing.js';
const play = (cfg, ch = {}, resp = 'maintain', stop = Infinity) => { let r = initial(cfg); const p = { ...r.plan, ...ch }; const ap = cfg.mode === 'teams' ? teams(cfg.teamCount || 5, cfg.students || 35).map((t) => t.id) : []; while (!r.ended && r.day < stop) r = advance(r, p, resp, r.config.step, ap); return r; };
let checks = 0; const ok = (c, m) => { assert.ok(c, m); checks++; };

// 1. Resultados opostos: rotina sustentada × rotina que precisa de reorganização
const good = play({ days: 28 }), bad = play({ days: 28 }, { sleep: 4.5, bedtime: 26, caffeine: 2, noise: 2, shade: 0 });
for (const r of [good, bad]) {
  const res = closingResult(r), m = summary(r);
  ok(res.outcome === m.outcome && res.achievement === m.achievement && res.limited === m.limited, 'resultado igual ao do motor');
  ok(Math.abs(res.output / res.target * 100 - res.achievement) < 0.01, 'porcentagem bate com a base (realizado/demanda)');
  ok(res.days === r.day && res.days === r.history.length, 'denominador de dias = dias registrados');
}
ok(good.ended && closingResult(good).metAchievement && closingResult(good).metLimited && closingResult(good).outcome === 'Rotina sustentada', 'caso favorável cumpre a meta');
ok(!closingResult(bad).metAchievement && !closingResult(bad).metLimited && closingResult(bad).outcome === 'Rotina precisa de reorganização', 'caso desfavorável não cumpre a meta');
ok(GOAL.achievement === 85 && GOAL.limitedShare === .1, 'meta escrita = regra de summary()');

// 2. Motivo do encerramento vem do estado registrado
ok(closingReason(good).kind === 'concluida' && closingReason(good).day === 28, 'concluída no horizonte');
const part = play({ days: 28 }, {}, 'maintain', 14); ok(closingReason(part).kind === 'parcial' && closingReason(part).day === 14 && closingReason(part).turns === 2, 'interrupção = balanço parcial');
ok(closingReason(initial({ days: 28 })).kind === 'nao-iniciada' && closingEvidence(initial({ days: 28 })).length === 0, 'sem etapa: sem evidência inventada');

// 3. Evidências: duas leituras do próprio registro, sinal oposto conforme a decisão
const train = play({ days: 28 }, { exercise: 60, exerciseDays: 5, intensity: 1.6 }), rest = play({ days: 28 }, { exercise: 0 });
const evT = closingEvidence(train), fT = evT.find((e) => e.key === 'fitness');
ok(fT && fT.delta > 0 && fT.from === train.baseline.fitness && fT.to === train.state.fitness, 'treino: capacidade aeróbia sobe, valores do registro');
ok(fT.actions.some((a) => a.key === 'exercise' && a.changes[0].day === 1 && a.changes[0].to === 60), 'ação executada identifica decisão e dia');
ok(!closingEvidence(rest).some((e) => e.key === 'fitness' && e.delta > 0), 'sem exercício: não aparece ganho aeróbio');
const evB = closingEvidence(bad);
ok(evB.length >= 1 && evB.length <= 3 && evB[0].key === 'sleepDebt' && evB[0].delta > 0, 'sono curto: recuperação pendente sobe');
ok(evB.every((e) => MECHANISMS[e.key] && e.mechanism.estrutura && e.mechanism.mecanismo && e.mechanism.pratica), 'trajeto estrutura → mecanismo → prática');
ok(closingEvidence(good).every((e) => e.share >= .02), 'evidência só com mudança de pelo menos 2% da faixa');
const w = closingEvidence(bad).find((e) => e.key === 'wear'); ok(!w || w.actions.length > 0, 'desgaste (síntese) lista as decisões aplicadas');

// 4. Proposta não aplicada não conta; cada etapa conta uma vez, também depois de reabrir
let r = initial({ days: 28 }); r = advance(r, { ...r.plan, sleep: 6 }, 'maintain', 7); r = advance(r, { ...r.plan, sleep: 6 }, 'maintain', 7);
const fc = fieldChanges(r, 'sleep'); ok(fc.changes.length === 1 && fc.changes[0].day === 1 && fc.final === 6, 'mudança aplicada uma única vez');
const back = restoreSave(exportSave(r)); ok(JSON.stringify(closingEvidence(back)) === JSON.stringify(closingEvidence(r)) && JSON.stringify(closingResult(back)) === JSON.stringify(closingResult(r)), 'reabrir não muda o fechamento');

// 5. Calor: exposição registrada separada da decisão
const hot = play({ days: 28 }, { temperature: 34, shade: 0, exercise: 60, exerciseDays: 5 }), hd = hotDays(hot);
ok(hd.n === 28 && hd.of === 28, 'dias de calor contados no registro');
ok(hotDays(good).n === good.history.filter((h) => 24 + (EVENTS[h.event].temperature || 0) > 24).length, 'dias de calor do cenário padrão vêm dos acontecimentos');

// 6. Modo por setores: coordenação com e sem pedido de revisão (sem contagem de cliques)
const cfg = { days: 28, mode: 'teams', teamCount: 5, students: 35 }, ids = teams(5, 35).map((t) => t.id);
let t1 = initial(cfg); t1 = advance(t1, t1.plan, 'recover', 7, ids, { strategyBy: 'integracao', revisions: [{ panel: 1, name: 'Movimento e esforço + Ambiente', reason: 'Carga física ou desgaste alto', day: 0 }], projection: { values: { readiness: 1 } } });
t1 = advance(t1, t1.plan, 'maintain', 7, ids, { strategyBy: 'integracao', revisions: [], projection: null });
const co = coordination(t1); ok(co.length === 2 && !t1.ended && co.every((x) => x.confirmedAll), 'todas as etapas com confirmação de todos');
ok(co[0].revisions.length === 1 && co[0].projected === 1 && co[0].observed === t1.history[6].state.readiness && co[1].revisions.length === 0 && co[1].projected === null, 'episódio: pedido, projeção e observado; ausência ≠ zero');
const ct = contributions(t1); ok(ct.length === 5 && ct.every((p) => Array.isArray(p.applied) && p.linked.length >= 3), 'contribuições por setor, sem ranking');
console.log(JSON.stringify({ closingChecks: checks }));
