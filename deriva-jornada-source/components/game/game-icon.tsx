import Image from 'next/image'
import { cn } from '@/lib/utils'
import type { Post, TaskId } from '@/lib/engine/types'
import { asset } from '@/lib/asset'

export type IconName =
  | 'abrigo-cama'
  | 'abrigo-troncos'
  | 'agua-pote'
  | 'ampulheta'
  | 'ancora'
  | 'boia'
  | 'bote-pranchas'
  | 'bote-carregado'
  | 'bote-remos'
  | 'bussola'
  | 'cabana-ilha'
  | 'caixa-pedidos'
  | 'cantil'
  | 'casco-reforco'
  | 'cesto'
  | 'coco'
  | 'consulta'
  | 'fogueira'
  | 'ilha-farol'
  | 'ilhota'
  | 'luneta'
  | 'machado'
  | 'madeira'
  | 'mapa-ouro'
  | 'mapa-sepia'
  | 'naufragio'
  | 'pesca'
  | 'reparo'

/** Ilustração decorativa: o texto ao lado já nomeia o objeto. */
export function GameIcon({ name, size = 32, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <Image
      src={asset(`/icons/${name}.webp`)}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      className={cn('shrink-0 object-contain', className)}
    />
  )
}

export const TASK_ICON: Record<TaskId, IconName> = {
  'wood-near': 'machado',
  'wood-fallen': 'madeira',
  'food-near': 'cesto',
  'food-far': 'coco',
  'water-near': 'agua-pote',
  repair: 'reparo',
  reinforce: 'casco-reforco',
  rebuild: 'bote-pranchas',
  'build-shelter': 'abrigo-troncos',
  'build-fire': 'fogueira',
  fish: 'pesca',
  observe: 'luneta',
  rest: 'abrigo-cama',
}

export const POST_ICON: Record<Post, IconName> = {
  comando: 'ancora',
  remo: 'bote-remos',
  navegacao: 'bussola',
  casco: 'reparo',
  provisoes: 'cesto',
}
