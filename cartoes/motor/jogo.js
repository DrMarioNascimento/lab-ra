/* Lado Certo · Efeito Dominó · Ponto Certo · um motor, três jeitos de jogar.
   window.MODO diz o jogo ("lado" | "domino" | "ponto"); window.CARTOES traz o banco da unidade. */
(function () {
  "use strict";
  var M = window.MODO, D = window.CARTOES || null, app = document.getElementById("app"), dlg = document.getElementById("dlg");
  var IC = "../icones/";
  var JOGOS = {
    lado: { nome: "Lado Certo", pasta: "lado-certo", linha: "Cada caso no lado certo.", papel: "Chegam casos, um por vez, e você decide de que lado cada um fica." },
    domino: { nome: "Efeito Dominó", pasta: "efeito-domino", linha: "Uma coisa puxa a outra.", papel: "Algo acontece no corpo e você monta, peça por peça, o que vem logo depois." },
    ponto: { nome: "Ponto Certo", pasta: "ponto-certo", linha: "Cada caso no seu ponto da linha.", papel: "Você recebe casos e põe cada um no ponto certo, entre dois extremos." }
  };
  var G = JOGOS[M];
  var UNIS = [["celular", "Membrana, potenciais e sinapse"], ["muscular", "Músculo e movimento"], ["osteoarticular", "Osso, cálcio e articulações"], ["cardiovascular", "Sangue, coração e vasos"], ["respiratorio", "Respiração"]];
  var CORES = [["#5fe0c8", "#1ea58d"], ["#6fb6ff", "#2f78d0"], ["#ffd16b", "#e39a1c"], ["#ff9a8a", "#e0574a"], ["#c9a6ff", "#7d55d6"]];
  var VIDAS = 3, CORTE = 0.7, TEMPO = 16, BONUS = 3;
  var FASES = D ? D[M] : [];

  /* ---------- progresso no aparelho ---------- */
  var CH = "cartoes-" + M + "-" + (D ? D.u : "x") + "-v1";
  var P = { visto: false, som: true, fases: {} };
  try { var g = JSON.parse(localStorage.getItem(CH) || "null"); if (g && typeof g === "object") { P.visto = !!g.visto; P.som = g.som !== false; P.fases = g.fases || {}; } } catch (e) { }
  function salva() { try { localStorage.setItem(CH, JSON.stringify(P)); } catch (e) { } }
  function liberada(n) { return n === 1 || !!(P.fases[n - 1] && P.fases[n - 1].passou); }

  /* ---------- som ---------- */
  var ctx = null;
  function bip(f, d, tipo, v) {
    if (!P.som) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      var o = ctx.createOscillator(), gn = ctx.createGain();
      o.type = tipo || "sine"; o.frequency.value = f; gn.gain.value = v || 0.06;
      o.connect(gn); gn.connect(ctx.destination); o.start();
      gn.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + d); o.stop(ctx.currentTime + d);
    } catch (e) { }
  }
  function somCerto() { bip(660, 0.12, "triangle"); setTimeout(function () { bip(880, 0.16, "triangle"); }, 90); }
  function somErro() { bip(170, 0.25, "sawtooth", 0.05); }
  function somCombo() { [660, 880, 1040, 1320].forEach(function (f, i) { setTimeout(function () { bip(f, 0.14, "triangle"); }, i * 80); }); }

  /* ---------- utilidades ---------- */
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function embaralha(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function img(n, cls) { return '<img class="' + (cls || "") + '" src="' + IC + n + '.webp" alt="">'; }
  function cor(n) { var c = CORES[(n - 1) % CORES.length]; return '--c:' + c[0] + ';--s:' + c[1]; }
  function topo(meio) {
    return '<header class="topo"><button class="rd" data-a="capa" aria-label="Início">' + img(M) + '</button><div class="tt">' + meio + '</div>' +
      '<button class="rd txt" data-a="som" aria-label="Som">' + (P.som ? "🔊" : "🔇") + '</button><button class="rd txt" data-a="manual" aria-label="Como jogar">i</button></header>';
  }
  function estagio() { var c = window.CURSO && window.CURSO.get(); return c === "lic" ? "numa escola" : c === "fisio" ? "numa clínica" : "num programa de treino e reabilitação"; }
  function chipCurso() { return window.CURSO ? '<p class="linha-curso">' + window.CURSO.chip() + '</p>' : ""; }
  function vidasHtml() { var h = ""; for (var v = 0; v < VIDAS; v++) h += img("vida", v < J.vidas ? "" : "off"); return h; }

  /* ---------- manual ---------- */
  var MAN = {
    lado: '<ol><li><b>Leia o caso</b> no cartão.</li><li><b>Toque no lado</b> em que ele fica, antes de o tempo acabar.</li><li><b>Leia o porquê</b> e siga.</li></ol>' +
      '<p>Acertou, +2. Três seguidas ou mais, +1 a cada acerto. Você tem ' + VIDAS + ' vidas e perde uma a cada erro.</p>' +
      '<p class="dica">Não decore a palavra: pense no que está acontecendo no caso.</p><p class="isca">Tem caso que parece de um lado e é do outro.</p>',
    domino: '<ol><li><b>Leia o que aconteceu</b> na peça do raio.</li><li><b>Escolha o que vem logo depois.</b> Só o próximo passo, sem pular.</li><li><b>Monte a corrente até o fim.</b></li></ol>' +
      '<p>Cada peça certa vale +2. Corrente inteira sem erro, +' + BONUS + '. Errou, a corrente quebra: você perde uma das ' + VIDAS + ' vidas e a peça certa aparece.</p>' +
      '<p class="dica">Cuidado com a peça que é verdade, mas só acontece mais adiante.</p><p class="isca">Aqui não tem relógio. Pense antes de derrubar a peça.</p>',
    ponto: '<ol><li><b>Leia a pergunta</b> e os dois extremos da linha.</li><li><b>Toque numa vaga</b> para pôr o caso que está na sua mão.</li><li><b>Mudou de ideia?</b> Toque no caso e ele volta para a mão.</li><li><b>Toque em Conferir</b> quando a linha estiver cheia.</li></ol>' +
      '<p>Ponto exato vale +3. Uma casa ao lado vale +1.</p>' +
      '<p class="dica">Compare os casos entre si: quem fica acima de quem?</p><p class="isca">Aqui não tem relógio. Os casos do meio são os que mais enganam.</p>'
  };
  function manual(primeira) {
    dlg.innerHTML = '<div class="man"><h2>' + img(M) + ' Como jogar</h2>' +
      '<p class="papel">Nesta atividade você vive o papel de quem faz estágio ' + estagio() + '. ' + G.papel + '</p>' + MAN[M] +
      '<button class="bt g" data-a="fecha">Entendi</button></div>';
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    if (primeira) { P.visto = true; salva(); }
  }

  /* ---------- capa ---------- */
  function semUnidade() {
    app.innerHTML = '<header class="topo"><span class="rd">' + img(M) + '</span><div class="tt"><b>' + G.nome + '</b><small>' + G.linha + '</small></div></header><section class="capa">' +
      '<div class="heroi">' + img(M, "gr") + '<div><h1>' + G.nome + '</h1><p>' + G.linha + '</p></div></div>' +
      '<p class="papel">Escolha o assunto para começar.</p><div class="unis">' +
      UNIS.map(function (u, k) { return '<a class="uni" style="' + cor(k + 1) + '" href="?u=' + u[0] + '">' + esc(u[1]) + '</a>'; }).join("") +
      '</div><p class="assina">© Prof. Mário César Nascimento, PhD · Fisiologia Interativa</p></section>';
  }
  function capa() {
    para();
    if (!D) return semUnidade();
    var h = topo('<b>' + G.nome + '</b><small>' + esc(D.titulo) + '</small>') + '<section class="capa">' +
      '<div class="heroi">' + img(M, "gr") + '<div><h1>' + G.nome + '</h1><p>' + esc(D.titulo) + '</p></div></div>' +
      '<p class="papel">Você faz estágio ' + estagio() + '. ' + G.papel + '</p>' + chipCurso() + '<div class="fases">';
    FASES.forEach(function (f, k) {
      var n = k + 1, r = P.fases[n], lib = liberada(n);
      h += '<button class="fase' + (lib ? "" : " tr") + '" ' + (lib ? 'data-a="joga" data-n="' + n + '"' : "disabled") + ' style="' + cor(n) + '">' +
        '<span class="nf">' + (lib ? n : "🔒") + '</span><span class="tx"><b>' + esc(f.nome) + '</b><small>' + esc(f.como) + '</small>' +
        '<em>' + (r ? "Melhor: " + r.melhor + " pontos" + (r.passou ? " · concluída" : "") : (lib ? "Toque para jogar" : "Conclua a fase " + (n - 1))) + '</em></span>' +
        (r && r.limpa ? img("estrela", "st") : "") + '</button>';
    });
    h += '</div><div class="outras">' + Object.keys(JOGOS).filter(function (k) { return k !== M; }).map(function (k) {
      return '<a class="outra" href="../' + JOGOS[k].pasta + '/?u=' + D.u + '">' + img(k) + '<span>Jogar também: <b>' + JOGOS[k].nome + '</b></span></a>';
    }).join("") + '</div><p class="assina">© Prof. Mário César Nascimento, PhD · Fisiologia Interativa</p></section>';
    app.innerHTML = h;
    if (window.CURSO) { window.CURSO.aoMudar = capa; if (!window.CURSO.get()) return window.CURSO.pede(capa); }
    if (!P.visto) manual(true);
  }

  /* ---------- partida ---------- */
  var J = null, relogio = null;
  function para() { if (relogio) { clearInterval(relogio); relogio = null; } }
  function joga(n) {
    var f = FASES[n - 1];
    J = { n: n, f: f, pts: 0, vidas: VIDAS, certos: 0, total: 0, reg: [], etapa: "" };
    if (M === "lado") { J.fila = embaralha(f.cartas); J.total = J.fila.length; J.i = 0; J.seq = 0; passoLado(); }
    if (M === "domino") { J.fila = embaralha(f.correntes); J.total = J.fila.reduce(function (s, c) { return s + c.elos.length; }, 0); J.ci = 0; J.ei = 0; J.inteira = true; J.nova = false; passoDomino(); }
    if (M === "ponto") { J.casos = embaralha(f.casos.map(function (c, k) { return k; })); J.vagas = f.casos.map(function () { return null; }); J.mao = 0; J.total = f.casos.length; J.max = 3 * J.total; J.etapa = "poe"; telaPonto(); }
  }
  function cabeca() { return topo('<b>Fase ' + J.n + ' · ' + esc(J.f.nome) + '</b><small>' + esc(D.titulo) + '</small>'); }
  function placar(extra) { return '<div class="placar"><span class="pt"><b id="pts">' + J.pts + '</b> pontos' + (extra || "") + '</span>' + (M === "ponto" ? "" : '<span class="vd">' + vidasHtml() + '</span>') + '</div>'; }

  /* ----- Lado Certo ----- */
  function passoLado() {
    para();
    if (J.i >= J.fila.length || J.vidas <= 0) return fim();
    J.etapa = "esc"; J.resta = TEMPO; J.t0 = Date.now(); J.pick = null;
    telaLado();
    relogio = setInterval(function () {
      J.resta = TEMPO - (Date.now() - J.t0) / 1000;
      var b = document.getElementById("barra"); if (b) b.style.transform = "scaleX(" + Math.max(0, J.resta / TEMPO) + ")";
      if (J.resta <= 0) { para(); resolveLado(null); }
    }, 100);
  }
  function telaLado(fb) {
    var q = J.fila[J.i], cols = J.f.colunas;
    var h = cabeca() + '<section class="jogo" style="' + cor(J.n) + '">' + placar(J.seq >= 2 ? ' <span class="seq">· ' + J.seq + ' seguidas</span>' : "") +
      '<p class="perg-topo">' + esc(J.f.pergunta) + '</p>' +
      '<div class="carta"><p>' + esc(q.t) + '</p></div>' +
      '<div class="tempo"><i id="barra"' + (fb ? ' style="transform:scaleX(' + Math.max(0, J.resta / TEMPO) + ')"' : "") + '></i></div>' +
      '<div class="cols n' + cols.length + '">' + cols.map(function (c, k) {
        var cls = "col" + (fb && q.c === k ? " certa" : "") + (fb && J.pick === k && q.c !== k ? " errada" : "");
        return '<button class="' + cls + '" style="' + cor(k + 1 + (J.n % 2)) + '" ' + (fb ? "disabled" : 'data-a="col" data-k="' + k + '"') + '>' + esc(c) + '</button>';
      }).join("") + '</div><div class="baixo">';
    if (fb) h += '<div class="fb ' + (fb.ok ? "ok" : "no") + '"><b>' + (fb.tempo ? "Acabou o tempo." : fb.ok ? "Acertou!" : "Errou.") + ' <span>' + (fb.delta ? "+" + fb.delta : "0") + '</span></b><p><u>' + esc(cols[q.c]) + '.</u> ' + esc(q.pq) + '</p></div><button class="bt g" data-a="segue">Seguir</button>';
    else h += '<p class="perg vazio">' + (J.i + 1) + ' de ' + J.total + '</p>';
    app.innerHTML = h + '</div></section>';
  }
  function resolveLado(k) {
    var q = J.fila[J.i], ok = k !== null && k === q.c, delta = 0;
    J.pick = k;
    if (ok) { J.seq++; J.certos++; delta = 2 + (J.seq >= 3 ? 1 : 0); J.pts += delta; if (J.seq >= 3) somCombo(); else somCerto(); }
    else { J.seq = 0; J.vidas--; somErro(); J.reg.push({ t: q.t, r: J.f.colunas[q.c], pq: q.pq }); }
    J.etapa = "fb"; telaLado({ ok: ok, delta: delta, tempo: k === null });
  }

  /* ----- Efeito Dominó ----- */
  function passoDomino() {
    if (J.ci >= J.fila.length || J.vidas <= 0) return fim();
    var c = J.fila[J.ci];
    if (J.ei >= c.elos.length) { J.etapa = "fecho"; if (J.inteira) { J.pts += BONUS; somCombo(); } return telaDomino(); }
    var resto = embaralha(c.elos.slice(J.ei + 1).concat(c.falsos || [])).slice(0, 2);
    J.ops = embaralha([c.elos[J.ei]].concat(resto)); J.etapa = "esc"; J.pick = null;
    telaDomino();
  }
  function telaDomino(fb) {
    var c = J.fila[J.ci];
    var h = cabeca() + '<section class="jogo" style="' + cor(J.n) + '">' + placar(' <span class="seq">· corrente ' + (J.ci + 1) + ' de ' + J.fila.length + '</span>') +
      '<div class="fila"><div class="peca g">' + esc(c.gatilho) + '</div>' +
      c.elos.slice(0, J.ei).map(function (e, k) { return '<div class="peca' + (J.nova && k === J.ei - 1 ? " nova" : "") + (J.quebrou === k ? " q" : "") + '" data-n="' + (k + 1) + '">' + esc(e) + '</div>'; }).join("") + '</div><div class="baixo">';
    if (J.etapa === "fecho") {
      h += '<div class="fb ok"><b>Corrente montada! <span>' + (J.inteira ? "+" + BONUS + " sem erro" : "") + '</span></b><p>' + esc(c.fecho) + '</p></div><button class="bt g" data-a="segue">Seguir</button>';
    } else {
      h += '<p class="perg">O que vem logo depois?</p><div class="ops">' + J.ops.map(function (o, k) {
        var cls = "op" + (fb && o === c.elos[J.ei] ? " certa" : "") + (fb && J.pick === k && o !== c.elos[J.ei] ? " errada" : "");
        return '<button class="' + cls + '" ' + (fb ? "disabled" : 'data-a="op" data-k="' + k + '"') + '>' + esc(o) + '</button>';
      }).join("") + '</div>';
      if (fb) h += '<div class="fb no"><b>A corrente quebrou.</b><p>' + esc(fb.msg) + '</p></div><button class="bt g" data-a="segue">Seguir</button>';
    }
    app.innerHTML = h + '</div></section>';
    J.nova = false;
    var u = app.querySelector(".baixo"); if (u && J.ei > 2 && u.scrollIntoView) u.scrollIntoView({ block: "end" });
  }
  function resolveDomino(k) {
    var c = J.fila[J.ci], certo = c.elos[J.ei], o = J.ops[k];
    J.pick = k;
    if (o === certo) { J.certos++; J.pts += 2; J.ei++; J.nova = true; somCerto(); return passoDomino(); }
    J.vidas--; J.inteira = false; somErro();
    var adiante = c.elos.indexOf(o) > J.ei;
    J.reg.push({ t: (J.ei ? c.elos[J.ei - 1] : c.gatilho), r: certo, pq: adiante ? "Você escolheu um passo que só vem mais adiante." : "A peça que você escolheu não faz parte desta corrente." });
    J.etapa = "fb";
    telaDomino({ msg: (adiante ? "Isso acontece, mas só mais adiante. " : "Isso não acontece aqui. ") + "O próximo passo é o que ficou verde." });
  }

  /* ----- Ponto Certo ----- */
  function livres() { return J.casos.filter(function (k) { return J.vagas.indexOf(k) < 0; }); }
  function telaPonto() {
    var f = J.f, lv = livres(), conf = J.etapa === "conf";
    if (J.mao >= lv.length) J.mao = 0;
    var h = cabeca() + '<section class="jogo" style="' + cor(J.n) + '">' + (conf ? placar(' <span class="seq">de ' + J.max + '</span>') : "") +
      '<p class="perg-topo">' + esc(f.pergunta) + '</p><p class="polo a">▲ ' + esc(f.polos[0]) + '</p><div class="trilho">' +
      J.vagas.map(function (k, v) {
        if (k === null) return '<button class="vaga" data-a="vaga" data-v="' + v + '">' + (lv.length ? "Toque para pôr aqui" : "") + '</button>';
        var d = Math.abs(f.casos[k].p - 1 - v), cls = conf ? (d === 0 ? " ex" : d === 1 ? " viz" : " fora") : "";
        return '<button class="vaga cheia' + cls + '" ' + (conf ? "disabled" : 'data-a="tira" data-v="' + v + '"') + '>' + esc(f.casos[k].t) + (conf ? '<small>' + (d === 0 ? "No ponto. +3" : d === 1 ? "Uma casa ao lado. +1" : "Longe do ponto.") + '</small>' : "") + '</button>';
      }).join("") + '</div><p class="polo b">▼ ' + esc(f.polos[1]) + '</p><div class="baixo">';
    if (conf) {
      h += '<div class="quadro"><h3>A linha certa</h3><ol class="gab">' + f.casos.slice().sort(function (a, b) { return a.p - b.p; }).map(function (c) { return '<li><b>' + esc(c.t) + '</b> ' + esc(c.pq) + '</li>'; }).join("") + '</ol></div><button class="bt g" data-a="segue">Seguir</button>';
    } else if (lv.length) {
      h += '<div class="mao"><small><span>Na sua mão · faltam ' + lv.length + '</span>' + (lv.length > 1 ? '<button data-a="troca">Trocar</button>' : "") + '</small><p>' + esc(f.casos[lv[J.mao]].t) + '</p></div>';
    } else {
      h += '<button class="bt g" data-a="confere">Conferir</button><p class="perg vazio">Quer mudar? Toque num caso para tirar da linha.</p>';
    }
    app.innerHTML = h + '</div></section>';
  }
  function conferePonto() {
    var f = J.f;
    J.vagas.forEach(function (k, v) {
      var d = Math.abs(f.casos[k].p - 1 - v);
      if (d === 0) { J.pts += 3; J.certos++; } else { if (d === 1) J.pts += 1; J.reg.push({ t: f.casos[k].t, r: "ponto " + f.casos[k].p + " de " + J.total, pq: f.casos[k].pq }); }
    });
    J.etapa = "conf"; if (J.certos === J.total) somCombo(); else if (J.pts >= J.max - 4) somCerto(); else somErro();
    telaPonto();
  }

  /* ---------- fim ---------- */
  function fim() {
    para();
    var vivo = J.vidas > 0, passou, limpa;
    if (M === "ponto") { passou = J.pts >= J.max - 4; limpa = J.certos === J.total; }
    else { passou = vivo && J.certos / J.total >= CORTE; limpa = passou && J.certos === J.total; }
    var r = P.fases[J.n] || { melhor: 0, passou: false, limpa: false };
    r.melhor = Math.max(r.melhor, J.pts); r.passou = r.passou || passou; r.limpa = r.limpa || limpa; P.fases[J.n] = r; salva();
    var falta = M === "ponto" ? "Para concluir a fase, faça pelo menos " + (J.max - 4) + " de " + J.max + " pontos." : !vivo ? "Acabaram as vidas. Vá com calma: aqui vale mais pensar do que correr." : "Para concluir a fase, acerte pelo menos " + Math.ceil(J.total * CORTE) + " de " + J.total + ".";
    var h = cabeca() + '<section class="fim" style="' + cor(J.n) + '">' +
      '<div class="res">' + img(passou ? (limpa ? "estrela" : M) : "vida", "gr") + '<div><h2>' + (passou ? (limpa ? "Fase limpa!" : "Fase concluída!") : !vivo ? "Acabaram as vidas" : "Quase lá") + '</h2>' +
      '<p><b>' + J.pts + '</b> pontos · ' + J.certos + ' de ' + J.total + (M === "ponto" ? " no ponto" : " certas") + '</p></div></div>' +
      (!passou ? '<p class="aviso">' + falta + '</p>' : "") +
      '<div class="quadro q1"><h3>Para rever <i>' + J.reg.length + '</i></h3>' + (J.reg.length ? '<ul>' + J.reg.map(function (x) { return '<li><b>' + esc(x.r) + '.</b> ' + esc(x.pq) + '<small>' + esc(x.t) + '</small></li>'; }).join("") + '</ul>' : '<p>Nada para rever. Tudo no lugar.</p>') + '</div>' +
      '<div class="acoes">' + (passou && J.n < FASES.length ? '<button class="bt g" data-a="joga" data-n="' + (J.n + 1) + '">Próxima fase</button>' : "") +
      '<button class="bt' + (passou && J.n < FASES.length ? "" : " g") + '" data-a="joga" data-n="' + J.n + '">Jogar de novo</button><button class="bt" data-a="capa">Fases</button></div></section>';
    app.innerHTML = h; J.etapa = "fim";
    if (passou) somCombo();
    window.scrollTo(0, 0);
  }

  /* ---------- toques ---------- */
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-a]"); if (!b) return;
    var a = b.getAttribute("data-a");
    if (a === "fecha") { if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); return; }
    if (a === "manual") return manual(false);
    if (a === "som") { P.som = !P.som; salva(); b.textContent = P.som ? "🔊" : "🔇"; if (P.som) bip(660, 0.1, "triangle"); return; }
    if (a === "capa") return capa();
    if (a === "joga") return joga(+b.getAttribute("data-n"));
    if (!J) return;
    if (a === "col" && J.etapa === "esc") { para(); return resolveLado(+b.getAttribute("data-k")); }
    if (a === "op" && J.etapa === "esc") return resolveDomino(+b.getAttribute("data-k"));
    if (a === "segue") {
      if (M === "lado" && J.etapa === "fb") { J.i++; return passoLado(); }
      if (M === "domino" && J.etapa === "fb") { J.quebrou = J.ei; J.ei++; J.nova = true; passoDomino(); J.quebrou = -1; return; }
      if (M === "domino" && J.etapa === "fecho") { J.ci++; J.ei = 0; J.inteira = true; return passoDomino(); }
      if (M === "ponto" && J.etapa === "conf") return fim();
    }
    if (M === "ponto" && J.etapa === "poe") {
      var lv = livres();
      if (a === "vaga" && lv.length) { J.vagas[+b.getAttribute("data-v")] = lv[J.mao]; bip(520, 0.06, "square", 0.03); return telaPonto(); }
      if (a === "tira") { J.vagas[+b.getAttribute("data-v")] = null; J.mao = 0; return telaPonto(); }
      if (a === "troca") { J.mao = (J.mao + 1) % lv.length; return telaPonto(); }
      if (a === "confere" && !lv.length) return conferePonto();
    }
  });

  /* ---------- porta de teste ---------- */
  window.__cartoes = {
    estado: function () {
      if (!J) return null;
      var e = { n: J.n, etapa: J.etapa, pts: J.pts, vidas: J.vidas, certos: J.certos, total: J.total };
      if (M === "lado" && J.fila[J.i]) e.certa = J.fila[J.i].c;
      if (M === "domino" && J.ops && J.fila[J.ci]) e.certa = J.ops.indexOf(J.fila[J.ci].elos[J.ei]);
      if (M === "ponto") { var lv = livres(); e.mao = lv.length ? J.f.casos[lv[J.mao]].p - 1 : null; }
      return e;
    },
    progresso: function () { return P; }, fases: FASES
  };
  capa();
})();
