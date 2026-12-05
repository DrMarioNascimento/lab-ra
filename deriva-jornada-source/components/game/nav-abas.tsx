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
  return { nome: 'Ilha', icone: 'ilha-oasis' }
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
  const botoes: { id: Aba; nome: string; icone: IconName | 'pessoas' }[] = [
    { id: 'local', nome: p.nome, icone: p.icone },
    { id: 'gente', nome: 'Gente', icone: 'pessoas' },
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
                ? 'border-[#fff8]/60 bg-[linear-gradient(180deg,#d8c79b,#bba878)] text-[#2a2418] shadow-[inset_0_1px_0_#ffffff88,0_3px_0_#6e5f3c,0_5px_8px_#0006]'
                : 'border-white/50 bg-[linear-gradient(180deg,#f3ead2,#ddd0ac)] text-[#2a2418] shadow-[inset_0_1px_0_#ffffffcc,0_3px_0_#8a7a52,0_5px_8px_#0005]',
            )}
          >
            {b.icone === 'pessoas' ? <IconePessoas /> : <GameIcon name={b.icone} size={24} className="h-6 w-6" />}
            <span className="max-w-full truncate px-0.5">{b.nome}</span>
            {alertas[b.id] && !ativo && (
              <span aria-hidden="true" className="bg-destructive absolute top-1 right-1 size-2.5 rounded-full ring-2 ring-[#ddd0ac]" />
            )}
          </button>
        )
      })}
    </nav>
  )
}

/** Três pessoas lado a lado. Ícone provisório até o 3D de pessoas ficar pronto. */
function IconePessoas() {
  return (
    <svg viewBox="0 0 48 40" className="h-6 w-7" aria-hidden="true">
      <defs>
        <linearGradient id="pe-a" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e9b98a" />
          <stop offset="1" stopColor="#c98f5f" />
        </linearGradient>
        <linearGradient id="pe-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3f7fa8" />
          <stop offset="1" stopColor="#285677" />
        </linearGradient>
        <linearGradient id="pe-c" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c0583f" />
          <stop offset="1" stopColor="#8f3a28" />
        </linearGradient>
      </defs>
      <path d="M2 38c0-8 4-13 9-13s9 5 9 13z" fill="url(#pe-c)" />
      <circle cx="11" cy="17" r="5.5" fill="url(#pe-a)" />
      <path d="M28 38c0-8 4-13 9-13s9 5 9 13z" fill="url(#pe-b)" />
      <circle cx="37" cy="17" r="5.5" fill="url(#pe-a)" />
      <path d="M14 38c0-10 5-16 10-16s10 6 10 16z" fill="#4f9a6a" stroke="#2f6a45" strokeWidth="1" />
      <circle cx="24" cy="12" r="6.5" fill="url(#pe-a)" stroke="#a8764a" strokeWidth="0.8" />
    </svg>
  )
}
