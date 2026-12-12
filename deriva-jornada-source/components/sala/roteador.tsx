'use client'

import { useEffect, useState } from 'react'
import { Game } from '@/components/game/game'
import { Entrada } from './entrada'
import { Jogador } from './jogador'
import { Professor } from './professor'
import { Simulador } from './simulador'
import { Telao } from './telao'

type Rota =
  | { t: 'solo' }
  | { t: 'entrada' }
  | { t: 'professor' }
  | { t: 'simulador' }
  | { t: 'telao'; codigo: string }
  | { t: 'jogador'; codigo: string; auto?: string }

/** Escolhe a tela pelo endereço: sem parâmetro é o modo solo; os demais são do modo tripulação. */
export function Roteador({ simulador = false }: { simulador?: boolean } = {}) {
  const [rota, setRota] = useState<Rota | null>(null)
  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    if (simulador) setRota({ t: 'simulador' })
    else if (q.has('professor')) setRota({ t: 'professor' })
    else if (q.has('simulador')) setRota({ t: 'simulador' })
    else if (q.has('telao')) setRota({ t: 'telao', codigo: q.get('telao') || '' })
    else if (q.has('sala')) setRota({ t: 'jogador', codigo: q.get('sala') || '', auto: q.get('auto') || undefined })
    else if (q.has('tripulacao')) setRota({ t: 'entrada' })
    else setRota({ t: 'solo' })
  }, [simulador])
  if (!rota) return null
  switch (rota.t) {
    case 'solo':
      return <Game />
    case 'entrada':
      return <Entrada />
    case 'professor':
      return <Professor />
    case 'simulador':
      return <Simulador />
    case 'telao':
      return <Telao codigoInicial={rota.codigo} />
    case 'jogador':
      return <Jogador codigoInicial={rota.codigo} auto={rota.auto} />
  }
}
