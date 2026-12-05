'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { GameIcon, type IconName } from './game-icon'
import { useGame } from './store'

export type Aba = 'local' | 'gente' | 'estoque' | 'barco' | 'diario'

interface AbaCtx {
  aba: Aba
  setAba: (a: Aba) => void
}

const AbaContext = createContext<AbaCtx>({ aba: 'local', setAba: () => undefined })

export const useAba = () => useContext(AbaContext)

/** Guarda qual aba do topo está aberta; volta para a primeira quando a fase muda. */
export function AbaProvider({ children }: { children: ReactNode }) {
  const { state } = useGame()
  const [aba, setAba] = useState<Aba>('local')
  useEffect(() => setAba('local'), [state.phase])
  return <AbaContext.Provider value={{ aba, setAba }}>{children}</AbaContext.Provider>
}

/** A primeira aba muda com o momento: Ilha, Viagem, Embarque ou Resumo. */
function primeira(fase: string): { nome: string; icone: IconName } {
  if (fase === 'crossing') return { nome: 'Viagem', icone: 'barco-vela' }
  if (fase === 'boarding') return { nome: 'Embarque', icone: 'bote-carregado' }
  if (fase === 'summary') return { nome: 'Resumo', icone: 'bussola' }
  return { nome: 'Ilha', icone: 'cabana-ilha' }
}

/** Sinais de atenção: um ponto vermelho no botão quando algo está crítico. */
export function useAlertas(): Record<Aba, boolean> {
  const { state } = useGame()
  const c = state.crossing
  const gente = Object.values(state.crew)
    .filter((p) => state.mode !== 'grupo' || state.captain === p.id)
    .some(
    (p) => p.incapacitated || p.energy < 25 || p.hydration < 25 || p.food < 25 || p.tension > 75,
  )
  const estoque = state.supplies.water <= 0 || state.supplies.food <= 0
  const barco = state.hull < 20 || (state.phase === 'crossing' && !!c && (c.water >= 60 || (c.fissure && c.fissureSeen)))
  return { local: false, gente, estoque, barco, diario: false }
}

export function NavAbas() {
  const { state } = useGame()
  const { aba, setAba } = useAba()
  const alertas = useAlertas()
  const p = primeira(state.phase)
  const botoes: { id: Aba; nome: string; icone: IconName }[] = [
    { id: 'local', nome: p.nome, icone: p.icone },
    { id: 'gente', nome: 'Gente', icone: 'fn-capitao' },
    { id: 'estoque', nome: 'Estoque', icone: 'cesto' },
    { id: 'barco', nome: 'Barco', icone: 'casco-reforco' },
    { id: 'diario', nome: 'Diário', icone: 'pergaminho' },
  ]
  return (
    <nav aria-label="Seções do jogo" className="grid grid-cols-5 gap-1.5 px-3 pt-1 pb-2.5">
      {botoes.map((b) => {
        const ativo = aba === b.id
        return (
          <button
            key={b.id}
            type="button"
            onClick={() => setAba(b.id)}
            aria-pressed={ativo}
            aria-label={alertas[b.id] ? `${b.nome}, atenção` : b.nome}
            className={cn(
              'relative flex h-[52px] min-w-0 flex-col items-center justify-center gap-0.5 rounded-xl border text-[12px] leading-none font-medium transition-all active:translate-y-[2px]',
              ativo
                ? 'border-white/40 bg-[linear-gradient(180deg,#bccddf,#8ca3bf)] text-primary-foreground shadow-[inset_0_1px_0_#ffffff66,0_3px_0_#2c4059,0_5px_8px_#0006]'
                : 'border-white/15 bg-[linear-gradient(180deg,#415a77,#33475f)] text-secondary-foreground shadow-[inset_0_1px_0_#ffffff33,0_3px_0_#060e18,0_5px_8px_#0005]',
            )}
          >
            <GameIcon name={b.icone} size={24} className="h-6 w-6" />
            <span className="max-w-full truncate px-0.5">{b.nome}</span>
            {alertas[b.id] && !ativo && (
              <span aria-hidden="true" className="bg-destructive absolute top-1 right-1 size-2.5 rounded-full ring-2 ring-[#33475f]" />
            )}
          </button>
        )
      })}
    </nav>
  )
}
