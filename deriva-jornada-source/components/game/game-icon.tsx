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
  | 'fn-capitao'
  | 'fn-remo'
  | 'fn-navegacao'
  | 'fn-casco'
  | 'fn-provisoes'
  | 'ev-chuva'
  | 'ev-recife'
  | 'ev-tempestade'
  | 'ev-fissura'
  | 'ev-luz'
  | 'ev-barco'
  | 'ev-barco-perigo'
  | 'ilha-oasis'
  | 'ilha-recomeco'
  | 'ilha-farol-3d'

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
  comando: 'fn-capitao',
  remo: 'fn-remo',
  navegacao: 'fn-navegacao',
  casco: 'fn-casco',
  provisoes: 'fn-provisoes',
}

/** Ícone de cena da folha de decisão: só objetos do mundo, nunca algo que sugira a escolha. */
export const OPP_ICON: Record<string, IconName> = {
  'ilha-chuva': 'ev-chuva',
  'mar1-recife': 'ev-recife',
  'mar1-vela': 'ev-barco',
  'mar1-neblina': 'luneta',
  'mar2-sinais': 'ev-luz',
  'mar2-noite': 'ev-luz',
  't6-tempestade': 'ev-tempestade',
  't2-fissura': 'ev-fissura',
  't2b-fissura': 'ev-fissura',
  'ilha-carta': 'mapa-sepia',
  'ilha-trilha': 'cesto',
  'ilha-bolhas': 'bote-remos',
  'farol-reforco': 'ilha-farol-3d',
  'farol-tontura': 'ilha-farol-3d',
}
