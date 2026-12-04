'use client'

import { useGame } from './store'
import { paraOGrupo } from '@/lib/engine/texto-grupo'

export function EndingReflection() {
  const { state, dispatch } = useGame()
  if (!state.decisions.length) {
    return <p className="text-muted-foreground text-sm">Nenhuma decisão registrada nesta partida.</p>
  }
  return (
    <div className="flex flex-col gap-4">
      <p className="text-muted-foreground text-sm leading-relaxed text-pretty">
        Pergunta aberta e opcional: o que pesou {state.mode === 'grupo' ? 'para o grupo' : 'para você'} em cada decisão? Pode complementar a leitura da Bússola ou
        discordar dela.
      </p>
      <ul className="flex flex-col gap-3">
        {state.decisions.map((d) => (
          <li key={d.id} className="bg-card flex flex-col gap-2 rounded-2xl border p-4">
            <h3 className="font-heading text-base font-semibold">{d.title}</h3>
            <p className="text-muted-foreground text-sm leading-snug">{paraOGrupo(d.optionLabel, state.mode === 'grupo')}</p>
            <label className="flex flex-col gap-1.5">
              <span className="text-sm">O que pesou {state.mode === 'grupo' ? 'para o grupo' : 'para você'} nessa decisão?</span>
              <textarea
                value={state.reflections[d.id] ?? ''}
                onChange={(e) => dispatch({ type: 'SET_REFLECTION', decisionId: d.id, text: e.target.value })}
                rows={3}
                className="bg-secondary focus-visible:ring-ring w-full resize-none rounded-xl border p-3 text-base focus-visible:ring-2 focus-visible:outline-none"
              />
            </label>
          </li>
        ))}
      </ul>
    </div>
  )
}
