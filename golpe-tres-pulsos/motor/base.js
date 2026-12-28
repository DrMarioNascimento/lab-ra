/* Base comum dos jogos de bancada (casos em sequência, certeza, vidas, som, progresso no aparelho). */
window.BASE = function (cfg) {
  "use strict";
  var dlg = document.getElementById("dlg"), IC = cfg.icones || "icones/";
  var CERT = [
    { k: "chute", nome: "Chute", ganha: 1, perde: 0 },
    { k: "acho", nome: "Acho que sim", ganha: 2, perde: 1 },
    { k: "certeza", nome: "Tenho certeza", ganha: 4, perde: 4 }
  ];
  var P = { visto: false, som: true, casos: {} };
  try { var g = JSON.parse(localStorage.getItem(cfg.chave) || "null"); if (g && typeof g === "object") { P.visto = !!g.visto; P.som = g.som !== false; P.casos = g.casos || {}; } } catch (e) { }
  function salva() { try { localStorage.setItem(cfg.chave, JSON.stringify(P)); } catch (e) { } }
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
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function embaralha(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function img(n, cls) { return '<img class="' + (cls || "") + '" src="' + IC + n + '.webp" alt="">'; }
  function topo(meio) {
    return '<header class="topo"><button class="rd" data-a="capa" aria-label="Início">' + img("marca") + '</button><div class="tt">' + meio + '</div>' +
      '<button class="rd txt" data-a="som" aria-label="Som">' + (P.som ? "🔊" : "🔇") + '</button><button class="rd txt" data-a="manual" aria-label="Como jogar">i</button></header>';
  }
  function manual(primeira) {
    dlg.innerHTML = '<div class="man"><h2>' + img("marca") + ' Como jogar</h2>' + cfg.manual +
      '<table class="tb"><tr><th>Sua certeza</th><th>Acertou</th><th>Errou</th></tr>' +
      CERT.map(function (c) { return '<tr><td>' + c.nome + '</td><td class="ok">+' + c.ganha + '</td><td class="no">' + (c.perde ? "−" + c.perde : "0") + '</td></tr>'; }).join("") + '</table>' +
      '<p>Você tem 3 vidas por caso. Perde uma quando erra dizendo <b>Tenho certeza</b>.</p>' +
      '<button class="bt g" data-a="fecha">Entendi</button></div>';
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    if (primeira) { P.visto = true; salva(); }
  }
  function fecha() { if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); }
  function vidas(n) { var h = ""; for (var v = 0; v < 3; v++) h += img("vida", v < n ? "" : "off"); return h; }
  /* pergunta com opções e certeza: devolve html; o jogo trata data-a="op" e data-a="cert" */
  function pergunta(q, ops, sel, comCerteza) {
    var h = '<p class="pq">' + esc(q) + '</p><div class="ops">' + ops.map(function (o, i) { return '<button class="op' + (sel === i ? " esc" : "") + '" data-a="op" data-i="' + i + '">' + esc(o) + '</button>'; }).join("") + '</div>';
    if (comCerteza && sel != null) h += '<p class="perg">Quanta certeza?</p><div class="certs">' + CERT.map(function (c, k) {
      return '<button class="cert k' + k + '" data-a="cert" data-k="' + k + '"><b>' + c.nome + '</b><small>+' + c.ganha + ' / ' + (c.perde ? "−" + c.perde : "0") + '</small></button>';
    }).join("") + '</div>';
    return h;
  }
  function liberado(i, lista) { return i === 0 || !!(P.casos[lista[i - 1].id] && P.casos[lista[i - 1].id].fechado); }
  return { P: P, salva: salva, bip: bip, somCerto: somCerto, somErro: somErro, somCombo: somCombo, esc: esc, embaralha: embaralha, img: img, topo: topo, manual: manual, fecha: fecha, vidas: vidas, pergunta: pergunta, CERT: CERT, liberado: liberado };
};
