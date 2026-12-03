import { Boat } from './boat'

interface BoatChartProps {
  place: string
  hull: number
  water: number
  cracked: boolean
}

function Compass() {
  return (
    <svg viewBox="0 0 60 60" className="size-14" aria-hidden="true">
      <circle cx={30} cy={30} r={26} fill="none" stroke="var(--primary)" strokeOpacity={0.5} strokeWidth={1} />
      <circle cx={30} cy={30} r={22} fill="none" stroke="var(--primary)" strokeOpacity={0.25} strokeWidth={1} strokeDasharray="1 3" />
      <path d="M30 6 L34 30 L30 54 L26 30 Z" fill="var(--accent)" fillOpacity={0.8} />
      <path d="M30 6 L34 30 L30 30 Z" fill="var(--boat-sail)" />
      <line x1={4} y1={30} x2={56} y2={30} stroke="var(--primary)" strokeOpacity={0.4} strokeWidth={1} />
    </svg>
  )
}

export function BoatChart({ place, hull, water, cracked }: BoatChartProps) {
  const sink = Math.min(1, water / 100)
  return (
    <section
      aria-label="Visão do barco"
      className="border-border bg-card relative isolate h-64 overflow-hidden rounded-2xl border"
    >
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
        aria-hidden="true"
      />
      <div className="bg-primary/15 absolute top-1/2 left-1/2 size-56 -translate-x-1/2 -translate-y-1/2 rounded-full" aria-hidden="true" />
      <svg viewBox="0 0 400 260" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
        <g fill="none" stroke="var(--primary)" strokeOpacity={0.3} strokeWidth={1.2}>
          <path d="M-10 200 C60 150 120 230 200 190 S330 150 410 200" />
          <path d="M-10 225 C70 185 130 250 210 215 S340 180 410 228" strokeOpacity={0.2} />
          <path d="M120 60 C190 30 250 80 330 50 S390 40 410 60" strokeOpacity={0.2} />
        </g>
      </svg>

      <Boat
        className="absolute top-1/2 left-1/2 w-52 -translate-x-1/2 -translate-y-[58%] animate-drift"
        sink={sink}
        cracked={cracked}
        label={`Barco com casco em ${hull} de 100 e ${water} de água embarcada${cracked ? ', com fissura aberta' : ''}.`}
      />

      <p className="text-muted-foreground absolute top-3 left-4 text-xs font-medium tracking-[0.18em] uppercase">
        {place}
      </p>
      <p className="text-accent absolute bottom-3 left-4 text-xs font-medium tracking-[0.18em] uppercase">
        Casco de madeira · {hull}
      </p>
      <div className="absolute right-3 bottom-3">
        <Compass />
      </div>
    </section>
  )
}
