/* Algoritmo Vital · progresso guardado no aparelho. Sem conta, sem envio. */
window.AV_ESTADO = (function () {
  "use strict";
  var CH = "algoritmo-vital-v1";
  var P = { visto: false, som: true, seq: 0, seqMax: 0, salas: {} };
  try {
    var g = JSON.parse(localStorage.getItem(CH) || "null");
    if (g && typeof g === "object") { P.visto = !!g.visto; P.som = g.som !== false; P.seq = +g.seq || 0; P.seqMax = +g.seqMax || 0; if (g.salas && typeof g.salas === "object") P.salas = g.salas; }
  } catch (e) { }
  function salva() { try { localStorage.setItem(CH, JSON.stringify(P)); } catch (e) { } }
  function sala(id) {
    var s = P.salas[id];
    if (!s || typeof s !== "object") s = P.salas[id] = {};
    if (typeof s.vari !== "number") s.vari = 0;
    if (typeof s.tent !== "number") s.tent = 0;       // tentativas gastas com o organismo atual
    if (typeof s.falhas !== "number") s.falhas = 0;   // falhas somadas na sala (libera as pistas)
    if (typeof s.estrelas !== "number") s.estrelas = 0;
    if (typeof s.melhor !== "number") s.melhor = 0;   // menor número de tentativas para abrir
    if (!Array.isArray(s.diario)) s.diario = [];
    if (!Array.isArray(s.plano)) s.plano = null;
    return s;
  }
  function zera() { P.salas = {}; P.seq = 0; P.seqMax = 0; salva(); }
  return { P: P, salva: salva, sala: sala, zera: zera };
})();
