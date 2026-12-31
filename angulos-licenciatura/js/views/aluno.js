import { papelById, fotosDoGrupo, destinoRelato, desfecho, placarClassificacao,
  podeReunir, relatosPara, consensos, textoValido, observacaoValida, LIMITE_SAIDA, opcoesDaParada, frasesDaFoto, respostaCompleta, acoesCompativeis, revisao } from "../engine.js";
import { PARADAS } from "../content/roteiro.js";
import { PESSOAS, FORA, FOTOS, CARTAS, ALTERNATIVAS, PAPEL_NA_SITUACAO, LENTES, DIMENSOES, ABERTURA, CONCLUSAO, txt } from "../content/cena.js";
import { fotosDaCena } from "../../../angulos/js/registros.js";

const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const TAGS = { fato: "Fato", interp: "Interpretação", incerto: "Incerteza" };
const REVISOES = { mantem: "Manter a escolha do posto", ajusta: "Acrescentar uma medida", abandona: "Trocar a escolha do posto", nova: "Registrar a primeira escolha" };
const PREV = [["kaua", "o jovem de camiseta laranja"], ["bia", "a professora de legging rosa"], ["lara", "a estagiária de boné"]];

// O registro do líder e a deliberação do grupo usam fichas independentes.
function fichaVazia() {
  return { observacao: "", classif: {}, vejo: [], fora: [], vulner: [], vulnerFora: [], deveres: [], prev: {}, cartas: [] };
}

const REGIOES = ["Alto à esquerda", "Alto ao centro", "Alto à direita", "Centro à esquerda", "Centro", "Centro à direita", "Base à esquerda", "Base ao centro", "Base à direita"];
const localDaPista = (d) => Number.isInteger(d?.regiao) ? REGIOES[d.regiao] || "" : "";
function marcarRegiao(d) {
  return `<div class="regioes" role="group" aria-label="Marcar uma área da fotografia">${REGIOES.map((nome, i) =>
    `<button class="regiao" type="button" data-a="regiao" data-val="${i}" aria-label="${nome}" aria-pressed="${d.regiao === i}"></button>`).join("")}</div>`;
}

function campo(path, key, rotulo, valor, maximo, id = "") {
  const valorAtual = valor ?? "";
  const limite = maximo ? ` maxlength="${maximo}"` : "";
  const contador = maximo ? `<small data-contador class="contador">${valorAtual.length} de ${maximo} caracteres</small>` : "";
  return `<div class="campo"><textarea${id ? ` id="${esc(id)}"` : ""} data-in="${path}" data-key="${key}"${limite} ${id ? "" : `aria-label="${esc(rotulo)}"`} placeholder="${esc(rotulo)}">${esc(valorAtual)}</textarea>${contador}</div>`;
}

export function novoLocal() {
  return { nome: "", parada: 0, ind: fichaVazia(), gf: null, lab: { acoes: [] }, h2: {}, saida: "", verFoto: 0 };
}

function hd(st, me) {
  const g = me?.grupo ? st.grupos[me.grupo] : null;
  const p = g ? papelById(g.papel) : null;
  return `<div class="hd">${p ? `<span class="badge" style="background:${p.cor}">${g.i + 1}</span>` : `<span class="badge" style="background:#334155">◎</span>`}
    <div class="grow"><b>${esc(me?.nome || "Ângulos")}</b><div class="faint" style="font-size:12px">${p ? `${p.nome}${g.lider === me.id ? " · líder" : ""}` : "Deliberação ética em equipe"}</div></div></div>`;
}

const opt = (path, value, cur, label) => `<button class="opt ${cur === value ? "sel" : ""}" aria-pressed="${cur === value}" data-a="set" data-path="${path}" data-val="${esc(value)}">${label}</button>`;
const chip = (path, value, arr, label) => `<button class="btn sm ${arr?.includes(value) ? "warn on" : "sec"}" aria-pressed="${!!arr?.includes(value)}" data-a="toggle" data-path="${path}" data-val="${esc(value)}">${label}</button>`;

function foto(st, fid, { pontos = true, sel = [], path, registro } = {}) {
  const f = fotosDaCena()?.[fid];
  if (!f) return '<div class="pill-bad" role="alert">Foto indisponível. Reabra o ensaio.</div>';
  const alvos = pontos ? Object.entries(f.pontos) : [];
  const linhas = alvos.filter(([, c]) => c.bx != null || c.by != null).map(([, c]) =>
    `<line x1="${(c.bx ?? c.x) * 100}" y1="${(c.by ?? c.y) * 100}" x2="${c.x * 100}" y2="${c.y * 100}" vector-effect="non-scaling-stroke"/>`).join("");
  const guia = linhas ? `<svg aria-hidden="true" class="ligacoes" viewBox="0 0 100 100" preserveAspectRatio="none">${linhas}</svg>` : "";
  const pts = alvos.map(([pid, c]) => {
    const nome = esc(PESSOAS[pid]?.desc || "Outra pessoa visível");
    const estilo = `left:${(c.bx ?? c.x) * 100}%;top:${(c.by ?? c.y) * 100}%`;
    return `<button class="hot ${sel.includes(pid) ? "on" : ""}" style="${estilo}" data-a="toggle" data-path="${path}" data-val="${pid}" aria-pressed="${sel.includes(pid)}" aria-label="${nome}" title="${nome}">${sel.includes(pid) ? "✓" : ""}</button>`;
  }).join("");
  return `<div class="foto-box"><label class="foto-zoom-controle"><input class="foto-zoom-input" type="checkbox" data-preserve-checked data-key="zoom-${esc(fid)}"><span class="foto-zoom-abrir">⌕ Ampliar imagem</span><span class="foto-zoom-fechar">✕ Fechar imagem</span></label><div class="foto"><img src="${f.url}" alt="Fotografia ${esc(fid)} do seu posto">${guia}${pts}${registro ? marcarRegiao(registro) : ""}</div></div><div class="faint" style="font-size:12px;margin-top:-6px">Foto ${esc(fid)}</div>`;
}

function ancora(st, p) {
  return `<div class="anchor" style="flex-direction:column;align-items:stretch;gap:4px"><span class="faint" style="font-size:12px">DOCUMENTO</span><b style="font:700 15px var(--font);color:var(--o2)">${esc(p.ancora.titulo)}</b><span>${esc(txt(p.ancora.texto, st.pers))}</span></div>`;
}

function classifForm(st, base, fids, classif) {
  const path = base.path + ".classif";
  return fids.map((fid) => '<h4 class="muted">Foto ' + fid + '</h4>' + frasesDaFoto(st, base.id, fid).map(({ k, fr }) => {
    return `<div class="card" style="padding:10px 12px"><div style="margin-bottom:6px">${esc(fr.t)}</div><div class="row tags">${Object.entries(TAGS).map(([t, n]) => `<button class="btn sm ${classif[k] === t ? "on" : "sec"}" data-a="setk" data-path="${path}" data-k="${k}" data-val="${t}" aria-pressed="${classif[k] === t}">${n}</button>`).join("")}</div></div>`;
  }).join("")).join("");
}

// Usar os marcadores realmente visíveis em cada foto, não apenas os personagens associados ao ângulo.
function pessoasDas(fids, st) {

  const fotos = fotosDaCena() || {};
  return [...new Set(fids.flatMap((fid) => Object.keys(fotos[fid]?.pontos || {})))];
}

function blocoRoteiro(st, base, d, fids, mochila, { grupo = false } = {}) {
  const pes = pessoasDas(fids, st);
  const p = papelById(st.grupos[st.alunos[base.id].grupo].papel);
  const alts = ALTERNATIVAS[p.id];
  return `
    <h3 class="passo">1 · Fatos e incertezas</h3><p class="faint" style="margin:0">Considere apenas a foto indicada. Fato descreve algo visível. Interpretação atribui um sentido. Incerteza reconhece o que fica em aberto.</p>
    ${grupo ? '<p class="muted">As classificações unânimes já estão marcadas e podem ser revistas. Resolvam as divergências e os itens que ficaram em branco.</p>' : ""}
    ${classifForm(st, base, fids, d.classif)}
    <h3 class="passo">2 · Envolvidos e afetados</h3><p class="muted" style="margin:0">Quem você vê na cena? Toque nas pessoas da foto ou escolha abaixo.</p>
    <div class="row">${pes.map((pid) => chip(`${base.path}.vejo`, pid, d.vejo, esc(PESSOAS[pid]?.desc || "Outra pessoa visível"))).join("")}</div>
    <p class="muted" style="margin:6px 0 0">Para você, quem mais é afetado e não aparece?</p><div class="row">${FORA.map((f) => chip(`${base.path}.fora`, f.id, d.fora, esc(f.t))).join("")}</div>
    <h3 class="passo">3 · Vulnerabilidades e poder</h3><p class="muted" style="margin:0">Você vê alguém vulnerável na imagem?</p>
    <div class="row">${pes.map((pid) => chip(`${base.path}.vulner`, pid, d.vulner, esc(PESSOAS[pid]?.desc || "Outra pessoa visível"))).join("") || `<span class="faint">Ninguém aparece na sua foto.</span>`}</div>
    <p class="muted" style="margin:6px 0 0">Para você, há vulneráveis nessa situação, mesmo fora da imagem?</p><div class="row">${FORA.map((f) => chip(`${base.path}.vulnerFora`, f.id, d.vulnerFora, esc(f.t))).join("")}</div>
    ${campo(base.path + ".poder", base.path + "-poder", "Para você, quem tem poder sobre quem aqui?", d.poder)}
    <h3 class="passo">4 · Direitos, deveres e salvaguardas</h3><p class="muted" style="margin:0">Para você, que deveres ou princípios estão em jogo?</p>
    <div class="row">${Object.entries(CARTAS).filter(([, c]) => c.grupo === "Deveres" || c.grupo === "Princípios").map(([k, c]) => chip(`${base.path}.deveres`, k, d.deveres, esc(c.nome))).join("")}</div>
    <h3 class="passo">${grupo ? "Papel do grupo na situação" : "Seu papel na situação"}</h3>${Object.entries(PAPEL_NA_SITUACAO).map(([k, t]) => opt(`${base.path}.papel`, k, d.papel, t)).join("")}
    <h3 class="passo">Se nada for feito, em duas semanas…</h3><p class="faint">Use “Faltam dados” quando a foto e o relato forem insuficientes. Na justificativa, explique o que ajudaria a prever o resultado.</p>
    ${PREV.map(([k, t]) => `<div class="card" style="padding:10px 12px"><b>${t}</b><div class="dirs" style="margin-top:6px">${[["piora", "piora"], ["igual", "igual"], ["melhora", "melhora"], ["incerto", "Faltam dados"]].map(([v, n]) => `<button class="btn sm ${d.prev?.[k] === v ? "on" : "sec"}" data-a="setk" data-path="${base.path}.prev" data-k="${k}" data-val="${v}" aria-pressed="${d.prev?.[k] === v}">${n}</button>`).join("")}</div></div>`).join("")}
    <h3 class="passo">${grupo ? "O que o grupo faria agora?" : "O que você faria agora?"}</h3>${alts.map((al) => opt(`${base.path}.acao`, al.id, d.acao, esc(txt(al.t, st.pers)))).join("")}
    <h3 class="passo">Por quê?</h3><p class="faint" style="margin:0">${grupo ? "Use pelo menos 2 cartas das mochilas do grupo." : "Escolha até 2 cartas da sua mochila que sustentam a decisão."}</p>
    <div class="row">${mochila.map((k) => grupo ? chip("gf.cartas", k, d.cartas, "🎒 " + esc(CARTAS[k].nome)) : `<button class="btn sm ${d.cartas.includes(k) ? "warn on" : "sec"}" data-a="toggleMax" data-path="ind.cartas" data-max="2" aria-pressed="${d.cartas.includes(k)}" data-val="${k}" ${d.cartas.length === 2 && !d.cartas.includes(k) ? "disabled" : ""}>🎒 ${esc(CARTAS[k].nome)}</button>`).join("") || `<span class="faint">Sua mochila está vazia.</span>`}</div>
    ${campo(base.path + ".porque", base.path + "-porque", "Indique a fonte, o limite da informação e o motivo da escolha.", d.porque)}`;
}

function pendencias(d, fids, grupo = false) {
  const itens = [];
  const n = fids.reduce((acc, f) => acc + FOTOS[f].frases.filter((_, i) => !d.classif[f + ":" + i]).length, 0);
  if (n) itens.push(n === 1 ? "Classifique a frase restante." : `Classifique as ${n} frases restantes.`);
  if (!d.papel) itens.push("Indique o papel na situação.");
  if (PREV.some(([k]) => !d.prev[k])) itens.push("Complete as três previsões.");
  if (!d.acao) itens.push(grupo ? "Escolham uma ação em conjunto." : "Escolha uma ação.");
  if (grupo && d.cartas.length < 2) itens.push("Usem duas cartas.");
  if (!textoValido(d.porque)) itens.push("Justifique a escolha.");
  if (grupo && !d.relato.vimos.length) itens.push("Selecionem ao menos uma frase para o relato.");
  if (grupo && !textoValido(d.relato.naoSabemos)) itens.push("Registrem o que ainda não sabem.");
  return `<small data-pendencias class="muted"${itens.length ? "" : " hidden"}>${itens.join(" ")}</small>`;
}

function devolutiva(classif) {
  const { ok, tot } = placarClassificacao(classif);
  if (!tot) return '<p class="muted">Nenhuma classificação foi enviada.</p>';
  const razao = {
    fato: "Que elemento da fotografia permite verificar a frase?",
    interp: "Que sentido foi atribuído à cena além do que aparece na foto?",
    incerto: "Que informação falta para responder com segurança?"
  };
  const erros = Object.entries(classif).map(([chave, marcada]) => {
    const [fid, i] = chave.split(":");
    const fr = FOTOS[fid]?.frases[i];
    if (!fr || fr.tag === marcada) return "";
    return `<article class="card correcao">
      <b>Foto ${esc(fid)}</b><p>${esc(fr.t)}</p>
      <div>Você marcou <strong>${TAGS[marcada]}</strong>.</div>
      <div>O gabarito indica <strong>${TAGS[fr.tag]}</strong>.</div>
      <p class="muted">${esc(fr.motivo || razao[fr.tag])}</p>
    </article>`;
  }).join("");
  return `<div class="card"><b>Você, na sua foto</b><p>Acertou ${ok} de ${tot} na separação entre fato, interpretação e incerteza.</p>
    ${ok === tot ? '<p class="pill-ok">Você distinguiu fatos de hipóteses e dúvidas.</p>' : `<p class="muted">${ok === 0 ? "Volte à foto e comece pelo que é observável." : "Confira as diferenças abaixo."} O que mudaria sua leitura?</p>`}</div>${erros}`;
}

export function renderAluno(st, id, loc) {
  const me = st.alunos[id];
  const g = me?.grupo ? st.grupos[me.grupo] : null;
  const p = g ? papelById(g.papel) : null;
  const souLider = g && g.lider === id;
  let b = "";
  if (!me) {
    b = st.fase === "entrada" ? `<h2>Embarque</h2><input type="text" data-in="nome" data-key="nome" maxlength="24" value="${esc(loc.nome)}" placeholder="Seu nome"><button class="btn block" data-a="entrar">Entrar na sala</button>` : `<h2>A sala já começou</h2>`;
    return hd(st, me) + `<div class="bd">${b}</div>`;
  }
  const mochila = st.resp[id].viagem.mochila;
  switch (st.fase) {
    case "entrada": b = `<h2>Você está na sala</h2><p class="muted">Aguarde o professor sortear os grupos.</p>`; break;
    case "grupos":
      b = `<div class="card" style="background:${p.cor};color:#fff;text-align:center;padding:24px"><div style="font-size:13px;letter-spacing:.12em;text-transform:uppercase;opacity:.9">Seu papel</div><div style="font-size:26px;font-weight:800;line-height:1.2">${esc(p.nome)}</div></div>
        <p class="muted">Procure na sala quem tem esta mesma cor:</p><div class="row">${g.membros.filter((m) => m !== id).map((m) => `<span class="chip">${esc(st.alunos[m].nome)}</span>`).join("")}</div>
        ${g.achou[id] ? `<p class="pill-ok">Pronto! Aguarde os demais.</p>` : `<button class="btn ok block" data-a="achei">Achei meu grupo</button>`}`;
      break;
    case "lider":
      if (g.lider) { b = g.lider === id ? `<h2>Você é o líder</h2><p>Só você envia as respostas do grupo. Antes de enviar, ouça todos e confira as respostas individuais.</p>` : `<h2>Líder: ${esc(st.alunos[g.lider].nome)}</h2><p class="muted">Só o líder envia a resposta do grupo. As respostas individuais continuam sendo suas.</p>`; break; }
      if (!g.metodo) b = `<h2>Como o grupo escolhe o líder?</h2><p class="muted">Vale a maioria. Empate: o sistema sorteia.</p>
        <button class="opt ${g.metodoVotos[id] === "votar" ? "sel" : ""}" data-a="metodo" data-val="votar"><b>Votação</b><br><span class="faint">cada um vota em alguém do grupo, menos em si</span></button>
        <button class="opt ${g.metodoVotos[id] === "sorteio" ? "sel" : ""}" data-a="metodo" data-val="sorteio"><b>O sistema sorteia</b></button><p class="faint">${Object.keys(g.metodoVotos).length}/${g.membros.length} já escolheram</p>`;
      else b = `<h2>Vote no líder</h2><p class="muted">Você não pode votar em si. Empate: sorteio entre os mais votados.</p>${g.membros.filter((m) => m !== id).map((m) => `<button class="opt ${g.votos[id] === m ? "sel" : ""}" data-a="votoLider" data-val="${m}">${esc(st.alunos[m].nome)}</button>`).join("")}<p class="faint">${Object.keys(g.votos).length}/${g.membros.length} votaram</p>`;
      break;
    case "viagem": {
      const r = st.resp[id].viagem.r;
      const i = Math.min(loc.parada, PARADAS.length - 1);
      const pa = PARADAS[i];
      const resp = r[pa.id];
      b = `<div class="row" style="justify-content:space-between"><span class="chip">Parada ${i + 1} de ${PARADAS.length}</span><span class="chip">🎒 ${mochila.length}/3</span></div>
        <h2>${pa.titulo}</h2><p>${pa.texto}</p>
        <div class="card"><b>Cartas desta parada</b><p class="faint" style="margin:2px 0 8px">Você só leva 3 cartas para o posto. Escolha com cuidado.</p>
        <div class="row">${pa.cartas.map((k) => `<button class="btn sm ${mochila.includes(k) ? "warn on" : "sec"}" data-a="mochila" data-val="${k}" ${!mochila.includes(k) && mochila.length >= 3 ? "disabled" : ""}>🎒 ${esc(CARTAS[k].nome)}</button>`).join("")}</div></div>
        <div class="card"><b>${pa.pergunta.q}</b>${opcoesDaParada(st, id, pa).map((k) => `<button class="opt ${resp == null ? "" : k === pa.pergunta.certa ? "right" : resp === k ? "wrong" : ""}" data-a="viagemResp" data-val="${k}" ${resp != null ? "disabled" : ""}>${esc(pa.pergunta.op[k])}</button>`).join("")}
        ${resp != null ? `<p class="${resp === pa.pergunta.certa ? "pill-ok" : "pill-bad"}">${resp === pa.pergunta.certa ? "Isso." : "Não foi dessa vez."}</p><p class="muted">${pa.pergunta.fb}</p>` : ""}</div>
        <div class="row"><button class="btn sec grow" data-a="parada" data-val="-1" ${i === 0 ? "disabled" : ""}>Anterior</button>${i < PARADAS.length - 1 ? `<button class="btn grow" data-a="parada" data-val="1">Próxima</button>` : `<button class="btn ok grow" data-a="concluirViagem" ${!PARADAS.every((p) => r[p.id] != null) || mochila.length < 2 || st.resp[id].viagem.concluida ? "disabled" : ""}>${st.resp[id].viagem.concluida ? "Viagem concluída ✓" : "Concluir viagem"}</button>`}</div>
        ${i === PARADAS.length - 1 ? `<p class="faint">${st.resp[id].viagem.concluida ? "Pronto! Aguarde o professor. Você ainda pode voltar para revisar suas cartas." : "Responda às sete paradas e leve pelo menos duas cartas para concluir."}</p>` : ""}`;
      break;
    }
    case "cena":
      b = `<span class="chip">Olhe o telão</span><h2>A cena</h2><p>${esc(ABERTURA)}</p><div class="card"><b>${esc(p.nome)}</b><p class="muted">${esc(p.abertura)}</p></div>
        <div class="card"><b>🎒 Sua mochila</b><div class="row" style="margin-top:6px">${mochila.map((k) => `<span class="chip law">${esc(CARTAS[k].nome)}</span>`).join("") || `<span class="faint">vazia</span>`}</div></div>`;
      break;
    case "posto": {
      const minha = g.fotoDe[id];
      const ind = st.resp[id].posto;
      const todas = fotosDoGrupo(g);
      const topo = `<h2>${esc(p.nome)}</h2><p class="muted">${esc(p.abertura)}</p>`;
      if (g.dispensados?.includes(id)) {
        b = topo + '<p class="muted">O professor liberou a síntese sem a sua resposta. A etapa individual foi encerrada.</p>';
      } else if (!ind) {
        const imagem = foto(st, minha, { pontos: !!loc.observou, sel: loc.ind.vejo, path: "ind.vejo", registro: loc.observou ? null : loc.ind });
        if (!fotosDaCena()?.[minha]) { b = topo + imagem; break; }
        if (!loc.observou) {
          b = topo + imagem +
            `<h3 class="passo">Antes das alternativas</h3>
             <p class="muted">${localDaPista(loc.ind) ? `Área marcada · ${localDaPista(loc.ind)}. Toque de novo para remover.` : "Se quiser, toque na foto para marcar onde está o detalhe."}</p>
             <label for="obs-${id}">Qual detalhe você vê? O que ele deixa em aberto?</label>
             ${campo("ind.observacao", "observacao", "Vejo… Ainda preciso saber…", loc.ind.observacao, 240, "obs-" + id)}
             <small class="faint">Use ao menos 3 palavras e 6 letras. Depois de registrar, a observação fica guardada.</small>
             <button class="btn block" data-a="observar" ${observacaoValida(loc.ind.observacao) ? "" : "disabled"}>Registrar e classificar</button>`;
          break;
        }
        b = topo + imagem + `<div class="card"><b>Seu registro inicial${localDaPista(loc.ind) ? " · " + localDaPista(loc.ind) : ""}</b><p>${esc(loc.ind.observacao)}</p></div>` + ancora(st, p) + `<div class="sep"></div><h3 style="color:var(--o2)">Sua resposta individual</h3>` +
          blocoRoteiro(st, { id, path: "ind" }, loc.ind, [minha], mochila) +
          `${pendencias(loc.ind, [minha])}<button class="btn ok block" data-a="postoInd" ${respostaCompleta(loc.ind, [minha], 0, mochila) ? "" : "disabled"}>Enviar minha resposta</button>`;
      } else if (!podeReunir(st, g)) {
        const n = g.membros.filter((m) => st.resp[m].posto).length;
        b = topo + foto(st, minha, { pontos: false }) + `<p class="pill-ok">Resposta individual enviada · ${n} de ${g.membros.length}</p>
          <p>As demais imagens aparecerão aqui quando o grupo terminar. Até lá, guarde sua observação.</p>`;
      } else if (souLider && !g.h1) {
        if (!loc.gf) loc.gf = { ...fichaVazia(), classif: consensos(st, g), relato: { vimos: [], naoSabemos: "", preocupa: "" } };
        const membros = g.membros.map((m) => st.resp[m].posto).filter(Boolean);
        const cont = (f) => { const c = {}; membros.forEach((o) => [].concat(f(o)).forEach((x) => x && (c[x] = (c[x] || 0) + 1))); return Object.entries(c).sort((a, b2) => b2[1] - a[1]); };
        const cartasGrupo = [...new Set(g.membros.flatMap((m) => st.resp[m].viagem.mochila))];
        const frasesGrupo = todas.flatMap((fid) => frasesDaFoto(st, id, fid));
        const rel = loc.gf.relato;
        const imagens = todas.map((fid) => foto(st, fid, { sel: loc.gf.vejo, path: "gf.vejo" })).join("");
        if (!todas.every(fid => fotosDaCena()?.[fid])) { b = topo + imagens; break; }
        b = topo + `<div class="galeria">${imagens}</div>` + ancora(st, p) +
          `<div class="card"><b>Respostas individuais (${membros.length}/${g.membros.length})</b>
          ${g.membros.filter((m) => st.resp[m].posto).map((m) => `<p style="margin:5px 0"><b>${g.fotoDe[m]}${localDaPista(st.resp[m].posto) ? " · " + localDaPista(st.resp[m].posto) : ""}</b> · ${esc(st.resp[m].posto.observacao)}</p>`).join("")}
          <div class="sep"></div>
          ${cont((o) => o.acao).map(([k, n]) => `<div class="row" style="justify-content:space-between"><span>${esc(txt(ALTERNATIVAS[p.id].find((a) => a.id === k)?.t, st.pers))}</span><b>${n}</b></div>`).join("")}<div class="sep"></div>
          ${cont((o) => o.papel).map(([k, n]) => `<div class="row" style="justify-content:space-between"><span class="muted">${PAPEL_NA_SITUACAO[k]}</span><b>${n}</b></div>`).join("")}<div class="sep"></div>
          <span class="faint">Vulneráveis apontados:</span> ${cont((o) => [...(o.vulner || []), ...(o.vulnerFora || [])]).map(([k, n]) => `<span class="chip">${esc(PESSOAS[k]?.desc || FORA.find((f) => f.id === k)?.t)} · ${n}</span>`).join(" ") || "—"}</div>
          <h3 style="color:var(--o2)">Decisão da equipe</h3><p class="muted">Antes de enviar, discutam as diferenças. Escolham juntos uma ação, o papel da equipe e as três previsões.</p>` +
          blocoRoteiro(st, { id, path: "gf" }, loc.gf, todas, cartasGrupo, { grupo: true }) +
          `<h3 class="passo">Relato para outro papel</h3><p class="faint" style="margin:0">${destinoRelato(st, g) ? `Quem recebe o texto sem as fotos é <b>${esc(papelById(st.grupos[destinoRelato(st, g)].papel).nome)}</b>.` : "Há só um grupo. Guardem a síntese para o debate."} Evitem identificar pessoas ou divulgar dados privados.</p>
          <p class="muted" style="margin:6px 0 0">O que vimos (até 3 frases). Registrem também uma dúvida.</p>
          ${frasesGrupo.map(({ k, fr }) => `<button class="opt ${rel.vimos.includes(k) ? "sel" : ""}" data-a="toggleMax" data-path="gf.relato.vimos" aria-pressed="${rel.vimos.includes(k)}" data-val="${k}" data-max="3" ${rel.vimos.length === 3 && !rel.vimos.includes(k) ? "disabled" : ""}>${esc(k.split(":")[0])} · ${esc(fr.t)}</button>`).join("")}
          ${campo("gf.relato.naoSabemos", "rel-ns", "O que não sabemos? (obrigatório)", rel.naoSabemos, 140)}
          ${campo("gf.relato.preocupa", "rel-pr", "Quem nos preocupa e por quê?", rel.preocupa, 140)}
          ${pendencias(loc.gf, todas, true)}<button class="btn ok block" data-a="h1" ${respostaCompleta(loc.gf, todas, 2, cartasGrupo) && rel.vimos.length && textoValido(rel.naoSabemos) ? "" : "disabled"}>Enviar pelo grupo</button>`;
      } else {
        b = topo + `<p class="pill-ok">Sua resposta foi enviada. Agora o grupo vê todas as fotos do papel:</p><div class="galeria">${todas.map((fid) => foto(st, fid, { pontos: false })).join("")}</div>` + ancora(st, p) +
          (g.h1 ? `<div class="card"><b>O grupo enviou</b><p>${esc(txt(ALTERNATIVAS[p.id].find((a) => a.id === g.h1.acao)?.t, st.pers))}</p></div>` : `<p class="muted">Discutam. ${souLider ? "" : `Quem envia é ${esc(st.alunos[g.lider].nome)}.`}</p>`);
      }
      break;
    }
    case "canais": {
      const recebidos = relatosPara(st, g);
      const para = st.grupos[destinoRelato(st, g)];
      b = `<h2>Canais</h2>${g.releitura && !g.ciente ? '<p class="rever-aviso">Chegou um novo relato. Leiam juntos e confirmem a leitura.</p>' : ""}<p class="muted">${recebidos.length ? "O outro grupo enviou um relato sem as fotos. O que você pediria para confirmar?" : "Sem relato externo. O que vocês perguntariam e a quem?"}</p>
        ${recebidos.map((x) => `<div class="card"><b>✉ De: ${esc(papelById(x.papel).nome)}</b><div class="faint" style="font-size:12px;margin-top:6px">O que viram</div><ul style="margin:4px 0 0 18px;padding:0">${x.relato.vimos.map((k) => { const [f, i] = k.split(":"); return `<li>${esc(FOTOS[f].frases[+i].t)}</li>`; }).join("")}</ul>
          ${x.relato.naoSabemos ? `<div class="faint" style="font-size:12px;margin-top:6px">O que não sabem</div><p style="margin:2px 0">${esc(x.relato.naoSabemos)}</p>` : ""}${x.relato.preocupa ? `<div class="faint" style="font-size:12px;margin-top:6px">Quem os preocupa</div><p style="margin:2px 0">${esc(x.relato.preocupa)}</p>` : ""}</div>`).join("") || (g.lacuna ? `<p class="pill-ok">${esc(g.lacuna)}</p>` : souLider ? campo("lacuna", "lacuna", "Pediríamos…", loc.lacuna, 180) : "Conversem com o líder para registrar uma pergunta.")}
        ${g.perguntaAnterior ? `<div class="card"><b>Pergunta anterior do grupo</b><p>${esc(g.perguntaAnterior)}</p></div>` : ""}
        ${g.relato && para ? `<p class="faint">O relato do seu grupo foi para: ${esc(papelById(para.papel).nome)}.</p>` : ""}
        ${souLider && !g.ciente ? `<button class="btn block" data-a="ciente" ${recebidos.length || textoValido(loc.lacuna) ? "" : "disabled"}>${recebidos.length ? "Lemos o relato" : "Enviar pergunta"}</button>` : g.ciente && !g.lacuna ? `<p class="pill-ok">Relato lido.</p>` : ""}`;
      break;
    }
    case "laboratorio": {
      const lente = LENTES[g.i % LENTES.length];
      const alts = ALTERNATIVAS[p.id];
      const emRevisao = !!g.h2Anterior && !g.h2;
      if (!loc.lab.init || (emRevisao && !loc.lab.retomada)) {
        const anterior = g.h2 || g.h2Anterior;
        loc.lab = { init: true, acoes: anterior ? [...anterior.acoes] : g.h1?.acao ? [g.h1.acao] : [] };
        if (anterior && souLider) loc.h2 = { cartas: [...anterior.cartas], porque: anterior.porque };
      }
      loc.lab.retomada = emRevisao;
      const mudanca = revisao(g, loc.lab.acoes);
      const sim = desfecho(st, { papel: p.id, h2: { acoes: loc.lab.acoes } });
      const ruins = Object.entries(sim).filter(([, v]) => v.estado === "mal");
      b = `<h2>Laboratório de decisões</h2>
        ${!g.ciente ? '<p class="rever-aviso">Retomem Canais com o professor para confirmar a leitura ou enviar uma pergunta antes de decidir.</p>' : ""}
        ${emRevisao ? '<p class="rever-aviso">Novas informações chegaram. Revejam a decisão anterior e enviem novamente para confirmar.</p>' : ""}
        ${g.h2 ? `<div class="card"><b class="pill-ok">Decisão enviada</b>
          ${g.h2.acoes.map(k => `<p>${esc(txt(alts.find(a => a.id === k)?.t, st.pers))}</p>`).join("")}
          <p class="muted">${esc(g.h2.porque)}</p><p class="faint">Novas simulações aqui não alteram a decisão enviada.</p></div>` : ""}
        <div class="card"><span class="chip law">Lente do grupo: ${lente.nome}</span><p style="margin:8px 0 0">${lente.q}</p></div>
        <h3 class="passo">Teste até duas ações compatíveis</h3><p class="faint">Desmarque uma ação para testar outras opções.</p>${alts.map((al) => `<button class="opt ${loc.lab.acoes.includes(al.id) ? "sel" : ""}" data-a="labToggle" aria-pressed="${loc.lab.acoes.includes(al.id)}" data-val="${al.id}" ${loc.lab.acoes.includes(al.id) || acoesCompativeis(p.id, [...loc.lab.acoes, al.id]) ? "" : "disabled"}>${esc(txt(al.t, st.pers))}</button>`).join("")}
        <div class="card"><b>Se só o seu papel agir assim, em duas semanas…</b>
          ${Object.entries(DIMENSOES).map(([k, d]) => `<div class="row" style="justify-content:space-between;margin-top:6px"><span>${esc(d.curto)}</span><b class="${sim[k].estado === "bem" ? "pill-ok" : sim[k].estado === "mal" ? "pill-bad" : "muted"}">${sim[k].estado === "bem" ? "proteção" : sim[k].estado === "neutro" ? "em aberto" : sim[k].v < d.inicio && k !== "processo" ? "risco menor" : "em risco"}</b></div>`).join("")}
          ${ruins.length ? `<p class="faint" style="margin-top:8px">Qual risco ainda precisaria da participação de outro papel?</p>` : ""}</div>
        ${souLider && !g.h2 ? `<h3 style="color:var(--o2)">Decisão do grupo</h3><p>${loc.lab.acoes.length ? REVISOES[mudanca] : "Escolha uma ação para comparar."}</p>
          <p class="faint" style="margin:0">O sistema compara as ações marcadas com a escolha inicial. Selecione pelo menos duas cartas para justificar.</p>
          <div class="row">${[...new Set(g.membros.flatMap((m) => st.resp[m].viagem.mochila))].map((k) => chip("h2.cartas", k, loc.h2.cartas, "🎒 " + esc(CARTAS[k].nome))).join("")}</div>
          ${campo("h2.porque", "h2p", "O que fez vocês manterem ou mudarem?", loc.h2.porque)}
          <button class="btn ok block" data-a="h2" ${g.ciente && acoesCompativeis(p.id, loc.lab.acoes) && (loc.h2.cartas || []).length >= 2 && textoValido(loc.h2.porque) ? "" : "disabled"}>Enviar decisão do grupo</button>`
          : g.h2 ? `<p class="pill-ok">O grupo decidiu: ${{ mantem: "manter", ajusta: "ajustar", abandona: "abandonar e trocar", nova: "registrar a primeira decisão" }[g.h2.decisao]}.</p>` : `<p class="muted">Explorem juntos. Quem envia é ${esc(st.alunos[g.lider].nome)}.</p>`}`;
      break;
    }
    case "confronto": case "linhas": {
      const registro = st.resp[id].posto;
      const fid = g?.fotoDe[id];
      b = `<span class="chip">Olhe o telão</span><h2>${st.fase === "confronto" ? "A cena inteira" : "Duas semanas depois"}</h2>
        ${registro && fid && fotosDaCena()?.[fid] ? foto(st, fid, { pontos: false }) : ""}
        ${registro?.observacao ? `<div class="card"><b>Seu registro inicial${localDaPista(registro) ? " · " + localDaPista(registro) : ""}</b><p>${esc(registro.observacao)}</p></div>` : ""}
        ${devolutiva(registro?.classif)}`;
      break;
    }
    case "integracao": {
      const env = st.resp[id].saida;
      b = `<p class="big">${esc(CONCLUSAO)}</p><h2>Bilhete de saída</h2>${env ? `<p class="pill-ok">Enviado.</p><p class="muted">${esc(env)}</p>` : `<p>Que observação você manteria ou mudaria? Qual é o limite dela e como isso afeta sua decisão?</p>${campo("saida", "saida", "Minha reflexão sobre o caso", loc.saida, LIMITE_SAIDA)}<button class="btn ok block" data-a="saida" ${textoValido(loc.saida) && loc.saida.length <= LIMITE_SAIDA ? "" : "disabled"}>Enviar</button>`}`;
      break;
    }
    default: b = "";
  }
  const etapa = st.fase === "posto"
    ? !st.resp[id].posto ? (loc.observou ? "classificar" : "observar")
      : !podeReunir(st, g) ? "aguardar" : g.h1 ? "enviado" : "reunir"
    : st.fase === "viagem" ? "viagem-" + loc.parada : st.fase;
  return hd(st, me) + `<div class="bd" data-etapa="${esc(etapa)}">${b}</div>`;
}

export function acaoAluno(a, el, ctx) {
  const { st, id, loc, dispatch } = ctx;
  const get = (path) => path.split(".").reduce((o, k) => (o[k] ??= {}), loc);
  const setP = (path, v) => { const ks = path.split("."); let o = loc; for (let i = 0; i < ks.length - 1; i++) o = o[ks[i]] ??= {}; o[ks.at(-1)] = v; };
  const getArr = (path) => { const ks = path.split("."); let o = loc; for (let i = 0; i < ks.length - 1; i++) o = o[ks[i]] ??= {}; if (!Array.isArray(o[ks.at(-1)])) o[ks.at(-1)] = []; return o[ks.at(-1)]; };
  switch (a) {
    case "set": setP(el.dataset.path, el.dataset.val); return true;
    case "setk": get(el.dataset.path)[el.dataset.k] = el.dataset.val; return true;
    case "toggle": { const arr = getArr(el.dataset.path); const k = arr.indexOf(el.dataset.val); if (k >= 0) arr.splice(k, 1); else arr.push(el.dataset.val); return true; }
    case "toggleMax": { const arr = getArr(el.dataset.path); const k = arr.indexOf(el.dataset.val); if (k >= 0) arr.splice(k, 1); else if (arr.length < +el.dataset.max) arr.push(el.dataset.val); return true; }
    case "labToggle": { const arr = loc.lab.acoes; const k = arr.indexOf(el.dataset.val); if (k >= 0) arr.splice(k, 1); else if (arr.length < 2) arr.push(el.dataset.val); return true; }
    case "entrar": if (loc.nome.trim()) dispatch({ t: "entrar", id, nome: loc.nome }); return true;
    case "achei": dispatch({ t: "achei", id }); return true;
    case "metodo": dispatch({ t: "metodo", id, m: el.dataset.val }); return true;
    case "votoLider": dispatch({ t: "votoLider", id, alvo: el.dataset.val }); return true;
    case "parada": loc.parada = Math.max(0, Math.min(PARADAS.length - 1, loc.parada + +el.dataset.val)); return true;
    case "concluirViagem": dispatch({ t: "concluirViagem", id }); return true;
    case "viagemResp": dispatch({ t: "viagemResp", id, parada: PARADAS[loc.parada].id, op: +el.dataset.val }); return true;
    case "mochila": dispatch({ t: "mochila", id, carta: el.dataset.val }); return true;
    case "regiao": {
      const i = Number(el.dataset.val);
      if (!loc.observou && REGIOES[i]) loc.ind.regiao = loc.ind.regiao === i ? undefined : i;
      return true;
    }
    case "observar": if (observacaoValida(loc.ind.observacao)) loc.observou = true; return true;
    case "postoInd": if (loc.observou && observacaoValida(loc.ind.observacao)) dispatch({ t: "postoInd", id, dados: structuredClone(loc.ind) }); return true;
    case "h1": { const { relato, ...dados } = structuredClone(loc.gf); dispatch({ t: "h1", id, dados, relato }); return true; }
    case "ciente": dispatch({ t: "ciente", id, lacuna: loc.lacuna }); return true;
    case "h2": dispatch({ t: "h2", id, dados: { ...structuredClone(loc.h2), acoes: [...loc.lab.acoes] } }); return true;
    case "saida": if (textoValido(loc.saida) && loc.saida.length <= LIMITE_SAIDA) dispatch({ t: "saida", id, texto: loc.saida }); return true;
    default: return false;
  }
}
