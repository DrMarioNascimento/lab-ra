'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { BASE } from '@/lib/asset'
import { abrirSala, conectar, retomarSala, type Anfitriao } from '@/lib/sala/transporte'
import {
  entrar,
  expulsar,
  MINUTOS_POR_PONTOS,
  mover,
  novaSala,
  podeComecar,
  porBarco,
  semBarco,
  sortear,
  TAM_MAX,
  TAM_MIN,
  type Lobby,
} from '@/lib/sala/lobby'
import { BotaoProfessor, Cartao, Icone, Pagina, Qr, Topo, urlEntrada, urlTelao } from './comum'
import { Resultados } from './resultados'

const CH = 'deriva-prof-sala'

export function Professor() {
  const [fase, setFase] = useState<'login' | 'abrindo' | 'painel'>('login')
  const [erro, setErro] = useState('')
  const [lobby, setLobby] = useState<Lobby | null>(null)
  const lobbyRef = useRef<Lobby | null>(null)
  const sala = useRef<Anfitriao | null>(null)
  const [aba, setAba] = useState<'sala' | 'resultados'>('sala')

  const aplicar = useCallback((l: Lobby) => {
    lobbyRef.current = l
    setLobby(l)
    try {
      localStorage.setItem(CH + ':' + l.codigo, JSON.stringify(l))
    } catch {}
  }, [])

  // publica para o telão e para os celulares sempre que a sala muda
  useEffect(() => {
    if (lobby && sala.current) sala.current.publicar(lobby)
  }, [lobby])

  const aoEntrar = useCallback(
    (nome: string, _uid: string, reassumir: boolean, atual?: string) => {
      const r = entrar(lobbyRef.current!, nome, reassumir, atual)
      if (r.ok && r.lobby !== lobbyRef.current) aplicar(r.lobby)
      return { ok: r.ok, id: r.id, erro: r.erro, cod: r.cod }
    },
    [aplicar],
  )

  const abrir = useCallback(async () => {
    setFase('abrindo')
    try {
      const guardado = sessionStorage.getItem(CH) || localStorage.getItem(CH)
      let s: Anfitriao | null = null
      if (guardado) {
        try {
          const salvo = localStorage.getItem(CH + ':' + guardado)
          lobbyRef.current = salvo ? { ...novaSala(guardado), ...JSON.parse(salvo) } : novaSala(guardado)
          s = await retomarSala(guardado, aoEntrar, () => {})
        } catch {
          s = null
        }
      }
      if (!s) {
        lobbyRef.current = novaSala('')
        s = await abrirSala('deriva-tripulacao', aoEntrar, () => {})
        lobbyRef.current = novaSala(s.codigo)
      }
      sala.current = s
      try {
        localStorage.setItem(CH, s.codigo)
      } catch {}
      aplicar(lobbyRef.current!)
      setFase('painel')
    } catch (e) {
      setErro((e as Error).message || 'Não consegui abrir a sala.')
      setFase('login')
    }
  }, [aoEntrar, aplicar])

  const login = async () => {
    setErro('')
    const b = await conectar()
    // sem await antes do signInWithPopup: o Safari do iPhone bloqueia a janela do Google se houver
    b.entrarGoogleNoToque()
      .then(async (u) => {
        if (!(await b.ehMestre(u.email))) {
          await b.sair()
          setErro('Esta conta não está na lista de professores autorizados.')
          return
        }
        abrir()
      })
      .catch((e) => setErro(e?.code === 'auth/popup-closed-by-user' ? 'A janela do Google foi fechada.' : 'Não consegui entrar. Tente de novo.'))
  }

  // se já estava logado (recarga da página), segue direto
  useEffect(() => {
    conectar()
      .then((b) => b.usuario())
      .then((u) => {
        if (u) abrir()
      })
      .catch(() => {})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const mudar = (f: (l: Lobby) => Lobby) => aplicar(f(lobbyRef.current!))

  if (fase !== 'painel' || !lobby) {
    return (
      <Pagina>
        <Topo rotulo="Modo tripulação · professor" titulo="DERIVA" />
        <Cartao escuro>
          <p className="text-accent text-xs font-medium tracking-[0.2em] uppercase">Conduzir</p>
          <h2 className="font-heading text-xl font-bold">Entrar como professor</h2>
          <p className="text-muted-foreground text-sm">
            Entre com a conta Google que está na lista de professores autorizados. A turma entra pelo código ou pelo QR, sem cadastro.
          </p>
          {fase === 'abrindo' ? <p className="text-sm">Abrindo a sala…</p> : <BotaoProfessor onClick={login}>Entrar com Google</BotaoProfessor>}
          {erro && (
            <p role="alert" className="text-destructive text-sm">
              {erro}
            </p>
          )}
          <a href={`${BASE}/?tripulacao=1`} className="text-muted-foreground text-center text-sm underline underline-offset-4">
            Voltar
          </a>
        </Cartao>
      </Pagina>
    )
  }

  const pronto = podeComecar(lobby)
  const nSem = semBarco(lobby).length
  return (
    <Pagina>
      <Topo rotulo="Modo tripulação · professor" titulo={`Sala ${lobby.codigo}`} />
      <div role="tablist" className="grid grid-cols-2 gap-1 rounded-xl border bg-black/20 p-1">
        {(['sala', 'resultados'] as const).map((a) => (
          <button
            key={a}
            role="tab"
            aria-selected={aba === a}
            onClick={() => setAba(a)}
            className={`h-10 rounded-lg text-sm font-semibold ${aba === a ? 'bg-primary/30' : 'text-muted-foreground'}`}
          >
            {a === 'sala' ? 'Sala e barcos' : 'Resultados'}
          </button>
        ))}
      </div>

      {aba === 'resultados' ? (
        <Cartao>
          <Resultados lobby={lobby} />
        </Cartao>
      ) : (
        <>
          <Cartao>
            <div className="flex items-center gap-4">
              <Qr texto={urlEntrada(lobby.codigo)} className="h-32 w-32 shrink-0" />
              <div className="min-w-0">
                <p className="text-muted-foreground text-xs">Código da sala</p>
                <p className="font-mono text-4xl font-bold tracking-[0.2em]" data-testid="codigo">
                  {lobby.codigo}
                </p>
                <a href={urlTelao(lobby.codigo)} target="_blank" rel="noreferrer" className="mt-1 flex items-center gap-1 text-sm underline underline-offset-4">
                  <Icone nome="sala-telao" tam={24} /> Abrir telão
                </a>
              </div>
            </div>
            <label className="flex items-center justify-between gap-3 text-sm">
              Entrada liberada
              <input
                type="checkbox"
                checked={lobby.liberada}
                onChange={(e) => {
                  mudar((l) => ({ ...l, liberada: e.target.checked }))
                  sala.current?.entradaLiberada(e.target.checked)
                }}
                className="h-6 w-6"
              />
            </label>
          </Cartao>

          <Cartao>
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-lg font-bold">Quem entrou ({lobby.participantes.length})</h2>
            </div>
            {lobby.participantes.length === 0 ? (
              <p className="text-muted-foreground text-sm">Ninguém entrou ainda. Mostre o QR ou o código no telão.</p>
            ) : (
              <ul className="flex flex-col gap-1">
                {lobby.participantes.map((p) => (
                  <li key={p.id} className="flex items-center gap-2 text-sm">
                    <span className="min-w-0 flex-1 truncate">{p.nome}</span>
                    {lobby.barcos > 0 && (
                      <select
                        aria-label={`Barco de ${p.nome}`}
                        value={p.barco ?? ''}
                        onChange={(e) => mudar((l) => mover(l, p.id, e.target.value ? Number(e.target.value) : null))}
                        className="bg-background/60 h-9 rounded-lg border px-2 text-xs"
                      >
                        <option value="">sem barco</option>
                        {Array.from({ length: lobby.barcos }, (_, i) => (
                          <option key={i + 1} value={i + 1}>
                            Barco {i + 1}
                          </option>
                        ))}
                      </select>
                    )}
                    <button
                      aria-label={`Tirar ${p.nome} da sala`}
                      onClick={() => mudar((l) => expulsar(l, p.id))}
                      className="text-destructive h-9 rounded-lg border px-2 text-xs"
                    >
                      Tirar
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </Cartao>

          <Cartao>
            <h2 className="font-heading text-lg font-bold">Trajeto</h2>
            <p className="text-muted-foreground text-xs">Sai sempre da Ilha do Recomeço e chega ao continente. As ilhas do meio são sorteadas e valem para todos os barcos.</p>
            <div className="grid grid-cols-3 gap-2">
              {([3, 4, 5] as const).map((n) => (
                <button
                  key={n}
                  type="button"
                  aria-pressed={lobby.pontos === n}
                  onClick={() => mudar((l) => ({ ...l, pontos: n }))}
                  className={`flex h-16 flex-col items-center justify-center rounded-lg border text-sm font-medium shadow-[inset_0_1px_0_#ffffff2b,0_4px_0_var(--edge),0_8px_14px_#0006] active:translate-y-[3px] ${lobby.pontos === n ? 'border-accent bg-accent/20' : 'border-white/20 bg-[linear-gradient(180deg,#ffffff1c,#ffffff06)]'}`}
                >
                  <span>{n} pontos</span>
                  <span className="text-muted-foreground text-[11px] font-normal">{n - 2} {n - 2 === 1 ? 'ilha' : 'ilhas'} no meio</span>
                  <span className="text-muted-foreground text-[11px] font-normal">{MINUTOS_POR_PONTOS[n]} min</span>
                </button>
              ))}
            </div>
            <Button variant="outline" className="h-11" onClick={() => mudar((l) => ({ ...l, semente: Math.floor(Math.random() * 2 ** 31) }))}>
              Sortear outro trajeto
            </Button>
          </Cartao>

          <Cartao>
            <h2 className="font-heading text-lg font-bold">Barcos</h2>
            <div className="flex items-center justify-between gap-3 text-sm">
              Pessoas por barco
              <div className="flex items-center gap-2">
                <Button size="icon" variant="outline" aria-label="Menos" disabled={lobby.tamanho <= TAM_MIN} onClick={() => mudar((l) => ({ ...l, tamanho: l.tamanho - 1 }))}>
                  −
                </Button>
                <span className="w-6 text-center font-bold">{lobby.tamanho}</span>
                <Button size="icon" variant="outline" aria-label="Mais" disabled={lobby.tamanho >= TAM_MAX} onClick={() => mudar((l) => ({ ...l, tamanho: l.tamanho + 1 }))}>
                  +
                </Button>
              </div>
            </div>
            <Button className="h-12" disabled={lobby.participantes.length < TAM_MIN} onClick={() => mudar((l) => sortear(l))}>
              {lobby.barcos ? 'Sortear de novo' : 'Sortear os barcos'}
            </Button>
            {lobby.barcos > 0 && (
              <ul className="grid grid-cols-2 gap-2">
                {Array.from({ length: lobby.barcos }, (_, i) => i + 1).map((b) => (
                  <li key={b} className="bg-background/50 rounded-xl border p-2 text-sm">
                    <b>Barco {b}</b> <span className="text-muted-foreground">({porBarco(lobby, b).length})</span>
                    <div className="text-muted-foreground text-xs">{porBarco(lobby, b).map((p) => p.nome).join(', ')}</div>
                  </li>
                ))}
              </ul>
            )}
            {nSem > 0 && lobby.barcos > 0 && <p className="text-muted-foreground text-xs">{nSem} pessoa(s) sem barco.</p>}
          </Cartao>

          <Cartao>
            <Button className="h-12" disabled={!pronto.ok} onClick={() => mudar((l) => ({ ...l, fase: 'jogo' }))}>
              Começar a partida
            </Button>
            {!pronto.ok && <p className="text-muted-foreground text-xs">{pronto.motivo}</p>}
            {lobby.fase === 'jogo' && <p className="text-sm">Partida marcada como iniciada. As telas de função chegam na próxima etapa.</p>}
            <Button
              variant="destructive"
              className="h-11"
              onClick={() => {
                if (window.confirm('Encerrar a sala? Todos saem.')) mudar((l) => ({ ...l, fase: 'encerrada', liberada: false }))
              }}
            >
              Encerrar sala
            </Button>
          </Cartao>
        </>
      )}
    </Pagina>
  )
}
