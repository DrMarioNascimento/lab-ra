import * as firestore from "firebase/firestore";
import { acompanhar, limpar } from "../../../../inatividade.mjs";
import { initializeApp } from "firebase/app";
import {
  browserSessionPersistence, browserPopupRedirectResolver, connectAuthEmulator, GoogleAuthProvider, initializeAuth,
  signInAnonymously, signInWithPopup,
} from "firebase/auth";
import {
  type Transaction, connectFirestoreEmulator, doc, getDocFromServer, getFirestore, onSnapshot, runTransaction,
  serverTimestamp, Timestamp, type DocumentData,
} from "firebase/firestore";
import { asPack, createSim, GROUP_IDS, packState, resolveVotos, type Controls, type GroupId, type Pack, type Vitals, type Voto } from "./model";

export type NetworkRole = "professor" | "aluno" | "telao";
type Role = NetworkRole;
type Member = {role: "aluno" | "telao"; group: GroupId | null; generation: string | null};
type Claim = {uid: string; generation: string; seenAt: Timestamp; blocked: boolean; values: Controls[GroupId]};
type Vote = Voto & {uid: string; epoch: number; generation: string};
type Ballot = {open: boolean; epoch: number};
type Projection = {
  phase: Pack["phase"]; simTime: number; failReason: string | null;
  goal: Pick<Pack["config"], "provaId" | "ritmoAlvo" | "somAluno" | "somTelao">;
  defined: boolean; occupied: GroupId[];
  vitals: Pick<Vitals, "dist" | "ritmo" | "vo2" | "ambiente" | "fc">;
  stride: number;
};
type Restricted = {group: GroupId; vitals: Partial<Vitals>; values: Controls[GroupId]; common:Projection};
const groupVitals: Record<GroupId, (keyof Vitals)[]> = {
  sensores: ["hz", "hzEnviado", "qHz", "qEnviado", "mHz", "mEnviado", "pas", "pad", "pam", "po2", "pco2", "temp"],
  centro: ["hzEnviado", "qEnviado", "mEnviado", "co2Central", "rpe", "fadigaCentral", "snsEf", "psnsEf"],
  coracao: ["snsEf", "psnsEf", "fcComando", "fc", "dc", "vsEfetivo", "pam", "pas", "pad"],
  resp: ["po2", "pco2", "ve", "vsEfetivo", "volume"], renal: ["volume", "na", "k", "urinaL", "pam", "adh"],
  endo: ["adrenalina", "neAdrenal", "nePlasma", "insulina", "cortisol", "adh", "aldo", "glicemia"],
  musculo: ["ritmoPedido", "atp", "glicogenio", "fadigaLocal"], pele: ["temp", "suorL", "evap", "volume"],
};
const CHECKPOINT_MS = 10000;
const HEARTBEAT_MS = 7300;
const COMMAND_MS = 850;
const COMMAND_REFILL_MS = 60000;
const COMMAND_BURST = 2;
const CLAIM_MS = 12000;
const ROOM_MS = 7 * 60 * 60 * 1000;
// A posse definitiva é verificada pelo Firestore. Para a exibição, estimar o
// horário na própria origem HTTPS, sem depender de relógios iguais nos celulares.
// Uma única consulta por conexão. O ensaio e o emulador continuam sem tráfego externo.
async function networkClock() {
  let origin = Date.now() - performance.now();
  if (typeof location !== "undefined" && location.protocol === "https:" && !isEmu) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1500);
    try {
      const start = performance.now();
      const res = await fetch(location.pathname, {method:"HEAD", mode:"same-origin", credentials:"omit",
        cache:"no-store", referrerPolicy:"no-referrer", signal:controller.signal});
      const end = performance.now(), epoch = Date.parse(res.headers.get("date") || "");
      const age = Number(res.headers.get("age") || 0);
      if (res.ok && Number.isFinite(epoch) && Number.isFinite(age) && age >= 0)
        origin = epoch + 500 + age * 1000 - (start + end) / 2;
    } catch { /* Sem cabeçalho de hora, só a estimativa local fica indisponível. */ }
    finally { clearTimeout(timer); }
  }
  return () => origin + performance.now();
}
const defaults = () => packState(createSim());
const round = (n: number, digits: number) => Number(n.toFixed(digits));
const env = import.meta.env;
const isEmu = env.VITE_CORRIDA_EMULATOR === "1" && typeof location!=="undefined" && /^(127\.0\.0\.1|localhost)$/.test(location.hostname);
const emulatorProject = env.VITE_CORRIDA_PROJECT_ID || "demo-corrida";
const isConfigured = isEmu || Boolean(env.VITE_CORRIDA_API_KEY && env.VITE_CORRIDA_AUTH_DOMAIN && env.VITE_CORRIDA_APP_ID && env.VITE_CORRIDA_PROJECT_ID);
const cfg = isEmu ? {apiKey: "demo-local", projectId: emulatorProject, authDomain: "localhost", appId: "1:123:web:corrida"}
  : {apiKey: env.VITE_CORRIDA_API_KEY, projectId: env.VITE_CORRIDA_PROJECT_ID, authDomain: env.VITE_CORRIDA_AUTH_DOMAIN, appId: env.VITE_CORRIDA_APP_ID};
const sdk = isConfigured ? initializeApp(cfg, "sistemas-em-corrida") : null;
const auth = sdk ? initializeAuth(sdk, {persistence: browserSessionPersistence, popupRedirectResolver:browserPopupRedirectResolver}) : null;
const db = sdk ? getFirestore(sdk) : null;
if (isEmu && auth && db) {
  connectAuthEmulator(auth, "http://127.0.0.1:" + (env.VITE_CORRIDA_AUTH_PORT || "9099"), {disableWarnings: true});
  connectFirestoreEmulator(db, "127.0.0.1", Number(env.VITE_CORRIDA_FIRESTORE_PORT || "8081"));
}
// Firebase documents mock provider credentials for noninteractive Auth Emulator
// testing. This branch is eliminated by the production Vite build. It can only
// run on localhost against the explicit demo project and synthetic addresses.
if(import.meta.env.VITE_CORRIDA_EMULATOR==="1" && isEmu && emulatorProject==="demo-corrida" && auth){
  const emulatedAuth=auth;
  const testWindow=window as Window & {__corridaEmulatorLogin?:(email:string)=>Promise<void>};
  testWindow.__corridaEmulatorLogin=async (email:string)=>{
    if(!/^[a-z0-9._-]+@example\.test$/.test(email))throw Error("Esperava um endereço de teste em example.test.");
    const {signInWithCredential}=await import("firebase/auth");
    const mock=JSON.stringify({sub:"corrida-qa-"+email,email,email_verified:true});
    await signInWithCredential(emulatedAuth,GoogleAuthProvider.credential(mock));
  };
}
// No SDK initialization or production network traffic without explicit project configuration.
const ref = (code: string, ...path: string[]) => doc(db!, ["salasCorrida", code, ...path].join("/"));
const ownAllow = (uid: string) => doc(db!, "config", "corrida-mestres", "usuarios", uid);
const parse = <T>(d?: DocumentData) => {
  if (!d || typeof d.j !== "string") return null;
  try { return JSON.parse(d.j) as T; } catch { return null; }
};
const serialize = (payload: unknown, revision: number) => ({j: JSON.stringify(payload), revision});
const serverGet = (r: ReturnType<typeof ref>) => bounded(getDocFromServer(r));
function bounded<T>(work:Promise<T>, ms=8000) {
  return new Promise<T>((resolve,reject)=>{
    const timer=setTimeout(()=>reject(Error("O Firebase não respondeu a tempo.")),ms);
    void work.then(resolve,reject).finally(()=>clearTimeout(timer));
  });
}
// Unlike the offline write queue, transactions fail when the backend cannot
// confirm the operation. No local Firestore mutation becomes authoritative.
const confirmed = <T>(f:Parameters<typeof runTransaction<T>>[1]) =>
  bounded(runTransaction(db!, f, {maxAttempts:2}));

async function identity(role: Role, interactive = false) {
  if (!auth) throw Error("A sala da turma ainda não foi configurada. O ensaio local continua disponível.");
  await bounded(auth.authStateReady());
  if (role === "professor") {
    const current = auth.currentUser;
    if (current && !current.isAnonymous && current.providerData.some(p => p.providerId === "google.com")) return current;
    if (!interactive) throw Error("Entre com a conta Google autorizada da Mesa.");
    return (await signInWithPopup(auth, new GoogleAuthProvider())).user;
  }
  return auth.currentUser ?? (await bounded(signInAnonymously(auth))).user;
}

function publicView(p: Pack, occupied: GroupId[]): Projection {
  const {provaId, ritmoAlvo, somAluno, somTelao} = p.config;
  const {dist, ritmo, vo2, ambiente, fc} = p.vitals;
  return {phase:p.phase, simTime:round(p.simTime, 1), failReason:p.failReason,
    goal:{provaId, ritmoAlvo, somAluno, somTelao}, defined:p.votacao.definida, occupied,
    vitals:{dist:round(dist, 4), ritmo:round(ritmo, 2), vo2:round(vo2, 3), ambiente, fc:round(fc, 1)},
    stride:round(p.controls.musculo.passada, 2)};
}

function restrictedView(p: Pack, group: GroupId, common:Projection): Restricted {
  return {group, common, vitals:Object.fromEntries(groupVitals[group].map(k => [k, round(p.vitals[k] as number, 3)])), values:p.controls[group]};
}
function hydrate(p: Projection, privateView: Restricted | null, ballot: Ballot, vote: Voto | undefined) {
  const out = defaults();
  out.phase = p.phase; out.simTime=p.simTime; out.failReason=p.failReason;
  Object.assign(out.config, p.goal);
  Object.assign(out.vitals, p.vitals);
  out.controls.musculo.passada=p.stride;
  out.votacao={aberta:ballot.open, definida:p.defined, votos:privateView && vote ? {[privateView.group]:vote}:{}};
  if (privateView) {
    Object.assign(out.vitals, privateView.vitals);
    Object.assign(out.controls[privateView.group], privateView.values);
  }
  return out;
}

class Room {
  private closeWatches: (() => void)[] = [];
  private closeGroupWatches: (() => void)[] = [];
  private closeVoteWatches: (() => void)[] = [];
  private closeDisplay: (()=>void) | null = null;
  private claims: Partial<Record<GroupId,Claim>> = {};
  private votes: Partial<Record<GroupId,Vote>> = {};
  private memberGroup: GroupId | null = null;
  private ownClaim: Claim | null = null;
  private ballot: Ballot = {epoch:0,open:false};
  private display: Projection | null = null;
  private privateView: Restricted | null = null;
  private previous = new Map<string, string>();
  private lastPublish = 0;
  private lastCheckpoint = 0;
  private publishing: Promise<void> | null = null;
  private apurando = false;
  private revision = 0;
  private lastMeta = "";
  private lastCommand = "";
  private lastHeartbeat = 0;
  private credits = COMMAND_BURST;
  private lastRefill = 0;
  private broken = false;
  private expired = false;
  private active = true;
  private pararSinal?: () => void;
  manterSala() {
    if (this.role === 'professor') {
      this.pararSinal = acompanhar(firestore, db!, 'salasCorrida/' + this.code, this.uid, 'hostUid', () => this.active && !this.expired && !this.broken);
    }
  }
  private lockRelease: (()=>void) | null=null;
  hostPack: Pack | null = null;
  constructor(readonly code: string, readonly role: Role, readonly uid: string, private readonly now: () => number) {}
  roomRef(...path: string[]) { return ref(this.code, ...path); }

  private listen(path: string[], f: (d?: DocumentData) => void, bag: (()=>void)[] | null = this.closeWatches, onError?: () => void) {
    const clean = onSnapshot(this.roomRef(...path), {includeMetadataChanges:true}, snap => {
      if(!this.active || snap.metadata.fromCache || snap.metadata.hasPendingWrites) return;
      f(snap.data());
    }, () => { if(!this.active)return; if(onError)onError();else this.broken=true; });
    bag?.push(clean);
    return clean;
  }
  private stopGroupWatches() {
    this.closeGroupWatches.splice(0).forEach(f => f());
    this.privateView = null; this.ownClaim = null;
  }
  close() {
    this.pararSinal?.();this.active=false;this.lockRelease?.();this.lockRelease=null;
    this.stopGroupWatches(); this.closeWatches.splice(0).forEach(f => f());
    this.stopVoteWatches(); this.closeDisplay?.();this.closeDisplay=null;
  }

  private async checkHost(tx:Transaction) {
    if (!this.active || this.role !== "professor") throw Error("Mesa inativa.");
    const current = (await tx.get(this.roomRef("views", "display"))).data();
    if (!this.active || Number(current?.revision) !== this.revision)
      throw Error("A Mesa mudou em outro dispositivo. Retome a sala antes de continuar.");
  }
  async initialize() {
    if (this.role === "professor") {
      // Same-browser peers must not advance one room in two tabs. Authentication
      // remains the server-side authority, not this convenience lock.
      if(navigator.locks)await new Promise<void>((resolve,reject)=>{
        void navigator.locks.request("corrida-mesa:"+this.code,{ifAvailable:true},async lock=>{
          if(!lock){reject(Error("A Mesa já está aberta em outra aba deste navegador."));return;}
          await new Promise<void>(unlock=>{this.lockRelease=unlock;resolve();});
        }).catch(reject);
      });
      // Ao reassumir, reservar a revisão antes de aceitar qualquer comando.
      // A Mesa anterior não pode publicar, liberar grupos ou encerrar a sala.
      const restored = await confirmed(async tx => {
        const output = this.roomRef("views","display");
        const [pack, ballot, display] = await Promise.all([
          tx.get(this.roomRef("views","mesa")), tx.get(this.roomRef("ballot","current")), tx.get(output)]);
        const state = asPack(parse<Pack>(pack.data()));
        if (!state || !ballot.exists() || !display.exists()) throw Error("Sala indisponível.");
        const revision = Number(display.data().revision || 0) + 1;
        tx.update(output, {revision});
        return {state, revision, ballot:ballot.data() as Ballot};
      });
      this.hostPack=restored.state;
      this.revision=restored.revision;
      this.ballot=restored.ballot;
      // Restore claims immediately so a resumed game does not silently reset manual groups.
      const claims = await Promise.all(GROUP_IDS.map(g => serverGet(this.roomRef("claims",g))));
      for (const [i, c] of claims.entries()) if(c.exists())this.claims[GROUP_IDS[i]]=c.data() as Claim;
      for (const g of GROUP_IDS) {
        this.listen(["claims",g], d => {if (d) this.claims[g]=d as Claim; else delete this.claims[g];});
      }
      this.watchVotes();
      return;
    }
    const [display, ballot] = await Promise.all([serverGet(this.roomRef("views","display")), serverGet(this.roomRef("ballot","current"))]);
    this.display=parse<Projection>(display.data());
    if(!this.display || !ballot.exists())throw Error("Sala indisponível.");
    this.ballot=ballot.data() as Ballot;
    this.watchDisplay();
    this.listen(["ballot","current"], d => {
      if(!d)return;
      const prev=this.ballot.epoch;this.ballot=d as Ballot;
      if(prev!==this.ballot.epoch)this.votes={};
    },this.closeWatches, () => {this.expired=true;});
    if(this.role==="telao")return;
    const member=await serverGet(this.roomRef("members",this.uid));
    const group=(member.data() as Member | undefined)?.group;
    if(group) {
      try {
        const claim=await serverGet(this.roomRef("claims",group));
        const data=claim.data() as Claim | undefined;
        if(this.fresh(data) && data!.uid===this.uid && data!.generation===member.data()?.generation)this.watchGroup(group,data!);
      } catch { /* Previously held group has expired or changed owner. */ }
    }
  }
  private watchDisplay() {
    if(!this.active||this.closeDisplay)return;
    this.closeDisplay=this.listen(["views","display"],d=>{
      this.display=parse<Projection>(d);
    },null,()=>{this.expired=true;});
  }
  private stopVoteWatches() {this.closeVoteWatches.splice(0).forEach(f=>f()); }
  private watchVotes() {
    this.stopVoteWatches();
    if(this.role!=="professor"||!this.ballot.open)return;
    for(const g of GROUP_IDS)this.listen(["votes",g],d=>{if(d)this.votes[g]=d as Vote;else delete this.votes[g];},this.closeVoteWatches);
  }
  private watchGroup(group: GroupId, claim: Claim) {
    this.stopGroupWatches();
    this.memberGroup=group;this.ownClaim=claim;
    // O pulso de retorno parte do comando confirmado, mesmo se a projeção
    // particular da Mesa ainda estiver atrasada ou não tiver chegado.
    this.lastCommand=JSON.stringify(claim.values);
    this.lastHeartbeat=claim.seenAt.toMillis();
    this.lastRefill=this.now();
    this.listen(["groups",group],d=>{
      if(this.memberGroup!==group || this.ownClaim?.generation!==claim.generation)return;
      const view=parse<Restricted>(d);
      if(!view||view.group!==group||!view.common)return;
      this.privateView=view;
      // A claimed tablet reads one live data document, not one private and
      // one public copy of the same physiological snapshot.
      this.display=view.common;
      this.closeDisplay?.();this.closeDisplay=null;
    },this.closeGroupWatches,()=>{if(this.memberGroup===group && this.ownClaim?.generation===claim.generation)this.revokeGroup();});
    if(this.ballot.open)void serverGet(this.roomRef("votes",group)).then(v=>{
      if(this.active&&this.memberGroup===group&&this.ownClaim?.generation===claim.generation&&v.exists())this.votes[group]=v.data() as Vote;
    }).catch(()=>undefined);
  }
  private revokeGroup() {
    this.stopGroupWatches();this.memberGroup=null;
    this.watchDisplay();
  }
  private fresh(c?: Claim | null) { return !!c && !c.blocked && (c.seenAt?.toMillis() ?? 0) + CLAIM_MS > this.now(); }
  private currentVotes(claims = this.claims, votes = this.votes): Pack["votacao"]["votos"] {
    const out: Pack["votacao"]["votos"]={};
    for(const g of GROUP_IDS) {
      const v=votes[g]; const c=claims[g];
      if(v && v.epoch===this.ballot.epoch && c?.uid===v.uid && !c.blocked && c.generation===v.generation)out[g]={provaId:v.provaId,ritmo:v.ritmo};
    }
    return out;
  }
  snapshot() {
    if(this.broken||this.expired)throw Error("Sincronização da sala indisponível.");
    const occupied=this.role==="professor" ? GROUP_IDS.filter(g=>this.claims[g]?.blocked||this.fresh(this.claims[g])) : (this.display?.occupied ?? []);
    const owned=this.fresh(this.ownClaim)&&this.memberGroup?[this.memberGroup]:[];
    const commands:Partial<Record<GroupId,Controls[GroupId]>>={};
    let state:Pack | null=null;
    if(this.role==="professor"){
      for(const g of GROUP_IDS)if(this.fresh(this.claims[g]))commands[g]=this.claims[g]!.values;
      state = this.hostPack && structuredClone(this.hostPack);
      if(state){state.votacao.aberta=this.ballot.open;if(this.ballot.open)state.votacao.votos=this.currentVotes();}
    } else if(this.display) {
      const v=this.memberGroup ? this.votes[this.memberGroup] : null;
      state=hydrate(this.display,this.privateView,this.ballot,v?.epoch===this.ballot.epoch&&v.uid===this.uid&&v.generation===this.ownClaim?.generation?v:undefined);
    }
    if (state && this.memberGroup && this.ownClaim && owned.length) {
      Object.assign(state.controls[this.memberGroup],this.ownClaim.values);
      state.manual[this.memberGroup]=true;
    }
    return state ? {state,commands,occupied,owned,blocked:GROUP_IDS.filter(g=>this.claims[g]?.blocked),epoch:this.ballot.epoch,isHost:this.role==="professor"} : null;
  }

  async claim(group:GroupId, values:Controls[GroupId]) {
    const old=this.memberGroup, oldGeneration=this.ownClaim?.generation;
    if (this.role!=="aluno" || !this.active) return false;
    if (old===group && this.fresh(this.ownClaim)) return true;
    const payload={uid:this.uid, generation:crypto.randomUUID(), seenAt:serverTimestamp(), blocked:false, values:structuredClone(values)};
    await confirmed(async tx=>{
      if(old&&old!==group){
        const previous=this.roomRef("claims",old), claim=(await tx.get(previous)).data() as Claim | undefined;
        if(this.fresh(claim)&&claim?.uid===this.uid&&claim.generation===oldGeneration)tx.delete(previous);
      }
      tx.update(this.roomRef("members",this.uid),{group,generation:payload.generation});
      tx.set(this.roomRef("claims",group),payload);
    });
    this.credits=COMMAND_BURST;
    if(!this.active)return false;
    this.watchGroup(group,{...payload, seenAt:Timestamp.fromMillis(this.now())});
    return true;
  }
  async heartbeat(group:GroupId, values:Controls[GroupId]) {
    const lease=this.ownClaim;
    if(this.memberGroup!==group||!this.fresh(lease)){if(this.memberGroup===group)this.revokeGroup();return false;}
    const now=this.now(), j=JSON.stringify(values), elapsed=now-this.lastHeartbeat;
    this.credits=Math.min(COMMAND_BURST,this.credits+(now-this.lastRefill)/COMMAND_REFILL_MS);
    this.lastRefill=now;
    if(elapsed<HEARTBEAT_MS){
      if(elapsed<COMMAND_MS||j===this.lastCommand||this.credits<1)return true;
      this.credits-=1;
    }
    const last=this.lastHeartbeat, sentValues=structuredClone(values);
    this.lastHeartbeat=now;
    try {
      await confirmed(async tx=>{
        // update() cannot recreate a removed claim; rules also fence takeover
        // and disallow heartbeat after the prior generation's lease ends.
        tx.update(this.roomRef("claims",group),{uid:this.uid,generation:lease!.generation,seenAt:serverTimestamp(),blocked:false,values:sentValues});
      });
      if(!this.active || this.memberGroup!==group || this.ownClaim?.generation!==lease!.generation) return false;
      this.lastCommand=j;
      if(this.memberGroup===group && this.ownClaim && this.ownClaim.generation===lease!.generation && this.ownClaim.seenAt.toMillis()<now)this.ownClaim={...this.ownClaim,seenAt:Timestamp.fromMillis(now),values:sentValues};
      return true;
    } catch(e) {
      if(!this.active || this.memberGroup!==group || this.ownClaim?.generation!==lease!.generation) return false;
      this.lastHeartbeat=last;
      if((e as {code?:string}).code==="permission-denied"||(e as {code?:string}).code==="not-found"){
        this.revokeGroup();return false;
      }
      throw e;
    }
  }
  async leaveGroup(group:GroupId) {
    if(this.memberGroup!==group)return false;
    const generation=this.ownClaim?.generation;
    await confirmed(async tx=>{
      const claimRef=this.roomRef("claims",group);
      const snap=await tx.get(claimRef);
      const claim=snap.data() as Claim | undefined;
      if(this.fresh(claim)&&claim?.uid===this.uid&&claim.generation===generation)tx.delete(claimRef);
      tx.update(this.roomRef("members",this.uid),{group:null,generation:null});
    });
    if(this.memberGroup===group && this.ownClaim?.generation===generation)this.revokeGroup();
    return true;
  }
  async release(group:GroupId, blocked:boolean) {
    await confirmed(async tx=>{
      await this.checkHost(tx);
      if(blocked)tx.set(this.roomRef("claims",group),{uid:this.uid,seenAt:serverTimestamp(),generation:crypto.randomUUID(),blocked:true,values:defaults().controls[group]});
      else tx.delete(this.roomRef("claims",group));
    });
    return true;
  }
  async publish(state: Pack, force = false) {
    if(this.role!=="professor")return false;
    if(this.apurando)return !force;
    if(this.publishing){
      if(!force)return true;
      await this.publishing;
    }
    const now=this.now();
    const occupied=GROUP_IDS.filter(g=>this.claims[g]?.blocked||this.fresh(this.claims[g]));
    // Ready/pause/arrival publish changes, never duplicate idle samples. Running
    // uses the same clock cadence at 2x and 8x; animation/engine remain local.
    const p=publicView(state, occupied);
    const meta=JSON.stringify([state.phase,p.goal,p.defined,p.occupied]);
    const visibleMs=Math.max(4800,Math.min(5500,38000/Math.max(2,state.config.accel)));
    const transition=meta!==this.lastMeta;
    if(!force && state.phase==="running" && !transition && now-this.lastPublish<visibleMs)return true;
    if(!force && state.phase!=="running" && meta===this.lastMeta && now-this.lastPublish<900)return true;
    const next = new Map<string,string>();
    const expected=this.revision, revision=expected+1;
    const stage=(path:string[],value:unknown)=>{
      const key=path.join("/"), j=JSON.stringify(value);
      if(this.previous.get(key)===j)return;
      next.set(key,j);

    };
    stage(["views","display"],p);
    const checkpoint=force || transition || state.phase!=="running" || now-this.lastCheckpoint>=CHECKPOINT_MS;
    if(checkpoint)stage(["views","mesa"],state);
    for(const g of GROUP_IDS) {
      // Existing private docs remain unreadable when not held. A newly claimed
      // slot needs its own view before navigation and throughout the race.
      if(this.fresh(this.claims[g]))stage(["groups",g],restrictedView(state,g,p));
    }
    if(!next.size){this.lastPublish=now;this.lastMeta=meta;return true;}
    this.publishing=confirmed(async tx=>{
      const publication=this.roomRef("views","display"), actual=Number((await tx.get(publication)).data()?.revision);
      if(!this.active || actual!==expected)throw Error("A Mesa mudou em outro dispositivo. Recarregue para recuperar o estado mais recente.");
      for(const [path,j] of next)tx.set(this.roomRef(...path.split("/")),{j,revision});
      if(!next.has("views/display"))tx.set(publication,serialize(p,revision));
    }).then(()=>{this.lastPublish=now;this.lastMeta=meta;this.revision=revision;for(const [k,j] of next)this.previous.set(k,j);if(checkpoint){this.hostPack=state;this.lastCheckpoint=now;}}).finally(()=>{this.publishing=null;});
    await this.publishing;
    return true;
  }
  async end() {
    if(this.role!=="professor")return false;
    if(this.publishing)await this.publishing;
    await confirmed(async tx=>{await this.checkHost(tx);tx.update(this.roomRef(),{closed:true});});
    return true;
  }
  async openBallot() {
    const result=await confirmed(async tx=>{
      await this.checkHost(tx);
      const b=this.roomRef("ballot","current");
      const epoch=Number((await tx.get(b)).data()?.epoch ?? 0)+1;
      tx.set(b,{epoch,open:true});
      return epoch;
    });
    this.ballot={epoch:result,open:true};this.votes={};this.watchVotes();
    return result;
  }
  async vote(group:GroupId,epoch:number,voto:Voto) {
    if(!this.fresh(this.ownClaim)||group!==this.memberGroup||epoch!==this.ballot.epoch||!this.ballot.open)return false;
    const vote={uid:this.uid,epoch,generation:this.ownClaim!.generation,...voto};
    await confirmed(async tx=>{tx.set(this.roomRef("votes",group),vote);});
    if (!this.active || this.memberGroup!==group || this.ownClaim?.generation!==vote.generation ||
        this.ballot.epoch!==epoch || !this.ballot.open) return false;
    this.votes[group]=vote;
    return true;
  }
  async closeBallot() {
    if(this.apurando)return null;
    this.apurando=true;
    try {
      if(this.publishing)await this.publishing;
      return await this.closeBallotLocked();
    } finally {this.apurando=false;}
  }
  private async closeBallotLocked() {
    const expected=this.revision;
    const decided=await confirmed(async tx=>{
      const b=this.roomRef("ballot","current");
      const snap=(await tx.get(b)).data() as Ballot | undefined;
      if(!snap?.open||snap.epoch!==this.ballot.epoch)return null;
      const pairs=await Promise.all(GROUP_IDS.map(async g=>[g,(await tx.get(this.roomRef("claims",g))).data() as Claim | undefined,(await tx.get(this.roomRef("votes",g))).data() as Vote | undefined] as const));
      const votos:Pack["votacao"]["votos"]={};
      for(const [g,c,v] of pairs)if(v && v.epoch===snap.epoch && v.uid===c?.uid&&!c.blocked&&v.generation===c.generation)votos[g]={provaId:v.provaId,ritmo:v.ritmo};
      const result=resolveVotos(votos);
      if(!result)return null;
      // Persist the decision atomically with the epoch lock, even if the
      // browser closes before the next scheduled snapshot.
      const current=await tx.get(this.roomRef("views","display"));
      if(!this.active || Number(current.data()?.revision)!==expected)throw Error("A Mesa mudou em outro dispositivo.");
      const p=structuredClone(this.hostPack??defaults());
      p.config.provaId=result.provaId;p.config.ritmoAlvo=result.ritmo;
      p.votacao={aberta:false,definida:true,votos};
      const occupied=GROUP_IDS.filter(g=>this.claims[g]?.blocked||this.fresh(this.claims[g]));
      tx.set(b,{epoch:snap.epoch,open:false});
      tx.set(this.roomRef("views","mesa"),serialize(p,expected+1));
      tx.set(this.roomRef("views","display"),serialize(publicView(p,occupied),expected+1));
      return {result,votos,state:p,epoch:snap.epoch};
    });
    if(!decided)return null;
    this.ballot={epoch:decided.epoch,open:false};this.hostPack=decided.state;this.revision=expected+1;this.stopVoteWatches();
    return {result:decided.result,votos:decided.votos};
  }
}

let current:Room | null=null;
function useRoom(code:string) {
  if(!current || current.code!==code)throw Error("A sala não está conectada.");
  return current;
}
export function disconnectCorrida(code:string) {
  const prev=current;
  if(prev?.code===code){prev.close();current=null;}
}
async function enterCorrida(code:string, role:Role, userId:string, now:()=>number) {
  const candidate=new Room(code,role,userId,now);
  try {await candidate.initialize();}
  catch(e){candidate.close();throw e;}
  if(current)current.close();
  current=candidate;
  candidate.manterSala();
  return candidate.snapshot();
}
async function authorizedProfessor(interactive: boolean) {
  const user=await identity("professor",interactive);
  const email=user.email?.trim().toLowerCase();
  if(!email || !user.emailVerified)throw Error("Use uma conta Google com e-mail verificado.");
  const approval=await serverGet(ownAllow(email));
  if(approval.data()?.enabled!==true)throw Error("Esta conta Google não está autorizada a abrir a Mesa.");
  await limpar(firestore, db!, user.uid, [{
    colecao: 'salasCorrida', titular: 'hostUid', aceita: () => true,
    filhos: ['members', 'claims', 'views', 'groups', 'ballot', 'votes'],
    sinais: { claims: ['seenAt'], members: ['joinedAt'] }
  }]);
  return user;
}
export async function authorizeCorridaMesa() { await authorizedProfessor(true); }
export async function createSala({data:{code,state}}:{data:{code:string;state:Pack}}) {
  const user=await authorizedProfessor(false);
  const now=await networkClock();
  await confirmed(async tx=>{
    tx.set(ref(code),{hostUid:user.uid, createdAt:serverTimestamp(), expiresAt:Timestamp.fromMillis(now()+ROOM_MS),closed:false});
    tx.set(ref(code,"views","mesa"),serialize(state,0));
    tx.set(ref(code,"views","display"),serialize(publicView(state,[]),0));
    tx.set(ref(code,"ballot","current"),{epoch:0,open:false});
    for(const g of GROUP_IDS)tx.set(ref(code,"groups",g),serialize(restrictedView(state,g,publicView(state,[])),0));
  });
  return enterCorrida(code,"professor",user.uid,now);
}
export async function joinCorrida(code:string, role:Role, restore=false) {
  if(!/^[A-Z0-9]{4}$/.test(code))throw Error("O código tem quatro caracteres.");
  const user=role === "professor" ? await authorizedProfessor(false) : await identity(role);
  if(role!=="professor"){
    const member=ref(code,"members",user.uid);
    await confirmed(async tx=>{
      const old=await tx.get(member);
      if(old.exists()) {
        if(old.data()?.role!==role)throw Error("Use outra aba para acessar com outra função.");
        return;
      }
      if(restore)throw Error("Não foi possível recuperar esta inscrição.");
      tx.set(member,{role,group:null,generation:null,joinedAt:serverTimestamp()});
    });

  }
  return enterCorrida(code,role,user.uid,await networkClock());
}
export async function pullSala({data:{code}}:{data:{code:string}}) { return useRoom(code).snapshot(); }
export async function pushSala({data:{code,state,force}}:{data:{code:string;state:Pack;force?:boolean}}) { return useRoom(code).publish(state,force); }
export async function pushGrupo({data:{code,group,controls,manual,claim}}:{data:{code:string;group:GroupId;controls:Controls[GroupId];manual:boolean;claim?:boolean}}) {
  const r=useRoom(code);
  if(claim)return r.claim(group,controls);
  return manual?r.heartbeat(group,controls):r.leaveGroup(group);
}
export async function releaseGrupo({data:{code,group,block}}:{data:{code:string;group:GroupId;block?:boolean}}) { return useRoom(code).release(group,!!block); }
export async function abrirVotacao({data:{code}}:{data:{code:string}}) { return useRoom(code).openBallot(); }
export async function fecharVotacao({data:{code}}:{data:{code:string}}) { return useRoom(code).closeBallot(); }
export async function votarSala({data:{code,group,epoch,voto}}:{data:{code:string;group:GroupId;epoch:number;voto:Voto}}) { return useRoom(code).vote(group,epoch,voto); }
export async function closeCorrida(code:string) { return useRoom(code).end(); }
