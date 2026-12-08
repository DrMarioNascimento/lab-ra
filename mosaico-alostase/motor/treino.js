// Mosaico Alostase · frequência cardíaca no esforço (ficha 10). Recuperação pós-exercício usa τ = 2,8 min (modelagem didática; ver ANDAMENTO.md).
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


/** Recuperação da FC após o esforço (modelagem didática).
 *  Retorna em direção ao repouso com tau aproximado de 1,5–2 min no início e mais lento depois.
 *  Não substitui dados de Degaute ou outros; é extrapolação para a leitura hora a hora. */
export function fcPosExercicio({ fcPico, fcRepouso, minutosApos }) {
  const tau = 2.8; // min (ajuste: recuperação inicial mais realista para esforço moderado)
  const f = Math.exp(-minutosApos / tau);
  return +(fcRepouso + (fcPico - fcRepouso) * f).toFixed(1);
}
