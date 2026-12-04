'use client'

import { useState } from 'react'
import { porBarco, type Lobby } from '@/lib/sala/lobby'
import { Icone } from './comum'

type Visao = 'turma' | 'barcos' | 'um'

/**
 * Resultados por embarcação e da turma inteira, no desenho do painel do Laboratório do Pesquisador:
 * o professor acompanha a evolução de todas as embarcações, abre uma só ou olha a sala inteira.
 * Nesta etapa mostra a composição; as leituras da viagem (ilha, casco, tripulação, decisões) entram com a partida.
 */
export function Resultados({ lobby }: { lobby: Lobby }) {
  const [visao, setVisao] = useState<Visao>('turma')
  const [barco, setBarco] = useState(1)
  const barcos = Array.from({ length: lobby.barcos }, (_, i) => i + 1)
  const abas: Array<[Visao, string]> = [
    ['turma', 'Turma inteira'],
    ['barcos', 'Todos os barcos'],
    ['um', 'Um barco'],
  ]
  return (
    <div className="flex flex-col gap-3">
      <div role="tablist" className="grid grid-cols-3 gap-1 rounded-xl border bg-black/20 p-1">
        {abas.map(([id, rot]) => (
          <button
            key={id}
            role="tab"
            aria-selected={visao === id}
            onClick={() => setVisao(id)}
            className={`h-10 rounded-lg text-xs font-semibold ${visao === id ? 'bg-primary/30 text-foreground' : 'text-muted-foreground'}`}
          >
            {rot}
          </button>
        ))}
      </div>
      {!lobby.barcos ? (
        <p className="text-muted-foreground text-sm">Os barcos ainda não foram formados.</p>
      ) : visao === 'turma' ? (
        <div className="flex flex-col gap-2">
          <div className="grid grid-cols-3 gap-2 text-center">
            <Numero v={lobby.participantes.length} r="pessoas" />
            <Numero v={lobby.barcos} r="barcos" />
            <Numero v={lobby.fase === 'jogo' ? 'em viagem' : 'na sala'} r="momento" />
          </div>
          <p className="text-muted-foreground text-sm">
            Durante a partida, aqui aparecem o mapa dos barcos, as leituras da sala inteira (desfechos, alcance, tempos) e quem está parado ou com dificuldade.
          </p>
        </div>
      ) : visao === 'barcos' ? (
        <ul className="grid grid-cols-2 gap-2">
          {barcos.map((b) => (
            <li key={b}>
              <button
                onClick={() => {
                  setBarco(b)
                  setVisao('um')
                }}
                className="bg-card flex w-full flex-col items-start gap-1 rounded-xl border p-3 text-left"
              >
                <span className="flex items-center gap-2 font-semibold">
                  <Icone nome="bote-carregado" tam={28} /> Barco {b}
                </span>
                <span className="text-muted-foreground text-xs">{porBarco(lobby, b).length} pessoas</span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col gap-2">
          <select
            value={barco}
            onChange={(e) => setBarco(Number(e.target.value))}
            aria-label="Escolher o barco"
            className="bg-background/60 h-11 rounded-xl border px-3"
          >
            {barcos.map((b) => (
              <option key={b} value={b}>
                Barco {b}
              </option>
            ))}
          </select>
          <ul className="flex flex-wrap gap-2">
            {porBarco(lobby, barco).map((p) => (
              <li key={p.id} className="bg-card rounded-full border px-3 py-1 text-sm">
                {p.nome}
              </li>
            ))}
          </ul>
          <p className="text-muted-foreground text-sm">
            Durante a partida, este painel abre a evolução do barco: ilha, progresso, casco, tripulação, pedidos de carga, decisões e votos.
          </p>
        </div>
      )}
    </div>
  )
}

function Numero({ v, r }: { v: number | string; r: string }) {
  return (
    <div className="bg-card rounded-xl border p-2">
      <div className="font-heading text-xl font-bold">{v}</div>
      <div className="text-muted-foreground text-xs">{r}</div>
    </div>
  )
}
