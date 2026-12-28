/* Curso do aluno · pergunta única, guardada no aparelho e lida por todos os jogos solo.
   É só direcionamento: nada fica trancado e dá para trocar a qualquer hora.
   Uso: CURSO.get() → "bach" | "lic" | "fisio" | null · CURSO.pede(fn) · CURSO.chip() · CURSO.txt(obj, campo) */
(function () {
  "use strict";
  var CH = "fisiologia-curso-v1", NOMES = { bach: "Educação Física Bacharelado", lic: "Educação Física Licenciatura", fisio: "Fisioterapia" },
    CURTO = { bach: "Bacharelado", lic: "Licenciatura", fisio: "Fisioterapia" };
  function get() { try { var p = new URLSearchParams(location.search).get("curso"); if (NOMES[p]) return p; var v = localStorage.getItem(CH); return NOMES[v] ? v : null; } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(CH, v); } catch (e) {} }
  function estilo() {
    if (document.getElementById("curso-css")) return;
    var s = document.createElement("style"); s.id = "curso-css";
    s.textContent = "#curso-dlg{border:0;border-radius:22px;padding:20px 18px;width:min(92vw,420px);background:#141c44;color:#f3f5ff;font-family:Nunito,system-ui,sans-serif;box-shadow:0 10px 0 #080c22,0 24px 60px #000a}" +
      "#curso-dlg::backdrop{background:#050818cc}#curso-dlg h2{margin:0 0 4px;font:800 24px/1.1 'Baloo 2',sans-serif}#curso-dlg p{margin:0 0 14px;font-size:15px;line-height:1.3;color:#c9d2ff}" +
      "#curso-dlg button{display:block;width:100%;min-height:56px;margin:0 0 12px;border:0;border-radius:16px;font:800 18px/1.1 'Baloo 2',sans-serif;color:#0b1230;cursor:pointer;box-shadow:0 6px 0 var(--s);background:var(--c);transition:transform .08s,box-shadow .08s}" +
      "#curso-dlg button:active{transform:translateY(4px);box-shadow:0 2px 0 var(--s)}#curso-dlg small{display:block;text-align:center;color:#8f99c9;font-size:13px}" +
      ".curso-chip{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:6px 14px;border:0;border-radius:14px;background:#1b2350;color:#c9d2ff;font:800 14px/1 'Baloo 2',sans-serif;box-shadow:0 4px 0 #0c1130;cursor:pointer}.curso-chip b{color:#ffd16b}";
    document.head.appendChild(s);
  }
  function pede(fn) {
    estilo();
    var d = document.getElementById("curso-dlg"); if (d) d.remove();
    d = document.createElement("dialog"); d.id = "curso-dlg";
    d.innerHTML = '<h2>Qual é o seu curso?</h2><p>Os casos puxam para a sua área. Dá para trocar quando quiser.</p>' +
      '<button data-c="bach" style="--c:#5fe0c8;--s:#1ea58d">Educação Física Bacharelado</button>' +
      '<button data-c="lic" style="--c:#ffd16b;--s:#e39a1c">Educação Física Licenciatura</button>' +
      '<button data-c="fisio" style="--c:#6fb6ff;--s:#2f78d0">Fisioterapia</button><small>Nada fica trancado: é só um direcionamento.</small>';
    d.addEventListener("click", function (ev) { var b = ev.target.closest("[data-c]"); if (!b) return; set(b.getAttribute("data-c")); d.close(); d.remove(); if (fn) fn(get()); });
    d.addEventListener("cancel", function (ev) { ev.preventDefault(); });
    document.body.appendChild(d); d.showModal();
  }
  function chip() { var c = get(); return '<button class="curso-chip" data-curso="1" aria-label="Trocar de curso">Curso: <b>' + (c ? CURTO[c] : "escolher") + '</b></button>'; }
  function txt(o, campo) { var c = get(); if (!o) return ""; if (c && o[campo + "_" + c] != null) return o[campo + "_" + c]; if (c === "fisio" && o[campo + "_bach"] != null) return o[campo + "_bach"]; return o[campo]; }
  document.addEventListener("click", function (ev) { var b = ev.target.closest("[data-curso]"); if (b) pede(function () { if (window.CURSO.aoMudar) window.CURSO.aoMudar(); }); });
  estilo();
  window.CURSO = { get: get, set: set, pede: pede, chip: chip, txt: txt, nome: function () { var c = get(); return c ? NOMES[c] : ""; }, aoMudar: null };
})();
