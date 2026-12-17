import test from 'node:test';
import assert from 'node:assert/strict';
import { ROTINAS } from '../jogo/rotinas.js';
import { VARIAVEIS } from '../jogo/prognostico.js';
import { estadoInicial, reduzir, partidaDe, perguntaAtual } from './engine.js';
import { visaoPublica, visaoIndividual, juntarVisoes, FORMATO, JOGO } from './visoes.js';
import { renderAluno, renderProfessor, renderTelao } from './views.js';
import { novaRodada, prepararEnvio, contraste } from './raciocinio.js';

function preparar(n, config = {}) {
  let s = reduzir(estadoInicial(), { t: 'config', ...config });
  for (let k = 1; k <= n; k++) s = reduzir(s, { t: 'entrar', id: 'a' + k, nome: k < 3 ? 'Homônimo' : 'Fictício ' + k });
  return reduzir(s, { t: 'comecar' });
}

const ver = (s, id) => juntarVisoes(visaoPublica(s), visaoIndividual(s, id), id);
const proibido = /"(alunos|nome|respostas|ordem|resp|pts|ult|valores|mediana|uid|motivo|anotacao)"|Homônimo|Fictício/;

test('um aluno não recebe dados de colegas e os números da turma não reconstroem grupos pequenos', () => {
  for (const n of [1, 2, 3, 4, 5, 35]) {
    let s = preparar(n, { n: 3 });
    for (const limite of [n, 1, n]) {
      const q = perguntaAtual(s);
      for (const id of s.ordem.slice(0, limite)) s = reduzir(s, { t: 'responder', id, valor: q.valor });
      assert.equal(visaoPublica(s).revelacao, undefined);
      assert.doesNotMatch(JSON.stringify(visaoPublica(s)), proibido);
      s = reduzir(s, { t: 'revelar' });
      const p = visaoPublica(s);
      if (limite < 5) assert.equal(p.revelacao, undefined);
      else assert.equal(p.revelacao.grafico.cont.reduce((a,b) => a + b, 0), limite);
      assert.doesNotMatch(JSON.stringify(p), proibido);
      assert.doesNotMatch(renderTelao(p), /Fictício|Homônimo/);
      assert.match(renderProfessor(s), /Homônimo/);
      s = reduzir(s, { t: 'proxima' });
    }
    const p = visaoPublica(s);
    assert.equal(p.media, undefined);
    if (n < 3) assert.equal(p.linhas, undefined);
    else assert.deepEqual(p.linhas, [{ n, dentro: n }, null, { n, dentro: n }]);
    assert.doesNotMatch(JSON.stringify(p), proibido);
    assert.doesNotMatch(renderTelao(p), /Média da turma|Fictício|Homônimo/);
    assert.doesNotMatch(renderAluno(ver(s, 'a1'), 'a1', {}), /Fictício/);
    assert.equal(juntarVisoes(p, visaoIndividual(s, 'a1'), 'a2'), null);
    assert.equal(visaoIndividual(s, 'ausente'), null);
    for (const id of s.ordem) {
      const eu = ver(s, id);
      assert.deepEqual(Object.keys(eu.alunos), [id]);
      assert.equal(eu.pts[id], s.pts[id]);
      assert.equal(eu.acertos[id], s.acertos[id]);
      for (const valores of Object.values(eu.resp)) assert.deepEqual(Object.keys(valores), [id]);
    }
  }
});

test('impede envio pendente de outra pergunta ou rodada e limpa a anotação da tela', () => {
  let s = preparar(2);
  const antigo = visaoIndividual(s, 'a1');
  const loc = {};
  novaRodada(loc, s);
  loc.motivos[0] = 2; loc.enviados[0] = { motivo: 2, valor: 4 }; loc.direcao = 1;
  const a = { t: 'responder', id: 'a1', valor: 4, qi: 0, rodada: 1 };
  s = reduzir(reduzir(s, { t: 'revelar' }), { t: 'proxima' });
  assert.equal(reduzir(s, a), s);
  s = reduzir(reduzir(s, { t: 'reiniciar' }), { t: 'comecar' });
  assert.equal(reduzir(s, a), s);
  assert.equal(juntarVisoes(visaoPublica(s), antigo, 'a1'), null);
  novaRodada(loc, s);
  assert.deepEqual(loc.enviados, {}); assert.deepEqual(loc.motivos, {}); assert.equal(loc.direcao, null);
});

// Duas séries reproduzíveis com rotinas, duração, estratégia e tamanho da turma distintos.
// Verifica o desenho da tarefa, sem atribuir aprendizagem, experiência ou uma nota a pessoas.
for (const ciclo of [0, 1]) test(`Série ${ciclo + 1} · dez percursos de previsão, mecanismo, evidência, revisão e aplicação em outra hora`, () => {
  let perguntas = 0, participacoes = 0;
  for (let j = 0; j < 10; j++) {
    const indice = j + ciclo * 10;
    const n = [1, 2, 3, 4, 5, 6, 10, 12, 20, 35][j];
    let s = preparar(n, { n: [3, 5, 8][indice % 3], semente: 11 + indice * 61, rotinaId: ROTINAS[indice % ROTINAS.length].id });
    const loc = {};
    novaRodada(loc, s);
    participacoes += n;
    while (s.fase === 'pergunta') {
      const q = perguntaAtual(s), d = VARIAVEIS[q.variavel];
      const tela = renderAluno(ver(s, 'a1'), 'a1', loc);
      assert.match(tela, /data-a="fundamento" required/);
      assert.match(tela, /Ver rotina do dia/);
      assert.doesNotMatch(tela, /classe="racio"|class="racio"|Esperado:/);
      let motivo = '';
      const valor = [d.min, d.max, Number(q.valor.toFixed(d.casas)), (d.min + d.max) / 2][(indice + s.qi) % 4];
      const raiz = { querySelector: (k) => k === '#sl' ? { value: String(valor) } : { value: motivo, reportValidity() {}, focus() {} } };
      assert.equal(prepararEnvio(raiz, s, loc), null);
      motivo = String((s.qi + indice) % 4);
      const acao = prepararEnvio(raiz, s, loc);
      assert.deepEqual(Object.keys(acao), ['t', 'rodada', 'qi', 'valor']);
      s = reduzir(s, { ...acao, id: 'a1' });
      for (const [k, id] of s.ordem.slice(1).entries()) {
        if ((k + s.qi + j) % 5) s = reduzir(s, { t: 'responder', id, valor: k % 2 ? q.valor : d.max });
      }
      s = reduzir(s, { t: 'revelar' });
      const visto = renderAluno(ver(s, 'a1'), 'a1', loc);
      assert.match(visto, /Você considerou/); assert.match(visto, /que dado/i);
      assert.ok(visto.includes(d.unidade)); assert.equal(ver(s, 'a1').pts.a1, s.pts.a1);
      assert.doesNotMatch(JSON.stringify(visaoPublica(s)), proibido);
      perguntas++;
      s = reduzir(s, { t: 'proxima' });
    }
    const eu = ver(s, 'a1'), fim = renderAluno(eu, 'a1', loc), c = contraste(eu, 'a1');
    assert.match(fim, /data-revisao/); assert.match(fim, /Que dado apoia/);
    assert.match(fim, /data-nota/); assert.match(fim, /E se mudar apenas o horário/);
    assert.doesNotMatch(fim, /data-retorno/);
    assert.ok(c); assert.notEqual(c.hora, c.q.hora);
    assert.ok(!partidaDe(s).perguntas.some((q) => q.hora === c.hora && q.variavel === c.q.variavel));
    assert.equal(partidaDe(s).dia.porHora.find(p => p.hora === c.hora)[c.q.variavel], c.novo);
    loc.direcao = indice % 3;
    const apos = renderAluno(eu, 'a1', loc);
    assert.match(apos, /data-retorno/); assert.ok(apos.includes(c.mecanismo));
    assert.doesNotMatch(apos, /undefined|NaN|Infinity/);
  }
  console.log({ ciclo: ciclo + 1, percursos: 10, perguntas, participacoes });
});

test('migração local da memória antiga, sem consultar dados do servidor real', async (t) => {
  const memoria = new Map();
  const banco = { getItem: k => memoria.get(k) ?? null, setItem: (k, v) => memoria.set(k, v), removeItem: k => memoria.delete(k) };
  Object.defineProperty(globalThis, 'localStorage', { value: banco, configurable: true });
  Object.defineProperty(globalThis, 'sessionStorage', { value: banco, configurable: true });
  t.mock.method(globalThis, 'setInterval', () => 0);
  banco.setItem('SALA_FALSA', '1'); banco.setItem('SF_UID', 'uidDocente');
  const { conectar, retomarSala, lerSala } = await import('./transporte.js');
  const b = await conectar();
  assert.equal(b.real, false);
  const st = { ...preparar(2), codigo: 'TST01' };
  delete st.rodada;
  await b.criar('salas/TST01', { jogo: JOGO, dono: 'uidDocente' });
  await b.criar('salas/TST01/pub/estado', { j: JSON.stringify(st) });
  assert.equal((await lerSala('TST01')).compativel, false);
  banco.setItem('alostase-prof-sala:TST01', JSON.stringify(st));
  await assert.rejects(retomarSala('TST01'), /aparelho original/);
  banco.setItem('SALA-MAPA-TST01', JSON.stringify([['uid1', 'a1'], ['uid2', 'a2']]));
  const sala = await retomarSala('TST01');
  assert.equal((await lerSala('TST01')).compativel, true);
  assert.doesNotMatch((await b.ler('salas/TST01/pub/estado')).j, proibido);
  assert.equal((await b.ler('salas/TST01/visoes/alostase-uid1')).uid, 'uid1');
  assert.equal(JSON.parse((await b.ler('salas/TST01/visoes/alostase-uid2')).j).id, 'a2');
  assert.equal(JSON.parse((await b.ler('salas/TST01/kv/alostase')).j).estado.rodada, 1);
  assert.equal(banco.getItem('alostase-prof-sala:TST01'), null);
  assert.equal(banco.getItem('SALA-MAPA-TST01'), null);
  assert.equal(visaoPublica(sala.estado).formato, FORMATO);
  await sala.encerrar();
  assert.equal((await retomarSala('TST01')).estado.ordem.length, 2);
  await b.criar('salas/OUTRO', { jogo: 'outro', dono: 'uidDocente' });
  assert.equal(await lerSala('OUTRO'), null);
  await assert.rejects(retomarSala('OUTRO'), /sala não é sua/);
});
