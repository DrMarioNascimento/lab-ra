// As projeções são listas de campos permitidos, construídas antes de gravar no Firestore.
import { acertosPorPergunta, mediaDePontos, partidaDe, resumoDaPergunta } from './engine.js?v=4';
import { pontuar, VARIAVEIS } from '../jogo/prognostico.js';

export const FORMATO = 'alostase-2';
export const MIN_TELAO = 3;
export const JOGO = 'mosaico-alostase';
export const AVISO_VERSAO = 'Peça ao professor para retomar a sala atualizada. Depois recarregue esta página.';

// Eixo independente das respostas. Os extremos de um histograma adaptativo podem revelar palpites.
function distribuicao(q, valores) {
  const def = VARIAVEIS[q.variavel];
  const lo = Math.min(def.min, q.faixa[0]), hi = Math.max(def.max, q.faixa[1]);
  const cont = Array(12).fill(0), larg = (hi - lo) / cont.length;
  for (const v of valores) cont[Math.max(0, Math.min(cont.length - 1, Math.floor((v - lo) / larg)))]++;
  return { lo, hi, cont, max: Math.max(...cont) };
}

export function visaoPublica(st) {
  const { fase, rotinaId, n, semente, qi } = st;
  const sala = { formato: FORMATO, rodada: st.rodada ?? 1, fase, rotinaId, n, semente, qi, total: st.ordem.length };
  if (fase === 'pergunta') sala.recebidas = Object.keys(st.resp[qi] || {}).length;
  if (fase === 'revelacao') {
    const r = resumoDaPergunta(st);
    if (r.n >= 5) {
      sala.revelacao = { n: r.n, dentro: r.dentro, grafico: distribuicao(partidaDe(st).perguntas[qi], r.valores) };
    }
  }
  if (fase === 'fim' && sala.total >= MIN_TELAO) {
    const perguntas = acertosPorPergunta(st);
    // Evita que a diferença entre o total e as perguntas abertas revele uma resposta isolada.
    sala.linhas = perguntas.map((r) => r.n >= MIN_TELAO ? { n: r.n, dentro: r.dentro } : null);
    if (sala.linhas.length && sala.linhas.every(Boolean)) sala.media = Math.round(mediaDePontos(st));
  }
  return sala;
}

export function visaoIndividual(st, id) {
  if (!Object.hasOwn(st.alunos, id)) return null;
  const respostas = {};
  for (const [i, valores] of Object.entries(st.resp)) {
    if (Number.isFinite(valores[id])) respostas[i] = valores[id];
  }
  return { formato: FORMATO, rodada: st.rodada ?? 1, id, nome: st.alunos[id].nome, respostas };
}

// Só o aparelho vinculado recebe esta projeção. A pontuação é recalculada pela mesma função do professor.
// Não se grava de novo um documento por aluno a cada avanço ou a cada resposta de um colega.
export function juntarVisoes(sala, eu, id) {
  if (sala?.formato !== FORMATO || eu?.formato !== FORMATO || eu.id !== id || eu.rodada !== sala.rodada) return null;
  const resp = {}, ult = {}, pts = { [id]: 0 }, acertos = { [id]: 0 };
  const perguntas = partidaDe(sala).perguntas;
  for (const [k, v] of Object.entries(eu.respostas)) {
    const i = Number(k), q = perguntas[i];
    if (!q || i > sala.qi || sala.fase === 'entrada') continue;
    resp[i] = { [id]: v };
    if (i === sala.qi && sala.fase === 'pergunta') continue;
    const p = pontuar(v, q.faixa);
    if (i === sala.qi) ult[id] = p;
    pts[id] += p;
    if (v >= q.faixa[0] && v <= q.faixa[1]) acertos[id]++;
  }
  return { ...sala, alunos: { [id]: { nome: eu.nome } }, ordem: [id], resp, ult, pts, acertos };
}
