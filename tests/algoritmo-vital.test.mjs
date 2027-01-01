// Algoritmo Vital · testes do motor fisiológico, das salas e das regras de execução.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";

const base = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "algoritmo-vital");
for (const f of ["motor/fisiologia.js", "motor/execucao.js", "salas.js"]) vm.runInThisContext(fs.readFileSync(path.join(base, f), "utf8"), { filename: f });
const F = globalThis.AV_FISIO, E = globalThis.AV_EXEC, SALAS = globalThis.AV_SALAS;
const perto = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} (esperado ${b} ± ${tol})`);
const sala = id => SALAS.find(s => s.id === id);
const P = (p, v) => ({ p, i: E.PECAS[p].vals.indexOf(v) });

test("repouso: valores de referência de livro", () => {
  const S = F.inicio(), L = F.passo(S, { modo: "rep" }, 1);
  perto(L.DC, 4.9, 0.2, "débito cardíaco (L/min)");
  perto(L.PAM, 91, 4, "pressão arterial média (mmHg)");
  perto(L.VA, 4.2, 0.01, "ventilação alveolar (L/min)");
  perto(L.PaCO2, 40.4, 1, "PaCO2 (mmHg)");
  perto(L.PaO2, 95, 6, "PaO2 (mmHg)");
  perto(L.Sa, 97, 1.5, "saturação (%)");
  perto(L.pH, 7.4, 0.02, "pH");
  perto(L.Na, 140, 0.2, "sódio (mmol/L)");
  perto(L.T, 37, 0.02, "temperatura em repouso fica estável (°C)");
});

test("equações centrais", () => {
  // ventilação alveolar = FR × (VC − espaço morto): mesmo volume-minuto, alvéolo diferente
  const a = F.inicio({ FR: 12, VC: 0.5 }), b = F.inicio({ FR: 20, VC: 0.3 });
  const La = F.passo(a, { modo: "rep" }, 1), Lb = F.passo(b, { modo: "rep" }, 1);
  perto(La.VE, 6, 1e-9, "VE A"); perto(Lb.VE, 6, 1e-9, "VE B");
  perto(La.VA, 4.2, 1e-9, "VA A"); perto(Lb.VA, 3.0, 1e-9, "VA B");
  // curva de dissociação (Severinghaus): P50 perto de 26,9 mmHg
  perto(F.saturacao(26.9) * 100, 50, 1.5, "saturação na P50");
  perto(F.saturacao(60) * 100, 90.5, 1.5, "saturação em 60 mmHg");
  // Poiseuille: apertar arteríolas sobe a pressão com o mesmo débito
  const c = F.inicio(), d = F.inicio({ vaso: 2 });
  assert.ok(F.passo(d, { modo: "rep" }, 1).PAM > F.passo(c, { modo: "rep" }, 1).PAM + 8);
  // Frank-Starling: menos sangue, menor volume sistólico
  const e = F.inicio(); e.sangrou = 1;
  assert.ok(F.passo(e, { modo: "rep" }, 1).VS < 40);
});

test("direções fisiológicas", () => {
  // altitude derruba a saturação; hiperventilar recupera parte
  const alto = F.inicio(); let L; for (let i = 0; i < 6; i++) L = F.passo(alto, { modo: "rep", PB: 568 }, 1);
  assert.ok(L.Sa < 88, "saturação cai na altitude: " + L.Sa);
  const hiper = F.inicio({ FR: 16, VC: 0.8 }); let H; for (let i = 0; i < 6; i++) H = F.passo(hiper, { modo: "rep", PB: 568 }, 1);
  assert.ok(H.Sa > L.Sa + 3 && H.PaCO2 < 35, "hiperventilar sobe a saturação e baixa a PaCO2");
  // parar em pé depois do esforço derruba a pressão; caminhar segura
  const fim = modo => { const S = F.inicio({ FC: 180, contr: 1.45, vaso: 2 }); for (let i = 0; i < 3; i++) F.passo(S, { modo: "exe", VO2: 2.4, respAuto: true }, 2); S.FC = 120; S.contr = 1; S.vaso = 0; if (modo !== "pe") S.modo = modo; return F.passo(S, { modo: "pe", respAuto: true }, 2).PAM; };
  assert.ok(fim("pe") < 60, "parado em pé desmaia: " + fim("pe"));
  assert.ok(fim("cam") > 60 && fim("rep") > 60, "caminhar ou deitar segura a pressão");
  // suor sem sangue na pele não tira calor; os dois juntos tiram
  const calor = extra => { const S = F.inicio(Object.assign({ FC: 170, contr: 1.3, vaso: 2 }, extra)); let R; for (let i = 0; i < 3; i++) R = F.passo(S, { modo: "exe", VO2: 1.8, Tamb: 34, evapMax: 34, respAuto: true }, 10); return R.T; };
  assert.ok(calor({ suor: 1.5 }) > 39.8, "só suor não resolve");
  assert.ok(calor({ suor: 1.5, pele: 2 }) < 39.3, "pele e suor juntos resolvem");
  // sódio: sem beber sobe; só água em excesso derruba
  const na = bebe => { const S = F.inicio(); let R; for (let i = 0; i < 8; i++) { if (bebe) S.estomago += bebe; R = F.passo(S, { modo: "exe", VO2: 1.3, naSuor: 85, respAuto: true, cardioAuto: true, set: { suor: 1.1 } }, 30); } return R; };
  assert.ok(na(0).Na > 145 && na(0).desid > 4);
  assert.ok(na(0.6).Na < 135, "só água dilui o sódio: " + na(0.6).Na);
});

test("todas as salas e variantes: há saída, o vazio falha e os atalhos não passam", () => {
  let semente = 42; const rnd = () => (semente = (semente * 1664525 + 1013904223) >>> 0) / 4294967296;
  for (const s of SALAS) {
    assert.equal(s.variantes.length, 3, s.id + ": três variantes");
    const ops = [null]; for (const p of s.pecas) E.PECAS[p].vals.forEach((_, i) => ops.push({ p, i }));
    for (const [vi, v] of s.variantes.entries()) {
      assert.equal(v.amb.length, s.passos); assert.equal(v.eventos.length, s.passos);
      const vazio = E.rodar(s, v, Array(s.passos).fill(null));
      assert.equal(vazio.ok, false, `${s.id} v${vi}: sem resposta o organismo não passa`);
      assert.ok(vazio.texto && vazio.texto.length > 20);
      const atalhos = [];
      for (const p of s.pecas) { const n = E.PECAS[p].vals.length - 1; atalhos.push(Array(s.passos).fill({ p, i: n }), Array(s.passos).fill({ p, i: E.PECAS[p].pad }), Array(s.passos).fill({ p, i: 0 })); }
      atalhos.push(Array.from({ length: s.passos }, (_, t) => { const p = s.pecas[t % s.pecas.length]; return { p, i: E.PECAS[p].vals.length - 1 }; }));
      atalhos.push(Array.from({ length: s.passos }, (_, t) => { const p = s.pecas[t % s.pecas.length]; return { p, i: E.PECAS[p].pad }; }));
      for (const a of atalhos) assert.equal(E.rodar(s, v, a).ok, false, `${s.id} v${vi}: atalho passou`);
      let sol = 0, mestre = 0; const N = 60000;
      for (let k = 0; k < N; k++) { const pl = Array.from({ length: s.passos }, () => ops[Math.floor(rnd() * ops.length)]); const r = E.rodar(s, v, pl); if (r.ok) { sol++; if (r.mestre) mestre++; } }
      assert.ok(sol >= 10, `${s.id} v${vi}: existem várias saídas (${sol} em ${N} sorteios)`);
      assert.ok(sol / N < 0.12, `${s.id} v${vi}: não abre no chute (${(sol / N * 100).toFixed(1)}%)`);
      assert.ok(mestre >= 1, `${s.id} v${vi}: a marca de mestre é alcançável`);
      assert.ok(mestre < sol, `${s.id} v${vi}: a marca de mestre pede mais que abrir`);
    }
  }
});

test("planos de referência abrem cada sala (conteúdo → resultado)", () => {
  const casos = {
    folego: [P("vc", 1.2), P("fr", 16), P("vc", 1.6), P("fr", 20), null],
    pressao: [P("veno", 2), P("fc", 100), P("contr", 1.3), P("veno", 3), P("fc", 120), null],
    calor: [P("fc", 180), P("pele", 2), P("suor", 1.5), P("agua", 600), P("agua", 400), null],
    sal: [P("iso", 600), P("iso", 600), P("iso", 600), P("iso", 600), P("iso", 600), P("sal", 1.5), P("iso", 600), null],
    altitude: [P("vc", 0.8), P("fr", 16), P("vc", 1.2), P("fr", 20), P("fc", 140), P("vc", 1.6)],
    prova: [P("fc", 140), P("contr", 1.3), P("fc", 160), P("contr", 1.45), P("fc", 180), null, P("calma", "cam"), null]
  };
  for (const s of SALAS) { const r = E.rodar(s, s.variantes[0], casos[s.id]); assert.ok(r.ok, `${s.id}: ${r.ok ? "" : "passo " + (r.passo + 1) + " · " + r.texto}`); assert.ok(E.chegada(s, r).length > 10); }
});

test("regras de execução", () => {
  const s = sala("pressao"), v = s.variantes[0];
  // a peça vale dali para a frente; passo vazio mantém
  const r = E.rodar(s, v, [P("fc", 100), null, null, null, null, null]);
  assert.ok(r.hist.every(L => L.FC === 100));
  // falha para no passo e conta a consequência com o número
  const f = E.rodar(s, v, Array(6).fill(null));
  assert.equal(f.ok, false); assert.equal(f.limite, "pamBaixa"); assert.equal(f.hist.length, f.passo + 1);
  assert.match(f.texto, /^a pressão arterial a níveis críticos: \d+ mmHg/);
  // pressão mais alta sangra mais
  const alto = E.rodar(s, v, [P("vaso", 2), null, null, null, null, null]);
  assert.ok(alto.hist[1].sangrou > f.hist[1].sangrou, "no passo seguinte, quem está com a pressão mais alta perdeu mais sangue");
  // peças "na hora" não ficam valendo
  const sl = sala("sal"), a = E.rodar(sl, sl.variantes[0], [P("agua", 600), null, null, null, null, null, null, null]);
  assert.ok(a.hist[0].estomago < 0.01 && a.hist[1].desid > a.hist[0].desid);
  // comparação de planos
  assert.ok(E.igual([P("fc", 100), null], [P("fc", 100), null])); assert.ok(!E.igual([P("fc", 100), null], [P("fc", 120), null])); assert.ok(!E.igual([null, null], [P("fc", 100), null]));
  // todo limite e toda meta citados nas salas existem e têm texto
  for (const x of SALAS) { for (const l of x.limites) assert.ok(E.LIMITES[l], l); for (const m of x.metas.concat(x.mestre)) assert.ok(E.METAS[typeof m === "string" ? m : m[0]], String(m)); for (const k of x.leituras) assert.ok(x.leituras.length && typeof k === "string"); for (const p of x.pecas) assert.ok(E.PECAS[p].faz && E.PECAS[p].mini); assert.equal(x.pistas.length, 2); }
  // resultados sempre finitos
  for (const x of SALAS) for (const vv of x.variantes) { const rr = E.rodar(x, vv, x.pecas.slice(0, x.passos).map(p => ({ p, i: E.PECAS[p].vals.length - 1 })).concat(Array(x.passos).fill(null)).slice(0, x.passos)); for (const L of rr.hist) for (const k of ["PAM", "PaCO2", "Sa", "pH", "La", "T", "Na", "desid"]) assert.ok(Number.isFinite(L[k]), x.id + " " + k); }
});

test("frases de consequência encaixam depois de 'Sua decisão levou'", () => {
  const L = { PAM: 52, visc: 0.4, PaCO2: 55, pH: 7.25, Sa: 70, PaO2: 38, La: 11, T: 40.2, desid: 4.2, Na: 128, estomago: 0.95, VE: 160 };
  for (const [k, lim] of Object.entries(E.LIMITES)) {
    const t = lim.txt(Object.assign({}, L, k === "naAlto" ? { Na: 152 } : {}, k === "ganhou" ? { desid: -0.5 } : {}, k === "co2Baixo" ? { PaCO2: 22, pH: 7.62 } : {}, k === "pamAlta" ? { PAM: 170 } : {}));
    assert.match(t, /^(a|o) /, k + ": começa pelo que foi levado"); assert.match(t, /\d/, k + ": traz o número"); assert.match(t, /\.$/, k + ": termina com ponto");
  }
});
