import { STAGE_LABEL } from '@/lib/engine/data'
import type { StageId } from '@/lib/engine/types'

export const ENDING_STAGES: StageId[] = ['ilha1', 'travessia1', 'ilha2', 'travessia2']

export const ENDING_STAGE_TITLE: Record<StageId, string> = {
  ...STAGE_LABEL,
  travessia1: `Travessia rumo à ${STAGE_LABEL.ilha2}`,
  travessia2: 'Travessia rumo ao continente',
}
