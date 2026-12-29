/* Dedução Fisiológica · motor da série (v2). Cada jogo traz o seu casos.js. */
(function () {
  "use strict";
  const CASOS = window.CASOS, PAT = window.PATENTES, JOGO = window.JOGO;
  const KEY = JOGO.chave;
  const PARA_LIBERAR = 2;
  const ASSINA = "© Prof. Mário César Nascimento, PhD · Fisiologia Interativa";
  const app = document.getElementById("app");
  const ic = n => `../motor/icones/${n}.webp`;
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const embaralha = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const placa = (icone, cls) => `<span class="placa ${cls || ""}"><img src="${ic(icone)}" alt=""></span>`;

  /* ── progresso guardado no aparelho ── */
  const VAZIO = () => ({ casos: {}, seq: 0, melhor: 0, raios: 0, manual: false, som: true, vistas: {}, and: null, fichas: {}, puxou: {} });
  let P = VAZIO();
  try { const g = JSON.parse(localStorage.getItem(KEY) || "null"); if (g && g.casos) P = Object.assign(P, g); } catch (e) { }
  const salva = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) { } };

  /* ── sessão ── */
  const S = { meta: 0, hoje: 0, caso: null, rel: null, ultN: 1 };

  const doNivel = n => CASOS.filter(c => c.nv === n);
  const fechados = n => doNivel(n).filter(c => P.casos[c.id]).length;
  const liberada = n => n === 1 || fechados(n - 1) >= Math.min(PARA_LIBERAR, doNivel(n - 1).length);
  const totalFechados = () => CASOS.filter(c => P.casos[c.id]).length;
  const totalOuro = () => CASOS.filter(c => P.casos[c.id] === "ouro").length;
  const patenteAtual = () => { let p = 0; for (let n = 1; n <= 5; n++) if (fechados(n) >= PARA_LIBERAR) p = n; return p; };

  function sorteia(n, evita) {
    const todos = doNivel(n);
    const novos = todos.filter(c => !P.casos[c.id] && c.id !== evita);
    const prata = todos.filter(c => P.casos[c.id] === "prata" && c.id !== evita);
    const base = novos.length ? novos : prata.length ? prata : todos.filter(c => c.id !== evita);
    return base[Math.floor(Math.random() * base.length)] || todos[0];
  }

  /* ── som (curto, baixo, e nada depende dele) ── */
  let AC = null;
  const NOTAS = {
    toque: [[660, .04, .03]], certo: [[660, .09, .06], [880, .13, .06]], tropeco: [[220, .15, .07]],
    carimbo: [[140, .08, .09], [523, .1, .05], [784, .18, .05]], arquivo: [[330, .12, .06], [247, .2, .06]], raio: [[988, .06, .05], [1319, .12, .05]]
  };
  function som(t) {
    if (!P.som) return;
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      if (AC.state === "suspended") AC.resume();
      let t0 = AC.currentTime;
      (NOTAS[t] || []).forEach(([f, d, v]) => {
        const o = AC.createOscillator(), g = AC.createGain();
        o.type = "triangle"; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(v, t0 + .01); g.gain.exponentialRampToValueAtTime(.0001, t0 + d);
        o.connect(g); g.connect(AC.destination); o.start(t0); o.stop(t0 + d + .03); t0 += d * .8;
      });
    } catch (e) { }
  }

  /* ── telas gerais ── */
  function cabecalho(titulo, cor) {
    return `<header class="topo" style="--c:${cor || "#a98bff"}">
      <button class="ib" data-a="quadro" aria-label="Voltar ao quadro de casos"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>
      <h1>${esc(titulo)}</h1>
      <button class="ib" data-a="som" aria-label="${P.som ? "Desligar o som" : "Ligar o som"}" aria-pressed="${P.som}"><svg viewBox="0 0 24 24"><path d="M4 10v4h3l5 4V6L7 10z"/>${P.som ? '<path d="M16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11"/>' : '<path d="M16 9l5 6m0-6l-5 6"/>'}</svg></button>
      <button class="ib" data-a="cheia" id="btCheia" aria-label="Tela cheia" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>
      <button class="ib" data-a="info" aria-label="Como jogar"><b>i</b></button>
    </header>`;
  }

  function telaCapa() {
    S.caso = null;
    const n = totalFechados(), aberto = P.and && CASOS.find(c => c.id === P.and.id);
    app.innerHTML = `<section class="capa">
      <span class="placa capa-ic"><img src="${ic("lupa")}" alt="" width="150" height="150"></span>
      <p class="serie">DEDUÇÃO FISIOLÓGICA</p>
      <h1>${esc(JOGO.titulo)}</h1>
      <p class="papel">Nesta atividade você vive o papel de detetive do corpo humano.</p>
      ${window.CURSO ? window.CURSO.chip() : ""}
      <p class="chamada">Todo caso começa com um boato que parece verdade. Você junta as pistas e fecha o caso.</p>
      ${aberto ? `<button class="bt grande" data-a="retomar">Retomar o caso em aberto</button><button class="bt" data-a="abrir">Ir para o quadro</button>`
        : `<button class="bt grande" data-a="abrir">${n ? "Continuar a investigação" : "Abrir a investigação"}</button>`}
      ${n ? `<p class="volta">Você já fechou ${n} de ${CASOS.length} casos.</p>` : ""}
      <a class="lk" href="../">Outros jogos da série</a>
      <p class="assina">${ASSINA}</p>
    </section>`;
    if (window.CURSO) { window.CURSO.aoMudar = telaCapa; if (!window.CURSO.get()) window.CURSO.pede(telaCapa); }
  }

  function manualHTML() {
    return `<h2>${placa("manual", "p")}Como investigar</h2>
      <ol class="man">
        <li>${placa("boato", "p")}<span><b>Boato.</b> Alguém solta uma frase que parece verdade. Desconfie.</span></li>
        <li>${placa("aposta", "p")}<span><b>Aposta.</b> Você chuta antes de ver. Errar a aposta não custa nada.</span></li>
        <li>${placa("pista", "p")}<span><b>Pistas.</b> Toque uma vez para marcar e de novo para confirmar. Cada tropeço custa uma lupa.</span></li>
        <li>${placa("radio", "p")}<span><b>Laboratório.</b> Travou? Ligue e receba uma dica. Custa o carimbo dourado.</span></li>
        <li>${placa("laudo", "p")}<span><b>Laudo e reviravolta.</b> O caso muda de lugar. A regra ainda vale?</span></li>
        <li>${placa("carimbo", "p")}<span><b>Carimbo.</b> Sem tropeço e sem laboratório, é dourado. Sem lupas, o caso é arquivado e volta para a pilha.</span></li>
      </ol>
      <p class="man-topo">No topo da tela: voltar ao quadro, som, tela cheia e este manual (i).</p>
      <p class="man-fim">São cinco patentes, de <b>Olho Vivo na Fisiologia</b> a <b>Lenda da Dedução Fisiológica</b>. Feche 2 casos de uma para liberar a próxima. Será que o boato engana você?</p>`;
  }

  function abreManual(primeira) {
    const d = document.getElementById("dlg");
    d.innerHTML = `<div class="dlg-in">${manualHTML()}
      <button class="bt" data-a="${primeira ? "manual-ok" : "fecha-dlg"}">Entendi</button>
      ${primeira ? "" : `<p class="nota"><b>Sobre os desenhos.</b> ${esc(JOGO.nota || "São esquemas: fora de escala e simplificados.")} Os casos com remédio explicam o mecanismo e não substituem a orientação de profissionais de saúde.</p>
      <div class="zerar" id="zerar"><button class="lk" data-a="zerar1">Zerar meu progresso</button></div>
      <p class="assina">${ASSINA}</p>`}</div>`;
    if (d.showModal) d.showModal(); else d.setAttribute("open", "");
  }
  function abreFichas() {
    const d = document.getElementById("dlg");
    const itens = CASOS.filter(c => P.fichas[c.id]).map(c => { const f = P.fichas[c.id]; return `<li><b>${esc(c.tit)}</b><span><i>Aposta</i>${esc(f.a)} ${f.ok ? "(bateu)" : "(não bateu" + (f.p ? ": " + esc(f.p.toLowerCase()) : "") + ")"}</span><span><i>Pista</i>${esc(pistaDoCaso(c))}</span><span><i>Laudo</i>${esc(c.laudo)}</span></li>`; }).join("");
    d.innerHTML = `<div class="dlg-in"><h2>${placa("arquivo", "p")}Minhas fichas</h2>${itens ? `<ul class="fichas">${itens}</ul>` : `<p class="man-fim">Nenhum caso fechado ainda. Cada caso fechado deixa aqui a sua aposta, a pista e o laudo.</p>`}<button class="bt" data-a="fecha-dlg">Fechar</button></div>`;
    if (d.showModal) d.showModal(); else d.setAttribute("open", "");
  }
  function fechaDlg() { const d = document.getElementById("dlg"); if (d.close) d.close(); else d.removeAttribute("open"); }

  function telaTempo() {
    app.innerHTML = cabecalho("Hoje") + `<section class="tempo">
      ${placa("tempo", "g")}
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
    return doNivel(n).map(c => { const e = P.casos[c.id] || ""; return `<i class="cb ${e}">${e === "ouro" ? "★" : e === "prata" ? "✓" : ""}</i>`; }).join("");
  }

  function telaQuadro() {
    S.caso = null; S.rel = null;
    const pa = patenteAtual(), aberto = P.and && CASOS.find(c => c.id === P.and.id);
    let h = cabecalho("Quadro de casos") + `<section class="quadro">
      <div class="dist">${placa("carimbo", "m")}
        <div><small>Sua patente</small><b>${pa ? PAT[pa].nome : "Em treinamento"}</b>
        <span>${totalFechados()} de ${CASOS.length} casos · ★ ${totalOuro()} dourados${P.raios ? ` · ⚡ ${P.raios}` : ""}${P.melhor >= 2 ? ` · melhor sequência ${P.melhor}` : ""}</span></div></div>`;
    if (S.meta) {
      const pc = Math.min(100, Math.round(S.hoje / S.meta * 100));
      h += `<div class="meta"><span>${S.hoje >= S.meta ? "Meta de hoje batida! Quer mais um?" : `Meta de hoje: ${S.hoje} de ${S.meta} casos`}</span><div class="barra"><i style="width:${pc}%"></i></div></div>`;
    }
    if (aberto) h += `<button class="bt cor" data-a="retomar">Retomar: ${esc(aberto.tit)}</button>`;
    for (let n = 1; n <= 5; n++) {
      const p = PAT[n], lib = liberada(n), f = fechados(n), t = doNivel(n).length;
      h += `<article class="pat ${lib ? "" : "tranc"}" style="--c:${p.cor};--s:${p.sombra}">
        <div class="pat-top">${placa(lib ? PAT_IC[n] : "cadeado-fechado", "m")}
          <div><small>Patente ${n}</small><h2>${p.nome}</h2><p>${p.tema}</p></div></div>
        <p class="como">${p.como}</p>
        <div class="cbs" aria-label="${f} de ${t} casos fechados">${carimbos(n)}</div>
        ${lib ? `<button class="bt cor" data-a="pegar" data-n="${n}">${f >= t ? "Rever um caso" : "Pegar um caso"}</button>`
          : `<p class="falta">Feche ${PARA_LIBERAR} casos de <b>${PAT[n - 1].nome}</b> para liberar.</p>`}
      </article>`;
    }
    h += `<button class="bt" data-a="fichas">${placa("arquivo", "pp")}Minhas fichas</button><p class="assina">${ASSINA}</p></section>`;
    app.innerHTML = h;
    window.scrollTo(0, 0);
  }

  /* ── um caso ── */
  function novoCaso(c, r) {
    const passos = ["boato", "aposta", "inv"]; if (c.selo) passos.push("selo"); passos.push("laudo", "virada");
    S.caso = { c, passos, i: 0, erros: 0, vidas: PAT[c.nv].lupas, lab: false, aposta: null, trop: {}, st: {} };
    S.rel = null; S.ultN = c.nv;
    if (r) Object.assign(S.caso, { i: Math.min(r.i, passos.length - 1), erros: r.erros, vidas: Math.max(1, r.vidas), lab: r.lab, aposta: r.aposta, trop: r.trop || {} });
    if (S.caso.aposta === null && S.caso.i > 1) S.caso.i = 1;
    passo();
  }
  function guardaAnd() { const k = S.caso; if (!k) return; P.and = { id: k.c.id, i: k.i, erros: k.erros, vidas: k.vidas, lab: k.lab, aposta: k.aposta, trop: k.trop }; salva(); }

  function lupasHTML() {
    const k = S.caso, tot = PAT[k.c.nv].lupas; let h = "";
    for (let j = 0; j < tot; j++) h += `<img src="${ic("lupa")}" alt="" class="${j < k.vidas ? "" : "gasta"}">`;
    return `<div class="lupas" id="lupas" role="img" aria-label="${k.vidas} de ${tot} lupas">${h}</div>`;
  }

  function moldura(corpo, rodape) {
    const k = S.caso, c = k.c, p = PAT[c.nv];
    const bolas = k.passos.map((_, j) => `<i class="${j < k.i ? "ok" : j === k.i ? "at" : ""}"></i>`).join("");
    app.innerHTML = cabecalho(p.nome, p.cor) + `<section class="caso" style="--c:${p.cor};--s:${p.sombra}">
      <div class="manchete"><div class="mt"><small>${esc(c.onde)}</small>${lupasHTML()}</div><h2>${esc(c.tit)}</h2><div class="bolas" aria-hidden="true">${bolas}</div></div>
      ${corpo}
      <div class="fb" id="fb" role="status" aria-live="polite"></div>
      <div class="rod" id="rod">${rodape || ""}</div>
    </section>`;
    window.scrollTo(0, 0);
  }
  const fb = (t, tipo) => { const e = document.getElementById("fb"); if (e) { e.className = "fb " + (tipo || ""); e.innerHTML = t; } };
  const rod = h => { const e = document.getElementById("rod"); if (e) e.innerHTML = h; };
  const btLab = () => `<button class="bt lab" data-a="lab">${placa("radio", "pp")}Ligar para o laboratório</button>`;
  const btSegue = t => `<button class="bt cor" data-a="segue">${t}</button>`;
  const btArq = () => `<button class="bt" data-a="arquivar">Ver o que aconteceu</button>`;
  const etapa = (icone, nome) => `<div class="etapa">${placa(icone)}<b>${nome}</b></div>`;
  const CONF = `<p class="conf">Toque uma vez para marcar e de novo para confirmar.</p>`;

  /* cena: membrana (unidade 1) ou painel de medidores (demais) */
  const SETA = { sobe: "▲", cai: "▼", igual: "●", para: "✖", ok: "✔" };
  function cenaHTML(cfg) {
    if (!cfg) return "";
    if (cfg.painel) return `<figure class="cenabox painel">${cfg.tit ? `<figcaption>${esc(cfg.tit)}</figcaption>` : ""}<div class="med">${cfg.painel.map(m => `<div class="m ${m[1]}"><i>${SETA[m[1]] || "●"}</i><span>${esc(m[0])}</span>${m[2] ? `<b>${esc(m[2])}</b>` : ""}</div>`).join("")}</div></figure>`;
    return `<figure class="cenabox">${window.desenhaCena(cfg)}${window.legendaCena(cfg)}</figure>`;
  }

  function opcoes(lista, attr, cls) {
    return `<div class="ops">${lista.map(o => `<button class="op ${cls || ""}" data-a="${attr}" data-i="${o.i}" ${o.off ? "disabled" : ""}>${esc(o.t)}</button>`).join("")}</div>${CONF}`;
  }

  /* tropeço: custa uma lupa; sem lupas, o caso é arquivado */
  function tropeco(nome) {
    const k = S.caso; k.erros++; k.vidas--; k.trop[nome] = (k.trop[nome] || 0) + 1; som("tropeco");
    const l = document.getElementById("lupas"); if (l) l.outerHTML = lupasHTML();
    guardaAnd();
    return k.vidas <= 0;
  }
  const fimLupas = txt => { trava(); fb(txt + " <b>Era a última lupa.</b>", "no"); rod(btArq()); };

  function apostaInfo() {
    const k = S.caso, c = k.c;
    const lista = c.aposta.ops ? c.aposta.ops : c.inv.suspeitos, certa = c.aposta.ops ? c.aposta.certa : c.inv.culpado;
    return { txt: lista[k.aposta], ok: k.aposta === certa };
  }
  function apostaTxt() {
    const a = apostaInfo();
    return `<p class="aposta-res ${a.ok ? "ok" : "no"}"><b>Sua aposta:</b> ${esc(a.txt)} ${a.ok ? "✔ Bateu!" : "✘ Não bateu. Faz parte."}</p>`;
  }

  function passo() {
    const k = S.caso, c = k.c, nome = k.passos[k.i], p = PAT[c.nv];
    k.st = {};
    guardaAnd();
    if (nome === "boato") {
      const nova = !P.vistas[c.nv];
      moldura((nova ? `<div class="intro-pat"><b>Patente ${c.nv}: ${p.nome}</b><p>${p.como} Você tem ${p.lupas} lupas por caso.</p></div>` : "") +
        etapa("boato", "O boato") + `<blockquote class="boato"><p>“${esc(c.boato.fala)}”</p><cite>${esc(c.boato.quem)}</cite></blockquote>
        ${c.dado ? `<div class="dado"><b>${c.sentido === "inv" ? "O que chegou até você" : "O que você já sabe"}</b><p>${esc(window.CURSO ? window.CURSO.txt(c, "dado") : c.dado)}</p></div>` : ""}
        <p class="dica">Parece verdade. Será?</p>`, btSegue("Investigar"));
    }
    else if (nome === "aposta") {
      const a = c.aposta, lista = a.ops ? a.ops : c.inv.suspeitos;
      k.st.ops = embaralha(lista.map((t, i) => ({ t, i })));
      moldura(etapa("aposta", "Sua aposta") + `<p class="q">${esc(a.q)}</p>` + opcoes(k.st.ops, "aposta", !totalFechados() ? "demo" : "") +
        `<p class="dica">Aposte antes de ver. Errar aqui não custa lupa nem carimbo.</p>`);
    }
    else if (nome === "inv") invPasso();
    else if (nome === "selo") {
      const a = apostaInfo();
      k.st.ops = embaralha(c.selo.ops.map((t, i) => ({ t, i })));
      moldura(etapa("pista", "A pista que selou") + `<p class="q">${a.ok ? "Sua aposta bateu. Qual pista sustenta ela?" : "Sua aposta não bateu. Qual pista faz você mudar de ideia?"}</p>` + opcoes(k.st.ops, "selo"), btLab());
    }
    else if (nome === "laudo") {
      moldura(etapa("laudo", "O laudo") + cenaHTML(c.cena) + `<p class="laudo">${esc(c.laudo)}</p>`, btSegue("Reviravolta"));
    }
    else if (nome === "virada") {
      k.st.ops = embaralha(c.virada.ops.map((t, i) => ({ t, i })));
      moldura(etapa("dica", "Reviravolta") + `<p class="q">${esc(c.virada.q)}</p>` + opcoes(k.st.ops, "virada"));
    }
  }

  /* ── investigação, por tipo ── */
  function invPasso() {
    const k = S.caso, c = k.c, v = c.inv;
    if (v.tipo === "pares") {
      k.st.ops = embaralha(v.pistas.map((t, i) => ({ t, i })));
      moldura(etapa("lupa", "As pistas") + cenaHTML(c.cenaAntes) +
        `<div class="regra"><b>A regra</b><p>${esc(v.regra)}</p></div><p class="q">Qual pista ativa a regra?</p>` + opcoes(k.st.ops, "par"), btLab());
    }
    else if (v.tipo === "ese") {
      k.st.ops = embaralha(v.teste.ops.map((t, i) => ({ t, i })));
      moldura(etapa("laboratorio", "E se?") + `<div id="cenaSlot">${cenaHTML(c.cenaAntes)}</div>
        <div id="eseRes" class="ese-res"><p class="q">${esc(v.teste.q)}</p>${opcoes(k.st.ops, "teste")}</div>`, btLab());
    }
    else if (v.tipo === "cadeia") {
      k.st.n = 0;
      k.st.pool = embaralha(v.elos.map((t, i) => ({ t, i })).concat(v.falsos.map((t, j) => ({ t, i: -1 - j }))));
      k.st.fora = {};
      desenhaCadeia();
    }
    else if (v.tipo === "suspeitos") {
      k.st.fila = embaralha(Object.keys(v.alibi).map(Number));
      k.st.livres = []; k.st.fora = {};
      k.st.ordemS = embaralha(v.suspeitos.map((t, i) => ({ t, i })));
      k.st.ordemP = embaralha(v.pistas.map((t, i) => ({ t, i })));
      desenhaSuspeitos();
    }
  }

  function desenhaCadeia(msg, tipo, morto) {
    const k = S.caso, c = k.c, v = c.inv, st = k.st;
    const slots = v.elos.map((t, i) => `<li class="${i < st.n ? "cheio" : i === st.n ? "vez" : ""}">${v.andares ? `<small>${v.andares[i]}</small>` : `<small>${i + 1}</small>`}<span>${i < st.n ? esc(t) : i === st.n ? "?" : ""}</span></li>`).join("");
    const pool = st.pool.filter(o => !(o.i >= 0 && o.i < st.n)).map(o => ({ t: o.t, i: o.i, off: !!st.fora[o.i] || morto }));
    const fim = st.n >= v.elos.length;
    const cab = v.andares ? (c.sentido === "inv" ? "De trás para a frente: da vida real até o alvo." : "Do começo até a vida real.") : "Monte a cadeia, do começo ao fim.";
    moldura(etapa("novelo", "A cadeia") + (c.dado ? `<div class="dado mini"><p>${esc(window.CURSO ? window.CURSO.txt(c, "dado") : c.dado)}</p></div>` : "") +
      `<p class="q">${cab}</p><ol class="cadeia">${slots}</ol>` + (fim ? apostaTxt() : opcoes(pool, "elo", "elo")),
      morto ? btArq() : fim ? btSegue("Cadeia fechada. Seguir") : btLab());
    if (msg) fb(msg, tipo);
  }

  function desenhaSuspeitos(msg, tipo, morto) {
    const k = S.caso, c = k.c, v = c.inv, st = k.st;
    const alvo = st.fila[0];
    const lista = st.ordemS.map(o => `<li class="${st.livres.includes(o.i) ? "livre" : o.i === alvo ? "alvo" : ""}"><s>${esc(o.t)}</s>${st.livres.includes(o.i) ? `<em>${esc(v.porque[o.i])}</em>` : ""}</li>`).join("");
    let corpo = etapa("suspeito", "Os suspeitos") + `<ul class="susp">${lista}</ul>`;
    if (alvo !== undefined) {
      corpo += `<p class="q">Qual pista dá o álibi de: <b>${esc(v.suspeitos[alvo])}</b>?</p>` + opcoes(st.ordemP.map(o => ({ t: o.t, i: o.i, off: !!st.fora[o.i] || morto })), "alibi");
      moldura(corpo, morto ? btArq() : btLab());
    } else {
      corpo += apostaTxt() + `<p class="q">Sobrou um só.</p>`;
      moldura(corpo, btSegue("Fechar o caso com este suspeito"));
    }
    if (msg) fb(msg, tipo);
  }

  /* ── fecho e arquivo ── */
  const PAT_IC = [null, "binoculo", "pista", "novelo", "suspeito", "trofeu"];
  const PUXOU = ["Fui pelo senso comum", "Troquei causa e efeito", "Não conhecia o mecanismo", "Chutei"];
  const NOMES = { par: "nas pistas", teste: "na escolha do teste", elo: "na cadeia", alibi: "nos álibis", selo: "na pista que selou", virada: "na reviravolta" };
  function ondeTropecou(k) { return Object.keys(k.trop).map(n => `${NOMES[n]} (${k.trop[n]})`).join(", "); }
  function pistaDoCaso(c) { const v = c.inv; return c.selo ? c.selo.ops[c.selo.certa] : v.tipo === "pares" ? v.pistas[v.certa] : v.suspeitos[v.culpado]; }
  function fichaHTML(k) {
    const c = k.c, a = apostaInfo();
    return `<div class="ficha"><b>Ficha do caso</b>
      <p><i>Sua aposta</i>${esc(a.txt)} ${a.ok ? "(bateu)" : "(não bateu)"}</p>
      <p><i>${c.inv.tipo === "suspeitos" ? "Quem ficou sem álibi" : "A pista que selou"}</i>${esc(pistaDoCaso(c))}</p>
      <details><summary>Reler o laudo</summary><p>${esc(c.laudo)}</p></details></div>`;
  }

  function fecho() {
    const k = S.caso, c = k.c, n = c.nv;
    const antesLib = n < 5 && liberada(n + 1);
    const ouro = k.erros === 0 && !k.lab;
    const tinha = P.casos[c.id];
    if (ouro) P.casos[c.id] = "ouro"; else if (!tinha) P.casos[c.id] = "prata";
    P.seq = ouro ? P.seq + 1 : 0; if (P.seq > P.melhor) P.melhor = P.seq;
    P.and = null; S.hoje++;
    const ai = apostaInfo(); P.fichas[c.id] = { a: ai.txt, ok: ai.ok, t: ondeTropecou(k), lab: k.lab };
    salva(); som("carimbo");
    const abriu = n < 5 && !antesLib && liberada(n + 1);
    const todos = fechados(n) >= doNivel(n).length;
    const p = PAT[n];
    let extra = "";
    if (tinha === "prata" && ouro) extra += `<p class="novo"><span>Subiu: este caso era prateado e agora é <b>dourado</b>.</span></p>`;
    if (abriu) extra += `<p class="novo">${placa("cadeado-aberto", "p")}<span>Patente liberada: <b>${PAT[n + 1].nome}</b></span></p>`;
    if (todos && !tinha) extra += `<p class="novo"><span>Distintivo completo: todos os casos de <b>${p.nome}</b> fechados.</span></p>`;
    if (P.seq >= 3) extra += `<p class="novo fogo"><span>🔥 Faro em chamas: ${P.seq} carimbos dourados seguidos.</span></p>`;
    if (S.meta && S.hoje === S.meta) extra += `<p class="novo"><span>Meta de hoje batida!</span></p>`;
    if (n === 5 && todos && JOGO.proxima) extra += `<p class="novo"><span>Você fechou todos os casos da Lenda da Dedução Fisiológica. Próxima investigação: ${esc(JOGO.proxima)}</span></p>`;
    const onde = ondeTropecou(k);
    const res = ouro ? "Carimbo dourado: sem tropeço e sem laboratório."
      : `Carimbo prateado. ${onde ? `Você tropeçou ${onde}. ` : ""}${k.lab ? "Você ligou para o laboratório. " : ""}Releia o laudo e tente de novo: ele pode virar dourado.`;
    const relOk = totalFechados() >= 3 && Math.random() < 0.34;
    app.innerHTML = cabecalho(p.nome, p.cor) + `<section class="fecho" style="--c:${p.cor};--s:${p.sombra}">
      <div class="selo ${ouro ? "ouro" : "prata"}"><img src="${ic("carimbo")}" alt="" width="104" height="104"><b>CASO FECHADO</b></div>
      <h2>${esc(c.tit)}</h2>
      <p class="res">${res}</p>
      ${extra}
      ${fichaHTML(k)}
      ${ai.ok ? "" : `<div class="puxou" id="puxou"><b>Sua aposta não bateu. O que puxou você?</b><div>${PUXOU.map((t, j) => `<button class="chip" data-a="puxou" data-i="${j}">${t}</button>`).join("")}</div></div>`}
      ${relOk ? `<button class="bt raio" data-a="relampago-abre">${placa("raio", "pp")}Caso relâmpago</button>` : ""}
      <button class="bt cor" data-a="proximo">Próximo caso</button>
      <button class="bt" data-a="quadro">Voltar ao quadro</button>
    </section>`;
    window.scrollTo(0, 0);
  }

  function arquivado() {
    const k = S.caso, c = k.c, p = PAT[c.nv];
    P.seq = 0; P.and = null; salva(); som("arquivo");
    app.innerHTML = cabecalho(p.nome, p.cor) + `<section class="fecho arq" style="--c:${p.cor};--s:${p.sombra}">
      ${placa("fita", "g")}
      <h2>Caso arquivado sem solução</h2>
      <p class="res">As lupas acabaram. O caso <b>${esc(c.tit)}</b> volta para a pilha e você pode reabrir quando quiser.</p>
      <p class="novo"><span>Você tropeçou ${ondeTropecou(k)}. Releia o que o jogo respondeu em cada tropeço: a pista está lá.</span></p>
      <button class="bt cor" data-a="reabrir">Reabrir este caso</button>
      <button class="bt" data-a="outro">Pegar outro caso</button>
      <button class="bt" data-a="quadro">Voltar ao quadro</button>
    </section>`;
    window.scrollTo(0, 0);
  }

  /* ── caso relâmpago: boato ou fato? ── */
  function telaRelampago() {
    const fora = window.SEM_RELAMPAGO || [];
    const boatos = CASOS.filter(c => P.casos[c.id] && !fora.includes(c.id)).map(c => ({ t: c.boato.fala, fato: false, exp: c.laudo }));
    const fatos = (window.FATOS || []).map(t => ({ t, fato: true, exp: "" }));
    const lista = (Math.random() < 0.5 || !boatos.length) && fatos.length ? fatos : boatos;
    S.rel = lista[Math.floor(Math.random() * lista.length)]; S.caso = null;
    app.innerHTML = cabecalho("Caso relâmpago", "#ffc93c") + `<section class="caso rel" style="--c:#ffc93c;--s:#b8860b">
      <div class="etapa">${placa("raio")}<b>Boato ou fato?</b></div>
      <blockquote class="boato"><p>“${esc(S.rel.t)}”</p></blockquote>
      <div class="ops dupla"><button class="op" data-a="relampago" data-i="0">É boato</button><button class="op" data-a="relampago" data-i="1">É fato</button></div>${CONF}
      <div class="fb" id="fb" role="status" aria-live="polite"></div>
      <div class="rod" id="rod"></div></section>`;
    window.scrollTo(0, 0);
  }

  /* ── cliques ── */
  function marca(bt, ok) { bt.classList.add(ok ? "certa" : "errada"); if (!ok) bt.disabled = true; }
  function trava() { app.querySelectorAll(".ops .op").forEach(b => b.disabled = true); }
  const PICKS = ["aposta", "par", "selo", "virada", "alibi", "elo", "teste", "relampago"];

  document.addEventListener("click", ev => {
    const bt = ev.target.closest("[data-a]"); if (!bt) return;
    const a = bt.dataset.a, k = S.caso, c = k && k.c, i = Number(bt.dataset.i);

    /* dois toques: o primeiro marca, o segundo confirma (toque sem querer não vira jogada) */
    if (PICKS.includes(a)) {
      if (!bt.classList.contains("armada")) {
        app.querySelectorAll(".op.armada").forEach(b => b.classList.remove("armada"));
        bt.classList.add("armada"); som("toque"); return;
      }
      bt.classList.remove("armada");
    }

    if (a === "abrir") { if (!P.manual) abreManual(true); else telaTempo(); }
    else if (a === "manual-ok") { P.manual = true; salva(); fechaDlg(); telaTempo(); }
    else if (a === "info") abreManual(false);
    else if (a === "fecha-dlg") fechaDlg();
    else if (a === "zerar1") { document.getElementById("zerar").innerHTML = `<p>Apagar todos os carimbos deste aparelho?</p><button class="bt perigo" data-a="zerar2">Sim, apagar</button> <button class="bt" data-a="fecha-dlg">Não</button>`; }
    else if (a === "zerar2") { const s = P.som; P = VAZIO(); P.manual = true; P.som = s; salva(); S.hoje = 0; fechaDlg(); telaQuadro(); }
    else if (a === "tempo") { S.meta = Number(bt.dataset.m); S.hoje = 0; if (!totalFechados() && !P.and) novoCaso(sorteia(1)); else telaQuadro(); }
    else if (a === "quadro") { if (!P.manual) telaCapa(); else telaQuadro(); }
    else if (a === "retomar") { const r = P.and, cc = r && CASOS.find(x => x.id === r.id); if (cc) novoCaso(cc, r); else telaQuadro(); }
    else if (a === "pegar") novoCaso(sorteia(Number(bt.dataset.n)));
    else if (a === "proximo") { const n = S.ultN; const prox = (fechados(n) >= doNivel(n).length && n < 5 && liberada(n + 1)) ? n + 1 : n; novoCaso(sorteia(prox, c && c.id)); }
    else if (a === "reabrir") novoCaso(c);
    else if (a === "outro") novoCaso(sorteia(c.nv, c.id));
    else if (a === "som") { P.som = !P.som; salva(); const t = document.querySelector(".topo"); if (t) t.outerHTML = cabecalho(t.querySelector("h1").textContent, t.style.getPropertyValue("--c")); som("toque"); }
    else if (a === "cheia") telaCheia();
    else if (a === "relampago-abre") telaRelampago();
    else if (a === "puxou") { const t = PUXOU[i]; P.puxou[t] = (P.puxou[t] || 0) + 1; if (c && P.fichas[c.id]) P.fichas[c.id].p = t; salva(); document.getElementById("puxou").innerHTML = `<b>Anotado na ficha:</b> ${t.toLowerCase()}. Na próxima aposta, desconfie disso primeiro.`; }
    else if (a === "fichas") abreFichas();
    else if (a === "relampago") {
      const r = S.rel, ok = (i === 1) === r.fato; trava(); marca(bt, ok);
      if (ok) { P.raios++; salva(); som("raio"); fb(`<b>⚡ Na mosca.</b> ${r.fato ? "É fato." : "É boato. " + esc(r.exp)}`, "ok"); }
      else { som("tropeco"); fb(`<b>Dessa vez o boato venceu.</b> ${r.fato ? "Isso é fato." : "Isso é boato. " + esc(r.exp)}`, "no"); }
      rod(`<button class="bt cor" data-a="proximo">Próximo caso</button><button class="bt" data-a="quadro">Voltar ao quadro</button>`);
    }
    else if (!k) return;

    else if (a === "segue") { if (k.passos[k.i] === "boato" && !P.vistas[c.nv]) { P.vistas[c.nv] = true; salva(); } k.i++; if (k.i >= k.passos.length) fecho(); else passo(); }
    else if (a === "arquivar") arquivado();
    else if (a === "lab") {
      k.lab = true; guardaAnd();
      const dica = k.passos[k.i] === "selo" ? "Procure a pista que explica o mecanismo. As outras são verdade, mas não decidem o caso." : (c.inv.lab || "Volte ao que o caso mostrou.");
      fb(`<b>Laboratório na linha:</b> ${esc(dica)}`, "lab");
      bt.disabled = true;
    }
    else if (a === "aposta") { k.aposta = i; guardaAnd(); trava(); bt.classList.add("escolha"); fb("Aposta registrada. Agora vamos ver.", "ok"); rod(btSegue("Ver as pistas")); }
    else if (a === "par") {
      const v = c.inv;
      if (i === v.certa) { marca(bt, true); trava(); som("certo"); fb("<b>Essa é a pista.</b> Ela ativa a regra." + apostaTxt(), "ok"); rod(btSegue("Ver o laudo")); }
      else { marca(bt, false); const txt = "<b>Essa tinha álibi.</b> " + esc(v.alibis[i] || "Olhe a regra de novo."); if (tropeco("par")) fimLupas(txt); else fb(txt, "no"); }
    }
    else if (a === "teste") {
      const v = c.inv, t = v.teste;
      if (i === t.certa) {
        marca(bt, true); trava(); som("certo");
        fb("<b>Bom teste.</b> Ele pode desmentir o boato. Agora rode.", "ok");
        rod(`<button class="bt cor" data-a="ese">▶ ${esc(v.mudanca)}</button>`);
      } else { marca(bt, false); const txt = "<b>Esse teste não separa as ideias.</b> " + esc(t.pqs[i] || ""); if (tropeco("teste")) fimLupas(txt); else fb(txt, "no"); }
    }
    else if (a === "ese") {
      const v = c.inv;
      document.getElementById("cenaSlot").innerHTML = cenaHTML(c.cena);
      document.getElementById("eseRes").innerHTML = `<p class="res-t">${esc(v.resultado)}</p><table class="leit">${v.leituras.map(l => `<tr><th>${esc(l[0])}</th><td>${esc(l[1])}</td></tr>`).join("")}</table>` + apostaTxt();
      fb("", ""); rod(btSegue("Achar a pista que selou"));
    }
    else if (a === "elo") {
      const v = c.inv, st = k.st;
      if (i === st.n) { st.n++; som("certo"); desenhaCadeia(st.n >= v.elos.length ? "<b>Cadeia fechada.</b> Cada elo puxa o próximo." : "<b>Encaixou.</b> E depois?", "ok"); }
      else {
        let txt;
        if (i < 0) { st.fora[i] = 1; txt = "<b>Elo falso.</b> " + esc((v.pqf && v.pqf[-1 - i]) || ""); }
        else txt = `<b>Esse elo existe, mas ainda não é a vez dele.</b> ${st.n ? `Pense: “${esc(v.elos[st.n - 1])}” leva direto a quê?` : (v.andares ? "Comece pelo andar “" + esc(v.andares[0]) + "”." : "Qual deles vem primeiro de todos?")}`;
        const morto = tropeco("elo");
        desenhaCadeia(txt + (morto ? " <b>Era a última lupa.</b>" : ""), "no", morto);
      }
    }
    else if (a === "alibi") {
      const v = c.inv, st = k.st, alvo = st.fila[0];
      if (i === v.alibi[alvo]) { st.livres.push(alvo); st.fila.shift(); som("certo"); desenhaSuspeitos("<b>Álibi confirmado.</b> " + esc(v.porque[alvo]), "ok"); }
      else {
        const dono = Object.keys(v.alibi).find(s => v.alibi[s] === i);
        const txt = i === v.ruido ? "<b>Pista verdadeira, mas é ruído.</b> Ela não mostra nada que algum suspeito não pudesse fazer."
          : `<b>Essa pista não livra este suspeito.</b> ${dono !== undefined ? "Ela serve contra outro: " + esc(v.suspeitos[dono]) + "." : ""}`;
        if (i === v.ruido) st.fora[i] = 1;
        const morto = tropeco("alibi");
        desenhaSuspeitos(txt + (morto ? " <b>Era a última lupa.</b>" : ""), "no", morto);
      }
    }
    else if (a === "selo") {
      if (i === c.selo.certa) { marca(bt, true); trava(); som("certo"); fb("<b>É essa.</b> Sem ela, o caso não fecha.", "ok"); rod(btSegue("Ver o laudo")); }
      else { marca(bt, false); const v = c.inv, alvo = v.tipo === "ese" ? v.leituras[v.leituras.length - 1].join(": ") : v.elos[c.sentido === "inv" ? 0 : v.elos.length - 1];
        const txt = `<b>É verdade, mas não decide este caso.</b> Ela não explica isto: “${esc(alvo)}”.`; if (tropeco("selo")) fimLupas(txt); else fb(txt, "no"); }
    }
    else if (a === "virada") {
      const v = c.virada;
      if (i === v.certa) { marca(bt, true); trava(); som("certo"); fb("<b>Isso.</b> " + esc(v.pq), "ok"); rod(btSegue("Carimbar o caso")); }
      else { marca(bt, false); const txt = "<b>Esse tinha álibi.</b> " + esc((v.pqs && v.pqs[i]) || "Volte ao laudo."); if (tropeco("virada")) fimLupas(txt); else fb(txt, "no"); }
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

  window.__deducao = { P: () => P, S, novoCaso, telaQuadro, telaRelampago, CASOS, PAT, liberada, fechados };
  telaCapa();
})();
