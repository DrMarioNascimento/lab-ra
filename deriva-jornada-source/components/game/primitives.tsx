import { cn } from '@/lib/utils'
import { CHARS } from '@/lib/engine/data'
import type { CharId } from '@/lib/engine/types'

type Tone = 'energy' | 'water' | 'food' | 'hull' | 'danger'

const TONE: Record<Tone, string> = {
  energy: 'bg-primary',
  water: 'bg-water',
  food: 'bg-accent',
  hull: 'bg-foreground/70',
  danger: 'bg-destructive',
}

export function Meter({
  label,
  value,
  tone,
  compact = false,
}: {
  label: string
  value: number
  tone: Tone
  compact?: boolean
}) {
  const pct = Math.max(0, Math.min(100, value))
  const reading = Math.round(pct)
  return (
    <span className="flex items-center gap-2">
      <span className={cn('text-muted-foreground shrink-0', compact ? 'w-14 text-xs' : 'w-24 text-sm')}>{label}</span>
      <span
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={reading}
        className="bg-muted h-2 min-w-0 flex-1 overflow-hidden rounded-full"
      >
        <span
          className={cn('block h-full rounded-full transition-all duration-500', TONE[tone])}
          style={{ width: `${pct}%` }}
        />
      </span>
      <span aria-hidden="true" className={cn('text-muted-foreground shrink-0 text-right tabular-nums', compact ? 'w-6 text-xs' : 'w-7 text-sm')}>{reading}</span>
    </span>
  )
}

export function Avatar({ id, size = 'md' }: { id: CharId; size?: 'sm' | 'md' | 'lg' }) {
  const dims = size === 'lg' ? 'size-14 text-2xl' : size === 'sm' ? 'size-8 text-sm' : 'size-11 text-lg'
  return (
    <span
      aria-hidden="true"
      className={cn(
        'border-primary/40 bg-secondary text-primary font-heading flex shrink-0 items-center justify-center rounded-full border font-semibold',
        dims,
      )}
    >
      {CHARS[id].name[0]}
    </span>
  )
}
