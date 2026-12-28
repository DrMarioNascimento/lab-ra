/* Dedução Fisiológica · Transporte de membrana · motor do jogo */
(function () {
  "use strict";
  const CASOS = window.CASOS, PAT = window.PATENTES;
  const KEY = "deducao-fisio-membrana-v1";
  const PARA_LIBERAR = 2;
  const app = document.getElementById("app");
  const ic = n => `icones/${n}.webp`;
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const embaralha = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ── progresso guardado no aparelho ── */
  let P = { casos: {}, seq: 0, manual: false };
  try { const g = JSON.parse(localStorage.getItem(KEY) || "null"); if (g && g.casos) P = Object.assign(P, g); } catch (e) { }
  const salva = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) { } };

  /* ── sessão ── */
  const S = { meta: 0, hoje: 0, caso: null };

  const doNivel = n => CASOS.filter(c => c.nv === n);
  const fechados = n => doNivel(n).filter(c => P.casos[c.id]).length;
  const liberada = n => n === 1 || fechados(n - 1) >= Math.min(PARA_LIBERAR, doNivel(n - 1).length);
  const totalFechados = () => CASOS.filter(c => P.casos[c.id]).length;
  const patenteAtual = () => { let p = 0; for (let n = 1; n <= 5; n++) if (fechados(n) >= PARA_LIBERAR) p = n; return p; };

  function sorteia(n) {
    const todos = doNivel(n);
    const novos = todos.filter(c => !P.casos[c.id]);
    const base = novos.length ? novos : todos.filter(c => !S.caso || c.id !== S.caso.c.id);
    return base[Math.floor(Math.random() * base.length)] || todos[0];
  }

  /* ── telas gerais ── */
  function cabecalho(titulo, cor) {
    return `<header class="topo" style="--c:${cor || "#a98bff"}">
      <button class="ib" data-a="quadro" aria-label="Voltar ao quadro de casos"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>
      <h1>${esc(titulo)}</h1>
      <button class="ib" data-a="cheia" id="btCheia" aria-label="Tela cheia" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>
      <button class="ib" data-a="info" aria-label="Como jogar"><b>i</b></button>
    </header>`;
  }

  function telaCapa() {
    S.caso = null;
    const n = totalFechados();
    app.innerHTML = `<section class="capa">
      <img class="marca" src="${ic("lupa-caderno")}" alt="" width="190" height="190">
      <p class="serie">DEDUÇÃO FISIOLÓGICA</p>
      <h1>Transporte de membrana</h1>
      <p class="papel">Nesta atividade você vive o papel de detetive do corpo humano.</p>
      <p class="chamada">Todo caso começa com um boato que parece verdade. Você junta as pistas e fecha o caso.</p>
      <button class="bt grande" data-a="abrir">${n ? "Continuar a investigação" : "Abrir a investigação"}</button>
      ${n ? `<p class="volta">Você já fechou ${n} de ${CASOS.length} casos.</p>` : ""}
      <p class="assina">© Prof. Mário César Nascimento, PhD · Fisiologia Interativa</p>
    </section>`;
  }

  function manualHTML() {
    return `<h2><img src="${ic("manual")}" alt="" width="44" height="44">Como investigar</h2>
      <ol class="man">
        <li><img src="${ic("boato")}" alt="" width="40" height="40"><span><b>Boato.</b> Alguém solta uma frase que parece verdade. Desconfie.</span></li>
        <li><img src="${ic("aposta")}" alt="" width="40" height="40"><span><b>Aposta.</b> Você chuta antes de ver. Errar a aposta não custa nada.</span></li>
        <li><img src="${ic("pista")}" alt="" width="40" height="40"><span><b>Pistas.</b> Você investiga e marca a pista que decide o caso.</span></li>
        <li><img src="${ic("laudo")}" alt="" width="40" height="40"><span><b>Laudo e reviravolta.</b> O caso muda de lugar. A regra ainda vale?</span></li>
        <li><img src="${ic("carimbo")}" alt="" width="40" height="40"><span><b>Carimbo.</b> Sem tropeçar e sem ligar para o laboratório, o carimbo é dourado.</span></li>
      </ol>
      <p class="man-fim">São cinco patentes, de <b>Olho Vivo</b> a <b>Lenda da Dedução</b>. Feche 2 casos de uma para liberar a próxima. Será que o boato engana você?</p>`;
  }

  function abreManual(primeira) {
    const d = document.getElementById("dlg");
    d.innerHTML = `<div class="dlg-in">${manualHTML()}
      <button class="bt" data-a="${primeira ? "manual-ok" : "fecha-dlg"}">Entendi</button>
      ${primeira ? "" : `<div class="zerar" id="zerar"><button class="lk" data-a="zerar1">Zerar meu progresso</button></div>
      <p class="assina">© Prof. Mário César Nascimento, PhD · Fisiologia Interativa</p>`}</div>`;
    if (d.showModal) d.showModal(); else d.setAttribute("open", "");
  }
  function fechaDlg() { const d = document.getElementById("dlg"); if (d.close) d.close(); else d.removeAttribute("open"); }

  function telaTempo() {
    app.innerHTML = cabecalho("Hoje") + `<section class="tempo">
      <img src="${ic("arquivo")}" alt="" width="110" height="110">
      <h2>Quanto tempo você tem para investigar hoje?</h2>
      <p>O tempo define a sua meta de hoje. O que você fechar fica guardado neste aparelho.</p>
      <div class="grade2">
        <button class="bt t" data-a="tempo" data-m="2"><b>5 min</b><span>2 casos</span></button>
        <button class="bt t" data-a="tempo" data-m="4"><b>10 min</b><span>4 casos</span></button>
        <button class="bt t" data-a="tempo" data-m="7"><b>20 min</b><span>7 casos</span></button>
        <button class="bt t" data-a="tempo" data-m="0"><b>Sem pressa</b><span>sem meta</span></button>
      </div></section>`;
  }

  function carimbos(n) {
    return doNivel(n).map(c => `<i class="cb ${P.casos[c.id] || ""}" title="${esc(c.tit)}"></i>`).join("");
  }

  function telaQuadro() {
    S.caso = null;
    const pa = patenteAtual();
    let h = cabecalho("Quadro de casos") + `<section class="quadro">
      <div class="dist"><img src="${ic("carimbo")}" alt="" width="54" height="54">
        <div><small>Sua patente</small><b>${pa ? PAT[pa].nome : "Em treinamento"}</b>
        <span>${totalFechados()} de ${CASOS.length} casos fechados${P.seq >= 3 ? " · 🔥 faro em chamas" : ""}</span></div></div>`;
    if (S.meta) {
      const pc = Math.min(100, Math.round(S.hoje / S.meta * 100));
      h += `<div class="meta"><span>${S.hoje >= S.meta ? "Meta de hoje batida! Quer mais um?" : `Meta de hoje: ${S.hoje} de ${S.meta} casos`}</span><div class="barra"><i style="width:${pc}%"></i></div></div>`;
    }
    for (let n = 1; n <= 5; n++) {
      const p = PAT[n], lib = liberada(n), f = fechados(n), t = doNivel(n).length;
      h += `<article class="pat ${lib ? "" : "tranc"}" style="--c:${p.cor};--s:${p.sombra}">
        <div class="pat-top"><img src="${ic(lib ? "caso" : "cadeado-fechado")}" alt="" width="52" height="52">
          <div><small>Patente ${n}</small><h2>${p.nome}</h2><p>${p.tema}</p></div></div>
        <p class="como">${p.como}</p>
        <div class="cbs" aria-label="${f} de ${t} casos fechados">${carimbos(n)}</div>
        ${lib ? `<button class="bt cor" data-a="pegar" data-n="${n}">${f >= t ? "Rever um caso" : "Pegar um caso"}</button>`
          : `<p class="falta">Feche ${PARA_LIBERAR} casos de <b>${PAT[n - 1].nome}</b> para liberar.</p>`}
      </article>`;
    }
    h += `<p class="assina">© Prof. Mário César Nascimento, PhD · Fisiologia Interativa</p></section>`;
    app.innerHTML = h;
    window.scrollTo(0, 0);
  }

  /* ── um caso ── */
  function novoCaso(c) {
    const passos = ["boato", "aposta", "inv"]; if (c.selo) passos.push("selo"); passos.push("laudo", "virada");
    S.caso = { c, passos, i: 0, erros: 0, lab: false, aposta: null, st: {} };
    passo();
  }

  function moldura(corpo, rodape) {
    const k = S.caso, c = k.c, p = PAT[c.nv];
    const bolas = k.passos.map((_, j) => `<i class="${j < k.i ? "ok" : j === k.i ? "at" : ""}"></i>`).join("");
    app.innerHTML = cabecalho(p.nome, p.cor) + `<section class="caso" style="--c:${p.cor};--s:${p.sombra}">
      <div class="manchete"><small>${esc(c.onde)}</small><h2>${esc(c.tit)}</h2><div class="bolas" aria-hidden="true">${bolas}</div></div>
      ${corpo}
      <div class="fb" id="fb" role="status" aria-live="polite"></div>
      <div class="rod" id="rod">${rodape || ""}</div>
    </section>`;
    window.scrollTo(0, 0);
  }
  const fb = (t, tipo) => { const e = document.getElementById("fb"); if (e) { e.className = "fb " + (tipo || ""); e.innerHTML = t; } };
  const rod = h => { const e = document.getElementById("rod"); if (e) e.innerHTML = h; };
  const btLab = () => `<button class="bt lab" data-a="lab"><img src="${ic("radio")}" alt="" width="30" height="30">Ligar para o laboratório</button>`;
  const btSegue = t => `<button class="bt cor" data-a="segue">${t}</button>`;
  const cenaHTML = cfg => `<figure class="cenabox">${window.desenhaCena(cfg)}${window.legendaCena(cfg)}</figure>`;
  const etapa = (icone, nome) => `<div class="etapa"><img src="${ic(icone)}" alt="" width="42" height="42"><b>${nome}</b></div>`;

  function opcoes(lista, attr) {
    return `<div class="ops">${lista.map(o => `<button class="op" data-a="${attr}" data-i="${o.i}">${esc(o.t)}</button>`).join("")}</div>`;
  }

  function passo() {
    const k = S.caso, c = k.c, nome = k.passos[k.i];
    k.st = {};
    if (nome === "boato") {
      moldura(etapa("boato", "O boato") + `<blockquote class="boato"><p>“${esc(c.boato.fala)}”</p><cite>${esc(c.boato.quem)}</cite></blockquote>
        ${c.dado ? `<div class="dado"><b>${c.sentido === "inv" ? "O que chegou até você" : "O que você já sabe"}</b><p>${esc(c.dado)}</p></div>` : ""}
        <p class="dica">Parece verdade. Será?</p>`, btSegue("Investigar"));
    }
    else if (nome === "aposta") {
      const a = c.aposta, lista = a.ops ? a.ops : c.inv.suspeitos;
      k.st.ops = embaralha(lista.map((t, i) => ({ t, i })));
      moldura(etapa("aposta", "Sua aposta") + `<p class="q">${esc(a.q)}</p>` + opcoes(k.st.ops, "aposta") +
        `<p class="dica">Aposte antes de ver. Errar aqui não tira o carimbo dourado.</p>`);
    }
    else if (nome === "inv") invPasso();
    else if (nome === "selo") {
      k.st.ops = embaralha(c.selo.ops.map((t, i) => ({ t, i })));
      moldura(etapa("pista", "A pista que selou") + `<p class="q">Qual pista decide este caso?</p>` + opcoes(k.st.ops, "selo"), btLab());
    }
    else if (nome === "laudo") {
      moldura(etapa("laudo", "O laudo") + cenaHTML(c.cena) + `<p class="laudo">${esc(c.laudo)}</p>`, btSegue("Reviravolta"));
    }
    else if (nome === "virada") {
      k.st.ops = embaralha(c.virada.ops.map((t, i) => ({ t, i })));
      moldura(etapa("suspeito", "Reviravolta") + `<p class="q">${esc(c.virada.q)}</p>` + opcoes(k.st.ops, "virada"));
    }
  }

  function apostaTxt() {
    const k = S.caso, c = k.c;
    const lista = c.aposta.ops ? c.aposta.ops : c.inv.suspeitos, certa = c.aposta.ops ? c.aposta.certa : c.inv.culpado;
    const ok = k.aposta === certa;
    return `<p class="aposta-res ${ok ? "ok" : "no"}"><b>Sua aposta:</b> ${esc(lista[k.aposta])} ${ok ? "✔ Bateu!" : "✘ Não bateu. Faz parte."}</p>`;
  }

  /* ── investigação, por tipo ── */
  function invPasso() {
    const k = S.caso, c = k.c, v = c.inv;
    if (v.tipo === "pares") {
      k.st.ops = embaralha(v.pistas.map((t, i) => ({ t, i })));
      moldura(etapa("pista", "As pistas") + cenaHTML(c.cenaAntes) +
        `<div class="regra"><b>A regra</b><p>${esc(v.regra)}</p></div><p class="q">Qual pista ativa a regra?</p>` + opcoes(k.st.ops, "par"), btLab());
    }
    else if (v.tipo === "ese") {
      moldura(etapa("laboratorio", "E se?") + `<div id="cenaSlot">${cenaHTML(c.cenaAntes)}</div>
        <div id="eseRes" class="ese-res"><p class="dica">Tudo funcionando. Agora mude uma coisa só e veja.</p></div>`,
        `<button class="bt cor" data-a="ese">▶ ${esc(v.mudanca)}</button>`);
    }
    else if (v.tipo === "cadeia") {
      k.st.n = 0;
      k.st.pool = embaralha(v.elos.map((t, i) => ({ t, i })).concat(v.falsos.map((t, j) => ({ t, i: -1 - j }))));
      k.st.fora = {};
      desenhaCadeia();
    }
    else if (v.tipo === "suspeitos") {
      k.st.fila = embaralha(Object.keys(v.alibi).map(Number));
      k.st.livres = [];
      k.st.ordemS = embaralha(v.suspeitos.map((t, i) => ({ t, i })));
      k.st.ordemP = embaralha(v.pistas.map((t, i) => ({ t, i })));
      desenhaSuspeitos();
    }
  }

  function desenhaCadeia(msg, tipo) {
    const k = S.caso, c = k.c, v = c.inv, st = k.st;
    const slots = v.elos.map((t, i) => `<li class="${i < st.n ? "cheio" : i === st.n ? "vez" : ""}">${v.andares ? `<small>${v.andares[i]}</small>` : `<small>${i + 1}</small>`}<span>${i < st.n ? esc(t) : i === st.n ? "?" : ""}</span></li>`).join("");
    const pool = st.pool.filter(o => !(o.i >= 0 && o.i < st.n)).map(o => `<button class="op elo" data-a="elo" data-i="${o.i}" ${st.fora[o.i] ? "disabled" : ""}>${esc(o.t)}</button>`).join("");
    const fim = st.n >= v.elos.length;
    const cab = v.andares ? (c.sentido === "inv" ? "De trás para a frente: da vida real até o alvo." : "Do remédio até a vida real.") : "Monte a cadeia, do começo ao fim.";
    moldura(etapa("pista", "A cadeia") + (c.dado ? `<div class="dado mini"><p>${esc(c.dado)}</p></div>` : "") +
      `<p class="q">${cab}</p><ol class="cadeia">${slots}</ol>` + (fim ? apostaTxt() : `<div class="ops">${pool}</div>`),
      fim ? btSegue("Cadeia fechada. Seguir") : btLab());
    if (msg) fb(msg, tipo);
  }

  function desenhaSuspeitos(msg, tipo) {
    const k = S.caso, c = k.c, v = c.inv, st = k.st;
    const alvo = st.fila[0];
    const lista = st.ordemS.map(o => `<li class="${st.livres.includes(o.i) ? "livre" : o.i === alvo ? "alvo" : ""}"><s>${esc(o.t)}</s>${st.livres.includes(o.i) ? `<em>${esc(v.porque[o.i])}</em>` : ""}</li>`).join("");
    let corpo = etapa("suspeito", "Os suspeitos") + `<ul class="susp">${lista}</ul>`;
    if (alvo !== undefined) {
      corpo += `<p class="q">Qual pista dá o álibi de: <b>${esc(v.suspeitos[alvo])}</b>?</p>` + opcoes(st.ordemP, "alibi");
      moldura(corpo, btLab());
    } else {
      corpo += apostaTxt() + `<p class="q">Sobrou um só.</p>`;
      moldura(corpo, btSegue("Fechar o caso com este suspeito"));
    }
    if (msg) fb(msg, tipo);
  }

  /* ── fecho ── */
  function fecho() {
    const k = S.caso, c = k.c, n = c.nv;
    const antesLib = n < 5 && liberada(n + 1);
    const ouro = k.erros === 0 && !k.lab;
    const jaTinha = P.casos[c.id];
    if (ouro) P.casos[c.id] = "ouro"; else if (!jaTinha) P.casos[c.id] = "prata";
    P.seq = ouro ? P.seq + 1 : 0;
    S.hoje++;
    salva();
    const abriu = n < 5 && !antesLib && liberada(n + 1);
    const todos = fechados(n) >= doNivel(n).length;
    const p = PAT[n];
    let extra = "";
    if (abriu) extra += `<p class="novo"><img src="${ic("cadeado-aberto")}" alt="" width="40" height="40"><span>Patente liberada: <b>${PAT[n + 1].nome}</b></span></p>`;
    if (todos && !jaTinha) extra += `<p class="novo"><span>Distintivo completo: todos os casos de <b>${p.nome}</b> fechados.</span></p>`;
    if (P.seq >= 3) extra += `<p class="novo fogo"><span>🔥 Faro em chamas: ${P.seq} carimbos dourados seguidos.</span></p>`;
    if (S.meta && S.hoje === S.meta) extra += `<p class="novo"><span>Meta de hoje batida!</span></p>`;
    if (n === 5 && todos) extra += `<p class="novo"><span>Você fechou todos os casos da Lenda da Dedução. Próxima investigação: por que a membrana tem voltagem?</span></p>`;
    app.innerHTML = cabecalho(p.nome, p.cor) + `<section class="fecho" style="--c:${p.cor};--s:${p.sombra}">
      <div class="selo ${ouro ? "ouro" : "prata"}"><img src="${ic("carimbo")}" alt="" width="120" height="120"><b>CASO FECHADO</b></div>
      <h2>${esc(c.tit)}</h2>
      <p class="res">${ouro ? "Carimbo dourado: sem tropeço e sem ligar para o laboratório." : k.lab ? "Carimbo prateado. Feche sem ligar para o laboratório e ele vira dourado." : `Carimbo prateado: ${k.erros} ${k.erros === 1 ? "suspeito tinha" : "suspeitos tinham"} álibi. Sem tropeço, ele vira dourado.`}</p>
      ${extra}
      <button class="bt cor" data-a="proximo">Próximo caso</button>
      <button class="bt" data-a="quadro">Voltar ao quadro</button>
    </section>`;
    window.scrollTo(0, 0);
  }

  /* ── cliques ── */
  function marca(bt, ok) { bt.classList.add(ok ? "certa" : "errada"); if (!ok) bt.disabled = true; }
  function trava() { app.querySelectorAll(".ops .op").forEach(b => b.disabled = true); }

  document.addEventListener("click", ev => {
    const bt = ev.target.closest("[data-a]"); if (!bt) return;
    const a = bt.dataset.a, k = S.caso, c = k && k.c, i = Number(bt.dataset.i);

    if (a === "abrir") { if (!P.manual) abreManual(true); else telaTempo(); }
    else if (a === "manual-ok") { P.manual = true; salva(); fechaDlg(); telaTempo(); }
    else if (a === "info") abreManual(false);
    else if (a === "fecha-dlg") fechaDlg();
    else if (a === "zerar1") { document.getElementById("zerar").innerHTML = `<p>Apagar todos os carimbos deste aparelho?</p><button class="bt perigo" data-a="zerar2">Sim, apagar</button> <button class="bt" data-a="fecha-dlg">Não</button>`; }
    else if (a === "zerar2") { P = { casos: {}, seq: 0, manual: true }; salva(); S.hoje = 0; fechaDlg(); telaQuadro(); }
    else if (a === "tempo") { S.meta = Number(bt.dataset.m); S.hoje = 0; telaQuadro(); }
    else if (a === "quadro") { if (!P.manual) telaCapa(); else telaQuadro(); }
    else if (a === "pegar") novoCaso(sorteia(Number(bt.dataset.n)));
    else if (a === "proximo") { const n = c.nv; const prox = (fechados(n) >= doNivel(n).length && n < 5 && liberada(n + 1)) ? n + 1 : n; novoCaso(sorteia(prox)); }
    else if (a === "cheia") telaCheia();
    else if (!k) return;

    else if (a === "segue") { k.i++; if (k.i >= k.passos.length) fecho(); else passo(); }
    else if (a === "lab") {
      k.lab = true;
      const nome = k.passos[k.i];
      const dica = nome === "selo" ? "Procure a pista que explica o mecanismo. As outras são verdade, mas não decidem nada." : (c.inv.lab || "Olhe de novo para o desenho.");
      fb(`<b>Laboratório na linha:</b> ${esc(dica)}`, "lab");
      bt.disabled = true;
    }
    else if (a === "aposta") { k.aposta = i; trava(); bt.classList.add("escolha"); fb("Aposta registrada. Agora vamos ver.", "ok"); rod(btSegue("Ver as pistas")); }
    else if (a === "par") {
      const v = c.inv;
      if (i === v.certa) { marca(bt, true); trava(); fb("<b>Essa é a pista.</b> Ela ativa a regra." + apostaTxt(), "ok"); rod(btSegue("Ver o laudo")); }
      else { k.erros++; marca(bt, false); fb("<b>Essa tinha álibi.</b> " + esc(v.alibis[i] || "Olhe a regra de novo."), "no"); }
    }
    else if (a === "ese") {
      const v = c.inv;
      document.getElementById("cenaSlot").innerHTML = cenaHTML(c.cena);
      document.getElementById("eseRes").innerHTML = `<p class="res-t">${esc(v.resultado)}</p><table class="leit">${v.leituras.map(l => `<tr><th>${esc(l[0])}</th><td>${esc(l[1])}</td></tr>`).join("")}</table>` + apostaTxt();
      rod(btSegue("Achar a pista que selou"));
    }
    else if (a === "elo") {
      const v = c.inv, st = k.st;
      if (i === st.n) { st.n++; desenhaCadeia(st.n >= v.elos.length ? "<b>Cadeia fechada.</b> Cada elo puxa o próximo." : "<b>Encaixou.</b> E depois?", "ok"); }
      else if (i < 0) { k.erros++; st.fora[i] = 1; desenhaCadeia("<b>Elo falso.</b> Isso não acontece neste caso.", "no"); }
      else { k.erros++; desenhaCadeia("<b>Esse elo existe, mas ainda não é a vez dele.</b>", "no"); }
    }
    else if (a === "alibi") {
      const v = c.inv, st = k.st, alvo = st.fila[0];
      if (i === v.alibi[alvo]) { st.livres.push(alvo); st.fila.shift(); desenhaSuspeitos("<b>Álibi confirmado.</b> " + esc(v.porque[alvo]), "ok"); }
      else { k.erros++; marca(bt, false); fb(i === v.ruido ? "<b>Pista verdadeira, mas é ruído.</b> Ela não derruba ninguém." : "<b>Essa pista não livra este suspeito.</b> Olhe de novo.", "no"); }
    }
    else if (a === "selo") {
      if (i === c.selo.certa) { marca(bt, true); trava(); fb("<b>É essa.</b> Sem ela, o caso não fecha.", "ok"); rod(btSegue("Ver o laudo")); }
      else { k.erros++; marca(bt, false); fb("<b>Verdade, mas não decide o caso.</b> Olhe de novo.", "no"); }
    }
    else if (a === "virada") {
      const v = c.virada;
      if (i === v.certa) { marca(bt, true); trava(); fb("<b>Isso.</b> " + esc(v.pq), "ok"); rod(btSegue("Carimbar o caso")); }
      else { k.erros++; marca(bt, false); fb("<b>Esse tinha álibi.</b> Volte ao laudo e tente de novo.", "no"); }
    }
  });

  /* ── tela cheia (nativa, com alternativa de foco para o iPhone) ── */
  function telaCheia() {
    const d = document, el = d.documentElement;
    const nativa = el.requestFullscreen || el.webkitRequestFullscreen;
    const ativa = d.fullscreenElement || d.webkitFullscreenElement;
    if (nativa) { if (ativa) (d.exitFullscreen || d.webkitExitFullscreen).call(d); else { try { const r = nativa.call(el); if (r && r.catch) r.catch(() => d.body.classList.toggle("foco")); } catch (e) { d.body.classList.toggle("foco"); } } }
    else d.body.classList.toggle("foco");
    setTimeout(sincCheia, 150);
  }
  function sincCheia() {
    const on = !!(document.fullscreenElement || document.webkitFullscreenElement) || document.body.classList.contains("foco");
    const b = document.getElementById("btCheia"); if (b) { b.setAttribute("aria-pressed", on); b.setAttribute("aria-label", on ? "Sair da tela cheia" : "Tela cheia"); }
  }
  document.addEventListener("fullscreenchange", sincCheia);
  document.addEventListener("webkitfullscreenchange", sincCheia);

  window.__deducao = { P: () => P, S, novoCaso, telaQuadro, CASOS };
  telaCapa();
})();
