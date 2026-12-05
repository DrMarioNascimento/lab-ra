import type { CharId } from './types'

interface Visto {
  mode?: string
  captain?: CharId | null
  crew: Record<string, { post?: string | null }>
}

/**
 * Quem enxerga as barras de quem. No solo, tudo. Na tripulação cada jogador vê as próprias;
 * o capitão e quem cuida de Provisões e cuidado enxergam as de todo mundo.
 */
export function verBarras(state: Visto, id: CharId, meu?: CharId | null) {
  if (state.mode !== 'grupo') return true
  const quem = meu ?? state.captain
  if (!quem) return false
  if (id === quem) return true
  return quem === state.captain || state.crew[quem]?.post === 'provisoes'
}

/** Casco e água no barco: só o capitão e quem cuida do Casco enxergam. */
export function verCasco(state: Visto, meu?: CharId | null) {
  if (state.mode !== 'grupo') return true
  const quem = meu ?? state.captain
  return !!quem && (quem === state.captain || state.crew[quem]?.post === 'casco')
}

/** Estoque de água, ração e madeira: só o capitão e quem cuida de Provisões e cuidado enxergam. */
export function verEstoque(state: Visto, meu?: CharId | null) {
  if (state.mode !== 'grupo') return true
  const quem = meu ?? state.captain
  return !!quem && (quem === state.captain || state.crew[quem]?.post === 'provisoes')
}

const CASCO_NUM = /(casco[^.\n]*\d|\d[^.\n]*de água a bordo|água a bordo|água no barco)/i
const ESTOQUE_NUM = /((estoque|reserva|madeira|rações|ração|carga)[^.\n]*\d)/i

/** Linha de lista (informações, relatório, diário) que mostra número de casco ou de estoque a quem não enxerga. */
export function linhaVisivel(linha: string, state: Visto, meu?: CharId | null) {
  if (CASCO_NUM.test(linha) && !verCasco(state, meu)) return false
  if (ESTOQUE_NUM.test(linha) && !verEstoque(state, meu)) return false
  return true
}

/** Texto corrido de cena: tira os números que a pessoa não enxerga, sem quebrar a frase. */
export function textoVisivel(texto: string, state: Visto, meu?: CharId | null) {
  if (verCasco(state, meu)) return texto
  return texto
    .replace(/O casco está em [\d.,]+, há [\d.,]+ de água a bordo e/g, 'Quem cuida do casco sabe como ele está, e')
    .replace(/O casco está em [\d.,]+\./g, 'Quem cuida do casco sabe como ele está.')
}
