import { confronto, carregarRegistros } from "./registros.js";

export async function iniciar({ cenario, FOTOS, estadoInicial, reduzir, papelById,
  renderTelao, renderAluno, acaoAluno, novoLocal, renderProfessor, acaoProfessor,
  montar, setPath, passoBot, NOMES }) {
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
let st = estadoInicial();
const subs = new Set();
let agendado = false;
function dispatch(a) {
  st = reduzir(st, a);
  if (!agendado) { agendado = true; requestAnimationFrame(() => { agendado = false; subs.forEach((f) => f()); }); }
}

const app = document.getElementById("app");
// Na entrada, escolher o cenário: Academia (esta pasta) ou Escola (pasta angulos-licenciatura).
if (cenario === "acad" && new URLSearchParams(location.search).get("cena") !== "academia") {
  app.innerHTML = `<div class="col" style="align-items:center;justify-content:center;min-height:70vh;gap:18px;text-align:center">
    <b style="font-size:24px">Onde acontece a cena?</b>
    <div class="row" style="gap:16px;justify-content:center;flex-wrap:wrap">
      <button class="btn block" id="cAcad" style="width:300px;padding:20px"><b style="font-size:20px">🏋️ Academia</b><br><span style="font-size:14px">Bacharelado</span></button>
      <button class="btn warn block" id="cEsc" style="width:300px;padding:20px"><b style="font-size:20px">🏫 Escola</b><br><span style="font-size:14px">Licenciatura</span></button>
    </div></div>`;
  await new Promise((ok) => {
    document.getElementById("cAcad").onclick = ok;
    document.getElementById("cEsc").onclick = () => { location.href = "../../angulos-licenciatura/simulador/?v=3"; };
  });
}
const local = cenario === "esc" ? "Escola" : "Academia";
app.innerHTML = `<main class="checagem" role="status"><h1>Ângulos · ${local}</h1>
    <p>Conferindo as fotos da aula…</p><progress id="carga" value="0" max="16"></progress></main>`;
try {
  await carregarRegistros(cenario, Object.keys(FOTOS), n => document.getElementById("carga").value = n);
} catch (erro) {
  const id = Object.hasOwn(FOTOS, erro.message) ? " de " + erro.message : "s";
  app.innerHTML = `<main class="checagem" role="alert"><h1>Ensaio em pausa</h1>
    <p>Falha ao abrir a${id === "s" ? "s fotos" : " foto" + id}. A turma ainda não iniciou.</p>
    <button class="btn" type="button">Tentar novamente</button></main>`;
  app.querySelector("button").onclick = () => location.reload();
  return;
}
let nAlunos = 35, auto = true;
const locs = {}, pilotos = {};
app.innerHTML = `
  <header class="row topo-ensaio">
    <span class="badge" style="background:linear-gradient(180deg,#a78bfa,#6d28d9)">◎</span>
    <div class="grow"><b style="font-size:18px">Ângulos · ${local}</b><div class="faint" style="font-size:12px">Ensaio local · 16 fotos conferidas · Alunos simulados</div></div>
    <label class="row muted" style="gap:6px">Alunos <input id="nAl" type="range" min="3" max="40" value="35" style="width:140px"><b id="nAlV" class="mono">35</b></label>
    <button class="btn sm ok on" id="auto">Piloto automático: ligado</button>
    <button class="btn sm sec" id="reset">Recomeçar</button>
  </header>
  <div class="sim">
    <div><div class="telao" id="telao"><button class="btn sm sec fsbtn" id="fs">⛶ Tela cheia</button><div id="telaoIn"></div></div></div>
    <aside class="card" id="prof" style="max-height:calc(56.25vw * 0.78);overflow:auto"></aside>
    <section class="turma"><div class="row" style="justify-content:space-between"><h3>Turma</h3><span class="faint">Selecione “piloto” para assumir as respostas de um participante.</span></div><div class="phones" id="phones"></div></section>
  </div>`;

// Manter o iframe montado ao mudar apenas o foco, inclusive durante um giro.
const telaoIn = document.getElementById("telaoIn");
let visor = null, focoAtual, anterior = "";
telaoIn.addEventListener("click", e => {
  const foto = e.target.closest("[data-rever-foto]")?.dataset.reverFoto;
  if (st.fase !== "confronto" || !Object.hasOwn(FOTOS, foto)) return;
  if (st.foco === foto) visor?.irPara(foto, true);
  else dispatch({ t:"foco", foto });
  // No celular, as fontes podem estar bem abaixo da imagem.
  telaoIn.querySelector("#slot3d")?.scrollIntoView({block:"nearest"});
});
subs.add(() => {
  const html = renderTelao(st);
  if (html !== anterior) {
    visor?.destruir(); visor = null;
    telaoIn.innerHTML = html; anterior = html;
    const slot = telaoIn.querySelector("#slot3d");
    if (slot) {
      focoAtual = st.foco;
      visor = confronto(slot, cenario, st.foco || "C", posto => {
        const foto = posto === "C" ? null : posto;
        if (st.fase === "confronto" && st.foco !== foto) dispatch({t:"foco", foto});
      });
    }
  } else if (visor && st.foco !== focoAtual) {
    focoAtual = st.foco;
    visor.irPara(st.foco || "C");
  }
  document.getElementById("nAl").disabled = st.fase !== "entrada";
});
const prof = montar(document.getElementById("prof"), () => renderProfessor(st), (a, el) => {
  if (a === "foco" && (el.dataset.val || null) === st.foco) visor?.irPara(st.foco || "C", true);
  return acaoProfessor(a, el, dispatch, st);
}, () => {});
subs.add(() => prof.draw());

const fs = document.getElementById("fs"), tela = document.getElementById("telao");
function rotuloTela() {
  const grande = !!document.fullscreenElement || tela.classList.contains("tela-ampliada");
  fs.textContent = grande ? "✕ Sair" : "⛶ Tela cheia";
  fs.setAttribute("aria-pressed", String(grande));
}
fs.onclick = async () => {
  if (document.fullscreenElement) await document.exitFullscreen();
  else if (tela.classList.contains("tela-ampliada")) tela.classList.remove("tela-ampliada");
  else {
    try { await tela.requestFullscreen(); }
    catch { tela.classList.add("tela-ampliada"); }
  }
  rotuloTela();
};
document.addEventListener("fullscreenchange", rotuloTela);
document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  const zoom = app.querySelector(".foto-zoom-input:checked");
  if (zoom) { zoom.checked = false; zoom.focus({preventScroll:true}); }
  else { tela.classList.remove("tela-ampliada"); rotuloTela(); }
});
let phoneSubs = [];
function montarTurma() {
  phoneSubs.forEach((f) => subs.delete(f)); phoneSubs = [];
  const box = document.getElementById("phones"); box.innerHTML = "";
  const ids = Array.from({ length: nAlunos }, (_, i) => `a${i + 1}`);
  const ordem = Object.keys(st.grupos).length ? Object.values(st.grupos).flatMap((g) => g.membros) : ids;
  for (const id of ordem) {
    locs[id] ??= novoLocal(); pilotos[id] ??= true;
    const g = st.alunos[id]?.grupo ? st.grupos[st.alunos[id].grupo] : null;
    const cor = g ? papelById(g.papel).cor : null;
    const wrap = document.createElement("div"); wrap.className = "ph-wrap";
    wrap.innerHTML = `<div class="ph-cap">${g ? `<span class="badge" style="background:${cor};width:22px;height:22px;font-size:12px">${g.i + 1}</span>` : ""}<b class="grow">${esc(st.alunos[id]?.nome || id)}</b>
      <button class="btn sm ${pilotos[id] ? "ok on" : "sec"}" data-pilot="${id}">${pilotos[id] ? "piloto" : "manual"}</button></div><div class="ph-frame"><div class="ph-screen"></div></div>`;
    box.appendChild(wrap);
    const m = montar(wrap.querySelector(".ph-screen"), () => `<div class="phone">${renderAluno(st, id, locs[id])}</div>`, (a, el) => acaoAluno(a, el, { st, id, loc: locs[id], dispatch }), (path, v) => setPath(locs[id], path, v));
    const f = () => m.draw(); subs.add(f); phoneSubs.push(f); m.draw(true);
    wrap.querySelector("[data-pilot]").onclick = (e) => { pilotos[id] = !pilotos[id]; e.target.className = `btn sm ${pilotos[id] ? "ok on" : "sec"}`; e.target.textContent = pilotos[id] ? "piloto" : "manual"; };
  }
}

function novaSala() {
  st = estadoInicial();
  for (const k of Object.keys(locs)) delete locs[k];
  if (visor) { visor.destruir(); visor = null; focoAtual = undefined; }
  anterior = "";
  for (let i = 0; i < nAlunos; i++) dispatch({ t: "entrar", id: `a${i + 1}`, nome: NOMES[i] });
  montarTurma();
}
let faseAnt = st.fase;
subs.add(() => { if (st.fase !== faseAnt) { if (faseAnt === "entrada") montarTurma(); faseAnt = st.fase; } });

document.getElementById("nAl").oninput = (e) => { nAlunos = +e.target.value; document.getElementById("nAlV").textContent = nAlunos; if (st.fase === "entrada") novaSala(); };
document.getElementById("reset").onclick = () => { faseAnt = "entrada"; novaSala(); };
document.getElementById("auto").onclick = (e) => { auto = !auto; e.target.className = `btn sm ${auto ? "ok on" : "sec"}`; e.target.textContent = `Piloto automático: ${auto ? "ligado" : "desligado"}`; };

setInterval(() => { if (!auto) return; for (const id of st.ordem) if (pilotos[id]) passoBot(st, id, locs[id], dispatch); }, 700);

novaSala();
subs.forEach((f) => f());
}
