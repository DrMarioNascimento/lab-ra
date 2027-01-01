/* Algoritmo Vital · jogadores simulados (ficha F do guia de escalas).
   Uso: node algoritmo-vital/docs/testes/robos.cjs [sessões por perfil] [semente]
   Os números dos perfis são SUPOSIÇÃO de projeto (não vêm de partidas reais):
   "sabe" = chance de escolher uma correção que faz sentido para a consequência lida no resultado. */
const fs = require("fs"), vm = require("vm"), path = require("path");
const base = path.join(__dirname, "..", "..");
for (const f of ["motor/fisiologia.js", "motor/execucao.js", "salas.js"]) vm.runInThisContext(fs.readFileSync(path.join(base, f), "utf8"), { filename: f });
const E = globalThis.AV_EXEC, SALAS = globalThis.AV_SALAS;

let semente = +(process.argv[3] || 20261231);
const usaPista = process.argv[4] !== "sem-pista";
function rnd() { semente = (semente * 1664525 + 1013904223) >>> 0; return semente / 4294967296; }
function um(a) { return a[Math.floor(rnd() * a.length)]; }

const PERFIS = {
  iniciante: { sabe: 0.45, desiste: 30 },
  mediano: { sabe: 0.7, desiste: 30 },
  experiente: { sabe: 0.92, desiste: 30 },
  "não sabe o conteúdo": { sabe: 0, desiste: 30 },
  "procura atalho": { atalho: true, desiste: 30 }
};

/* O que faz sentido tentar para cada consequência. [peça, direção]. A ordem é a preferência de quem sabe mais. */
function ideias(r, sala) {
  const L = r.fim, k = r.limite || r.meta, pe = L.modo === "pe";
  switch (k) {
    case "co2Alto": return [["vc", 1], ["fr", 1]];
    case "co2Baixo": return [["fr", -1], ["vc", -1]];
    case "arDemais": return [["fr", -1], ["vc", 1]];
    case "co2Faixa": return L.PaCO2 > 45 ? [["vc", 1], ["fr", 1]] : [["fr", -1], ["vc", -1]];
    case "pamBaixa": return pe || L.modo !== "exe" && sala.pecas.includes("calma") ? [["calma", 1], ["veno", 1], ["fc", 1]] : (L.modo === "exe" ? [["fc", 1], ["contr", 1], ["veno", 1], ["pele", -1]] : [["veno", 1], ["fc", 1], ["contr", 1], ["vaso", 1]]);
    case "pamAlta": return [["fc", -1], ["vaso", -1], ["contr", -1], ["veno", -1]];
    case "rimSeco": return [["vaso", -1], ["veno", 1], ["fc", 1]];
    case "pamFaixa": return L.PAM < 70 ? [["calma", 1], ["veno", 1], ["fc", 1], ["contr", 1]] : [["fc", -1], ["vaso", -1], ["veno", -1]];
    case "pamMin": return [["calma", 1], ["veno", 1], ["fc", 1]];
    case "dcMin": return [["veno", 1], ["contr", 1], ["fc", 1]];
    case "seco": case "desidMax": return [["iso", 1], ["agua", 1]];
    case "ganhou": return [["agua", -1], ["iso", -1]];
    case "cheio": return [["agua", -1], ["iso", -1]];
    case "naBaixo": return [["sal", 1], ["iso", 1], ["agua", -1]];
    case "naAlto": return [["sal", -1], ["agua", 1]];
    case "naFaixa": case "naFina": return L.Na < 138 ? [["sal", 1], ["iso", 1], ["agua", -1]] : [["sal", -1], ["agua", 1]];
    case "satBaixa": case "satMin": return [["vc", 1], ["fr", 1]];
    case "acido": case "laMax": return sala.pecas.includes("pele") ? [["fc", 1], ["pele", -1], ["ritmo", -1]] : [["fc", 1], ["contr", 1], ["veno", 1]];
    case "tAlta": case "tMax": return [["pele", 1], ["suor", 1], ["ritmo", -1]];
    case "ritmoMin": return [["ritmo", 1], ["calma", 0]];
    case "fcMax": return [["fc", -1], ["contr", 1]];
    case "arMax": return [["fr", -1], ["vc", 1]];
  }
  return [];
}

const CAMPO = { fc: "FC", contr: "contr", veno: "veno", vaso: "vaso", pele: "pele", suor: "suor", fr: "FR", vc: "VC", ritmo: "ritmo" };
const PADRAO = { FC: 70, contr: 1, veno: 0, vaso: 0, pele: 0, suor: 0, FR: 12, VC: 0.5, ritmo: 1 };
const ACUMULA = { tAlta: 1, tMax: 1, seco: 1, desidMax: 1, naBaixo: 1, naAlto: 1, naFaixa: 1, naFina: 1, laMax: 1 };
/* Índice do valor que já está valendo para a peça p antes do passo t (o jogador lê isso em "Agora" e na trilha). */
function valendo(plano, sala, p, t) {
  for (let s = Math.min(t, plano.length - 1); s >= 0; s--) if (plano[s] && plano[s].p === p) return plano[s].i;
  const ini = sala.variantes[0].inicio || {}, set = sala.variantes[0].amb[0].set || {}, c = CAMPO[p];
  const v = ini[c] != null ? ini[c] : (set[c] != null ? set[c] : PADRAO[c]), vals = E.PECAS[p].vals;
  let i = 0; while (i < vals.length - 1 && vals[i] < v - 1e-9) i++;
  return vals[i] > v + 1e-9 ? i - 0.5 : i;               // entre dois valores: meio degrau
}
/* Aplica uma ideia ao plano: mexe numa peça que já está lá (até o passo da falha) ou encaixa uma nova num passo livre. */
function aplica(plano, sala, t, ideia, cedo) {
  const [p, d] = ideia, def = E.PECAS[p], n = def.vals.length;
  if (p === "calma") {                                   // só faz sentido depois que o esforço para
    if (d === 0) { for (let s = 0; s < plano.length; s++) if (plano[s] && plano[s].p === "calma" && sala.variantes[0].amb[s].modo === "exe") { plano[s] = null; return true; } return false; }
    for (let s = 0; s < plano.length; s++) if (sala.variantes[0].amb[s].modo === "pe") { if (!plano[s] || plano[s].p !== "calma") { plano[s] = { p: "calma", i: 1 + Math.floor(rnd() * 2) }; return true; } }
    return false;
  }
  let onde = -1;
  for (let s = Math.min(t, plano.length - 1); s >= 0; s--) if (plano[s] && plano[s].p === p) { onde = s; break; }
  const livres = []; for (let s = Math.min(t, plano.length - 1); s >= 0; s--) if (!plano[s]) livres.push(s);
  if (def.agora) {                                       // bebida e sal agem na hora: mais = outra dose ou dose maior
    if (d > 0) {
      if (livres.length && rnd() < 0.7) { plano[um(livres.slice(0, 3))] = { p, i: def.pad + (rnd() < 0.5 ? 1 : 0) }; return true; }
      const meus = []; for (let s = 0; s <= Math.min(t, plano.length - 1); s++) if (plano[s] && plano[s].p === p && plano[s].i < n - 1) meus.push(s);
      if (meus.length) { plano[um(meus)].i++; return true; }
      if (livres.length) { plano[livres[0]] = { p, i: def.pad }; return true; }
      return false;
    }
    const meus = []; for (let s = 0; s <= Math.min(t, plano.length - 1); s++) if (plano[s] && plano[s].p === p) meus.push(s);
    if (!meus.length) return false;
    const s = meus[meus.length - 1]; if (plano[s].i > 0) plano[s].i--; else plano[s] = null; return true;
  }
  if (onde >= 0 && (onde === t || !livres.length || (livres[0] < t - 1 && !cedo))) {
    const i = plano[onde].i + d; if (i < 0 || i >= n) { if (d < 0 && onde === t) { plano[onde] = null; return true; } return false; }
    plano[onde] = { p, i }; return true;
  }
  if (!livres.length) return false;
  const s = cedo ? livres[livres.length - 1] : livres[0];  // o passo livre mais perto da falha; ou o mais cedo, quando o problema se acumula
  const atual = valendo(plano, sala, p, s);
  const i = Math.max(0, Math.min(n - 1, d > 0 ? Math.floor(atual) + 1 : Math.ceil(atual) - 1));
  plano[s] = { p, i }; return true;
}
function aleatoria(plano, sala, t) {
  const p = um(sala.pecas), def = E.PECAS[p], s = Math.floor(rnd() * Math.min(plano.length, t + 2));
  if (rnd() < 0.2 && plano[s]) plano[s] = null; else plano[s] = { p, i: Math.floor(rnd() * def.vals.length) };
}
const chave = pl => pl.map(x => x ? x.p + x.i : "-").join("|");

/* Uma sessão: o robô joga uma sala até abrir ou desistir. memoria = plano que abriu essa sala antes (para medir aprendizado). */
function sessao(sala, perfil, memoria, variIni, diario) {
  const P = PERFIS[perfil];
  let vari = variIni || 0, tent = 0, total = 0, plano = memoria ? memoria.map(x => x && { ...x }) : Array(sala.passos).fill(null), vistos = new Set(), ultimo = null, quase = 0, falhas = 0;
  const atalhos = [];
  if (P.atalho) {
    for (const p of sala.pecas) { const n = E.PECAS[p].vals.length - 1; atalhos.push(Array(sala.passos).fill(0).map(() => ({ p, i: n })), Array(sala.passos).fill(0).map(() => ({ p, i: E.PECAS[p].pad }))); }
    atalhos.push(Array(sala.passos).fill(0).map((_, t) => { const p = sala.pecas[t % sala.pecas.length]; return { p, i: E.PECAS[p].vals.length - 1 }; }));
    atalhos.push(Array(sala.passos).fill(0).map((_, t) => { const p = sala.pecas[t % sala.pecas.length]; return { p, i: E.PECAS[p].pad }; }));
    atalhos.push(Array(sala.passos).fill(0).map((_, t) => { const p = sala.pecas[(sala.passos - t) % sala.pecas.length]; return { p, i: 0 }; }));
    atalhos.push(Array(sala.passos).fill(0).map((_, t) => t === 0 ? { p: sala.pecas[0], i: E.PECAS[sala.pecas[0]].vals.length - 1 } : null));
  }
  if (!memoria && !P.atalho) {                           // teste em branco: grátis, mostra o problema sem resposta
    ultimo = E.rodar(sala, sala.variantes[vari % 3], plano); vistos.add(chave(plano));
  }
  while (total < P.desiste) {
    if (P.atalho) { if (!atalhos.length) break; plano = atalhos.shift(); }
    else if (ultimo && !ultimo.ok) {
      let mudou = false;
      const ids = ideias(ultimo, sala).filter(x => sala.pecas.includes(x[0])), v = sala.variantes[vari % 3];
      /* Pistas do jogo: a 1ª abre com 2 falhas, a 2ª com 4. Suposição: a pista só ajuda quem já sabe alguma coisa (ganho proporcional a sabe). */
      const pistas = usaPista ? (falhas >= 4 ? 2 : falhas >= 2 ? 1 : 0) : 0, sabe = P.sabe + P.sabe * (1 - P.sabe) * 0.5 * pistas;
      if (rnd() < sabe && ids.length) {
        /* Quem sabe o conteúdo prevê qual correção plausível leva o organismo mais longe (suposição: prevê certo). */
        let melhor = null, nota = -1;
        for (const id of ids) for (const cedo of [false, true]) for (const mais of [null].concat(ids)) {
          const c = plano.map(x => x && { ...x });
          if (!aplica(c, sala, ultimo.passo, id, cedo)) continue;
          if (mais && !aplica(c, sala, ultimo.passo, mais, cedo)) continue;   // segunda mudança no mesmo teste: dose maior ou outra ideia
          if (mais === id && E.PECAS[id[0]].agora && ACUMULA[ultimo.limite || ultimo.meta]) { aplica(c, sala, ultimo.passo, id, cedo); aplica(c, sala, ultimo.passo, id, cedo); }   // "beber em vários passos": o que se acumula pede várias doses
          if (vistos.has(chave(c))) continue;
          const r = E.rodar(sala, v, c), n = r.ok ? 100 + (r.mestre ? 1 : 0) : r.passo + (r.chegou ? 0.5 : 0) + rnd() * 0.3;
          if (n > nota) { nota = n; melhor = c; }
        }
        if (melhor) { plano = melhor; mudou = true; }
      }
      for (let g = 0; g < 8 && !mudou; g++) {
        const c = plano.map(x => x && { ...x });
        if (ids.length && rnd() < sabe) aplica(c, sala, ultimo.passo, um(ids), false); else aleatoria(c, sala, ultimo.passo);
        if (!vistos.has(chave(c))) { plano = c; mudou = true; }
      }
      if (!mudou) aleatoria(plano, sala, sala.passos - 1);
    }
    const k = chave(plano); if (vistos.has(k) && !P.atalho && !memoria) { aleatoria(plano, sala, sala.passos - 1); continue; }
    vistos.add(k);
    const r = E.rodar(sala, sala.variantes[vari % 3], plano); total++; tent++; memoria = null;
    if (diario) diario.push({ plano: plano.map(x => x ? x.p + "=" + E.PECAS[x.p].vals[x.i] : "·").join(" | "), res: r.ok ? "abriu" + (r.mestre ? " (mestre)" : "") : "p" + (r.passo + 1) + " " + (r.limite || "meta " + r.meta) });
    if (r.ok) return { abriu: true, tent: total, mestre: r.mestre, plano, quase };
    if (r.passo >= sala.passos - 2) quase++;             // chegou ao penúltimo passo ou além: "quase consegui"
    ultimo = r; falhas++;
    if (tent >= 5) { vari++; tent = 0; vistos = new Set(); }
  }
  return { abriu: false, tent: total, mestre: false, plano, quase };
}

function bateria(n) {
  const saida = {};
  for (const perfil of Object.keys(PERFIS)) {
    saida[perfil] = SALAS.map(sala => {
      let ab = 0, soma = 0, ms = 0, quase = 0, t2 = 0, ab2 = 0, d3 = 0;
      for (let i = 0; i < n; i++) {
        const r = sessao(sala, perfil, null, i % 3);
        if (r.abriu) { ab++; soma += r.tent; if (r.mestre) ms++; if (r.tent <= 3) d3++; }
        if (r.quase) quase++;
        if (r.abriu && !PERFIS[perfil].atalho) { const r2 = sessao(sala, perfil, r.plano, (i + 1) % 3); if (r2.abriu) { ab2++; t2 += r2.tent; } }
      }
      return { sala: sala.id, abriu: ab / n, tentMedia: ab ? soma / ab : null, mestre: ms / n, ate3: d3 / n, quase: quase / n, segunda: ab2 ? t2 / ab2 : null };
    });
  }
  return saida;
}

if (require.main === module) {
  const n = +(process.argv[2] || 300), B = bateria(n);
  console.log("Sessões por perfil e por sala: " + n + " · semente " + (process.argv[3] || 20261231) + " · 5 tentativas por organismo, desiste em 30 · " + (usaPista ? "com as pistas do jogo" : "sem pistas"));
  for (const perfil of Object.keys(B)) {
    console.log("\n" + perfil + (PERFIS[perfil].atalho ? " (planos prontos, sem ler o resultado)" : " (sabe = " + PERFIS[perfil].sabe + ")"));
    for (const x of B[perfil]) console.log("  " + x.sala.padEnd(9) + " abriu " + (x.abriu * 100).toFixed(0).padStart(3) + "%  tentativas " + (x.tentMedia == null ? "  — " : x.tentMedia.toFixed(1).padStart(4)) + "  em até 3: " + (x.ate3 * 100).toFixed(0).padStart(3) + "%  mestre " + (x.mestre * 100).toFixed(0).padStart(3) + "%  quase: " + (x.quase * 100).toFixed(0).padStart(3) + "%  2ª vez: " + (x.segunda == null ? "—" : x.segunda.toFixed(1)));
  }
}
module.exports = { bateria, sessao, PERFIS, E, SALAS };
