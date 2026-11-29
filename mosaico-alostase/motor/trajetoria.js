import { ajustarPressaoDaRotina, mediasPressao } from './pressao-desalinhamento.js?v=3';
import { acrescimoSistolicoRestricao, proximaCargaRestricao } from './restricao-sono.js?v=3';
import { efeitoEstresseSocial, resumirEstresseAoDormir, resumirEstressores } from './estresse.js?v=3';
import { atualizarTreino } from './treino.js?v=2';
// Motor contínuo da bancada integrada. Estado hídrico, excreção e pressão de sono atravessam a meia-noite.
import { BEBIDAS_BASE, CENARIOS_HIDRICOS, PASSO_INTEGRADO, SESSAO, simularHidratacao } from './bancada-hidrica.js?v=7';
import { INICIAL_ACLIMATACAO, atualizarAclimatacao } from './aclimatacao.js?v=2';
import { simularCardiovascular } from './cardiovascular.js?v=4';
import { hidratar, PARAMETROS_HIDRICOS } from './hidratacao.js';
import { cortisolBase, efeitoExercicioCortisol, efeitoRefeicaoGlicemia } from './motor.js';
import { P } from './parametros.js';
import { fatorNatriureseCircadiana, regularRim } from './renal.js?v=3';
import { agendaComPausa, agendaEscala, agendaLuzPlantao, agendaInicial, prepararAgenda, TIPOS_AGENDA } from './agenda.js?v=5';
import { emNoiteBiologica, faseEmPerfil, faseNoMinuto, passoFaseCircadiana, perfilDeFaseComLuz } from './fase-circadiana.js?v=2';

import { ESTADO_GLICEMICO_INICIAL, FIM_MADRUGADA_GLICEMIA, HORA_CAFE_GLICEMIA,
  MEIA_VIDA_GLICEMIA_H, MEIAS_VIDAS_GLICEMIA_H, agendaCompararLanche, agendaEscalaGlicemica, aucCafeEstimado, parcelasAucCafe, passoGlicemiaAcumulada, retencaoGlicemiaAcumulada } from './glicemia-rotinas.js?v=5';

export const HORIZONTES = [1, 2, 5, 7, 12, 28, 56, 90, 180, 365];
function agendaEstresseRepetido(intervaloMin) {
  return [...agendaInicial(), ...[840, 840 + intervaloMin].map((inicio) => ({ tipo: 'estresse', inicio, dias: [0] }))];
}

function agendaEstresseAntesDoSono(turno, intervaloMin) {
  const agenda = agendaInicial(turno);
  const sono = agenda.find((evento) => evento.tipo === 'dormir');
  return [...agenda, { tipo: 'estresse', inicio: sono.inicio - intervaloMin, dias: [turno ? 1 : 0] }];
}

function agendaRecuperacaoSono(restrita) {
  const uteis = [0, 1, 2, 3, 4];
  const agenda = agendaInicial().flatMap((evento) => {
    if (evento.tipo === 'dormir') return [];
    if (evento.tipo === 'trabalho') return [{ ...evento, dias: uteis }];
    return [{ ...evento, inicio: Math.max(480, evento.inicio) }];
  });
  const sono = restrita
    ? [{ tipo: 'dormir', inicio: 180, fim: 480, dias: uteis },
      { tipo: 'dormir', inicio: 0, fim: 480, dias: [5, 6] }]
    : [{ tipo: 'dormir', inicio: 0, fim: 480 }];
  return [...sono, ...agenda];
}

const SONO_REFERENCIA_RECUPERACAO_MIN = 480;
const MEIA_VIDA_PRESSAO_RECUPERACAO_DIAS = 2;

function agendaTurnoInvertido() {
  const inverter = (min) => (min + 720) % 1440;
  return agendaInicial().map((evento) => ({
    ...evento,
    inicio: inverter(evento.inicio),
    ...(evento.fim === undefined ? {} : { fim: inverter(evento.fim) }),
  }));
}

export const PERFIS_TRAJETORIA = Object.freeze({
  regular: { nome: 'Rotina sem sessão programada', treino: false, sonoCurto: false, ambiente: 'fresco' },
  treino: { nome: 'Três sessões semanais em ambiente fresco', treino: true, sonoCurto: false, ambiente: 'fresco' },
  calor: { nome: 'As mesmas sessões no calor', treino: true, sonoCurto: false, ambiente: 'calor' },
  adiada: { nome: 'No calor, com água 60 min depois', treino: true, sonoCurto: false, ambiente: 'adiada' },
  sono: { nome: 'Treino com cinco noites de 6 h', treino: true, sonoCurto: true, ambiente: 'fresco' },
  plantao: { nome: 'Trabalho noturno (22h–07h)', noite: { inicio: 1320, atividade: 'Plantão' }, ambiente: 'fresco' },
  lazer: { nome: 'Lazer noturno (23h–07h)', noite: { inicio: 1380, atividade: 'Lazer' }, ambiente: 'fresco' },
  turno: { nome: 'Turno noturno permanente (22h–07h, sono 08h–14h)', agenda: agendaInicial(true), ambiente: 'fresco' },
  escalaDia: { nome: 'Escala diurna · 5 jornadas por semana', agenda: agendaEscala('diurno'), faseParcial: true, ambiente: 'fresco' },
  escalaNoite: { nome: 'Escala noturna · sono diurno nas folgas', agenda: agendaEscala('noturno'), faseParcial: true, ambiente: 'fresco' },
  escalaFolgas: { nome: 'Escala noturna · retorna ao sono noturno nas folgas', agenda: agendaEscala('folgas'), faseParcial: true, ambiente: 'fresco' },
  luzSuave: { nome: 'Plantão · luz de 100 lux', agenda: agendaLuzPlantao(100), ambiente: 'fresco' },
  luzIntensa: { nome: 'Plantão · luz de 2.500 lux', agenda: agendaLuzPlantao(2500), ambiente: 'fresco' },
  pausaControle: { nome: 'Plantão · jornada de controle', agenda: agendaComPausa(), ambiente: 'fresco' },
  pausaBiofeedback: { nome: 'Plantão · pausa de biofeedback', agenda: agendaComPausa('biofeedback'), ambiente: 'fresco' },
  pausaMeditacao: { nome: 'Plantão · pausa de meditação', agenda: agendaComPausa('meditacao'), ambiente: 'fresco' },
  pausaOracao: { nome: 'Plantão · pausa de oração', agenda: agendaComPausa('oracao'), ambiente: 'fresco' },
  aclimaFresco: { nome: 'Aclimatação · treino no fresco', aclimatacao: true, ambiente: 'aclimaFresco', termico: true },
  aclimaQuente: { nome: 'Aclimatação · treino no calor', aclimatacao: true, ambiente: 'arUmido', termico: true },
  arSeco: { nome: 'Caminhada a 31 °C · ar seco (25%)', treino: true, ambiente: 'arSeco', termico: true },
  arUmido: { nome: 'Caminhada a 31 °C · ar úmido (75%)', treino: true, ambiente: 'arUmido', termico: true },
  carboAs19: { nome: 'Quatro plantões · lanche às 19h', agenda: agendaCompararLanche(0), ambiente: 'fresco' },
  carboAs0030: { nome: 'Quatro plantões · lanche às 00h30', agenda: agendaCompararLanche(10), ambiente: 'fresco' },
  glicemiaBloco: { nome: 'Quatro plantões seguidos por semana', agenda: agendaEscalaGlicemica(false), ambiente: 'fresco' },
  glicemiaDistribuida: { nome: 'Quatro plantões distribuídos na semana', agenda: agendaEscalaGlicemica(true), ambiente: 'fresco' },
  estresseControle: { nome: 'Dia de trabalho sem apresentação', agenda: agendaInicial(), ambiente: 'fresco' },
  estresseSocial: { nome: 'Dia de trabalho com apresentação às 15h', agenda: [...agendaInicial(),
    { tipo: 'estresse', inicio: 900, dias: [0] }], ambiente: 'fresco' },
  estresse30: { nome: 'Duas apresentações · intervalo de 30 min', agenda: agendaEstresseRepetido(30), ambiente: 'fresco' },
  estresse120: { nome: 'Duas apresentações · intervalo de 120 min', agenda: agendaEstresseRepetido(120), ambiente: 'fresco' },
  sonoNoturnoEstresseCedo: { nome: 'Sono às 23h · apresentação às 20h', agenda: agendaEstresseAntesDoSono(false, 180), ambiente: 'fresco' },
  sonoNoturnoEstresseTarde: { nome: 'Sono às 23h · apresentação às 22h30', agenda: agendaEstresseAntesDoSono(false, 30), ambiente: 'fresco' },
  sonoDiurnoEstresseCedo: { nome: 'Pós-plantão · sono às 08h · apresentação às 05h', agenda: agendaEstresseAntesDoSono(true, 180), ambiente: 'fresco' },
  sonoDiurnoEstresseTarde: { nome: 'Pós-plantão · sono às 08h · apresentação às 07h30', agenda: agendaEstresseAntesDoSono(true, 30), ambiente: 'fresco' },
  sonoOitoHoras: { nome: 'Oito horas de sono todos os dias', agenda: agendaRecuperacaoSono(false), ambiente: 'fresco' },
  sonoCurtoComFolgas: { nome: 'Cinco horas nos dias úteis · oito nas folgas', agenda: agendaRecuperacaoSono(true), ambiente: 'fresco' },
  sonoIgualDiurno: { nome: 'Jornada diurna · sono das 23h às 07h', agenda: agendaInicial(), ambiente: 'fresco' },
  sonoIgualNoturno: { nome: 'Jornada noturna · sono das 11h às 19h', agenda: agendaTurnoInvertido(), ambiente: 'fresco' },
  personalizada: { nome: 'Agenda personalizada', ambiente: 'fresco' },
});
const REFEICOES = Object.freeze([7.5, 13, 20].map((hora) => ({ hora, carboG: 50 })));
const MODULO_DIA = 1440;
const PASSOS_DIA = MODULO_DIA / PASSO_INTEGRADO;
const N_MESES = 10;

// Reimers et al. 2018: reduções médias de repouso 2,7–5,8 bpm após endurance.
// Meta de 4 bpm e meia-vida de 28 dias são aproximações para o perfil de três sessões semanais.
export const ADAPTACAO_FC = Object.freeze({ alvoBpm: 4, meiaVidaDias: 28 });

export function passoAdaptacaoFC(antes, treina) {
  const alvo = treina ? ADAPTACAO_FC.alvoBpm : 0;
  return alvo + (antes - alvo) * 2 ** (-1 / ADAPTACAO_FC.meiaVidaDias);
}

function plano(dia, perfil) {
  const semana = dia % 7;
  const dorme = perfil.sonoCurto && semana < 5 ? 60 : 1380;
  const treina = perfil.aclimatacao ? dia < 12 : perfil.treino && [0, 2, 4].includes(semana);
  const sessao = treina ? SESSAO : null;
  return { sono: [dorme, 420], sessao };
}

const FIM_NOITE = 420;
const INICIO_SONO_HABITUAL = 1380;
const SONO_DIURNO = [480, 720];

function agendaNoturna(dia, perfil, frequencia, recuperar) {
  const ocorre = (indice) => indice >= 0 && (frequencia === 'semanal' ? indice % 7 === 0 : indice === 0);
  const anterior = ocorre(dia - 1), atual = ocorre(dia);
  const janelasSono = [];
  if (!anterior) janelasSono.push([INICIO_SONO_HABITUAL - MODULO_DIA, FIM_NOITE]);
  if (anterior && recuperar) janelasSono.push(SONO_DIURNO);
  if (!atual) janelasSono.push([INICIO_SONO_HABITUAL, MODULO_DIA + FIM_NOITE]);
  const atividadeNaHora = (min) => ((anterior && min < FIM_NOITE) || (atual && min >= perfil.noite.inicio))
    ? perfil.noite.atividade : '';
  return { janelasSono, atividadeNaHora };
}

function atualizaSono(antes, dorme) {
  const { tauQuedaH, tauSubidaH } = P.pressaoSono;
  const h = PASSO_INTEGRADO / 60;
  return dorme ? antes * Math.exp(-h / tauQuedaH.valor) : 1 - (1 - antes) * Math.exp(-h / tauSubidaH.valor);
}

function refeicao(hora, m, diaAnterior) {
  return efeitoRefeicaoGlicemia(m, (hora - m.hora + (diaAnterior ? 24 : 0)) * 60);
}

function pulsoCortisol(hora, sessao, diaAnterior, faseH) {
  if (!sessao) return 0;
  const inicio = sessao.inicio / 60;
  return efeitoExercicioCortisol({ inicio, fim: inicio + sessao.duracao / 60, vo2: sessao.intensidade },
    (hora - inicio + (diaAnterior ? 24 : 0)) * 60, faseH);
}

function cardioDaAgenda(janelasSono, sessoes, fase) {
  const opcoes = { janelasSono, ...fase };
  const basal = simularCardiovascular(opcoes);
  if (!sessoes.length) return basal;
  const series = sessoes.map((exercicio) => ({
    exercicio, pontos: simularCardiovascular({ ...opcoes, exercicio, exercicioCalendario: true }),
  }));
  return basal.map((p, min) => {
    let fc = p.fc, sis = p.sis, intensidadeAtiva = 0;
    for (const serie of series) {
      const q = serie.pontos[min];
      fc += q.calculo.deltaFC;
      sis += q.calculo.deltaPAS;
      if (q.emEsforco) intensidadeAtiva = serie.exercicio.intensidade / 100;
    }
    return { ...p, fc, sis, intensidadeAtiva, emEsforco: intensidadeAtiva > 0, pam: p.dia + (sis - p.dia) / 3 };
  });
}

function ajustarFCBasal(pontos, queda) {
  return pontos.map((p) => {
    const { deltaFC, fcMax, fcBasal } = p.calculo;
    const fracaoReservaUsada = fcMax ? deltaFC / (fcMax - fcBasal) : 0;
    return { ...p, fc: p.fc - queda * (1 - fracaoReservaUsada) };
  });
}

function carboidratoAntesDoCafe(anteriores, atuais) {
  let carboTotal = 0, carboMadrugada = 0;
  for (const refeicao of anteriores) {
    if (refeicao.hora * 60 >= HORA_CAFE_GLICEMIA) carboTotal += refeicao.carboG;
  }
  for (const refeicao of atuais) {
    const min = refeicao.hora * 60;
    if (min < HORA_CAFE_GLICEMIA) carboTotal += refeicao.carboG;
    if (min < FIM_MADRUGADA_GLICEMIA) carboMadrugada += refeicao.carboG;
  }
  return { carboTotal, carboMadrugada, fracao: carboTotal ? carboMadrugada / carboTotal : 0 };
}

/** O mesmo horizonte compartilha o mesmo estado inicial, independentemente do número de dias exibido. */
export function simularTrajetoria(perfilId, dias, { detalharDia = -1, frequenciaNoturna = 'uma', sonoDiurno = false, eventos = null, faseParcial = null, modoFase = null, ritmoRenal = false, meiaVidaGlicemiaH = MEIA_VIDA_GLICEMIA_H } = {}) {
  if (!MEIAS_VIDAS_GLICEMIA_H.includes(meiaVidaGlicemiaH)) throw new RangeError('Escolha uma meia-vida glicêmica de 12, 24 ou 48 h.');
  if (!Object.hasOwn(PERFIS_TRAJETORIA, perfilId) || !Number.isInteger(dias) || dias < 1 || dias > 365) throw new RangeError('Escolha um cenário e um horizonte de 1 a 365 dias.');
  const perfil = PERFIS_TRAJETORIA[perfilId];
  const turnoInvertido = perfilId === 'sonoIgualNoturno';
  const compararTurnos = eventos === null && (turnoInvertido || perfilId === 'sonoIgualDiurno');
  const referenciaTurnos = compararTurnos && turnoInvertido ? simularTrajetoria('sonoIgualDiurno', dias, { modoFase, faseParcial, ritmoRenal }).dias : null;
  const calendario = perfilId === 'personalizada' || perfil.agenda ? prepararAgenda(eventos ?? perfil.agenda ?? agendaInicial()) : null;
  const modo = modoFase ?? (faseParcial === null ? (calendario?.temLuz ? 'luz' : perfil.faseParcial ? 'parcial' : 'fixa')
    : (faseParcial ? 'parcial' : 'fixa'));
  const modelarFase = Boolean(calendario && modo === 'parcial');
  const modelarLuz = Boolean(calendario && modo === 'luz');
  const saida = [];
  const baseCardio = new Map();
  let agua = hidratar(), temperatura, estadoAclima = INICIAL_ACLIMATACAO;
  let estadoTreino = { aptidaoTreino: 0, fadigaTreino: 0 };
  let pressaoSono = 0.5, quedaFC = 0, sessoesAnteriores = calendario?.dia(-1).sessoes ?? [], vigiliaMin = 0, faseH = 0;
  let leitura = [];
  const saldosSono = [];
  let refeicoesAnteriores = calendario?.dia(-1).refeicoes ?? REFEICOES;
  let sonoNaNoiteMin = 0, cargaSonoPA = 0;
  let glicemiaAcumulada = ESTADO_GLICEMICO_INICIAL, aucCafeInicial, parcelasIniciais;

  for (let dia = 0; dia < dias; dia++) {
    const agendaLivre = calendario?.dia(dia);
    const { sono, sessao } = plano(dia, perfil);
    const agenda = perfil.noite ? agendaNoturna(dia, perfil, frequenciaNoturna, sonoDiurno) : null;
    const janelasSono = agendaLivre?.janelasSono ?? agenda?.janelasSono;
    const sessoes = agendaLivre?.sessoes ?? (sessao ? [sessao] : []);
    const perfilFase = modelarLuz ? perfilDeFaseComLuz(faseH, agendaLivre.luxEm, PASSO_INTEGRADO) : null;
    const faseFinalH = perfilFase?.pontos.at(-1) ?? passoFaseCircadiana(faseH, janelasSono ?? [], modelarFase);
    const fase = { faseInicialH: faseH, faseFinalH, perfilFase };
    const faseEm = (min) => perfilFase ? faseEmPerfil(perfilFase, min) : faseNoMinuto(faseH, faseFinalH, min);
    const cache = agendaLivre ? `agenda:${dia % 7}` : JSON.stringify([sono, Boolean(sessao), janelasSono]);
    let base;
    if (faseH || faseFinalH || perfilFase) {
      base = cardioDaAgenda(janelasSono, agendaLivre.sessoesCardio, fase);
    } else {
      if (!baseCardio.has(cache)) baseCardio.set(cache, agendaLivre
        ? cardioDaAgenda(janelasSono, agendaLivre.sessoesCardio, fase)
        : simularCardiovascular({ sono, exercicio: sessao, janelasSono }));
      base = baseCardio.get(cache);
    }
    // O ganho no fim do dia passa a valer na manhã seguinte.
    const cardio = quedaFC ? ajustarFCBasal(base, quedaFC) : base;
    const testeComum = perfil.aclimatacao && (dia === 0 || dia === 11);
    const ambiente = CENARIOS_HIDRICOS[testeComum ? 'arUmido' : perfil.ambiente];
    // A reposição é a mesma nas duas rotinas e nos testes de comparação.
    const cenario = perfil.aclimatacao ? { ...ambiente, bebidaMl: 450 } : ambiente;
    // O cenário adia o evento de ingestão que cai no sono diurno até o horário de acordar.
    const primeiraVigilia = (min) => janelasSono?.find(([inicio, fim]) => min >= inicio && min < fim)?.[1] ?? min;
    const bebidas = agendaLivre?.bebidas ?? (agenda ? BEBIDAS_BASE.map(([min, a, s]) => [primeiraVigilia(min), a, s]) : BEBIDAS_BASE);
    const refeicoes = agendaLivre?.refeicoes ?? (agenda ? REFEICOES.map((m) => ({ ...m, hora: primeiraVigilia(m.hora * 60) / 60 })) : REFEICOES);
    const faseHidrica = simularHidratacao(cenario, { estado: agua, estadoTermico: temperatura, cardio, sessao, bebidas,
      aclimatacao: perfil.aclimatacao ? estadoAclima : null,
      fatorNatriureseNoMinuto: ritmoRenal && compararTurnos ? (min) => fatorNatriureseCircadiana(min, faseEm(min)) : undefined,
      guardarPontos: dia === detalharDia || compararTurnos, regular: regularRim, reposicaoAposSessao: !agendaLivre, limitarDominio: perfilId === 'personalizada' });
    agua = faseHidrica.estado;
    temperatura = faseHidrica.estadoTermico;
    const estressores = agendaLivre?.estressores ?? [];
    let areaCortisolEstresse = 0, picoCortisolEstresse = 0, picoPAEstresse = 0, picoFCEstresse = 0;
    let acrescimoSistolicoSonoMedia = 0, sodioUrinaSonoMg = 0;
    let picoGlicemia = 0, mediaCortisol = 0, pressaoAoAcordar = 0;
    let sonoMin = 0, vigiliaMaxMin = 0, atividadeNoturnaMin = 0, sonoDiurnoMin = 0, trabalhoNoturnoMin = 0, trabalhoMin = 0, noitesEmClaro = 0;
    let sonoForaFaseMin = 0, pausaMin = 0, biofeedbackMin = 0, luzLuxMin = 0;
    for (let i = 0; i < PASSOS_DIA; i++) {
      const min = i * PASSO_INTEGRADO, hora = min / 60;
      const faseAtual = faseEm(min);
      const luzLux = agendaLivre?.luxEm(min) ?? 0;
      luzLuxMin += luzLux * PASSO_INTEGRADO;
      if (min === FIM_NOITE) {
        pressaoAoAcordar = pressaoSono;
        noitesEmClaro = Number(dia > 0 && !sonoNaNoiteMin);
        sonoNaNoiteMin = 0;
      }
      const { dormindo } = cardio[min];
      const tipoAgenda = agendaLivre?.atividadeEm(min);
      const pausa = agendaLivre?.pausaEm(min);
      const nomeAtividade = agenda?.atividadeNaHora(min) || TIPOS_AGENDA[tipoAgenda] || '';
      const estresseAtivo = agendaLivre?.estresseEm(min);
      const atividade = estresseAtivo ? TIPOS_AGENDA.estresse : pausa ? TIPOS_AGENDA[pausa.tipo] : nomeAtividade;
      if (pausa) pausaMin += PASSO_INTEGRADO;
      if (pausa?.tipo === 'biofeedback') biofeedbackMin += PASSO_INTEGRADO;
      if (tipoAgenda === 'trabalho' || nomeAtividade === 'Plantão') trabalhoMin += PASSO_INTEGRADO;
      const madrugada = min < FIM_NOITE || min >= 1320;
      if (atividade && madrugada) atividadeNoturnaMin += PASSO_INTEGRADO;
      if ((tipoAgenda === 'trabalho' || nomeAtividade === 'Plantão') && madrugada) trabalhoNoturnoMin += PASSO_INTEGRADO;
      if (dormindo) {
        sonoMin += PASSO_INTEGRADO;
        if (compararTurnos) sodioUrinaSonoMg += faseHidrica.pontos[i].sodioUrinaMg;
        if (!emNoiteBiologica(min, faseAtual)) sonoForaFaseMin += PASSO_INTEGRADO;
        if (min < FIM_NOITE || min >= INICIO_SONO_HABITUAL) sonoNaNoiteMin += PASSO_INTEGRADO;
        if (min >= 420 && min < 1320) sonoDiurnoMin += PASSO_INTEGRADO;
        vigiliaMin = 0;
      }
      const subida = refeicoes.reduce((soma, m) => soma + refeicao(hora, m, false), 0)
        + refeicoesAnteriores.reduce((soma, m) => soma + refeicao(hora, m, true), 0);
      const glicemia = P.glicemia.base.valor + Math.min(subida, P.glicemia.subidaMax.valor);
      const cortisolBasal = cortisolBase(hora - faseAtual);
      const cortisolExercicio = sessoes.reduce((soma, j) => soma + pulsoCortisol(hora, j, false, faseAtual), 0)
        + sessoesAnteriores.reduce((soma, j) => soma + pulsoCortisol(hora, j, true, faseAtual), 0);
      const cortisol = cortisolBasal + cortisolExercicio;
      const acrescimoSistolicoSono = acrescimoSistolicoRestricao(cargaSonoPA, cardio[min].calculo.peso);
      acrescimoSistolicoSonoMedia += acrescimoSistolicoSono / PASSOS_DIA;
      const estresse = efeitoEstresseSocial(estressores, min);
      const salivaSeguinte = efeitoEstresseSocial(estressores, min + PASSO_INTEGRADO).saliva;
      areaCortisolEstresse += (estresse.saliva + salivaSeguinte) * PASSO_INTEGRADO / 2;
      picoCortisolEstresse = Math.max(picoCortisolEstresse, estresse.saliva);
      picoPAEstresse = Math.max(picoPAEstresse, estresse.sis);
      picoFCEstresse = Math.max(picoFCEstresse, estresse.fc);
      picoGlicemia = Math.max(picoGlicemia, glicemia);
      mediaCortisol += cortisol / PASSOS_DIA;
      if (dia === detalharDia) {
        const ponto = faseHidrica.pontos[i];
        leitura.push({
          ...ponto, natriureseMmolH: ponto.renal.sodioUrinaMgHora / PARAMETROS_HIDRICOS.mgPorMmolSodio, sisComDesalinhamento: ponto.sis, diaComDesalinhamento: ponto.dia, acrescimoSistolicoSono, sisComRestricaoSono: ponto.sis + acrescimoSistolicoSono,
          cortisolEstresseSaliva: estresse.saliva, cortisolEstresseEvento: estresse.salivaEvento,
          cortisolEstresseResidual: estresse.salivaResidual, fcEstresseDelta: estresse.fc, sisEstresseDelta: estresse.sis, diaEstresseDelta: estresse.dia,
          fcComEstresse: ponto.fc + estresse.fc, sisComEstresse: ponto.sis + estresse.sis, diaComEstresse: ponto.dia + estresse.dia, glicemia, cortisol, cortisolBasal, cortisolExercicio, pressaoSono, dormindo, atividade, vigiliaContinua: vigiliaMin / 60,
          faseCircadianaH: faseAtual, luzLux, ritmoOrientado: pausa?.tipo === 'biofeedback' ? pausa.ritmo ?? 6 : 0,
        });
      }
      if (!dormindo) vigiliaMin += PASSO_INTEGRADO;
      if (perfilId === 'personalizada' && vigiliaMin > 48 * 60) {
        throw new RangeError('A agenda ultrapassa 48 h seguidas em vigília. Inclua sono ou escolha um horizonte menor.');
      }
      vigiliaMaxMin = Math.max(vigiliaMaxMin, vigiliaMin);
      pressaoSono = atualizaSono(pressaoSono, dormindo);
    }
    let minutosAcordado = 0;
    for (let min = 0; min < FIM_MADRUGADA_GLICEMIA; min += PASSO_INTEGRADO) {
      if (!cardio[min].dormindo) minutosAcordado += PASSO_INTEGRADO;
    }
    const carbo = carboidratoAntesDoCafe(refeicoesAnteriores, refeicoes);
    glicemiaAcumulada = passoGlicemiaAcumulada(glicemiaAcumulada, minutosAcordado, carbo.fracao, meiaVidaGlicemiaH);
    const aucCafe = aucCafeEstimado(glicemiaAcumulada);
    aucCafeInicial ??= aucCafe;
    const deltaAucCafe = aucCafe - aucCafeInicial;
    const parcelas = parcelasAucCafe(glicemiaAcumulada);
    parcelasIniciais ??= parcelas;
    const contaGlicemia = {
      vigiliaMin: minutosAcordado,
      carboMadrugadaG: carbo.carboMadrugada,
      carbo24hG: carbo.carboTotal,
      carboMadrugadaPct: carbo.fracao * 100,
      retencaoPct: dia > 0 ? retencaoGlicemiaAcumulada(minutosAcordado, meiaVidaGlicemiaH) * 100 : null,
      deltaVigilia: parcelas.vigilia - parcelasIniciais.vigilia,
      deltaAlimentacao: parcelas.alimentacao - parcelasIniciais.alimentacao,
      deltaDiaAnterior: dia > 0 ? deltaAucCafe - saida[dia - 1].deltaAucCafe : null,
    };
    const horasSono = sonoMin / 60;
    saldosSono.push(24 - horasSono - P.dividaSono.vigiliaCriticaH.valor);
    const saldoSono7d = Math.max(0, saldosSono.slice(-7).reduce((a, b) => a + b, 0));
    estadoTreino = atualizarTreino(estadoTreino, sessoes);
    // O sono do dia modifica a carga disponível para o dia seguinte.
    cargaSonoPA = proximaCargaRestricao(cargaSonoPA, sonoMin, MEIA_VIDA_PRESSAO_RECUPERACAO_DIAS, SONO_REFERENCIA_RECUPERACAO_MIN);
    const respostasEstresse = resumirEstressores(estressores);
    let pressaoTurno;
    if (compararTurnos) {
      const amostras = faseHidrica.pontos.map((p, i) => ({ sis: p.sis, dia: p.dia, dormindo: cardio[i * PASSO_INTEGRADO].dormindo }));
      const semAjuste = mediasPressao(amostras);
      const fracaoForaDaFase = sonoForaFaseMin / sonoMin;
      const ajustadas = turnoInvertido
        ? ajustarPressaoDaRotina(amostras, fracaoForaDaFase, 0, referenciaTurnos[dia].pressaoTurno.semAjuste)
        : amostras;
      pressaoTurno = { semAjuste, ...(turnoInvertido ? mediasPressao(ajustadas) : semAjuste) };
      if (dia === detalharDia) {
        leitura.forEach((ponto, i) => {
          ponto.sisComDesalinhamento = ajustadas[i].sis;
          ponto.diaComDesalinhamento = ajustadas[i].dia;
        });
      }
    }
    const { sodioMg, sodioUrinaMg, sodioSuorMg } = faseHidrica.totais;
    const { mgPorMmolSodio } = PARAMETROS_HIDRICOS;
    saida.push({
      ...estadoTreino,
      sodioUrinaDiaMmol: sodioUrinaMg / mgPorMmolSodio,
      saldoSodioDiaMmol: (sodioMg - sodioUrinaMg - sodioSuorMg) / mgPorMmolSodio,
      ...(compararTurnos ? { sodioUrinaSonoMmol: sodioUrinaSonoMg / mgPorMmolSodio, sodioIngeridoMmol: sodioMg / mgPorMmolSodio } : {}),
      estressoresDia: respostasEstresse.length, respostasEstresse,
      acrescimoSistolicoSonoMedia, cargaSonoPA: 100 * cargaSonoPA,
      estresseAoDormir: resumirEstresseAoDormir(estressores, janelasSono ?? []),
      areaCortisolEstresse, picoCortisolEstresse, picoPAEstresse, picoFCEstresse,
      ...(pressaoTurno ? { pressaoTurno } : {}),
      dia: dia + 1, horasSono, saldoSono7d, pressaoAoAcordar, quedaFC, picoGlicemia, deltaAucCafe, contaGlicemia, mediaCortisol,
      vigiliaMaxH: vigiliaMaxMin / 60, atividadeNoturnaH: atividadeNoturnaMin / 60,
      sonoDiurnoH: sonoDiurnoMin / 60, trabalhoNoturnoH: trabalhoNoturnoMin / 60, trabalhoH: trabalhoMin / 60, noitesEmClaro,
      faseCircadianaH: faseFinalH, sonoForaFaseH: sonoForaFaseMin / 60, pausaMin, biofeedbackMin, luzLuxH: luzLuxMin / 60,
      ureseL: faseHidrica.totais.urinaL, suorL: faseHidrica.totais.suorL, treinoMin: sessoes.reduce((soma, e) => soma + e.duracao, 0),
      ...faseHidrica.resumo,
      ...(perfil.aclimatacao ? { indiceAclima: 100 * estadoAclima.cardiovascular, indiceSuorAclima: 100 * estadoAclima.suor } : {}),
    });
    // Os dois testes de comparação ficam fora da contagem das dez exposições do cenário.
    if (perfil.aclimatacao && !testeComum) estadoAclima = atualizarAclimatacao(estadoAclima, faseHidrica.resumo.tempoCalorMin);
    faseH = faseFinalH;
    refeicoesAnteriores = refeicoes;
    sessoesAnteriores = sessoes;
    quedaFC = passoAdaptacaoFC(quedaFC, perfil.treino);
  }

  return { dias: saida, leitura, estadoFinal: { agua, pressaoSono, quedaFC, faseCircadianaH: faseH, glicemiaAcumulada } };
}

export function agruparTrajetoria(dias) {
  const periodos = [];
  const limite = dias.length;
  function adicionar(inicio, fim, nome, nomeCurto) {
    if (inicio >= limite) return;
    const ate = Math.min(fim, limite);
    const trecho = dias.slice(inicio, ate);
    const tipico = trecho[trecho.length - 1];
    const media = (chave) => trecho.reduce((s, p) => s + p[chave], 0) / trecho.length;
    periodos.push({
      ...tipico, inicio: inicio + 1, fim: ate, nome, nomeCurto, parcial: ate < fim,
      acrescimoSistolicoSonoMedia: media('acrescimoSistolicoSonoMedia'),
      sodioUrinaDiaMmol: media('sodioUrinaDiaMmol'), saldoSodioDiaMmol: media('saldoSodioDiaMmol'),
      horasSono: media('horasSono'), fcMedia: media('fcMedia'), pamMedia: media('pamMedia'),
      ureseL: media('ureseL'), suorL: media('suorL'),
      picoGlicemia: Math.max(...trecho.map((p) => p.picoGlicemia)),
      maxOsm: Math.max(...trecho.map((p) => p.maxOsm)),
      mediaCortisol: media('mediaCortisol'), minPlasma: Math.min(...trecho.map((p) => p.minPlasma)),
      estressoresDia: trecho.reduce((s, p) => s + p.estressoresDia, 0),
      areaCortisolEstresse: trecho.reduce((s, p) => s + p.areaCortisolEstresse, 0),
      picoCortisolEstresse: Math.max(...trecho.map((p) => p.picoCortisolEstresse)),
      picoPAEstresse: Math.max(...trecho.map((p) => p.picoPAEstresse)),
      picoFCEstresse: Math.max(...trecho.map((p) => p.picoFCEstresse)),
      treinoMin: trecho.reduce((s, p) => s + p.treinoMin, 0),
      vigiliaMaxH: Math.max(...trecho.map((p) => p.vigiliaMaxH)),
      atividadeNoturnaH: trecho.reduce((s, p) => s + p.atividadeNoturnaH, 0),
      sonoDiurnoH: media('sonoDiurnoH'), trabalhoNoturnoH: trecho.reduce((s, p) => s + p.trabalhoNoturnoH, 0),
      noitesEmClaro: trecho.reduce((s, p) => s + p.noitesEmClaro, 0),
      trabalhoH: trecho.reduce((s, p) => s + p.trabalhoH, 0), sonoForaFaseH: media('sonoForaFaseH'),
      pausaMin: trecho.reduce((s, p) => s + p.pausaMin, 0), biofeedbackMin: trecho.reduce((s, p) => s + p.biofeedbackMin, 0),
      luzLuxH: trecho.reduce((s, p) => s + p.luzLuxH, 0),
      ...(tipico.picoCentralC === undefined ? {} : {
        picoCentralC: Math.max(...trecho.map((p) => p.picoCentralC)),
        suorEvaporadoL: media('suorEvaporadoL'),
        tempoCalorMin: trecho.reduce((s, p) => s + p.tempoCalorMin, 0),
        calorSessaoKJ: trecho.reduce((s, p) => s + p.calorSessaoKJ, 0),
      }),
    });
  }
  for (let i = 0; i < 7; i++) adicionar(i, i + 1, `Dia ${i + 1}`, `D${i + 1}`);
  for (let s = 1; s < 8; s++) adicionar(s * 7, (s + 1) * 7, `Semana ${s + 1}`, `S${s + 1}`);
  for (let m = 0; m < N_MESES; m++) {
    const fronteira = (i) => 56 + Math.round((365 - 56) * i / N_MESES);
    adicionar(fronteira(m), fronteira(m + 1), `Mês ${m + 3}`, `M${m + 3}`);
  }
  return periodos;
}
