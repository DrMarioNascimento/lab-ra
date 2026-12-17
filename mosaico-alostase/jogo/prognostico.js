// Mosaico Alostase · regras do modo Prognóstico (sem tela).
import { simularDia, faixaCortisol, faixaGlicemia } from '../motor/motor.js';
import { P } from '../motor/parametros.js';
import { simularSemana, diaDaSemana } from '../motor/semana.js';

export const VARIAVEIS = {
  cortisol: { nome: 'Cortisol', unidade: 'µg/dL', min: 0, max: 30, passo: 0.1, casas: 1 },
  glicemia: { nome: 'Glicemia', unidade: 'mg/dL', min: 60, max: 200, passo: 1, casas: 0 },
};
export const DIVIDA = { nome: 'Dívida de sono', unidade: 'h', min: 0, max: 40, passo: 0.5, casas: 1 };
export const NOMES_DIAS = ['segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado', 'domingo'];
export const TEMPOS = [{ min: 5, perguntas: 5 }, { min: 10, perguntas: 10 }, { min: 20, perguntas: 19 }, { min: 40, perguntas: 36 }];

const mod24 = (h) => ((h % 24) + 24) % 24;
const dentro = (h, ini, fim) => (ini <= fim ? h >= ini && h < fim : h >= ini || h < fim);
export const hhmm = (h) => { const m = Math.round(mod24(h) * 60); return `${Math.floor(m / 60)}h${String(m % 60).padStart(2, '0')}`.replace('h00', 'h'); };

export function gerador(semente) {                      // mulberry32: mesma semente, mesma partida
  let a = semente >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

export const horaDeAcordar = (rotina) => mod24(rotina.sono[rotina.sono.length - 1].fim);
const dormindo = (rotina, h) => rotina.sono.some((b) => dentro(mod24(h), mod24(b.inicio), mod24(b.fim)));

/** Janela em que o cortisol não é pedido: estresse psicológico ainda sem tamanho lido (ficha 06). */
export function cortisolForaDoJogo(rotina, h) {
  return rotina.jornadas.some((j) => j.tipo === 'prova' && dentro(mod24(h), mod24(j.inicio - 1), mod24(j.fim + 1.5)));
}

export function pontoEm(dia, h) { return dia.pontos.find((p) => Math.abs(p.hora - mod24(h)) < 1e-6); }

/** Valor ao acordar, mostrado antes da primeira estimativa. */
export function ancora(rotina, dia = simularDia(rotina)) {
  const h = horaDeAcordar(rotina), p = pontoEm(dia, h);
  return { hora: h, cortisol: p.cortisol, glicemia: p.glicemia };
}

/** Sorteia pares de hora e variável, sem repetir, em ordem do dia a partir do despertar, alternando a variável. */
export function sortearPerguntas(rotina, n, semente = 1) {
  const rnd = gerador(semente), acordar = horaDeAcordar(rotina);
  const horas = [];
  for (let k = 1; k < 24; k++) { const h = mod24(Math.ceil(acordar) + k - (Number.isInteger(acordar) ? 0 : 1) ); if (!dormindo(rotina, h) && h !== acordar) horas.push({ h, k }); }
  const pares = [];
  for (const { h, k } of horas) for (const v of ['cortisol', 'glicemia']) if (!(v === 'cortisol' && cortisolForaDoJogo(rotina, h))) pares.push({ hora: h, ordem: k, variavel: v });
  const total = Math.min(n, pares.length);
  // 1ª passada: no máximo um par por hora, alternando; 2ª passada: completa com o que sobrou
  const embaralha = (l) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const escolhidasH = embaralha(horas).slice(0, Math.min(total, horas.length)).sort((a, b) => a.k - b.k);
  const escolhidos = []; let vez = rnd() < 0.5 ? 'cortisol' : 'glicemia';
  for (const { h } of escolhidasH) {
    let v = vez; if (v === 'cortisol' && cortisolForaDoJogo(rotina, h)) v = 'glicemia';
    escolhidos.push(pares.find((p) => p.hora === h && p.variavel === v));
    vez = v === 'cortisol' ? 'glicemia' : 'cortisol';
  }
  const resto = embaralha(pares.filter((p) => !escolhidos.includes(p)));
  while (escolhidos.length < total) escolhidos.push(resto.pop());
  return escolhidos.sort((a, b) => a.ordem - b.ordem || (a.variavel < b.variavel ? -1 : 1));
}

export function faixa(variavel, valor) { return variavel === 'cortisol' ? faixaCortisol(valor) : faixaGlicemia(valor); }

/** 100 pontos dentro da faixa; fora, cai em linha reta até zero a uma largura de faixa de distância. */
export function pontuar(palpite, [min, max]) {
  if (palpite >= min && palpite <= max) return 100;
  const fora = palpite < min ? min - palpite : palpite - max;
  return Math.max(0, Math.round(100 * (1 - fora / (max - min))));
}

/** Em que momento a glicemia está: pós-prandial (até 3 h depois de comer), de jejum (8 h ou mais) ou entre refeições. */
export function momentoGlicemia(rotina, h) {
  const mins = rotina.refeicoes.map((m) => Math.round(mod24(mod24(h) - mod24(m.hora)) * 60)).filter((x) => x > 0);
  const ult = mins.length ? Math.min(...mins) : Infinity;
  return ult <= 180 ? 'pós-prandial' : ult >= 480 ? 'de jejum' : 'entre refeições';
}
export const rotuloGlicemia = (rotina, h) => { const m = momentoGlicemia(rotina, h); return m === 'entre refeições' ? 'Glicemia' : `Glicemia ${m}`; };

/** Raciocínio mostrado na revelação: o que aconteceu antes, há quanto tempo, o que se espera. */
export function explicar(rotina, h, variavel) {
  const frases = [], c = P.cortisol, hr = mod24(h);
  const haMin = (ev) => Math.round(mod24(hr - mod24(ev)) * 60);
  if (variavel === 'glicemia') {
    const ult = rotina.refeicoes.map((m) => ({ m, min: haMin(m.hora) })).filter((x) => x.min > 0).sort((a, b) => a.min - b.min)[0];
    if (ult && ult.min <= 240) {
      frases.push(`${ult.m.nome} foi há ${ult.min >= 60 ? `${Math.floor(ult.min / 60)} h${ult.min % 60 ? ` ${ult.min % 60} min` : ''}` : `${ult.min} min`}.`);
      frases.push(ult.min <= 80 ? 'É glicemia pós-prandial: ela chega ao pico perto de 50 minutos depois de comer.' : ult.min <= 180 ? 'É glicemia pós-prandial, com o pico já passado: está voltando para o valor de antes da refeição.' : 'Passadas umas 3 horas, a glicemia está quase de volta à base.');
      if (ult.min <= 100) frases.push('Em adultos jovens saudáveis, com monitor contínuo, o pico depois de 50 g de carboidrato ficou em média em 143 mg/dL. Passar de 140 por alguns minutos, logo depois de comer, é resposta esperada; o limite de 140 dos critérios clínicos vale para 2 horas depois da sobrecarga de glicose.');
    } else {
      frases.push('Não houve refeição nas últimas horas.');
      frases.push(momentoGlicemia(rotina, h) === 'de jejum' ? 'É glicemia de jejum. Em pessoa saudável ela é bem defendida e fica perto da base.' : 'Em pessoa saudável a glicemia é bem defendida: fica perto da base mesmo sem comer por algumas horas.');
    }
    return frases;
  }
  const dAnt = mod24(hr - c.nadir.hora);
  if (hr >= c.repousoFim.hora && hr < c.pico.hora) frases.push('É a fase de subida da manhã: o cortisol sobe rápido rumo ao pico, perto das 8h30.');
  else if (hr >= c.pico.hora && hr < 12) frases.push('O pico da manhã acabou de passar e o cortisol começa a cair.');
  else if (hr >= 12 && hr < c.repousoIni.hora) frases.push('À tarde o cortisol segue caindo devagar.');
  else if (dAnt < mod24(c.repousoFim.hora - c.nadir.hora)) frases.push('É madrugada: o cortisol saiu do ponto mais baixo, perto da meia-noite, e começa a subir.');
  else frases.push('É a fase de repouso: o cortisol está abaixo da média do dia e vai ao ponto mais baixo perto da meia-noite.');
  const ex = rotina.jornadas.filter((j) => j.tipo === 'exercicio').map((j) => ({ j, min: haMin(j.fim) })).filter((x) => x.min >= 0 && x.min <= 180).sort((a, b) => a.min - b.min)[0];
  if (ex) {
    if (ex.j.vo2 <= 40) frases.push(`${ex.j.nome}: exercício leve não eleva o cortisol.`);
    else if (mod24(ex.j.fim - ex.j.inicio) * 60 <= P.cortisol.exercicio.latenciaMin.valor) frases.push(`${ex.j.nome}: sessão de até ${P.cortisol.exercicio.latenciaMin.valor} min; o cortisol só sobe depois de uns ${P.cortisol.exercicio.latenciaMin.valor} min de exercício.`);
    else frases.push(`${ex.j.nome} ${ex.min < 5 ? 'acabou de terminar' : `terminou há ${ex.min} min`}. Exercício acima de 60% do VO2máx eleva o cortisol além do esperado para o horário, e o efeito ainda não passou.`);
  }
  if (rotina.jornadas.some((j) => j.tipo === 'trabalho-noturno')) frases.push('Nas primeiras noites de plantão o relógio do corpo não muda: a curva segue o horário antigo.');
  return frases;
}

/** Prepara uma partida completa. */
export function novaPartida(rotina, nPerguntas, semente = 1) {
  const dia = simularDia(rotina);
  const perguntas = sortearPerguntas(rotina, nPerguntas, semente).map((q) => {
    const valor = pontoEm(dia, q.hora)[q.variavel];
    return { ...q, valor, faixa: faixa(q.variavel, valor), raciocinio: explicar(rotina, q.hora, q.variavel) };
  });
  return { rotina, dia, ancora: ancora(rotina, dia), perguntas };
}

/** Faixa da dívida: o erro-padrão da vigília crítica (0,73 h por dia) somado pelos dias corridos. */
export function faixaDivida(valor, diasCorridos) {
  const t = P.dividaSono.vigiliaCriticaH.ep * diasCorridos;
  return [+Math.max(0, valor - t).toFixed(1), +(valor + t).toFixed(1)];
}

/** Partida de uma semana: a cada dia sorteado, uma estimativa de hora e variável e, ao fim do dia, a dívida de sono. */
export function novaPartidaSemana(semana, nPerguntas, semente = 1) {
  const rnd = gerador(semente), sem = simularSemana(semana.dias), critica = P.dividaSono.vigiliaCriticaH.valor;
  const f = (v, c = 1) => v.toFixed(c).replace('.', ',');
  const ordem = [0, 1, 2, 3, 4, 5, 6].sort(() => rnd() - 0.5);
  const nDiv = Math.min(7, Math.max(2, Math.ceil(nPerguntas / 2))), nHora = Math.max(0, nPerguntas - nDiv);
  const diasDiv = ordem.slice(0, nDiv).sort((a, b) => a - b);
  const perguntas = [];
  for (const d of diasDiv) {
    const r = sem.resumo[d], antes = d ? sem.resumo[d - 1].dividaAcumulada : 0;
    perguntas.push({ tipo: 'divida', variavel: 'divida', dia: d, ordem: d * 100 + 99, valor: r.dividaAcumulada, faixa: faixaDivida(r.dividaAcumulada, d + 1),
      raciocinio: [`Neste dia foram ${f(r.horasAcordado)} h acordado: ${r.saldo >= 0 ? `${f(r.saldo, 2)} h a mais` : `${f(-r.saldo, 2)} h a menos`} que a referência do modelo de ${f(critica, 2)} h.`,
        d ? `Somando à dívida de ${f(antes, 2)} h que vinha de antes, fica ${f(r.dividaAcumulada, 2)} h.` : `É o primeiro dia: a dívida começa do zero e fica em ${f(r.dividaAcumulada, 2)} h.`,
        r.saldo < 0 && antes > 0 ? 'Dia mais curto abate a dívida. Na vida real a recuperação costuma ser mais lenta do que esta conta.' : null].filter(Boolean) });
  }
  for (let i = 0; i < nHora; i++) {
    const d = ordem[i % 7], rotina = semana.dias[d], q = sortearPerguntas(rotina, 3, semente + i * 7 + d)[i % 3];
    if (!q || perguntas.some((x) => x.dia === d && x.hora === q.hora && x.variavel === q.variavel)) continue;
    const p = diaDaSemana(sem, d).pontos.find((x) => Math.abs(x.hora - q.hora) < 1e-6), valor = p[q.variavel];
    // hora depois da meia-noite pertence ao fim do período acordado
    perguntas.push({ tipo: 'hora', variavel: q.variavel, hora: q.hora, dia: d, ordem: d * 100 + q.ordem, valor, faixa: faixa(q.variavel, valor), raciocinio: explicar(rotina, q.hora, q.variavel) });
  }
  perguntas.sort((a, b) => a.ordem - b.ordem);
  const d0 = diaDaSemana(sem, 0).pontos, h0 = horaDeAcordar(semana.dias[0]), p0 = d0.find((x) => Math.abs(x.hora - h0) < 1e-6);
  return { semana, sem, perguntas, ancora: { hora: h0, cortisol: p0.cortisol, glicemia: p0.glicemia, divida: 0 } };
}
