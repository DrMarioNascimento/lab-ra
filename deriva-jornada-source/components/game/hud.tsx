'use client'

import { useState } from 'react'
import { Info } from 'lucide-react'
import { GameIcon } from './game-icon'
import { ManualSheet } from './manual-sheet'
import { useGame } from './store'

function Chip({ icon, value, label }: { icon: React.ReactNode; value: number; label: string }) {
  return (
    <div className="bg-secondary/80 flex min-w-0 flex-col items-center justify-between gap-1 rounded-xl px-1 py-1.5 text-center text-sm">
      <dt className="text-muted-foreground leading-tight">{label}</dt>
      <dd className="flex items-center gap-1 font-semibold tabular-nums" aria-live="polite" aria-label={`${label}: ${value}`}>
        <span aria-hidden="true">{icon}</span>
        {value}
      </dd>
    </div>
  )
}

export function Hud({ title, subtitle }: { title: string; subtitle: string }) {
  const { state } = useGame()
  const { supplies, hull } = state
  const [manual, setManual] = useState(false)
  return (
    <header className="bg-background/90 sticky top-0 z-30 border-b backdrop-blur">
      <div className="flex items-center justify-between gap-3 px-4 pt-3">
        <div className="min-w-0">
          <h1 className="font-heading truncate text-lg leading-tight font-semibold">{title}</h1>
          <p className="text-muted-foreground truncate text-xs">{subtitle}</p>
        </div>
        <button
          type="button"
          onClick={() => setManual(true)}
          aria-label="Abrir o manual"
          className="text-foreground focus-visible:ring-ring flex size-11 shrink-0 items-center justify-center rounded-full border border-white/25 bg-[linear-gradient(180deg,oklch(0.4_0.06_230),oklch(0.3_0.05_234))] shadow-[inset_0_1px_0_#ffffff44,0_3px_0_oklch(0.14_0.03_242),0_6px_10px_#0006] transition-all active:translate-y-[2px] active:shadow-[inset_0_2px_4px_#0005,0_1px_0_oklch(0.14_0.03_242)] focus-visible:ring-2 focus-visible:outline-none"
        >
          <Info className="size-5" aria-hidden="true" />
        </button>
      </div>
      <dl className="grid grid-cols-4 gap-2 px-4 pt-2 pb-3" aria-label="Suprimentos e casco">
        <Chip icon={<GameIcon name="cantil" size={22} />} value={supplies.water} label="Água potável" />
        <Chip icon={<GameIcon name="coco" size={22} />} value={supplies.food} label="Rações" />
        <Chip icon={<GameIcon name="madeira" size={22} />} value={supplies.wood} label="Madeira" />
        <Chip icon={<GameIcon name="casco-reforco" size={22} />} value={hull} label="Casco" />
      </dl>
      <ManualSheet open={manual} onClose={() => setManual(false)} />
    </header>
  )
}
