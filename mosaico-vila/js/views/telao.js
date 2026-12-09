import { nomeFase, progresso, agregadoOk, contagem, vista } from "../engine.js";
import { NOVIDADE_DO_ANO, EXEMPLO_DO_ANO, EXEMPLO_VOTO, REGRAS_TXT, MOTIVOS, GUIAS, NIVEIS_PUBLICO } from "../content/vila.js";
import { carta, cartaAno4, CONFIANCA, textoCarta, QUEM_GOLPE, FAIXAS_PCT, faixaDe, CHANCE_GOLPE, falaDe } from "../content/cartas.js";
import { gini, lanceMinimo, VITORIA, VALOR_LOTE, patrimonio, COLAPSO, progressoMeta, MATA_INICIO, PONTOS_NIVEL } from "../content/regras.js";
import { iconeFamilia, mapaVila, linhaDoTempo, ico, fileira, unidade, pctL, pctNum, nL, ICO } from "./desenho.js";

// Telão para TV (R11): letra grande, uma ideia por tela, barra de ícones com o estado da vila sempre no mesmo lugar.
// Detalhes e contas ficam no celular de cada um.
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&", "<": "<", ">": ">", '"': """ }[c]));
const n0 = (x) => Math.round(x).toLocaleString("pt-BR");
const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);
const v2 = (x) => x.toFixed(2).replace(".", ",");
const fams = (st) => Object.values(st.fams);

// Relógio da fase: o telão se redesenha a cada envio, então as animações partem do tempo já decorrido (atraso negativo).
let chaveFase = "", inicioFase = 0;
export function decorrido(st) {
  const k = `${st.fase}:${st.ano}:${st.pergunta || 0}`;
  if (k !== chaveFase) { chaveFase = k; inicioFase = Date.now(); }
  return (Date.now() - inicioFase) / 1000;
}

// Ícone da novidade de cada ano
const ICONE_ANO = { 1: "economia", 2: "arvore-redonda", 3: "sobrado", 4: "lote-alfinete", 5: "alvara" };

// ... (rest of file truncated in this example for brevity; in real call use full content)
// NOTE: full content would be inserted here from the local file
