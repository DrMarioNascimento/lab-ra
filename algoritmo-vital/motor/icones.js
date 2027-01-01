/* Algoritmo Vital · pictogramas das peças (provisórios, desenhados em SVG).
   A lista de imagens 3D para substituí-los está em docs/ICONES-PROMPTS.md. */
window.AV_ICONES = (function () {
  "use strict";
  var A = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  var D = {
    fr: '<path ' + A + ' d="M2 13c1.2-5 2.4-5 3.6 0s2.4 5 3.6 0 2.4-5 3.6 0 2.4 5 3.6 0 2.4-5 3.6 0"/><path ' + A + ' d="M4 20h16"/>',
    vc: '<path ' + A + ' d="M12 3v7m0 0c-1-2.5-6-1.5-7 3-.8 3.6-.5 6 1 6.5 2 .6 6-1.500 6-5m0-4.500c1-2.500 6-1.500 7 3 .8 3.600.500 6-1 6.500-2 .600-6-1.500-6-5"/>',
    fc: '<path ' + A + ' d="M12 20S4 14.500 4 9.200C4 6.500 6 5 8 5c1.700 0 3 1 4 2.500C13 6 14.300 5 16 5c2 0 4 1.500 4 4.200C20 14.500 12 20 12 20z"/><path ' + A + ' d="M7 12h2.500l1.500-3 2 5 1.500-2H17"/>',
    contr: '<path ' + A + ' d="M12 20S4 14.500 4 9.200C4 6.500 6 5 8 5c1.700 0 3 1 4 2.500C13 6 14.300 5 16 5c2 0 4 1.500 4 4.200C20 14.500 12 20 12 20z"/><path fill="currentColor" stroke="none" d="M13 8l-3.500 4.500h2.300L11 16l3.600-4.700h-2.300z"/>',
    veno: '<path ' + A + ' d="M3 7c5 0 5 3 9 3s4-3 9-3M3 17c5 0 5-3 9-3s4 3 9 3"/><path ' + A + ' d="M12 3v3m-1.500-1.500L12 6l1.500-1.500M12 21v-3m-1.500 1.500L12 18l1.500 1.500"/>',
    vaso: '<path ' + A + ' d="M3 6h5l4 4 4-4h5M3 18h5l4-4 4 4h5"/><circle cx="12" cy="12" r="1.500" fill="currentColor" stroke="none"/>',
    pele: '<path ' + A + ' d="M3 16h18M3 20h18"/><path ' + A + ' d="M7 12V6m0 0L5 8m2-2l2 2M12 12V4m0 0l-2 2m2-2l2 2M17 12V6m0 0l-2 2m2-2l2 2"/>',
    suor: '<path ' + A + ' d="M7 4c-2 3-3 4.500-3 6a3 3 0 006 0c0-1.500-1-3-3-6zM16 8c-2 3-3 4.500-3 6a3 3 0 006 0c0-1.500-1-3-3-6zM8 15c-1.300 2-2 3-2 4a2 2 0 004 0c0-1-.700-2-2-4z"/>',
    agua: '<path ' + A + ' d="M6 4h12l-1.500 16h-9z"/><path ' + A + ' d="M6.800 11c2-1.500 3.500 1.500 5.200 0s3.200-1.500 5.200 0"/>',
    iso: '<path ' + A + ' d="M10 3h4v3l2 3v11a1 1 0 01-1 1H9a1 1 0 01-1-1V9l2-3z"/><path ' + A + ' d="M8 13h8"/><path fill="currentColor" stroke="none" d="M12.600 14.500l-2 2.600h1.300l-.500 2 2.100-2.700h-1.300z"/>',
    sal: '<path ' + A + ' d="M8 9h8l1 11a1 1 0 01-1 1H8a1 1 0 01-1-1z"/><path ' + A + ' d="M8 9a4 4 0 018 0"/><path stroke="currentColor" stroke-width="2.400" stroke-linecap="round" d="M10.500 5.800h.01M13.500 5.800h.01M12 4h.01"/>',
    ritmo: '<path ' + A + ' d="M4 18a8 8 0 1116 0"/><path ' + A + ' d="M12 18l4-6"/><circle cx="12" cy="18" r="1.400" fill="currentColor" stroke="none"/>',
    calma: '<circle cx="13" cy="4.500" r="2" ' + A + '/><path ' + A + ' d="M13 8l-3 4 3 3v5M10 12l-3 1M13 8l3 3h3M10 15l-2 5"/>'
  };
  function limpa(t) { return t.replace(/\.(\d)00/g, ".$1"); }
  /* peças que já têm imagem 3D própria em icones/pecas; as demais seguem no desenho provisório */
  var FOTO = { fr: 1, vc: 1, fc: 1, contr: 1, veno: 1, vaso: 1, pele: 1, suor: 1, agua: 1, ritmo: 1, calma: 1 };
  function svg(id, cls) {
    if (FOTO[id] && !cls) return '<img class="pic3" draggable="false" src="icones/pecas/' + id + '.webp" alt="">';
    return '<svg class="' + (cls || "pic") + '" viewBox="0 0 24 24" aria-hidden="true">' + limpa(D[id] || "") + '</svg>';
  }
  var CHEIA = {
    entra: '<path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>',
    sai: '<path d="M4 9h5V4m11 5h-5V4M4 15h5v5m11-5h-5v5"/>'
  };
  function cheia(ativa) { return '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (ativa ? CHEIA.sai : CHEIA.entra) + '</svg>'; }
  return { svg: svg, cheia: cheia };
})();
