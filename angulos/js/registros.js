// O visor, o posto individual e o confronto usam o mesmo pacote de fotos.
// Pontos em coordenadas normalizadas da fotografia final, sem posição inferida do 3D.
// Os dois primeiros valores indicam o ponto na foto. As duas últimas
// deslocam o botão quando encobriria um detalhe ou outro personagem.
const comuns = {
  R1: { personal:[.19,.39], bia:[.70,.40], recep:[.86,.32] },
  A1: { colega:[.23,.39], supino:[.515,.56,.54,.78], kaua:[.81,.42] },
  A3: { personal:[.38,.35,.30,.18], bia:[.53,.41,.56,.21], recep:[.78,.42,.89,.28] },
  E1: { lara:[.535,.54,.65,.64], turma:[.38,.45,.26,.32] },
  E2: { treino:[.48,.54,.38,.68], bia:[.546,.52,.66,.63],
        recep:[.51,.48,.59,.28], personal:[.461,.454,.395,.30] },
  V2: { joaquim:[.41,.47] }, F1: { homem:[.75,.48] },
  F2: { mae:[.74,.56,.77,.76], kaua:[.394,.46,.48,.33], lara:[.64,.54,.59,.68],
        turma:[.90,.555,.87,.32], treino:[.093,.50,.12,.71], colega:[.368,.47,.30,.33] }
};
const mezanino = {
  treino:[.18,.77,.29,.79], turma:[.88,.53,.86,.32], lara:[.79,.59,.69,.67],
  kaua:[.30,.40,.36,.24], joaquim:[.42,.41,.52,.32],
  colega:[.27,.40,.21,.23], supino:[.246,.435,.31,.56]
};
const especificos = {
  acad: { G1: mezanino },
  esc: {
    G1: { ...mezanino, turma:[.90,.54,.86,.32], lara:[.79,.60,.69,.67] },
    E1: { ...comuns.E1, joaquim:[.93,.46,.81,.28] }
  }
};
export const marcadores = (cenario, id) => especificos[cenario]?.[id] || comuns[id] || {};
let fotos;
export function fotosDaCena() { return fotos; }

// Decodificar antes de iniciar pilotos. Uma falha não pode produzir progresso fictício.
export async function carregarRegistros(cenario, ids, progresso, dados = CENAS_360) {
  const fonte = dados[cenario];
  const urls = new Map(), lote = {};
  let prontas = 0;
  try {
    for (const id of ids) {
      const conteudo = fonte.f[fonte.a[id] || id];
      if (!conteudo?.startsWith("data:image/webp;base64,")) throw new Error(id);
      const bytes = Uint8Array.from(atob(conteudo.split(",")[1]), c => c.charCodeAt(0));
      const url = URL.createObjectURL(new Blob([bytes], {type:"image/webp"}));
      urls.set(id, url);
      const imagem = new Image();
      imagem.src = url;
      try { await imagem.decode(); } catch { throw new Error(id); }
      if (!imagem.naturalWidth || imagem.naturalWidth*2 !== imagem.naturalHeight*3) throw new Error(id);
      const pontos = Object.fromEntries(Object.entries(marcadores(cenario, id)).map(([p,[x,y,bx,by]]) => [p,bx == null ? {x,y} : {x,y,bx,by}]));
      lote[id] = { url, pontos, imagem };
      progresso?.(++prontas, ids.length);
    }
  } catch (erro) {
    for (const url of urls.values()) URL.revokeObjectURL(url);
    throw erro;
  }
  if (fotos) for (const {url} of Object.values(fotos)) URL.revokeObjectURL(url);
  fotos = lote;
  return fotos;
}

// A primeira vista do confronto é uma reprodução inteira. Explorar é uma ação separada.
export function confronto(caixa, cenario, posto, aoMudar) {
  const painel = document.createElement("iframe");
  painel.title = "Registro original e exploração da cena";
  painel.className = "rever";
  painel.allowFullscreen = true;
  const url = new URL("../360/", import.meta.url);
  url.search = new URLSearchParams({ sala:"1", cenario, posto, v:"3" });
  painel.src = url.href;
  let atual = posto, pronto = false, encerrado = false;
  function enviar() {
    if (pronto) painel.contentWindow.postMessage({tipo:"angulos:posto", posto:atual}, location.origin);
  }
  function receber(evento) {
    if (evento.origin !== location.origin || evento.source !== painel.contentWindow || encerrado) return;
    const d = evento.data;
    if (d?.tipo === "angulos:pronto") {
      pronto = true; clearTimeout(tempo);
      if (atual !== posto) enviar();
    }
    if (d?.tipo === "angulos:foco" && (d.posto === "C" || Object.hasOwn(fotos,d.posto))) {
      atual = d.posto; aoMudar(atual);
    }
  }
  function fixa() {
    const id = fotos[atual] ? atual : "R1";
    const img = document.createElement("img");
    img.src = fotos[id].url; img.alt = "Registro "+id; img.className = "reserva";
    const nota = document.createElement("small");
    nota.textContent = "Giro indisponível · Foto " + id;
    nota.className = "aviso-foto";
    caixa.replaceChildren(img, nota);
  }
  const tempo = setTimeout(() => { if (!pronto && !encerrado) fixa(); }, 10000);
  window.addEventListener("message", receber);
  caixa.replaceChildren(painel);
  return {
    irPara(id, rever = false) {
      if (!painel.isConnected) { atual=id; fixa(); return; }
      if (rever || id !== atual) { atual = id; enviar(); }
    },
    destruir() {
      encerrado = true;
      clearTimeout(tempo);
      window.removeEventListener("message", receber);
      caixa.replaceChildren();
    }
  };
}
