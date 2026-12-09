// Mosaico Alostase · frequência cardíaca no esforço (ficha 10). Recuperação pós-exercício em duas fases (τ 0,75 e 18 min; modelagem didática; ver fcPosExercicio e ANDAMENTO.md).
// FCmáx de Tanaka 2001 (lido); %FC de reserva ≈ %VO2 de reserva (Swain, resumo); repouso de Speed 2023.
import { P } from './parametros.js';

/** FCmáx esperada por idade e hábito ('geral' | 'sedentario' | 'ativo' | 'treinado'). */
export function fcMax(idade, grupo = 'geral') {
  const e = P.treino.fcMax[grupo];
  if (!e || e.a === undefined) throw new Error(`grupo desconhecido: ${grupo}`);
  return e.a - e.b * idade;
}

/** Fração da reserva de VO2 a partir da fração do VO2máx (0 a 1), dado o VO2máx em ml/kg/min. */
export function fracaoReservaVO2(fracVO2max, vo2max, vo2repouso = P.treino.vo2Repouso.valor) {
  return Math.max(0, Math.min(1, (fracVO2max * vo2max - vo2repouso) / (vo2max - vo2repouso)));
}

/**
 * Frequência cardíaca no esforço estável, pela reserva: FCrep + fração × (FCmáx − FCrep).
 * Devolve o valor esperado e a faixa de um desvio-padrão da FCmáx individual (10 bpm), que se
 * propaga na fração da reserva. Vale para adultos saudáveis não fumantes (limite de Tanaka).
 * @param {{idade:number, grupo?:string, fcRepouso?:number, fracReserva:number}} o
 */
export function frequenciaNoEsforco({ idade, grupo = 'geral', fcRepouso = P.treino.repousoDiurno.valor, fracReserva }) {
  const max = fcMax(idade, grupo), dp = P.treino.fcMax.dpIndividual.valor;
  const f = Math.max(0, Math.min(1, fracReserva));
  const valor = fcRepouso + f * (max - fcRepouso);
  return { fcMax: +max.toFixed(1), valor: +valor.toFixed(1), faixa: [+(valor - f * dp).toFixed(1), +(valor + f * dp).toFixed(1)] };
}

// Banister: exemplo de ajuste em ciclistas (parâmetros publicados, arXiv:2505.20859).
// A unidade de carga abaixo é didática e difere da métrica do estudo.
const RETENCAO_APTIDAO = Math.exp(-1 / 38);
const RETENCAO_FADIGA = Math.exp(-1 / 1.9);

export function atualizarTreino({ aptidaoTreino, fadigaTreino }, sessoes) {
  const carga = sessoes.reduce((total, sessao) => total + (sessao.duracao / 30) * (sessao.intensidade / 40), 0);
  const aptidao = aptidaoTreino * RETENCAO_APTIDAO + 0.048 * carga;
  const fadiga = fadigaTreino * RETENCAO_FADIGA + 0.117 * carga;
  return { aptidaoTreino: aptidao, fadigaTreino: fadiga, saldoTreino: aptidao - fadiga };
}


/** Recuperação da FC depois do esforço em DUAS fases (soma de dois exponenciais até a FC de repouso).
 *  Grandeza: queda da frequência cardíaca depois do esforço, não meia-vida de hormônio. O 1,8 min de Keenan e
 *  colegas (2019, PMC6620575) é a meia-vida rápida de eliminação de glicose, insulina e glucagon no sangue: outra
 *  grandeza, por isso não foi usado aqui.
 *  Forma: fase rápida (reativação vagal) e fase lenta (retirada simpática e restauração do volume sistólico),
 *  como em Imai e colegas, 1994 (JACC 24:1529, PMID 7930286) e Pierpont/Perini; a fase vagal tem constante de
 *  44 ± 37 s no ajuste de duas constantes de Am J Cardiol 2004 (fonte: resumo).
 *  Constantes (EXTRAPOLAÇÃO PEDAGÓGICA, ajustadas a dois alvos lidos; a fração FRACAO_FASE_RAPIDA e a fase lenta
 *  não saem de nenhum artigo):
 *    τ rápido = 0,75 min (≈ 45 s, vagal, resumo de Am J Cardiol 2004);
 *    HRR1 ≈ 32 bpm após esforço a 80% do VO2máx no perfil padrão (21 anos, FC de repouso 54,5), dentro de 29 ± 5 bpm
 *      (ficha 10, recuperação normal; ≤ 12 bpm = recuperação lenta, Cole e colegas, 1999, NEJM 341:1351, PMID 10536127);
 *    queda de ≈ 55 bpm aos 5 min, na faixa de 47 a 57 bpm medida em 10 jovens após 30 min de bicicleta a intensidade
 *      moderada e alta com 5 min de recuperação parada (Ann Noninvasive Electrocardiol 2017, PMC6931845, resumo).
 *    Isso dá τ lento = 18 min e 36% da amplitude na fase rápida.
 *  O modelo anterior, de um só exponencial com τ = 2,8 min, dava ≈ 90 bpm de queda aos 5 min (≈ 35 bpm a mais que o
 *  medido). Continua sem separar esforço máximo de submáximo: a recuperação real depende da intensidade. */
export const TAU_RAPIDO_FC_MIN = 0.75;
export const TAU_LENTO_FC_MIN = 18;
export const FRACAO_FASE_RAPIDA_FC = 0.36;

/** Pontos da recuperação ao parar o exercício (recuperação passiva: a pessoa para e fica parada).
 *  A rotina não distingue recuperação ativa de passiva. Com pedalada leve depois do esforço, a queda da FC nos
 *  primeiros minutos foi quase igual à da recuperação parada (Takahashi e Miyamoto, 1998, Eur J Appl Physiol
 *  77:305, PMID 9562358; 5 homens, 68% do VO2máx), por isso o motor não muda a curva. HRR1 = queda no 1º minuto; ≤ 12 bpm é
 *  recuperação lenta (Cole e colegas, 1999). */
export function recuperacaoFC({ fcPico, fcRepouso, minutos = [0, 1, 2, 5] }) {
  const pontos = minutos.map((min) => ({ min, fc: fcPosExercicio({ fcPico, fcRepouso, minutosApos: min }) }));
  const hrr1 = +(fcPico - fcPosExercicio({ fcPico, fcRepouso, minutosApos: 1 })).toFixed(1);
  return { pontos, hrr1, lenta: hrr1 <= 12, tipo: 'passiva' };
}

/** Fração da elevação da FC que ainda resta t minutos depois de parar (1 em t = 0; duas fases, constantes acima). */
export function fatorRecuperacaoFC(minutosApos) {
  return FRACAO_FASE_RAPIDA_FC * Math.exp(-minutosApos / TAU_RAPIDO_FC_MIN) + (1 - FRACAO_FASE_RAPIDA_FC) * Math.exp(-minutosApos / TAU_LENTO_FC_MIN);
}

/** Recuperação da FC após o esforço (modelagem didática em duas fases; constantes acima). */
export function fcPosExercicio({ fcPico, fcRepouso, minutosApos }) {
  const f = fatorRecuperacaoFC(minutosApos);
  return +(fcRepouso + (fcPico - fcRepouso) * f).toFixed(1);
}
