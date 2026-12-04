'use client'

import { useId } from 'react'
import type { RouteId } from '@/lib/engine/types'

/**
 * Luneta: visão circular, estilo lupa, do que a Navegação enxerga à frente nesta hora.
 * Só desenha fatos do mundo (ondas, recifes, fissura); nunca aponta o que fazer.
 */
export function Luneta({
  route,
  hourNo,
  fissureSeen,
}: {
  route: RouteId | null | undefined
  hourNo: number
  fissureSeen: boolean
}) {
  const id = useId().replace(/:/g, '')
  const reefs = route === 'recifes' && hourNo >= 2 && hourNo <= 3
  const swell = (route === 'externa' && hourNo >= 3 && hourNo <= 4) || (route === 'aberta' && hourNo >= 4)
  return (
    <figure className="mx-auto w-full max-w-[220px]">
      <svg
        viewBox="0 0 200 200"
        role="img"
        aria-label={
          reefs
            ? 'Pela luneta: ondas quebrando sobre pedras à frente.'
            : swell
              ? 'Pela luneta: ondas grandes à frente.'
              : fissureSeen
                ? 'Pela luneta: uma fissura no casco.'
                : 'Pela luneta: mar aberto, sem nada à frente.'
        }
        className="drop-shadow-[0_6px_10px_rgba(0,0,0,0.45)]"
      >
        <defs>
          <clipPath id={`${id}c`}>
            <circle cx={100} cy={100} r={80} />
          </clipPath>
          <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="oklch(0.78 0.07 235)" />
            <stop offset="1" stopColor="oklch(0.9 0.05 215)" />
          </linearGradient>
          <linearGradient id={`${id}sea`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="oklch(0.55 0.1 230)" />
            <stop offset="1" stopColor="oklch(0.32 0.08 245)" />
          </linearGradient>
          <linearGradient id={`${id}rim`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="oklch(0.9 0.06 85)" />
            <stop offset="0.5" stopColor="oklch(0.6 0.07 70)" />
            <stop offset="1" stopColor="oklch(0.38 0.05 60)" />
          </linearGradient>
          <radialGradient id={`${id}glass`} cx="0.3" cy="0.25" r="0.9">
            <stop offset="0" stopColor="white" stopOpacity="0.45" />
            <stop offset="0.35" stopColor="white" stopOpacity="0" />
            <stop offset="1" stopColor="black" stopOpacity="0.35" />
          </radialGradient>
        </defs>

        {/* aro de metal com volume */}
        <circle cx={100} cy={100} r={92} fill={`url(#${id}rim)`} />
        <circle cx={100} cy={100} r={84} fill="oklch(0.22 0.03 60)" />

        <g clipPath={`url(#${id}c)`}>
          <rect x={20} y={20} width={160} height={90} fill={`url(#${id}sky)`} />
          <rect x={20} y={100} width={160} height={90} fill={`url(#${id}sea)`} />
          <line x1={20} y1={100} x2={180} y2={100} stroke="white" strokeOpacity={0.5} strokeWidth={1} />

          {/* linhas de mar */}
          {[112, 124, 138, 154].map((y, i) => (
            <path
              key={y}
              d={`M ${28 + i * 6} ${y} q 12 -${swell || reefs ? 7 : 3} 24 0 t 24 0 t 24 0 t 24 0`}
              fill="none"
              stroke="white"
              strokeOpacity={0.35}
              strokeWidth={1.4}
            />
          ))}

          {swell && (
            <g fill="white" fillOpacity={0.85}>
              <path d="M 40 128 q 14 -22 30 0 q -14 -8 -30 0 z" />
              <path d="M 98 118 q 16 -26 34 0 q -16 -9 -34 0 z" />
              <path d="M 128 146 q 16 -24 34 0 q -17 -9 -34 0 z" />
            </g>
          )}

          {reefs && (
            <g>
              <path d="M 56 112 l 10 -14 l 12 14 z" fill="oklch(0.25 0.02 250)" />
              <path d="M 84 114 l 8 -10 l 10 10 z" fill="oklch(0.3 0.02 250)" />
              <path d="M 118 112 l 12 -16 l 12 16 z" fill="oklch(0.25 0.02 250)" />
              <g fill="white" fillOpacity={0.9}>
                <ellipse cx={66} cy={114} rx={14} ry={3.5} />
                <ellipse cx={92} cy={116} rx={11} ry={3} />
                <ellipse cx={130} cy={114} rx={15} ry={3.5} />
              </g>
            </g>
          )}

          {fissureSeen && (
            <g>
              <rect x={52} y={146} width={96} height={30} rx={4} fill="oklch(0.45 0.07 60)" />
              <path d="M 70 148 l 8 8 l -6 6 l 10 12" fill="none" stroke="oklch(0.15 0.02 60)" strokeWidth={2} strokeLinecap="round" />
            </g>
          )}

          {/* marcas de retícula, como na lente */}
          <line x1={100} y1={22} x2={100} y2={34} stroke="white" strokeOpacity={0.5} />
          <line x1={100} y1={166} x2={100} y2={178} stroke="white" strokeOpacity={0.5} />
          <line x1={22} y1={100} x2={34} y2={100} stroke="white" strokeOpacity={0.5} />
          <line x1={166} y1={100} x2={178} y2={100} stroke="white" strokeOpacity={0.5} />
        </g>

        {/* vidro */}
        <circle cx={100} cy={100} r={80} fill={`url(#${id}glass)`} />
        <circle cx={100} cy={100} r={80} fill="none" stroke="oklch(0.15 0.02 60)" strokeWidth={2} />
      </svg>
    </figure>
  )
}
