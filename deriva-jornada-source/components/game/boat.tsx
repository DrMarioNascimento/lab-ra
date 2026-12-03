import { cn } from '@/lib/utils'

interface BoatProps {
  className?: string
  /** 0 a 1: quanto o casco já afundou pela água embarcada. */
  sink?: number
  /** Mostra a rachadura quando há fissura aberta. */
  cracked?: boolean
  label?: string
  style?: React.CSSProperties
}

export function Boat({ className, sink = 0, cracked = false, label, style }: BoatProps) {
  return (
    <svg
      style={style}
      viewBox="0 0 200 170"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn('overflow-visible', className)}
    >
      <g fill="none" stroke="var(--primary)" strokeOpacity={0.35} strokeWidth={1.2}>
        <ellipse cx={100} cy={142} rx={92} ry={20} />
        <ellipse cx={100} cy={142} rx={68} ry={14} strokeOpacity={0.5} />
      </g>
      <g style={{ transform: `translateY(${sink * 14}px)`, transition: 'transform 700ms ease' }}>
        <line x1={100} y1={22} x2={100} y2={122} stroke="var(--accent)" strokeWidth={3} strokeLinecap="round" />
        <path d="M100 22 L134 29 L100 36 Z" fill="var(--destructive)" />
        <path d="M95 38 L95 114 L38 114 Z" fill="var(--boat-sail)" />
        <path d="M106 46 L106 114 L156 108 Z" fill="var(--primary)" fillOpacity={0.75} />
        <path
          d="M24 116 L30 140 Q70 156 130 150 Q160 144 188 102 Z"
          fill="var(--boat-hull)"
          stroke="var(--accent)"
          strokeWidth={3}
          strokeLinejoin="round"
        />
        <path d="M44 128 Q100 144 160 126" fill="none" stroke="var(--background)" strokeOpacity={0.55} strokeWidth={2} />
        {cracked && (
          <path
            d="M112 114 L118 124 L111 130 L119 142"
            fill="none"
            stroke="var(--destructive)"
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </g>
    </svg>
  )
}
