// Motor da sala da Ética: estado único + redutor puro (mesma casca da Viagem do O₂).
import { PAPEIS, FOTOS, ALTERNATIVAS, DIMENSOES, sortearPersonagens, CARTAS, PAPEL_NA_SITUACAO } from "./content/cena.js";
import { PARADAS } from "./content/roteiro.js";

export const FASES = [
  { id: "entrada", nome: "Entrada" },
  { id: "grupos", nome: "Grupos" },
  { id: "lider", nome: "Líder" },
  { id: "viagem", nome: "Viagem pelo roteiro" },
  { id: "cena", nome: "A cena" },
  { id: "posto", nome: "Posto" },
  { id: "canais", nome: "Canais" },
  { id: "laboratorio", nome: "Laboratório de decisões" },
  { id: "confronto", nome: "Confronto 360°" },
  { id: "linhas", nome: "Duas semanas depois" },
  { id: "integracao", nome: "Integração" },
];

export function estadoInicial() {
  return { v: 0, fase: "entrada", pers: null, alunos: {}, grupos: {}, ordem: [], resp: {}, spot: null, foco: null };
}

function rnd(seed) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

export function nGrupos(n) { return Math.max(1, Math.min(PAPEIS.length, Math.floor(n / 3))); }
export function papeisParaTurma(n) { return [...PAPEIS].sort((a, b) => a.prioridade - b.prioridade).slice(0, nGrupos(n)); }
export const papelById = (id) => PAPEIS.find((p) => p.id === id);
export const grupoDoPapel = (st, pid) => Object.values(st.grupos).find((g) => g.papel === pid);

// Os papéis formam um circuito. Em turmas pequenas, pule os papéis ausentes.
export function destinoRelato(st, g) {
  let atual = papelById(g.papel);
  for (let i = 0; i < PAPEIS.length; i++) {
    atual = papelById(atual.enviaPara);
    if (atual.id === g.papel) break;
    const destino = grupoDoPapel(st, atual.id);
    if (destino) return destino.id;
  }
  return null;
}

export function relatosPara(st, g) {
  return Object.values(st.grupos).filter((x) => x.relato && destinoRelato(st, x) === g.id);
}

// Uma vez sorteada, a ordem permanece durante a rodada. As chaves de correção
// são as originais, inclusive nos relatos e na comparação entre colegas.
export function embaralhar(lista, seed, chave) {
  let n = seed >>> 0;
  for (const c of chave) n = Math.imul(n ^ c.charCodeAt(0), 16777619);
  const rand = rnd(n);
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

export function opcoesDaParada(st, id, pa) {
  // Com sete questões e três opções, cada posição é correta duas ou três vezes.
  const ordem = embaralhar(PARADAS, st.seed, id + ":paradas");
  const posicoes = embaralhar(pa.pergunta.op.map((_, i) => i), st.seed, id + ":posicoes");
  const lugar = posicoes[ordem.findIndex((p) => p.id === pa.id) % posicoes.length];
  const outras = pa.pergunta.op.map((_, i) => i).filter((i) => i !== pa.pergunta.certa);
  const indices = embaralhar(outras, st.seed, id + ":" + pa.id);
  indices.splice(lugar, 0, pa.pergunta.certa);
  return indices;
}

export function frasesDaFoto(st, id, fid) {
  const frases = FOTOS[fid].frases.map((fr, i) => ({ k: fid + ":" + i, fr }));
  return embaralhar(frases, st.seed, id + ":" + fid);
}

export function podeReunir(st, g) {
  return g.membros.every((id) => st.resp[id].posto || g.dispensados?.includes(id));
}

// Aproveitar somente unanimidades. Uma divergência fica aberta para deliberação.
export function consensos(st, g) {
  const votos = {};
  for (const id of g.membros) {
    for (const [k, tag] of Object.entries(st.resp[id].posto?.classif || {})) {
      (votos[k] ??= []).push(tag);
    }
  }
  return Object.fromEntries(Object.entries(votos).filter(([, tags]) => tags.length > 1 && new Set(tags).size === 1).map(([k, tags]) => [k, tags[0]]));
}

export function acoesCompativeis(papel, ids) {
  if (!Array.isArray(ids) || ids.length < 1 || ids.length > 2 || new Set(ids).size !== ids.length) return false;
  if (!ids.every((id) => ALTERNATIVAS[papel].some((a) => a.id === id))) return false;
  if (ids.length === 1) return true;
  if (ids.some((id) => id.endsWith("_nada") || id === "g_abafar")) return false;
  return ![["g_apurar", "g_demitir"], ["v_apurar", "v_denunciar"]]
    .some((par) => par.every((id) => ids.includes(id)));
}

export function revisao(g, ids) {
  if (!g.h1?.acao) return "nova";
  if (!ids.includes(g.h1.acao)) return "abandona";
  return ids.length === 1 ? "mantem" : "ajusta";
}

export const LIMITE_SAIDA = 280;

export function textoValido(s) {
  return typeof s === "string" && /\p{L}/u.test(s) && (s.normalize("NFC").match(/[\p{L}\p{N}]/gu) || []).length >= 4;
}

export function observacaoValida(s) {
  if (typeof s !== "string" || s.length > 240) return false;
  const palavras = s.normalize("NFC").match(/\p{L}+/gu) || [];
  return palavras.length >= 3 && palavras.join("").length >= 6;
}

export function respostaCompleta(d, fids, minCartas, cartas) {
  if (!d || !fids.length || !textoValido(d.porque) || !PAPEL_NA_SITUACAO[d.papel]) return false;
  const papel = PAPEIS.find((p) => p.fotos.includes(fids[0]));
  if (!papel || !acoesCompativeis(papel.id, [d.acao])) return false;
  if (!["kaua", "bia", "lara"].every((k) => ["piora", "igual", "melhora", "incerto"].includes(d.prev?.[k]))) return false;
  if (!Array.isArray(d.cartas) || new Set(d.cartas).size < minCartas || !d.cartas.every((k) => cartas.includes(k))) return false;
  const chaves = fids.flatMap((fid) => FOTOS[fid].frases.map((_, i) => fid + ":" + i));
  return Object.keys(d.classif || {}).length === chaves.length && chaves.every((k) => ["fato", "interp", "incerto"].includes(d.classif[k]));
}

// Só o envio de h1 publica um relato. Um envio tardio muda as referências
// da equipe de origem e da destinatária, não as das outras equipes.
function reabrirDecisao(g) {
  if (!g.h2) return;
  g.h2Anterior = g.h2;
  g.h2 = null;
}

export function estadoCanal(st, g) {
  if (g.ciente) return g.lacuna ? "Pergunta registrada" : "Leitura confirmada";
  if (g.releitura) return "Nova leitura pendente";
  return relatosPara(st, g).length ? "Aguardando leitura" : "Aguardando pergunta";
}

function sortearLider(g, rand) {
  if (g.metodo === "votar") {
    const cont = {};
    for (const alvo of Object.values(g.votos)) cont[alvo] = (cont[alvo] || 0) + 1;
    const max = Math.max(0, ...Object.values(cont));
    const top = g.membros.filter((id) => (cont[id] || 0) === max);
    return top[Math.floor(rand() * top.length)];
  }
  return g.membros[Math.floor(rand() * g.membros.length)];
}

export function reduzir(st, a) {
  const s = structuredClone(st);
  s.v += 1;
  const r = rnd((s.seed || 0) + s.v * 7919 + 101);
  const aluno = a.id ? s.alunos[a.id] : null;
  const g = aluno?.grupo ? s.grupos[aluno.grupo] : null;
  const lider = g && g.lider === a.id;
  switch (a.t) {
    case "entrar":
      if (s.fase !== "entrada" || s.alunos[a.id]) break;
      s.alunos[a.id] = { id: a.id, nome: a.nome.trim().slice(0, 24), grupo: null };
      s.ordem.push(a.id);
      s.resp[a.id] = { viagem: { r: {}, mochila: [], concluida: false }, posto: null, saida: "" };
      break;
    case "sortear": {
      if (s.fase !== "entrada" || !s.ordem.length) break;
      s.seed = (a.seed ?? Date.now()) >>> 0;
      s.pers = sortearPersonagens(rnd(s.seed));
      const ids = embaralhar(s.ordem, s.seed, "grupos");
      const papeis = papeisParaTurma(ids.length);
      s.grupos = {};
      papeis.forEach((p, i) => { s.grupos[`g${i}`] = { id: `g${i}`, i, papel: p.id, membros: [], achou: {}, metodoVotos: {}, metodo: null, votos: {}, lider: null, fotoDe: {}, h1: null, relato: null, h2: null, ciente: false }; });
      const postos = papeis.map((p) => embaralhar(p.fotos, s.seed, "postos:" + p.id));
      ids.forEach((id, k) => {
        const gg = s.grupos[`g${k % papeis.length}`];
        const fotos = postos[gg.i];
        gg.fotoDe[id] = fotos[gg.membros.length % fotos.length];
        gg.membros.push(id); s.alunos[id].grupo = gg.id;
      });
      s.fase = "grupos";
      break;
    }
    case "achei": if (g && s.fase === "grupos") g.achou[a.id] = true; break;
    case "metodo":
      if (!g || s.fase !== "lider" || g.lider || g.metodo) break;
      g.metodoVotos[a.id] = a.m;
      if (g.membros.every((m) => g.metodoVotos[m])) {
        const v = Object.values(g.metodoVotos).filter((x) => x === "votar").length;
        g.metodo = v * 2 > g.membros.length ? "votar" : "sorteio";
        if (g.metodo === "sorteio" || g.membros.length === 1) g.lider = sortearLider(g, r);
      }
      break;
    case "votoLider":
      if (!g || s.fase !== "lider" || g.metodo !== "votar" || g.lider || a.alvo === a.id || !g.membros.includes(a.alvo)) break;
      g.votos[a.id] = a.alvo;
      if (g.membros.every((m) => g.votos[m])) g.lider = sortearLider(g, r);
      break;
    case "viagemResp": {
      const pa = PARADAS.find((p) => p.id === a.parada);
      const respostas = s.resp[a.id]?.viagem.r;
      if (s.fase === "viagem" && respostas && pa && respostas[a.parada] == null && Number.isInteger(a.op) && pa.pergunta.op[a.op]) respostas[a.parada] = a.op;
      break;
    }
    case "concluirViagem": {
      const v = s.resp[a.id]?.viagem;
      if (s.fase === "viagem" && v && PARADAS.every((p) => v.r[p.id] != null) && v.mochila.length >= 2) v.concluida = true;
      break;
    }
    case "mochila": {
      if (s.fase !== "viagem" || !aluno || !Object.hasOwn(CARTAS, a.carta)) break;
      const m = s.resp[a.id].viagem.mochila;
      const k = m.indexOf(a.carta);
      if (k >= 0) m.splice(k, 1); else if (m.length < 3) m.push(a.carta);
      if (m.length < 2) s.resp[a.id].viagem.concluida = false;
      break;
    }
    case "postoInd": {
      if (s.fase !== "posto" || !g || g.h1 || g.dispensados?.includes(a.id)) break;
      const resposta = s.resp[a.id];
      if (!resposta.posto && observacaoValida(a.dados?.observacao) &&
          respostaCompleta(a.dados, [g.fotoDe[a.id]], 0, resposta.viagem.mochila)) resposta.posto = structuredClone(a.dados);
      break;
    }
    case "liberarGrupo": {
      const grupo = s.grupos[a.g];
      if (s.fase !== "posto" || !grupo || grupo.h1 || !grupo.membros.some((id) => s.resp[id].posto)) break;
      grupo.dispensados = grupo.membros.filter((id) => !s.resp[id].posto);
      if (!s.resp[grupo.lider]?.posto) grupo.lider = grupo.membros.find((id) => s.resp[id].posto);
      break;
    }
    case "h1": {
      if (!lider || s.fase !== "posto" || g.h1 || !podeReunir(s, g)) break;
      const cartas = g.membros.flatMap((id) => s.resp[id].viagem.mochila);
      const itens = a.relato?.vimos;
      if (!respostaCompleta(a.dados, fotosDoGrupo(g), 2, cartas) || !Array.isArray(itens) ||
          !itens.length || itens.length > 3 || new Set(itens).size !== itens.length ||
          !itens.every((k) => Object.hasOwn(a.dados.classif, k)) || !textoValido(a.relato.naoSabemos)) break;
      g.h1 = structuredClone(a.dados);
      g.relato = structuredClone(a.relato);
      reabrirDecisao(g);
      const destino = s.grupos[destinoRelato(s, g)];
      if (destino && (destino.ciente || destino.h2)) {
        if (destino.lacuna) destino.perguntaAnterior = destino.lacuna;
        delete destino.lacuna;
        destino.ciente = false;
        destino.releitura = true;
        reabrirDecisao(destino);
      }
      break;
    }
    case "ciente":
      if (!lider || s.fase !== "canais" || g.ciente) break;
      if (relatosPara(s, g).length) {
        g.ciente = true;
        g.releitura = false;
      } else if (textoValido(a.lacuna) && a.lacuna.length <= 180) {
        g.lacuna = a.lacuna.trim();
        g.ciente = true;
      }
      break;
    case "h2": {
      if (!lider || s.fase !== "laboratorio" || !g.ciente || g.h2 || !acoesCompativeis(g.papel, a.dados?.acoes)) break;
      const cartas = g.membros.flatMap((id) => s.resp[id].viagem.mochila);
      if (!Array.isArray(a.dados.cartas) || new Set(a.dados.cartas).size < 2 ||
          !a.dados.cartas.every((k) => cartas.includes(k)) || !textoValido(a.dados.porque)) break;
      g.h2 = { ...structuredClone(a.dados), decisao: revisao(g, a.dados.acoes) };
      break;
    }
    case "saida":
      if (s.fase === "integracao" && aluno && !s.resp[a.id].saida &&
          textoValido(a.texto) && a.texto.length <= LIMITE_SAIDA) {
        s.resp[a.id].saida = a.texto;
      }
      break;
    case "fase": {
      const k = FASES.findIndex((f) => f.id === s.fase);
      const alvo = FASES[k + a.dir];
      if (!alvo || alvo.id === "entrada" || (s.fase === "entrada" && a.dir === 1)) break;
      if (s.fase === "lider" && a.dir === 1) for (const gg of Object.values(s.grupos)) if (!gg.lider) { gg.metodo = gg.metodo || "sorteio"; gg.lider = sortearLider(gg, r); }
      s.fase = alvo.id;
      if (s.fase === "linhas") s.spot = Object.keys(s.grupos)[0] || null;
      if (s.fase === "confronto") s.foco = grupoDoPapel(s, "alunos") ? "A3" : "R1";
      break;
    }
    case "spot": s.spot = a.g; break;
    case "foco": s.foco = a.foto; break;
    default: break;
  }
  return s;
}

// ---------- Seletores ----------

export function fotosDoGrupo(g) { return papelById(g.papel).fotos; }

// Acerto na separação fato / interpretação / incerteza.
export function placarClassificacao(classif) {
  let ok = 0, tot = 0, interpComoFato = 0, incertoComoFato = 0;
  for (const [chave, valor] of Object.entries(classif || {})) {
    const [fid, idx] = chave.split(":");
    const fr = FOTOS[fid]?.frases[+idx];
    if (!fr) continue;
    tot++;
    if (fr.tag === valor) ok++;
    if (valor === "fato" && fr.tag === "interp") interpComoFato++;
    if (valor === "fato" && fr.tag === "incerto") incertoComoFato++;
  }
  return { ok, tot, interpComoFato, incertoComoFato };
}

// Frases do relato que eram interpretação/incerteza enviadas como "o que vimos".
export function contaminacao(st, g) {
  const rel = g.relato;
  if (!rel) return [];
  return (rel.vimos || []).map((k) => { const [fid, idx] = k.split(":"); return { k, fr: FOTOS[fid].frases[+idx] }; }).filter((x) => x.fr.tag !== "fato");
}

// Corrente: relato contaminado → decisão do grupo que recebeu atingindo a mesma pessoa.
export function corrente(st) {
  const elos = [];
  for (const g of Object.values(st.grupos)) {
    const para = destinoRelato(st, g);
    if (!para || !g.relato) continue;
    const dest = st.grupos[para];
    const contam = contaminacao(st, g);
    const acoes = (dest.h2?.acoes || []).map((id) => ALTERNATIVAS[dest.papel].find((x) => x.id === id)).filter(Boolean);
    for (const c of contam) {
      const atingida = acoes.find((ac) => ac.alvo && (c.fr.sobre || []).includes(ac.alvo));
      elos.push({ de: g.id, para, frase: c.fr, acao: atingida || null });
    }
  }
  return elos;
}

// "Duas semanas depois": soma os efeitos das ações finais de todos os papéis.
export function desfecho(st, soGrupo = null) {
  const val = {};
  for (const [k, d] of Object.entries(DIMENSOES)) val[k] = d.inicio;
  const eventos = new Set();
  const gs = soGrupo ? [soGrupo] : Object.values(st.grupos);
  for (const g of gs) {
    // Uma proposta do Posto não equivale à confirmação do Laboratório.
    const ids = g.h2?.acoes || [];
    for (const id of ids) {
      const alt = ALTERNATIVAS[g.papel].find((x) => x.id === id);
      if (!alt || eventos.has(id)) continue;
      eventos.add(id);
      for (const [k, v] of Object.entries(alt.ef)) val[k] += v;
    }
  }
  const res = {};
  for (const [k, d] of Object.entries(DIMENSOES)) {
    const v = val[k];
    let estado;
    if (k === "processo") estado = v >= 1 ? "bem" : v === 0 ? "neutro" : "mal";
    else estado = v <= d.limite ? "bem" : "mal";
    res[k] = { v, estado };
  }
  // A pontuação mede o risco. Só ações escolhidas podem aparecer como fatos.
  const houve = (...ids) => ids.some((id) => eventos.has(id));
  const apuracao = houve("g_apurar", "v_apurar");
  const demissao = houve("g_demitir");
  const exposicao = houve("t_publico", "a_grupo", "f_expor");
  const denuncia = houve("v_denunciar");
  if (!apuracao && res.venda.estado === "bem") res.venda.estado = "neutro";
  if (demissao || exposicao || denuncia || houve("g_abafar")) res.processo.estado = "mal";
  else if (!apuracao && res.processo.estado === "bem") res.processo.estado = "neutro";
  if (!houve("g_parceria")) res.conflito.estado = "mal";
  if (!houve("g_supervisao", "v_assumir") && res.lara.estado === "bem") res.lara.estado = "neutro";

  for (const [k, d] of Object.entries(DIMENSOES)) res[k].texto = d[res[k].estado];
  if (apuracao && res.processo.estado === "neutro") {
    res.processo.texto = "A apuração prevê escuta, mas outra medida pode pressionar uma das partes.";
  }
  if (demissao) {
    res.venda.texto = apuracao
      ? "A gestão afastou o profissional. Outra equipe pediu apuração. A venda ainda é uma hipótese."
      : "O afastamento limita o contato. Sem apuração, a suspeita permanece em aberto.";
    res.processo.texto = "A gestão decidiu pelo desligamento sem ouvir o profissional. Como rever essa decisão?";
  } else if (exposicao) {
    res.processo.texto = "A exposição a terceiros põe em risco a privacidade das pessoas envolvidas.";
  } else if (denuncia) {
    res.processo.texto = "Uma equipe denunciou antes de apurar. Como distinguir a denúncia de uma conclusão?";
  } else if (houve("g_abafar")) {
    res.processo.texto = "A gestão tentou encerrar o caso em silêncio. Que informação ainda precisa circular?";
  }
  if (houve("e_super", "e_adaptar") && !houve("v_assumir", "g_supervisao")) {
    res.lara.texto = "Há medidas de cuidado com a turma. Ainda falta garantir a presença de quem supervisiona.";
  }
  if (houve("v_sigilo", "t_guardar") && houve("a_grupo")) {
    if (houve("v_sigilo")) res.joaquim.texto = "Uma equipe optou pelo sigilo, mas a conversa no grupo ainda pode expor quem descartou a embalagem.";
    if (houve("t_guardar")) res.bia.texto = "O documento foi guardado. O comentário no grupo ainda pode expor {bia}.";
  }
  return res;
}

export function acertoViagem(resp) {
  const r = resp?.viagem?.r || {};
  let ok = 0, tot = 0;
  for (const p of PARADAS) if (r[p.id] != null) { tot++; if (r[p.id] === p.pergunta.certa) ok++; }
  return { ok, tot };
}

export function progresso(st) {
  const ids = st.ordem, gs = Object.values(st.grupos);
  switch (st.fase) {
    case "entrada": return { feito: ids.length, total: ids.length, rot: "entraram" };
    case "grupos": return { feito: gs.reduce((n, g) => n + Object.keys(g.achou).length, 0), total: ids.length, rot: "acharam o grupo" };
    case "lider": return { feito: gs.filter((g) => g.lider).length, total: gs.length, rot: "grupos com líder" };
    case "viagem": return { feito: ids.filter((id) => st.resp[id].viagem.concluida).length, total: ids.length, rot: "terminaram a viagem" };
    case "posto": return { feito: gs.filter((g) => g.h1).length, total: gs.length, rot: "papéis enviaram", ind: ids.filter((id) => st.resp[id].posto).length, indTot: ids.length };
    case "canais": return { feito: gs.filter((g) => g.ciente).length, total: gs.length, rot: "concluíram os canais" };
    case "laboratorio": return { feito: gs.filter((g) => g.h2).length, total: gs.length, rot: "papéis decidiram" };
    case "integracao": {
      // A dispensa do Posto não é automaticamente uma dispensa do bilhete.
      const dispensados = gs.flatMap((g) => g.dispensados || []);
      const faltam = ids.filter((id) => !st.resp[id].saida);
      return {
        feito: ids.length - faltam.length, total: ids.length, rot: "bilhetes de saída",
        dispensados, semBilhete: faltam.filter((id) => !dispensados.includes(id)),
        semBilheteDispensados: faltam.filter((id) => dispensados.includes(id)),
      };
    }
    default: return null;
  }
}
