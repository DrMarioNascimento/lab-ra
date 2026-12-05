'use client'

import { useId, useState } from 'react'
import type { DiaryKind } from '@/lib/engine/types'
import { ENDING_STAGES, endingStageTitle } from './ending-stages'
import { useGame } from './store'
import { paraOGrupo } from '@/lib/engine/texto-grupo'

const KIND_LABEL: Record<DiaryKind, string> = {
  tarefa: 'Tarefa',
  evento: 'Evento',
  decisao: 'Decisão',
  voto: 'Voto',
  sistema: 'Marco',
  ordem: 'Ordem',
  aviso: 'Aviso',
  pedido: 'Pedido',
  remo: 'Remo e casco',
}

export function EndingDiary() {
  const { state } = useGame()
  const [openId, setOpenId] = useState<string | null>(null)
  const headingId = useId()

  return (
    <div className="flex flex-col gap-6">
      <h2 className="font-heading text-xl font-semibold">Diário da expedição</h2>
      {ENDING_STAGES.map((stage) => {
        const entries = state.diary.filter((d) => d.stage === stage)
        if (!entries.length) return null
        const stageHeadingId = `${headingId}-${stage}`
        return (
          <section key={stage} className="flex flex-col gap-2" aria-labelledby={stageHeadingId}>
            <h3 id={stageHeadingId} className="font-heading text-lg font-semibold">
              {endingStageTitle(stage, state.island)}
            </h3>
            <ol className="border-border ml-2 flex flex-col gap-2 border-l pl-4">
              {entries.map((e) => {
                const decision = e.decisionId ? state.decisions.find((d) => d.id === e.decisionId) : null
                const expanded = decision && openId === decision.id
                return (
                  <li key={e.id} className="relative">
                    <span
                      className={`absolute top-2 -left-[21px] size-2.5 rounded-full ${decision ? 'bg-accent' : 'bg-muted-foreground/60'}`}
                      aria-hidden="true"
                    />
                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-muted-foreground tabular-nums">{e.when}</span>
                      <span className="text-muted-foreground">· {KIND_LABEL[e.kind]}</span>
                    </div>
                    {decision ? (
                      <button
                        type="button"
                        aria-expanded={!!expanded}
                        onClick={() => setOpenId(expanded ? null : decision.id)}
                        className="bg-card focus-visible:ring-ring mt-1 w-full rounded-xl border p-3 text-left text-sm leading-snug focus-visible:ring-2 focus-visible:outline-none"
                      >
                        <span className="font-medium">{decision.title}</span>
                        <span className="text-muted-foreground block">{paraOGrupo(decision.optionLabel, state.mode === 'grupo')}</span>
                        {expanded && (
                          <span className="mt-2 flex flex-col gap-1 border-t pt-2">
                            <span className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
                              {state.mode === 'grupo' ? 'O que o barco sabia' : 'O que você sabia'}
                            </span>
                            {decision.info.map((i) => (
                              <span key={i}>{i}</span>
                            ))}
                            {decision.consulted && <span>{state.mode === 'grupo' ? 'O barco consultou antes de decidir.' : 'Você consultou antes de decidir.'}</span>}
                            <span className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
                              Efeito observado
                            </span>
                            <span>{decision.effectText}</span>
                          </span>
                        )}
                      </button>
                    ) : (
                      <p className="text-sm leading-snug text-pretty">{e.text}</p>
                    )}
                  </li>
                )
              })}
            </ol>
          </section>
        )
      })}
    </div>
  )
}
