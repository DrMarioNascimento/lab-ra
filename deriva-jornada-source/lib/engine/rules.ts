import type { Crew, Post, Rhythm, Supplies, TaskId } from './types'

export const MAX_HOUR = 14
export const CAPACITY = 30
export const STORM_START_HOUR = 4
export const STORM_FORECAST = `Pode haver tempestade a partir da hora ${STORM_START_HOUR}, se o barco ainda estiver longe da costa.`

export const clamp = (n: number, min = 0, max = 100) => Math.min(max, Math.max(min, n))

export function clockLabel(hour: number) {
  const h = 6 + Math.floor(hour)
  return `${String(h).padStart(2, '0')}:00`
}

export function energyBand(energy: number) {
  if (energy >= 70) return { label: 'Disposto', factor: 1 }
  if (energy >= 40) return { label: 'Cansado', factor: 0.85 }
  if (energy >= 20) return { label: 'Esgotado', factor: 0.6 }
  return { label: 'Só tarefas leves', factor: 0.3 }
}

export function tensionBand(tension: number) {
  if (tension >= 80) return { label: 'Muito tenso', factor: 0.75, extra: 4 }
  if (tension >= 60) return { label: 'Tenso', factor: 0.9, extra: 2 }
  if (tension >= 30) return { label: 'Alerta', factor: 1, extra: 0 }
  return { label: 'Calmo', factor: 1, extra: 0 }
}

export function yieldFor(c: Pick<Crew, 'energy' | 'hydration' | 'food'> & { tension?: number }) {
  const base = energyBand(c.energy).factor
  const needy = c.hydration < 30 || c.food < 30 ? 0.8 : 1
  return base * needy * tensionBand(c.tension ?? 0).factor
}

const SUPPLY_LABELS = { water: 'Água potável', food: 'Rações', wood: 'Madeira' } satisfies Record<keyof Supplies, string>

export function formatSupplies(supplies: Partial<Supplies>, { omitZero = false } = {}) {
  return (['water', 'food', 'wood'] as const)
    .flatMap((kind) => {
      const amount = supplies[kind]
      return amount === undefined || (omitZero && amount === 0) ? [] : [`${SUPPLY_LABELS[kind]}: ${amount}`]
    })
    .join(' · ')
}

export function cargoWeight(s: Supplies) {
  return s.water + s.food + s.wood * 2
}

export function cargoMultiplier(weight: number): number | null {
  if (weight <= 20) return 1
  if (weight <= 25) return 1.1
  if (weight <= 30) return 1.25
  return null
}

export function tideAt(hour: number, leg: 1 | 2 = 1) {
  if (hour >= 12) return { label: 'Noite: corrente contrária', factor: 0.8, favorable: false }
  const from = leg === 2 ? 5 : 4
  const to = leg === 2 ? 8 : 9
  if (hour >= from && hour <= to) return { label: 'Maré a favor', factor: 1.1, favorable: true }
  return { label: 'Maré contrária', factor: 0.9, favorable: false }
}

export const RHYTHMS: Record<
  Rhythm,
  { label: string; advance: number; energy: number; hydration: number; hint: string }
> = {
  tranquilo: { label: 'Tranquilo', advance: 2, energy: 5, hydration: 3, hint: 'Menor gasto de energia' },
  constante: { label: 'Constante', advance: 3, energy: 8, hydration: 4, hint: 'Gasto intermediário de energia' },
  intenso: { label: 'Intenso', advance: 4, energy: 13, hydration: 6, hint: 'Maior gasto de energia' },
}

export const POSTS: Record<Post, { label: string; short: string; hint: string }> = {
  comando: { label: 'Capitão', short: 'Comando', hint: 'Dá as ordens, consulta e abre votações' },
  remo: { label: 'Remo', short: 'Remo', hint: 'Faz o barco avançar' },
  navegacao: { label: 'Navegação', short: 'Navegação', hint: 'Lê a carta e a luneta e conta ao grupo' },
  casco: { label: 'Casco', short: 'Casco', hint: 'Veda, esgota ou reforça' },
  provisoes: {
    label: 'Provisões e cuidado',
    short: 'Provisões',
    hint: 'Entrega água e comida, repousa e conversa com a tripulação',
  },
}

export const TECHNIQUES: Record<'longa' | 'curta', { label: string; advance: number; energy: number; hint: string }> = {
  longa: { label: 'Longa e econômica', advance: 0.95, energy: 0.85, hint: 'Avança um pouco menos e cansa menos' },
  curta: { label: 'Curta e rápida', advance: 1.05, energy: 1.2, hint: 'Avança um pouco mais e cansa mais' },
}

type Cur = 'favoravel' | 'lateral' | 'contraria' | 'nenhuma'

/** Correnteza por hora e rota. Quem lê é a Navegação; o remo decide como remar nela. */
export function currentAt(route: string | null, hourNo: number): Cur {
  const table: Record<string, Record<number, Cur>> = {
    recifes: { 2: 'lateral', 3: 'contraria', 4: 'favoravel' },
    externa: { 1: 'favoravel', 3: 'lateral', 4: 'contraria', 5: 'favoravel' },
    canal: { 2: 'lateral', 3: 'favoravel', 5: 'contraria' },
    aberta: { 1: 'lateral', 2: 'favoravel', 4: 'contraria', 5: 'contraria' },
  }
  return (route && table[route]?.[hourNo]) || 'nenhuma'
}

export const CURRENT_LABEL: Record<Cur, string> = {
  favoravel: 'a favor',
  lateral: 'de través',
  contraria: 'contra',
  nenhuma: 'sem correnteza',
}

export const CURRENT_FACTOR: Record<Cur, number> = { favoravel: 1.15, lateral: 1, contraria: 0.85, nenhuma: 1 }

export const TASK_TOOL: Partial<Record<TaskId, string>> = {
  'wood-near': 'machado',
  fish: 'vara',
  rebuild: 'ferramentas',
  'build-shelter': 'ferramentas',
  repair: 'ferramentas',
  reinforce: 'ferramentas',
}
