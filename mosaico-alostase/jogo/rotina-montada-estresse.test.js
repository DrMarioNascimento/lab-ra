import test from 'node:test';
import assert from 'node:assert/strict';
import { escolhasPadrao, conferir, montarRotina, leitura } from './rotina-montada.js';

test('Diagnóstico: prova ou apresentação entra na rotina montada e é recusada em hora de sono', () => {
  const e = escolhasPadrao();
  assert.ok(!montarRotina(e).jornadas.some((j) => j.tipo === 'prova'));
  e.estresse.on = true; e.estresse.hora = 14;
  const prova = montarRotina(e).jornadas.find((j) => j.tipo === 'prova');
  assert.deepEqual([prova.inicio, prova.fim], [14, 14.5]);
  assert.deepEqual(conferir(e), []);
  e.estresse.hora = 3;
  assert.ok(conferir(e).some((x) => /prova/.test(x)));
});

test('Diagnóstico: com exercício, a leitura traz o que se sabe sobre treino e cortisol', () => {
  const e = escolhasPadrao(); e.exercicio.nivel = 'intenso';
  assert.ok(leitura(montarRotina(e)).some((n) => /Rimmele/.test(n) && /Luger/.test(n)));
  assert.ok(!leitura(montarRotina(escolhasPadrao())).some((n) => /Rimmele/.test(n)));
});

test('perfil de atleta na prova vai para a jornada; o padrão não marca nada', () => {
  const e = escolhasPadrao(); e.estresse.on = true; e.estresse.hora = 14;
  assert.equal(e.estresse.perfil, 'padrao');
  assert.equal(montarRotina(e).jornadas.find((j) => j.tipo === 'prova').perfil, undefined);
  e.estresse.perfil = 'atleta';
  assert.equal(montarRotina(e).jornadas.find((j) => j.tipo === 'prova').perfil, 'atleta');
});
