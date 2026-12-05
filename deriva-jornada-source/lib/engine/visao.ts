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
