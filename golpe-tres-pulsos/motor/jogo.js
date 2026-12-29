/* O Golpe dos Três Pulsos · motor */
(function () {
  "use strict";
  var D = window.GOLPE, app = document.getElementById("app"), SEQ = [0, 3, 6, 5, 3, 1, 0], FIM = 21, MAXP = 15, TENT = 5, ORD = [2, 0, 3, 1];
  var B = window.BASE({
    chave: D.chave,
    manual: '<p>Alguém trancou os cofres do banco com uma tranca copiada do músculo. Ela só obedece a pulsos elétricos, sempre iguais, três por tentativa. A equipe de TI tentou aumentar a força do pulso. Nada.</p>' +
      '<p class="papel">Nesta atividade você vive o papel de quem faz estágio em fisiologia. A polícia chamou você para abrir os cofres.</p>' +
      '<ol><li><b>Aposte.</b> O palpite da equipe parece verdade. Será?</li><li><b>Programe e dispare.</b> Mude só o momento de cada pulso e veja a força. São cinco tentativas: na quinta sem abrir, o alarme toca e você perde uma vida.</li>' +
      '<li><b>Explique.</b> Abrir a tranca não basta: diga para a equipe o que fez a diferença e quanta certeza você tem.</li></ol>' +
      '<p class="dica">Modelo didático: as marcas de tempo e as unidades de força são fictícias. A curva soma os abalos de uma mesma unidade motora.</p>' +
      '<p class="isca">A TI inteira não abriu. Quem entende de músculo abre?</p>'
  });
  var P = B.P, esc = B.esc, img = B.img;

  /* ---------- modelo ---------- */
  function forca(ps, un) { var f = []; for (var t = 0; t <= FIM; t++) { var s = 0; ps.forEach(function (p) { var k = t - p; if (k >= 0 && k < SEQ.length) s += SEQ[k]; }); f.push(s * (un || 1)); } return f; }
  function parcelas(ps, t) { return ps.map(function (p) { var k = t - p; return k >= 0 && k < SEQ.length ? SEQ[k] : 0; }); }
  function cumpre(m, ps, f) {
    var pico = Math.max.apply(null, f);
    if (m.t === "pico") return pico >= m.min && (m.max == null || pico <= m.max);
    if (m.t === "janela") { for (var t = m.a; t <= m.b; t++) if (f[t] < m.min) return false; return true; }
    if (m.t === "zera1") return ps[1] - ps[0] >= SEQ.length - 1;
    if (m.t === "zera") return ps[1] - ps[0] >= SEQ.length - 1 && ps[2] - ps[1] >= SEQ.length - 1;
    if (m.t === "ate") { for (var u = 0; u <= m.marca; u++) if (f[u] >= m.min) return true; return false; }
    return false;
  }
  function tudo(c, ps, un) { var f = forca(ps, un); return c.meta.every(function (m) { return cumpre(m, ps, f); }); }

  /* ---------- gráfico ---------- */
  function grafico(c, J, ate) {
    var un = J.un, f = forca(J.ps, un), topoY = un > 1 || c.rec ? 30 : 16, W = 360, H = 206, x = function (t) { return 26 + t * (320 / FIM); }, y = function (v) { return 172 - v * (150 / topoY); };
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="graf" role="img" aria-label="Curva de força"><rect width="' + W + '" height="' + H + '" rx="14" fill="#14204a"/>';
    for (var gy = 0; gy <= topoY; gy += (topoY > 16 ? 6 : 4)) s += '<line x1="26" x2="346" y1="' + y(gy) + '" y2="' + y(gy) + '" stroke="#ffffff1c"/><text class="eixo" x="20" y="' + (y(gy) + 4) + '" text-anchor="end">' + gy + '</text>';
    c.meta.forEach(function (m) {
      if (m.t === "janela") s += '<rect x="' + (x(m.a) - 8) + '" y="' + y(topoY) + '" width="' + (x(m.b) - x(m.a) + 16) + '" height="' + (y(0) - y(topoY)) + '" fill="#6fb6ff33"/><line x1="' + (x(m.a) - 8) + '" x2="' + (x(m.b) + 8) + '" y1="' + y(m.min) + '" y2="' + y(m.min) + '" stroke="#ffd75e" stroke-width="2" stroke-dasharray="5 4"/>';
      if (m.t === "pico") { s += '<line x1="26" x2="346" y1="' + y(m.min) + '" y2="' + y(m.min) + '" stroke="#ffd75e" stroke-width="2" stroke-dasharray="5 4"/>'; if (m.max != null) s += '<line x1="26" x2="346" y1="' + y(m.max + 0.5) + '" y2="' + y(m.max + 0.5) + '" stroke="#ff6b6b" stroke-width="2" stroke-dasharray="2 4"/>'; }
      if (m.t === "ate") s += '<rect x="26" y="' + y(topoY) + '" width="' + (x(m.marca) - 26 + 6) + '" height="' + (y(0) - y(topoY)) + '" fill="#6fb6ff33"/><line x1="26" x2="' + (x(m.marca) + 6) + '" y1="' + y(m.min) + '" y2="' + y(m.min) + '" stroke="#ffd75e" stroke-width="2" stroke-dasharray="5 4"/>';
    });
    for (var t = 0; t <= FIM; t += 3) s += '<text class="eixo" x="' + x(t) + '" y="200" text-anchor="middle">' + t + '</text>';
    if (J.ant) { s += '<polyline fill="none" stroke="#ffffff55" stroke-width="2.5" stroke-dasharray="3 4" points="' + J.ant.map(function (v, i) { return x(i) + "," + y(Math.min(v, topoY)); }).join(" ") + '"/>'; }
    if (ate != null) {
      var pts = []; for (var i = 0; i <= FIM; i++) { if (i <= ate) pts.push(x(i) + "," + y(f[i])); else if (i - ate < 1) { var fr = ate - (i - 1); pts.push((x(i - 1) + (x(i) - x(i - 1)) * fr) + "," + y(f[i - 1] + (f[i] - f[i - 1]) * fr)); break; } }
      s += '<polyline fill="none" stroke="#0a1024" stroke-width="8" stroke-linejoin="round" stroke-linecap="round" points="' + pts.join(" ") + '"/><polyline fill="none" stroke="#ff9a8a" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round" points="' + pts.join(" ") + '"/>';
    }
    J.ps.forEach(function (p, k) { s += '<rect x="' + (x(p) - 3) + '" y="' + (y(0) + 3) + '" width="7" height="11" rx="3.5" fill="' + ["#5fe0c8", "#6fb6ff", "#ffd16b"][k] + '" stroke="#0a1024"/>'; });
    return s + '</svg>';
  }

  /* ---------- telas ---------- */
  var J = null, anim = null;
  function chipCurso() { return window.CURSO ? '<p class="linha-curso">' + window.CURSO.chip() + '</p>' : ""; }
  function capa() {
    if (anim) cancelAnimationFrame(anim); J = null;
    var h = B.topo('<b>O Golpe dos Três Pulsos</b><small>Músculo: somação e recrutamento</small>') + '<section class="capa"><div class="heroi">' + img("marca", "gr") + '<div><h1>O Golpe dos Três Pulsos</h1><p>Oito cofres. Uma tranca copiada do músculo.</p></div></div>' +
      '<p class="papel">A TI não abriu. Você faz estágio em fisiologia e a polícia chamou você: três pulsos iguais por tentativa, e só o momento de cada um muda.</p>' + chipCurso() + '<div class="fases">';
    D.casos.forEach(function (c, i) {
      var r = P.casos[c.id], lib = B.liberado(i, D.casos), cor = CORES[i % CORES.length];
      h += '<button class="fase' + (lib ? "" : " tr") + '" ' + (lib ? 'data-a="abre" data-i="' + i + '"' : "disabled") + ' style="--c:' + cor[0] + ';--s:' + cor[1] + '"><span class="nf">' + (lib ? i + 1 : "🔒") + '</span><span class="tx"><b>' + esc(c.tit) + '</b><small>' + esc(c.curto) + '</small><em>' +
        (r && r.fechado ? "Cofre aberto · melhor: " + r.melhor + " pontos" : lib ? "Toque para ir ao cofre" : "Abra o cofre anterior") + '</em></span>' + (r && r.fechado ? img(r.limpo ? "estrela" : "carimbo", "st") : "") + '</button>';
    });
    app.innerHTML = h + '</div><p class="assina">© Prof. Mário César Nascimento, PhD · Fisiologia Interativa</p></section>';
    if (window.CURSO) { window.CURSO.aoMudar = capa; if (!window.CURSO.get()) return window.CURSO.pede(capa); }
    if (!P.visto) B.manual(true);
  }
  var CORES = [["#5fe0c8", "#1ea58d"], ["#6fb6ff", "#2f78d0"], ["#ffd16b", "#e39a1c"], ["#ff9a8a", "#e0574a"]];
  function variante(c, i, n) {
    var v = JSON.parse(JSON.stringify(c)), off = ORD[(n + i) % ORD.length], alt = c.alts ? c.alts[(n + Math.floor(n / ORD.length)) % c.alts.length] : null;
    if (alt) Object.keys(alt).forEach(function (k) { if (v[k] && typeof v[k] === "object" && !Array.isArray(v[k])) Object.keys(alt[k]).forEach(function (q) { v[k][q] = JSON.parse(JSON.stringify(alt[k][q])); }); else v[k] = JSON.parse(JSON.stringify(alt[k])); });
    v.meta.forEach(function (m) { if (m.t === "janela") { m.a += off; m.b += off; } if (m.t === "ate") m.marca += off; });
    if (v.fixo) Object.keys(v.fixo).forEach(function (k) { v.fixo[k] += off; });
    v.ini = (v.ini || [0, 4, 8]).map(function (p) { return p + off; }); v.off = off;
    var troca = function (o) { Object.keys(o).forEach(function (k) { if (typeof o[k] === "string") o[k] = o[k].replace(/\{m(\d+)\}/g, function (_, d) { return String(+d + off); }); else if (o[k] && typeof o[k] === "object") troca(o[k]); }); };
    troca(v); return v;
  }
  function perm(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); return B.embaralha(a); }
  function abre(i) {
    P.vez = P.vez || {}; var n = P.vez[D.casos[i].id] || 0; P.vez[D.casos[i].id] = n + 1; B.salva();
    var c = variante(D.casos[i], i, n);
    J = { i: i, c: c, etapa: "boato", ps: c.ini.slice(), un: 1, ant: null, disparos: 0, tent: 0, abriu: false, pts: 0, vidas: 3, erros: 0, sel: null, aposta: null, reg: [],
      perm: { aposta: perm(c.aposta.ops.length), selo: perm(c.selo.ops.length), virada: perm(c.virada.ops.length) }, res: "" };
    tela();
  }
  function cab() { return B.topo('<b>' + esc(J.c.tit) + '</b><small>Cofre ' + (J.i + 1) + ' de ' + D.casos.length + ' · <b>' + J.pts + '</b> pontos</small>'); }
  function ops(k) { var o = J.c[k]; return J.perm[k].map(function (ix) { return o.ops[ix]; }); }
  function tela(fb) {
    var c = J.c, cor = CORES[J.i % CORES.length], h = cab() + '<section class="jogo" style="--c:' + cor[0] + ';--s:' + cor[1] + '">';
    if (J.etapa === "boato") {
      h += '<div class="cena"><small><span>O palpite · ' + esc(c.boato.quem) + '</span><span class="vd">' + B.vidas(J.vidas) + '</span></small><p>“' + esc(c.boato.fala) + '”</p></div>' +
        '<div class="cartao"><small>Sua aposta (pode mudar depois, sem perder nada)</small>' + B.pergunta(c.aposta.q, ops("aposta"), J.sel, false) + '</div>' +
        '<button class="bt g" data-a="vai"' + (J.sel == null ? " disabled" : "") + '>Ir para a bancada</button>';
    } else if (J.etapa === "bancada") {
      h += '<div class="cena compacta"><small><span>A meta · tentativa ' + Math.min(J.tent + (J.abriu ? 0 : 1), TENT) + ' de ' + TENT + '</span><span class="vd">' + B.vidas(J.vidas) + '</span></small><p>' + img(J.abriu ? "cadeado-aberto" : "cadeado-fechado", "cad") + esc(c.metaTxt) + '</p></div>' +
        '<div class="figura" id="graf">' + grafico(c, J, J.disparos && !J.mexeu ? FIM : null) + '</div><div class="ctrls">';
      [1, 2].forEach(function (k) {
        var trava = c.fixo && c.fixo["p" + (k + 1)] != null;
        h += '<div class="ctrl c' + k + '"><span>Pulso ' + (k + 1) + '</span><button class="pm" data-a="menos" data-k="' + k + '"' + (trava ? " disabled" : "") + '>−</button><b>' + J.ps[k] + '</b><button class="pm" data-a="mais" data-k="' + k + '"' + (trava ? " disabled" : "") + '>+</button></div>';
      });
      h += '</div>' + (c.rec ? '<button class="rec' + (J.un > 1 ? " on" : "") + '" data-a="rec">' + (J.un > 1 ? "Duas unidades motoras ligadas" : "Recrutar outra unidade motora") + '</button>' : "") +
        '<p class="resb' + (J.abriu ? " ok" : "") + '">' + (J.res || "O pulso 1 fica na marca " + c.off + ". Mude os outros dois e dispare.") + '</p>' +
        (J.abriu ? '<button class="bt g" data-a="selo">Marcar a pista que selou</button>' : '<button class="bt g" data-a="dispara">Disparar</button>') +
        '<p class="nota">Modelo didático: marcas e unidades de força fictícias.</p>';
    } else if (J.etapa === "selo" || J.etapa === "virada") {
      var k = J.etapa, o = c[k], pico = 0, f = forca(J.ps, J.un); f.forEach(function (v, t) { if (v > f[pico]) pico = t; });
      h += '<div class="cena compacta"><small><span>' + (k === "selo" ? "A pista que selou" : "Reviravolta") + '</span><span class="vd">' + B.vidas(J.vidas) + '</span></small><p>' +
        (k === "selo" ? "Na marca " + pico + ", a força foi " + parcelas(J.ps, pico).join(" + ") + (J.un > 1 ? ", vezes " + J.un + " unidades" : "") + " = " + f[pico] + "." : esc(c.laudo)) + '</p></div>';
      if (fb) {
        h += '<div class="fb ' + (fb.ok ? "ok" : "no") + '"><b>' + (fb.ok ? "Acertou!" : "Errou.") + ' <span>' + (fb.delta > 0 ? "+" + fb.delta : fb.delta < 0 ? "−" + (-fb.delta) : "0") + '</span></b><p><u>' + esc(o.ops[o.certa]) + '.</u> ' + esc(o.pq || "") + '</p></div>' +
          '<button class="bt g" data-a="segue">Seguir</button>';
      } else h += '<div class="cartao">' + B.pergunta(window.CURSO ? window.CURSO.txt(o, "q") : o.q, ops(k), J.sel, true) + '</div>';
    } else if (J.etapa === "fim") {
      var ap = c.aposta, acertouAposta = J.aposta === ap.certa, r = P.casos[c.id];
      h += '<div class="res-fim">' + img(J.fechou ? (J.limpo ? "estrela" : "carimbo") : "vida", "gr") + '<div><h2>' + (J.fechou ? (J.limpo ? "Cofre aberto, sem erro!" : "Cofre aberto!") : "Cofre ainda trancado") + '</h2><p><b>' + J.pts + '</b> pontos · ' + J.disparos + ' disparos</p></div></div>' +
        (J.fechou ? '<div class="quadro"><h3>Sua aposta do começo</h3><p>' + esc(ap.ops[J.aposta]) + '</p><p class="' + (acertouAposta ? "v" : "x") + '">' + (acertouAposta ? "Você estava no caminho certo desde o início." : "A bancada mostrou outra coisa: " + esc(ap.ops[ap.certa]) + ".") + '</p></div>' : '<p class="aviso">Acabaram as vidas. ' + (J.alarme ? "Disparar no chute faz o alarme tocar: pense na curva antes." : "Certeza errada custa caro: na dúvida, aposte menos.") + '</p>') +
        '<div class="acoes">' + (J.fechou && J.i + 1 < D.casos.length ? '<button class="bt g" data-a="abre" data-i="' + (J.i + 1) + '">Próximo cofre</button>' : "") + '<button class="bt" data-a="abre" data-i="' + J.i + '">Jogar de novo</button><button class="bt" data-a="capa">Cofres</button></div>';
    }
    app.innerHTML = h + '</section>';
  }
  function dispara() {
    var c = J.c, f = forca(J.ps, J.un); J.disparos++; J.tent++; J.res = ""; J.mexeu = false;
    var fimAnim = function () {
      var ok = tudo(c, J.ps, J.un), pico = Math.max.apply(null, f);
      J.abriu = ok; J.ant = f.slice();
      J.res = ok ? "Abriu! Pico " + pico + ". Agora diga o que fez a diferença." : "Ainda não. Pico " + pico + (c.meta.some(function (m) { return m.t === "janela"; }) ? "; nas marcas da janela: " + c.meta.filter(function (m) { return m.t === "janela"; }).map(function (m) { var a = []; for (var t = m.a; t <= m.b; t++) a.push(f[t]); return a.join(", "); }).join(" · ") : "") + ".";
      if (ok) B.somCombo(); else B.bip(240, 0.18, "square", 0.04);
      if (!ok && J.tent >= TENT) { J.vidas--; J.erros++; J.tent = 0; J.alarme = true; B.somErro(); J.res = "O alarme tocou: cinco tentativas sem abrir. Você perdeu uma vida e a tranca reiniciou."; if (J.vidas <= 0) return encerra(false); }
      tela();
    };
    if (window.__g && window.__g.rapido) return fimAnim();
    var t0 = performance.now(), el = document.getElementById("graf"), antes = J.ant;
    (function quadro(agora) {
      var p = Math.min(1, (agora - t0) / 1300); if (el) el.innerHTML = grafico(c, J, p * FIM);
      if (p < 1) anim = requestAnimationFrame(quadro); else fimAnim();
    })(t0);
    void antes;
  }
  function responde(k) {
    var c = J.c, et = J.etapa, o = c[et], ix = J.perm[et][J.sel], cert = B.CERT[k], ok = ix === o.certa, delta = ok ? cert.ganha : -cert.perde;
    if (!ok) { J.erros++; if (cert.k === "certeza") J.vidas--; }
    J.pts = Math.max(0, J.pts + delta); J.reg.push({ et: et, ok: ok, cert: cert.k });
    if (ok) B.somCerto(); else B.somErro();
    J.respondida = true; tela({ ok: ok, delta: delta });
  }
  function segue() {
    J.respondida = false; J.sel = null;
    if (J.vidas <= 0) return encerra(false);
    if (J.etapa === "selo") { J.etapa = "virada"; return tela(); }
    encerra(true);
  }
  function encerra(fechou) {
    var c = J.c; J.fechou = fechou; J.limpo = fechou && J.erros === 0; if (fechou && J.disparos <= 2) J.pts += 2;
    var r = P.casos[c.id] || { melhor: 0, fechado: false, limpo: false };
    r.melhor = Math.max(r.melhor, J.pts); r.fechado = r.fechado || fechou; r.limpo = r.limpo || J.limpo; P.casos[c.id] = r; B.salva();
    J.etapa = "fim"; tela(); if (fechou) B.somCombo();
  }
  function move(k, d) {
    var ps = J.ps.slice(), n = ps[k] + d, lo = k === 1 ? ps[0] + 1 : ps[1] + 1, hi = k === 1 ? ps[2] - 1 : MAXP;
    if (n < lo || n > hi) return B.bip(160, 0.08, "square", 0.03);
    ps[k] = n; J.ps = ps; J.abriu = false; J.res = ""; J.mexeu = true; B.bip(520 + n * 20, 0.05, "square", 0.03); tela();
  }

  document.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-a]"); if (!b) return; var a = b.getAttribute("data-a");
    if (a === "fecha") return B.fecha();
    if (a === "manual") return B.manual(false);
    if (a === "som") { P.som = !P.som; B.salva(); b.textContent = P.som ? "🔊" : "🔇"; return; }
    if (a === "capa") return capa();
    if (a === "abre") return abre(+b.getAttribute("data-i"));
    if (!J) return;
    if (a === "op" && !J.respondida) { J.sel = +b.getAttribute("data-i"); return tela(); }
    if (a === "vai" && J.sel != null) { J.aposta = J.perm.aposta[J.sel]; J.sel = null; J.etapa = "bancada"; return tela(); }
    if (a === "menos") return move(+b.getAttribute("data-k"), -1);
    if (a === "mais") return move(+b.getAttribute("data-k"), 1);
    if (a === "rec") { J.un = J.un > 1 ? 1 : 2; J.abriu = false; J.res = ""; J.mexeu = true; return tela(); }
    if (a === "dispara") return dispara();
    if (a === "selo" && J.abriu) { J.etapa = "selo"; J.sel = null; return tela(); }
    if (a === "cert" && J.sel != null && !J.respondida) return responde(+b.getAttribute("data-k"));
    if (a === "segue") return segue();
  });
  window.__g = { rapido: false, variante: variante, atual: function () { return J && J.c; }, estado: function () { return J ? { tent: J.tent, i: J.i, etapa: J.etapa, ps: J.ps, un: J.un, abriu: J.abriu, pts: J.pts, vidas: J.vidas, sel: J.sel, certa: (J.etapa === "boato" ? J.perm.aposta.indexOf(J.c.aposta.certa) : J.c[J.etapa] ? J.perm[J.etapa].indexOf(J.c[J.etapa].certa) : null), respondida: !!J.respondida } : null; }, P: P, forca: forca, tudo: tudo, casos: D.casos };
  capa();
})();
