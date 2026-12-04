import { STAGE_LABEL } from '@/lib/engine/data'
import type { StageId } from '@/lib/engine/types'

export const ENDING_STAGES: StageId[] = ['ilha1', 'travessia1', 'ilha2', 'travessia2']

export const ENDING_STAGE_TITLE: Record<StageId, string> = {
  ...STAGE_LABEL,
  travessia1: 'Travessia rumo à segunda ilha',
  travessia2: 'Travessia rumo ao continente',
}

export function endingStageTitle(stage: StageId, island?: string): string {
  const names: Record<string, string> = { farol: 'Ilha do Farol', oasis: 'Ilha do Oásis', recifes: 'Ilha dos Recifes', nevoa: 'Ilha da Névoa', deserta: 'Ilha Deserta' }
  const name = names[island ?? 'farol'] ?? 'segunda ilha'
  if (stage === 'ilha2') return name
  if (stage === 'travessia1') return `Travessia rumo à ${name}`
  return ENDING_STAGE_TITLE[stage]
}
