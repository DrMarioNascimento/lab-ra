import assert from 'node:assert/strict';
import test from 'node:test';
import { agendaInicial, conferirAgenda } from './agenda.js';
import { agruparTrajetoria, simularTrajetoria } from './trajetoria.js';

const arredondar = (x) => Math.round(x * 100) / 100;

test('estresse social entra na agenda e reproduz as referências de pico e recuperação', () => {
  const a = simularTrajetoria('estresseControle', 1, { detalharDia: 0 });
  const b = simularTrajetoria('estresseSocial', 8, { detalharDia: 0 });
  assert.equal(a.dias[0].areaCortisolEstresse, 0);
  assert.equal(b.dias[0].estressoresDia, 1);
  const noMinuto = (min) => b.leitura.find((p) => p.min === min);
  assert.equal(arredondar(noMinuto(915).fcEstresseDelta), 9);
  assert.equal(arredondar(noMinuto(915).sisEstresseDelta), 17.7);
  assert.equal(arredondar(noMinuto(915).diaEstresseDelta), 14.1);
  assert.equal(arredondar(noMinuto(925).sisEstresseDelta), 4);
  assert.equal(arredondar(noMinuto(935).cortisolEstresseSaliva), 2.8);
  assert.equal(noMinuto(990).cortisolEstresseSaliva, 0);
  assert.equal(noMinuto(935).cortisol, a.leitura.find((p) => p.min === 935).cortisol);
  assert.equal(b.dias[1].areaCortisolEstresse, 0);
  assert.equal(b.dias[7].areaCortisolEstresse, b.dias[0].areaCortisolEstresse);
  assert.equal(agruparTrajetoria(b.dias).at(-1).estressoresDia, 1);
});

test('recuperação atravessa a meia-noite sem contar a mesma tarefa duas vezes', () => {
  const eventos = [
    { tipo: 'dormir', inicio: 480, fim: 960 },
    { tipo: 'estresse', inicio: 1430, dias: [0] },
    { tipo: 'meditacao', inicio: 20, fim: 30, dias: [1] },
  ];
  const caso = simularTrajetoria('personalizada', 2, { eventos, detalharDia: 1 });
  assert.deepEqual(caso.dias.map((d) => d.estressoresDia), [1, 0]);
  assert.ok(caso.dias.every((d) => d.areaCortisolEstresse > 0));
  assert.equal(arredondar(caso.leitura.find((p) => p.min === 25).cortisolEstresseSaliva), 2.8);
  assert.throws(() => conferirAgenda([...agendaInicial(), { tipo: 'estresse', inicio: 1375 }]), /coincide com o sono/);
});

test('intervalo curto soma recuperação residual à resposta da segunda apresentação', () => {
  for (const [perfil, intervalo, residualNoInicio, residualNoMarco, somaNoMarco] of [
    ['estresse30', 30, 2.33, 1.2, 4],
    ['estresse120', 120, 0, 0, 2.8],
  ]) {
    const { dias, leitura } = simularTrajetoria(perfil, 1, { detalharDia: 0 });
    assert.equal(dias[0].estressoresDia, 2);
    const [, segunda] = dias[0].respostasEstresse;
    assert.equal(segunda.intervaloMin, intervalo);
    assert.equal(arredondar(segunda.residualNoInicio), residualNoInicio);
    assert.equal(arredondar(segunda.residualNoMarco), residualNoMarco);
    assert.equal(arredondar(segunda.eventoNoMarco), 2.8);
    assert.equal(arredondar(segunda.somaNoMarco), somaNoMarco);
    const inicio = leitura.find((p) => p.min === segunda.inicio);
    assert.equal(inicio.cortisolEstresseEvento, 0);
    assert.equal(arredondar(inicio.cortisolEstresseResidual), residualNoInicio);
    const marco = leitura.find((p) => p.min === segunda.inicio + 35);
    assert.equal(arredondar(marco.cortisolEstresseEvento), 2.8);
    assert.equal(arredondar(marco.cortisolEstresseResidual), residualNoMarco);
    assert.equal(arredondar(marco.cortisolEstresseSaliva), somaNoMarco);
  }
});

test('a segunda apresentação mantém o residual da anterior após a meia-noite', () => {
  const eventos = [
    { tipo: 'dormir', inicio: 480, fim: 960 },
    { tipo: 'estresse', inicio: 1430, dias: [0] },
    { tipo: 'estresse', inicio: 20, dias: [1] },
    { tipo: 'biofeedback', inicio: 5, fim: 15, dias: [1], ritmo: 6 },
  ];
  const caso = simularTrajetoria('personalizada', 2, { eventos, detalharDia: 1 });
  assert.deepEqual(caso.dias.map((d) => d.estressoresDia), [1, 1]);
  assert.equal(caso.dias[1].respostasEstresse[0].intervaloMin, 30);
  assert.equal(arredondar(caso.dias[1].respostasEstresse[0].somaNoMarco), 4);
  assert.equal(caso.leitura.find((p) => p.min === 10).ritmoOrientado, 6);
});

test('o horário da apresentação muda o residual ao deitar em ambas as rotinas', () => {
  for (const [periodo, dia, inicio] of [['Noturno', 0, 1380], ['Diurno', 1, 480]]) {
    const cedo = simularTrajetoria(`sono${periodo}EstresseCedo`, dia + 1).dias[dia];
    const tarde = simularTrajetoria(`sono${periodo}EstresseTarde`, dia + 1, { detalharDia: dia });
    const [exposicaoCedo] = cedo.estresseAoDormir;
    const [exposicaoTarde] = tarde.dias[dia].estresseAoDormir;
    assert.equal(exposicaoCedo.intervaloMin, 180);
    assert.equal(exposicaoCedo.areaSalivar, 0);
    assert.equal(exposicaoTarde.intervaloMin, 30);
    assert.equal(exposicaoTarde.inicio, inicio);
    assert.equal(arredondar(exposicaoTarde.areaSalivar), 85.81);
    assert.equal(tarde.dias[dia].horasSono, cedo.horasSono);
    const aoDeitar = tarde.leitura.find((ponto) => ponto.min === inicio);
    assert.equal(exposicaoTarde.saliva, aoDeitar.cortisolEstresseSaliva);
    assert.equal(exposicaoTarde.deltaSis, aoDeitar.sisEstresseDelta);
  }
});

test('o resumo do sono inclui apresentação na véspera e respeita o fim de uma soneca curta', () => {
  const eventos = [
    { tipo: 'dormir', inicio: 0, fim: 30, dias: [1] },
    { tipo: 'dormir', inicio: 480, fim: 960 },
    { tipo: 'estresse', inicio: 1410, dias: [0] },
  ];
  const { dias } = simularTrajetoria('personalizada', 2, { eventos });
  assert.deepEqual(dias[0].estresseAoDormir, []);
  const [aoDeitar] = dias[1].estresseAoDormir;
  assert.equal(aoDeitar.intervaloMin, 30);
  assert.equal(aoDeitar.minutos, 30);
  assert.equal(arredondar(aoDeitar.saliva), 2.33);
  assert.ok(aoDeitar.areaSalivar > 0 && aoDeitar.areaSalivar < 85.81);
});

import { cortisolSalivarEstresse, BASAL_SALIVA_ESTRESSE_NMOL_L } from './estresse.js';
test('estresse social: cortisol salivar em nmol/L acima do basal, com µg/dL e % coerentes', () => {
  const ev = [{ inicio: 600, duracao: 15 }];
  const pico = cortisolSalivarEstresse(ev, 635);
  assert.ok(Math.abs(pico.deltaNmolL - (6.9 - 4.1)) < 1e-9, `delta ${pico.deltaNmolL}`);
  assert.ok(Math.abs(pico.deltaUgDl - pico.deltaNmolL / 27.59) < 1e-12);
  assert.ok(Math.abs(pico.pctDoBasal - 100 * pico.deltaNmolL / BASAL_SALIVA_ESTRESSE_NMOL_L) < 1e-9);
  assert.equal(cortisolSalivarEstresse(ev, 590).deltaNmolL, 0);
  assert.equal(cortisolSalivarEstresse(ev, 700).deltaNmolL, 0);
});

test('perfil de atleta de elite: razão 9,08/15,69 de Rimmele 2009 sobre o pico de Liu, mesma forma e unidade (saliva)', async () => {
  const { FATOR_ATLETA_ESTRESSE, efeitoEstresseSocial, cortisolSalivarEstresse, ESTRESSE_ELITE_NMOL_L, ESTRESSE_NAO_TREINADO_NMOL_L } = await import('./estresse.js');
  assert.equal(ESTRESSE_ELITE_NMOL_L, 9.08); assert.equal(ESTRESSE_NAO_TREINADO_NMOL_L, 15.69);
  assert.ok(Math.abs(FATOR_ATLETA_ESTRESSE - 0.5787) < 1e-3);
  const padrao = [{ inicio: 14 * 60, duracao: 15 }], elite = [{ inicio: 14 * 60, duracao: 15, fator: FATOR_ATLETA_ESTRESSE }];
  for (const m of [14 * 60, 14 * 60 + 15, 14 * 60 + 30, 14 * 60 + 60, 14 * 60 + 89]) {
    const a = cortisolSalivarEstresse(padrao, m).deltaNmolL, b = cortisolSalivarEstresse(elite, m).deltaNmolL;
    assert.ok(Math.abs(b - a * FATOR_ATLETA_ESTRESSE) < 1e-9, `min ${m}`);
  }
  // só a saliva é escalada: FC e PA do estressor ficam como estavam; perfil padrão idêntico ao sem fator
  const e0 = efeitoEstresseSocial(padrao, 14 * 60 + 15), e1 = efeitoEstresseSocial(elite, 14 * 60 + 15);
  assert.equal(e1.fc, e0.fc); assert.equal(e1.sis, e0.sis);
  assert.deepEqual(efeitoEstresseSocial([{ inicio: 14 * 60, duracao: 15, fator: 1 }], 14 * 60 + 15), e0);
  // unidade: continua em nmol/L de saliva, com basal salivar de Liu
  assert.equal(cortisolSalivarEstresse(elite, 14 * 60 + 15).basalNmolL, cortisolSalivarEstresse(padrao, 14 * 60 + 15).basalNmolL);
});
