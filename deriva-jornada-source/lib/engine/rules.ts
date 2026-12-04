import type { Crew, GameMode, GameState, IslandId, Post, Rhythm, Supplies, TaskId } from './types'

export const MAX_HOUR = 14
export const CAPACITY = 30
export const STORM_START_HOUR = 4
export const STORM_FORECAST = `Pode haver tempestade a partir da hora ${STORM_START_HOUR}, se o barco ainda estiver longe da costa.`


/**
 * Perfis de parâmetros. O grupo usa o perfil leve (já tem a tensão de pessoas de verdade).
 * O solo é mais rígido: menos tempo de maré, sede e fome mais rápidas, mar mais forte.
 * Todos os números do rigor ficam aqui.
 */
export interface Profile {
  /** Multiplicador da queda de hidratação por hora. */
  thirst: number
  /** Multiplicador da queda de comida por hora. */
  hunger: number
  /** Horas a menos na janela de maré favorável. */
  tideShrink: number
  /** Fator da correnteza contrária e da favorável. */
  currentAgainst: number
  currentWith: number
  /** Multiplicador do gasto de energia remando. */
  rowing: number
  /** Estoque inicial. */
  supplies: Supplies
  /** Casco inicial. */
  hull: number
}

export const PROFILES: Record<GameMode, Profile> = {
  grupo: { thirst: 1, hunger: 1, tideShrink: 0, currentAgainst: 0.85, currentWith: 1.15, rowing: 1, supplies: { water: 3, food: 3, wood: 0 }, hull: 30 },
  solo: { thirst: 1.1, hunger: 1.1, tideShrink: 1, currentAgainst: 0.85, currentWith: 1.1, rowing: 1.05, supplies: { water: 3, food: 2, wood: 0 }, hull: 30 },
}

export const profileOf = (s: Pick<GameState, 'mode'>): Profile => PROFILES[s.mode ?? 'solo']

export type TaskResource = 'water' | 'food' | 'wood'
export interface Island {
  id: IslandId
  name: string
  short: string
  /** Frase de chegada, só fatos. */
  arrival: string
  /** Como a ilha aparece na tela da ilha. */
  summary: string
  icon: string
  /** Multiplicador do que as tarefas rendem. 0 = a tarefa não existe na ilha. */
  yield: Record<TaskResource, number>
  /** Se true, ninguém repousa de verdade sem abrigo construído. */
  noRest: boolean
  restNote: string
  /** Energia extra de cada hora de repouso. */
  restBonus: number
  /** Janela de maré favorável na ilha (hora inicial e final). */
  tide: [number, number]
  /** Sede extra por hora. */
  extraThirst: number
  /** Dano no casco ao sair da ilha. */
  hullOnLeave: number
  /** Névoa: o mapa da travessia não mostra a rota. */
  fog: boolean
  /** Só sorteada no solo. */
  soloOnly: boolean
}

export const ISLANDS: Record<IslandId, Island> = {
  farol: {
    id: 'farol', name: 'Ilha do Farol', short: 'Farol',
    arrival: 'O farol aparece apagado ao fundo da praia.',
    summary: 'O farol está apagado e o continente fica depois do canal. A maré a favor é curta e o estoque também.',
    icon: 'ilha-farol', yield: { water: 1, food: 1, wood: 1 }, noRest: false, restNote: '', restBonus: 0,
    tide: [5, 8], extraThirst: 0, hullOnLeave: 0, fog: false, soloOnly: false,
  },
  oasis: {
    id: 'oasis', name: 'Ilha do Oásis', short: 'Oásis',
    arrival: 'Há uma nascente sob as palmeiras e a água corre limpa até a praia.',
    summary: 'A água é farta e a comida é pouca. A maré a favor passa depressa e não espera ninguém.',
    icon: 'ilha-oasis', yield: { water: 2, food: 0.5, wood: 0.75 }, noRest: false, restNote: '', restBonus: 2,
    tide: [5, 6], extraThirst: -1, hullOnLeave: 0, fog: false, soloOnly: false,
  },
  recifes: {
    id: 'recifes', name: 'Ilha dos Recifes', short: 'Recifes',
    arrival: 'A praia é cercada de recifes baixos e as ondas batem na areia o tempo todo.',
    summary: 'Há muita madeira e peixe nos recifes. O mar bate na praia sem parar e sair arranha o casco.',
    icon: 'ev-recife', yield: { water: 0.7, food: 1.5, wood: 2 }, noRest: true,
    restNote: 'O mar bate na praia e ninguém repousa de verdade sem um abrigo.', restBonus: 0,
    tide: [5, 8], extraThirst: 0, hullOnLeave: 6, fog: false, soloOnly: false,
  },
  nevoa: {
    id: 'nevoa', name: 'Ilha da Névoa', short: 'Névoa',
    arrival: 'Uma névoa baixa cobre a praia e não se vê o fim da areia.',
    summary: 'Quase não há água e a névoa cobre o mar. O frio úmido impede o repouso sem abrigo.',
    icon: 'ilhota', yield: { water: 0.6, food: 1, wood: 1 }, noRest: true,
    restNote: 'O frio úmido atravessa a roupa e ninguém repousa de verdade sem um abrigo.', restBonus: 0,
    tide: [5, 8], extraThirst: 0, hullOnLeave: 0, fog: true, soloOnly: false,
  },
  deserta: {
    id: 'deserta', name: 'Ilha Deserta', short: 'Deserta',
    arrival: 'A areia é branca e rasa, sem árvore e sem rio.',
    summary: 'Só a comida é farta. Quase não há água ou madeira, e há uma única sombra, sob uma rocha. O sol não deixa repousar sem abrigo.',
    icon: 'ilhota', yield: { water: 0.6, food: 1.5, wood: 0.3 }, noRest: true,
    restNote: 'A areia seca e o vento não deixam ninguém repousar de verdade sem um abrigo.', restBonus: 0,
    tide: [5, 8], extraThirst: 1, hullOnLeave: 0, fog: false, soloOnly: true,
  },
}

export const islandOf = (s: Pick<GameState, 'island'>): Island => ISLANDS[s.island ?? 'farol']

const SEED_POOL: Record<GameMode, IslandId[]> = {
  solo: ['farol', 'oasis', 'recifes', 'nevoa', 'deserta'],
  grupo: ['farol', 'oasis', 'recifes', 'nevoa'],
}

/** Sorteia a ilha da segunda etapa a partir da semente. A primeira (Recomeço) é fixa. */
export function drawIsland(seed: number, mode: GameMode): IslandId {
  const pool = SEED_POOL[mode]
  let x = (seed >>> 0) || 1
  x ^= x << 13; x >>>= 0
  x ^= x >>> 17
  x ^= x << 5; x >>>= 0
  return pool[x % pool.length]
}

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

export function tideAt(hour: number, leg: 1 | 2 = 1, s?: Pick<GameState, 'mode' | 'island'>) {
  if (hour >= 12) return { label: 'Noite: corrente contrária', factor: 0.8, favorable: false }
  const shrink = s ? profileOf(s).tideShrink : 0
  const win = leg === 2 && s ? islandOf(s).tide : leg === 2 ? [5, 8] : [4, 9]
  const from = win[0]
  const to = Math.max(from, win[1] - shrink)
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
