import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const html = readFileSync(new URL('../recuperacao-fisiologia/piloto/index.html', import.meta.url), 'utf8');
const inicio = html.indexOf('/* ==LOGICA-INICIO==');
const fim = html.indexOf('/* ==LOGICA-FIM== */');
assert.ok(inicio > 0 && fim > inicio, 'marcadores da lógica ausentes');
const L = new Function(html.slice(inicio, fim) +
  '\nreturn {questions,clipAt,values,variacao,preparar,codigoDeSemente,sementeDeCodigo,letters};')();
const {questions, clipAt, values, variacao, preparar, codigoDeSemente, sementeDeCodigo} = L;

function lcg(seed) { let s = seed >>> 0; return () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0); }
const sementes = (() => { const g = lcg(20261201); return [0, 1, 4294967295, ...Array.from({length: 120}, g)]; })();
const grade = Array.from({length: 201}, (_, n) => n / 200);
// Série de um painel k, para o papel role, na exposição e (0 ou 1).
const serie = (i, role, k, e) => grade.map(p => values(i, {role, starts: [0, 6]}, e * 6 + p * 1.95)[k]);
const max = a => Math.max(...a), min = a => Math.min(...a);

test('código da avaliação: ida e volta, conferência e normalização', () => {
  for (const seed of sementes) {
    const codigo = codigoDeSemente(seed);
    assert.match(codigo, /^[0-9A-HJKMNP-TV-Z]{4}-[0-9A-HJKMNP-TV-Z]{4}$/);
    assert.equal(sementeDeCodigo(codigo), seed);
    assert.equal(sementeDeCodigo(codigo.toLowerCase().replace('-', ' ')), seed);
  }
  const alfabeto = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
  let detectados = 0, total = 0;
  for (const seed of sementes.slice(0, 40)) {
    const codigo = codigoDeSemente(seed).replace('-', '');
    for (let pos = 0; pos < 8; pos++) for (const c of alfabeto) {
      if (c === codigo[pos]) continue;
      const trocado = codigo.slice(0, pos) + c + codigo.slice(pos + 1);
      total++; if (sementeDeCodigo(trocado) !== seed) detectados++;
    }
  }
  assert.ok(detectados / total > 0.99, 'a conferência deve pegar quase toda troca de um caractere: ' + detectados / total);
  assert.equal(sementeDeCodigo(''), null);
  assert.equal(sementeDeCodigo('ABCD-EFG'), null);
  assert.equal(sementeDeCodigo('UUUU-UUUU'), null);
});

test('mesmo código gera a mesma avaliação; códigos diferentes geram avaliações diferentes', () => {
  assert.deepEqual(variacao(123456), variacao(123456));
  const distintas = new Set(sementes.map(s => JSON.stringify(variacao(s))));
  assert.equal(distintas.size, sementes.length);
  const ordem = s => JSON.stringify([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => clipAt(s, i).map(c => c.role)));
  const completo = s => JSON.stringify([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => clipAt(s, i)));
  // O sorteio da ordem usa um gerador simples: a ordem sozinha pode coincidir em alguns códigos,
  // mas o conjunto ordem + instantes de início + valores nunca coincide.
  assert.ok(new Set(sementes.map(ordem)).size > sementes.length * 0.85, 'a ordem das cenas também deve variar');
  assert.equal(new Set(sementes.map(completo)).size, sementes.length);
});

test('em toda avaliação gerada: quatro cenas diferentes e nenhuma curva fora do gráfico', () => {
  for (const seed of sementes) {
    preparar(seed);
    questions.forEach((q, i) => {
      const assinaturas = [0, 1, 2, 3].map(role => JSON.stringify([0, 1].map(e =>
        (q.panels.length ? q.panels : [0, 1]).map((_, k) => serie(i, role, k, e).map(v => v === null ? null : +v.toFixed(3))))));
      assert.equal(new Set(assinaturas).size, 4, `questão ${i + 1} (${q.title}) tem cenas idênticas com o código ${codigoDeSemente(seed)}`);
      for (let role = 0; role < 4; role++) for (const e of [0, 1]) q.panels.forEach((pn, k) => {
        for (const v of serie(i, role, k, e)) {
          assert.ok(Number.isFinite(v) && v >= pn.min - 1e-9 && v <= pn.max + 1e-9,
            `questão ${i + 1}, painel ${k + 1}: valor ${v} fora de ${pn.min}–${pn.max} (código ${codigoDeSemente(seed)})`);
        }
      });
    });
  }
});

test('em toda avaliação gerada: só a cena de papel 0 atende ao enunciado, nas duas exposições', () => {
  for (const seed of sementes) {
    preparar(seed);
    const rotulo = ' (código ' + codigoDeSemente(seed) + ')';
    const pode = (cond) => [0, 1, 2, 3].map(role => cond(role));
    const soRole0 = (r, msg) => assert.deepEqual(r, [true, false, false, false], msg + rotulo);

    // 1 · ganho de água nas duas exposições
    soRole0(pode(role => [0, 1].every(e => max(serie(0, role, 1, e)) > 103)), 'Q1');
    // 2 · as duas espécies cruzam juntas nas duas exposições
    soRole0(pode(role => [0, 1].every(e => serie(1, role, 0, e).every((a, n) => {
      const b = serie(1, role, 1, e)[n]; return a === null || Math.abs(a - b) < 1e-9; }))), 'Q2');
    // 3 · resposta local sem disparo nas duas exposições
    soRole0(pode(role => [0, 1].every(e => max(serie(2, role, 1, e)) < -50 && max(serie(2, role, 1, e)) > -64)), 'Q3');
    // 4 · impulso em P e nunca em D
    soRole0(pode(role => [0, 1].every(e => max(serie(3, role, 0, e)) > 0 && max(serie(3, role, 1, e)) < -60)), 'Q4');
    // 5 · sinal nas duas, resposta só na segunda
    soRole0(pode(role => max(serie(4, role, 0, 0)) > 90 && max(serie(4, role, 0, 1)) > 90
      && max(serie(4, role, 1, 0)) < 1 && max(serie(4, role, 1, 1)) > 80), 'Q5');
    // 6 · acetilcolina perto de 1,0 e fibra sem disparo
    soRole0(pode(role => [0, 1].every(e => max(serie(5, role, 1, e)) >= 0.9 && max(serie(5, role, 2, e)) < -60)), 'Q6');
    // 7 · linhas Z se aproximam (≥ 0,35 µm) e a banda A não muda
    soRole0(pode(role => [0, 1].every(e => { const z = serie(6, role, 0, e), a = serie(6, role, 1, e);
      return z[0] - min(z) >= 0.35 && max(a) - min(a) < 1e-9; })), 'Q7');
    // 8 · Ca²⁺ com o mesmo pico da referência e força mais longa
    const acima = (a, lim) => a.filter(v => v > lim).length;
    soRole0(pode(role => [0, 1].every(e => Math.abs(max(serie(7, role, 0, e)) - max(serie(7, role, 1, e))) < 1e-6
      && acima(serie(7, role, 2, e), .1) > acima(serie(7, role, 3, e), .1) + 5)), 'Q8');
    // 9 · força sobe (≥ 10 pontos, como no original: 11,6) com o número de unidades estável
    soRole0(pode(role => [0, 1].every(e => { const u = serie(8, role, 0, e), f = serie(8, role, 2, e);
      return max(u) === min(u) && max(f) - min(f) >= 10; })), 'Q9');
    // 10 · segundo disparo chega com tensão presente (> 0,1)
    soRole0(pode(role => [0, 1].every(e => { const d = serie(9, role, 0, e), t = serie(9, role, 1, e);
      const subidas = d.map((v, n) => v > 0 && !(d[n - 1] > 0) ? n : -1).filter(n => n >= 0);
      return subidas.length >= 2 && t[subidas[1] - 1] > 0.1; })), 'Q10'); // tensão logo antes da chegada, só da 1.ª contração
  }
});

test('a placa motora usa o motor do simulador: sem disparo só nos três casos de falha', () => {
  for (const seed of sementes) {
    preparar(seed);
    const dispara = role => max(serie(5, role, 2, 0)) > 0;
    // role0 = receptores baixos, role1 = pouca liberação, role2 = normal, role3 = ambos baixos
    assert.deepEqual([0, 1, 2, 3].map(dispara), [false, false, true, false]);
  }
});

test('a ordem das cenas é uma permutação dos quatro papéis e os instantes de início variam', () => {
  for (const seed of sementes.slice(0, 30)) for (let i = 0; i < 10; i++) {
    const clips = clipAt(seed, i);
    assert.deepEqual(clips.map(c => c.role).sort(), [0, 1, 2, 3]);
    for (const c of clips) {
      assert.ok(c.starts[0] >= 1.3 && c.starts[0] + 1.95 < 6 && c.starts[1] >= 7.2 && c.starts[1] + 1.95 <= 12);
    }
  }
});

test('a página: sem texto de projeto visível ao aluno e com os elementos do gerador', () => {
  assert.equal((html.match(/<script type="module">/g) || []).length, 1);
  assert.match(html, /<meta name="viewport"[^>]*>/);
  assert.ok(!html.includes('Piloto de aplicação'));
  for (const id of ['examcode', 'regen', 'begin', 'snapshot', 'storage-warning', 'download-previous'])
    assert.ok(html.includes('id="' + id + '"'), 'falta #' + id);
  assert.match(html, /Gerar nova avaliação/);
});
