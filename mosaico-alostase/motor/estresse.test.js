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
