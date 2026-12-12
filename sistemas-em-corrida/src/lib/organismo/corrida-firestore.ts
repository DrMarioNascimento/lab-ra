import { initializeApp } from "firebase/app";
import {
  browserSessionPersistence, browserPopupRedirectResolver, connectAuthEmulator, GoogleAuthProvider, initializeAuth,
  signInAnonymously, signInWithPopup,
} from "firebase/auth";
import {
  connectFirestoreEmulator, doc, getDocFromServer, getFirestore, onSnapshot, runTransaction,
  serverTimestamp, Timestamp, type DocumentData,
} from "firebase/firestore";
import { asPack, createSim, GROUP_IDS, packState, resolveVotos, type Controls, type GroupId, type Pack, type Vitals, type Voto } from "./model";

export type NetworkRole = "professor" | "aluno" | "telao";
type Role = NetworkRole;
type Member = {role: "aluno" | "telao"; group: GroupId | null};
type Claim = {uid: string; seenAt: Timestamp; blocked: boolean; values: Controls[GroupId]};
type Vote = Voto & {uid: string; epoch: number};
type Ballot = {open: boolean; epoch: number};
type Projection = {
  phase: Pack["phase"]; simTime: number; failReason: string | null;
  goal: Pick<Pack["config"], "provaId" | "ritmoAlvo" | "somAluno" | "somTelao">;
  defined: boolean; occupied: GroupId[];
  vitals: Pick<Vitals, "dist" | "ritmo" | "vo2" | "ambiente" | "fc">;
  stride: number;
};
type Restricted = {group: GroupId; vitals: Partial<Vitals>; values: Controls[GroupId]};
const groupVitals: Record<GroupId, (keyof Vitals)[]> = {
  sensores: ["hz", "hzEnviado", "qHz", "qEnviado", "mHz", "mEnviado", "pas", "pad", "pam", "po2", "pco2", "temp"],
  centro: ["hzEnviado", "qEnviado", "mEnviado", "co2Central", "rpe", "fadigaCentral", "snsEf", "psnsEf"],
  coracao: ["snsEf", "psnsEf", "fcComando", "fc", "dc", "vsEfetivo", "pam", "pas", "pad"],
  resp: ["po2", "pco2", "ve", "vsEfetivo", "volume"], renal: ["volume", "na", "k", "urinaL", "pam", "adh"],
  endo: ["adrenalina", "neAdrenal", "nePlasma", "insulina", "cortisol", "adh", "aldo", "glicemia"],
  musculo: ["ritmoPedido", "atp", "glicogenio", "fadigaLocal"], pele: ["temp", "suorL", "evap", "volume"],
};
const SNAPSHOT_MS = 4000;
const HEARTBEAT_MS = 3300;
const COMMAND_MS = 850;
const COMMAND_REFILL_MS = 15000;
const COMMAND_BURST = 2;
const CLAIM_MS = 5000;
const ROOM_MS = 7 * 60 * 60 * 1000;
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

function restrictedView(p: Pack, group: GroupId): Restricted {
  return {group, vitals:Object.fromEntries(groupVitals[group].map(k => [k, round(p.vitals[k] as number, 3)])), values:p.controls[group]};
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
  private claims: Partial<Record<GroupId,Claim>> = {};
  private votes: Partial<Record<GroupId,Vote>> = {};
  private memberGroup: GroupId | null = null;
  private ownClaim: Claim | null = null;
  private ballot: Ballot = {epoch:0,open:false};
  private display: Projection | null = null;
  private privateView: Restricted | null = null;
  private previous = new Map<string, string>();
  private lastPublish = 0;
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
  private lockRelease: (()=>void) | null=null;
  hostPack: Pack | null = null;
  constructor(readonly code: string, readonly role: Role, readonly uid: string) {}
  roomRef(...path: string[]) { return ref(this.code, ...path); }

  private listen(path: string[], f: (d?: DocumentData) => void, group = false, onError?: () => void) {
    const clean = onSnapshot(this.roomRef(...path), {includeMetadataChanges:true}, snap => {
      if(!this.active || snap.metadata.fromCache || snap.metadata.hasPendingWrites) return;
      f(snap.data());
    }, () => { if(!this.active)return; if(onError)onError();else this.broken=true; });
    (group ? this.closeGroupWatches : this.closeWatches).push(clean);
  }
  private stopGroupWatches() {
    this.closeGroupWatches.splice(0).forEach(f => f());
    this.privateView = null; this.ownClaim = null;
  }
  close() {
    this.active=false;this.lockRelease?.();this.lockRelease=null;
    this.stopGroupWatches(); this.closeWatches.splice(0).forEach(f => f());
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
      const [pack, ballot] = await Promise.all([serverGet(this.roomRef("views","mesa")), serverGet(this.roomRef("ballot","current"))]);
      this.hostPack=asPack(parse<Pack>(pack.data()));
      if(!this.hostPack || !ballot.exists()) throw Error("Sala indisponível.");
      this.revision=Number(pack.data()?.revision || 0);
      this.ballot=ballot.data() as Ballot;
      // Restore claims immediately so a resumed game does not silently reset manual groups.
      const claims = await Promise.all(GROUP_IDS.map(g => serverGet(this.roomRef("claims",g))));
      for (const [i, c] of claims.entries()) if(c.exists())this.claims[GROUP_IDS[i]]=c.data() as Claim;
      for (const g of GROUP_IDS) {
        this.listen(["claims",g], d => {if (d) this.claims[g]=d as Claim; else delete this.claims[g];});
        // Votes only change while ready. Keep the subscription to survive a later retry.
        this.listen(["votes",g], d => {if(d)this.votes[g]=d as Vote;else delete this.votes[g];});
      }
      return;
    }
    const [display, ballot] = await Promise.all([serverGet(this.roomRef("views","display")), serverGet(this.roomRef("ballot","current"))]);
    this.display=parse<Projection>(display.data());
    if(!this.display || !ballot.exists())throw Error("Sala indisponível.");
    this.ballot=ballot.data() as Ballot;
    this.listen(["views","display"], d => {this.display=parse<Projection>(d);}, false, () => {this.expired=true;});
    this.listen(["ballot","current"], d => {if(d)this.ballot=d as Ballot;}, false, () => {this.expired=true;});
    if(this.role==="telao")return;
    const member=await serverGet(this.roomRef("members",this.uid));
    const group=(member.data() as Member | undefined)?.group;
    if(group) {
      try {
        const claim=await serverGet(this.roomRef("claims",group));
        const data=claim.data() as Claim | undefined;
        if(this.fresh(data) && data!.uid===this.uid)this.watchGroup(group,data!);
      } catch { /* Previously held group has expired or changed owner. */ }
    }
  }
  private watchGroup(group: GroupId, claim: Claim) {
    this.stopGroupWatches();
    this.memberGroup=group; this.ownClaim=claim;
    const revocation=()=>{this.stopGroupWatches();this.memberGroup=null;};
    this.listen(["claims",group], d=>{
      const c=d as Claim | undefined;
      if(!c || c.blocked || c.uid!==this.uid){revocation();return;}
      this.ownClaim=c;
    },true,revocation);
    this.listen(["groups",group],d=>{this.privateView=parse<Restricted>(d);},true,revocation);
    this.listen(["votes",group],d=>{ if(d)this.votes[group]=d as Vote; else delete this.votes[group];},true,revocation);
  }
  private fresh(c?: Claim | null) { return !!c && !c.blocked && (c.seenAt?.toMillis() ?? 0) + CLAIM_MS > Date.now(); }
  private currentVotes(claims = this.claims, votes = this.votes): Pack["votacao"]["votos"] {
    const out: Pack["votacao"]["votos"]={};
    for(const g of GROUP_IDS) {
      const v=votes[g]; const c=claims[g];
      if(v && v.epoch===this.ballot.epoch && c?.uid===v.uid && !c.blocked)out[g]={provaId:v.provaId,ritmo:v.ritmo};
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
      state=hydrate(this.display,this.privateView,this.ballot,v?.epoch===this.ballot.epoch&&v.uid===this.uid?v:undefined);
    }
    return state ? {state,commands,occupied,owned,blocked:GROUP_IDS.filter(g=>this.claims[g]?.blocked),epoch:this.ballot.epoch,isHost:this.role==="professor"} : null;
  }

  async claim(group:GroupId, values:Controls[GroupId]) {
    const old=this.memberGroup;
    const payload={uid:this.uid, seenAt:serverTimestamp(), blocked:false, values};
    await confirmed(async tx=>{
      if(old&&old!==group&&this.fresh(this.ownClaim))tx.delete(this.roomRef("claims",old));
      tx.update(this.roomRef("members",this.uid),{group});
      tx.set(this.roomRef("claims",group),payload);
    });
    this.lastHeartbeat=Date.now();this.lastRefill=this.lastHeartbeat;this.credits=COMMAND_BURST;this.lastCommand=JSON.stringify(values);
    this.watchGroup(group,{...payload, seenAt:Timestamp.now()});
    return true;
  }
  async heartbeat(group:GroupId, values:Controls[GroupId]) {
    if(this.memberGroup!==group||!this.fresh(this.ownClaim))return false;
    const now=Date.now(), j=JSON.stringify(values), elapsed=now-this.lastHeartbeat;
    this.credits=Math.min(COMMAND_BURST,this.credits+(now-this.lastRefill)/COMMAND_REFILL_MS);
    this.lastRefill=now;
    if(elapsed<HEARTBEAT_MS){
      if(elapsed<COMMAND_MS||j===this.lastCommand||this.credits<1)return true;
      this.credits-=1;
    }
    const last=this.lastHeartbeat;
    this.lastHeartbeat=now;
    try {
      const applied=await confirmed(async tx=>{
        const claimRef=this.roomRef("claims",group), snap=await tx.get(claimRef);
        const c=snap.data() as Claim | undefined;
        if(!this.fresh(c)||c?.uid!==this.uid)return false;
        tx.update(claimRef,{uid:this.uid, seenAt:serverTimestamp(), blocked:false, values});
        return true;
      });
      if(!applied){this.stopGroupWatches();this.memberGroup=null;return false;}
      this.lastCommand=j;
      if(this.memberGroup===group && this.ownClaim && this.ownClaim.seenAt.toMillis()<now)this.ownClaim={...this.ownClaim,seenAt:Timestamp.fromMillis(now),values};
      return true;
    } catch(e) {
      this.lastHeartbeat=last;
      if((e as {code?:string}).code==="permission-denied"||(e as {code?:string}).code==="not-found"){
        this.stopGroupWatches();this.memberGroup=null;return false;
      }
      throw e;
    }
  }
  async leaveGroup(group:GroupId) {
    if(this.memberGroup!==group)return false;
    await confirmed(async tx=>{
      const claimRef=this.roomRef("claims",group);
      const snap=await tx.get(claimRef);
      const claim=snap.data() as Claim | undefined;
      if(this.fresh(claim)&&claim?.uid===this.uid)tx.delete(claimRef);
      tx.update(this.roomRef("members",this.uid),{group:null});
    });
    this.stopGroupWatches();this.memberGroup=null;
    return true;
  }
  async release(group:GroupId, blocked:boolean) {
    await confirmed(async tx=>{
      if(blocked)tx.set(this.roomRef("claims",group),{uid:this.uid,seenAt:serverTimestamp(),blocked:true,values:defaults().controls[group]});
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
    const now=Date.now();
    const occupied=GROUP_IDS.filter(g=>this.claims[g]?.blocked||this.fresh(this.claims[g]));
    // Ready/pause/arrival publish changes, never duplicate idle samples. Running
    // uses the same clock cadence at 2x and 8x; animation/engine remain local.
    const p=publicView(state, occupied);
    const meta=JSON.stringify([state.phase,p.goal,p.defined,p.occupied]);
    if(!force && state.phase==="running" && meta===this.lastMeta && now-this.lastPublish<SNAPSHOT_MS)return true;
    if(!force && state.phase!=="running" && meta===this.lastMeta && now-this.lastPublish<900)return true;
    const next = new Map<string,string>();
    const expected=this.revision, revision=expected+1;
    const stage=(path:string[],value:unknown)=>{
      const key=path.join("/"), j=JSON.stringify(value);
      if(this.previous.get(key)===j)return;
      next.set(key,j);

    };
    stage(["views","display"],p);
    stage(["views","mesa"],state);
    for(const g of GROUP_IDS) {
      // Existing private docs remain unreadable when not held. A newly claimed
      // slot needs its own view before navigation and throughout the race.
      if(this.fresh(this.claims[g]))stage(["groups",g],restrictedView(state,g));
    }
    this.lastPublish=now;this.lastMeta=meta;
    if(!next.size)return true;
    this.publishing=confirmed(async tx=>{
      const mesa=this.roomRef("views","mesa"), actual=Number((await tx.get(mesa)).data()?.revision);
      if(!this.active || actual!==expected)throw Error("A Mesa mudou em outro dispositivo. Recarregue para recuperar o estado mais recente.");
      for(const [path,j] of next)tx.set(this.roomRef(...path.split("/")),{j,revision});
      if(!next.has("views/mesa"))tx.set(mesa,serialize(state,revision));
    }).then(()=>{this.revision=revision;for(const [k,j] of next)this.previous.set(k,j);this.hostPack=state;}).finally(()=>{this.publishing=null;});
    await this.publishing;
    return true;
  }
  async end() {
    if(this.role!=="professor")return false;
    if(this.publishing)await this.publishing;
    await confirmed(async tx=>{tx.update(this.roomRef(),{closed:true});});
    return true;
  }
  async openBallot() {
    const result=await confirmed(async tx=>{
      const b=this.roomRef("ballot","current");
      const epoch=Number((await tx.get(b)).data()?.epoch ?? 0)+1;
      tx.set(b,{epoch,open:true});
      return epoch;
    });
    this.ballot={epoch:result,open:true};
    return result;
  }
  async vote(group:GroupId,epoch:number,voto:Voto) {
    if(!this.fresh(this.ownClaim)||group!==this.memberGroup||epoch!==this.ballot.epoch||!this.ballot.open)return false;
    await confirmed(async tx=>{tx.set(this.roomRef("votes",group),{uid:this.uid,epoch,...voto});});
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
      for(const [g,c,v] of pairs)if(v && v.epoch===snap.epoch && v.uid===c?.uid&&!c.blocked)votos[g]={provaId:v.provaId,ritmo:v.ritmo};
      const result=resolveVotos(votos);
      if(!result)return null;
      // Persist the decision atomically with the epoch lock, even if the
      // browser closes before the next scheduled snapshot.
      const current=await tx.get(this.roomRef("views","mesa"));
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
    this.ballot={epoch:decided.epoch,open:false};this.hostPack=decided.state;this.revision=expected+1;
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
async function enterCorrida(code:string, role:Role, userId:string) {
  const candidate=new Room(code,role,userId);
  try {await candidate.initialize();}
  catch(e){candidate.close();throw e;}
  if(current)current.close();
  current=candidate;
  return candidate.snapshot();
}
export async function createSala({data:{code,state}}:{data:{code:string;state:Pack}}) {
  const user=await identity("professor",true);
  const email=user.email?.trim().toLowerCase();
  if(!email || !user.emailVerified)throw Error("Use uma conta Google com e-mail verificado.");
  const approval=await serverGet(ownAllow(email));
  if(approval.data()?.enabled!==true)throw Error("Esta conta Google não está autorizada a abrir a Mesa.");
  await confirmed(async tx=>{
    tx.set(ref(code),{hostUid:user.uid, createdAt:serverTimestamp(), expiresAt:Timestamp.fromMillis(Date.now()+ROOM_MS),closed:false});
    tx.set(ref(code,"views","mesa"),serialize(state,0));
    tx.set(ref(code,"views","display"),serialize(publicView(state,[]),0));
    tx.set(ref(code,"ballot","current"),{epoch:0,open:false});
    for(const g of GROUP_IDS)tx.set(ref(code,"groups",g),serialize(restrictedView(state,g),0));
  });
  return enterCorrida(code,"professor",user.uid);
}
export async function joinCorrida(code:string, role:Role, restore=false) {
  if(!/^[A-Z0-9]{4}$/.test(code))throw Error("O código tem quatro caracteres.");
  const user=await identity(role);
  if(role!=="professor"){
    const member=ref(code,"members",user.uid);
    const old=await serverGet(member);
    if(old.exists() && old.data()?.role!==role)throw Error("Use outra aba para acessar com outra função.");
    if(!old.exists()){
      if(restore)throw Error("Não foi possível recuperar esta inscrição.");
      await confirmed(async tx=>{tx.set(member,{role,group:null,joinedAt:serverTimestamp()});});
    }
  }
  return enterCorrida(code,role,user.uid);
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
