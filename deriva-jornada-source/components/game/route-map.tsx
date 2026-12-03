'use client'

import { useGame } from './store'
import { asset } from '@/lib/asset'

export function RouteMap() {
  const { state } = useGame()
  const c = state.crossing
  const direct = 'M 40 110 L 240 70'
  const outer = 'M 40 110 C 90 170, 190 150, 240 70'
  const route = c?.route
  const progress = c && c.routeLength ? Math.min(1, c.distance / c.routeLength) : 0
  const x = 40 + 200 * progress
  const y =
    route === 'externa' || route === 'aberta'
      ? 110 + (70 - 110) * progress + 40 * Math.sin(Math.PI * progress)
      : 110 - 40 * progress

  return (
    <figure className="bg-card rounded-2xl border p-3">
      <svg
        viewBox="0 0 280 180"
        role="img"
        aria-label={`Mapa da rota: ${state.leg === 1 ? 'da Ilha do Recomeço à Ilha do Farol' : 'da Ilha do Farol ao continente'} pela ${route === 'externa' ? 'rota externa' : route === 'recifes' ? 'rota dos recifes' : route === 'canal' ? 'rota do canal' : route === 'aberta' ? 'rota aberta' : 'rota não escolhida'}.`}
        className="w-full"
      >
        <path d={direct} fill="none" stroke="var(--border)" strokeWidth={2} strokeDasharray="4 4" />
        <path d={outer} fill="none" stroke="var(--border)" strokeWidth={2} strokeDasharray="4 4" />
        {route && (
          <path
            d={route === 'recifes' || route === 'canal' ? direct : outer}
            fill="none"
            stroke="var(--primary)"
            strokeWidth={3}
            strokeLinecap="round"
          />
        )}
        <image
          href={asset(`/icons/${state.leg === 1 ? 'cabana-ilha' : 'ilha-farol'}.webp`)}
          x={16}
          y={86}
          width={48}
          height={48}
          preserveAspectRatio="xMidYMid meet"
        />
        <image
          href={asset(`/icons/${state.leg === 1 ? 'ilha-farol' : 'ilhota'}.webp`)}
          x={216}
          y={44}
          width={48}
          height={48}
          preserveAspectRatio="xMidYMid meet"
        />
        {c && <circle cx={x} cy={y} r={6} fill="var(--accent)" />}
        <text x={40} y={146} textAnchor="middle" className="fill-muted-foreground text-[10px]">
          {state.leg === 1 ? 'Recomeço' : 'Farol'}
        </text>
        <text x={240} y={38} textAnchor="middle" className="fill-muted-foreground text-[10px]">
          {state.leg === 1 ? 'Farol' : 'Continente'}
        </text>
        <text x={140} y={78} textAnchor="middle" className="fill-muted-foreground text-[10px]">
          {state.leg === 1 ? 'recifes' : 'canal'}
        </text>
        <text x={140} y={168} textAnchor="middle" className="fill-muted-foreground text-[10px]">
          {state.leg === 1 ? 'rota externa' : 'rota aberta'}
        </text>
      </svg>
    </figure>
  )
}
