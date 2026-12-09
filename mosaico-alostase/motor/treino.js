// Mosaico Alostase · frequência cardíaca no esforço (ficha 10). Recuperação pós-exercício usa τ = 2,8 min (modelagem didática; ver fcPosExercicio e ANDAMENTO.md).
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


/** Constante de tempo (min) da recuperação da FC no modelo de um só exponencial até a FC de repouso.
 *  Grandeza: queda da frequência cardíaca depois do esforço (recuperação da FC), não meia-vida de hormônio.
 *  O valor 1,8 min de Keenan e colegas (2019, PMC6620575) é a meia-vida rápida de eliminação de glicose,
 *  insulina e glucagon no sangue: outra grandeza, por isso não foi usado aqui.
 *  Calibração (extrapolação declarada): a queda no 1º minuto (HRR1) é o número clínico lido na ficha 10,
 *  29 ± 5 bpm em pessoas com recuperação normal (≤ 12 bpm é anormal; Cole e colegas, 1999, NEJM 341:1351).
 *  Com o perfil padrão (21 anos, ativo, FC de repouso 55) depois de esforço a 80% do VO2máx (pico ≈ 162 bpm),
 *  τ = 2,8 min dá HRR1 ≈ 32 bpm, dentro da faixa; τ = 1,8 min daria ≈ 46 bpm, fora dela.
 *  Limite: a recuperação real é bifásica (fase vagal rápida nos primeiros 30 s e fase lenta simpática;
 *  Imai e colegas, 1994, JACC 24:1529). Um exponencial só, até o repouso, é simplificação didática. */
export const TAU_RECUPERACAO_FC_MIN = 2.8;

/** Pontos da recuperação ao parar o exercício (recuperação passiva: a pessoa para e fica parada).
 *  A rotina não distingue recuperação ativa de passiva. Com pedalada leve depois do esforço, a queda da FC nos
 *  primeiros minutos foi quase igual à da recuperação parada (Takahashi e Miyamoto, 1998, Eur J Appl Physiol
 *  77:305; 5 homens, 68% do VO2máx), por isso o motor não muda a curva. HRR1 = queda no 1º minuto; ≤ 12 bpm é
 *  recuperação lenta (Cole e colegas, 1999). */
export function recuperacaoFC({ fcPico, fcRepouso, minutos = [0, 1, 2, 5] }) {
  const pontos = minutos.map((min) => ({ min, fc: fcPosExercicio({ fcPico, fcRepouso, minutosApos: min }) }));
  const hrr1 = +(fcPico - fcPosExercicio({ fcPico, fcRepouso, minutosApos: 1 })).toFixed(1);
  return { pontos, hrr1, lenta: hrr1 <= 12, tipo: 'passiva' };
}

/** Recuperação da FC após o esforço (modelagem didática, τ = TAU_RECUPERACAO_FC_MIN). */
export function fcPosExercicio({ fcPico, fcRepouso, minutosApos }) {
  const tau = TAU_RECUPERACAO_FC_MIN;
  const f = Math.exp(-minutosApos / tau);
  return +(fcRepouso + (fcPico - fcRepouso) * f).toFixed(1);
}
