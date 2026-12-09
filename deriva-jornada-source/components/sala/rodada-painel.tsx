'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { CHARS, TASKS } from '@/lib/engine/data'
import { quadroRodada, notasDaRodada, ultimaContribuicao, type LeituraTurno } from '@/lib/sala/rodada'
import { useGame, useMeuChar } from '@/components/game/store'
import type { CharId } from '@/lib/engine/types'
import { canAssign } from '@/lib/engine/sim'

export function LeituraDaRodada({ eu }: { eu: CharId }) {
  const {state:s,dispatch}=useGame()
  const [selecao,setSelecao]=useState<{janela:string,opcao:LeituraTurno}|null>(null)
  const q=quadroRodada(s,eu)
  if(!q)return null
  const ultima=ultimaContribuicao(s,eu)
  const atual=notasDaRodada(s).find(n=>n.autor===eu)
  const escolha=selecao?.janela===q.janela?selecao.opcao:null
  const p=escolha===null?null:q.pistas[escolha]
  return <details open={s.phase==='island'&&s.hour===0&&!s.opportunity || undefined} className="bg-card rounded-2xl border p-4">
    <summary className="flex min-h-11 cursor-pointer items-center font-heading font-semibold">Sinais do seu posto</summary>
    <div className="space-y-3">
      <p className="text-sm leading-relaxed">{q.pergunta}</p>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">{q.pistas.map((x,i)=><Button key={x.titulo} variant="outline" className="min-h-11 h-auto whitespace-normal" aria-pressed={escolha===i} onClick={()=>setSelecao({janela:q.janela,opcao:i as LeituraTurno})}>{x.titulo}</Button>)}</div>
      {p&&escolha!==null&&<div className="space-y-2">
        <p className="text-sm">{p.fato}</p>
        {p.tarefa&&<p className="text-sm">Sua proposta de tarefa: {TASKS[p.tarefa].label}.</p>}
        <Button variant="secondary" className="min-h-11" disabled={!!atual?.retorno||atual?.opcao===escolha} onClick={()=>dispatch({type:'SONDAR_RODADA',janela:q.janela,opcao:escolha})}>Enviar ao comando</Button>
      </div>}
      {atual&&<div role="status" className="text-sm"><p>{atual.retorno??`Enviado: ${atual.titulo}.`}</p>{!atual.retorno&&<Button variant="ghost" className="min-h-11" onClick={()=>dispatch({type:'RECOLHER_RODADA',janela:q.janela})}>Recolher envio</Button>}</div>}
      {!atual&&ultima&&!ultima.janela.startsWith('recolhida:')&&<p className="text-sm text-muted-foreground">{ultima.retorno??`Último sinal: ${ultima.titulo}.`}</p>}
    </div>
  </details>
}

export function LeiturasDoBarco() {
  const {state:s,dispatch}=useGame()
  const eu=useMeuChar()
  if(s.mode!=='grupo'||!eu||eu!==s.captain)return null
  const notas=notasDaRodada(s)
  return <details className="bg-card rounded-2xl border p-4">
    <summary className="flex min-h-11 cursor-pointer items-center font-heading font-semibold">Sinais da tripulação ({notas.length})</summary>
    {notas.length===0?<p className="text-sm">Nenhum sinal enviado nesta rodada. Você pode seguir sem esperar.</p>:<ul className="space-y-2" aria-live="polite">{notas.map(n=><li key={n.autor} className="bg-secondary rounded-lg p-3 text-sm">
      <strong>{CHARS[n.autor].name}: {n.titulo}</strong><p>{n.fato}</p>
      {n.retorno?<p>{n.retorno}</p>:n.tarefa&&<><p>Proposta: {TASKS[n.tarefa].label}.</p><Button className="min-h-11" variant="outline" disabled={s.phase!=='island'||!!s.opportunity||!canAssign(s,n.autor,n.tarefa).ok} onClick={()=>dispatch({type:'ACOLHER_TAREFA',janela:n.janela,autor:n.autor})}>Dar essa ordem</Button></>}
      {!n.retorno&&<Button className="mt-2 min-h-11" variant="ghost" onClick={()=>dispatch({type:'CONSIDERAR_SINAL',janela:n.janela,autor:n.autor})}>Registrar leitura</Button>}
    </li>)}</ul>}
  </details>
}

export function SuaContribuicao() {
  const {state:s}=useGame()
  const eu=useMeuChar()
  if(s.mode!=='grupo'||!eu)return null
  const n=ultimaContribuicao(s,eu)
  if(!n||n.janela.startsWith('recolhida:'))return null
  return <section aria-label="Sua contribuição" className="bg-card rounded-2xl border p-4">
    <h2 className="font-heading font-semibold">Seu último sinal no percurso</h2>
    <p>{n.local}: {n.titulo}.</p><p className="text-sm">{n.fato}</p>{n.retorno&&<p className="text-sm">{n.retorno}</p>}
  </section>
}
