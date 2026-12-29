import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// Exercita o mesmo motor do HTML distribuído, sem iniciar a interface ou a rede.
const html = readFileSync(new URL('../construa-o-osso/index.html', import.meta.url), 'utf8');
const source = html.split('<script>')[1]?.split('/* QR Code compacto')[0];
assert.ok(source?.includes('module.exports'), 'Motor inline do OSTEON não encontrado');
const game = {};
Function('module', source)(game);
const E = game.exports;

const comuns = {
  t3: [0, 4, 5],
  t5: [0, 2, 5, 6, 10],
  t8: [0, 1, 2, 4, 7, 8, 10, 11],
  t14: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]
};
const oficinas = {
  lab1: [0],
  labStructure: [0, 1, 2, 4],
  labMineral: [6, 7, 9, 10],
  labJoint: [0, 5, 10, 13],
  labRepair: [2, 8, 9, 11, 13]
};
const percursos = { construtor: { ...comuns, ...oficinas }, arena: comuns };
const enviar = (s, uid, c) => E.command(s, uid, { round: s.round, ...c });
const aceitar = (s, uid, c) => assert.equal(enviar(s, uid, c), null, JSON.stringify(c));
const recusar = (s, uid, c) => assert.ok(enviar(s, uid, c), JSON.stringify(c));
const carta = (role, action, zone = 'diafise') => ({ type: 'action', role, action, zone });
const voto = (choice) => ({ type: 'pact', choice });
const encaixe = (piece, zone = 'diafise') => ({ type: 'build', piece, zone });

function sala(n, gameMode = 'construtor', mode = 't14', competitive = false) {
  const s = E.create({ seed: 373, gameMode, mode, competitive });
  for (let i = 0; i < n; i++) assert.equal(E.addPlayer(s, 'uid_privado_' + i, 'AlunoPrivado' + i), null);
  E.groupPlayers(s);
  E.begin(s);
  return s;
}
function conferir(s) {
  assert.deepEqual(E.invariant(s), []);
  const pub = E.publicView(s);
  // O JSON padrão transforma NaN e infinitos em null. Confira antes da conversão.
  const serialized = JSON.stringify(pub, (key, value) => {
    if (typeof value === 'number') assert.ok(Number.isFinite(value), key);
    return value;
  });
  assert.doesNotMatch(serialized, /AlunoPrivado|uid_privado_|"correct":|"why":|"question":/);
  for (const t of s.teams) {
    for (const value of Object.values({ ...E.score(t), ...E.measures(t) })) {
      if (typeof value === 'number') assert.ok(Number.isFinite(value));
    }
    assert.equal(t.history.length, s.round + Number(s.phase !== 'planning'));
    assert.equal(pub.teams[t.id].goals.length, 2);
    assert.equal(pub.teams[t.id].score.total, E.score(t).total);
  }
}

test('OSTEON oferece 13 percursos e quatro evidências distintas por missão', () => {
  for (const [gm, paths] of Object.entries(percursos))
    assert.deepEqual(
      E.availableFormats(gm)
        .map(([k]) => k)
        .sort(),
      Object.keys(paths).sort()
    );
  assert.equal(E.MISSIONS.length, 14);
  for (const m of E.MISSIONS) {
    assert.equal(new Set(m.q.map((q) => q[0])).size, 4, m.title);
    for (const [text, opts, key, why, hint] of m.q) {
      assert.ok(text && why && hint);
      assert.equal(new Set(opts).size, 3);
      assert.ok(Number.isInteger(key) && opts[key]);
    }
  }
  assert.throws(() => sala(4, 'arena'), /duas equipes/);
});

for (const [gm, paths] of Object.entries(percursos))
  for (const [mode, ids] of Object.entries(paths)) {
    for (const n of [12, 35])
      test('OSTEON ' + gm + ' ' + mode + ' · ' + n + ' alunos do sorteio ao fim', () => {
        const s = sala(n, gm, mode, true);
        assert.equal(s.total, ids.length);
        assert.equal(s.teams.length, n === 12 ? 3 : 9);
        assert.deepEqual(s.teams.flatMap((t) => t.members).sort(), Object.keys(s.players).sort());
        for (const [round, id] of ids.entries()) {
          assert.equal(s.phase, 'planning');
          assert.equal(E.missionId(s), id);
          const pub = E.publicView(s);
          assert.equal(pub.mission.title, E.MISSIONS[id].title);
          assert.equal(pub.count, n);
          for (const t of s.teams) {
            const len = t.members.length;
            assert.ok(len === 3 || len === 4);
            assert.equal(E.representative(t, s), t.members[round % len]);
            assert.equal(new Set(Object.values(t.assignment)).size, len);
            assert.equal(t.repairEligible, ids.includes(8));
            if (gm === 'arena' && n === 35) assert.equal(Boolean(t.division), round >= pub.cut);
            const { zone } = E.scenario(s);
            const cards = [
              'osteoid',
              'food',
              'load',
              t.fracture >= 0 && t.fracture < 3 ? 'repair' : 'ligament'
            ];
            for (const [i, r] of E.ROLES.entries()) {
              const uid = t.members[(i + round) % len];
              assert.equal(t.assignment[r.id], uid);
              aceitar(s, uid, carta(r.id, cards[i], zone));
            }
            for (const uid of t.members) {
              const q = E.questionFor(s, uid),
                [text, opts, key] = E.MISSIONS[id].q[q.k];
              const v = E.privateView(s, uid);
              assert.equal(v.room.mission.id, id);
              assert.equal(v.question.question, text);
              assert.equal(q.correct, key);
              assert.deepEqual(v.question.options.map((o) => o.id).sort(), [0, 1, 2]);
              for (const o of v.question.options) assert.equal(o.text, opts[o.id]);
              assert.ok(!('correct' in v.question) && !('why' in v.question));
              aceitar(s, uid, { type: 'answer', answer: key });
            }
            aceitar(s, t.rep, encaixe(round === 0 ? 'composite' : 'pass'));
            if (E.pactInfo(s, t)) aceitar(s, t.rep, voto('local'));
            assert.equal(E.readyCount(t, s).ready, true);
          }
          conferir(s);
          E.resolve(s);
          conferir(s);
          for (const t of s.teams) {
            assert.equal(t.history.at(-1).mission, id + 1);
            assert.equal(t.history.at(-1).title, E.MISSIONS[id].title);
            assert.equal(t.science.right, (round + 1) * t.members.length);
            assert.equal(t.science.total, t.science.right);
          }
          E.advance(s);
        }
        assert.equal(s.phase, 'finished');
        assert.equal(s.endReason, 'completed');
        conferir(s);
        assert.throws(() => E.resolve(s));
        assert.throws(() => E.advance(s));
      });
  }

test('RANKL respeita o modo, a autorização docente, o responsável, a chave, a divisão e o saldo', () => {
  const ataque = (target) => ({ ...carta('remodel', 'rival'), target });
  for (const gm of ['arena', 'construtor']) {
    const s = sala(12, gm, 't3', gm === 'construtor');
    assert.equal(s.competitive, false);
    recusar(s, s.teams[0].assignment.remodel, ataque(1));
  }
  const s = sala(35, 'arena', 't3', true);
  const a = s.teams[0],
    uid = a.assignment.remodel;
  assert.equal(a.attack, 1);
  assert.deepEqual(E.privateView(s, uid).teamData.rivals, [3, 6]);
  recusar(s, a.rep, ataque(3));
  for (const target of [0, 1, 99, '3', null]) recusar(s, uid, ataque(target));
  aceitar(s, uid, ataque(3));
  // A equipe 0 lidera sua chave pelos acertos, sem depender do saldo mineral do alvo.
  for (const id of a.members) aceitar(s, id, { type: 'answer', answer: E.questionFor(s, id).correct });
  assert.equal(a.attack, 1);
  E.resolve(s);
  assert.equal(a.attack, 0);
  assert.equal(s.teams[3].pressure, 1);
  E.advance(s);
  assert.notEqual(a.division, s.teams[3].division);
  assert.equal(a.division, s.teams[1].division);
  recusar(s, a.assignment.remodel, ataque(1));
  recusar(s, s.teams[3].assignment.remodel, ataque(0));
  aceitar(s, s.teams[1].assignment.remodel, ataque(0));
});

test('Conselho, privacidade, plano atômico, pausa, saída e reentrada', () => {
  const s = sala(12, 'construtor', 't3'),
    t = s.teams[0],
    uid = t.rep,
    mineral = t.assignment.mineral;
  const pedido = { type: 'request', to: 'mineral', want: 'kit' };
  aceitar(s, uid, pedido);
  recusar(s, uid, pedido);
  const resposta = { type: 'reply', id: 0, reply: 'accepted' };
  recusar(s, uid, resposta);
  aceitar(s, mineral, resposta);
  assert.equal(E.privateView(s, uid).teamData.requests[0].state, 'accepted');
  assert.doesNotMatch(
    JSON.stringify(E.privateView(s, s.teams[1].rep)),
    new RegExp(s.players[uid].name + '(?![0-9])')
  );
  recusar(s, mineral, { type: 'plan', commands: [carta('mineral', 'kit'), voto('network')] });
  assert.deepEqual(t.actions, {});
  s.paused = true;
  recusar(s, uid, voto('network'));
  assert.throws(() => E.resolve(s));
  s.paused = false;
  recusar(s, uid, { ...voto('network'), round: 1 });
  aceitar(s, uid, voto('network'));
  aceitar(s, uid, encaixe('matrix'));
  E.eject(s, uid);
  assert.equal(t.pact, null);
  assert.equal(t.build, null);
  assert.ok(!Object.values(t.assignment).includes(uid));
  recusar(s, uid, voto('local'));
  assert.ok(E.restore(s, uid));
  assert.equal(t.members.filter((x) => x === uid).length, 1);
  assert.equal(s.players[uid].team, t.id);
  E.resolve(s);
  assert.equal(t.history[0].requests[0].executed, false);
  conferir(s);
});

test('Pacto simultâneo calcula o quórum de dois terços, a recompensa e a alternativa', () => {
  for (const n of [12, 35])
    for (const alcancou of [false, true]) {
      const s = sala(n, 'construtor', 't3'),
        need = n === 12 ? 2 : 6,
        votes = need - Number(!alcancou);
      for (const t of s.teams) {
        assert.equal(E.pactInfo(s, t).need, need);
        assert.equal(E.readyCount(t, s).pact, false);
        recusar(s, t.rep, voto('invalido'));
        aceitar(s, t.rep, voto(t.id < votes ? 'network' : 'local'));
      }
      assert.doesNotMatch(JSON.stringify(E.publicView(s)), /"network"|"local"/);
      E.resolve(s);
      for (const t of s.teams) {
        assert.equal(t.deal.votes, votes);
        assert.equal(t.bonus, t.id < votes ? (alcancou ? 2 : 0) : 1);
        assert.equal(t.deal.alternative, t.id < votes ? 1 : 2);
      }
    }
});

test('Encaixe extra exige saldo, peça primária válida e materiais de cada etapa', () => {
  const s = E.solo(5, 't3'),
    rep = 'solo',
    plano = { ...encaixe('matrix'), extra: encaixe('mineralize') };
  recusar(s, rep, plano);
  assert.equal(E.pactInfo(s, s.teams[0]).virtual, true);
  aceitar(s, rep, voto('local'));
  E.resolve(s);
  E.advance(s);
  const t = s.teams[0];
  assert.equal(t.bonus, 1);
  recusar(s, rep, voto('local'));
  for (const extra of [encaixe('pass'), encaixe('matrix', 'desconhecida'), encaixe('inexistente')])
    recusar(s, rep, { ...plano, extra });
  recusar(s, rep, { ...plano, piece: 'pass' });
  const failingFirst = E.copy(s);
  aceitar(failingFirst, rep, { ...plano, piece: 'reinforce', zone: 'periosteo' });
  E.resolve(failingFirst);
  assert.equal(failingFirst.players.solo.feedback.build.first.ok, false);
  assert.equal(failingFirst.players.solo.feedback.build.second.ok, false);
  assert.equal(failingFirst.teams[0].bonus, 1);
  assert.equal(failingFirst.teams[0].kits, t.kits);
  const invalid = E.copy(s);
  aceitar(invalid, rep, { ...plano, piece: 'composite', extra: encaixe('composite') });
  E.resolve(invalid);
  assert.equal(invalid.players.solo.feedback.build.first.ok, true);
  assert.equal(invalid.players.solo.feedback.build.second.ok, false);
  assert.equal(invalid.teams[0].bonus, 1);
  const before = E.copy(t);
  const simulated = E.preview(E.privateView(s, rep).teamData, {}, plano);
  assert.equal(simulated.fit.ok, true);
  assert.deepEqual(t, before);
  aceitar(s, rep, plano);
  E.resolve(s);
  assert.deepEqual([t.osteoid, t.kits, t.bonus], [1, 0, 0]);
  assert.equal(t.zones.diafise.m, before.zones.diafise.m + 1);
  assert.equal(t.zones.diafise.h, before.zones.diafise.h + 1);
});

test('Alcalinização altera a fração livre e a falta de PTH limita a ativação renal e a conservação de Ca', () => {
  const s = E.solo(21, 'labMineral'),
    t = s.teams[0];
  assert.equal(t.ca, 8);
  assert.ok(E.ion(t) < 4);
  const matrix = E.measures(t).matrix;
  E.resolve(s);
  assert.equal(E.measures(t).matrix, matrix);
  E.advance(s);
  assert.equal(t.dvit, 1);
  aceitar(s, 'solo', carta('mineral', 'vit'));
  E.resolve(s);
  assert.equal(t.dvit, 2);
  E.advance(s);
  assert.equal(t.pthOff, true);
  for (const action of ['vit', 'renal']) {
    const copy = E.copy(s);
    aceitar(copy, 'solo', carta('mineral', action));
    E.resolve(copy);
    const after = copy.teams[0];
    assert.equal(after.actionResults.mineral.ok, false);
    assert.equal(after.dvit, 2);
    assert.equal(after.ca, t.ca - 2);
    assert.equal(after.p, t.p);
  }
});

test('OPG não substitui carga e a perda isolada não gera crédito de adaptação', () => {
  const s = E.solo(11, 't3');
  for (let i = 0; i < 2; i++) {
    E.resolve(s);
    E.advance(s);
  }
  const active = E.copy(s),
    before = E.measures(s.teams[0]);
  aceitar(s, 'solo', carta('remodel', 'opg'));
  aceitar(active, 'solo', carta('remodel', 'load'));
  E.resolve(s);
  E.resolve(active);
  assert.equal(E.measures(s.teams[0]).matrix, before.matrix - 1);
  assert.equal(E.measures(active.teams[0]).matrix, before.matrix);
  assert.equal(s.teams[0].adapt, 0);
  assert.equal(active.teams[0].adapt, 1);
});

test('Reparo exige perfusão, segue as fases e usa matriz e mineral no calo duro', () => {
  const s = E.solo(2, 'labRepair'),
    t = s.teams[0];
  E.resolve(s);
  E.advance(s);
  assert.equal(t.fracture, 0);
  const low = E.copy(s);
  aceitar(low, 'solo', carta('articular', 'repair'));
  E.resolve(low);
  assert.equal(low.teams[0].fracture, 0);
  aceitar(s, 'solo', carta('matriz', 'vascular'));
  for (let stage = 1; stage <= 3; stage++) {
    aceitar(s, 'solo', carta('articular', 'repair'));
    E.resolve(s);
    assert.equal(t.fracture, stage);
    assert.deepEqual([t.osteoid, t.kits], stage === 1 ? [2, 1] : [1, 0]);
    E.advance(s);
  }
});

test('Vitória requer metas, evidências, percurso completo e reparo quando aplicável', () => {
  const s = E.solo(22, 'lab1'),
    good = E.questionFor(s, 'solo').correct;
  const cards = [
    carta('matriz', 'marrow'),
    carta('mineral', 'renal'),
    carta('remodel', 'load'),
    carta('articular', 'ligament'),
    encaixe('composite')
  ];
  for (const answer of [good, 3]) {
    const attempt = E.copy(s);
    aceitar(attempt, 'solo', { type: 'plan', commands: [...cards, { type: 'answer', answer }] });
    E.resolve(attempt);
    E.advance(attempt);
    const t = attempt.teams[0];
    assert.equal(t.history[0].seal, true);
    assert.equal(E.victory(t), answer === good);
    assert.equal(attempt.players.solo.feedback.evidence.uncertain, answer === 3);
    if (answer === good) {
      for (const patch of [
        { history: [] },
        { history: [{ seal: false }] },
        { repairEligible: true, fracture: 2 }
      ])
        assert.equal(E.victory({ ...t, ...patch }), false);
    }
  }
});

test('Uma decisão alternativa reproduz a resolução completa sem alterar a rodada', () => {
  const s = E.solo(101, 't14');
  for (let i = 0; i < 14; i++) {
    const t = s.teams[0],
      z = E.scenario(s).zone;
    aceitar(s, 'solo', carta('matriz', 'marrow'));
    aceitar(s, 'solo', carta('mineral', 'food'));
    aceitar(s, 'solo', carta('remodel', E.missionId(s) === 5 ? 'load' : 'opg', z));
    aceitar(s, 'solo', carta('articular', t.fracture < 0 ? 'protect' : 'repair'));
    aceitar(s, 'solo', encaixe('matrix', z));
    if (E.pactInfo(s, t)) aceitar(s, 'solo', voto('network'));
    aceitar(s, 'solo', { type: 'answer', answer: 0 });
    const other = E.copy(s);
    aceitar(other, 'solo', carta('matriz', 'vascular'));
    E.resolve(s);
    E.resolve(other);
    const prior = JSON.stringify(s);
    const options = E.privateView(s, 'solo').feedback.alternatives;
    const prediction = options.find((o) => o.name === 'Canal vascular');
    assert.equal(prediction.goals, other.teams[0].history.at(-1).goals);
    assert.ok(options.some((o) => o.name.includes('Encaixe')));
    assert.ok(!JSON.stringify(E.publicView(s)).includes('alternatives'));
    assert.equal(JSON.stringify(s), prior);
    E.advance(s);
  }
});

test('Uma equipe individual obtém a mesma decisão do parceiro ao repetir a mesma situação', () => {
  const s = E.solo(55, 't3');
  const attempts = ['network', 'local', 'network'].map((choice) => {
    const a = E.copy(s);
    aceitar(a, 'solo', voto(choice));
    E.resolve(a);
    return a.teams[0].deal;
  });
  assert.equal(attempts[0].votes - 1, attempts[1].votes);
  assert.equal(attempts[0].alternative, attempts[1].reward);
  assert.equal(attempts[1].alternative, attempts[0].reward);
  assert.deepEqual(attempts[0], attempts[2]);
});

// O mesmo adaptador usado em produção, com a transação substituída por documentos locais.
// A simulação verifica a separação dos resultados. As regras reais continuam no servidor.
test('Uma leva de pedidos preserva planos válidos, rejeita os atrasados e ignora duplicatas', async () => {
  const adapter = html.slice(
    html.indexOf('    function setProjection('),
    html.indexOf('    async function identify()')
  );
  const s = sala(35);
  s.panelId = 'painel-ativo';
  const path = 'salas/OTABC';
  const docs = new Map([
    [path, { dono: 'professor', jogo: 'osteon' }],
    [path + '/kv/estado', { j: JSON.stringify(s) }]
  ]);
  const fs = {
    serverTimestamp: () => 123,
    async runTransaction(_, execute) {
      let write = false;
      return execute({
        async get(k) {
          assert.equal(write, false);
          return { exists: () => docs.has(k), data: () => docs.get(k) };
        },
        set(k, obj) {
          write = true;
          docs.set(k, obj);
        },
        delete(k) {
          write = true;
          docs.delete(k);
        },
        update(k, obj) {
          write = true;
          Object.assign(docs.get(k), obj);
        }
      });
    }
  };
  const mutate = Function(
    'E',
    'fs',
    'user',
    `
    const panelId = 'painel-ativo', GAME = 'osteon', db = {}, root = c => 'salas/' + c, ref = k => k, parse = JSON.parse;
    ${adapter}
    return mutate;
  `
  )(E, fs, () => ({ uid: 'professor' }));
  Object.keys(s.players).forEach((uid, i) => {
    docs.set(path + '/pedidos/' + i, {
      uid,
      command: { type: 'answer', answer: i % 3, round: i === 1 ? -1 : 0 }
    });
  });
  const act = (state, req) => ({ error: E.command(state, req.uid, req.command) });
  for (let i = 0; i < 35; i += 8) {
    await mutate(
      'OTABC',
      act,
      Array.from({ length: 8 }, (_, j) => String(i + j))
    );
  }
  const saved = JSON.parse(docs.get(path + '/kv/estado').j);
  assert.equal(saved.revision, 5);
  assert.equal(saved.teams.flatMap((t) => Object.keys(t.answers)).length, 34);
  assert.equal(await mutate('OTABC', act, ['0', '0']), null);
  for (let i = 0; i < 35; i++) {
    const answer = docs.get(path + '/respostas/' + i);
    assert.equal(answer.uid, 'uid_privado_' + i);
    assert.equal(answer.ok, i !== 1);
    assert.ok(!docs.has(path + '/pedidos/' + i));
  }
  assert.doesNotMatch(docs.get(path + '/pub/estado').j, /uid_privado|AlunoPrivado/);
  const next = await mutate('OTABC', (state) => {
    state.paused = true;
  });
  assert.equal(next.paused, true);
  assert.equal(next.revision, 6);
  // Outra aba retomou a sala. A anterior não pode confirmar mais pedidos.
  const novoPainel = { ...next, panelId: 'outro-painel' };
  docs.set(path + '/kv/estado', { j: JSON.stringify(novoPainel) });
  await assert.rejects(mutate('OTABC', () => {}), /retomada em outro painel/);
  assert.deepEqual(JSON.parse(docs.get(path + '/kv/estado').j), novoPainel);
});
