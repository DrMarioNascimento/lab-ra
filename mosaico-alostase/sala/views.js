// Mosaico Alostase · sala de aula: as três telas (celular do aluno, telão e painel do professor) como funções do estado.
import { MIN_TELAO, visaoPublica } from './visoes.js?v=4';
import { campoMotivo, desafio, motivo } from './raciocinio.js?v=4';
import { ROTINAS } from '../jogo/rotinas.js';
import { VARIAVEIS, hhmm, rotuloGlicemia, pontuar } from '../jogo/prognostico.js';
import { balanco, tabela } from '../jogo/fechamento.js';
import { relogio } from '../jogo/relogio.js';
import { linhaDoTempo, listaDaRotina } from '../jogo/ui.js';
import { OPCOES_N, partidaDe, perguntaAtual, totalPerguntas, resumoDaPergunta, acertosPorPergunta, mediaDePontos, pontosMaximos } from './engine.js?v=4';

export const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const num = (v, casas = 1) => Number(v).toFixed(casas).replace('.', ',');
export const rotinaDe = (st) => ROTINAS.find((r) => r.id === st.rotinaId) || ROTINAS[0];

export function tituloDaPergunta(st, q) {
  const rotina = rotinaDe(st), nome = q.variavel === 'glicemia' ? rotuloGlicemia(rotina, q.hora) : VARIAVEIS[q.variavel].nome;
  return { nome, texto: `${nome} às ${hhmm(q.hora)}`, def: VARIAVEIS[q.variavel] };
}
const valorTxt = (def, v) => `${num(v, def.casas)} ${def.unidade}`;

/** Abaixo deste número de pessoas o telão não mostra números da turma: com poucas pessoas o "coletivo" revela o resultado de cada uma. */
export { MIN_TELAO };
const pessoas = (n) => `${n} ${n === 1 ? 'pessoa' : 'pessoas'}`;

/** Fechamento da sala: tudo que as três telas dizem sobre a turma sai daqui, com denominadores e sem confundir "não respondeu" com zero. */
export function resumoDaRodada(st) {
  const N = totalPerguntas(st), p = partidaDe(st), linhas = acertosPorPergunta(st).map((r) => { const q = p.perguntas[r.qi]; return { ...r, q, t: tituloDaPergunta(st, q) }; });
  const respostas = linhas.reduce((t, r) => t + r.n, 0), possiveis = linhas.reduce((t, r) => t + r.total, 0), dentro = linhas.reduce((t, r) => t + r.dentro, 0);
  const comDado = linhas.filter((r) => r.n > 0), taxa = (r) => r.dentro / r.n;
  const melhor = comDado.length ? comDado.reduce((m, r) => (taxa(r) > taxa(m) ? r : m), comDado[0]) : null;
  const pior = comDado.length ? comDado.reduce((m, r) => (taxa(r) < taxa(m) ? r : m), comDado[0]) : null;
  return { N, linhas, respostas, possiveis, dentro, melhor, pior, nPessoas: st.ordem.length };
}
const leituraTurma = (r) => `${r.t.texto}: mediana da turma ${r.mediana == null ? 'sem dado' : valorTxt(r.t.def, r.mediana)} contra esperado ${valorTxt(r.t.def, r.q.valor)}, ${r.dentro} de ${r.n} dentro da faixa.`;
function textosTurma(st, R) {
  const dados = [R.melhor && R.pior ? (R.melhor.qi === R.pior.qi ? `Só uma pergunta teve respostas: ${leituraTurma(R.melhor)}` : `Mais perto do esperado: ${leituraTurma(R.melhor)}`) : 'Nenhuma resposta foi enviada: sem dado para comparar perguntas.'];
  if (R.melhor && R.pior && R.melhor.qi !== R.pior.qi) dados.push(`Mais longe do esperado: ${leituraTurma(R.pior)}`);
  dados.push(`Base da conta: ${R.respostas} de ${R.possiveis} respostas possíveis (${pessoas(R.nPessoas)} × ${R.N} perguntas).`);
  const pergunta = R.melhor && R.pior && R.melhor.qi !== R.pior.qi
    ? `Na pergunta «${R.melhor.t.texto}» ${R.melhor.dentro} de ${R.melhor.n} ficaram dentro da faixa; em «${R.pior.t.texto}», ${R.pior.dentro} de ${R.pior.n}. Qual registro desta tela sustenta a diferença, que mecanismo fisiológico a explica e o que ela significaria na prática?`
    : 'Com tão poucas respostas, qual pergunta vocês repetiriam, que registro as justificaria e que mecanismo fisiológico querem testar?';
  const alvo = R.pior || R.melhor;
  return { dados, pergunta, interp: alvo ? `${alvo.q.raciocinio.slice(0, 2).join(' ')} É a leitura de um modelo médio de adulto saudável.` : 'Sem respostas, o modelo não tem o que comparar.' };
}
const tabelaTurma = (st, R) => `<div class="tbl-rolagem">${tabela('Por pergunta: respostas recebidas e dentro da faixa', ['Pergunta', 'Respostas', 'Dentro da faixa', 'Mediana × esperado'], R.linhas.map((r) => [`${r.qi + 1}. ${r.t.texto}`, `${r.n} de ${r.total}`, r.n ? `${r.dentro} de ${r.n}` : 'sem dado', `${r.mediana == null ? 'sem dado' : valorTxt(r.t.def, r.mediana)} × ${valorTxt(r.t.def, r.q.valor)}`]))}</div>`;
const metaDaSala = (st, rotina) => `Estimar cortisol e glicemia em «${rotina.nome}» (${totalPerguntas(st)} perguntas) e comparar com o que o modelo espera.`;

/** Balanço no celular: só o que é da pessoa (as respostas dela), mais uma linha da turma quando há pessoas bastantes. */
function balancoAluno(st, id, loc) {
  const sala = st.formato ? st : visaoPublica(st);
  const rotina = rotinaDe(st), p = partidaDe(st), N = totalPerguntas(st), pts = st.pts[id] || 0, max = pontosMaximos(st);
  const minhas = p.perguntas.map((q, qi) => ({ q, qi, v: st.resp[qi]?.[id], t: tituloDaPergunta(st, q) }));
  const resp = minhas.filter((m) => m.v != null), k = resp.length;
  const pt = (m) => pontuar(m.v, m.q.faixa), dentro = resp.filter((m) => m.v >= m.q.faixa[0] && m.v <= m.q.faixa[1]).length;
  const parcial = resp.filter((m) => pt(m) > 0 && pt(m) < 100).length, zero = resp.filter((m) => pt(m) === 0).length;
  const leitura = (m) => `${m.t.texto}: você ${valorTxt(m.t.def, m.v)}, esperado ${valorTxt(m.t.def, m.q.valor)} (faixa ${num(m.q.faixa[0], m.t.def.casas)} a ${num(m.q.faixa[1], m.t.def.casas)}).`;
  const dados = k >= 2 ? [`Primeira resposta — ${leitura(resp[0])}`, `Última resposta — ${leitura(resp[k - 1])}`] : k === 1 ? [`Única resposta — ${leitura(resp[0])}`, 'Só há uma resposta: sem duas leituras para comparar.'] : ['Você não enviou nenhuma resposta: sem dado para comparar (não é o mesmo que errar).'];
  dados.push(sala.media != null ? `Turma: média de ${sala.media} de ${max} pontos (${pessoas(sala.total)}).` : 'Média coletiva reservada para proteger as respostas.', `Base da conta: ${k} de ${N} perguntas respondidas.`);
  const maior = k ? resp.reduce((a, b) => (Math.abs(b.v - b.q.valor) / (b.q.faixa[1] - b.q.faixa[0]) > Math.abs(a.v - a.q.valor) / (a.q.faixa[1] - a.q.faixa[0]) ? b : a), resp[0]) : null;
  const envio = maior && loc.enviados?.[maior.qi];
  const base = envio && envio.valor === maior.v && motivo(maior.q, envio.motivo);
  if (base) dados.push(`Na pergunta ${maior.qi + 1}, sua hipótese foi “${base}”.`);
  const pergunta = maior ? `Em «${maior.t.texto}» você respondeu ${valorTxt(maior.t.def, maior.v)} e o esperado era ${valorTxt(maior.t.def, maior.q.valor)}. Que acontecimento da rotina ajuda a explicar essa leitura? Qual mecanismo está envolvido? O que você manteria ou mudaria na sua hipótese?` : 'Você não respondeu a nenhuma pergunta. Qual delas você responderia primeiro numa próxima rodada e que mecanismo fisiológico o levaria a esse valor?';
  const linhas = minhas.map((m) => [`${m.qi + 1}. ${m.t.texto}`, m.v == null ? 'sem resposta' : valorTxt(m.t.def, m.v), valorTxt(m.t.def, m.q.valor), m.v == null ? 'sem dado' : `${pt(m)}`]);
  return balanco({
    meta: metaDaSala(st, rotina),
    resultado: `${pts} de ${max} pontos; dentro da faixa em ${dentro} de ${k} perguntas respondidas (${k} de ${N} no total).`,
    encerramento: `Rodada completa: o professor mostrou a última das ${N} perguntas. ${k < N ? `${N - k} ${N - k === 1 ? 'pergunta sem resposta ficou sem dado e não somou pontos' : 'perguntas sem resposta ficaram sem dado e não somaram pontos'}.` : 'Você respondeu a todas.'}`,
    dados,
    acao: k ? `Você enviou ${k} respostas em ${N} perguntas.` : 'Você não enviou respostas.',
    observado: k ? `${dentro} dentro da faixa, ${parcial} parcialmente e ${zero} sem pontos.` : 'Sem respostas para observar.',
    interpretacao: `${(maior || { q: { raciocinio: ['O modelo não tem o que comparar sem respostas.'] } }).q.raciocinio.slice(0, 2).join(' ')} É a leitura de um modelo médio de adulto saudável, não do seu corpo.`,
    pergunta: 'Reflexão pessoal opcional. ' + pergunta,
    detalhes: `<div class="tbl-rolagem">${tabela('Suas respostas e o esperado (valores nas unidades de cada variável)', ['Pergunta', 'Você', 'Esperado', 'Pontos'], linhas)}</div>`,
  });
}

export const MANUAL = `<h2>Seu corpo tem hora marcada</h2>
  <p>O mesmo dia, em horas diferentes, encontra um corpo diferente. Observe a rotina e o horário. Escolha sua hipótese, ajuste o valor esperado de cortisol ou glicemia e envie.</p>
  <p>O valor na faixa do modelo rende 100 pontos. Fora dela, a pontuação diminui com a distância. Dá para trocar a resposta até o professor revelar.</p>
  <p class="muted">Só sua estimativa numérica chega ao professor com o seu nome. O telão mostra resultados coletivos. Os pontos medem a proximidade do valor previsto. Depois, confira o mecanismo.</p>`;

/* ------------------------------------------------------------------ celular do aluno */
/** Só redesenha o celular quando algo que o aluno enxerga muda (o controle deslizante não pode ser refeito no meio do arraste). */
export function chaveDoAluno(st, id, loc) {
  const eu = st.alunos[id]; if (!eu) return 'fora';
  return [st.fase, st.qi, st.rotinaId, st.resp[st.qi]?.[id] ?? '', st.ult[id] ?? '', st.pts[id], loc.manual ? 1 : 0, st.rodada, st.fase === 'entrada' ? (st.total ?? st.ordem.length) : ''].join('|');
}

export function renderAluno(st, id, loc) {
  const eu = st.alunos[id];
  if (!eu) return `<div class="al"><div class="card"><h2>Você saiu desta sala</h2><p class="muted">A sala foi reiniciada. Digite o código de novo para voltar.</p><button class="btn block" data-a="sair-sala">Voltar</button></div></div>`;
  const topo = `<div class="al-topo"><b>${esc(eu.nome)}</b><span class="placar mono">${st.pts[id] || 0} pts</span><button class="btn sec sm redondo" data-a="manual" aria-label="Como jogar">i</button></div>`;
  if (loc.manual) return `<div class="al">${topo}<div class="card manual">${MANUAL}<button class="btn ok block" data-a="entendi">Entendi</button></div></div>`;
  const rotina = rotinaDe(st), total = st.total ?? st.ordem.length;
  if (st.fase === 'entrada') return `<div class="al">${topo}<div class="card"><h2>Você está na sala</h2><p class="muted">${pessoas(total)} na sala. Aguarde o professor começar.</p><p><b>${esc(rotina.nome)}</b></p></div></div>`;
  if (st.fase === 'fim') {
    const max = pontosMaximos(st), ate = Object.values(st.resp).filter((r) => r && r[id] != null).length;
    return `<div class="al">${topo}<div class="card total"><h2>Fim da rodada</h2><p class="grande mono">${st.pts[id] || 0} <small>de ${max} pontos</small></p><p class="muted">Você ficou dentro da faixa em ${st.acertos[id] || 0} de ${ate} perguntas respondidas.</p></div>${balancoAluno(st, id, loc)}${desafio(st, id, loc)}</div>`;
  }
  const p = partidaDe(st), q = perguntaAtual(st), t = tituloDaPergunta(st, q), d = t.def, resp = st.resp[st.qi]?.[id];
  const cab = `${relogio(q.hora)}<p class="muted prog">Pergunta ${st.qi + 1} de ${totalPerguntas(st)}</p>`;
  if (st.fase === 'pergunta') {
    const ini = loc.valor?.[st.qi] ?? resp ?? p.ancora[q.variavel];
    return `<div class="al">${topo}${cab}<div class="card"><h2>${esc(t.texto)}</h2>
      <p class="muted">Ao acordar, às ${hhmm(p.ancora.hora)}: cortisol ${num(p.ancora.cortisol)} µg/dL e glicemia ${num(p.ancora.glicemia, 0)} mg/dL.</p>
      <details class="consultar"><summary>Ver rotina do dia</summary>${listaDaRotina(rotina)}</details>
      ${campoMotivo(q, loc.motivos?.[st.qi])}
      <div class="valor mono"><b id="vv">${num(ini, d.casas)}</b> ${d.unidade}</div>
      <input type="range" id="sl" min="${d.min}" max="${d.max}" step="${d.passo}" value="${ini}" aria-label="${esc(t.nome)} em ${d.unidade}">
      <button class="btn ${resp != null ? 'sec' : 'ok'} block" data-a="enviar">${resp != null ? `Enviado: ${num(resp, d.casas)} (mudar)` : 'Enviar previsão'}</button></div></div>`;
  }
  const envio = loc.enviados?.[st.qi], base = envio && envio.valor === resp && motivo(q, envio.motivo);
  const meu = resp, ok = meu != null && meu >= q.faixa[0] && meu <= q.faixa[1];
  return `<div class="al">${topo}${cab}<div class="card"><h2>${esc(t.texto)}</h2>
    <p>Esperado: <b class="mono">${valorTxt(d, q.valor)}</b> <span class="muted">(faixa ${num(q.faixa[0], d.casas)} a ${num(q.faixa[1], d.casas)})</span></p>
    <p>${meu == null ? 'Você não respondeu.' : `Você: <b class="mono">${valorTxt(d, meu)}</b> · ${ok ? 'dentro da faixa' : 'fora da faixa'}`} · <b>+${st.ult[id] || 0}</b> pontos</p>
    ${base ? `<p>Você considerou <b>${esc(base)}</b>. Que dado da rotina apoia ou contraria essa hipótese?</p>` :
      '<p>Que acontecimento da rotina pode explicar a leitura do modelo?</p>'}
    <ul class="racio">${q.raciocinio.map((r) => `<li>${esc(r)}</li>`).join('')}</ul></div></div>`;
}

/* ------------------------------------------------------------------ telão */
function graficoDistribuicao(st, q, d) {
  const r = st.revelacao;
  if (!r) return '<p class="tl-aviso">A distribuição fica reservada com menos de cinco respostas.</p>';
  const h = r.grafico, W = 1000, H = 300, x = (v) => ((v - h.lo) / (h.hi - h.lo)) * W, bw = W / h.cont.length;
  const barras = h.cont.map((c, i) => `<rect x="${i * bw + 3}" y="${H - (c / h.max) * (H - 50)}" width="${bw - 6}" height="${(c / h.max) * (H - 50)}" rx="6" class="tl-barra"/>${c ? `<text x="${i * bw + bw / 2}" y="${H - (c / h.max) * (H - 50) - 10}" class="tl-n" text-anchor="middle">${c}</text>` : ''}`).join('');
  const eixo = [h.lo, (h.lo + h.hi) / 2, h.hi].map((v, i) => `<text x="${i === 0 ? 4 : i === 2 ? W - 4 : W / 2}" y="${H + 34}" class="tl-eixo" text-anchor="${i === 0 ? 'start' : i === 2 ? 'end' : 'middle'}">${num(v, d.casas)}</text>`).join('');
  return `<svg viewBox="0 0 ${W} ${H + 44}" class="tl-dist" role="img" aria-label="Distribuição das respostas da turma"><rect x="${x(q.faixa[0])}" y="0" width="${Math.max(4, x(q.faixa[1]) - x(q.faixa[0]))}" height="${H}" class="tl-faixa"/>${barras}
    <line x1="${x(q.valor)}" x2="${x(q.valor)}" y1="0" y2="${H}" class="tl-esperado"/><line x1="0" x2="${W}" y1="${H}" y2="${H}" class="tl-base"/>${eixo}</svg>
    <p class="tl-leg"><span class="chip faixa"></span> faixa do esperado <span class="chip esp"></span> valor esperado · ${r.dentro} de ${r.n} dentro da faixa</p>`;
}

export function renderTelao(estado) {
  const st = estado.formato ? estado : { ...visaoPublica(estado), codigo: estado.codigo };
  const rotina = rotinaDe(st), cab = `<div class="tl-topo"><b>Mosaico Alostase</b><span>${esc(rotina.nome)}</span><span class="mono">sala ${esc(st.codigo || '')}</span></div>`;
  if (st.fase === 'entrada') return `${cab}<div class="tl-centro"><h1>Entre pelo celular</h1><p class="tl-cod mono">${esc(st.codigo || '')}</p><p class="tl-sub">${pessoas(st.total)} na sala</p><p class="tl-sub">${esc(rotina.nome)} · ${st.n} perguntas</p></div>`;
  const p = partidaDe(st), q = perguntaAtual(st), t = tituloDaPergunta(st, q), d = t.def;
  if (st.fase === 'fim') {
    const meta = `<p class="tl-sub">${esc(metaDaSala(st, rotina))}</p>`;
    const linhas = st.linhas || [], plenas = linhas.filter(Boolean);
    const somar = (k) => plenas.reduce((n, l) => n + l[k], 0);
    const placar = st.total < MIN_TELAO ? `Com menos de ${MIN_TELAO} pessoas o telão preserva todos os resultados.` :
      st.media == null ? 'Resultados com menos de três respostas ficam reservados, inclusive no cálculo da média.' :
      `Média da turma: <b class="mono">${st.media}</b> de ${pontosMaximos(st)} pontos · dentro da faixa em ${somar('dentro')} de ${somar('n')} respostas`;
    const lista = plenas.length ? `<div class="tl-lista"><h3>Respostas dentro da faixa</h3><ul>${linhas.map((l, i) =>
      `<li><span>${esc(tituloDaPergunta(st, p.perguntas[i]).texto)}</span><span class="mono">${l ? `${l.dentro} de ${l.n}` : 'reservado'}</span></li>`).join('')}</ul></div>` : '';
    return `${cab}<div class="tl-centro tl-fim"><h1 id="balanco-t" tabindex="-1">Fim da rodada</h1>${meta}
      <p class="tl-sub">${placar}</p>${lista}
      <p class="tl-sub">Às ${hhmm(q.hora)}, o modelo calculou ${valorTxt(d, q.valor)} de ${d.nome.toLowerCase()}. Que mecanismo ajuda a explicar esse valor?</p>
      <p class="tl-sub">Cada pessoa pode rever sua hipótese no celular.</p></div>`;
  }
  const base = `${cab}<div class="tl-grade"><div class="tl-esq">${relogio(q.hora)}<div class="tl-linha">${linhaDoTempo(rotina, q.hora)}</div>${listaDaRotina(rotina)}</div>`;
  if (st.fase === 'pergunta') return `${base}<div class="tl-dir"><p class="tl-prog">Pergunta ${st.qi + 1} de ${totalPerguntas(st)}</p><h1>${esc(t.texto)}</h1>
    <p class="tl-sub">Ao acordar (${hhmm(p.ancora.hora)}): cortisol ${num(p.ancora.cortisol)} µg/dL · glicemia ${num(p.ancora.glicemia, 0)} mg/dL</p>
    <p class="tl-cont"><b class="mono">${st.recebidas}</b> de ${st.total} responderam</p></div></div>`;
  return `${base}<div class="tl-dir"><p class="tl-prog">Pergunta ${st.qi + 1} de ${totalPerguntas(st)}</p><h1>${esc(t.texto)}</h1>
    <p class="tl-sub">Esperado: <b class="mono">${valorTxt(d, q.valor)}</b> · faixa ${num(q.faixa[0], d.casas)} a ${num(q.faixa[1], d.casas)}</p>${graficoDistribuicao(st, q, d)}
    <ul class="tl-racio">${q.raciocinio.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></div>`;
}

/* ------------------------------------------------------------------ painel do professor */
function fichaDocente(st) {
  if (!st.ordem.length) return '';
  const questoes = partidaDe(st).perguntas.slice(0, st.qi + 1);
  const linhas = st.ordem.map((id) => [`${id} · ${st.alunos[id].nome}`, ...questoes.map((q, i) =>
    st.resp[i]?.[id] == null ? 'sem resposta' : valorTxt(VARIAVEIS[q.variavel], st.resp[i][id])), st.pts[id]]);
  return `<details class="ficha-docente"><summary>Resultados individuais · só professor</summary>
    <div class="tbl-rolagem">${tabela('Estimativas por participante', ['Pessoa', ...questoes.map(q => tituloDaPergunta(st, q).texto), 'Pontos'], linhas)}</div></details>`;
}

export function renderProfessor(st) {
  const r = resumoDaPergunta(st);
  if (st.fase === 'entrada') return `<h3>Montar a rodada</h3>
    <label class="campo">Rotina<select data-a="rotina">${ROTINAS.map((x) => `<option value="${x.id}" ${x.id === st.rotinaId ? 'selected' : ''}>${esc(x.nome)}</option>`).join('')}</select></label>
    <div class="campo">Perguntas<div class="row">${OPCOES_N.map((n) => `<button class="btn sm ${n === st.n ? 'on sec' : 'sec'}" data-a="n" data-v="${n}">${n}</button>`).join('')}<button class="btn sm sec" data-a="sorteio">Outro sorteio</button></div></div>
    <p class="muted">${st.ordem.length} ${st.ordem.length === 1 ? 'pessoa' : 'pessoas'} na sala.</p><button class="btn ok block" data-a="comecar">Começar</button>`;
  if (st.fase === 'pergunta') { const q = perguntaAtual(st), t = tituloDaPergunta(st, q); return `<h3>Pergunta ${st.qi + 1} de ${totalPerguntas(st)}</h3><p><b>${esc(t.texto)}</b></p><p class="muted"><b class="mono">${r.n}</b> de ${r.total} responderam.</p><button class="btn ok block" data-a="revelar">Revelar</button>`; }
  if (st.fase === 'revelacao') { const ultima = st.qi + 1 >= totalPerguntas(st); return `<h3>Revelado</h3><p class="muted">${r.dentro} de ${r.n} dentro da faixa.</p><button class="btn ok block" data-a="proxima">${ultima ? 'Ver o fim da rodada' : 'Próxima pergunta'}</button>${fichaDocente(st)}`; }
  const R = resumoDaRodada(st), tx = textosTurma(st, R);
  return `<h3>Fim da rodada</h3><p class="muted">Média da turma: ${num(mediaDePontos(st), 0)} de ${pontosMaximos(st)} pontos.</p>
    ${balanco({
      meta: metaDaSala(st, rotinaDe(st)),
      resultado: R.nPessoas ? `Média de ${num(mediaDePontos(st), 0)} de ${pontosMaximos(st)} pontos (${pessoas(R.nPessoas)}); dentro da faixa em ${R.dentro} de ${R.respostas} respostas.` : 'Ninguém entrou na sala: sem pontos nem comparação.',
      encerramento: `Rodada completa: as ${R.N} perguntas foram reveladas por você. Quem não respondeu uma pergunta fica sem dado nela, não vale como erro.`,
      dados: tx.dados,
      acao: `A turma enviou ${R.respostas} de ${R.possiveis} respostas possíveis.`,
      observado: R.respostas ? `${R.dentro} de ${R.respostas} respostas ficaram dentro da faixa.` : 'Sem respostas para observar.',
      interpretacao: tx.interp, pergunta: tx.pergunta, detalhes: tabelaTurma(st, R) })}
    ${fichaDocente(st)}<button class="btn block" data-a="reiniciar">Jogar de novo com a mesma turma</button>`;
}

/** Ação do painel do professor em eventos do motor da sala. */
export function acaoProfessor(a, el, dispatch, st) {
  if (a === 'comecar' || a === 'revelar' || a === 'proxima' || a === 'reiniciar') dispatch({ t: a });
  else if (a === 'rotina') dispatch({ t: 'config', rotinaId: el.value });
  else if (a === 'n') dispatch({ t: 'config', n: Number(el.dataset.v) });
  else if (a === 'sorteio') dispatch({ t: 'config', semente: (st.semente * 7 + 13) % 9973 });
}
