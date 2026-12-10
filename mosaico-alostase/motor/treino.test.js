import test from 'node:test';
import assert from 'node:assert/strict';
import { fcMax, fracaoReservaVO2, frequenciaNoEsforco } from './treino.js';

const perto = (a, b, tol) => assert.ok(Math.abs(a - b) <= tol, `${a} deveria estar a ${tol} de ${b}`);

test('FCmáx de Tanaka: 208 − 0,7 × idade e as equações por hábito', () => {
  perto(fcMax(20), 194, 1e-9); perto(fcMax(40), 180, 1e-9);
  perto(fcMax(20, 'sedentario'), 195, 1e-9); perto(fcMax(20, 'ativo'), 193, 1e-9); perto(fcMax(20, 'treinado'), 192, 1e-9);
  assert.throws(() => fcMax(20, 'inexistente'));
});

test('fração da reserva de VO2: 0 no repouso, 1 no máximo, e abaixo da fração do VO2máx', () => {
  perto(fracaoReservaVO2(1, 45), 1, 1e-9);
  assert.equal(fracaoReservaVO2(0, 45), 0);
  const f = fracaoReservaVO2(0.6, 45);
  assert.ok(f < 0.6 && f > 0.55, `a 60% do VO2máx a reserva é ${f}`);
});

test('frequência no esforço: repouso na fração 0, FCmáx na fração 1, linear entre eles, faixa de 10 bpm no máximo', () => {
  const r0 = frequenciaNoEsforco({ idade: 20, fracReserva: 0 });
  perto(r0.valor, 54.5, 0.05); assert.deepEqual(r0.faixa, [54.5, 54.5]);
  const r1 = frequenciaNoEsforco({ idade: 20, fracReserva: 1 });
  perto(r1.valor, 194, 0.05); perto(r1.faixa[1] - r1.faixa[0], 20, 0.05);
  const r5 = frequenciaNoEsforco({ idade: 20, fracReserva: 0.5 });
  perto(r5.valor, (54.5 + 194) / 2, 0.1);
});

test('frequência sobe com a intensidade e cai com a idade na mesma fração', () => {
  const a = frequenciaNoEsforco({ idade: 20, fracReserva: 0.4 }).valor, b = frequenciaNoEsforco({ idade: 20, fracReserva: 0.7 }).valor;
  assert.ok(b > a);
  assert.ok(frequenciaNoEsforco({ idade: 50, fracReserva: 0.7 }).valor < b);
});

import { fcPosExercicio, recuperacaoFC, TAU_RAPIDO_FC_MIN, TAU_LENTO_FC_MIN, FRACAO_FASE_RAPIDA_FC } from './treino.js';
import { P } from './parametros.js';
test('recuperação da FC em duas fases: HRR1 dentro de 29 ± 5 bpm e queda de 47 a 57 bpm aos 5 min (esforço a 80% do VO2máx)', () => {
  const pd = P.treino.perfilPadrao, rep = P.treino.repousoDiurno.valor;
  const pico = frequenciaNoEsforco({ idade: pd.idade, grupo: pd.grupo, fracReserva: fracaoReservaVO2(0.8, pd.vo2max) }).valor;
  const queda = (min) => pico - fcPosExercicio({ fcPico: pico, fcRepouso: rep, minutosApos: min });
  assert.ok(TAU_RAPIDO_FC_MIN < TAU_LENTO_FC_MIN && FRACAO_FASE_RAPIDA_FC > 0 && FRACAO_FASE_RAPIDA_FC < 1);
  assert.ok(queda(1) >= 24 && queda(1) <= 34, `HRR1 = ${queda(1)}`);
  assert.ok(queda(1) > 12, 'acima do limite clínico de recuperação lenta (Cole 1999)');
  assert.ok(queda(5) >= 47 && queda(5) <= 57, `queda aos 5 min = ${queda(5)}`);
  assert.ok(queda(0.5) > queda(0.25) && queda(10) > queda(5) && queda(10) < pico - rep);   // monótona e sem chegar ao repouso
  // duas fases: a queda por minuto é bem maior no 1º minuto que entre 4 e 5 min
  assert.ok(queda(1) - queda(0) > 3 * (queda(5) - queda(4)));
});
test('recuperação da FC: pontos 0, 1, 2 e 5 min caem para o repouso e HRR1 é a queda do 1º minuto (passiva)', () => {
  const r = recuperacaoFC({ fcPico: 162.4, fcRepouso: 54.5 });
  assert.deepEqual(r.pontos.map((p) => p.min), [0, 1, 2, 5]);
  assert.equal(r.pontos[0].fc, 162.4);
  for (let i = 1; i < r.pontos.length; i++) assert.ok(r.pontos[i].fc < r.pontos[i - 1].fc && r.pontos[i].fc > 54.5);
  assert.equal(r.hrr1, +(162.4 - r.pontos[1].fc).toFixed(1));
  assert.equal(r.lenta, false); assert.equal(r.tipo, 'passiva');
});

test('FC de repouso: um só valor (54,5 de dia, 50,5 à noite; Speed 2023) é o padrão do esforço e da recuperação', () => {
  assert.equal(P.treino.repousoDiurno.valor, 54.5); assert.equal(P.treino.repousoNoturno.valor, 50.5);
  const a = frequenciaNoEsforco({ idade: 21, grupo: 'ativo', fracReserva: 0.6 }).valor;
  const b = frequenciaNoEsforco({ idade: 21, grupo: 'ativo', fcRepouso: P.treino.repousoDiurno.valor, fracReserva: 0.6 }).valor;
  assert.equal(a, b);
  assert.equal(P.treino.perfilPadrao.fcRepouso, undefined);   // não há segundo valor de repouso no perfil
});
