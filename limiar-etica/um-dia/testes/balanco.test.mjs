import assert from 'node:assert/strict';
import { test } from 'node:test';
import { registrosDoBalanco, consultaDoBalanco, cenaParaDiscussao } from '../balanco.js';
import { graficoLinhas } from '../graficos.js';

test('balanço compara consultas registradas mantendo a ordem das decisões', () => {
  const pontos = [
    { n: 1, tinhaInfo: false, abriuInfo: false },
    { n: 2, tinhaInfo: true, abriuInfo: false },
    { n: 3, tinhaInfo: true, abriuInfo: true },
    { n: 4, tinhaInfo: true, abriuInfo: true }
  ];
  assert.deepEqual(registrosDoBalanco(pontos).map(p => p.n), [2, 3]);
  assert.deepEqual(registrosDoBalanco([pontos[0], pontos[2], pontos[3]]).map(p => p.n), [1, 4]);
  assert.deepEqual(registrosDoBalanco([]), []);
  assert.deepEqual(registrosDoBalanco([pontos[0]]), [pontos[0]]);
});

test('zero consultas difere de nenhuma oportunidade e de dado ausente', () => {
  assert.match(consultaDoBalanco(0, 3), /0 de 3/);
  assert.match(consultaDoBalanco(0, 0), /Nenhuma informação complementar/);
  assert.match(consultaDoBalanco(undefined, 3), /não foi registrada/);
  assert.match(consultaDoBalanco(4, 3), /não foi registrada/);
});

test('a discussão coletiva usa uma cena divergente entre as fornecidas', () => {
  const consenso = { opcoes: [{ n: 5 }, { n: 0 }] };
  const divergencia = { opcoes: [{ n: 3 }, { n: 2 }] };
  assert.equal(cenaParaDiscussao([consenso, divergencia]), divergencia);
  assert.equal(cenaParaDiscussao([consenso]), consenso);
  assert.equal(cenaParaDiscussao([]), undefined);
});

test('o eixo de decisões preserva a lacuna em uma série coletiva', () => {
  const pontos = [1, 3, 4].map(n => ({ n, razao: .5, emocao: .25, impulso: .25 }));
  const svg = graficoLinhas(pontos, -1, false);
  assert.match(svg, /d="M30,87 M190,87 L270,87"/);
  assert.match(svg, /stroke-dasharray="7 4"/);
  assert.match(svg, />100%<\/text>/);
});
