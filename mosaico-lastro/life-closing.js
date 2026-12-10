// Fechamento da campanha (guia de finalização v1.1): resultado imediato, evidências da sessão e reflexão.
// Funções puras sobre a campanha salva; a tela (life-app.js) só formata. Testado em tests/closing.test.mjs.
import { METRICS, FIELDS, SECTORS, SECTOR_LINKS, RESPONSES, MECHANISMS, GOAL, EVENTS, teams } from './life-content.js';
import { initial, summary } from './life-engine.js';

// Processos lentos (adaptação e acúmulo) vêm antes dos saldos que se acomodam em poucos dias: são o foco longitudinal.
const SLOW = new Set(['fitness', 'strength', 'heatAdapt', 'wear', 'regulation', 'sleepDebt', 'circadian']);
const metric = (k) => METRICS.find((m) => m[0] === k);
const rangeOf = (k) => { const m = metric(k); return m[4] - m[3]; };

/** Motivo real do encerramento, a partir do estado registrado (não do pior número). */
export function closingReason(run) {
  const n = run.turns.length;
  if (run.ended) return { kind: 'concluida', day: run.day, days: run.config.days, turns: n };
  if (run.day === 0) return { kind: 'nao-iniciada', day: 0, days: run.config.days, turns: 0 };
  return { kind: 'parcial', day: run.day, days: run.config.days, turns: n };
}

/** Resultado diante da meta, com a base de cada número. Mesma regra de summary() em life-engine.js. */
export function closingResult(run) {
  const m = summary(run), limitedMax = Math.max(1, run.day * GOAL.limitedShare);
  return { outcome: m.outcome, achievement: m.achievement, output: run.totals.output, target: run.totals.target, limited: m.limited, days: run.day,
    metAchievement: m.achievement >= GOAL.achievement, metLimited: m.limited < limitedMax, limitedMax };
}

/** Mudanças aplicadas a um campo ao longo das etapas executadas (proposta não aplicada não entra). */
export function fieldChanges(run, key) {
  const start = initial(run.config).plan[key]; const out = []; let prev = start;
  for (const t of run.turns) { if (t.plan[key] !== prev) out.push({ day: t.start, from: prev, to: t.plan[key] }); prev = t.plan[key]; }
  return { start, final: prev, changes: out };
}

/** De 1 a 3 evidências: os indicadores com mecanismo descrito que mais mudaram (fração da faixa), com duas leituras comparáveis. */
export function closingEvidence(run, max = 3) {
  if (!run.day) return [];
  const cands = Object.keys(MECHANISMS).map((k) => {
    const a = run.baseline[k], b = run.state[k];
    return { key: k, label: metric(k)[1], from: a, to: b, delta: b - a, share: Math.abs(b - a) / rangeOf(k) };
  }).filter((x) => x.share >= 0.02).sort((x, y) => (SLOW.has(y.key) - SLOW.has(x.key)) || y.share - x.share).slice(0, max);
  return cands.map((c) => {
    // Indicador de síntese (ex.: desgaste) sem setor próprio: todas as decisões aplicadas entram como ações candidatas.
    let sectors = Object.keys(SECTOR_LINKS).filter((s) => s !== 'fisiologia' && SECTOR_LINKS[s].includes(c.key));
    if (!sectors.length) sectors = Object.keys(SECTOR_LINKS).filter((s) => s !== 'fisiologia');
    const actions = FIELDS.filter((f) => sectors.includes(f.sector)).map((f) => ({ key: f.key, label: f.label, field: f, ...fieldChanges(run, f.key) })).filter((x) => x.changes.length);
    return { ...c, fromDay: 0, toDay: run.day, sectors, actions, mechanism: MECHANISMS[c.key], hotDays: ['heatAdapt', 'water'].includes(c.key) ? hotDays(run) : null };
  });
}

/** Dias com temperatura acima de 24 °C (escolha do Ambiente + acontecimento do dia): exposição que não é decisão. */
export function hotDays(run) {
  let n = 0;
  for (const h of run.history) { const t = run.turns.find((x) => x.start <= h.day && h.day <= x.end); if (t && t.plan.temperature + (EVENTS[h.event].temperature || 0) > 24) n++; }
  return { n, of: run.history.length };
}

/** Episódios de coordenação registrados (modo por setores): pedido → resposta → efeito. Não há contagem de cliques. */
export function coordination(run) {
  return run.turns.map((t, i) => ({ i, start: t.start, end: t.end, response: t.response, strategyBy: t.meta?.strategyBy || null,
    revisions: t.meta?.revisions || [], projected: t.meta?.projection?.values?.readiness ?? null, observed: run.history[t.end - 1]?.state.readiness ?? null,
    confirmedAll: run.config.mode !== 'teams' || teams(run.config.teamCount, run.config.students, run.config.rotation || 0).every((g) => t.approvals.includes(g.id)) }));
}

/** O que cada painel aplicou ao longo da campanha (sem ranking) e como os indicadores ligados a ele terminaram. */
export function contributions(run) {
  const ps = run.config.mode === 'teams' ? teams(run.config.teamCount, run.config.students, run.config.rotation || 0)
    : Object.keys(SECTORS).map((s, i) => ({ id: i, sectors: [s], name: SECTORS[s].name }));
  return ps.map((p) => ({ id: p.id, name: p.name, sectors: p.sectors,
    applied: FIELDS.filter((f) => p.sectors.includes(f.sector)).map((f) => ({ key: f.key, label: f.label, field: f, ...fieldChanges(run, f.key) })).filter((x) => x.changes.length),
    linked: [...new Set(p.sectors.flatMap((s) => SECTOR_LINKS[s] || []))].map((k) => ({ key: k, label: metric(k)[1], from: run.baseline[k], to: run.state[k] })) }));
}

export function strategyName(id) { return RESPONSES.find((r) => r.id === id)?.name || id; }
