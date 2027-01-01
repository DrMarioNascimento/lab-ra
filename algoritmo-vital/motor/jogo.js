/* Algoritmo Vital · telas e comandos. O cálculo fica em fisiologia.js e execucao.js. */
(function () {
  "use strict";
  var E = window.AV_EXEC, SALAS = window.AV_SALAS, ST = window.AV_ESTADO, SOM = window.AV_SOM, IC = window.AV_ICONES, CURSO = window.CURSO;
  var app = document.getElementById("app"), dlg = document.getElementById("dlg"), aviso = document.getElementById("aviso");
  var T = { tela: "capa", i: 0, sel: null, rodando: false, cheia: false, trocar: false };
  var TENT = 5, FOTO = { ar: "pulmao", coracao: "coracao", agua: "membrana", pele: "sol", musculo: "musculo" };
  SOM.usa(function () { return ST.P.som; });

  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function img(n, cls) { return '<img class="' + (cls || "") + '" src="icones/' + n + '.webp" alt="">'; }
  function sala() { return SALAS[T.i]; }
  function est(s) { return ST.sala((s || sala()).id); }
  function vari(s) { s = s || sala(); return s.variantes[est(s).vari % s.variantes.length]; }
  /* a cada entrada na sala (e a cada organismo novo) a bandeja muda de ordem e cada peça
     encaixa com outro valor: não dá para decorar posição nem número de toques. */
  var ULT = {};
  function sorteia() {
    var s = sala(), ant = ULT[s.id], ordem, ini, k, j, x, n = 0;
    do {
      ordem = s.pecas.slice();
      for (k = ordem.length - 1; k > 0; k--) { j = Math.floor(Math.random() * (k + 1)); x = ordem[k]; ordem[k] = ordem[j]; ordem[j] = x; }
      ini = {}; s.pecas.forEach(function (p) { ini[p] = Math.floor(Math.random() * E.PECAS[p].vals.length); });
      n++;
    } while (ant && n < 20 && (ordem.join() === ant.ordem.join() || s.pecas.some(function (p) { return ini[p] === ant.ini[p]; })));
    return (T.ent = ULT[s.id] = { id: s.id, ordem: ordem, ini: ini });
  }
  function ent() { return T.ent && T.ent.id === sala().id ? T.ent : sorteia(); }
  function plano(s) {
    s = s || sala(); var e = est(s);
    if (!e.plano || e.plano.length !== s.passos) { e.plano = []; for (var i = 0; i < s.passos; i++) e.plano.push(null); }
    for (var k = 0; k < e.plano.length; k++) { var it = e.plano[k]; if (it && (s.pecas.indexOf(it.p) < 0 || !E.PECAS[it.p].vals[it.i] && E.PECAS[it.p].vals[it.i] !== 0)) e.plano[k] = null; }
    return e.plano;
  }
  function liberada(i) { return i === 0 || !!est(SALAS[i - 1]).aberta; }
  function abertas() { return SALAS.filter(function (s) { return est(s).aberta; }).length; }
  function estrelas(e) { return (e.aberta ? 1 : 0) + (e.rapida ? 1 : 0) + (e.mestre ? 1 : 0); }
  function tempo(s, t) {
    var fim = (t + 1) * s.dt;
    if (s.un === "h") { var h = Math.floor(fim / 60), m = fim % 60; return h + "h" + (m < 10 ? "0" : "") + m; }
    return s.dt === 1 ? "min " + fim : (fim - s.dt) + " a " + fim + " min";
  }
  function avisa(txt) { aviso.textContent = txt; aviso.className = "on"; clearTimeout(avisa.t); avisa.t = setTimeout(function () { aviso.className = ""; }, 3200); }

  /* ---------- pedaços de tela ---------- */
  function topo(meio) {
    return '<header class="topo"><button class="rd" data-a="capa" aria-label="Início: as salas">' + img("marca") + '</button><div class="tt">' + meio + '</div>' +
      '<button class="rd txt" data-a="som" aria-label="' + (ST.P.som ? "Desligar o som" : "Ligar o som") + '" aria-pressed="' + ST.P.som + '">' + (ST.P.som ? "🔊" : "🔇") + '</button>' +
      '<button class="rd txt" data-a="cheia" aria-label="' + (T.cheia ? "Sair da tela cheia" : "Tela cheia") + '" aria-pressed="' + T.cheia + '">' + IC.cheia(T.cheia) + '</button>' +
      '<button class="rd txt" data-a="manual" aria-label="Como jogar">i</button></header>';
  }
  function estrelasHtml(n, cls) { var h = '<span class="est ' + (cls || "") + '" aria-label="' + n + ' de 3 estrelas">'; for (var k = 0; k < 3; k++) h += img("estrela", k < n ? "" : "off"); return h + "</span>"; }
  function pecaHtml(id, it, onde, t) {
    var p = E.PECAS[id], sel = T.sel && ((onde === "b" && T.sel.o === "b" && T.sel.p === id) || (onde === "s" && T.sel.o === "s" && T.sel.t === t));
    if (onde === "b") {
      return '<button class="peca b s-' + p.sis + (sel ? " sel" : "") + '" data-a="peca" data-p="' + id + '" data-arrasta="b" aria-pressed="' + !!sel + '" aria-label="Peça ' + esc(p.nome) + '">' +
        '<span class="ic">' + IC.svg(p.ic) + '</span><span class="nm">' + esc(p.mini) + '</span></button>';
    }
    var v = p.vals[it.i], min = it.i <= 0, max = it.i >= p.vals.length - 1;
    return '<div class="peca s s-' + p.sis + (sel ? " sel" : "") + '">' +
      '<button class="pega" data-a="pegar" data-t="' + t + '" data-arrasta="s" aria-label="Mover a peça ' + esc(p.nome) + '">' + '<span class="ic">' + IC.svg(p.ic) + '</span>' +
      '<span class="nv"><span class="nm">' + esc(p.mini) + '</span><b class="vl">' + esc(p.rot(v)) + '</b></span></button>' +
      '<button class="mm" data-a="menos" data-t="' + t + '" data-fixo="1" aria-label="Diminuir ' + esc(p.nome) + '"' + (min ? " disabled" : "") + '>−</button>' +
      '<button class="mm" data-a="mais" data-t="' + t + '" data-fixo="1" aria-label="Aumentar ' + esc(p.nome) + '"' + (max ? " disabled" : "") + '>+</button>' +
      '<button class="mm x" data-a="tira" data-t="' + t + '" data-fixo="1" aria-label="Tirar a peça do passo ' + (t + 1) + '">✕</button></div>';
  }
  function luzes(s, r, ate) {
    var h = '<span class="luzes" aria-hidden="true">';
    for (var t = 0; t < s.passos; t++) {
      var c = "";
      if (r && t <= ate) c = (!r.ok && t === r.passo) ? (r.chegou ? " am" : " vm") : " vd";
      h += '<i class="lz' + c + '"></i>';
    }
    return h + "</span>";
  }

  /* ---------- capa ---------- */
  function capa() {
    var n = abertas(), tudo = n === SALAS.length, mestres = SALAS.filter(function (s) { return est(s).mestre; }).length;
    var h = topo('<b>Algoritmo Vital</b><small>' + n + ' de ' + SALAS.length + ' portas abertas</small>') + '<section class="capa">' +
      '<div class="heroi">' + img("marca", "gr") + '<div><h1>Algoritmo Vital</h1><p>Monte a resposta do organismo, teste e abra as portas.</p></div></div>' +
      '<p class="papel"><b>Neste jogo você vive o papel de quem programa o organismo.</b> O laboratório trancou com você dentro. Cada porta só abre quando o organismo de teste daquela sala atravessa o desafio.</p>' +
      '<div class="prog" role="img" aria-label="' + n + ' de ' + SALAS.length + ' portas abertas">' + SALAS.map(function (s) { return '<i class="' + (est(s).aberta ? "f" : "") + '" style="--c:' + s.cor + '"></i>'; }).join("") + '</div>';
    if (tudo) h += '<div class="final">' + img("trofeu") + '<div><b>Laboratório aberto!</b><span>' + (mestres === SALAS.length ? "Todas as marcas de mestre são suas. Jogue de novo: cada organismo vem com números diferentes." : "Falta a marca de mestre em " + (SALAS.length - mestres) + (SALAS.length - mestres === 1 ? " sala" : " salas") + ". É lá que está o plano mais fino.") + '</span></div></div>';
    h += '<div class="salas">' + SALAS.map(function (s, i) {
      var e = est(s), lib = liberada(i);
      return '<button class="porta' + (lib ? "" : " tr") + (e.aberta ? " ab" : "") + '" data-a="entra" data-i="' + i + '" style="--c:' + s.cor + ';--s:' + s.sombra + '"' + (lib ? "" : ' aria-disabled="true"') + ' aria-label="Sala ' + (i + 1) + ': ' + esc(s.nome) + (lib ? "" : ", trancada") + '">' +
        '<span class="np">' + (i + 1) + '</span>' + img(s.id === "altitude" ? "montanha" : FOTO[s.sis], "ft") + '<b>' + esc(s.nome) + '</b><small>' + esc(s.tema) + '</small>' +
        (lib ? estrelasHtml(estrelas(e)) + (e.melhor ? '<em>Recorde: ' + e.melhor + (e.melhor === 1 ? " tentativa" : " tentativas") + '</em>' : '<em>' + (e.tent ? "Em andamento" : "Toque para entrar") + '</em>') : img("cadeado-fechado", "cd") + '<em>Abra a sala ' + i + ' antes</em>') + '</button>';
    }).join("") + '</div>' +
      ((ST.P.seqMax || 0) >= 2 ? '<p class="seq cp">' + img("raio") + 'Sua melhor sequência: ' + ST.P.seqMax + ' aberturas seguidas sem esgotar um organismo' + (ST.P.seq >= 2 ? ' (agora: ' + ST.P.seq + ')' : "") + '</p>' : "") +
      '<div class="rod">' + CURSO.chip() + '<button class="lk" data-a="zerar">Recomeçar do zero</button></div>' +
      '<p class="assina">© Prof. Mário César Nascimento, PhD · Fisiologia Interativa</p></section>';
    app.innerHTML = h;
  }

  /* ---------- sala ---------- */
  function salaTela() {
    var s = sala(), e = est(s), v = vari(s), pl = plano(s), novas = T.i === 0 ? [] : s.pecas.filter(function (p) { for (var k = 0; k < T.i; k++) if (SALAS[k].pecas.indexOf(p) >= 0) return false; return true; });
    var bolas = ""; for (var k = 0; k < TENT; k++) bolas += '<i class="' + (k < e.tent ? "g" : "") + '"></i>';
    var h = topo('<b>' + esc(s.nome) + '</b><small>Sala ' + (T.i + 1) + ' de ' + SALAS.length + ' · ' + esc(s.tema) + '</small>') +
      '<section class="sala" style="--c:' + s.cor + ';--s:' + s.sombra + '">' +
      '<div class="missao"><div class="mport">' + img(e.aberta ? "cadeado-aberto" : "cadeado-fechado") + luzes(s, null, -1) + '</div>' +
      '<div class="mtx"><small>O problema</small><p>' + esc(s.missao) + '</p></div></div>' +
      '<ul class="fatos"><li>' + esc(CURSO.txt(s, "cena")) + '</li><li>' + esc(s.agora) + '</li><li>' + esc(s.sozinho) + '</li>' + (e.aberta ? "" : '<li class="nv">' + esc(s.novo) + '</li>') + '</ul>' +
      '<div class="conta"><span class="tn" role="img" aria-label="' + e.tent + ' de ' + TENT + ' tentativas usadas com este organismo"><small>Tentativas</small>' + bolas + '</span>' +
      '<button class="mini" data-a="diario"' + (e.diario.length ? "" : " disabled") + '>' + img("arquivo") + 'Testes (' + e.diario.length + ')</button>' +
      '<button class="mini" data-a="pista"' + (e.falhas >= 2 ? "" : " disabled") + ' aria-label="Pista' + (e.falhas >= 2 ? "" : ": aparece depois de duas falhas") + '">' + img("dica") + 'Pista</button></div>' +
      '<ol class="trilha">';
    for (var t = 0; t < s.passos; t++) {
      var it = pl[t];
      h += '<li class="passo' + (it ? " tem" : "") + '" data-solta="s" data-t="' + t + '"><span class="qd"><b>' + (t + 1) + '</b><small>' + tempo(s, t) + '</small><em>' + esc(v.eventos[t]) + '</em></span>' +
        (it ? pecaHtml(it.p, it, "s", t) : '<button class="vazio" data-a="passo" data-t="' + t + '" aria-label="Passo ' + (t + 1) + ', ' + tempo(s, t) + ', ' + esc(v.eventos[t]) + ': vazio, o organismo mantém como está">manter como está</button>') + '</li>';
    }
    h += '</ol></section><footer class="base" style="--c:' + s.cor + ';--s:' + s.sombra + '" data-solta="b">' +
      '<p class="dica" aria-live="polite">' + dica() + '</p>' +
      '<div class="bandeja n' + s.pecas.length + '">' + ent().ordem.map(function (p) { return '<span class="cx">' + pecaHtml(p, null, "b") + (novas.indexOf(p) >= 0 && !e.aberta ? '<i class="nova">nova</i>' : "") + '</span>'; }).join("") + '</div>' +
      '<div class="acoes">' + (T.antes && !E.usadas(pl) ? '<button class="bt lp" data-a="desfaz">Desfazer</button>' : '<button class="bt lp" data-a="limpa"' + (E.usadas(pl) ? "" : " disabled") + '>Limpar</button>') + '<button class="bt g" data-a="roda">Executar ▶</button></div></footer>';
    app.innerHTML = h;
    if (T.i === 0 && !e.diario.length && !E.usadas(pl) && !T.sel) demo();
  }
  function dica() {
    if (T.sel && T.sel.o === "b") return "<b>" + esc(E.PECAS[T.sel.p].nome) + ".</b> " + esc(E.PECAS[T.sel.p].faz) + " Toque no passo onde ela entra.";
    if (T.sel && T.sel.o === "s") return "Peça do passo " + (T.sel.t + 1) + " na mão. Toque em outro passo para mover.";
    return "Arraste uma peça para um passo. Ou toque na peça e depois no passo.";
  }
  /* mostra o primeiro gesto: uma peça-fantasma sai da bandeja e encaixa no passo 1 */
  function demo() {
    var de = app.querySelector(".bandeja .peca"), para = app.querySelector(".passo .vazio");
    if (!de || !para) return;
    requestAnimationFrame(function () {
      var a = de.getBoundingClientRect(), b = para.getBoundingClientRect(), m = document.createElement("div");
      m.className = "mao"; m.setAttribute("aria-hidden", "true");
      m.style.left = (a.left + a.width / 2 - 22) + "px"; m.style.top = (a.top + window.scrollY + a.height / 2 - 22) + "px";
      m.style.setProperty("--dx", (b.left + b.width / 2 - a.left - a.width / 2) + "px"); m.style.setProperty("--dy", (b.top + b.height / 2 - a.top - a.height / 2) + "px");
      app.appendChild(m); para.classList.add("pisca");
    });
  }

  /* ---------- janelas ---------- */
  function abre(html, cls) { dlg.className = cls || ""; dlg.innerHTML = html; if (!dlg.open) { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", ""); } dlg.scrollTop = 0; var b = dlg.querySelector("[data-foco]"); if (b) b.focus(); }
  function fecha() { if (dlg.open) { if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); } }
  function manual(primeira) {
    abre('<div class="man"><h2>' + img("marca") + ' Como jogar</h2>' +
      '<ol><li><b>Leia o problema</b> da sala e veja o que muda em cada passo.</li>' +
      '<li><b>Arraste as peças</b> para os passos (ou toque na peça e depois no passo). Use <b>+</b> e <b>−</b> para regular cada uma.</li>' +
      '<li><b>Toque em Executar</b> e leia o resultado. Falhou? Mude o plano e teste de novo.</li></ol>' +
      '<p class="gancho">Cada porta abre de mais de um jeito. Qual vai ser o seu?</p>' +
      '<details><summary>Mais detalhes</summary><ul><li>Uma peça vale dali para a frente, até outra peça mudar a mesma coisa.</li><li>Passo vazio quer dizer: manter como está.</li><li>São ' + TENT + ' tentativas por organismo. Acabaram? Chega outro, com números diferentes.</li><li>Testar sem nenhuma peça não gasta tentativa.</li><li>Três estrelas por sala: abrir a porta, abrir em até 3 tentativas e bater a marca de mestre.</li><li>Os números vêm de um modelo simplificado do corpo. Servem para raciocinar, não para decidir sobre uma pessoa de verdade.</li></ul></details>' +
      '<button class="bt g" data-a="entendi" data-foco>Entendi</button></div>');
    if (primeira) { ST.P.visto = true; ST.salva(); }
  }
  function planoHtml(s, pl) {
    return '<span class="mini-plano">' + pl.map(function (it) { return it ? '<i class="s-' + E.PECAS[it.p].sis + '" title="' + esc(E.PECAS[it.p].nome) + '">' + IC.svg(E.PECAS[it.p].ic) + '<u>' + esc(E.PECAS[it.p].rot(E.PECAS[it.p].vals[it.i])) + '</u></i>' : '<i class="vz"><u>·</u></i>'; }).join("") + '</span>';
  }
  function diario() {
    var s = sala(), e = est(s);
    abre('<div class="dia"><h2>' + img("arquivo") + ' Seus testes</h2><p class="sub">Com este organismo. Compare um plano com o outro: o que você mudou e o que mudou no resultado?</p>' +
      e.diario.slice().reverse().map(function (d, k) { return '<div class="reg ' + (d.ok ? "ok" : "no") + '"><b>' + (d.branco ? "Teste em branco" : "Teste " + (e.diario.length - k)) + '</b>' + planoHtml(s, d.plano) + '<p>' + esc(d.txt) + '</p>' + (E.igual(d.plano, plano(s)) ? "" : '<button class="lk" data-a="volta" data-k="' + (e.diario.length - 1 - k) + '">Voltar a este plano</button>') + '</div>'; }).join("") +
      '<button class="bt" data-a="fecha" data-foco>Fechar</button></div>');
  }
  function pista() {
    var s = sala(), e = est(s), n = e.falhas >= 4 ? 2 : 1;
    abre('<div class="pst"><h2>' + img("dica") + ' Pista</h2>' + s.pistas.slice(0, n).map(function (p, k) { return '<p class="pt"><b>' + (k + 1) + '.</b> ' + esc(p) + '</p>'; }).join("") +
      (n < 2 ? '<p class="sub">A segunda pista aparece depois de quatro falhas.</p>' : "") + '<button class="bt" data-a="fecha" data-foco>Voltar ao plano</button></div>');
  }
  function resultado(r, ctx) {
    var s = sala(), e = est(s), v = vari(s), h;
    if (!r.ok) {
      h = '<div class="res no">' + luzes(s, r, r.passo) + '<h2>' + (r.chegou ? "Falhou na chegada!" : "Falhou no passo " + (r.passo + 1) + "!") + '</h2>' +
        '<p class="conseq">' + (r.chegou ? "O organismo atravessou os " + s.passos + " passos, mas " + esc(r.texto) + "." : "Sua decisão levou " + esc(r.texto)) + '</p>' +
        (r.chegou ? "" : '<p class="quando">Passo ' + (r.passo + 1) + ' de ' + s.passos + ' · ' + tempo(s, r.passo) + ' · ' + esc(v.eventos[r.passo]) + '</p>') +
        (ctx.branco ? '<p class="sub">Teste em branco: não gastou tentativa. Agora você sabe o que acontece sem nenhuma resposta.</p>' : "") +
        (ctx.esgotou ? '<p class="troca">' + img("tempo") + 'Este organismo esgotou as ' + TENT + ' tentativas. Chega outro, com números diferentes. Seu plano continua na trilha.</p>' : (!ctx.branco && e.falhas === 2 ? '<p class="sub">A primeira pista ficou disponível no botão Pista.</p>' : "")) +
        '<button class="bt g" data-a="fecha" data-foco>' + (ctx.esgotou ? "Receber o próximo organismo" : "Mudar o plano") + '</button></div>';
      abre(h, "ruim");
      return;
    }
    var n = estrelas(e), prox = T.i + 1 < SALAS.length;
    h = '<div class="res ok">' + img("cadeado-aberto", "cdg") + '<h2>' + (ctx.mestreNovo ? "Marca de mestre!" : "Porta aberta!") + '</h2>' +
      '<p class="conseq">O organismo atravessou os ' + s.passos + ' passos. Chegada: ' + esc(E.chegada(s, r)) + '.</p>' +
      estrelasHtml(n, "gd") + (ctx.seq >= 2 ? '<p class="seq">' + img("raio") + 'Sequência: ' + ctx.seq + ' aberturas seguidas sem esgotar um organismo</p>' : "") + '<ul class="lst">' +
      '<li class="' + (e.aberta ? "f" : "") + '">Abrir a porta</li><li class="' + (e.rapida ? "f" : "") + '">Abrir em até 3 tentativas</li><li class="' + (e.mestre ? "f" : "") + '">Marca de mestre: ' + esc(s.alvoMestre) + '</li></ul>' +
      (r.mestre ? "" : '<p class="falta"><b>Para a marca de mestre:</b> neste plano, ' + esc(r.mestreFalta) + '.</p>') +
      '<details class="pq"' + (ctx.primeira ? " open" : "") + '><summary>Por que funcionou</summary><p>' + esc(s.porque) + '</p><p class="sub">O que o modelo deixa de fora: ' + esc(s.simplifica) + '</p></details>' +
      (prox ? '<button class="bt g" data-a="prox" data-foco>Próxima sala ▶</button>' : '<button class="bt g" data-a="capa2" data-foco>Ver o laboratório</button>') +
      (r.mestre ? '<button class="bt" data-a="outro">Jogar com outro organismo</button>' : '<button class="bt" data-a="fecha">Buscar a marca de mestre</button>') + '</div>';
    abre(h, "bom");
  }

  /* ---------- ações ---------- */
  function poe(t, id, idx) { T.antes = null; var pl = plano(); pl[t] = { p: id, i: idx == null ? ent().ini[id] : idx }; T.sel = null; ST.salva(); SOM.encaixa(); salaTela(); var el = app.querySelector('.passo[data-t="' + t + '"] .peca'); if (el) el.classList.add("pop"); }
  function move(de, para) { var pl = plano(), x = pl[de]; pl[de] = pl[para]; pl[para] = x; T.sel = null; ST.salva(); SOM.encaixa(); salaTela(); }
  function tira(t) { plano()[t] = null; T.sel = null; ST.salva(); SOM.tira(); salaTela(); }
  function trocaOrganismo() { var e = est(); e.vari += 1; e.tent = 0; e.diario = []; e.contou = false; ST.salva(); sorteia(); }
  function executar() {
    if (T.rodando) return;
    var s = sala(), e = est(s), v = vari(s), pl = plano(s).map(function (it) { return it ? { p: it.p, i: it.i } : null; });
    for (var k = 0; k < e.diario.length; k++) if (E.igual(e.diario[k].plano, pl)) { avisa("Esse plano você já testou com este organismo. Mude alguma coisa e teste de novo."); return; }
    var r = E.rodar(s, v, pl), branco = E.usadas(pl) === 0, ctx = { branco: branco, primeira: !e.aberta };
    if (!branco) e.tent += 1;
    if (r.ok) {
      if (!e.aberta) e.aberta = true;
      if (e.tent <= 3) e.rapida = true;
      if (r.mestre && !e.mestre) { e.mestre = true; ctx.mestreNovo = true; }
      if (!e.melhor || e.tent < e.melhor) e.melhor = Math.max(1, e.tent);
      if (!e.contou) { e.contou = true; ST.P.seq = (ST.P.seq || 0) + 1; if (ST.P.seq > (ST.P.seqMax || 0)) ST.P.seqMax = ST.P.seq; ctx.seq = ST.P.seq; }
    } else if (!branco) { e.falhas += 1; if (e.tent >= TENT) { ctx.esgotou = true; T.trocar = true; ST.P.seq = 0; } }
    e.diario.push({ plano: pl, ok: r.ok, branco: branco, txt: r.ok ? "Abriu. Chegada: " + E.chegada(s, r) + "." : (r.chegou ? "Chegou ao fim, mas " + r.texto + "." : "Falhou no passo " + (r.passo + 1) + ": levou " + r.texto) });
    if (e.diario.length > 12) e.diario.shift();
    ST.salva();
    anima(r, ctx);
  }
  function anima(r, ctx) {
    var s = sala(), lz = app.querySelectorAll(".mport .lz"), ps = app.querySelectorAll(".trilha .passo"), ate = r.ok ? s.passos - 1 : r.passo, t = 0;
    var curto = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches, dur = curto ? 40 : 230;
    T.rodando = true; document.body.classList.add("rodando");
    var m = app.querySelector(".mao"); if (m) m.remove();
    (function prox() {
      if (t > ate) { fim(); return; }
      var ruim = !r.ok && t === r.passo;
      if (lz[t]) lz[t].className = "lz " + (ruim ? (r.chegou ? "am" : "vm") : "vd");
      if (ps[t]) { ps[t].classList.add(ruim ? "ruim" : "bom"); if (ps[t].scrollIntoView && !curto) ps[t].scrollIntoView({ block: "nearest", behavior: "smooth" }); }
      if (ruim) SOM.falha(); else SOM.passo(t);
      t += 1; setTimeout(prox, ruim ? dur * 2 : dur);
    })();
    function fim() {
      T.rodando = false; document.body.classList.remove("rodando");
      if (r.ok) { if (ctx.mestreNovo) SOM.mestre(); else SOM.porta(); }
      resultado(r, ctx);
    }
  }
  function aoFechar() {
    if (T.trocar) { T.trocar = false; trocaOrganismo(); avisa("Organismo novo: os números mudaram. Leia os passos de novo."); }
    render();
  }
  function cheia() {
    var d = document, el = d.documentElement, dentro = d.fullscreenElement || d.webkitFullscreenElement;
    if (T.cheia) { T.cheia = false; d.body.classList.remove("foco"); var sai = d.exitFullscreen || d.webkitExitFullscreen; if (dentro && sai) { try { var p = sai.call(d); if (p && p.catch) p.catch(function () { }); } catch (e) { } } }
    else { T.cheia = true; d.body.classList.add("foco"); var ent = el.requestFullscreen || el.webkitRequestFullscreen; if (ent) { try { var q = ent.call(el); if (q && q.catch) q.catch(function () { }); } catch (e) { } } }
    render();
  }
  ["fullscreenchange", "webkitfullscreenchange"].forEach(function (ev) { document.addEventListener(ev, function () { var dentro = document.fullscreenElement || document.webkitFullscreenElement; if (!dentro && T.cheia) { T.cheia = false; document.body.classList.remove("foco"); render(); } }); });

  function render() { if (T.tela === "sala") salaTela(); else capa(); }
  function vai(tela, i) { aviso.className = ""; T.antes = null; T.tela = tela; if (i != null) T.i = i; T.sel = null; if (tela === "sala") sorteia(); render(); window.scrollTo(0, 0); }

  function clique(ev) {
    var b = ev.target.closest("[data-a]"); if (!b || T.rodando) return;
    var a = b.getAttribute("data-a"), t = +b.getAttribute("data-t"), pl, it;
    if (b.getAttribute("aria-disabled") === "true") { avisa("Essa sala abre depois da anterior."); return; }
    switch (a) {
      case "capa": fecha(); vai("capa"); break;
      case "capa2": fecha(); vai("capa"); break;
      case "som": ST.P.som = !ST.P.som; ST.salva(); SOM.toque(); render(); break;
      case "cheia": cheia(); break;
      case "manual": manual(false); break;
      case "entendi": fecha(); if (!CURSO.get()) CURSO.pede(function () { render(); }); break;
      case "fecha": fecha(); aoFechar(); break;
      case "entra": SOM.toque(); vai("sala", +b.getAttribute("data-i")); break;
      case "zerar": if (b.getAttribute("data-ok")) { ST.zera(); avisa("Tudo zerado. As portas trancaram de novo."); vai("capa"); } else { b.setAttribute("data-ok", "1"); b.textContent = "Toque de novo para apagar o progresso"; } break;
      case "peca": it = b.getAttribute("data-p"); T.sel = T.sel && T.sel.o === "b" && T.sel.p === it ? null : { o: "b", p: it }; SOM.pega(); salaTela(); break;
      case "passo": if (T.sel && T.sel.o === "b") poe(t, T.sel.p); else if (T.sel && T.sel.o === "s") move(T.sel.t, t); else avisa("Escolha uma peça embaixo primeiro."); break;
      case "pegar": if (T.sel && T.sel.o === "b") poe(t, T.sel.p); else if (T.sel && T.sel.o === "s" && T.sel.t !== t) move(T.sel.t, t); else { T.sel = T.sel && T.sel.o === "s" && T.sel.t === t ? null : { o: "s", t: t }; SOM.pega(); salaTela(); } break;
      case "mais": case "menos": pl = plano(); it = pl[t]; if (it) { var n = it.i + (a === "mais" ? 1 : -1); if (n >= 0 && n < E.PECAS[it.p].vals.length) { it.i = n; ST.salva(); SOM.regula(n); salaTela(); var f = app.querySelector('[data-a="' + a + '"][data-t="' + t + '"]'); if (f && !f.disabled) f.focus(); else { f = app.querySelector('[data-a="' + (a === "mais" ? "menos" : "mais") + '"][data-t="' + t + '"]'); if (f) f.focus(); } } } break;
      case "tira": tira(t); break;
      case "limpa": T.antes = plano().map(function (x) { return x ? { p: x.p, i: x.i } : null; }); est().plano = null; T.sel = null; ST.salva(); SOM.tira(); salaTela(); break;
      case "desfaz": if (T.antes) { est().plano = T.antes; T.antes = null; ST.salva(); SOM.encaixa(); salaTela(); } break;
      case "roda": executar(); break;
      case "diario": diario(); break;
      case "pista": pista(); break;
      case "volta": est().plano = est().diario[+b.getAttribute("data-k")].plano.map(function (x) { return x ? { p: x.p, i: x.i } : null; }); ST.salva(); fecha(); render(); break;
      case "prox": fecha(); T.trocar = false; vai("sala", T.i + 1); break;
      case "outro": fecha(); trocaOrganismo(); est().plano = null; ST.salva(); avisa("Organismo novo: os números mudaram."); render(); break;
    }
  }
  app.addEventListener("click", clique);
  dlg.addEventListener("click", clique);
  dlg.addEventListener("cancel", function (ev) { ev.preventDefault(); if (!dlg.querySelector('[data-a="entendi"]')) { fecha(); aoFechar(); } else { fecha(); if (!CURSO.get()) CURSO.pede(function () { render(); }); } });
  CURSO.aoMudar = render;

  window.AV_ARRASTO({
    travado: function () { return T.rodando || T.tela !== "sala" || dlg.open; },
    pega: function () { SOM.pega(); var m = app.querySelector(".mao"); if (m) m.remove(); },
    solta: function (de, alvo) {
      var o = de.getAttribute("data-arrasta"), para = alvo ? alvo.getAttribute("data-solta") : null;
      if (o === "b" && para === "s") poe(+alvo.getAttribute("data-t"), de.getAttribute("data-p"));
      else if (o === "s" && para === "s") { var a = +de.getAttribute("data-t"), b = +alvo.getAttribute("data-t"); if (a !== b) move(a, b); }
      else if (o === "s") tira(+de.getAttribute("data-t"));
    }
  });

  render();
  if (!ST.P.visto) manual(true);
  window.AV_JOGO = { T: T, render: render };
})();
