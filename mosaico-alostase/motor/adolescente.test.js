// Mosaico Alostase · testes do adolescente na escola
import test from 'node:test';
import assert from 'node:assert/strict';
import { P } from './parametros.js';
import { PA, PERSONAGENS, ROTINAS, planoPadrao, avaliar, inicioDoSono, montarSemana, simularSemanaAdolescente } from './adolescente.js';

const P13 = PERSONAGENS.find((p) => p.id === 'm13'), P16 = PERSONAGENS.find((p) => p.id === 'f16');
const R = (id) => ROTINAS.find((r) => r.id === id);

test('quatro personagens e três rotinas', () => { assert.equal(PERSONAGENS.length, 4); assert.equal(ROTINAS.length, 3); });

test('todo número do adolescente tem fonte e grau de leitura', () => {
  const anda = (o, caminho) => { for (const [k, v] of Object.entries(o)) { if (v && typeof v === 'object' && !Array.isArray(v)) { if ('fonte' in v || 'leitura' in v) { assert.ok(v.fonte, `${caminho}.${k} sem fonte`); assert.ok(['resumo', 'citado', 'cenario'].includes(v.leitura), `${caminho}.${k} sem leitura`); } else anda(v, `${caminho}.${k}`); } } };
  anda(PA, 'PA');
});

test('o sono não começa antes das 23h e a tela atrasa meia hora', () => {
  assert.equal(inicioDoSono(21.5, false), 23);
  assert.equal(inicioDoSono(21.5, true), 23.5);
  assert.equal(inicioDoSono(0.5, false), 0.5);
  assert.equal(inicioDoSono(0.5, true), 1);
});

test('o parâmetro de sono do adulto volta ao lugar depois da simulação', () => {
  const antes = P.dividaSono.vigiliaCriticaH.valor;
  simularSemanaAdolescente(montarSemana(R('aula'), planoPadrao()));
  assert.equal(P.dividaSono.vigiliaCriticaH.valor, antes);
  assert.equal(antes, 15.84);
});

test('em dia de aula, a noite não passa de 7,5 h; o adolescente acumula dívida', () => {
  const pl = { ...planoPadrao(), deitarSemana: 21, telaNaCama: false };
  const a = avaliar(P13, R('aula'), pl);
  for (const d of [0, 1, 2, 3, 4]) assert.equal(a.sonoPorDia[d], 7.5);
  assert.ok(a.dividaPico > 0);
});

test('aula comum: duas aulas de 50 min rendem cerca de 40 min', () => {
  const a = avaliar(P13, R('aula'), planoPadrao());
  assert.ok(Math.abs(a.minAula - 40.5) < 0.01);
  assert.equal(a.metas.find((m) => m.id === 'atividade').ok, false);
});

test('insulina: 13 anos menino 70, menina 80; aos 16, 95; sono curto tira um degrau', () => {
  const bom = { ...planoPadrao(), telaNaCama: false, deitarFim: 23, acordarFim: 10 };
  assert.equal(avaliar(P13, R('aula'), bom).insulina, 70);
  assert.equal(avaliar(PERSONAGENS.find((p) => p.id === 'f13'), R('aula'), bom).insulina, 80);
  assert.equal(avaliar(P16, R('aula'), bom).insulina, 95);
  const ruim = { ...planoPadrao(), deitarSemana: 1, deitarFim: 2, acordarFim: 8 };
  assert.equal(avaliar(P13, R('aula'), ruim).insulina, 56);
});

test('cortisol da manhã: desconto só aos 13', () => {
  assert.equal(avaliar(P16, R('aula'), planoPadrao()).cortisolPico, P.cortisol.pico.valor);
  assert.ok(avaliar(P13, R('aula'), planoPadrao()).cortisolPico < P.cortisol.pico.valor);
});

test('frequência máxima: 208 − 0,7 × idade', () => {
  assert.equal(avaliar(P13, R('aula'), planoPadrao()).fcMaxima, 199);
  assert.equal(avaliar(P16, R('aula'), planoPadrao()).fcMaxima, 197);
});

test('competição: 12 h por semana; semana de competição passa da idade aos 13, não aos 16', () => {
  const a = avaliar(P13, R('competicao'), planoPadrao());
  assert.equal(a.horasTreino, 12); assert.equal(a.diasDescanso, 1);
  const c13 = avaliar(P13, R('competicao'), { ...planoPadrao(), semanaCompeticao: true });
  assert.equal(c13.horasTreino, 14); assert.equal(c13.metas.find((m) => m.id === 'carga').ok, false);
  const c16 = avaliar(P16, R('competicao'), { ...planoPadrao(), semanaCompeticao: true });
  assert.equal(c16.metas.find((m) => m.id === 'carga').ok, true);
});

test('aviso de lesão só para quem treina; carga subindo com sono curto é o aviso mais forte', () => {
  assert.equal(avaliar(P13, R('aula'), planoPadrao()).avisoLesao, null);
  assert.equal(avaliar(P13, R('escolinha'), planoPadrao()).avisoLesao.nivel, 1);
  assert.equal(avaliar(P16, R('competicao'), { ...planoPadrao(), semanaCompeticao: true }).avisoLesao.nivel, 2);
});

test('dia de jogo no sábado obriga a acordar cedo', () => {
  const a = avaliar(P16, R('competicao'), { ...planoPadrao(), acordarFim: 11 });
  assert.equal(a.semana[5].sono[0].fim, 7.5); assert.equal(a.semana[6].sono[0].fim, 11);
});

test('os 12 perfis têm uma semana que cumpre as cinco metas', () => {
  for (const p of PERSONAGENS) for (const r of ROTINAS) {
    let achou = false;
    for (const livreMin of [0, 15, 30, 45, 60]) for (const aulaTipo of ['comum', 'mexer']) for (const acordarFim of [9, 10, 11]) {
      const a = avaliar(p, r, { ...planoPadrao(), telaNaCama: false, deitarSemana: 22, deitarFim: 23, acordarFim, livreMin, livreForte: true, aulaTipo });
      if (a.cumpriu) achou = true;
    }
    assert.ok(achou, `${p.id} + ${r.id} sem saída`);
  }
});

test('a semana de partida não cumpre as metas em nenhum perfil', () => {
  for (const p of PERSONAGENS) for (const r of ROTINAS) assert.equal(avaliar(p, r, planoPadrao()).cumpriu, false);
});
