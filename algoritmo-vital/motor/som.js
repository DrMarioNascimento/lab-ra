/* Algoritmo Vital · sons feitos na hora (sem arquivo). Nada essencial depende do som. */
window.AV_SOM = (function () {
  "use strict";
  var ctx = null, ligado = function () { return true; };
  function bip(f, d, tipo, v, quando) {
    if (!ligado()) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === "suspended") ctx.resume();
      var t0 = ctx.currentTime + (quando || 0), o = ctx.createOscillator(), g = ctx.createGain();
      o.type = tipo || "sine"; o.frequency.setValueAtTime(f, t0);
      g.gain.setValueAtTime(v || 0.05, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
      o.connect(g); g.connect(ctx.destination); o.start(t0); o.stop(t0 + d + 0.02);
    } catch (e) { }
  }
  function vibra(ms) { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { } }
  return {
    usa: function (fn) { ligado = fn; },
    pega: function () { bip(420, 0.06, "triangle", 0.04); },
    encaixa: function () { bip(300, 0.05, "square", 0.03); bip(520, 0.09, "triangle", 0.05, 0.04); vibra(12); },
    tira: function () { bip(260, 0.08, "triangle", 0.04); },
    regula: function (i) { bip(360 + 55 * i, 0.06, "triangle", 0.04); },
    passo: function (i) { bip(520 + 60 * i, 0.09, "sine", 0.05); },
    falha: function () { bip(150, 0.32, "sawtooth", 0.05); bip(110, 0.4, "sawtooth", 0.04, 0.1); vibra([40, 60, 80]); },
    porta: function () { [523, 659, 784, 1047].forEach(function (f, i) { bip(f, 0.22, "triangle", 0.06, i * 0.09); }); vibra(30); },
    mestre: function () { [659, 784, 988, 1319, 1568].forEach(function (f, i) { bip(f, 0.2, "triangle", 0.06, i * 0.08); }); },
    toque: function () { bip(480, 0.04, "sine", 0.03); }
  };
})();
