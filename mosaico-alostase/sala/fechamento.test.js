// Fechamento da sala (guia de finalização v1.1): casos de resultado oposto, denominadores e privacidade do telão.
import test from 'node:test';
import assert from 'node:assert/strict';
import { estadoInicial, reduzir, perguntaAtual, mediaDePontos } from './engine.js';
import { renderAluno, renderTelao, renderProfessor, resumoDaRodada, MIN_TELAO } from './views.js';

const turma = (n) => { let s = reduzir(estadoInicial(), { t: 'config', rotinaId: 'dia-de-prova', n: 3, semente: 11 }); for (let i = 1; i <= n; i++) s = reduzir(s, { t: 'entrar', id: `a${i}`, nome: `Aluno ${i}` }); return s; };
/** Joga a rodada inteira; resp(id, q, k) devolve o valor do aluno ou null (não respondeu). */
function rodada(n, resp) {
  let s = reduzir(turma(n), { t: 'comecar' });
  for (let k = 0; k < 3; k++) {
    const q = perguntaAtual(s);
    for (let i = 1; i <= n; i++) { const v = resp(`a${i}`, q, k); if (v != null) s = reduzir(s, { t: 'responder', id: `a${i}`, valor: v }); }
    s = reduzir(s, { t: 'revelar' }); s = reduzir(s, { t: 'proxima' });
  }
  assert.equal(s.fase, 'fim'); return s;
}
const exato = (id, q) => q.valor;
const longe = (id, q) => (q.valor - q.faixa[0] > q.faixa[1] - q.valor ? q.faixa[1] + 100 : q.faixa[0] - 100);
const limpa = (t) => String(t).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const sujo = (t) => /NaN|undefined|Infinity|null/.test(t);

test('aluno que acertou tudo × aluno que não respondeu: resultados opostos, sem confundir ausência com erro', () => {
  const s = rodada(4, (id, q) => (id === 'a1' ? q.valor : id === 'a2' ? longe(id, q) : null));
  const a1 = renderAluno(s, 'a1', {}), a2 = renderAluno(s, 'a2', {}), a3 = renderAluno(s, 'a3', {});
  for (const h of [a1, a2, a3]) { assert.ok(!sujo(limpa(h))); assert.match(h, /id="balanco-t"/); for (const rot of ['Meta:', 'Resultado:', 'Encerramento registrado:', 'Ação executada', 'Resultado observado', 'Interpretação do modelo', 'Para pensar']) assert.ok(h.includes(rot), rot); }
  assert.match(limpa(a1), /dentro da faixa em 3 de 3 perguntas respondidas/); assert.match(limpa(a1), /Você respondeu a todas/);
  assert.match(limpa(a2), /dentro da faixa em 0 de 3 perguntas respondidas/);
  assert.match(limpa(a3), /dentro da faixa em 0 de 0 perguntas respondidas/);
  assert.match(limpa(a3), /não enviou nenhuma resposta: sem dado para comparar \(não é o mesmo que errar\)/);
  assert.match(limpa(a3), /sem resposta/); assert.match(limpa(a3), /3 perguntas sem resposta ficaram sem dado/);
  assert.match(limpa(a1), /Primeira resposta/); assert.match(limpa(a1), /Última resposta/);
});

test('telão: coletivo sem dado pessoal, com piso de pessoas e sem ranking', () => {
  const vazio = reduzir(reduzir(turma(0), { t: 'comecar' }), { t: 'revelar' });   // ninguém entrou: o motor nem sai da entrada
  assert.ok(!sujo(limpa(renderTelao(vazio))));
  for (const n of [1, 2]) {
    const t = renderTelao(rodada(n, exato));
    assert.ok(n < MIN_TELAO); assert.ok(!/Média da turma/.test(t), `n=${n} não mostra média`); assert.match(limpa(t), /menos de 3 pessoas/); assert.ok(!sujo(limpa(t)));
  }
  const t5 = renderTelao(rodada(5, (id, q) => (id <= 'a3' ? q.valor : longe(id, q))));
  assert.match(limpa(t5), /Média da turma: 60 de 300 pontos|Média da turma: \d+ de 300 pontos/); assert.match(limpa(t5), /dentro da faixa em 9 de 15 respostas/);
  assert.ok(!/Aluno \d/.test(t5), 'nenhum nome no telão'); assert.match(t5, /id="balanco-t"/); assert.ok(!sujo(limpa(t5)));
  const t3 = renderTelao(rodada(MIN_TELAO, exato)); assert.match(limpa(t3), /Média da turma: 300 de 300 pontos/);
});

test('painel do professor: turma toda certa × toda errada × ninguém respondeu, com denominadores', () => {
  const todos = limpa(renderProfessor(rodada(4, exato))), erra = limpa(renderProfessor(rodada(4, longe))), ninguem = limpa(renderProfessor(rodada(4, () => null)));
  assert.match(todos, /dentro da faixa em 12 de 12 respostas/); assert.match(erra, /dentro da faixa em 0 de 12 respostas/);
  assert.match(ninguem, /0 de 12 respostas possíveis|enviou 0 de 12/); assert.match(ninguem, /Nenhuma resposta foi enviada: sem dado/); assert.match(ninguem, /sem dado/);
  for (const t of [todos, erra, ninguem]) { assert.ok(!sujo(t)); assert.match(t, /Encerramento registrado: Rodada completa/); assert.match(t, /Ver detalhes/); }
  const R = resumoDaRodada(rodada(4, (id, q, k) => (k === 0 ? q.valor : null))); assert.equal(R.respostas, 4); assert.equal(R.possiveis, 12);
  assert.equal(mediaDePontos(rodada(4, exato)), 300);
});

test('a pessoa que entrou depois do começo não tem resposta nas primeiras perguntas e continua com dado ausente, não zero', () => {
  let s = reduzir(turma(3), { t: 'comecar' }); const q0 = perguntaAtual(s);
  for (const i of [1, 2, 3]) s = reduzir(s, { t: 'responder', id: `a${i}`, valor: q0.valor });
  s = reduzir(s, { t: 'revelar' }); s = reduzir(s, { t: 'proxima' });
  s = reduzir(s, { t: 'entrar', id: 'tardio', nome: 'Tardio' });
  for (let k = 1; k < 3; k++) { const q = perguntaAtual(s); s = reduzir(s, { t: 'responder', id: 'tardio', valor: q.valor }); s = reduzir(s, { t: 'revelar' }); s = reduzir(s, { t: 'proxima' }); }
  const t = limpa(renderAluno(s, 'tardio', {})); assert.match(t, /dentro da faixa em 2 de 2 perguntas respondidas/); assert.match(t, /1 pergunta sem resposta ficou sem dado/);
});
