'use client'

import { useEffect, useRef, useState } from 'react'
import { asset } from '@/lib/asset'
import { marcarPresencaTelao, normalizar, ouvirEstado } from '@/lib/sala/transporte'
import { corDoBarco, porBarco, type Lobby } from '@/lib/sala/lobby'
import { Icone, Qr, urlEntrada } from './comum'

const FASE_TELAO: Record<string, string> = {
  intro: 'Começando',
  captain: 'Escolhendo quem comanda',
  island: 'Na ilha',
  boarding: 'Carregando o barco',
  crossing: 'Em travessia',
  summary: 'Olhando como foi a travessia',
}

/** Telão: ocupa a tela inteira, com páginas por tema (Entrar, Barcos) e botão de tela cheia. */
export function Telao({ codigoInicial, embutido = false }: { codigoInicial: string; embutido?: boolean }) {
  const [codigo, setCodigo] = useState(normalizar(codigoInicial))
  const [digitado, setDigitado] = useState('')
  const [lobby, setLobby] = useState<Lobby | null>(null)
  const [pagina, setPagina] = useState<'entrar' | 'barcos' | 'andamento'>('entrar')
  const raiz = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (codigo.length !== 5) return
    let off: (() => void) | undefined
    let t: ReturnType<typeof setInterval> | undefined
    let vivo = true
    ouvirEstado<Lobby>(codigo, setLobby).then((f) => (vivo ? (off = f) : f()))
    marcarPresencaTelao(codigo).then((i) => (vivo ? (t = i) : i && clearInterval(i)))
    return () => {
      vivo = false
      off?.()
      if (t) clearInterval(t)
    }
  }, [codigo])

  useEffect(() => {
    if (lobby?.barcos && lobby.fase === 'jogo') setPagina('andamento')
    else if (lobby?.barcos && lobby.fase !== 'sala') setPagina('barcos')
  }, [lobby?.fase, lobby?.barcos])

  const telaCheia = () => {
    const el = raiz.current
    if (!el) return
    if (document.fullscreenElement) document.exitFullscreen()
    else el.requestFullscreen?.().catch(() => {})
  }

  if (codigo.length !== 5) {
    return (
      <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center gap-3 px-4">
        <h1 className="font-heading text-3xl font-bold">Telão</h1>
        <input
          value={digitado}
          onChange={(e) => setDigitado(normalizar(e.target.value))}
          maxLength={5}
          placeholder="CÓDIGO DA SALA"
          aria-label="Código da sala"
          className="bg-background/60 h-14 rounded-xl border px-4 text-center font-mono text-2xl tracking-[0.3em]"
        />
        <button disabled={digitado.length < 5} onClick={() => setCodigo(digitado)} className="bg-primary text-primary-foreground h-12 rounded-xl font-semibold disabled:opacity-50">
          Abrir
        </button>
      </main>
    )
  }

  const barcos = lobby ? Array.from({ length: lobby.barcos }, (_, i) => i + 1) : []
  return (
    <div ref={raiz} className={`bg-background flex flex-col overflow-hidden p-[2vmin] [&:fullscreen]:fixed [&:fullscreen]:inset-0 [&:fullscreen]:h-screen [&:fullscreen]:w-screen ${embutido ? 'absolute inset-0 h-full w-full [&>main]:origin-center [&>main]:scale-[0.7] [&:fullscreen>main]:scale-100' : 'fixed inset-0 h-dvh w-screen'}`}>
      {/* papel de parede: a mesma ilha da abertura do jogo, desfocada ao fundo e nítida à direita */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset('/images/abertura-ilha.webp')} alt="" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-30 blur-2xl" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset('/images/abertura-ilha.webp')}
          alt=""
          className="absolute top-0 right-0 h-full w-auto max-w-none object-cover opacity-90 [mask-image:linear-gradient(to_left,#000_55%,transparent)]"
        />
        <div className="from-background/90 via-background/55 absolute inset-0 bg-gradient-to-r to-transparent" />
        <div className="from-background absolute inset-x-0 bottom-0 h-[35%] bg-gradient-to-t to-transparent" />
      </div>
      <header className="relative z-10 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Icone nome="ancora" tam={48} />
          <div className="flex flex-col gap-[0.6vmin]">
            <p className="text-accent text-[1.8vmin] font-medium tracking-[0.2em] uppercase">Jornada entre ilhas</p>
          <h1 className="font-heading text-[5vmin] leading-none font-bold [text-shadow:0_0.5vmin_0_#070f1a,0_1vmin_1.6vmin_#0008]">DERIVA · modo tripulação</h1>
          </div>
        </div>
        <nav className="flex items-center gap-2">
          {(['entrar', 'barcos', 'andamento'] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPagina(p)}
              aria-pressed={pagina === p}
              className={`h-[7vmin] min-h-10 rounded-xl border border-white/25 px-[2.5vmin] text-[2.6vmin] font-semibold shadow-[inset_0_1px_0_#ffffff44,0_0.7vmin_0_#060e18,0_1.4vmin_2vmin_#0006] active:translate-y-[0.5vmin] active:shadow-[inset_0_1px_0_#ffffff44,0_0.2vmin_0_#060e18] transition-all ${pagina === p ? 'bg-[linear-gradient(180deg,#5b7fb3,#3d5f92)]' : 'bg-[linear-gradient(180deg,#415a77,#33475f)]'}`}
            >
              {p === 'entrar' ? 'Entrar' : p === 'barcos' ? 'Barcos' : 'Andamento'}
            </button>
          ))}
          {(
            <button onClick={telaCheia} aria-label="Tela cheia" className="h-[7vmin] min-h-10 rounded-xl border border-white/25 bg-[linear-gradient(180deg,#415a77,#33475f)] px-[2.5vmin] text-[2.6vmin] font-semibold shadow-[inset_0_1px_0_#ffffff44,0_0.7vmin_0_#060e18,0_1.4vmin_2vmin_#0006] active:translate-y-[0.5vmin] active:shadow-[inset_0_1px_0_#ffffff44,0_0.2vmin_0_#060e18] transition-all">
              Tela cheia
            </button>
          )}
        </nav>
      </header>
      <main className="relative z-10 flex min-h-0 flex-1 items-center justify-center">
        {lobby?.fase === 'encerrada' ? (
          <p className="text-center text-[5vmin] font-bold">A sala foi encerrada. Valeu por jogar.</p>
        ) : pagina === 'entrar' || !lobby?.barcos ? (
          <div className="flex h-full w-full items-center justify-center gap-[6vmin]">
            <Qr texto={urlEntrada(codigo)} className="aspect-square h-[60vmin] max-h-full rounded-2xl shadow-[0_1.2vmin_0_#070f1a,0_2.4vmin_4vmin_#000a]" />
            <div className="flex flex-col gap-[2vmin]">
              <p className="text-muted-foreground text-[3vmin]">Entre pelo celular com o código</p>
              <p className="font-mono text-[14vmin] leading-none font-bold tracking-[0.12em] [text-shadow:0_0.6vmin_0_#070f1a,0_1.4vmin_2vmin_#000a]" data-testid="telao-codigo">
                {codigo}
              </p>
              <p className="text-[4vmin]">
                {lobby ? `${lobby.participantes.length} ${lobby.participantes.length === 1 ? 'pessoa' : 'pessoas'} na sala` : 'Conectando…'}
              </p>
              <p className="text-foreground/90 max-w-[48vmin] text-[2.6vmin] leading-snug text-pretty">
                Nesta atividade você vive o papel de uma tripulação do DERIVA. O mar trouxe vocês até a Ilha do Recomeço. O próximo passo é uma escolha.
              </p>
              <p className="text-muted-foreground text-[2.4vmin]">Não precisa de cadastro.</p>
              {lobby && (
                <p className="text-[2.8vmin]">
                  Trajeto: {lobby.pontos} pontos, do Recomeço ao continente · {lobby.pontos - 2} {lobby.pontos - 2 === 1 ? 'ilha' : 'ilhas'} no meio
                </p>
              )}
            </div>
          </div>
        ) : pagina === 'andamento' ? (
          <div className="flex h-full w-full flex-col justify-center gap-[2vmin]">
            <p className="text-center text-[3.4vmin] font-semibold">
              {lobby.andamento?.length
                ? (() => { const f = lobby.andamento.filter((x) => x.fase === 'ending').length; const n = lobby.andamento.length; return n === 1 ? (f ? 'O barco terminou a viagem' : 'O barco segue em viagem') : `${f} de ${n} barcos terminaram a viagem` })()
                : 'A viagem ainda não começou.'}
            </p>
            <ul className={`grid w-full gap-[2vmin] ${barcos.length > 9 ? 'grid-cols-5' : barcos.length > 6 ? 'grid-cols-4' : 'grid-cols-3'}`}>
              {barcos.map((b) => {
                const x = lobby.andamento?.find((a) => a.barco === b)
                const fim = x?.fase === 'ending'
                return (
                  <li key={b} className="flex flex-col gap-[1vmin] rounded-2xl border-[0.6vmin] p-[2vmin] bg-[linear-gradient(180deg,#26364d,#182437)] shadow-[inset_0_0.3vmin_0_#ffffff30,0_1vmin_0_var(--card-edge,#070f1a),0_2vmin_3vmin_#0008]" style={{ borderColor: corDoBarco(b).hex }}>
                    <div className="flex items-center gap-[1.5vmin] text-[3vmin] font-bold">
                      <span className="flex size-[6vmin] shrink-0 items-center justify-center rounded-full text-[3.6vmin] text-white" style={{ background: `radial-gradient(circle at 35% 30%, #ffffff88, ${corDoBarco(b).hex} 55%, #00000055 130%)`, boxShadow: '0 0.5vmin 0 #00000088, 0 1vmin 1.6vmin #0007, inset 0 0.2vmin 0 #ffffff66' }}>
                        {b}
                      </span>
                      Barco {b} · {corDoBarco(b).nome}
                    </div>
                    {x && (
                      <div className="flex items-center gap-[1vmin]" aria-label={fim ? 'Viagem terminada' : `Ponto ${x.ponto} de ${x.pontos}`}>
                        {Array.from({ length: x.pontos }, (_, i) => (
                          <span key={i} className="size-[2.6vmin] rounded-full border" style={{ background: fim || i + 1 <= x.ponto ? `radial-gradient(circle at 35% 30%, #fff9, ${corDoBarco(b).hex} 60%)` : 'transparent', boxShadow: fim || i + 1 <= x.ponto ? '0 0.35vmin 0 #00000088' : 'inset 0 0.2vmin 0.4vmin #0008' }} />
                        ))}
                      </div>
                    )}
                    <p className="text-[2.6vmin]">{!x ? 'Esperando começar' : fim ? (x.desfecho ?? 'Viagem terminada') : FASE_TELAO[x.fase] ?? 'Em viagem'}</p>
                  </li>
                )
              })}
            </ul>
          </div>
        ) : (
          <ul className={`grid h-full w-full content-center gap-[2vmin] ${barcos.length > 9 ? 'grid-cols-5' : barcos.length > 6 ? 'grid-cols-4' : 'grid-cols-3'}`}>
            {barcos.map((b) => (
              <li key={b} className="flex flex-col gap-[1vmin] rounded-2xl border-[0.6vmin] p-[2vmin] bg-[linear-gradient(180deg,#26364d,#182437)] shadow-[inset_0_0.3vmin_0_#ffffff30,0_1vmin_0_var(--card-edge,#070f1a),0_2vmin_3vmin_#0008]" style={{ borderColor: corDoBarco(b).hex }}>
                <div className="flex items-center gap-[1.5vmin] text-[3.4vmin] font-bold">
                  <span className="flex size-[7vmin] shrink-0 items-center justify-center rounded-full text-[4vmin] text-white" style={{ background: `radial-gradient(circle at 35% 30%, #ffffff88, ${corDoBarco(b).hex} 55%, #00000055 130%)`, boxShadow: '0 0.5vmin 0 #00000088, 0 1vmin 1.6vmin #0007, inset 0 0.2vmin 0 #ffffff66' }}>
                    {b}
                  </span>
                  <Icone nome="bote-carregado" tam={48} /> Barco {b} · {corDoBarco(b).nome}
                </div>
                <div className="text-muted-foreground text-[2.4vmin]">{porBarco(lobby, b).map((p) => p.nome).join(' · ')}</div>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  )
}
