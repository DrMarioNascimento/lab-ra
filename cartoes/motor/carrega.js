/* Série de cartões · escolhe a unidade pelo endereço (?u=) e carrega o banco e o motor. */
(function () {
  "use strict";
  var UNI = ["celular", "muscular", "osteoarticular", "cardiovascular", "respiratorio"], V = "20261230";
  var u = null; try { u = new URLSearchParams(location.search).get("u"); } catch (e) { }
  window.UNIDADE = UNI.indexOf(u) >= 0 ? u : null;
  function poe(src, fn) { var s = document.createElement("script"); s.src = src + "?v=" + V; s.onload = fn; s.onerror = fn; document.body.appendChild(s); }
  function motor() { poe("../motor/jogo.js"); }
  if (window.UNIDADE) poe("../dados/" + window.UNIDADE + ".js", motor); else motor();
})();
