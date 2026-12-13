// Avaliação reproduzível de estratégias, sem conexão de rede ou dados de alunos.
// O gerador de números é determinístico. Não permite estimar a aprendizagem real.
const fs = require('node:fs');
const code = fs
  .readFileSync(require('node:path').join(__dirname, '../construa-o-osso/index.html'), 'utf8')
  .split('<script>')[1]
  .split('/* QR Code compacto')[0];
const game = {};
Function('module', code)(game);
const E = game.exports;
const ri = (n) => Math.floor(rand() * n);
let g = 148798;
const rand = () => {
  g ^= g << 13;
  g ^= g >>> 17;
  g ^= g << 5;
  return (g >>> 0) / 4294967296;
};
const Z = E.ZONES.map((z) => z.id);
const pick = (a) => a[ri(a.length)];
// Política sensível ao estado. Antes da fratura reserva material para o calo duro.
// Os dois grupos usam o mesmo voto e apenas o encaixe principal, sem bônus de pesquisa.
function decide(s, t, random) {
  const m = E.missionId(s),
    zone = E.scenario(s).zone,
    j = t.joint;
  const danger = t.zones[zone].d ? zone : Z.find((z) => t.zones[z].d);
  const next = Z.find((z) => t.zones[z].h < t.zones[z].m),
    open = Z.find((z, i) => t.zones[z].m < E.ZONES[i].cap);
  const ma =
    t.vascular < 2
      ? 'vascular'
      : t.plateOpen && t.plate < 3
        ? 'growth'
        : t.osteoid < 2
          ? 'osteoid'
          : t.marrow < 4
            ? 'marrow'
            : t.vascular < 4
              ? 'vascular'
              : 'osteoid';
  const reserve =
    t.repairEligible &&
    [8, 9].some((x) => s.missionIds.slice(s.round, s.round + 2).includes(x)) &&
    t.fracture < 2;
  const mi =
    reserve && t.kits === 0 && t.p >= 1
      ? 'kit'
      : t.ca < 8
        ? 'food'
        : m === 7
          ? 'vit'
          : !t.kits && t.p >= 2
            ? 'kit'
            : t.ca <= 8
              ? 'renal'
              : t.dvit < 3
                ? 'vit'
                : 'kit';
  const rem = t.pressure ? 'opg' : t.plateOpen && t.plate < 3 ? 'unload' : 'load';
  const art =
    t.fracture >= 0 && t.fracture < 3
      ? 'repair'
      : j.ligament < 4
        ? 'ligament'
        : !t.jointReserve && t.jointDemand
          ? 'protect'
          : j.cartilage < 4
            ? 'cartilage'
            : j.synovia < 4
              ? 'synovia'
              : 'protect';
  const kit =
    t.kits + (mi === 'kit' ? Math.min(2, t.p, t.ca) : 0) - (art === 'repair' && t.fracture === 1 ? 1 : 0);
  const actions = [ma, mi, rem, art].map((a, i) => ({
    type: 'action',
    role: E.ROLES[i].id,
    action: random ? pick(E.ACTIONS[E.ROLES[i].id].filter((a) => a[0] !== 'rival'))[0] : a,
    zone: random ? pick(Z) : zone,
  }));
  let piece =
    kit > 0 && danger
      ? 'reinforce'
      : open
        ? kit > 0
          ? 'composite'
          : 'matrix'
        : next && kit > 0
          ? 'mineralize'
          : 'pass';
  if (reserve && t.fracture < 1) piece = 'pass';
  let z = danger && kit > 0 ? danger : open || next || zone;
  if (m === 0) z = 'diafise';
  return [
    ...actions,
    { type: 'build', piece: random ? pick(E.BUILD)[0] : piece, zone: random ? pick(Z) : z },
  ];
}
function run(n, mode, seed, random, answer) {
  const s = E.create({ mode, gameMode: 'construtor', seed });
  for (let i = 0; i < n; i++) E.addPlayer(s, 'studentn' + i, 'nome' + i, '🐬');
  E.groupPlayers(s);
  E.begin(s);
  let err;
  while (s.phase !== 'finished') {
    for (let t of s.teams) {
      for (let c of decide(s, t, random)) {
        err = E.command(s, c.role ? t.assignment[c.role] : t.rep, { ...c, round: s.round });
        if (err) throw Error(err);
      }
      if (E.pactInfo(s, t)) {
        err = E.command(s, t.rep, { type: 'pact', round: s.round, choice: 'network' });
        if (err) throw Error(err);
      }
      for (let id of t.members) {
        let valid = E.questionFor(s, id).correct;
        err = E.command(s, id, {
          type: 'answer',
          answer: answer === 1 ? valid : answer === 0 ? (valid + 1) % 3 : ri(3),
          round: s.round,
        });
        if (err) throw Error(err);
      }
    }
    E.resolve(s);
    E.advance(s);
  }
  const t = s.teams[0];
  return {
    won: E.victory(t),
    sc: E.score(t).total,
    goals: t.goalsMet,
    bytes: Buffer.byteLength(JSON.stringify(s)),
    seal: t.history.filter((h) => h.seal).length,
  };
}
console.log('Teste de capacidade com 48 participantes', run(48, 't14', 1337, false, 1));
for (let [style, answer, n] of [
  [true, -1, 2000],
  [false, 0, 100],
  [false, 1, 100],
]) {
  const results = Array.from({ length: n }, (_, i) => run(3, 't14', 1188 + i, style, answer));
  console.log({
    estrategia: style ? 'sorteio' : 'adaptada',
    respostas: answer === 0 ? 'incorretas' : answer === 1 ? 'corretas' : 'sorteio',
    partidas: n,
    vitorias: results.filter((r) => r.won).length,
    pontuacaoMedia: (results.reduce((a, b) => a + b.sc, 0) / n).toFixed(2),
    selosMedios: (results.reduce((a, b) => a + b.seal, 0) / n).toFixed(3),
  });
}
