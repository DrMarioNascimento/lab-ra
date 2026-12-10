import { curvaResposta } from './respostas.js';

export const DURACAO_ESTRESSE = 15;
export const JANELA_ESTRESSE = 90;
export const JANELA_ESTRESSE_PRE_SONO = 180;
const curvaSaliva = curvaResposta('estresse');
const basalSaliva = curvaSaliva[0].valor;
/** Cortisol salivar antes do estressor (nmol/L; Liu e colegas, 2021, Figura 2). */
export const BASAL_SALIVA_ESTRESSE_NMOL_L = basalSaliva;

// Helminen e Scheer (2023), Tabela 2. O pico reúne os máximos durante fala/cálculo.
export const CARDIO_ESTRESSE = [
  { min: 0, rotulo: 'Basal', fc: 77.4, sis: 115.6, dia: 67.9 },
  { min: 5, rotulo: 'Preparação', fc: 76.8, sis: 122.7, dia: 74.7 },
  { min: 15, rotulo: 'Pico durante a tarefa', fc: 86.4, sis: 133.3, dia: 82.0 },
  { min: 25, rotulo: 'Recuperação · 10 min', fc: 75.8, sis: 119.6, dia: 71.4 },
  { min: 35, rotulo: 'Recuperação · 20 min', fc: 75.2, sis: 116.1, dia: 70.8 },
];
const basalCardio = CARDIO_ESTRESSE[0];
const cardio = [...CARDIO_ESTRESSE, { ...basalCardio, min: 50 }];

function respostaNoMinuto(min) {
  let saliva = 0;
  if (min < curvaSaliva.length) saliva = curvaSaliva[min].valor - basalSaliva;
  else saliva = (curvaSaliva.at(-1).valor - basalSaliva) * (JANELA_ESTRESSE - min) / (JANELA_ESTRESSE - curvaSaliva.length + 1);
  const depois = cardio.findIndex((ponto) => ponto.min >= min);
  if (depois < 1) return { saliva, fc: 0, sis: 0, dia: 0 };
  const a = cardio[depois - 1], b = cardio[depois];
  const fracao = (min - a.min) / (b.min - a.min);
  const delta = (k) => a[k] + (b[k] - a[k]) * fracao - basalCardio[k];
  return { saliva, fc: delta('fc'), sis: delta('sis'), dia: delta('dia') };
}
const PULSO = Array.from({ length: JANELA_ESTRESSE + 1 }, (_, min) => respostaNoMinuto(min));

const SEM_ESTRESSE = Object.freeze({ saliva: 0, salivaEvento: 0, salivaResidual: 0, fc: 0, sis: 0, dia: 0 });
export const MARCO_ESTRESSE_MIN = 35;

/** Perfil de atleta de elite diante do estresse psicossocial (Rimmele e colegas, 2009, Psychoneuroendocrinology
 *  34:190, PMID 18922645, texto completo lido): aumento médio absoluto do cortisol salivar no TSST de 15,69 nmol/L
 *  em homens não treinados, 14,15 em amadores e 9,08 em atletas de elite; só a elite difere dos não treinados
 *  (p = 0,03), o amador não. Basal igual. A área sob a curva e a recuperação não diferiram entre os grupos.
 *  EXTRAPOLAÇÃO PEDAGÓGICA: a razão 9,08 / 15,69 ≈ 0,58 entre os picos de aumento é aplicada à curva de Liu (2021),
 *  que vem de outro estressor e de outra amostra; o formato e a duração da curva ficam iguais.
 *  Perfil padrão (não treinado ou amador) = 1: a diferença do amador não foi significativa.
 *  Ficam sem número no modelo: a menor resposta da FC (elite e amador; Rimmele 2009) e a menor ansiedade. */
export const ESTRESSE_ELITE_NMOL_L = 9.08;
export const ESTRESSE_NAO_TREINADO_NMOL_L = 15.69;
export const FATOR_ATLETA_ESTRESSE = ESTRESSE_ELITE_NMOL_L / ESTRESSE_NAO_TREINADO_NMOL_L;

export function efeitoEstresseSocial(eventos, min) {
  if (!eventos.length) return SEM_ESTRESSE;
  const efeito = { ...SEM_ESTRESSE };
  let inicioMaisRecente = -Infinity;
  for (const { inicio, fator } of eventos) {
    const pulso = PULSO[min - inicio];
    if (!pulso) continue;
    const salivaDoEvento = pulso.saliva * (fator ?? 1);   // fator < 1: perfil de atleta de elite
    efeito.saliva += salivaDoEvento;
    if (inicio > inicioMaisRecente) {
      inicioMaisRecente = inicio;
      efeito.salivaEvento = salivaDoEvento;
    }
    efeito.fc += pulso.fc;
    efeito.sis += pulso.sis;
    efeito.dia += pulso.dia;
  }
  efeito.salivaResidual = efeito.saliva - efeito.salivaEvento;
  return efeito;
}

export function resumirEstresseAoDormir(eventos, janelasSono) {
  return janelasSono.flatMap(([inicio, fim]) => {
    if (inicio < 0) return [];
    const anteriores = eventos.filter((evento) => inicio - evento.inicio >= DURACAO_ESTRESSE
      && inicio - evento.inicio <= JANELA_ESTRESSE_PRE_SONO);
    if (!anteriores.length) return [];
    const intervaloMin = inicio - Math.max(...anteriores.map((evento) => evento.inicio));
    const noInicio = efeitoEstresseSocial(anteriores, inicio);
    const minutos = Math.min(60, fim - inicio);
    let areaSalivar = 0;
    let anterior = noInicio.saliva;
    for (let minuto = 1; minuto <= minutos; minuto++) {
      const atual = efeitoEstresseSocial(anteriores, inicio + minuto).saliva;
      areaSalivar += (anterior + atual) / 2;
      anterior = atual;
    }
    return [{ inicio, intervaloMin, minutos, areaSalivar, saliva: noInicio.saliva,
      deltaFc: noInicio.fc, deltaSis: noInicio.sis, deltaDia: noInicio.dia }];
  });
}

export function resumirEstressores(eventos) {
  const ordenados = [...eventos].sort((a, b) => a.inicio - b.inicio);
  return ordenados.flatMap((evento, indice) => {
    const { inicio } = evento;
    if (inicio < 0) return [];
    const anteriores = ordenados.slice(0, indice);
    const anterior = anteriores.at(-1);
    const marco = inicio + MARCO_ESTRESSE_MIN;
    const residualNoMarco = efeitoEstresseSocial(anteriores, marco).saliva;
    const eventoNoMarco = efeitoEstresseSocial([evento], marco).saliva;
    return [{
      inicio,
      intervaloMin: anterior ? inicio - anterior.inicio : null,
      residualNoInicio: efeitoEstresseSocial(anteriores, inicio).saliva,
      residualNoMarco,
      eventoNoMarco,
      somaNoMarco: residualNoMarco + eventoNoMarco,
    }];
  });
}

/** Cortisol na saliva acima do valor de antes do estressor, num minuto do dia.
 *  Unidade principal: nmol/L de cortisol salivar (unidade da fonte, Liu e colegas, 2021; ficha 06).
 *  Também em µg/dL (1 µg/dL = 27,59 nmol/L, ficha 01) e em % do basal salivar, como leitura secundária.
 *  É cortisol livre na saliva: não se soma nem se compara ao cortisol total do soro do resto do motor. */
export function cortisolSalivarEstresse(eventos, min) {
  const deltaNmolL = efeitoEstresseSocial(eventos, min).saliva;
  return { deltaNmolL, deltaUgDl: deltaNmolL / 27.59, pctDoBasal: 100 * deltaNmolL / BASAL_SALIVA_ESTRESSE_NMOL_L, basalNmolL: BASAL_SALIVA_ESTRESSE_NMOL_L };
}
