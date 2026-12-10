// Mosaico Alostase · tela do modo Diagnóstico: o aluno monta a rotina, o jogo mostra o esperado.
import { simularDia } from '../motor/motor.js';
import { relogio } from './relogio.js';
import { explicar, hhmm, rotuloGlicemia } from './prognostico.js';
import { escolhasPadrao, conferir, montarRotina, leitura, custoDoDia, passo, NIVEIS, DURACOES, ALCOOL } from './rotina-montada.js';
import { simularSemana, conferirSemana, diaDaSemana, simularSemanas, ajustarComDivida } from '../motor/semana.js';
import { P } from '../motor/parametros.js';
import { pressaoArterial } from '../motor/hemodinamica.js';
import { frequenciaNoEsforco, atualizarTreino, fcPosExercicio, fracaoReservaVO2, recuperacaoFC, TAU_RAPIDO_FC_MIN, TAU_LENTO_FC_MIN, FRACAO_FASE_RAPIDA_FC } from '../motor/treino.js';
import { cortisolSalivarEstresse, FATOR_ATLETA_ESTRESSE } from '../motor/estresse.js';
import { PERFIS, iniciar, metas, pisoDosCompromissos } from './perfis.js';
import { $, fmt, esc, linhaDoTempo, grafico, cartaoCusto, NOTA_SONO, VARS, CORV } from './ui.js';
import { balanco, tabela, focarTitulo, virgula } from './fechamento.js';

const livrePadrao = () => { const e = escolhasPadrao(); e.dormir = 0.5; e.acordar = 9; e.cafe.hora = 9.5; e.almoco.hora = 13.5; e.jantar.hora = 20; e.trabalho.on = false; return e; };
const TIPOS = { A: { nome: 'Dia útil', e: escolhasPadrao() }, B: { nome: 'Dia livre', e: livrePadrao() } };
const SEMANA = ['A', 'A', 'A', 'A', 'A', 'B', 'B'];
const DIAS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
let alvo = 'A', E = TIPOS.A.e, perfil = null, INICIAL = null;
const copia = (o) => JSON.parse(JSON.stringify(o));
/** Foto da rotina e da semana no começo da sessão: o balanço compara o fim com ela. */
const fotografa = () => { INICIAL = { A: copia(TIPOS.A.e), B: copia(TIPOS.B.e), semana: [...SEMANA] }; };

/** Entrada do modo: rotina livre ou desafio com perfil. */
export function telaEntradaDiag(tela, voltar) {
  tela.onclick = null;
  tela.innerHTML = `
    <section class="card modo"><div class="rotulo">Rotina livre</div><h2>Monte o dia do seu jeito</h2><p class="muted">Sem compromissos fixos e sem meta. Bom para explorar.</p><button class="btn block" id="livre">Montar uma rotina</button></section>
    <section class="card modo"><div class="rotulo">Desafio da semana</div><h2>Cumpra a meta devendo o mínimo de sono</h2><p class="muted">Escolha um perfil. O dia já vem com compromissos; você decide o resto.</p>
      <div class="grade" style="margin-top:10px">${PERFIS.map((p) => { const c = pisoDosCompromissos(p), h = Math.max(c.horasDePeUtil, c.horasDePeLivre); return `<button class="btn sec perfil" data-p="${p.id}"><b>${esc(p.nome)}</b><small>Compromissos: até ${fmt(h, 1)} h de pé por dia</small></button>`; }).join('')}</div></section>
    <button class="link" id="sai">Trocar de modo</button>`;
  $('#livre').onclick = () => { perfil = null; TIPOS.A.e = escolhasPadrao(); TIPOS.B.e = livrePadrao(); fotografa(); telaMontar(tela, voltar, 'A'); };
  $('#sai').onclick = voltar;
  tela.querySelectorAll('[data-p]').forEach((b) => { b.onclick = () => { perfil = PERFIS.find((x) => x.id === b.dataset.p); const t = iniciar(perfil); TIPOS.A.e = t.A; TIPOS.B.e = t.B; fotografa(); telaSemana(tela, voltar); }; });
  scrollTo(0, 0);
}
const pega = (caminho) => caminho.split('.').reduce((o, k) => o[k], E);
const poe = (caminho, v) => { const ks = caminho.split('.'); const u = ks.pop(); ks.reduce((o, k) => o[k], E)[u] = v; };

const hora = (rot, caminho) => `<div class="lin"><span>${rot}</span><span class="passo"><button class="btn sec sm" data-h="${caminho}" data-d="-1" aria-label="${rot}: 30 minutos antes">−</button><b class="mono">${hhmm(pega(caminho))}</b><button class="btn sec sm" data-h="${caminho}" data-d="1" aria-label="${rot}: 30 minutos depois">+</button></span></div>`;
const liga = (rot, caminho) => `<button class="btn sec sm chave ${pega(caminho) ? 'on' : ''}" data-l="${caminho}" aria-pressed="${pega(caminho)}">${rot}</button>`;
const seg = (caminho, lista, rotulo) => `<div class="seg" role="group" aria-label="${rotulo}">${lista.map((o) => `<button class="btn sec sm ${String(pega(caminho)) === String(o.id) ? 'on' : ''}" data-s="${caminho}" data-v="${o.id}" aria-pressed="${String(pega(caminho)) === String(o.id)}">${o.nome}</button>`).join('')}</div>`;
const refeicao = (rot, k) => `<div class="lin"><span>${liga(rot, `${k}.on`)}</span>${E[k].on ? `<span class="passo"><button class="btn sec sm" data-h="${k}.hora" data-d="-1" aria-label="${rot}: antes">−</button><b class="mono">${hhmm(E[k].hora)}</b><button class="btn sec sm" data-h="${k}.hora" data-d="1" aria-label="${rot}: depois">+</button></span>` : '<span class="muted">fora</span>'}</div>`;

export function telaMontar(tela, voltar, qual = 'A', depois = null) {
  alvo = qual; E = TIPOS[alvo].e; E.estresse ??= { on: false, hora: 14, perfil: 'padrao' }; E.estresse.perfil ??= 'padrao';
  const desenha = () => {
    const erros = conferir(E), horasSono = ((E.acordar - E.dormir) % 24 + 24) % 24 || 24;
    const previa = erros.length ? null : montarRotina(E);
    tela.innerHTML = `
      <section class="card"><div class="rotulo">Montando: ${TIPOS[alvo].nome.toLowerCase()}</div>${previa ? linhaDoTempo(previa) : '<p class="aviso">Acerte os horários para ver a linha do tempo.</p>'}</section>
      <section class="card"><div class="rotulo">Sono · ${fmt(horasSono, horasSono % 1 ? 1 : 0)} h</div>${hora('Dormir', 'dormir')}${hora('Acordar', 'acordar')}</section>
      <section class="card"><div class="rotulo">Refeições · 50 g de carboidrato cada</div>${refeicao('Café', 'cafe')}${refeicao('Almoço', 'almoco')}${refeicao('Jantar', 'jantar')}${refeicao('Lanche', 'lanche')}</section>
      ${(E.fixos || []).length ? `<section class="card"><div class="rotulo">Compromissos fixos deste dia</div><ul class="fixos">${E.fixos.map((f) => `<li><span class="h">${hhmm(f.inicio)} a ${hhmm(f.fim)}</span><span>${esc(f.nome)}</span></li>`).join('')}</ul></section>` : ''}
      <section class="card"><div class="rotulo">${perfil ? 'Estudo · conta para a meta' : 'Trabalho ou estudo'}</div><div class="lin"><span>${liga(perfil ? 'Tem estudo' : 'Tem jornada', 'trabalho.on')}</span><span class="muted">${E.trabalho.on ? '' : (perfil ? 'sem estudo' : 'dia livre')}</span></div>${E.trabalho.on ? hora('Começa', 'trabalho.inicio') + hora('Termina', 'trabalho.fim') : ''}</section>
      <section class="card"><div class="rotulo">Exercício</div>${seg('exercicio.nivel', NIVEIS, 'Intensidade do exercício')}
        ${E.exercicio.nivel !== 'nenhum' ? hora('Começa', 'exercicio.hora') + `<div class="lin"><span>Duração</span>${seg('exercicio.dur', DURACOES.map((d) => ({ id: d, nome: `${d} min` })), 'Duração do exercício')}</div>` : ''}</section>
      <section class="card"><div class="rotulo">Prova ou apresentação · avaliação diante de outras pessoas</div><div class="lin"><span>${liga('Tem prova', 'estresse.on')}</span><span class="muted">${E.estresse.on ? '30 min' : 'sem estresse social'}</span></div>${E.estresse.on ? hora('Começa', 'estresse.hora') + `<div class="lin"><span>Perfil</span>${seg('estresse.perfil', [{ id: 'padrao', nome: 'Padrão' }, { id: 'atleta', nome: 'Atleta de elite' }], 'Perfil de treino diante do estresse')}</div><p class="muted">Atleta de elite: a subida do cortisol na saliva é ${Math.round((1 - FATOR_ATLETA_ESTRESSE) * 100)}% menor (Rimmele 2009: 9,08 contra 15,69 nmol/L; extrapolação didática). Quem treina sem ser de elite não difere no cortisol.</p>` : ''}</section>
      <section class="card"><div class="rotulo">Álcool antes de dormir</div>${seg('alcool', ALCOOL, 'Álcool antes de dormir')}</section>
      ${erros.length ? `<div class="aviso">${erros.map(esc).join('<br>')}</div>` : ''}
      <button class="btn ok block" id="ver" ${erros.length ? 'disabled' : ''}>${depois ? 'Voltar à semana' : 'Ver o dia'}</button>
      <button class="link" id="zera">Voltar à rotina padrão</button>
      <button class="link" id="sai">Trocar de modo</button>`;
    $('#ver').onclick = () => (depois ? depois() : telaDia(tela, voltar));
    $('#zera').onclick = () => { TIPOS[alvo].e = E = perfil ? iniciar(perfil)[alvo] : (alvo === 'A' ? escolhasPadrao() : livrePadrao()); desenha(); };
    $('#sai').onclick = () => telaEntradaDiag(tela, voltar);
  };
  tela.onclick = (ev) => {
    const b = ev.target.closest('[data-h],[data-l],[data-s]'); if (!b || !tela.querySelector('#ver')) return;
    const y = scrollY;
    if (b.dataset.h) poe(b.dataset.h, passo(pega(b.dataset.h), +b.dataset.d));
    else if (b.dataset.l) poe(b.dataset.l, !pega(b.dataset.l));
    else poe(b.dataset.s, typeof pega(b.dataset.s) === 'number' ? +b.dataset.v : b.dataset.v);
    desenha(); scrollTo(0, y);
  };
  desenha(); scrollTo(0, 0);
}

/** Fase da curva do cortisol no relógio (mesmos marcos de Debono 2009 usados em explicar). */
function faseCortisol(h) {
  const c = P.cortisol, hr = ((h % 24) + 24) % 24;
  if (hr >= c.repousoFim.hora && hr < c.pico.hora) return 'subida da manhã';
  if (hr >= c.pico.hora && hr < 12) return 'logo depois do pico';
  if (hr >= 12 && hr < c.repousoIni.hora) return 'queda da tarde';
  if (((hr - c.nadir.hora) % 24 + 24) % 24 < ((c.repousoFim.hora - c.nadir.hora) % 24 + 24) % 24) return 'madrugada, voltando a subir';
  return 'repouso, rumo ao mais baixo';
}
const eventosDeEstresse = (rotina) => (rotina.jornadas || []).filter((j) => j.tipo === 'estresse' || j.tipo === 'prova').map((j) => ({ inicio: Math.round(j.inicio * 60), duracao: 15, fator: j.perfil === 'atleta' ? FATOR_ATLETA_ESTRESSE : 1 }));
const CARTAO_ESTRESSE = (rotina) => (eventosDeEstresse(rotina).length ? `<section class="card"><h3 style="color:#f87171">Estresse social: cortisol na saliva (nmol/L acima do de antes)</h3><div id="g-estresse"></div><p class="muted">Cortisol livre na saliva (Liu 2021, estresse social em laboratório; ficha 06). É outra medida, em outra unidade: não se soma à curva do soro acima. Em atletas de elite a subida diante desse tipo de estresse é menor; em amadores, igual no cortisol (Rimmele 2007; 2009). O gráfico mostra a resposta do perfil escolhido na rotina: padrão (não treinado ou amador) ou atleta de elite, com a subida ${Math.round((1 - FATOR_ATLETA_ESTRESSE) * 100)}% menor (extrapolação didática).</p></section>` : '');
const NOTAS_GRAFICO = {
  cortisol: (r) => `<p class="muted">Curva de 24 h em adultos saudáveis (Debono 2009): pico perto das 8h30, queda ao longo do dia e ponto mais baixo perto da meia-noite.${(r.jornadas || []).some((j) => j.tipo === 'exercicio' && j.vo2 >= 40) ? ' Linha tracejada: a curva do dia sem exercício. Exercício a partir de 60% do VO2máx e com mais de 20 min eleva o cortisol do soro: a subida começa depois de uns 20 min, chega ao pico no fim da sessão e volta em cerca de 2 a 4 h (Hill 2008; VanBruggen 2011; início e queda são modelagem).' : ''}${eventosDeEstresse(r).length ? ' A prova não entra nesta curva: o efeito do estresse só tem número em saliva (ficha 06).' : ''}</p>`,
  glicemia: () => '<p class="muted">Monitor contínuo (líquido intersticial, valores ajustados a plasma capilar), refeições mistas de 50 g, adultos jovens sem diabetes (Freckmann 2022).</p>',
  pressaoSono: () => NOTA_SONO,
};

/** Curva do dia do cortisol salivar acima do basal pelo estresse social (nmol/L). */
function graficoEstresse(eventos, h) {
  const W = 340, H = 120, L = 34, R = 8, T = 8, B = 22, pts = [];
  for (let m = 0; m <= 1440; m += 5) pts.push([m, cortisolSalivarEstresse(eventos, m).deltaNmolL]);
  const max = Math.max(1, ...pts.map((x) => x[1])) * 1.15, X = (m) => L + (m / 1440) * (W - L - R), Y = (v) => T + (1 - v / max) * (H - T - B);
  const linha = pts.map(([m, v], i) => `${i ? 'L' : 'M'}${X(m).toFixed(1)},${Y(v).toFixed(1)}`).join('');
  const ticks = [0, max / 2, max].map((t) => `<text x="${L - 5}" y="${Y(t) + 4}" text-anchor="end" font-size="10" fill="#a9bfd6" font-family="JetBrains Mono, monospace">${fmt(t, 1)}</text><line x1="${L}" x2="${W - R}" y1="${Y(t)}" y2="${Y(t)}" stroke="#23415f"/>`).join('');
  const hx = [0, 6, 12, 18, 24].map((x) => `<text x="${X(x * 60)}" y="${H - 6}" text-anchor="${x === 0 ? 'start' : x === 24 ? 'end' : 'middle'}" font-size="10" fill="#a9bfd6" font-family="JetBrains Mono, monospace">${x}h</text>`).join('');
  const m = Math.round(h * 60 / 5) * 5, v = cortisolSalivarEstresse(eventos, m).deltaNmolL;
  return `<svg class="graf" viewBox="0 0 ${W} ${H}" role="img" aria-label="Cortisol na saliva acima do basal pelo estresse social ao longo do dia">${ticks}${hx}<path d="${linha}" fill="none" stroke="#f87171" stroke-width="2.5"/><line x1="${X(m)}" x2="${X(m)}" y1="${T}" y2="${H - B}" stroke="#fff" stroke-width="1.5" opacity=".7"/><circle cx="${X(m)}" cy="${Y(v)}" r="5" fill="#f87171" stroke="#fff" stroke-width="2"/></svg>`;
}

/** Cartão da recuperação da FC ao parar cada exercício, independente da hora escolhida no controle. */
function cartaoRecuperacao(rotina) {
  const pd = P.treino.perfilPadrao, rep = P.treino.repousoDiurno.valor;
  return (rotina.jornadas || []).filter((j) => j.tipo === 'exercicio').map((j) => {
    const pico = frequenciaNoEsforco({ idade: pd.idade, grupo: pd.grupo, fracReserva: fracaoReservaVO2(j.vo2 / 100, pd.vo2max) }).valor;
    const r = recuperacaoFC({ fcPico: pico, fcRepouso: rep }), curva = recuperacaoFC({ fcPico: pico, fcRepouso: rep, minutos: Array.from({ length: 41 }, (_, i) => i / 4) }).pontos;
    const W = 340, H = 110, L = 34, R = 8, T = 8, B = 22, X = (m) => L + (m / 10) * (W - L - R), Y = (v) => T + (1 - (v - rep + 5) / (pico - rep + 10)) * (H - T - B);
    const linha = curva.map((q, i) => `${i ? 'L' : 'M'}${X(q.min).toFixed(1)},${Y(q.fc).toFixed(1)}`).join('');
    const hx = [0, 1, 2, 5, 10].map((m) => `<text x="${X(m)}" y="${H - 6}" text-anchor="${m === 0 ? 'start' : m === 10 ? 'end' : 'middle'}" font-size="10" fill="#a9bfd6" font-family="JetBrains Mono, monospace">${m} min</text>`).join('');
    const ticks = [rep, Math.round(pico)].map((t) => `<text x="${L - 5}" y="${Y(t) + 4}" text-anchor="end" font-size="10" fill="#a9bfd6" font-family="JetBrains Mono, monospace">${Math.round(t)}</text><line x1="${L}" x2="${W - R}" y1="${Y(t)}" y2="${Y(t)}" stroke="#23415f"/>`).join('');
    const bolas = r.pontos.map((q) => `<circle cx="${X(q.min)}" cy="${Y(q.fc)}" r="4" fill="#fb923c" stroke="#fff" stroke-width="1.5"/>`).join('');
    return `<section class="card"><div class="rotulo">Recuperação da FC ao parar · ${esc(j.nome.toLowerCase())}, termina às ${hhmm(j.fim)}</div>
      <div class="leitura">${r.pontos.map((q) => `<div class="valor"><b>${Math.round(q.fc)}</b><span>${q.min ? `${q.min} min depois` : 'no fim do esforço'}, bpm</span></div>`).join('')}</div>
      <svg class="graf" viewBox="0 0 ${W} ${H}" role="img" aria-label="Queda da frequência cardíaca nos 10 minutos depois do exercício">${ticks}${hx}<path d="${linha}" fill="none" stroke="#fb923c" stroke-width="2.5"/>${bolas}</svg>
      <p class="muted">Queda no 1º minuto (HRR1): <b>${fmt(r.hrr1, 0)} bpm</b>. Acima de 12 bpm é recuperação normal; 12 ou menos é recuperação lenta (Cole 1999). Recuperação passiva: a pessoa para e fica parada. Com pedalada leve depois do esforço, a queda nos primeiros minutos foi quase igual (Takahashi 1998). Modelo em duas fases (Imai 1994): fase rápida com τ = ${fmt(TAU_RAPIDO_FC_MIN, 2)} min (${fmt(FRACAO_FASE_RAPIDA_FC * 100, 0)}% da queda) e fase lenta com τ = ${fmt(TAU_LENTO_FC_MIN, 0)} min; constantes ajustadas para HRR1 ≈ 32 bpm e queda de ≈ 55 bpm aos 5 min (extrapolação didática).</p></section>`;
  }).join('');
}

function telaDia(tela, voltar, opc = null) {
  const rotina = opc ? opc.rotina : montarRotina(E), dia = opc ? opc.dia : simularDia(rotina), notas = opc ? opc.notas : leitura(rotina, dia);
  let h = rotina.sono[0].fim;
  tela.innerHTML = `
    <p class="aviso">Aqui, diagnóstico é a leitura que o modelo faz da rotina. Não é diagnóstico clínico nem o seu corpo.</p>
    ${opc ? `<h2>${esc(opc.titulo)}</h2>` : (() => { const c = custoDoDia(rotina, dia); return cartaoCusto('O que este dia custa', c.numeros, c.frase); })()}
    <section class="card fixo"><div id="lt"></div>
      <input type="range" id="hr" min="0" max="23.5" step="0.5" value="${h}" aria-label="Hora do dia">
      <div id="rel"></div><div class="leitura" id="vals"></div></section>
    <section class="card"><div class="rotulo">Por quê, nesta hora</div><ul class="porque" id="pq"></ul></section>
    ${cartaoRecuperacao(rotina)}
    ${['cortisol', 'glicemia', 'pressaoSono'].map((k) => `<section class="card"><h3 style="color:${CORV[k]}">${k === 'glicemia' ? 'Glicemia de jejum e pós-prandial' : k === 'cortisol' ? 'Cortisol total no soro' : VARS[k].nome} (${VARS[k].unidade})</h3><div id="g-${k}"></div>${NOTAS_GRAFICO[k](rotina)}</section>${k === 'cortisol' ? CARTAO_ESTRESSE(rotina) : ''}`).join('')}
    <section class="card"><div class="rotulo">O que esta rotina mostra</div><ul class="porque">${notas.map((n) => `<li>${esc(n)}</li>`).join('')}</ul></section>
    ${opc ? '<button class="btn ok block" id="semana">Voltar à semana</button>' : '<button class="btn ok block" id="semana">Ver a semana inteira</button><button class="btn sec block" id="ajusta">Ajustar a rotina</button>'}
    <button class="link" id="sai">Trocar de modo</button>`;
  const pinta = () => {
    const p = dia.pontos.find((x) => Math.abs(x.hora - h) < 1e-6);
    $('#lt').innerHTML = linhaDoTempo(rotina, h);
    $('#rel').innerHTML = relogio(h, p.dormindo ? 'dormindo' : 'acordado');
    const pa = pressaoArterial(h, rotina.sono || []);
    const emEsforco = (rotina.jornadas || []).some(j => j.tipo === 'exercicio' && h >= j.inicio && h < j.fim);
    const exAgora = (rotina.jornadas || []).find(j => j.tipo === 'exercicio' && h >= j.inicio && h < j.fim);
    const pdEx = P.treino.perfilPadrao;
    const fc = emEsforco
      ? Math.round(frequenciaNoEsforco({ idade: pdEx.idade, grupo: pdEx.grupo, fracReserva: fracaoReservaVO2(exAgora.vo2 / 100, pdEx.vo2max) }).valor)   // mesma intensidade da recuperação
      : Math.round((p.dormindo ? P.treino.repousoNoturno : P.treino.repousoDiurno).valor);   // o mesmo repouso do motor (Speed 2023: 54,5 de dia, 50,5 à noite)
    $('#vals').innerHTML = `      <div class="valor cort"><b>${fmt(p.cortisol, 1)}</b><span>Cortisol no soro, µg/dL · ${faseCortisol(h)}${p.cortisol - p.cortisolBase >= 0.05 ? `. Inclui +${fmt(p.cortisol - p.cortisolBase, 1)} do exercício (curva do dia: ${fmt(p.cortisolBase, 1)})` : ''}</span></div>
      <div class="valor glic"><b>${fmt(p.glicemia, 0)}</b><span>${rotuloGlicemia(rotina, h)}, mg/dL</span></div>
      <div class="valor sono"><b>${fmt(p.pressaoSono, 2)}</b><span>Necessidade de sono</span></div>
      <div class="valor"><b>${Math.round(pa.sis)}/${Math.round(pa.dia)}</b><span>PA, mmHg</span></div>
      <div class="valor"><b>${fc}</b><span>FC, bpm${emEsforco ? ' (esforço)' : ''}</span></div>`;
    const sessoes = (rotina.jornadas || []).filter(j => j.tipo === 'exercicio').map(j => ({ duracao: (j.fim - j.inicio) * 60, intensidade: j.vo2 || 40 }));
    const treino = sessoes.length ? atualizarTreino({ aptidaoTreino: 0, fadigaTreino: 0 }, sessoes) : null;
    const posEx = (rotina.jornadas || []).find(j => j.tipo === 'exercicio' && h >= j.fim && h < j.fim + 0.5);
    let notaPos = '';
    if (posEx) {
      const pd = P.treino.perfilPadrao;
      const fe = frequenciaNoEsforco({ idade: pd.idade, grupo: pd.grupo, fracReserva: fracaoReservaVO2(posEx.vo2 / 100, pd.vo2max) });
      const minApos = (h - posEx.fim) * 60;
      const fcRec = fcPosExercicio({ fcPico: fe.valor, fcRepouso: P.treino.repousoDiurno.valor, minutosApos: minApos });
      notaPos = `Após o exercício a FC cai em direção ao repouso: cerca de ${fcRec.toFixed(0)} bpm agora. No modelo a queda tem duas fases: rápida no primeiro minuto (τ ${fmt(TAU_RAPIDO_FC_MIN, 2)} min) e lenta depois (τ ${fmt(TAU_LENTO_FC_MIN, 0)} min) (veja a recuperação minuto a minuto abaixo).`;
    }
    const acordar = rotina.sono[rotina.sono.length - 1].fim, desdeAcordar = ((h - acordar) % 24 + 24) % 24;
    const notaCAR = desdeAcordar < 0.75 ? 'Nos primeiros 30 a 45 minutos depois de acordar há uma subida extra, a resposta do cortisol ao despertar: na saliva, de 50% a 160% (Clow 2004). A curva do soro deste modelo segue o relógio (Debono 2009) e não soma essa subida.' : '';
    const sonoDiurno = (rotina.sono || []).some(s => s.inicio >= 8 && s.inicio < 20);
    const notaSono = sonoDiurno ? 'Sono diurno reduz a pressão (componente postural + circadiana).' : '';
    $('#pq').innerHTML = ['Leitura didática (não diagnóstica).', ...explicar(rotina, h, 'cortisol'), notaCAR, ...explicar(rotina, h, 'glicemia'), notaPos, notaSono].filter(Boolean).map((f) => `<li>${esc(f)}</li>`).join('');
    if (treino) {
      const el = $('#vals');
      el.innerHTML += `<div class="valor" style="grid-column:1/-1"><b>${treino.saldoTreino.toFixed(2)}</b><span>Saldo treino (aptidão ${treino.aptidaoTreino.toFixed(2)} − fadiga ${treino.fadigaTreino.toFixed(2)})</span></div>`;
    }
    const minAgora = Math.round(h * 60);
    const eventosEstresse = eventosDeEstresse(rotina);
    if (eventosEstresse.length) {
      const c = cortisolSalivarEstresse(eventosEstresse, minAgora);
      if (c.deltaNmolL >= 0.05) {
        const el = $('#vals');
        el.innerHTML += `<div class="valor" style="grid-column:1/-1"><b>+${fmt(c.deltaNmolL, 1)} nmol/L</b><span>Cortisol na saliva acima do de antes do evento (estresse social; Liu 2021). Saliva, não soro: ≈ +${fmt(c.deltaUgDl, 2)} µg/dL, ${fmt(c.pctDoBasal, 0)}% acima do basal salivar.</span></div>`;
      }
    }
    for (const k of ['cortisol', 'glicemia', 'pressaoSono']) $(`#g-${k}`).innerHTML = grafico(dia, k, { hora: h });
    if (eventosEstresse.length) $('#g-estresse').innerHTML = graficoEstresse(eventosEstresse, h);
  };
  tela.onclick = null;
  $('#hr').oninput = (ev) => { h = +ev.target.value; pinta(); };
  if ($('#ajusta')) $('#ajusta').onclick = () => telaMontar(tela, voltar, 'A');
  $('#semana').onclick = () => telaSemana(tela, voltar);
  $('#sai').onclick = voltar;
  pinta(); scrollTo(0, 0);
}

export function graficoSemana(sem, chave, cor, max, rot, palpites = []) {
  const W = 340, H = 130, L = 34, R = 8, T = 8, B = 22, X = (t) => L + (t / 168) * (W - L - R), Y = (v) => T + (1 - v / max) * (H - T - B);
  const linha = chave === 'divida'
    ? sem.resumo.map((r, d) => { const y = Y(r.dividaAcumulada), w = (W - L - R) / 7; return `<rect x="${(X(d * 24) + 3).toFixed(1)}" y="${y.toFixed(1)}" width="${(w - 6).toFixed(1)}" height="${(H - B - y).toFixed(1)}" rx="3" fill="${cor}"/>`; }).join('')
    : `<path d="${sem.pontos.filter((_, i) => i % 3 === 0).map((p, i) => `${i ? 'L' : 'M'}${X(p.t).toFixed(1)},${Y(p[chave]).toFixed(1)}`).join('')}" fill="none" stroke="${cor}" stroke-width="2" stroke-linejoin="round"/>`;
  const dias = DIAS.map((n, d) => `<text x="${X(d * 24 + 12)}" y="${H - 6}" text-anchor="middle" font-size="10" fill="#a9bfd6" font-family="JetBrains Mono, monospace">${n}</text>${d ? `<line x1="${X(d * 24)}" x2="${X(d * 24)}" y1="${T}" y2="${H - B}" stroke="#23415f"/>` : ''}`).join('');
  const ticks = [0, max / 2, max].map((v) => `<text x="${L - 5}" y="${Y(v) + 4}" text-anchor="end" font-size="10" fill="#a9bfd6" font-family="JetBrains Mono, monospace">${fmt(v, max <= 1 ? 1 : 0)}</text><line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" stroke="#23415f"/>`).join('');
  const bolas = palpites.map((x) => `<circle cx="${X(x.dia * 24 + 12)}" cy="${Y(Math.min(max, x.palpite))}" r="5" fill="#fff" stroke="#07111f" stroke-width="2"/>`).join('');
  return `<svg class="graf" viewBox="0 0 ${W} ${H}" role="img" aria-label="${rot}">${ticks}${dias}${linha}${bolas}</svg>`;
}

function telaSemana(tela, voltar) {
  tela.onclick = null;
  const desenha = () => {
    const errosTipo = { A: conferir(TIPOS.A.e), B: conferir(TIPOS.B.e) };
    const rotinas = SEMANA.map((k) => ({ ...montarRotina(TIPOS[k].e), nome: TIPOS[k].nome }));
    const erros = [...(errosTipo.A.length ? ['O dia útil tem horários a acertar.'] : []), ...(errosTipo.B.length ? ['O dia livre tem horários a acertar.'] : [])];
    if (!erros.length) erros.push(...conferirSemana(rotinas));
    const sem = erros.length ? null : simularSemana(rotinas);
    const noite = P.dividaSono.umaNoiteSemDormirH.valor;
    let corpo = `<div class="aviso">${erros.map(esc).join('<br>')}</div>`;
    if (sem) {
      const maxD = Math.max(8, sem.dividaFinal, ...sem.resumo.map((r) => r.dividaAcumulada)) * 1.1, u = sem.resumo[6], notas = [];
      notas.push(sem.dividaFinal < 0.5 ? 'A semana fecha sem dívida de sono: os dias acordados não passam de 15,84 horas, o limite acima do qual a vigília acumula.' : `A semana fecha com ${fmt(sem.dividaFinal, 1)} horas de vigília em excesso. Uma noite inteira sem dormir equivale a cerca de ${fmt(noite, 0)} horas: você chegou a ${fmt(sem.noitesSemDormirEquivalentes * 100, 0)}% disso.`);
      if (sem.dividaFinal >= 0.5) notas.push('Em laboratório, quem dorme pouco por vários dias sente o sono estabilizar, mas a atenção continua piorando: a sensação engana.');
      if (u.remAcumuladoMin) notas.push(`O álcool tirou cerca de ${fmt(u.remAcumuladoMin, 0)} minutos de sono REM na semana.`);
      const ativos = sem.resumo.filter((r) => r.sonoNaFaseAtiva).length;
      if (ativos) notas.push(`Em ${ativos} de 7 dias o sono começa com o cortisol acima da média do dia. Em estudos de campo, duas noites seguidas de trabalho noturno não bastam para o relógio se ajustar.`);
      notas.push('As curvas de cortisol e glicemia de cada dia ainda não mudam com a dívida: sabe-se a direção (pior tolerância à glicose, cortisol mais alto à noite), mas falta número para o modelo.');
      notas.push('Se a rotina se repetir nas semanas seguintes, a dívida de sono continua se acumulando do mesmo jeito.');
      const uteis = sem.resumo.filter((_, d) => SEMANA[d] === 'A'), maisLongo = Math.max(...sem.resumo.map((r) => r.horasAcordado)), sexta = sem.resumo[4].dividaAcumulada;
      const semEstudo = perfil && SEMANA.every((k) => !TIPOS[k].e.trabalho.on), piso = perfil ? pisoDosCompromissos(perfil, SEMANA) : null;
      const mediaSono = uteis.length ? uteis.reduce((t, r) => t + r.horasSono, 0) / uteis.length : sem.resumo.reduce((t, r) => t + r.horasSono, 0) / 7;
      let frase = sexta < 0.5 && sem.dividaFinal < 0.5 ? 'Esta semana cabe no corpo: nenhum dia passa do limite de 15,84 horas acordado.'
        : `Com até ${fmt(maisLongo, 1)} horas acordado por dia, a sexta chega com ${fmt(sexta, 1)} horas de dívida de sono${semEstudo ? ', antes de estudar um minuto' : ''}.`;
      if (piso && piso.pisoNaSexta >= 0.5) frase += ` Só os compromissos já deixam ${fmt(piso.horasDePeUtil, 1)} horas de pé por dia útil: mesmo dormindo no minuto em que o último acaba, ${fmt(piso.pisoNaSexta, 1)} horas dessa dívida são inevitáveis.`;
      else if (piso && sexta >= 0.5) frase += ' Os compromissos sozinhos caberiam no dia: esta dívida vem das escolhas de horário.';
      const destaque = cartaoCusto('O que esta semana custa', [{ valor: `${fmt(maisLongo, 1)} h`, rotulo: 'acordado no dia mais longo' }, { valor: `${fmt(mediaSono, 1)} h`, rotulo: 'de sono por noite útil' }, { valor: `${fmt(sexta, 1)} h`, rotulo: 'de dívida na sexta', deve: sexta >= 0.5 }, ...(u.remAcumuladoMin ? [{ valor: `−${fmt(u.remAcumuladoMin, 0)} min`, rotulo: 'de sono REM na semana (álcool)', deve: true }] : [])], frase);
      corpo = `${destaque}
        <section class="card"><div class="rotulo">Dia a dia · toque para ver hora a hora</div>
          <div class="tabela"><div class="cab"><span>Dia</span><span>Sono</span><span>Acordado</span><span>Dívida</span></div>
          ${sem.resumo.map((r, d) => `<button class="lin-dia" data-dia="${d}"><span><b>${DIAS[d]}</b></span><span class="mono">${fmt(r.horasSono, 1)} h</span><span class="mono">${fmt(r.horasAcordado, 1)} h</span><span class="mono ${r.dividaAcumulada >= 0.5 ? 'deve' : ''}">${fmt(r.dividaAcumulada, 1)} h</span></button>`).join('')}</div></section>
        <section class="card"><h3 style="color:#fb7185">Dívida de sono acumulada (horas)</h3>${graficoSemana(sem, 'divida', '#fb7185', maxD, 'Dívida de sono acumulada por dia')}</section>
        <section class="card"><h3 style="color:${CORV.pressaoSono}">Necessidade de sono (de 0 a 1)</h3>${graficoSemana(sem, 'pressaoSono', CORV.pressaoSono, 1, 'Necessidade de sono ao longo da semana')}${NOTA_SONO}</section>
        <section class="card"><div class="rotulo">O que esta semana mostra</div><ul class="porque">${notas.map((n) => `<li>${esc(n)}</li>`).join('')}</ul></section>`;
      tela._sem = { sem, rotinas };
    }
    let painel = '';
    if (perfil) {
      const m = metas(perfil, SEMANA.map((k) => TIPOS[k].e)), pc = (a, b) => Math.min(100, (a / b) * 100);
      painel = `<section class="card"><div class="rotulo">Desafio · ${esc(perfil.nome)}</div><p class="muted nota" style="margin-top:0">${esc(perfil.resumo)}</p>
        <div class="meta">
          <div class="item ${m.estudoOk ? 'ok' : ''}"><span>Estudo na semana</span><b>${fmt(m.estudoH, 1)} de ${perfil.metaEstudoH} h</b><span class="barra"><i style="width:${pc(m.estudoH, perfil.metaEstudoH)}%"></i></span></div>
          <div class="item ${m.ativOk ? 'ok' : ''}"><span>Atividade física (intensa vale o dobro)</span><b>${m.ativMin} de ${m.metaAtivMin} min</b><span class="barra"><i style="width:${pc(m.ativMin, m.metaAtivMin)}%"></i></span></div>
        </div>
        <p style="margin:10px 0 0"><span class="selo-meta ${m.cumpriu ? 'ok' : ''}">${m.cumpriu ? 'Meta cumprida' : 'Meta em aberto'}</span> ${sem ? `<span class="nota" style="white-space:nowrap">Dívida ao fim: <b class="mono">${fmt(sem.dividaFinal, 1)} h</b></span>` : ''}</p>
        ${m.cumpriu && sem ? `<p class="muted nota">${sem.dividaFinal < 0.5 ? 'Você fechou a semana sem dever sono. Confira o que ficou de fora do dia para isso caber.' : 'Agora tente cumprir a mesma meta com menos dívida.'}</p>` : ''}</section>`;
    }
    tela.innerHTML = `${painel}
      <section class="card"><div class="rotulo">Semana 1 · toque num dia para trocar o tipo</div>
        <div class="dias">${SEMANA.map((k, d) => `<button class="btn sec sm ${k === 'B' ? 'livre' : ''}" data-troca="${d}" aria-label="${DIAS[d]}: ${TIPOS[k].nome}. Tocar para trocar"><b>${DIAS[d]}</b><small>${k === 'A' ? 'útil' : 'livre'}</small></button>`).join('')}</div>
        <div class="grade c2" style="margin-top:12px"><button class="btn sec sm" id="ed-a">Editar dia útil</button><button class="btn sec sm" id="ed-b">Editar dia livre</button></div>
      </section>${corpo}
      ${sem ? '<button class="btn ok block" id="fechar-diag">Encerrar e ver o balanço</button>' : ''}
      <button class="link" id="sai">Trocar de modo</button>`;
    if (sem) $('#fechar-diag').onclick = () => telaBalancoDiag(tela, voltar, sem);
    $('#ed-a').onclick = () => telaMontar(tela, voltar, 'A', () => telaSemana(tela, voltar));
    $('#ed-b').onclick = () => telaMontar(tela, voltar, 'B', () => telaSemana(tela, voltar));
    $('#sai').onclick = () => telaEntradaDiag(tela, voltar);
  };
  tela.onclick = (ev) => {
    const t = ev.target.closest('[data-troca]'), d = ev.target.closest('[data-dia]');
    if (t) { const y = scrollY; SEMANA[+t.dataset.troca] = SEMANA[+t.dataset.troca] === 'A' ? 'B' : 'A'; desenha(); scrollTo(0, y); }
    else if (d && tela._sem) {
      const i = +d.dataset.dia, { sem, rotinas } = tela._sem, r = sem.resumo[i], dia = diaDaSemana(sem, i);
      const notas = [`Sono da noite anterior: ${fmt(r.horasSono, 1)} h. Tempo acordado neste dia: ${fmt(r.horasAcordado, 1)} h.`, `Dívida de sono acumulada até aqui: ${fmt(r.dividaAcumulada, 1)} h.`];
      telaDia(tela, voltar, { rotina: rotinas[i], dia, notas, titulo: `${DIAS[i]} · ${rotinas[i].nome}` });
    }
  };
  desenha(); scrollTo(0, 0);
}

/** Balanço da atividade do Diagnóstico: compara a semana de agora com a do começo da sessão. */
function telaBalancoDiag(tela, voltar, sem) {
  tela.onclick = null;
  const ini = INICIAL || { A: copia(TIPOS.A.e), B: copia(TIPOS.B.e), semana: [...SEMANA] };
  const rotinasIni = ini.semana.map((k) => ({ ...montarRotina(ini[k]), nome: TIPOS[k].nome }));
  const semIni = conferirSemana(rotinasIni).length ? null : simularSemana(rotinasIni);
  const h1 = (v) => `${virgula(v, 1)} h`;
  const mudancas = [];
  ini.semana.forEach((k, d) => { if (SEMANA[d] !== k) mudancas.push(`${DIAS[d]} passou de dia ${k === 'A' ? 'útil' : 'livre'} para dia ${SEMANA[d] === 'A' ? 'útil' : 'livre'}`); });
  for (const t of ['A', 'B']) {
    const a = ini[t], b = TIPOS[t].e;
    for (const [k, v] of Object.entries(b)) if (JSON.stringify(v) !== JSON.stringify(a[k])) mudancas.push(`${TIPOS[t].nome}: «${k}» mudou`);
  }
  const uteisDe = (se, sm) => { const u = se.resumo.filter((_, d) => sm[d] === 'A'); return u.length ? u.reduce((t, r) => t + r.horasSono, 0) / u.length : se.resumo.reduce((t, r) => t + r.horasSono, 0) / 7; };
  const d1 = sem.dividaFinal, d0 = semIni ? semIni.dividaFinal : null, s1 = sem.resumo[4].dividaAcumulada, s0 = semIni ? semIni.resumo[4].dividaAcumulada : null;
  const m1 = uteisDe(sem, SEMANA), m0 = semIni ? uteisDe(semIni, ini.semana) : null;
  const dif = d0 == null ? null : d1 - d0, igual = dif != null && Math.abs(dif) < 0.05;
  const dados = [];
  if (semIni) {
    dados.push(`Dívida de sono ao fim da semana (domingo): ${h1(d0)} (começo da sessão) → ${h1(d1)} (agora).`, `Dívida na sexta: ${h1(s0)} → ${h1(s1)}.`, `Sono médio por noite útil: ${h1(m0)} → ${h1(m1)}.`);
  } else dados.push(`Dívida de sono ao fim da semana (domingo): ${h1(d1)} (agora). A rotina do começo da sessão não fechava como semana válida, então não há segunda leitura para comparar.`);
  let encerramento = 'Encerrado por você ao pedir o balanço (a rotina livre não tem fim automático nem meta).', metaTxt = 'Montar uma semana de rotinas e ver quanta dívida de sono ela deixa.', resultado = `Dívida de sono ao fim da semana: ${h1(d1)}.`;
  if (perfil) {
    const m = metas(perfil, SEMANA.map((k) => TIPOS[k].e));
    metaTxt = `${perfil.resumo} Meta do desafio: estudar ${fmt(perfil.metaEstudoH, 0)} h e ${m.metaAtivMin} min de atividade (intensa vale o dobro).`;
    resultado = `Meta ${m.cumpriu ? 'cumprida' : 'não cumprida'}: estudo ${fmt(m.estudoH, 1)} de ${perfil.metaEstudoH} h (${m.estudoOk ? 'ok' : 'abaixo'}), atividade ${m.ativMin} de ${m.metaAtivMin} min (${m.ativOk ? 'ok' : 'abaixo'}); dívida ao fim ${h1(d1)}.`;
    encerramento = `Encerrado por você ao pedir o balanço, com a meta ${m.cumpriu ? 'cumprida' : 'em aberto'}. O desafio não tem fim automático.`;
    dados.unshift(`Estudo na semana: ${fmt(m.estudoH, 1)} de ${perfil.metaEstudoH} h. Atividade: ${m.ativMin} de ${m.metaAtivMin} min.`);
  }
  const interp = d1 < 0.5 ? 'Nesta semana nenhum dia passa do limite de cerca de 15,84 horas acordado, e por isso o modelo não acumula dívida.' : `Dias acordados acima de cerca de 15,84 horas acumulam dívida de sono no modelo; a semana fecha com ${h1(d1)} de excesso.`;
  const pergunta = mudancas.length && semIni
    ? `A dívida ao fim da semana foi de ${h1(d0)} para ${h1(d1)}. Qual das suas mudanças de horário, citada na tabela abaixo, explica essa diferença, que mecanismo fisiológico a produz e o que isso significaria na prática para uma semana de provas ou de plantões?`
    : 'Você não mudou a rotina do começo da sessão. Qual dia da tabela abaixo você mudaria primeiro, que mecanismo fisiológico justifica essa escolha e o que significaria na prática?';
  const linhas = sem.resumo.map((r, d) => [DIAS[d], semIni ? `${h1(semIni.resumo[d].horasSono)} → ${h1(r.horasSono)}` : h1(r.horasSono), semIni ? `${h1(semIni.resumo[d].horasAcordado)} → ${h1(r.horasAcordado)}` : h1(r.horasAcordado), semIni ? `${h1(semIni.resumo[d].dividaAcumulada)} → ${h1(r.dividaAcumulada)}` : h1(r.dividaAcumulada)]);
  const detalhes = `<div class="tbl-rolagem">${tabela(semIni ? 'Por dia: começo da sessão → agora (horas)' : 'Por dia (horas)', ['Dia', 'Sono', 'Acordado', 'Dívida'], linhas)}</div>`;
  tela.innerHTML = `
    <section class="card total"><div class="rotulo">Balanço da semana</div><b>${h1(d1)}</b><span class="muted">de dívida de sono ao fim da semana${semIni ? ` · antes ${h1(d0)}` : ''}</span></section>
    ${balanco({
      meta: metaTxt, resultado, encerramento, dados,
      acao: mudancas.length ? `${mudancas.length} mudança${mudancas.length > 1 ? 's' : ''} em relação ao começo da sessão: ${mudancas.slice(0, 6).join('; ')}${mudancas.length > 6 ? '; …' : ''}.` : 'Nenhuma mudança em relação à rotina do começo da sessão.',
      observado: semIni ? (igual ? `A dívida ao fim da semana ficou igual (${h1(d1)}).` : `A dívida ao fim da semana ficou ${h1(Math.abs(dif))} ${dif < 0 ? 'menor' : 'maior'}.`) : 'Sem leitura do começo da sessão para comparar.',
      interpretacao: `${interp} É a leitura de um modelo médio de adulto saudável; as curvas de cortisol e glicemia ainda não mudam com a dívida.`,
      pergunta, detalhes })}
    <p class="aviso">Modelo médio de adulto saudável. Não é o seu corpo e não serve de diagnóstico.</p>
    <button class="btn ok block" id="voltar-semana">Voltar à semana e ajustar</button>
    <button class="btn sec block" id="nova-diag">Montar outra semana</button>
    <button class="link" id="sai">Trocar de modo</button>`;
  $('#voltar-semana').onclick = () => telaSemana(tela, voltar);
  $('#nova-diag').onclick = () => telaEntradaDiag(tela, voltar);
  $('#sai').onclick = voltar;
  scrollTo(0, 0); focarTitulo(tela);
}
