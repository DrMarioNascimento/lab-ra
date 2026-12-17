// Estas verificações testam as decisões e evidências disponíveis no jogo, sem inferir aprendizagem.
import test from 'node:test';
import assert from 'node:assert/strict';
import { simularDia } from '../motor/motor.js';
import { simularSemana, conferirSemana } from '../motor/semana.js';
import { escolhasPadrao, conferir, montarRotina, custoDoDia } from './rotina-montada.js';
import { iniciar, PERFIS } from './perfis.js';
import { ROTINAS } from './rotinas.js';
import { SEMANAS } from './semanas.js';
import { VARIAVEIS, DIVIDA, novaPartida, novaPartidaSemana, pontuar } from './prognostico.js';
import {
  balancoSono, compararLeituras, contrasteNaHora, desafio, duasRotinas, leiturasDoDia,
  memoriaPrevisao, previsaoDoDia, previsaoDaSemana, previsaoNaTela, reflexao, transferencia,
} from './decisao.js';

function livre(acordar = 9) {
  const r = escolhasPadrao();
  r.trabalho.on = false;
  r.dormir = 0.5;
  r.acordar = acordar;
  r.cafe.hora = acordar + 0.5;
  return montarRotina(r);
}

test('Semana com cinco dias de 16 h acordado e duas folgas não apaga o pico de sexta', () => {
  const r = montarRotina(escolhasPadrao());
  assert.match(custoDoDia(r).frase, /0,16 h.*0,80 h/);
  for (const [despertar, fim] of [[9, 0.12], [9.5, 0]]) {
    const sem = simularSemana([...Array(5).fill(r), livre(despertar), livre(despertar)]);
    const b = balancoSono(sem);
    assert.equal(b.saldo, fim);
    assert.equal(b.acima, 5);
    assert.equal(b.pico, 0.8);
    assert.equal(b.quando, 'sexta');
    assert.match(b.leitura, /0,80 h \(sexta\)/);
    assert.match(b.leitura, fim ? /0,12 h/ : /0,00 h/);
  }
  const sem = simularSemana(Array(7).fill(livre()));
  assert.equal(balancoSono(sem).acima, 0);
  assert.equal(balancoSono(sem).pico, 0);
  assert.equal(balancoSono(sem).quando, '');
});

test('Só muda uma entrada. A hora da leitura muda a interpretação dos contrastes', () => {
  const verificar = (chave, restaurar, esperado) => {
    const [a, b] = structuredClone(duasRotinas(chave));
    assert.notDeepEqual(a, b);
    restaurar(a, b);
    assert.deepEqual(a, b);
    esperado.forEach((sinal, etapa) => {
      const q = desafio(chave, etapa), [x, y] = contrasteNaHora(q);
      assert.equal(Math.sign(y - x), sinal, q.pergunta);
    });
  };
  verificar('glicemia', (a, b) => { b.refeicoes[0].hora = a.refeicoes[0].hora; }, [-1, 1]);
  verificar('cortisol', (a, b) => { b.jornadas[1].vo2 = a.jornadas[1].vo2; }, [1, 0]);
  verificar('pressaoSono', (a, b) => { b.sono[0].inicio = a.sono[0].inicio; }, [-1, -1]);
});

test('Exercício breve ou prolongado compara o cortisol com a curva do mesmo horário', () => {
  for (const dur of [15, 30, 45]) {
    const e = escolhasPadrao();
    e.exercicio = { nivel: 'intenso', hora: 18, dur };
    const r = montarRotina(e), q = previsaoDoDia(r);
    const [base, com] = leiturasDoDia(q, simularDia(r));
    assert.equal(q.variavel, 'cortisol');
    assert.equal(com > base, dur > 15);
  }
});

const explicacao = (k, i) => i % 2 ? 'refeicao' : ({ glicemia: 'refeicao', cortisol: 'relogio', divida: 'vigilia', pressaoSono: 'sono' })[k];
function testarPrevisao(q, valores, i) {
  const inicial = previsaoNaTela(q, 'Comparar');
  assert.match(inicial, /name="direcao".*required/);
  assert.doesNotMatch(inicial, /\schecked|Sua previsão foi|A segunda leitura foi/);
  assert.match(inicial, /<select id="base" required/);
  assert.ok(valores.every(Number.isFinite));
  const resp = compararLeituras(q, valores, ['menor', 'igual', 'maior'][i % 3], explicacao(q.variavel, i));
  assert.ok(resp.texto.includes(q.unidade));
  assert.ok(resp.texto.includes(resp.escolha));
  const guia = reflexao('Reavalie seu dado.', transferencia[q.variavel]);
  assert.match(guia, /valor, a unidade e o momento/);
  assert.match(guia, /mecanismo/);
  assert.match(guia, /manteria ou mudaria/);
  assert.match(guia, /Justifique sua previsão/);
  assert.equal((guia.match(/<textarea/g) || []).length, 4);
  assert.doesNotMatch(guia, /<form|name=|undefined/);
}

function testarEstimativas(p, i) {
  const feitas = p.perguntas.map((q, n) => {
    const def = q.tipo === 'divida' ? DIVIDA : VARIAVEIS[q.variavel];
    const palpite = [def.min, def.max, def.passo * Math.round(q.valor / def.passo)][(i + n) % 3];
    const pontos = pontuar(palpite, q.faixa);
    assert.ok(pontos >= 0 && pontos <= 100);
    return { ...q, base: explicacao(q.variavel, i), palpite, pontos };
  });
  const x = feitas[0], primeira = memoriaPrevisao(x);
  assert.match(primeira, /Você previu.*o modelo indicou/);
  assert.doesNotMatch(primeira, /undefined|NaN/);
  assert.ok(primeira.includes((x.variavel === 'divida' ? DIVIDA : VARIAVEIS[x.variavel]).unidade));
}

for (const rodada of [1, 2]) {
  test(`Rodada ${rodada} · dez percursos em cada modo individual`, () => {
    for (let i = 0; i < 10; i++) {
      const seed = 450 * rodada + i;
      const r = ROTINAS[(i + rodada) % ROTINAS.length], w = SEMANAS[(i + rodada) % SEMANAS.length];
      testarEstimativas(novaPartida(r, [5, 10, 19, 36][i % 4], seed), i);
      testarEstimativas(novaPartidaSemana(w, [5, 10, 19, 36][i % 4], seed), i);
      const { A, B } = i < 3 ? iniciar(PERFIS[i]) : { A: escolhasPadrao(), B: escolhasPadrao() };
      if (i >= 3) {
        A.dormir = (21 + i * 0.5) % 24;
        B.dormir = rodada === 1 ? 22 : 22.5;
        B.trabalho.on = false;
        if (i === 3) A.cafe.on = A.almoco.on = A.jantar.on = false;
        if (i > 5) A.exercicio = { nivel: rodada === 1 ? 'leve' : 'intenso', dur: 30, hora: 18 };
      }
      for (const e of [A, B]) assert.deepEqual(conferir(e), []);
      const dia = montarRotina(A);
      const q = previsaoDoDia(dia);
      testarPrevisao(q, leiturasDoDia(q, simularDia(dia)), i);
      const dias = Array.from({ length: 7 }, (_, d) => montarRotina(d < (rodada === 1 ? 5 : 4) ? A : B));
      assert.deepEqual(conferirSemana(dias), []);
      const s = simularSemana(dias);
      testarPrevisao(previsaoDaSemana(s), [s.resumo[4].dividaAcumulada, s.dividaFinal], i);
      assert.equal(balancoSono(s).saldo, s.dividaFinal);
      const desafioAtual = desafio(['cortisol', 'glicemia', 'pressaoSono'][(i + rodada) % 3], Math.floor(i / 3) % 2);
      testarPrevisao(desafioAtual, contrasteNaHora(desafioAtual), i + rodada);
    }
  });
}
