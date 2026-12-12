import { corridaAsset } from "@/lib/organismo/asset";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, Maximize, Minimize, QrCode } from "lucide-react";
import { Entry, RoomInvite, parseCorridaLink, savedMesa, rememberMesa } from "./entrada";
import { unlockAudio, pumpAudio } from "@/lib/organismo/audio";
import {
  dica,
  GROUPS,
  groupMeta,
  monitorFor,
  slidersFor,
} from "@/lib/organismo/groups";
import { live, makeCode, session } from "@/lib/organismo/live";
import { canaisDoGrupo } from "@/lib/organismo/ondas";
import { bindTelaCheia } from "@/lib/organismo/tela-cheia";
import {
  ACCELS,
  createSim,
  ENV_LIMITS, resolveVotos,
  type Ambiente,
  applyPack,
  clock,
  fmt,
  GROUP_IDS,
  minutesOf,
  packState,
  pauseRace,
  pushLog,
  provaById,
  PROVAS,
  resetBody,
  startRace,
  step,
  type GroupId,
  type ProvaId,
} from "@/lib/organismo/model";
import { authorizeCorridaMesa, createSala, pullSala, pushGrupo, pushSala, releaseGrupo, abrirVotacao, votarSala, fecharVotacao, joinCorrida, disconnectCorrida, closeCorrida } from "@/lib/organismo/corrida-firestore";
import { CommonStrip, ControlSlider, Runner, toneClass } from "@/components/organismo/visuals";
import { Monitor } from "@/components/organismo/monitor";

function durLabel(min: number) {
  if (!Number.isFinite(min)) return "—";
  if (min >= 90) return `${fmt(min / 60, 1)} h`;
  return `${fmt(min, 0)} min`;
}

const ROOM_SESSION_KEY = "sistemas-em-corrida/sessao-v2";
function saveRoomSession() {
  try {
    if (session.mode !== "sala") {
      window.sessionStorage.removeItem(ROOM_SESSION_KEY);
      return;
    }
    window.sessionStorage.setItem(ROOM_SESSION_KEY, JSON.stringify({
      code: session.code, role: session.role, group: session.group,
    }));
  } catch { /* A sala não depende de armazenamento local. */ }
}

async function syncSala() {
  if(!session.code)return;
  const code=session.code;
  if(session.role==="professor"){
    const remote=await pullSala({data:{code}});
    if(!remote || session.code!==code||session.mode!=="sala"||session.role!=="professor")return;
    live.votacao.votos=remote.state.votacao.votos;
    live.votacao.aberta=remote.state.votacao.aberta;
    session.epoch=remote.epoch;
    session.occupied=remote.occupied;
    for(const g of GROUP_IDS){
      if(session.hostManual.has(g)){live.manual[g]=true;continue;}
      const command=remote.commands[g];
      if(command){Object.assign(live.controls[g],command);live.manual[g]=true;}
      else {if(live.manual[g])pushLog(live,`${groupMeta(g).nome}: piloto retomou o controle.`);live.manual[g]=false;}
    }
    const result=await pushSala({data:{code,state:structuredClone(packState(live))}});
    if(!result)session.note="A Mesa perdeu a autoridade da sala.";
    else session.note="";
    return;
  }
  if(session.role==="aluno"&&session.owned){
    const ack=await pushGrupo({data:{code,group:session.group,controls:live.controls[session.group],manual:true}});
    if(session.code!==code||session.mode!=="sala"||session.role!=="aluno")return;
    if(!ack){session.owned=false;session.note="O controle voltou à Mesa ou ao piloto. Retorne à seleção para assumir novamente.";}
  }
  const remote=await pullSala({data:{code}});
  if(!remote||session.code!==code||session.mode!=="sala")return;
  session.epoch=remote.epoch;session.occupied=remote.occupied;
  if(session.role==="aluno")session.owned=remote.owned.includes(session.group);
  applyPack(live,remote.state,session.role==="aluno"&&session.owned?session.group:null);
}

export function App() {
  const [tick, setTick] = useState(0);
  const [open, setOpen] = useState<GroupId | null>("musculo");
  const [setup, setSetup] = useState(true);
  const [joinCode, setJoinCode] = useState(() => parseCorridaLink()?.code ?? "");
  const [mesaReady,setMesaReady] = useState(false);
  const [mesaCode,setMesaCode] = useState(() => savedMesa());
  const joinedLink=useRef(false);
  const [entering,setEntering] = useState(false);
  const enter = async (f:()=>Promise<void>) => { if(entering)return;setEntering(true);try{await f();}finally{setEntering(false);} };
  const acc = useRef({ ui: 0, busy: false, sim:0 });
  const claiming = useRef(false);
  useEffect(() => {
    const link=parseCorridaLink();
    if(joinedLink.current || !link) return;
    joinedLink.current=true;
    // Consume the URL's action once; revisiting with Back will not rejoin.
    const clean=new URL(window.location.href);
    clean.searchParams.delete("sala"); clean.searchParams.delete("papel");
    window.history.replaceState(window.history.state,"",clean);
    void enter(() => joinSala(link.role,link.code));
  // The invite is an initial entry action; the join form remains available on error.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);


  useEffect(() => {
    let cancelled = false;
    try {
      if (joinedLink.current) return;
      const raw = window.sessionStorage.getItem(ROOM_SESSION_KEY);
      const record = raw ? JSON.parse(raw) : null;
      if (!record || !/^[A-Z0-9]{4}$/.test(record.code) ||
          !["professor", "aluno", "telao"].includes(record.role) || !GROUP_IDS.includes(record.group)) return;
      void joinCorrida(record.code, record.role, true).then(remote => {
        if (cancelled || session.screen !== "home" || session.mode !== "local") return;
        if (!remote || (record.role === "professor" && !remote.isHost)) {
          saveRoomSession();
          return;
        }
        applyPack(live, remote.state, null);
        session.code = record.code;
        session.role = record.role;
        session.group = record.group;
        session.epoch = remote.epoch;
        session.occupied = remote.occupied;
        if(session.role==="professor")for(const g of remote.blocked)session.hostManual.add(g);
        session.owned = session.role === "aluno" && remote.owned.includes(session.group);
        session.mode = "sala";
        session.screen = session.role === "aluno" && !session.owned ? "pick" : "play";
        if (session.role === "professor" && live.phase === "running") {
          pauseRace(live);
          session.note = "Sala recuperada. Confira os controles antes de retomar.";
        }
        setTick(n => n + 1);
      }).catch((e) => {
        if(cancelled||session.screen!=="home"||session.mode!=="local")return;
        const message=e instanceof Error && !("code" in e) ? e.message : "Não foi possível recuperar a sala. Confira a conexão.";
        session.note=message;setTick(n=>n+1);
      });
    } catch { /* Armazenamento indisponível ou inválido. */ }
    return () => { cancelled = true; };
  }, []);

  useEffect(()=>{
    const onOffline=()=>{
      if(session.mode!=="sala")return;
      if(session.role==="professor")pauseRace(live);
      session.note="Conexão interrompida. O último estado continua na tela.";
      setTick(n=>n+1);
    };
    window.addEventListener("offline",onOffline);
    return ()=>window.removeEventListener("offline",onOffline);
  },[]);
  useEffect(()=>{
    const onHidden=()=>{if(document.hidden&&session.mode==="sala"&&session.role==="professor"&&live.phase==="running"){pauseRace(live);session.note="Mesa em segundo plano: prova pausada.";void pushSala({data:{code:session.code,state:structuredClone(packState(live)),force:true}}).catch(()=>undefined);}};
    document.addEventListener("visibilitychange",onHidden);return ()=>document.removeEventListener("visibilitychange",onHidden);
  },[]);
  useEffect(() => {
    const tap = () => {unlockAudio();session.localSound=true;};
    window.addEventListener("pointerdown", tap);
    return () => window.removeEventListener("pointerdown", tap);
  }, []);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.25, (now - last) / 1000);
      last = now;
      const authority = session.mode === "local" || session.role === "professor";
      if (authority && session.screen === "play" && live.phase === "running") {
        acc.current.sim += dt * live.config.accel;
        while(acc.current.sim>=.1 && live.phase==="running"){step(live,.1);acc.current.sim-=.1;}
      } else acc.current.sim=0;
      const policy = session.role === "telao" ? live.config.somTelao : live.config.somAluno;
      pumpAudio({
        enabled: session.localSound && policy,
        phase: live.phase,
        fc: live.vitals.fc,
        ritmo: live.vitals.ritmo,
      });
      acc.current.ui += dt;
      if (acc.current.ui > 0.12) {
        acc.current.ui = 0;
        setTick((n) => n + 1);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(()=>{
    // Ownership heartbeats depend on wall clock, not frames. The simulator's
    // motion can stay throttled/paused without delaying network maintenance.
    const t=window.setInterval(()=>{
      if(session.mode!=="sala"||(session.screen!=="play"&&session.screen!=="pick")||acc.current.busy)return;
      acc.current.busy=true;
      const code=session.code;
      void syncSala().catch(e=>{
        if(session.mode!=="sala"||session.code!==code)return;
        session.note=e instanceof Error&&!("code" in e)?e.message:"Conexão interrompida. O último estado continua na tela.";
        if(session.role==="professor")pauseRace(live);
      }).finally(()=>{acc.current.busy=false;});
    },250);
    return ()=>clearInterval(t);
  },[]);

  void tick;
  const refresh = () => setTick((n) => n + 1);

  function goHome() {
    const code=session.code;
    if(session.mode==="sala"&&session.role==="aluno"&&session.owned){
      void pushGrupo({data:{code,group:session.group,controls:live.controls[session.group],manual:false}})
        .catch(()=>undefined).finally(()=>disconnectCorrida(code));
    } else if(session.mode==="sala"&&session.role==="professor"&&live.phase==="running"){
      pauseRace(live);
      void pushSala({data:{code,state:structuredClone(packState(live)),force:true}})
        .catch(()=>undefined).finally(()=>disconnectCorrida(code));
    } else if(code)disconnectCorrida(code);
    if (session.mode === "local" && live.phase === "running") pauseRace(live);
    session.screen = "home";session.mode="local";session.code="";session.owned=false;session.occupied=[];session.hostManual.clear();
    saveRoomSession();
    refresh();
  }

  function enterLocal(role: typeof session.role) {
    session.mode = "local";
    session.owned=false;session.hostManual.clear();
    session.role = role;
    session.code = "";
    session.note = "";
    session.screen = role === "aluno" ? "pick" : "play";
    if (role === "professor") setSetup(true);
    refresh();
  }

  async function openSala(role: typeof session.role) {
    const code = makeCode();
    session.hostManual.clear();session.owned=false;
    Object.assign(live,createSim());
    live.config.cenario="dinamico";live.votacao={aberta:false,definida:false,votos:{}};
    session.code = code;
    session.mode = "sala";
    session.role = role;
    session.note = "";
    session.screen = "home";
    try {
      await createSala({ data: { code,  state: packState(live) } });
      const epoch=await abrirVotacao({data:{code}});if(epoch===null)throw Error("Falha na votação");session.epoch=epoch;live.votacao.aberta=true;
    } catch (e) {
      disconnectCorrida(code);
      session.mode = "local";
      session.code = "";
      const reason = e instanceof Error && !("code" in e) ? e.message : "Não foi possível abrir a sala. Confira a conexão e a conta Google.";
      session.note = reason;
      session.screen="home";saveRoomSession();refresh();return;
    }
    session.screen=role==="aluno"?"pick":"play";
    rememberMesa(code); setMesaCode(code);
    saveRoomSession();
    refresh();
  }

  async function joinSala(role: typeof session.role, input = joinCode) {
    const code = input.trim().toUpperCase();
    session.owned=false;
    try {
      const remote = await joinCorrida(code, role);
      if (!remote) throw Error("Sala não encontrada.");
      applyPack(live, remote.state, null);
      session.epoch=remote.epoch;session.occupied=remote.occupied;
      session.code = code;
      session.mode = "sala";
      session.role = role;
      session.note = "";
      session.screen = role === "aluno" ? "pick" : "play";
      saveRoomSession();
    } catch {
      session.note = "Não achei essa sala. Confira o código.";
    }
    refresh();
  }

  async function claim(id: GroupId) {
    if(claiming.current)return;
    claiming.current=true;
    try {
      if(session.mode==="local"){
        for(const g of GROUP_IDS)live.manual[g]=false;
      }else{
        const code=session.code;
        const ack=await pushGrupo({data:{code,group:id,controls:live.controls[id],manual:true,claim:true}});
        if(session.mode!=="sala"||session.code!==code)return;
        if(!ack){session.note="Este sistema já foi assumido. Escolha outro.";return;}
        session.owned=true;session.note="";
      }
      live.manual[id]=true;session.group=id;session.screen="play";saveRoomSession();
    } catch {
      session.note="Não foi possível assumir o sistema. Ele pode já ter sido ocupado.";
    } finally {
      claiming.current=false;refresh();
    }
  }

  function toggleSound(which: "somAluno" | "somTelao") {
    unlockAudio();
    live.config[which] = !live.config[which];
    if (live.config[which]) session.localSound = true;
    refresh();
  }

  if (session.screen === "home" || session.screen === "join") {
    return <Entry
      code={joinCode} onCode={setJoinCode} busy={entering} note={session.note}
      mesaReady={mesaReady} mesaCode={mesaCode}
      onJoin={(role)=>void enter(()=>joinSala(role))}
      onEnsaio={enterLocal}
      onGoogle={()=>void enter(async()=>{
        try {
          await authorizeCorridaMesa();
          session.note=""; setMesaReady(true); setMesaCode(savedMesa());
        } catch(e) {
          session.note=e instanceof Error&&!("code" in e)?e.message:"Não foi possível validar a conta Google. Tente novamente.";
        }
        refresh();
      })}
      onCreate={()=>void enter(()=>openSala("professor"))}
      onResume={()=>void enter(async()=>{
        const code=savedMesa();
        if(!code)return;
        try {
          const remote=await joinCorrida(code,"professor",true);
          if(!remote?.isHost) throw Error("Sala indisponível.");
          applyPack(live,remote.state,null);
          session.mode="sala"; session.role="professor"; session.code=code; session.screen="play";
          session.epoch=remote.epoch; session.occupied=remote.occupied;
          session.hostManual=new Set(remote.blocked);
          if(live.phase==="running")pauseRace(live);
          session.note="Sala recuperada. Confira os controles antes de retomar.";
          saveRoomSession();
        } catch {
          session.note="Não foi possível retomar esta sala. Ela pode ter sido encerrada ou expirado.";
        }
        refresh();
      })}
    />;
  }

  if (session.screen === "pick") {
    return (
      <main className="shell pb-safe">
        <button className="gbtn gbtn-cyan mb-3 w-auto" onClick={goHome}>
          <img className="gbtn-ico gbtn-ico-sm" src={corridaAsset("/organismo/centro.jpg")} alt="" />
          <strong>Voltar</strong>
        </button>
        <h1 className="text-2xl font-bold">Qual sistema é o seu?</h1>
        <p className="mt-1 text-sm text-muted">Quem não for assumido fica no piloto automático.</p>
        {session.code ? (
          <p className="mt-2 text-sm">
            Sala <code className="sala">{session.code}</code>
          </p>
        ) : null}
        {session.note&&<p role="status">{session.note}</p>}
        <div className="icon-grid mt-4">
          {GROUPS.map((g) => (
            <button key={g.id} className={`gbtn ${toneClass(g.tone)}`} disabled={session.mode==="sala" && session.occupied.includes(g.id) && !(session.owned && session.group===g.id)} onClick={() => void claim(g.id)}>
              <img className="gbtn-ico" src={g.icon} alt="" />
              <span>
                <strong>{g.nome}</strong>
                <small>{session.mode==="sala"&&session.occupied.includes(g.id)?"Ocupado":g.sub}</small>
              </span>
            </button>
          ))}
        </div>
      </main>
    );
  }

  const meta = groupMeta(session.group);
  const prova = provaById(live.config.provaId);
  const wide = session.role === "telao";
  if (wide) return <Telao onExit={() => { if (session.mode === "local") { session.role = "professor"; refresh(); } else goHome(); }} />;

  return (
    <main className={`shell pb-safe ${session.role === "aluno" ? "group-shell" : ""}`}>
      <div className="sticky-top">
        <div className="mb-2 flex items-center gap-2">
          <button className="gbtn gbtn-cyan gbtn-round" onClick={goHome} aria-label="Voltar ao início">
            <ChevronLeft size={18} aria-hidden />
          </button>
          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-base font-bold">
              {session.role === "professor" ? "Mesa" : session.role === "telao" ? "Telão" : meta.nome}
            </p>
            {session.code ? <p className="text-xs font-semibold tracking-widest text-muted">{session.code}</p> : null}
          </div>
          <FullscreenButton className="gbtn gbtn-violet gbtn-round" />
        </div>
        {session.mode === "local" ? (
          <div className="mb-2 grid grid-cols-3 gap-2">
            {(
              [
                ["aluno", "Grupo", "gbtn-cyan", corridaAsset("/organismo/sensores.jpg")],
                ["professor", "Mesa", "gbtn-amber", corridaAsset("/organismo/centro.jpg")],
                ["telao", "Telão", "gbtn-coral", corridaAsset("/organismo/musculo.jpg")],
              ] as const
            ).map(([role, label, tone, icon]) => (
              <button
                key={role}
                className={`gbtn gbtn-mini ${tone} ${session.role === role ? "is-on" : ""}`}
                onClick={() => {
                  session.role = role;
                  refresh();
                }}
              >
                <img className="gbtn-ico gbtn-ico-sm" src={icon} alt="" />
                <strong>{label}</strong>
              </button>
            ))}
          </div>
        ) : null}
        {session.role === "professor" ? <CommonStrip /> : null}
      </div>

      {live.phase === "failed" || live.phase === "finished" ? (
        <div className={`banner mt-3 ${live.phase === "failed" ? "bad" : "good"}`} role="status">
          <p className="font-display text-lg font-bold">
            {live.phase === "finished" ? "Chegada" : "Prova interrompida"}
          </p>
          <p className="mt-1 text-sm">
            {live.failReason ?? "O organismo segurou a prova."} Tempo de prova {clock(live.simTime)}.
          </p>
        </div>
      ) : null}

      {session.role === "aluno" ? <Student key={session.group} onReselect={()=>void enter(async()=>{
        if(session.mode!=="sala"||!session.owned)return;
        const code=session.code,group=session.group;
        try {
          if(!await pushGrupo({data:{code,group,controls:live.controls[group],manual:false}}))
            throw Error("A posse mudou.");
          if(session.code!==code||session.role!=="aluno")return;
          session.owned=false; session.screen="pick";
          session.note="Posto liberado. Escolha um sistema disponível.";
          saveRoomSession();
        } catch {
          session.note="Não foi possível trocar de posto. Confira a conexão ou volte à seleção.";
        }
        refresh();
      })} swapping={entering} /> : null}
      {session.role === "professor" ? (
        <Professor
          setup={setup}
          setSetup={setSetup}
          open={open}
          setOpen={setOpen}
          onSound={toggleSound}
          onRefresh={refresh}
          onClosed={()=>{rememberMesa("");setMesaCode("");goHome();}}
        />
      ) : null}


      {session.note ? <p className="mt-2 text-xs font-semibold text-coral" role="status">{session.note}</p> : null}
      {session.role==="professor"&&<p className="mt-3 text-center text-xs text-muted">{prova.nome} · meta {fmt(live.config.ritmoAlvo,1)} km/h</p>}
    </main>
  );
}

function Student({onReselect,swapping}:{onReselect:()=>void;swapping:boolean}) {
  const meta = groupMeta(session.group);
  const reads = monitorFor(session.group, live);
  const canStart = session.mode === "local" && (live.phase === "ready" || live.phase === "paused" || live.phase === "failed" || live.phase === "finished");

  return (
    <div className={`student-panel group-${session.group} mt-3 grid gap-3`}>
      <div className="group-status"><img src={meta.icon} alt=""/><span>{session.mode==="local"?"Ensaio neste aparelho":session.owned?"Controle manual · conectado":"Piloto automático · sem posse"}</span>{(session.mode==="local" || !session.owned) && <button onClick={()=>{session.screen="pick";}}>{session.mode==="local" ? "Trocar grupo" : "Voltar à seleção"}</button>}</div>
      {session.mode==="sala" && session.owned && live.phase!=="running" &&
        <button type="button" className="corrida-entry-secondary" disabled={swapping} onClick={onReselect}>Liberar posto e escolher outro</button>}
      {live.votacao.aberta && live.phase==="ready" ? <VotePanel key={session.epoch}/> : null}
      <section className="well" aria-label="Monitor do grupo">
        <h3>Monitor</h3>
        <Monitor canais={canaisDoGrupo(session.group)} />
        <div className="reads">
          {reads.map((r) => (
            <div key={r.label} className={r.band ?? ""}>
              <span>{r.label}</span>
              <b className="num">{r.value}</b>
            </div>
          ))}
        </div>
      </section>
      <div className="group-controls grid gap-3">
        {slidersFor(session.group).map((spec) => (
          <ControlSlider key={spec.id} spec={spec} group={session.group} />
        ))}
      </div>
      <p className="group-hint card text-sm leading-relaxed">{dica(session.group, live)}</p>
      {session.mode === "sala" && live.phase === "ready" ? (
        <p className="text-center text-sm font-semibold">Aguardando a largada.</p>
      ) : null}
      {canStart ? (
        <button
          className="gbtn gbtn-mini gbtn-prova"
          disabled={live.votacao.aberta}
          onClick={() => {
            if (live.phase === "paused") live.phase = "running";
            else startRace(live);
          }}
        >
          <img className="gbtn-ico" src={corridaAsset("/organismo/musculo.jpg")} alt="" />
          <span>
            <strong>{live.phase === "paused" ? "Retomar" : live.phase === "ready" ? "Iniciar prova" : "Nova tentativa"}</strong>
            <small>Os outros sistemas seguem no piloto se ninguém assumiu</small>
          </span>
        </button>
      ) : null}
      {session.mode === "local" && live.phase === "running" ? (
        <button className="gbtn gbtn-mini gbtn-coral" onClick={() => pauseRace(live)}>
          <img className="gbtn-ico" src={corridaAsset("/organismo/pele.jpg")} alt="" />
          <span>
            <strong>Pausar</strong>
            <small>O corpo fica onde está</small>
          </span>
        </button>
      ) : null}
    </div>
  );
}

function Professor({
  setup,
  setSetup,
  open,
  setOpen,
  onSound,
  onRefresh,
  onClosed,
}: {
  setup: boolean;
  setSetup: (v: boolean) => void;
  open: GroupId | null;
  setOpen: (v: GroupId | null) => void;
  onSound: (which: "somAluno" | "somTelao") => void;
  onRefresh: () => void;
  onClosed: () => void;
}) {
  const [ending,setEnding]=useState(false);
  const [removing,setRemoving]=useState<GroupId|null>(null);
  const [removingBusy,setRemovingBusy]=useState(false);
  return (
    <div className="mt-3 grid gap-3">
      {session.mode === "sala" && <RoomInvite key={session.code} code={session.code} mesa />}
      <button className="prova-hit" onClick={() => setSetup(!setup)} aria-expanded={setup}>
        <img src={corridaAsset("/organismo/prova.jpg")} alt="Prova e ritmo" />
      </button>
      <BallotDesk onRefresh={onRefresh}/>
      <EnvironmentDesk onRefresh={onRefresh}/>
      {setup ? (
        <section className="card">
          <div className="grid grid-cols-2 gap-2">
            {PROVAS.map((p) => (
              <button
                key={p.id}
                disabled={live.phase!=="ready" || session.mode==="sala" || live.votacao.definida}
                className={`gbtn gbtn-mini ${
                  p.id === "5k"
                    ? "gbtn-cyan"
                    : p.id === "10k"
                      ? "gbtn-lime"
                      : p.id === "meia"
                        ? "gbtn-amber"
                        : "gbtn-coral"
                } ${live.config.provaId === p.id ? "is-on" : ""}`}
                onClick={() => {
                  if (live.phase !== "ready" || session.mode === "sala" || live.votacao.definida) return;
                  live.config.provaId = p.id;
                  live.config.ritmoAlvo = p.ritmo;
                  onRefresh();
                }}
              >
                <strong>{p.nome}</strong>
              </button>
            ))}
          </div>
          <p className="mt-3 text-sm font-semibold">Minutos de aula, no ritmo combinado</p>
          <div className="table-wrap mt-1">
            <table className="times">
              <thead>
                <tr>
                  <th>Prova</th>
                  {ACCELS.map((a) => (
                    <th key={a}>{a}×</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PROVAS.map((p) => (
                  <tr key={p.id}>
                    <th>{p.nome}</th>
                    {ACCELS.map((a) => (
                      <td key={a}>{durLabel(minutesOf(p.km, p.ritmo, a))}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm font-semibold">Aceleração</p>
          <div className="mt-1 flex gap-2">
            {ACCELS.map((a) => (
              <button
                key={a}
                className={`gbtn gbtn-cyan gbtn-mini ${live.config.accel === a ? "is-on" : ""}`}
                onClick={() => {
                  live.config.accel = a;
                  onRefresh();
                }}
              >
                <strong>{a}×</strong>
              </button>
            ))}
          </div>
          <label className="control gbtn-amber mt-3 block">
            <header>
              <div>
                <h3>Ritmo combinado</h3>
                <p>Meta da turma. O músculo no piloto tenta cumprir.</p>
              </div>
              <b className="num text-xl">{fmt(live.config.ritmoAlvo, 1)}</b>
            </header>
            <input
              className="slider"
              type="range"
              min={6}
              max={16}
              step={0.5}
              value={live.config.ritmoAlvo}
              aria-label="Ritmo combinado"
              disabled={live.phase!=="ready" || session.mode==="sala" || live.votacao.definida}
              onChange={(e) => {
                live.config.ritmoAlvo = Number(e.target.value);
                onRefresh();
              }}
            />
          </label>
        </section>
      ) : null}

      <div className="grid gap-2">
        <SoundToggle
          label="Alunos"
          on={live.config.somAluno}
          onClick={() => onSound("somAluno")}
        />
        <SoundToggle label="Telão" on={live.config.somTelao} onClick={() => onSound("somTelao")} />
      </div>

      <div className="grid gap-2">
        {session.mode === "sala" && live.phase === "ready" ? (
          <p className="text-sm text-muted">Antes de largar, ajuste os comandos dos grupos assumidos a partir da meta e dos monitores. Nesses grupos, os comandos não se ajustam sozinhos.</p>
        ) : null}
        {live.phase !== "running" ? (
          <button
            className="gbtn gbtn-lime"
            disabled={live.phase==="ready" && (live.votacao.aberta || (session.mode==="sala"&&!live.votacao.definida))}
            onClick={() => {
              if (live.phase === "paused") live.phase = "running";
              else startRace(live);
              setSetup(false);
              onRefresh();
            }}
          >
            <img className="gbtn-ico" src={corridaAsset("/organismo/musculo.jpg")} alt="" />
            <span>
              <strong>{live.phase === "paused" ? "Retomar" : live.phase === "ready" ? "Largar" : "Nova tentativa"}</strong>
              <small>A turma começa no mesmo corpo</small>
            </span>
          </button>
        ) : (
          <button className="gbtn gbtn-coral" onClick={() => { pauseRace(live); onRefresh(); }}>
            <img className="gbtn-ico" src={corridaAsset("/organismo/pele.jpg")} alt="" />
            <span>
              <strong>Pausar</strong>
              <small>A prova fica onde está</small>
            </span>
          </button>
        )}
        <button
          className="gbtn gbtn-violet"
          onClick={() => {
            resetBody(live);
            onRefresh();
          }}
        >
          <img className="gbtn-ico" src={corridaAsset("/organismo/renal.jpg")} alt="" />
          <span>
            <strong>Reiniciar corpo</strong>
            <small>Volta o repouso. As decisões ficam.</small>
          </span>
        </button>
      </div>

      {session.code && live.phase !== "running" ? (
        <div className="card text-center text-sm">
          <div className="mt-2">
            <button type="button" className="rounded border border-line px-3 py-2" onClick={()=>setEnding(!ending)}>{ending?"Cancelar":"Encerrar a sala"}</button>
            {ending && <div className="mt-2" role="group" aria-label="Confirmação do encerramento">
              <p>Os grupos e o telão deixam de receber atualizações. Esta sala não poderá ser reaberta.</p>
              <button type="button" className="mt-2 rounded border border-line px-3 py-2" onClick={async()=>{
                try { if(await closeCorrida(session.code))onClosed(); }
                catch {session.note="Não foi possível encerrar a sala.";onRefresh();}
              }}>Confirmar encerramento</button>
            </div>}
          </div>
        </div>
      ) : null}

      <section className="grid gap-2">
        {GROUPS.map((g) => {
          const human = live.manual[g.id];
          const alunoNoPosto = session.mode==="sala" && human && !session.hostManual.has(g.id)
            && session.occupied.includes(g.id);
          return (
            <div key={g.id}>
              <button
                className={`gbtn ${toneClass(g.tone)} ${open === g.id ? "is-on" : ""}`}
                onClick={() => {setRemoving(null);setOpen(open === g.id ? null : g.id);}}
              >
                <img className="gbtn-ico" src={g.icon} alt="" />
                <span>
                  <strong>{g.nome}</strong>
                  <small>{human ? "Grupo assumiu" : "Piloto automático"}</small>
                </span>
              </button>
              {open === g.id ? (
                <div className="mt-2 grid gap-3">
                  {slidersFor(g.id).map((spec) => (
                    <ControlSlider key={spec.id} spec={spec} group={g.id} />
                  ))}
                  {session.mode==="sala"&&human&&!session.hostManual.has(g.id)&&<button className={`gbtn ${toneClass(g.tone)}`} onClick={async()=>{try{const ok=await releaseGrupo({data:{code:session.code,group:g.id,block:true}});if(!ok)throw Error();session.hostManual.add(g.id);live.manual[g.id]=true;onRefresh();}catch{session.note="Não foi possível assumir o controle.";onRefresh();}}}>Mesa: assumir este sistema</button>}
                  {alunoNoPosto ? <>
                    <button type="button" className="corrida-entry-secondary" onClick={()=>setRemoving(g.id)}>Retirar grupo do posto</button>
                    {removing===g.id && <div className="card" role="group" aria-label="Confirmar retirada do posto">
                      <p>Este posto volta ao piloto e fica livre. O grupo pode voltar pelo mesmo código.</p>
                      <div className="corrida-invite-actions">
                        <button type="button" className="corrida-entry-secondary" disabled={removingBusy} onClick={()=>setRemoving(null)}>Cancelar retirada</button>
                        <button type="button" className="corrida-entry-secondary" disabled={removingBusy} onClick={async()=>{
                          if(removingBusy)return;
                          setRemovingBusy(true);
                          try {
                            if(!await releaseGrupo({data:{code:session.code,group:g.id,block:false}}))throw Error();
                            live.manual[g.id]=false;session.note="";setRemoving(null);
                          } catch {
                            session.note="Não foi possível retirar o grupo do posto.";
                          } finally {setRemovingBusy(false);onRefresh();}
                        }}>Confirmar retirada</button>
                      </div>
                    </div>}
                  </> : <button
                    className={`gbtn ${toneClass(g.tone)}`}
                    onClick={async () => {
                      if(session.mode==="sala"){
                        try { const ok=await releaseGrupo({data:{code:session.code,group:g.id,block:!human}});if(!ok)throw Error(); }catch{session.note="Não foi possível alterar a posse.";onRefresh();return;}
                        if(human){session.hostManual.delete(g.id);live.manual[g.id]=false;}else{session.hostManual.add(g.id);live.manual[g.id]=true;}
                      }else live.manual[g.id]=!human;
                      onRefresh();
                    }}
                  >
                    <img className="gbtn-ico" src={g.icon} alt="" />
                    <span>
                      <strong>{human ? "Devolver ao piloto" : "Intervir neste grupo"}</strong>
                      <small>{human ? "O automático volta a cuidar" : "A mesa segura os controles"}</small>
                    </span>
                  </button>}
                </div>
              ) : null}
            </div>
          );
        })}
      </section>

      <Log />

      <details className="card">
        <summary className="cursor-pointer font-display font-bold">Mapa dos oito grupos</summary>
        <img className="mt-3 rounded-xl" src={corridaAsset("/organismo/mapa.jpg")} alt="Fluxo de informação entre os sistemas do organismo" />
      </details>
    </div>
  );
}

function FullscreenButton({ className }: { className?: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => ref.current ? bindTelaCheia(ref.current) : undefined, []);
  return <button ref={ref} type="button" className={className} aria-label="Tela cheia">
    <Maximize size={18} className="fs-enter" aria-hidden />
    <Minimize size={18} className="fs-exit" aria-hidden />
  </button>;
}

function Telao({ onExit }: { onExit: () => void }) {
  const [inviteOverride,setInviteOverride]=useState<{phase:string;open:boolean}|null>(null);
  const showInvite=inviteOverride?.phase===live.phase?inviteOverride.open:live.phase==="ready";
  const setShowInvite=(open:boolean)=>setInviteOverride({phase:live.phase,open});
  const v = live.vitals;
  const prova = provaById(live.config.provaId);
  const history=useRef<{t:number;vo2:number}[]>([]);
  if(history.current.length && live.simTime<history.current[history.current.length-1].t)history.current=[];
  if(!history.current.length||live.simTime-history.current[history.current.length-1].t>=1){history.current.push({t:live.simTime,vo2:v.vo2});if(history.current.length>100)history.current.shift();}
  const points=history.current, first=points[0]?.t??0,last=points.at(-1)?.t??first;
  const chart=points.map((p,i)=>`${i?'L':'M'}${(5+310*(p.t-first)/Math.max(1,last-first)).toFixed(1)},${(75-70*Math.min(4,Math.max(0,p.vo2))/4).toFixed(1)}`).join(' ');
  const pct = Math.max(0, Math.min(100, v.dist / prova.km * 100));
  const pace = v.ritmo > 0.05 ? clock(Math.round(3600 / v.ritmo)) : "—";
  const metric = (label: string, value: string, unit = "") => (
    <div className="tv-metric"><span>{label}</span><strong>{value} <small>{unit}</small></strong></div>
  );
  return <main className="tv-stage">
    <header className="tv-header"><h1>Sistemas em Corrida</h1><span>{live.phase === "running" ? "Em prova" : live.phase === "finished" ? "Chegada" : live.phase === "failed" ? "Prova interrompida" : live.phase === "paused" ? "Pausada" : "Aguardando largada"}</span>{session.mode === "sala" && <button type="button" aria-label="Mostrar convite e QR da sala" aria-expanded={showInvite} onClick={()=>setShowInvite(!showInvite)}><QrCode /></button>}<button onClick={onExit} aria-label="Sair do telão"><ChevronLeft /></button><FullscreenButton /></header>
    {showInvite && session.mode === "sala" && <div className="corrida-tv-invite"><RoomInvite code={session.code} dismiss={()=>setShowInvite(false)} /></div>}
    <section className="tv-summary">
      {metric(live.votacao.definida ? "Meta votada" : "Meta de referência", clock(Math.round(prova.km / live.config.ritmoAlvo * 3600)))}
      {metric("Tempo decorrido", clock(live.simTime))}
      <div className="tv-metric"><span>Ritmo atual</span><strong>{pace} <small>min/km</small> · {fmt(v.ritmo, 1)} <small>km/h</small></strong></div>
    </section>
    <section className="tv-race">
      <div className="tv-distance">{metric("Percorrida", fmt(v.dist, 2), "km")}{metric("Distância total", fmt(prova.km, 2), "km")}{metric("Restante", fmt(Math.max(0, prova.km-v.dist), 2), "km")}</div>
      <div className="tv-course"><div className="tv-athlete" style={{left: `${pct}%`}}><Runner pace={v.ritmo} dist={v.dist} total={prova.km} large /></div><div className="tv-finish" aria-label="Chegada">🏁</div><div className="tv-track"><i style={{width: `${pct}%`}} /></div></div>
      <div className="tv-progress"><span>0 km</span><b>{fmt(pct, 1)}% concluído</b><span>{fmt(prova.km, 2)} km</span></div>
      {live.failReason && <p role="status">{live.failReason}</p>}
    </section>
    <section className="tv-env"><h2>Condições ambientais</h2><div className="tv-env-grid">
      {metric("Temperatura",fmt(v.ambiente.temperatura,1),"°C")}
      {metric("Umidade",fmt(v.ambiente.umidade,0),"%")}
      {metric("Pressão atmosférica",fmt(v.ambiente.pressao,0),"mmHg")}
      <div className="tv-metric"><span>Vento · {windDirection(v.ambiente.direcao,v.ambiente.vento)}</span><strong><i style={{display:"inline-block",transform:`rotate(${v.ambiente.direcao}deg)`}}>→</i> {fmt(v.ambiente.vento,0)} <small>km/h</small></strong></div>
      {metric("Inclinação",fmt(v.ambiente.inclinacao,1),"%")}
      {metric("Radiação solar",fmt(v.ambiente.radiacao,0),"W/m²")}
    </div></section>
    <section className="tv-oxygen">{metric("Consumo de oxigênio · VO₂",fmt(v.vo2,2),"L/min")}{metric("VO₂ relativo",fmt(v.vo2*1000/70,1),"mL/kg/min")}<div className="tv-vo2-chart"><span>VO₂ · evolução recente (L/min)</span><svg viewBox="0 0 320 80" role="img" aria-label="Curva do consumo de oxigênio"><path d="M5 5V75H315" stroke="#b6c4d2" fill="none"/><path d={chart} fill="none" stroke="#0d9488" strokeWidth="3" strokeLinejoin="round"/></svg></div></section>
  </main>;
}

function SoundToggle({ label, on, onClick }: { label: string; on: boolean; onClick: () => void }) {
  return (
    <button className={`gbtn gbtn-som ${on ? "" : "is-off"}`} aria-pressed={on} onClick={onClick}>
      <img className="gbtn-ico ico-som" src={corridaAsset("/organismo/som.jpg")} alt="" />
      <span>
        <strong>{on ? "Som ligado" : "Som desligado"}</strong>
        <small>{label}</small>
      </span>
    </button>
  );
}

function Log() {
  if (live.log.length === 0) return null;
  return (
    <section className="card" aria-live="polite">
      <h2 className="font-display text-base">O que o corpo avisou</h2>
      <ul className="mt-2 grid gap-1 text-sm">
        {live.log.slice(0, 5).map((line, i) => (
          <li key={`${line.t}-${i}`}>
            <span className="num text-muted">{clock(line.t)} </span>
            {line.text}
          </li>
        ))}
      </ul>
    </section>
  );
}

function windDirection(deg:number,speed:number){
  if(speed<.2)return "Calmo";
  const a=((deg%360)+360)%360;
  if(a<=22.5||a>=337.5)return "Favorável";
  if(a>=157.5&&a<=202.5)return "Contrário";
  if(a>=67.5&&a<=112.5||a>=247.5&&a<=292.5)return "Lateral";
  return "Oblíquo";
}
function VotePanel(){
  const saved=live.votacao.votos[session.group];
  const [provaId,setProva]=useState<ProvaId>(saved?.provaId??"10k");
  const [ritmo,setRitmo]=useState(saved?.ritmo??11);
  const [note,setNote]=useState("");
  return <section className="card ballot"><h3 className="font-bold">Voto do grupo</h3><div className="flex gap-2"><select aria-label="Distância" value={provaId} onChange={e=>setProva(e.target.value as ProvaId)}>{PROVAS.map(p=><option key={p.id} value={p.id}>{p.nome}</option>)}</select><label>Velocidade <input type="number" aria-label="Velocidade da meta" min={6} max={16} step={.5} value={ritmo} onChange={e=>setRitmo(Number(e.target.value))}/> km/h</label></div><p>Meta: {clock(Math.round(provaById(provaId).km/Math.max(ritmo,1)*3600))} · {clock(Math.round(3600/Math.max(ritmo,1)))} min/km</p><button className="gbtn gbtn-mini gbtn-violet" disabled={ritmo<6||ritmo>16||!Number.isFinite(ritmo)||(session.mode==="sala"&&!session.owned)} onClick={async()=>{const voto={provaId,ritmo};try{const ok=session.mode==="local"||await votarSala({data:{code:session.code,group:session.group,epoch:session.epoch,voto}});if(ok){live.votacao.votos[session.group]=voto;setNote("Voto registrado.");}else setNote("Votação fechada ou posse expirada.");}catch{setNote("Voto não registrado.");}}}>Registrar voto</button><small role="status">{note|| (saved?"Voto anterior registrado.":"")}</small></section>;
}
function BallotDesk({onRefresh}:{onRefresh:()=>void}){
  const [note,setNote]=useState("");
  return <section className="card"><h2 className="font-display font-bold">Meta coletiva</h2><p>{live.votacao.definida?`Meta votada: ${provaById(live.config.provaId).nome} · ${fmt(live.config.ritmoAlvo,1)} km/h`:live.votacao.aberta?`${Object.keys(live.votacao.votos).length}/8 grupos votaram.`:"Votação fechada."}</p>{live.phase==="ready"&&<div className="grid gap-2 mt-2"><button className="gbtn gbtn-mini gbtn-violet" onClick={async()=>{try{if(session.mode==="sala"){const epoch=await abrirVotacao({data:{code:session.code}});if(epoch===null)throw Error();session.epoch=epoch;}live.votacao={aberta:true,definida:false,votos:{}};setNote("");onRefresh();}catch{setNote("Não foi possível abrir a votação.");}}}>{live.votacao.aberta?"Reabrir votação (zera votos)":"Abrir votação"}</button>{live.votacao.aberta&&<><p className="text-sm">Um voto por grupo. Distância por pluralidade; ritmo pela mediana dos votos da distância vencedora. Empate exige nova votação.</p><div className="grid grid-cols-2 gap-1 text-xs">{PROVAS.map(p=><span key={p.id}>{p.nome}: {Object.values(live.votacao.votos).filter(v=>v?.provaId===p.id).length} votos</span>)}</div><button className="gbtn gbtn-mini gbtn-lime" onClick={async()=>{try{const local=resolveVotos(live.votacao.votos);const remote=session.mode==="sala"?await fecharVotacao({data:{code:session.code}}):null;const result=session.mode==="sala"?remote?.result:local;if(!result){setNote("Sem decisão: empate, nenhum voto ou votação alterada. Confira os votos.");return;}if(remote)live.votacao.votos=remote.votos;live.votacao.aberta=false;live.votacao.definida=true;live.config.provaId=result.provaId;live.config.ritmoAlvo=result.ritmo;setNote("Meta definida pela turma.");onRefresh();}catch{setNote("Não foi possível apurar.");}}}>Apurar e confirmar meta</button></>}</div>}<p role="status" className="text-sm">{note}</p></section>;
}
const envLabels:Record<keyof Ambiente,string>={temperatura:"Temperatura (°C)",umidade:"Umidade (%)",pressao:"Pressão atmosférica (mmHg)",vento:"Vento (km/h)",direcao:"Direção (0° favorável, 180° contrário)",inclinacao:"Inclinação (%)",radiacao:"Radiação (W/m²)"};
function EnvironmentDesk({onRefresh}:{onRefresh:()=>void}){
  return <section className="card"><h2 className="font-display font-bold">Ambiente da prova</h2><div className="grid gap-1 mt-2"><label>Modo <select aria-label="Cenário ambiental" value={live.config.cenario} onChange={e=>{const mode=e.target.value as typeof live.config.cenario;if(mode==="manual")live.config.ambienteManual={...live.vitals.ambiente};live.config.cenario=mode;onRefresh();}}><option value="referencia">Referência estável</option><option value="dinamico">Dinâmico</option><option value="manual">Intervenção da Mesa</option></select></label>{live.config.cenario==="manual"&&(Object.keys(ENV_LIMITS) as (keyof Ambiente)[]).map(k=><label key={k} className="text-sm">{envLabels[k]} <input type="number" min={ENV_LIMITS[k][0]} max={ENV_LIMITS[k][1]} step={k==="inclinacao"?.5:1} value={live.config.ambienteManual[k]} onChange={e=>{const n=Number(e.target.value);if(Number.isFinite(n))live.config.ambienteManual[k]=Math.min(ENV_LIMITS[k][1],Math.max(ENV_LIMITS[k][0],n));onRefresh();}}/></label>)}</div><p className="text-sm text-muted">A alteração modifica o ambiente e não os controles dos grupos. Transições físicas filtradas.</p></section>;
}
