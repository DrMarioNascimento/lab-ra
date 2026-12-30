/* Olho na Figura · motor. Cada versão traz window.ONF (dados.js) e usa window.FIGURAS (figuras.js). */
(function () {
  "use strict";
  var D = window.ONF, app = document.getElementById("app"), dlg = document.getElementById("dlg");
  var IC = "../icones/";
  var DIR = { s: ["Sobe", "sobe"], c: ["Cai", "cai"], i: ["Fica igual", "igual"] };
  var CERT = [
    { k: "chute", nome: "Chute", ganha: 1, perde: 0 },
    { k: "acho", nome: "Acho que sim", ganha: 2, perde: 1 },
    { k: "certeza", nome: "Tenho certeza", ganha: 4, perde: 4 }
  ];
  var FASES = [
    { n: 1, nome: "A membrana", como: "Quem está fora, quem está dentro e por onde cada um passa.", tempo: 26, sorteia: 8 },
    { n: 2, nome: "A régua de milivolts", como: "Onde fica o repouso, o limiar e cada íon.", tempo: 24, sorteia: 7 },
    { n: 3, nome: "O potencial de ação", como: "Cada trecho da curva é um canal abrindo ou fechando.", tempo: 22, sorteia: 8 },
    { n: 4, nome: "Dedução na figura", como: "Remédio, veneno e doença: onde cada um pega?", tempo: 22, sorteia: 8 },
    { n: 5, nome: "A sinapse", como: "Do impulso que chega ao sinal que passa adiante.", tempo: 24, sorteia: 8 },
    { n: 6, nome: "Água e tonicidade", como: "Três soluções, a mesma hemácia: para onde a água vai?", tempo: 24, sorteia: 7 }
  ].filter(function (f) { return window.ONF.perg.some(function (p) { return p.f === f.n; }); });
  var BONUS = 3, VIDAS = 3, CORTE = 0.7;

  /* ---------- progresso no aparelho ---------- */
  var P = { visto: false, som: true, fases: {} };
  try { var g = JSON.parse(localStorage.getItem(D.chave) || "null"); if (g && typeof g === "object") { P.visto = !!g.visto; P.som = g.som !== false; P.fases = g.fases || {}; } } catch (e) { }
  function salva() { try { localStorage.setItem(D.chave, JSON.stringify(P)); } catch (e) { } }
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
  function topo(meio) {
    return '<header class="topo"><button class="rd" data-a="capa" aria-label="Início">' + img("marca") + '</button><div class="tt">' + meio + '</div>' +
      '<button class="rd txt" data-a="som" aria-label="Som">' + (P.som ? "🔊" : "🔇") + '</button><button class="rd txt" data-a="manual" aria-label="Como jogar">i</button></header>';
  }

  function estagio() { var c = window.CURSO && window.CURSO.get(); return c === "lic" ? "numa escola" : c === "fisio" ? "numa clínica" : "num programa de treino e reabilitação"; }
  function chipCurso() { return window.CURSO ? '<p class="linha-curso">' + window.CURSO.chip() + '</p>' : ""; }
  /* ---------- manual ---------- */
  function manual(primeira) {
    dlg.innerHTML = '<div class="man"><h2>' + img("marca") + ' Como jogar</h2>' +
      '<p class="papel">Nesta atividade você vive o papel de quem faz estágio ' + estagio() + '. Antes de explicar o corpo para alguém, você precisa ler a figura: a pergunta aparece e a resposta é um toque no lugar certo.</p>' +
      '<ol><li><b>Leia a pergunta.</b> Ela aparece no cartão de cima.</li>' +
      '<li><b>Toque na figura,</b> no lugar que responde, antes de o tempo acabar.</li>' +
      '<li><b>Diga quanta certeza você tem.</b> Certeza vale mais e também tira mais.</li></ol>' +
      '<table class="tb"><tr><th></th><th>Acertou</th><th>Errou</th></tr>' +
      CERT.map(function (c) { return '<tr><td>' + c.nome + '</td><td class="ok">+' + c.ganha + '</td><td class="no">' + (c.perde ? "−" + c.perde : "0") + '</td></tr>'; }).join("") + '</table>' +
      '<p>Você tem ' + VIDAS + ' vidas. Perde uma quando erra dizendo <b>Tenho certeza</b>. A cada 4 acertos seguidos, você ganha +' + BONUS + '.</p>' +
      '<p class="dica">As letras da figura não são a resposta: olhe o desenho de cada peça e a legenda.</p>' +
      '<p class="isca">Você vai se surpreender com o que errou tendo certeza.</p>' +
      '<button class="bt g" data-a="fecha">Entendi</button></div>';
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    if (primeira) { P.visto = true; salva(); }
  }

  /* ---------- capa ---------- */
  function capa() {
    para();
    var h = topo('<b>Olho na Figura</b><small>' + esc(D.titulo) + '</small>') + '<section class="capa">' +
      '<div class="heroi">' + img(D.icone, "gr") + '<div><h1>Olho na Figura</h1><p>' + esc(D.titulo) + '</p></div></div>' +
      '<p class="papel">Você faz estágio ' + estagio() + '. Amanhã você explica a membrana para quem acompanha. Hoje, prove que sabe ler a figura: a pergunta aparece e você toca no lugar certo.</p>' + chipCurso() + '<div class="fases">';
    FASES.forEach(function (f) {
      var r = P.fases[f.n], lib = liberada(f.n);
      h += '<button class="fase' + (lib ? "" : " tr") + '" ' + (lib ? 'data-a="joga" data-n="' + f.n + '"' : "disabled") + ' style="--c:' + D.cores[f.n - 1][0] + ';--s:' + D.cores[f.n - 1][1] + '">' +
        '<span class="nf">' + (lib ? f.n : "🔒") + '</span><span class="tx"><b>' + f.nome + '</b><small>' + f.como + '</small>' +
        '<em>' + (r ? "Melhor: " + r.melhor + " pontos" + (r.passou ? " · concluída" : "") : (lib ? "Toque para jogar" : "Conclua a fase " + (f.n - 1))) + '</em></span>' +
        (r && r.limpa ? img("estrela", "st") : "") + '</button>';
    });
    h += '</div>' + (D.outra ? '<a class="outra" href="../' + D.outra[0] + '/">' + img(D.outra[2]) + '<span>Jogar também: <b>' + esc(D.outra[1]) + '</b></span></a>' : "") +
      '<p class="assina">© Prof. Mário César Nascimento, PhD · Fisiologia Interativa</p></section>';
    app.innerHTML = h;
    if (window.CURSO) { window.CURSO.aoMudar = capa; if (!window.CURSO.get()) return window.CURSO.pede(capa); }
    if (!P.visto) manual(true);
  }

  /* ---------- partida ---------- */
  var J = null, relogio = null;
  function para() { if (relogio) { clearInterval(relogio); relogio = null; } }
  function joga(n) {
    var f = FASES[n - 1], fila = embaralha(D.perg.filter(function (p) { return p.f === n; })).slice(0, f.sorteia);
    if (n === 4) fila.sort(function (x, y) { return x.fig < y.fig ? -1 : x.fig > y.fig ? 1 : 0; });
    J = { n: n, f: f, fila: fila, i: 0, pts: 0, vidas: VIDAS, certos: 0, seq: 0, reg: [], etapa: "dir", dir: null, t0: 0, resta: 0 };
    passo();
  }
  function passo() {
    para();
    if (J.i >= J.fila.length || J.vidas <= 0) return fim();
    J.etapa = "dir"; J.dir = null; J.resta = J.f.tempo; J.t0 = Date.now();
    tela();
    relogio = setInterval(function () {
      J.resta = J.f.tempo - (Date.now() - J.t0) / 1000;
      var b = document.getElementById("barra"); if (b) b.style.transform = "scaleX(" + Math.max(0, J.resta / J.f.tempo) + ")";
      if (J.resta <= 0) { para(); resolve(null, CERT[0], true); }
    }, 100);
  }
  function vidasHtml() { var h = ""; for (var v = 0; v < VIDAS; v++) h += img("vida", v < J.vidas ? "" : "off"); return h; }
  function marca(fb) {
    var q = J.fila[J.i];
    app.querySelectorAll(".fig .z").forEach(function (g) {
      var id = g.getAttribute("data-z"); g.classList.remove("sel", "certa", "errada");
      if (J.dir === id) g.classList.add("sel");
      if (fb && q.ok.indexOf(id) >= 0) g.classList.add("certa");
      if (fb && J.dir === id && q.ok.indexOf(id) < 0) g.classList.add("errada");
    });
    var fg = app.querySelector(".figura"); if (fg) fg.classList.toggle("trava", J.etapa === "fb");
  }
  function tela(fb) {
    var q = J.fila[J.i];
    var h = topo('<b>' + J.f.nome + '</b><small>' + (J.i + 1) + ' de ' + J.fila.length + ' · <b id="pts">' + J.pts + '</b> pontos' + (J.seq >= 2 ? ' · ' + J.seq + ' seguidas' : "") + '</small>') +
      '<section class="jogo" style="--c:' + D.cores[J.n - 1][0] + ';--s:' + D.cores[J.n - 1][1] + '">' +
      '<div class="cena"><small><span>' + (fb && fb.ok && q.mot && J.mot == null ? "Acertou! +" + fb.delta + " · e por quê? Vale +1" : "Toque na figura") + '</span><span class="vd">' + vidasHtml() + '</span></small><p>' + esc(fb && fb.ok && q.mot && J.mot == null ? q.mot.q : window.CURSO ? window.CURSO.txt(q, "q") : q.q) + '</p></div>' +
      '<div class="tempo"><i id="barra"' + (fb || J.etapa !== "dir" ? ' style="transform:scaleX(' + Math.max(0, J.resta / J.f.tempo) + ')"' : "") + '></i></div>' +
      '<div class="figura">' + window.FIGURAS[q.fig]() + '</div><div class="baixo">';
    if (fb && fb.ok && q.mot && J.mot == null) {
      h += J.motOrd.map(function (ix, k) { return '<button class="bt mt" data-a="mot" data-i="' + k + '">' + esc(q.mot.ops[ix]) + '</button>'; }).join("");
    } else if (fb) {
      h += '<div class="fb ' + (fb.ok ? "ok" : "no") + '"><b>' + (fb.tempo ? "Acabou o tempo." : fb.ok ? "Acertou!" : "Errou.") + ' <span>' + (fb.delta > 0 ? "+" + fb.delta : fb.delta < 0 ? "−" + (-fb.delta) : "0") + (fb.bonus ? " +" + BONUS + " sequência" : "") + (q.mot && fb.ok ? (J.mot === q.mot.certa ? " · motivo +1" : " · motivo: era outro") : "") + '</span></b>' +
        '<p><u>' + esc(q.r) + '.</u> ' + esc(q.pq) + '</p></div><button class="bt g" data-a="segue">Seguir</button>';
    } else if (J.etapa === "cert") {
      h += '<p class="perg">Quanta certeza? <small>Para trocar, toque de novo na figura.</small></p><div class="certs">' + CERT.map(function (c, k) {
        return '<button class="cert k' + k + '" data-a="cert" data-k="' + k + '"><b>' + c.nome + '</b><small>+' + c.ganha + ' / ' + (c.perde ? "−" + c.perde : "0") + '</small></button>';
      }).join("") + '</div>';
    } else {
      h += '<p class="perg vazio">Toque no lugar certo da figura.</p>';
    }
    app.innerHTML = h + '</div></section>';
    marca(fb);
  }
  function resolve(dir, cert, tempo) {
    var q = J.fila[J.i], ok = !tempo && q.ok.indexOf(dir) >= 0, delta = ok ? cert.ganha : -cert.perde, bonus = false;
    if (tempo) delta = 0;
    if (!ok) { J.seq = 0; if (cert.k === "certeza") J.vidas--; }
    else { J.certos++; J.seq++; if (J.seq % 4 === 0) { bonus = true; J.pts += BONUS; } }
    J.pts = Math.max(0, J.pts + delta);
    J.reg.push({ q: q.q, r: q.r, dir: dir, cert: cert.k, ok: ok, tempo: !!tempo, pq: q.pq });
    J.etapa = "fb"; J.dir = dir; J.mot = null; J.motOrd = q.mot ? embaralha([0, 1]) : null; J.fb = { ok: ok, delta: delta, bonus: bonus, tempo: !!tempo };
    if (ok) { if (bonus) somCombo(); else somCerto(); } else somErro();
    tela({ ok: ok, delta: delta, bonus: bonus, tempo: !!tempo });
  }
  function fim() {
    para();
    var total = J.fila.length, feitos = J.reg.length, taxa = feitos ? J.certos / total : 0, vivo = J.vidas > 0;
    var passou = vivo && feitos === total && taxa >= CORTE, limpa = passou && J.certos === total;
    var r = P.fases[J.n] || { melhor: 0, passou: false, limpa: false };
    r.melhor = Math.max(r.melhor, J.pts); r.passou = r.passou || passou; r.limpa = r.limpa || limpa; P.fases[J.n] = r; salva();
    var erC = J.reg.filter(function (x) { return !x.ok && x.cert === "certeza"; }), acC = J.reg.filter(function (x) { return x.ok && x.cert === "chute"; });
    function lista(a) { return a.map(function (x) { return '<li><b>' + esc(x.r) + '.</b> ' + esc(x.pq) + '<small>' + esc(x.q) + '</small></li>'; }).join(""); }
    var h = topo('<b>Fase ' + J.n + ' · ' + J.f.nome + '</b><small>Resultado</small>') + '<section class="fim" style="--c:' + D.cores[J.n - 1][0] + ';--s:' + D.cores[J.n - 1][1] + '">' +
      '<div class="res">' + img(passou ? (limpa ? "estrela" : "marca") : "vida", "gr") + '<div><h2>' + (!vivo ? "Acabaram as vidas" : passou ? (limpa ? "Fase limpa!" : "Fase concluída!") : "Quase lá") + '</h2>' +
      '<p><b>' + J.pts + '</b> pontos · ' + J.certos + ' de ' + total + ' certas</p></div></div>' +
      (!passou ? '<p class="aviso">' + (!vivo ? "Certeza errada custa caro. Na dúvida, aposte menos." : "Para concluir a fase, acerte pelo menos " + Math.ceil(total * CORTE) + " de " + total + ".") + '</p>' : "") +
      '<div class="quadro q1"><h3>Errou tendo certeza <i>' + erC.length + '</i></h3>' + (erC.length ? '<ul>' + lista(erC) + '</ul>' : '<p>Nenhuma. Sua certeza estava no lugar.</p>') + '</div>' +
      '<div class="quadro q2"><h3>Acertou no chute <i>' + acC.length + '</i></h3>' + (acC.length ? '<ul>' + lista(acC) + '</ul>' : '<p>Nenhuma. O que você acertou, você sabia.</p>') + '</div>' +
      '<div class="acoes">' + (passou && J.n < FASES.length ? '<button class="bt g" data-a="joga" data-n="' + (J.n + 1) + '">Próxima fase</button>' : "") +
      '<button class="bt' + (passou && J.n < FASES.length ? "" : " g") + '" data-a="joga" data-n="' + J.n + '">Jogar de novo</button><button class="bt" data-a="capa">Fases</button></div></section>';
    app.innerHTML = h; J.etapa = "fim";
    if (passou) somCombo();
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
    if (a === "zona" && J.etapa === "dir") { para(); J.dir = b.getAttribute("data-z"); J.etapa = "cert"; bip(520, 0.06, "square", 0.03); return tela(); }
    if (a === "zona" && J.etapa === "cert") { J.dir = b.getAttribute("data-z"); bip(520, 0.06, "square", 0.03); return marca(); }
    if (a === "cert" && J.etapa === "cert") return resolve(J.dir, CERT[+b.getAttribute("data-k")], false);
    if (a === "mot" && J.etapa === "fb" && J.mot == null) { J.mot = J.motOrd[+b.getAttribute("data-i")]; if (J.mot === J.fila[J.i].mot.certa) { J.pts += 1; somCerto(); } else bip(240, 0.12, "square", 0.04); return tela(J.fb); }
    if (a === "segue" && J.etapa === "fb") { J.i++; return passo(); }
  });

  /* ---------- porta de teste ---------- */
  window.__onf = { motCerta: function () { return J && J.motOrd && J.fb && J.fb.ok && J.etapa === "fb" && J.mot == null ? J.motOrd.indexOf(J.fila[J.i].mot.certa) : null; },
    estado: function () { return J ? { n: J.n, i: J.i, total: J.fila.length, etapa: J.etapa, pts: J.pts, vidas: J.vidas, certa: J.fila[J.i] ? J.fila[J.i].ok : null, fig: J.fila[J.i] ? J.fila[J.i].fig : null } : null; },
    progresso: function () { return P; }, fases: FASES, corte: CORTE
  };
  capa();
})();
