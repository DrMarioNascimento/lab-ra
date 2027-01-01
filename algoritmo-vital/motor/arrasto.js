/* Algoritmo Vital · arrastar e soltar com o dedo, o mouse ou a caneta.
   Quem pode ser arrastado traz data-arrasta; quem recebe traz data-solta. Sempre existe o caminho por toque. */
window.AV_ARRASTO = function (cfg) {
  "use strict";
  var a = null, engole = false;
  function alvoEm(x, y) { var el = document.elementFromPoint(x, y); return el && el.closest ? el.closest("[data-solta]") : null; }
  function marca(el) {
    var ant = document.querySelector(".sobre"); if (ant && ant !== el) ant.classList.remove("sobre");
    if (el) el.classList.add("sobre");
  }
  function limpa() {
    if (!a) return;
    if (a.fantasma) a.fantasma.remove();
    if (a.el) a.el.classList.remove("saindo");
    marca(null); document.body.classList.remove("arrastando"); a = null;
  }
  document.addEventListener("pointerdown", function (ev) {
    if (ev.button || cfg.travado()) return;
    var el = ev.target.closest && ev.target.closest("[data-arrasta]");
    if (!el || ev.target.closest("[data-fixo]")) return;
    a = { el: el, id: ev.pointerId, x0: ev.clientX, y0: ev.clientY, ativo: false, fantasma: null };
  });
  document.addEventListener("pointermove", function (ev) {
    if (!a || ev.pointerId !== a.id) return;
    var dx = ev.clientX - a.x0, dy = ev.clientY - a.y0;
    if (!a.ativo) {
      if (dx * dx + dy * dy < 64) return;
      a.ativo = true;
      var r = a.el.getBoundingClientRect(), f = a.el.cloneNode(true);
      f.removeAttribute("data-arrasta"); f.className += " fantasma";
      f.style.width = r.width + "px"; f.style.height = r.height + "px"; f.style.left = r.left + "px"; f.style.top = r.top + "px";
      document.body.appendChild(f); a.fantasma = f; a.el.classList.add("saindo");
      document.body.classList.add("arrastando");
      if (cfg.pega) cfg.pega(a.el);
    }
    a.fantasma.style.transform = "translate(" + dx + "px," + dy + "px) scale(1.06) rotate(-2deg)";
    marca(alvoEm(ev.clientX, ev.clientY));
    if (ev.cancelable) ev.preventDefault();
  }, { passive: false });
  function fim(ev) {
    if (!a || ev.pointerId !== a.id) return;
    if (a.ativo) {
      var alvo = ev.type === "pointerup" ? alvoEm(ev.clientX, ev.clientY) : null, de = a.el;
      engole = true; setTimeout(function () { engole = false; }, 0);
      limpa();
      if (ev.type === "pointerup") cfg.solta(de, alvo);
    } else a = null;
  }
  document.addEventListener("pointerup", fim);
  document.addEventListener("pointercancel", fim);
  document.addEventListener("click", function (ev) { if (engole) { ev.stopPropagation(); ev.preventDefault(); engole = false; } }, true);
  return { solta: limpa };
};
