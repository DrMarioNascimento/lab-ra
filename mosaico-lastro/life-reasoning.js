// As previsões pertencem à leitura da partida. Não modificam o motor nem a pontuação.
import { FIELDS, METRICS } from "./life-content.js";
import { replay, validatePlan } from "./life-engine.js";

// Cada decisão oferece um sinal observável e duas pistas de processo já calculadas pelo motor.
// A direção da mudança depende de toda a situação, incluindo o estado anterior e os eventos.
const signals = {
  work: "mental", demand: "mental", commute: "physical", autonomy: "arousal",
  exercise: "physical", exerciseDays: "physical", intensity: "physical",
  exerciseType: "fitness", activeTravel: "physical",
  sleep: "sleepDebt", bedtime: "sleepQuality", nutrition: "fuel", hydration: "water",
  breaks: "mental", toilet: "mental",
  meditation: "arousal", leisure: "arousal", contact: "arousal", caffeine: "sleepQuality",
  temperature: "heat", noise: "sleepQuality", shade: "heat", glasses: "glare",
  strategy: "attention",
};

const clues = {
  load: ["Carga física", h => h.mechanisms.physicalLoad],
  recovery: ["Recuperação", h => h.mechanisms.recovery],
  pressure: ["Pressão da tarefa", h => h.mechanisms.pressure],
  work: ["Tempo de trabalho ou estudo", h => h.effective.work, "h"],
  exercise: ["Exercício realizado", h => h.effective.exercise, "min"],
  sleep: ["Sono efetivo estimado", h => h.mechanisms.effectiveSleep, "h"],
  sleepDebt: ["Recuperação de sono pendente", h => h.state.sleepDebt],
  mental: ["Fadiga cognitiva", h => h.state.mental],
  heat: ["Exigência térmica residual", h => h.state.heat],
  heatAdapt: ["Adaptação ao calor", h => h.state.heatAdapt],
  arousal: ["Ativação", h => h.state.arousal],
  fatigue: ["Fadiga física", h => h.state.physical],
  comfort: ["Desconforto de necessidades básicas", h => h.state.comfort],
  circadian: ["Desalinhamento de horário", h => h.state.circadian],
  quality: ["Continuidade do sono", h => h.state.sleepQuality],
  caffeine: ["Estímulo residual", h => h.state.caffeine],
  support: ["Apoio disponível", h => h.state.support],
  temperature: ["Temperatura planejada", h => h.effective.temperature, "°C"],
  light: ["Proteção visual", h => h.effective.glasses, "binary"],
};

const pathways = {
  mental: [["work", "sleep"], "A demanda da tarefa e a recuperação entre jornadas influenciam a fadiga cognitiva."],
  physical: [["load", "recovery"], "A fadiga depende tanto da carga física quanto da recuperação entre os esforços."],
  fitness: [["exercise", "recovery"], "A adaptação aeróbia depende do tipo de estímulo, da repetição e da recuperação."],
  arousal: [["pressure", "support"], "No modelo, a pressão da tarefa e os recursos de regulação influenciam a ativação."],
  sleepDebt: [["sleep", "quality"], "O saldo acumula a diferença entre a referência do modelo e o sono efetivo, que depende da duração e da continuidade."],
  sleepQuality: [["circadian", "caffeine"], "Horário, interrupções, ruído e cafeína tardia influenciam a continuidade do sono no modelo."],
  fuel: [["exercise", "work"], "O modelo compara a reposição com a demanda de exercício e trabalho."],
  water: [["heat", "exercise"], "No modelo, esforço e calor modificam o efeito de repor menos água do que se perde. O saldo também depende do dia anterior."],
  heat: [["load", "heatAdapt"], "No modelo, o esforço modifica o efeito do calor e a adaptação anterior modera a resposta."],
  glare: [["light", "temperature"], "O modelo combina luminosidade, proteção visual e exposição ao calor para estimar o desconforto."],
  attention: [["sleepDebt", "mental"], "No modelo, a fadiga cognitiva e a necessidade acumulada de recuperação do sono afetam a atenção."],
};

const custom = {
  toilet: ["comfort", "work"], breaks: ["comfort", "recovery"], noise: ["arousal", "circadian"],
  exerciseDays: ["exercise", "recovery"], commute: ["load", "fatigue"], sleep: ["sleep", "quality"],
  meditation: ["pressure", "sleep"], bedtime: ["circadian", "arousal"],
};

export function focusFor(key) {
  const metric = signals[key];
  const [defaults, explanation] = pathways[metric];
  const [, label, , min, max] = METRICS.find(([id]) => id === metric);
  const unit = metric === "sleepDebt" ? "índice de 0 a 32, sem equivalência direta em horas"
    : metric === "water" ? "desvio de −4 a 4, com equilíbrio em zero" : `índice de ${min} a ${max}`;
  return {
    metric, label, explanation, unit,
    clues: (custom[key] || defaults).map(id => ({ id, name: clues[id][0] })),
  };
}

export function choicesFor(panel, plan, previous, solo = false) {
  const keys = FIELDS.filter(f => panel.sectors.includes(f.sector)).map(f => f.key);
  if (panel.sectors.includes("fisiologia") || solo) keys.push("strategy");
  return keys.sort((a, b) => Number(plan[b] !== previous[b]) - Number(plan[a] !== previous[a]));
}

// A comparação altera só uma entrada. Os efeitos subsequentes, inclusive
// os cortes de tempo exigidos pelos eventos, continuam sendo calculados.
export function alternativeFor(run, index, key) {
  const turn = run.turns[index];
  const f = FIELDS.find(f => f.key === key);
  if (f) {
    const current = turn.plan[key];
    const values = f.options ? f.options.map(([v]) => v)
      : [current + f.step, current - f.step].filter(v => v >= f.min && v <= f.max);
    const previous = run.turns[index - 1]?.plan[key];
    for (const v of [previous, ...values]) {
      if (v == null || v === current) continue;
      try {
        validatePlan({ ...turn.plan, [key]: v });
        return { turn: index, plan: { [key]: v }, key, original: current, value: v };
      } catch { /* Outra duração pode caber na agenda. */ }
    }
  }
  // Se aumentar o tempo for impossível, alteramos só a estratégia. A tela anuncia a troca.
  const response = turn.response === "recover" ? "maintain" : "recover";
  return { turn: index, response, key: "strategy", original: turn.response, value: response };
}

export function rerunStage(run, change) {
  const subset = { ...run, turns: run.turns.slice(0, change.turn + 1) };
  return replay(subset, change);
}

export function observe(run, index, choice) {
  const turn = run.turns[index];
  const focus = focusFor(choice.key);
  const before = turn.start === 1 ? run.baseline : run.history[turn.start - 2].state;
  const range = run.history.slice(turn.start - 1, turn.end);
  const [title, read, unit = "índice do modelo"] = clues[choice.clue];
  const values = range.map(h => ({ day: h.day, value: read(h) }));
  const start = before[focus.metric], end = range.at(-1).state[focus.metric];
  const direction = Math.sign(end - start);
  const applied = choice.key === "strategy" ? turn.response : turn.plan[choice.key];
  const same = choice.response === turn.response && FIELDS.every(f => turn.plan[f.key] === choice.plan[f.key]);
  return { ...focus, start, end, direction, applied, same, title, values, unitClue: unit };
}
