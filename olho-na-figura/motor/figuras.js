/* Olho na Figura · figuras da unidade de membrana e potenciais, desenhadas em SVG.
   Cada zona tocável é um <g class="z" data-a="zona" data-z="id">. */
(function () {
  "use strict";
  var NA = "#ff7a66", K = "#5aa9ff", CA = "#ffd75e", GLI = "#63d98b", AGUA = "#8fe3ff", ATP = "#ffb03a", LIP = "#f1dfb6";
  function z(id, hit, dentro) { return '<g class="z" data-a="zona" data-z="' + id + '">' + hit + (dentro || "") + '</g>'; }
  function hit(x, y, w, h, r) { return '<rect class="hit" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 12) + '"/>'; }
  function letra(x, y, t) { return '<g class="lt"><circle cx="' + x + '" cy="' + y + '" r="11"/><text x="' + x + '" y="' + (y + 4.5) + '">' + t + '</text></g>'; }
  function hex(cx, cy, r, cor) { var p = []; for (var i = 0; i < 6; i++) { var a = Math.PI / 3 * i + Math.PI / 6; p.push((cx + r * Math.cos(a)).toFixed(1) + "," + (cy + r * Math.sin(a)).toFixed(1)); } return '<polygon points="' + p.join(" ") + '" fill="' + cor + '" stroke="#0a1024" stroke-width="1.5"/>'; }
  function lipidios(x0, x1) {
    var s = "";
    for (var x = x0 + 6; x < x1 - 2; x += 12.25) {
      s += '<line x1="' + x + '" y1="138" x2="' + x + '" y2="158" stroke="#c9b88a" stroke-width="2.4"/><line x1="' + x + '" y1="166" x2="' + x + '" y2="186" stroke="#c9b88a" stroke-width="2.4"/>' +
        '<circle cx="' + x + '" cy="134" r="5.4" fill="' + LIP + '" stroke="#8d7c52" stroke-width="1"/><circle cx="' + x + '" cy="190" r="5.4" fill="' + LIP + '" stroke="#8d7c52" stroke-width="1"/>';
    }
    return s;
  }

  /* ───── A · a membrana e os transportes ───── */
  function figA() {
    var W = 49, s = '<svg viewBox="0 0 360 330" class="fig" role="img" aria-label="Membrana da célula com sete caminhos de transporte">';
    s += '<rect x="0" y="0" width="360" height="330" rx="16" fill="#14204a"/>';
    s += z("fora", hit(6, 6, 348, 96, 14), '<text class="lado" x="180" y="48">FORA DA CÉLULA</text><text class="lado2" x="180" y="70">líquido extracelular</text>');
    s += z("dentro", hit(6, 236, 348, 62, 14), '<text class="lado" x="180" y="268">DENTRO DA CÉLULA</text><text class="lado2" x="180" y="288">citosol</text>');
    s += '<rect x="6" y="124" width="348" height="76" rx="8" fill="#0d1634"/>' + lipidios(6, 354);
    var cx = function (i) { return 8 + W * i + W / 2; }, col = function (i) { return hit(8 + W * i + 1, 106, W - 2, 126, 10); };
    /* A bicamada */
    s += z("bicamada", col(0), letra(cx(0), 116, "A") + '<path d="M' + cx(0) + ' 122 v84" stroke="#ffffff" stroke-width="2.4" stroke-dasharray="4 5" fill="none"/><path d="M' + (cx(0) - 6) + ' 200 l6 9 l6 -9" fill="none" stroke="#fff" stroke-width="2.4"/>');
    /* B canal de íons */
    s += z("canal", col(1), letra(cx(1), 116, "B") + '<rect x="' + (cx(1) - 17) + '" y="126" width="12" height="72" rx="6" fill="#39c9b0" stroke="#0a1024" stroke-width="1.5"/><rect x="' + (cx(1) + 5) + '" y="126" width="12" height="72" rx="6" fill="#39c9b0" stroke="#0a1024" stroke-width="1.5"/>' +
      '<circle cx="' + cx(1) + '" cy="145" r="4.2" fill="' + K + '"/><circle cx="' + cx(1) + '" cy="162" r="4.2" fill="' + K + '"/><circle cx="' + cx(1) + '" cy="179" r="4.2" fill="' + K + '"/>');
    /* C aquaporina */
    s += z("aquaporina", col(2), letra(cx(2), 116, "C") + '<path d="M' + (cx(2) - 15) + ' 126 q11 36 0 72 h9 q-6 -36 0 -72z" fill="#8fe3ff" stroke="#0a1024" stroke-width="1.5"/><path d="M' + (cx(2) + 15) + ' 126 q-11 36 0 72 h-9 q6 -36 0 -72z" fill="#8fe3ff" stroke="#0a1024" stroke-width="1.5"/>' +
      '<path d="M' + cx(2) + ' 152 q6 9 0 13 q-6 -4 0 -13z" fill="#e9fbff" stroke="#0a1024" stroke-width="1"/>');
    /* D carreador (uma substância) */
    s += z("carreador", col(3), letra(cx(3), 116, "D") + '<path d="M' + (cx(3) - 17) + ' 126 h34 v72 h-34z" fill="#63d98b" stroke="#0a1024" stroke-width="1.5" rx="8"/><path d="M' + (cx(3) - 9) + ' 126 v22 q9 9 18 0 v-22z" fill="#0d1634" stroke="#0a1024" stroke-width="1.2"/>' + hex(cx(3), 140, 7, "#d8ffe4"));
    /* E bomba com ATP */
    s += z("bomba", col(4), letra(cx(4), 116, "E") + '<ellipse cx="' + cx(4) + '" cy="162" rx="19" ry="37" fill="#ff9a5c" stroke="#0a1024" stroke-width="1.5"/><circle cx="' + cx(4) + '" cy="146" r="4.4" fill="' + NA + '" stroke="#0a1024"/><circle cx="' + cx(4) + '" cy="178" r="4.4" fill="' + K + '" stroke="#0a1024"/>' +
      '<g transform="translate(' + cx(4) + ' 214)"><path d="M0 -13 l4 8 9 1 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6 9 -1z" fill="' + ATP + '" stroke="#0a1024" stroke-width="1.2"/><text class="atp" x="0" y="3.5">ATP</text></g>');
    /* F carreador de duas substâncias */
    s += z("simporte", col(5), letra(cx(5), 116, "F") + '<path d="M' + (cx(5) - 19) + ' 126 h38 v72 h-38z" fill="#ffd16b" stroke="#0a1024" stroke-width="1.5"/><path d="M' + (cx(5) - 15) + ' 126 v18 q7 7 14 0 v-18z" fill="#0d1634"/><path d="M' + (cx(5) + 1) + ' 126 v22 q7 8 14 0 v-22z" fill="#0d1634"/>' +
      '<circle cx="' + (cx(5) - 8) + '" cy="137" r="4.6" fill="' + NA + '" stroke="#0a1024"/>' + hex(cx(5) + 8, 140, 6.2, "#d8ffe4"));
    /* G vesícula */
    s += z("vesicula", col(6), letra(cx(6), 116, "G") + '<path d="M' + (cx(6) - 21) + ' 128 q0 78 21 78 q21 0 21 -78" fill="#0d1634" stroke="' + LIP + '" stroke-width="7"/><circle cx="' + cx(6) + '" cy="170" r="12" fill="#ffb3a6" stroke="#0a1024" stroke-width="1.5"/>');
    /* legenda */
    s += '<g class="leg"><circle cx="20" cy="314" r="5" fill="' + NA + '"/><text x="30" y="318">Na⁺</text><circle cx="68" cy="314" r="5" fill="' + K + '"/><text x="78" y="318">K⁺</text>' + hex(114, 314, 6, "#d8ffe4") + '<text x="124" y="318">glicose</text>' +
      '<path d="M178 307 q6 9 0 13 q-6 -4 0 -13z" fill="#e9fbff"/><text x="188" y="318">água</text><circle cx="232" cy="314" r="7" fill="#ffb3a6"/><text x="244" y="318">partícula grande</text></g>';
    return s + '</svg>';
  }

  /* ───── B · a régua de milivolts ───── */
  var MARCAS = [["p62", 62, "+62", "e"], ["p30", 30, "+30", "d"], ["p0", 0, "0", "e"], ["m55", -55, "−55", "d"], ["m70", -70, "−70", "e"], ["m90", -90, "−90", "d"], ["m95", -95, "−95", "e"]];
  function yB(v) { return 24 + (62 - v) / 157 * 292; }
  function figB() {
    var s = '<svg viewBox="0 0 360 340" class="fig" role="img" aria-label="Régua de milivolts"><rect x="0" y="0" width="360" height="340" rx="16" fill="#14204a"/>';
    s += '<defs><linearGradient id="rg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + NA + '"/><stop offset=".4" stop-color="#e9ecff"/><stop offset="1" stop-color="' + K + '"/></linearGradient></defs>';
    s += '<rect x="170" y="14" width="20" height="312" rx="10" fill="url(#rg)" stroke="#0a1024" stroke-width="2"/>';
    for (var v = 60; v >= -90; v -= 10) s += '<line x1="170" x2="' + (v % 50 === 0 ? 158 : 163) + '" y1="' + yB(v) + '" y2="' + yB(v) + '" stroke="#ffffff66" stroke-width="1.5"/>';
    s += '<text class="lado2" x="180" y="12" style="font-size:10px">mV</text>';
    MARCAS.forEach(function (m) {
      var y = yB(m[1]), esq = m[3] === "e", x = esq ? 10 : 208;
      s += z(m[0], hit(x, y - 21, 142, 42, 14), '<line x1="' + (esq ? 152 : 190) + '" x2="' + (esq ? 170 : 208) + '" y1="' + y + '" y2="' + y + '" stroke="#fff" stroke-width="2"/><circle cx="180" cy="' + y + '" r="5" fill="#0a1024" stroke="#fff" stroke-width="2"/>' +
        '<rect class="pil" x="' + (x + 6) + '" y="' + (y - 17) + '" width="130" height="34" rx="12"/><text class="val" x="' + (x + 71) + '" y="' + (y + 6.5) + '">' + m[2] + ' mV</text>');
    });
    return s + '</svg>';
  }

  /* ───── C · o potencial de ação ───── */
  var PTS = [[18, -70], [70, -70], [86, -67], [104, -60], [118, -53], [134, -22], [150, 14], [166, 26], [184, 30], [200, 25], [214, 8], [232, -28], [250, -60], [262, -73], [284, -80], [300, -77], [310, -75], [330, -71], [352, -70]];
  var BANDAS = [["repouso", 18, 70], ["limiar", 70, 118], ["subida", 118, 166], ["pico", 166, 214], ["descida", 214, 262], ["hiper", 262, 310], ["volta", 310, 352]];
  function yC(v) { return 34 + (40 - v) / 135 * 236; }
  function curva(pts) {
    var d = "M" + pts[0][0] + " " + yC(pts[0][1]).toFixed(1);
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)], t = 0.18;
      d += " C" + (p1[0] + (p2[0] - p0[0]) * t).toFixed(1) + " " + yC(p1[1] + (p2[1] - p0[1]) * t).toFixed(1) + " " + (p2[0] - (p3[0] - p1[0]) * t).toFixed(1) + " " + yC(p2[1] - (p3[1] - p1[1]) * t).toFixed(1) + " " + p2[0] + " " + yC(p2[1]).toFixed(1);
    }
    return d;
  }
  function figC() {
    var s = '<svg viewBox="0 0 360 330" class="fig" role="img" aria-label="Curva do potencial de ação"><rect x="0" y="0" width="360" height="330" rx="16" fill="#14204a"/>';
    [[30, "+30"], [0, "0"], [-55, "−55"], [-70, "−70"]].forEach(function (g) {
      s += '<line x1="18" x2="352" y1="' + yC(g[0]) + '" y2="' + yC(g[0]) + '" stroke="#ffffff' + (g[0] === 0 ? "55" : "30") + '" stroke-width="1.4" stroke-dasharray="' + (g[0] === -55 ? "6 5" : g[0] === 0 ? "0" : "2 6") + '"/>';
    });
    BANDAS.forEach(function (b, i) { s += z(b[0], hit(b[1] + 1, 22, b[2] - b[1] - 2, 268, 10), letra((b[1] + b[2]) / 2, 302, "ABCDEFG"[i])); });
    s += '<path d="' + curva(PTS) + '" fill="none" stroke="#0a1024" stroke-width="8" stroke-linecap="round" pointer-events="none"/><path d="' + curva(PTS) + '" fill="none" stroke="#5fe0c8" stroke-width="4.5" stroke-linecap="round" pointer-events="none"/>';
    [[30, "+30"], [0, "0"], [-55, "−55"], [-70, "−70"]].forEach(function (g) { s += '<text class="eixo" x="22" y="' + (yC(g[0]) - 4) + '">' + g[1] + '</text>'; });
    s += '<text class="eixo" x="22" y="18">mV</text><text class="eixo" x="340" y="326" text-anchor="end">tempo →</text>';
    return s + '</svg>';
  }

  /* ───── D · a sinapse química ───── */
  var NT = "#c9a6ff", CEL = "#1d3a7a";
  function figD() {
    var s = '<svg viewBox="0 0 360 330" class="fig" role="img" aria-label="Sinapse química com sete peças"><rect x="0" y="0" width="360" height="330" rx="16" fill="#14204a"/>';
    /* terminal que chega e célula seguinte */
    s += '<path d="M120 0 h120 v44 q52 6 52 56 v26 q0 24 -24 24 h-176 q-24 0 -24 -24 v-26 q0 -50 52 -56z" fill="' + CEL + '" stroke="' + LIP + '" stroke-width="5"/>';
    s += '<path d="M34 206 h292 q10 0 10 10 v74 q0 10 -10 10 h-292 q-10 0 -10 -10 v-74 q0 -10 10 -10z" fill="' + CEL + '" stroke="' + LIP + '" stroke-width="5"/>';
    s += z("pre", hit(124, 6, 112, 46, 12), letra(140, 28, "A") + '<path d="M196 14 v22 m-7 -8 l7 9 7 -9" fill="none" stroke="#5fe0c8" stroke-width="3" stroke-linecap="round"/>');
    /* B canal de cálcio na lateral do terminal */
    s += z("canalca", hit(22, 68, 78, 62, 12), letra(38, 84, "B") + '<rect x="58" y="88" width="30" height="10" rx="5" fill="#39c9b0" stroke="#0a1024" stroke-width="1.5"/><rect x="58" y="106" width="30" height="10" rx="5" fill="#39c9b0" stroke="#0a1024" stroke-width="1.5"/>' +
      '<circle cx="36" cy="102" r="4.6" fill="' + CA + '" stroke="#0a1024"/><circle cx="48" cy="112" r="4.6" fill="' + CA + '" stroke="#0a1024"/><circle cx="72" cy="102" r="4.6" fill="' + CA + '" stroke="#0a1024"/>');
    /* C vesículas */
    var ves = function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="14" fill="#0d1634" stroke="' + LIP + '" stroke-width="4"/><circle cx="' + (x - 4) + '" cy="' + (y - 3) + '" r="3" fill="' + NT + '"/><circle cx="' + (x + 4) + '" cy="' + (y - 2) + '" r="3" fill="' + NT + '"/><circle cx="' + x + '" cy="' + (y + 5) + '" r="3" fill="' + NT + '"/>'; };
    s += z("vesicula", hit(112, 70, 120, 66, 12), letra(128, 86, "C") + ves(150, 112) + ves(186, 96) + ves(212, 118));
    /* F recaptação: a peça que leva o neurotransmissor de volta */
    s += z("limpeza", hit(244, 92, 78, 76, 12), letra(304, 108, "F") + '<path d="M258 128 h30 v30 h-30z" fill="#ffd16b" stroke="#0a1024" stroke-width="1.5"/><path d="M266 158 v-12 q7 -7 14 0 v12z" fill="#0d1634"/><circle cx="273" cy="150" r="3.4" fill="' + NT + '"/>' +
      '<path d="M273 124 v-16 m-6 7 l6 -8 6 8" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>');
    /* D fenda */
    s += z("fenda", hit(96, 151, 144, 46, 12), letra(112, 175, "D") + '<circle cx="146" cy="168" r="3.6" fill="' + NT + '"/><circle cx="166" cy="182" r="3.6" fill="' + NT + '"/><circle cx="188" cy="166" r="3.6" fill="' + NT + '"/><circle cx="210" cy="180" r="3.6" fill="' + NT + '"/><circle cx="226" cy="168" r="3.6" fill="' + NT + '"/>');
    /* E receptores na célula seguinte */
    var rec = function (x) { return '<rect x="' + (x - 13) + '" y="198" width="9" height="34" rx="4.5" fill="#ff9a5c" stroke="#0a1024" stroke-width="1.5"/><rect x="' + (x + 4) + '" y="198" width="9" height="34" rx="4.5" fill="#ff9a5c" stroke="#0a1024" stroke-width="1.5"/><circle cx="' + x + '" cy="197" r="3.6" fill="' + NT + '" stroke="#0a1024" stroke-width="1"/>'; };
    s += z("receptor", hit(124, 198, 112, 44, 12), letra(222, 228, "E") + rec(150) + rec(186));
    /* G a célula seguinte */
    s += z("pos", hit(40, 250, 280, 46, 12), letra(58, 273, "G") + '<text class="lado2" x="190" y="278">célula seguinte</text>');
    s += '<g class="leg"><circle cx="20" cy="314" r="5" fill="' + CA + '"/><text x="30" y="318">Ca²⁺</text><circle cx="78" cy="314" r="5" fill="' + NT + '"/><text x="88" y="318">neurotransmissor</text><path d="M206 308 v12 m-5 -6 l5 7 5 -7" fill="none" stroke="#5fe0c8" stroke-width="2.4"/><text x="218" y="318">impulso chegando</text></g>';
    return s + '</svg>';
  }

  /* ───── E · a mesma hemácia em três soluções ───── */
  function figE() {
    var s = '<svg viewBox="0 0 360 330" class="fig" role="img" aria-label="A mesma hemácia em três soluções de sal"><rect x="0" y="0" width="360" height="330" rx="16" fill="#14204a"/>';
    s += '<text class="lado2" x="180" y="24">a mesma hemácia, antes de a água se mover</text>';
    [["hipo", 62, "NaCl 0,45%", 5], ["iso", 180, "NaCl 0,9%", 10], ["hiper", 298, "NaCl 3%", 26]].forEach(function (b, i) {
      var x = b[1], d = "";
      for (var k = 0; k < b[3]; k++) { var px = x - 38 + (k * 37) % 77, py = 104 + (k * 53) % 128; if (Math.hypot(px - x, py - 170) > 31) d += '<circle cx="' + px + '" cy="' + py + '" r="2.6" fill="#ffe9a8"/>'; }
      s += z(b[0], hit(x - 56, 36, 112, 258, 14), letra(x, 54, "ABC"[i]) +
        '<path d="M' + (x - 44) + ' 78 v150 q0 14 14 14 h60 q14 0 14 -14 v-150" fill="#0f2a5c" stroke="#cfe0ff" stroke-width="3"/><path d="M' + (x - 44) + ' 96 h88" stroke="#8fe3ff" stroke-width="2"/>' + d +
        '<circle cx="' + x + '" cy="170" r="25" fill="#e0574a" stroke="#0a1024" stroke-width="2"/><circle cx="' + x + '" cy="170" r="10" fill="#b83a30"/>' +
        '<rect class="pil" x="' + (x - 50) + '" y="254" width="100" height="30" rx="11"/><text class="val" x="' + x + '" y="275" style="font-size:14px">' + b[2] + '</text>');
    });
    s += '<g class="leg"><circle cx="20" cy="314" r="4" fill="#ffe9a8"/><text x="30" y="318">sal, que não atravessa a membrana</text><circle cx="262" cy="314" r="7" fill="#e0574a"/><text x="274" y="318">hemácia</text></g>';
    return s + '</svg>';
  }

  window.FIGURAS = { A: figA, B: figB, C: figC, D: figD, E: figE };
})();
