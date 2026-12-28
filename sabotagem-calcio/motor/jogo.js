/* Sabotagem do Cálcio · motor */
(function () {
  "use strict";
  var D = window.SABOTAGEM, app = document.getElementById("app"), FICHAS = 3;
  var B = window.BASE({
    chave: D.chave,
    manual: '<p>O cálcio do sangue de alguém saiu do lugar, e ninguém sabe por quê. A ficha veio parar na sua mão.</p><p class="papel">Nesta atividade você vive o papel de quem faz estágio e investiga o caminho do cálcio. O recado se perdeu em alguma estação, e você descobre em qual.</p>' +
      '<ol><li><b>Investigue.</b> Toque numa estação para medir. Você tem 3 fichas por passagem, e cada medida gasta uma.</li>' +
      '<li><b>Acuse com prova.</b> Só quando você apertar Acusar. Para valer, a leitura que mostra a falha precisa estar aberta, e às vezes também o álibi de quem vem antes.</li>' +
      '<li><b>Feche o laudo.</b> Uma última pergunta sobre o caso, com grau de certeza.</li></ol>' +
      '<p class="dica">Escolha bem onde medir: uma leitura no meio do caminho já diz se a falha está antes ou depois.</p>' +
      '<p class="isca">O mesmo cálcio baixo pode ter cinco culpados diferentes.</p>'
  });
  var P = B.P, esc = B.esc, img = B.img;
  var CORES = [["#5fe0c8", "#1ea58d"], ["#6fb6ff", "#2f78d0"], ["#ffd16b", "#e39a1c"], ["#ff9a8a", "#e0574a"]];
  var GRADE = ["pele", "figado", "rimd", "comida", "intestino", null, "parat", "sangue", "alb", "osso", "rimca", "painel"];
  var SETAS = [[33.3, 12.5, 0], [66.7, 12.5, 0], [66.7, 25, 135], [33.3, 37.5, 0], [50, 50, 90], [33.3, 62.5, 180], [16.7, 75, 90], [33.3, 75, 45], [50, 75, 270], [66.7, 62.5, 0]];
  var SIN = { ok: "✓", alto: "↑", baixo: "↓" };
  var J = null;

  function leitura(c, id) { if (id === "sangue") return c.sangue; return c.leituras[id] || [D.normal[id], "ok"]; }
  function estagio() { var c = window.CURSO && window.CURSO.get(); return c === "lic" ? "numa escola" : c === "fisio" ? "numa clínica" : "num programa de treino e reabilitação"; }
  function chipCurso() { return window.CURSO ? '<p class="linha-curso">' + window.CURSO.chip() + '</p>' : ""; }
  function capa() {
    J = null;
    var h = B.topo('<b>Sabotagem do Cálcio</b><small>Osso, rim, intestino e hormônios</small>') + '<section class="capa"><div class="heroi">' + img("marca", "gr") + '<div><h1>Sabotagem do Cálcio</h1><p>Onde o recado se perdeu?</p></div></div>' +
      '<p class="papel">Você faz estágio ' + estagio() + '. Chegou uma ficha com o cálcio do sangue fora do lugar, e pediram a sua investigação: meça as estações, ache a que falhou e prove.</p>' + chipCurso() + '<div class="fases">';
    D.casos.forEach(function (c, i) {
      var r = P.casos[c.id], lib = B.liberado(i, D.casos), cor = CORES[i % CORES.length];
      h += '<button class="fase' + (lib ? "" : " tr") + '" ' + (lib ? 'data-a="abre" data-i="' + i + '"' : "disabled") + ' style="--c:' + cor[0] + ';--s:' + cor[1] + '"><span class="nf">' + (lib ? i + 1 : "🔒") + '</span><span class="tx"><b>' + esc(c.tit) + '</b><small>' + esc(c.sub) + '</small><em>' +
        (r && r.fechado ? "Caso fechado · melhor: " + r.melhor + " pontos" : lib ? "Toque para abrir o caso" : "Feche o caso anterior") + '</em></span>' + (r && r.fechado ? img(r.limpo ? "estrela" : "carimbo", "st") : "") + '</button>';
    });
    app.innerHTML = h + '</div><p class="assina">© Prof. Mário César Nascimento, PhD · Fisiologia Interativa</p></section>';
    if (window.CURSO) { window.CURSO.aoMudar = capa; if (!window.CURSO.get()) return window.CURSO.pede(capa); }
    if (!P.visto) B.manual(true);
  }
  function variante(i, n) {
    var g = D.casos[i], lista = D.variantes.filter(function (v) { return v.pool === g.pool; }), k = (n + g.j) % lista.length;
    P.rec = P.rec || {}; if (lista.length > 1 && lista[k].id === P.rec[g.pool]) k = (k + 1) % lista.length;
    var c = JSON.parse(JSON.stringify(lista[k])); c.vid = c.id; c.id = g.id; return c;
  }
  function abre(i) {
    P.vez = P.vez || {}; var n = P.vez[D.casos[i].id] || 0, c = variante(i, n); P.vez[D.casos[i].id] = n + 1; P.rec[D.casos[i].pool] = c.vid; B.salva();
    J = { i: i, c: c, etapa: "boato", abertas: {}, fichas: FICHAS, passagens: 1, inspec: 0, aposta: null, alvo: null, pts: 0, vidas: 3, erros: 0, sel: null, msg: "", perm: B.embaralha([0, 1, 2].slice(0, c.virada.ops.length)) };
    tela();
  }
  function cab() { return B.topo('<b>' + esc(J.c.tit) + '</b><small>Caso ' + (J.i + 1) + ' de ' + D.casos.length + ' · <b>' + J.pts + '</b> pontos</small>'); }
  function mapa(modo) {
    var c = J.c, h = '<div class="mapa">';
    SETAS.forEach(function (s, k) { h += '<i class="seta" style="left:' + s[0] + '%;top:' + s[1] + '%;transform:translate(-50%,-50%) rotate(' + s[2] + 'deg)">' + (k === 9 ? "⇄" : "➜") + '</i>'; });
    GRADE.forEach(function (id) {
      if (id == null) { h += '<span class="vazio"></span>'; return; }
      if (id === "painel") { h += '<span class="painel"><b>' + J.fichas + '</b><small>ficha' + (J.fichas === 1 ? "" : "s") + '</small><small>passagem ' + J.passagens + '</small></span>'; return; }
      var e = D.estacoes[id], aberta = id === "sangue" || J.abertas[id], l = leitura(c, id), cls = "est" + (aberta ? " ab s-" + l[1] : "") + (id === "sangue" ? " fixo" : "") + (J.alvo === id ? " alvo" : "") + (modo === "fim" && c.culpado === id ? " culpado" : "");
      var tocavel = id !== "sangue" && (modo === "acusar" || (modo === "inspecao" && !aberta && J.fichas > 0));
      h += '<button class="' + cls + '" ' + (tocavel ? 'data-a="est" data-id="' + id + '"' : "disabled") + '><span class="ic">' + img(e[1]) + (aberta ? '<u class="s-' + l[1] + '">' + SIN[l[1]] + '</u>' : "") + '</span><b>' + esc(e[0]) + '</b><small>' + (aberta ? esc(l[0]) : modo === "inspecao" ? "toque para medir" : "&nbsp;") + '</small></button>';
    });
    return h + '</div>';
  }
  function trilha() {
    var n = J.etapa === "inspecao" ? 0 : J.etapa === "acusar" ? 1 : 2;
    return '<div class="trilha">' + ["Investigar", "Acusar", "Laudo"].map(function (t, k) { return '<span class="' + (k === n ? "at" : k < n ? "ok" : "") + '"><b>' + (k + 1) + '</b>' + t + '</span>'; }).join("") + '</div>';
  }
  function tela(fb) {
    var c = J.c, cor = CORES[J.i % CORES.length], h = cab() + '<section class="jogo" style="--c:' + cor[0] + ';--s:' + cor[1] + '">';
    if (J.etapa === "boato") {
      h += '<div class="cena compacta"><small><span>O caso</span><span class="vd">' + B.vidas(J.vidas) + '</span></small><p>' + esc(window.CURSO ? window.CURSO.txt(c, "cena") : c.cena) + '</p><p class="fala2"><b>' + esc(c.boato.quem) + ':</b> “' + esc(c.boato.fala) + '”</p></div>' +
        '<div class="como"><p><b>1</b> Meça as estações: 3 fichas por passagem.</p><p><b>2</b> Ache onde o recado se perdeu.</p><p><b>3</b> Acuse só quando tiver a prova.</p></div>' +
        '<button class="bt g" data-a="vai">Começar a investigar</button>';
    } else if (J.etapa === "inspecao" || J.etapa === "acusar") {
      h += '<div class="cena compacta"><small><span>' + (J.etapa === "acusar" ? "Acusação" : "Investigação") + '</span><span class="vd">' + B.vidas(J.vidas) + '</span></small><p>' + esc(J.etapa === "acusar" ? (J.alvo ? "Você acusa: " + D.estacoes[J.alvo][0] + "." : "Toque na estação que falhou.") : (J.msg || "Toque numa estação para medir. Nada aqui é acusação ainda.")) + '</p></div>' + trilha() + mapa(J.etapa);
      if (J.etapa === "acusar" && J.alvo) h += '<p class="perg">Quanta certeza?</p><div class="certs">' + B.CERT.map(function (ct, k) { return '<button class="cert k' + k + '" data-a="cert" data-k="' + k + '"><b>' + ct.nome + '</b><small>+' + ct.ganha + ' / ' + (ct.perde ? "−" + ct.perde : "0") + '</small></button>'; }).join("") + '</div>';
      else if (J.etapa === "acusar") h += '<button class="bt" data-a="volta">Voltar a inspecionar</button>';
      else h += '<div class="duo"><button class="bt g" data-a="acusar">Acusar</button><button class="bt" data-a="passagem"' + (J.fichas > 0 ? " disabled" : "") + '>Nova passagem</button></div>';
    } else if (J.etapa === "virada") {
      var o = c.virada;
      h += '<div class="cena compacta"><small><span>Laudo</span><span class="vd">' + B.vidas(J.vidas) + '</span></small><p>' + esc(c.laudo) + '</p></div>' + trilha();
      if (fb) h += '<div class="fb ' + (fb.ok ? "ok" : "no") + '"><b>' + (fb.ok ? "Acertou!" : "Errou.") + ' <span>' + (fb.delta > 0 ? "+" + fb.delta : fb.delta < 0 ? "−" + (-fb.delta) : "0") + '</span></b><p><u>' + esc(o.ops[o.certa]) + '.</u> ' + esc(o.pq) + '</p></div><button class="bt g" data-a="segue">Seguir</button>';
      else h += '<div class="cartao"><small>Reviravolta</small>' + B.pergunta(o.q, J.perm.map(function (ix) { return o.ops[ix]; }), J.sel, true) + '</div>';
    } else if (J.etapa === "fim") {
      h += '<div class="res-fim">' + img(J.fechou ? (J.limpo ? "estrela" : "carimbo") : "vida", "gr") + '<div><h2>' + (J.fechou ? (J.limpo ? "Caso fechado, sem erro!" : "Caso fechado!") : "Caso arquivado") + '</h2><p><b>' + J.pts + '</b> pontos · ' + J.inspec + ' inspeções em ' + J.passagens + ' passagem' + (J.passagens > 1 ? "s" : "") + '</p></div></div>' +
        (J.fechou ? '<div class="quadro"><h3>O boato dizia</h3><p>“' + esc(c.boato.fala) + '”</p><p class="v">A investigação mostrou: ' + esc(D.estacoes[c.culpado][0]) + '.</p></div>' : '<p class="aviso">Acabaram as vidas. Certeza errada custa caro: na dúvida, aposte menos.</p>') +
        '<div class="acoes">' + (J.fechou && J.i + 1 < D.casos.length ? '<button class="bt g" data-a="abre" data-i="' + (J.i + 1) + '">Próximo caso</button>' : "") + '<button class="bt" data-a="abre" data-i="' + J.i + '">Jogar de novo</button><button class="bt" data-a="capa">Casos</button></div>';
    }
    app.innerHTML = h + '</section>';
  }
  function acusa(k) {
    var c = J.c, cert = B.CERT[k], alvo = J.alvo, falta = c.prova.filter(function (id) { return !J.abertas[id]; });
    J.alvo = null;
    if (alvo === c.culpado && !falta.length) {
      J.pts += cert.ganha + (J.passagens === 1 ? 2 : 0); B.somCerto(); J.etapa = "virada"; J.sel = null; return tela();
    }
    if (alvo === c.culpado) {
      J.msg = "A acusação pode até estar certa, mas a prova não basta. Falta abrir " + (falta.indexOf(c.culpado) >= 0 ? "a leitura da própria estação acusada" : "o álibi de quem vem antes dela") + ".";
      B.bip(300, 0.15, "square", 0.04); J.etapa = "inspecao"; return tela();
    }
    J.erros++; J.pts = Math.max(0, J.pts - cert.perde); if (cert.k === "certeza") J.vidas--;
    B.somErro();
    if (J.vidas <= 0) return encerra(false);
    var l = J.abertas[alvo] ? leitura(c, alvo) : null;
    J.msg = "Não foi " + D.estacoes[alvo][0] + ". " + (l ? (l[1] === "ok" ? "A leitura dela está normal." : "A leitura dela mudou, mas por causa de outra estação.") : "Você nem mediu essa estação.") + " Siga o recado.";
    J.etapa = "inspecao"; tela();
  }
  function responde(k) {
    var o = J.c.virada, cert = B.CERT[k], ok = J.perm[J.sel] === o.certa, delta = ok ? cert.ganha : -cert.perde;
    if (!ok) { J.erros++; if (cert.k === "certeza") J.vidas--; }
    J.pts = Math.max(0, J.pts + delta); if (ok) B.somCerto(); else B.somErro();
    J.respondida = true; tela({ ok: ok, delta: delta });
  }
  function encerra(fechou) {
    var c = J.c; J.fechou = fechou; J.limpo = fechou && J.erros === 0 && J.passagens === 1;
    var r = P.casos[c.id] || { melhor: 0, fechado: false, limpo: false };
    r.melhor = Math.max(r.melhor, J.pts); r.fechado = r.fechado || fechou; r.limpo = r.limpo || J.limpo; P.casos[c.id] = r; B.salva();
    J.etapa = "fim"; tela(); if (fechou) B.somCombo();
  }

  document.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-a]"); if (!b) return; var a = b.getAttribute("data-a");
    if (a === "fecha") return B.fecha();
    if (a === "manual") return B.manual(false);
    if (a === "som") { P.som = !P.som; B.salva(); b.textContent = P.som ? "🔊" : "🔇"; return; }
    if (a === "capa") return capa();
    if (a === "abre") return abre(+b.getAttribute("data-i"));
    if (!J) return;
    if (a === "est") {
      var id = b.getAttribute("data-id");
      if (J.etapa === "acusar") { J.alvo = id; return tela(); }
      if (J.etapa === "inspecao" && J.fichas > 0 && !J.abertas[id]) { J.abertas[id] = true; J.fichas--; J.inspec++; J.msg = D.estacoes[id][0] + ": " + leitura(J.c, id)[0] + "."; B.bip(620, 0.07, "triangle"); return tela(); }
      return;
    }
    if (a === "vai") { J.etapa = "inspecao"; J.msg = ""; return tela(); }
    if (a === "acusar") { J.etapa = "acusar"; J.alvo = null; J.msg = ""; return tela(); }
    if (a === "volta") { J.etapa = "inspecao"; return tela(); }
    if (a === "passagem" && J.fichas === 0) { J.fichas = FICHAS; J.passagens++; J.msg = "Nova passagem: mais 3 fichas. As leituras abertas continuam valendo."; return tela(); }
    if (a === "cert" && J.etapa === "acusar" && J.alvo) return acusa(+b.getAttribute("data-k"));
    if (a === "op" && J.etapa === "virada" && !J.respondida) { J.sel = +b.getAttribute("data-i"); return tela(); }
    if (a === "cert" && J.etapa === "virada" && J.sel != null && !J.respondida) return responde(+b.getAttribute("data-k"));
    if (a === "segue") { J.respondida = false; return encerra(J.vidas > 0); }
  });
  window.__s = { estado: function () { return J ? { i: J.i, etapa: J.etapa, fichas: J.fichas, passagens: J.passagens, pts: J.pts, vidas: J.vidas, culpado: J.c.culpado, prova: J.c.prova, abertas: Object.keys(J.abertas), alvo: J.alvo, certa: J.etapa === "virada" ? J.perm.indexOf(J.c.virada.certa) : null, respondida: !!J.respondida } : null; }, P: P, casos: D.casos, variantes: D.variantes, variante: variante, atual: function () { return J && J.c; } };
  capa();
})();
