'use client'

import { islandOf } from '@/lib/engine/rules'
import { useEffect, useRef, useState } from 'react'
import { useGame } from './store'
import { asset } from '@/lib/asset'

/** Trajetos desenhados sobre a carta da primeira etapa (coordenadas do arquivo da carta, 552 x 503). */
const CARTA_ROTAS = {
  recifes: 'M112.0 367.0 C113.4 366.3 116.2 364.5 120.7 362.5 C125.1 360.5 132.5 357.2 138.6 355.0 C144.7 352.7 150.9 350.9 157.2 349.1 C163.4 347.3 169.7 345.9 176.0 344.2 C182.3 342.5 188.6 341.0 194.7 338.9 C200.8 336.7 207.1 334.5 212.6 331.3 C218.1 328.0 223.5 324.0 227.9 319.3 C232.3 314.7 235.9 309.1 239.0 303.4 C242.1 297.8 244.2 291.6 246.3 285.4 C248.5 279.2 249.6 272.6 251.7 266.3 C253.7 260.0 256.0 253.7 258.7 247.6 C261.5 241.6 264.6 235.7 268.2 230.1 C271.8 224.5 275.9 219.1 280.2 214.1 C284.5 209.0 289.3 204.3 294.1 199.8 C299.0 195.2 304.2 191.0 309.4 186.8 C314.6 182.7 320.0 178.8 325.4 174.9 C330.8 171.0 336.3 167.2 341.8 163.4 C347.3 159.6 352.8 155.8 358.3 152.1 C363.8 148.3 369.3 144.5 374.7 140.7 C380.2 136.8 385.6 133.0 391.0 129.0 C396.4 125.1 403.1 120.1 407.1 117.1 C411.1 114.1 413.7 112.0 415.0 111.0',
  externa: 'M112.0 367.0 C112.0 366.9 111.8 368.1 112.1 366.2 C112.4 364.4 113.2 359.6 113.9 356.1 C114.6 352.6 115.4 348.9 116.2 345.3 C117.0 341.7 117.9 338.2 118.8 334.6 C119.8 331.1 120.8 327.5 121.9 324.0 C123.1 320.5 124.2 317.1 125.5 313.6 C126.8 310.2 128.1 306.8 129.6 303.4 C131.0 300.0 132.6 296.7 134.2 293.4 C135.8 290.1 137.5 286.9 139.4 283.7 C141.2 280.5 143.1 277.3 145.1 274.3 C147.1 271.2 149.3 268.2 151.5 265.3 C153.7 262.3 156.0 259.5 158.4 256.7 C160.8 253.9 163.3 251.2 165.9 248.6 C168.5 246.0 171.2 243.5 173.9 241.1 C176.7 238.6 179.5 236.3 182.4 234.0 C185.3 231.8 188.2 229.6 191.3 227.5 C194.3 225.4 197.4 223.4 200.5 221.5 C203.6 219.5 206.8 217.7 210.0 215.9 C213.2 214.1 216.4 212.4 219.7 210.7 C223.0 209.0 226.3 207.4 229.6 205.8 C232.9 204.2 236.2 202.7 239.6 201.2 C242.9 199.7 246.3 198.2 249.7 196.8 C253.0 195.3 256.4 193.9 259.8 192.4 C263.2 191.0 266.5 189.5 269.9 188.1 C273.3 186.6 276.7 185.1 280.0 183.6 C283.4 182.1 286.7 180.6 290.0 179.0 C293.3 177.4 296.6 175.8 299.9 174.2 C303.2 172.5 306.4 170.9 309.6 169.2 C312.9 167.5 316.1 165.8 319.3 164.0 C322.5 162.3 325.7 160.5 328.9 158.7 C332.1 156.8 335.2 155.0 338.3 153.1 C341.5 151.2 344.6 149.3 347.7 147.4 C350.8 145.4 353.9 143.5 356.9 141.5 C360.0 139.5 363.1 137.6 366.2 135.6 C369.3 133.6 372.4 131.7 375.5 129.8 C378.6 127.9 381.7 126.0 384.9 124.3 C388.1 122.5 391.4 120.8 394.7 119.2 C398.0 117.6 401.4 116.1 404.7 114.8 C408.0 113.5 412.6 111.9 414.3 111.2 C416.0 110.6 414.9 111.0 415.0 111.0',
} as const

function CartaTrajeto() {
  const { state } = useGame()
  const c = state.crossing
  const route = c?.route === 'recifes' || c?.route === 'externa' ? c.route : null
  const pathRef = useRef<SVGPathElement>(null)
  const [pos, setPos] = useState<{ x: number; y: number; a: number } | null>(null)
  const progress = c && c.routeLength ? Math.min(1, c.distance / c.routeLength) : 0

  useEffect(() => {
    const p = pathRef.current
    if (!p) return
    const len = p.getTotalLength()
    const at = (k: number) => p.getPointAtLength(len * k)
    const a = at(Math.max(0, progress - 0.02))
    const b = at(Math.min(1, progress + 0.02))
    const m = at(progress)
    setPos({ x: m.x, y: m.y, a: (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI })
  }, [progress, route])

  return (
    <figure className="bg-card overflow-hidden rounded-2xl border p-2">
      <svg
        viewBox="0 0 552 503"
        role="img"
        aria-label={`Carta náutica: da Ilha do Recomeço à ${islandOf(state).name} pela ${route === 'externa' ? 'rota externa' : route === 'recifes' ? 'rota dos recifes' : 'rota ainda não escolhida'}.`}
        className="w-full rounded-xl"
      >
        <image href={asset('/mapa/carta.svg')} x={0} y={0} width={552} height={503} />
        {(['recifes', 'externa'] as const).map((id) => (
          <path
            key={id}
            d={CARTA_ROTAS[id]}
            fill="none"
            stroke="oklch(0.9 0.06 85)"
            strokeOpacity={route === id ? 0.35 : 0.18}
            strokeWidth={2}
            strokeDasharray="4 5"
            strokeLinecap="round"
          />
        ))}
        {route && (
          <path
            ref={pathRef}
            d={CARTA_ROTAS[route]}
            pathLength={1}
            fill="none"
            stroke={route === 'recifes' ? '#F3C787' : '#88D5C5'}
            strokeWidth={3.2}
            strokeLinecap="round"
            strokeDasharray={1}
            strokeDashoffset={1 - progress}
            style={{ transition: 'stroke-dashoffset 1.6s ease-in-out' }}
          />
        )}
        {pos && (
          <g style={{ transform: `translate(${pos.x}px, ${pos.y}px)`, transition: 'transform 1.6s ease-in-out' }}>
            <image
              href={asset('/icons/bote-remos.webp')}
              x={-20}
              y={-20}
              width={40}
              height={40}
              style={{ transform: `rotate(${Math.max(-25, Math.min(25, pos.a))}deg)`, transformOrigin: 'center', transformBox: 'fill-box' }}
            />
          </g>
        )}
      </svg>
    </figure>
  )
}

function SimpleMap() {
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
        aria-label={`Mapa da rota: ${state.leg === 1 ? 'da Ilha do Recomeço à ${islandOf(state).name}' : 'da Ilha do Farol ao continente'} pela ${route === 'externa' ? 'rota externa' : route === 'recifes' ? 'rota dos recifes' : route === 'canal' ? 'rota do canal' : route === 'aberta' ? 'rota aberta' : 'rota não escolhida'}.`}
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
          href={asset(`/icons/${state.leg === 1 ? 'cabana-ilha' : islandOf(state).icon}.webp`)}
          x={16}
          y={86}
          width={48}
          height={48}
          preserveAspectRatio="xMidYMid meet"
        />
        <image
          href={asset(`/icons/${state.leg === 1 ? islandOf(state).icon : 'ilhota'}.webp`)}
          x={216}
          y={44}
          width={48}
          height={48}
          preserveAspectRatio="xMidYMid meet"
        />
        {c && <circle cx={x} cy={y} r={6} fill="var(--accent)" />}
        <text x={40} y={146} textAnchor="middle" className="fill-muted-foreground text-[10px]">
          {state.leg === 1 ? 'Recomeço' : islandOf(state).short}
        </text>
        <text x={240} y={38} textAnchor="middle" className="fill-muted-foreground text-[10px]">
          {state.leg === 1 ? islandOf(state).short : 'Continente'}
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

export function RouteMap() {
  const { state } = useGame()
  return state.leg === 1 ? <CartaTrajeto /> : <SimpleMap />
}
