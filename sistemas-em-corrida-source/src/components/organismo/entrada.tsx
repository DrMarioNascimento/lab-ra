import { useEffect, useState } from "react";
import { Clipboard, Presentation } from "lucide-react";
import QRCode from "qrcode";
import { corridaAsset } from "@/lib/organismo/asset";
import { GROUPS } from "@/lib/organismo/groups";

type EntryRole = "aluno" | "telao";
type LocalRole = EntryRole | "professor";
const MESA_KEY="sistemas-em-corrida/ultima-mesa-v1";
const codePattern=/^[A-Z0-9]{4}$/;
export function savedMesa() {
  try { const c=localStorage.getItem(MESA_KEY)??""; return codePattern.test(c)?c:""; } catch {return "";}
}
export function rememberMesa(code:string) {
  try { if(codePattern.test(code))localStorage.setItem(MESA_KEY, code);else localStorage.removeItem(MESA_KEY); } catch {/* optional local convenience */}
}
export function parseCorridaLink() {
  const p=new URL(window.location.href).searchParams;
  const code=(p.get("sala")??"").toUpperCase(), papel=p.get("papel");
  if (!codePattern.test(code) || (papel && papel!=="aluno" && papel!=="telao")) return null;
  return {code,role:(papel??"aluno") as EntryRole};
}
function corridaRoomLink(code:string, role:EntryRole) {
  const url=new URL(window.location.pathname,window.location.origin);
  url.searchParams.set("sala",code);
  if(role==="telao")url.searchParams.set("papel","telao");
  return url.href;
}

export function Entry({code,onCode,busy,note,mesaReady,mesaCode,onJoin,onGoogle,onCreate,onResume,onEnsaio}:{
  code:string;onCode:(code:string)=>void;busy:boolean;note:string;mesaReady:boolean;mesaCode:string;
  onJoin:(role:EntryRole)=>void;onGoogle:()=>void;onCreate:()=>void;onResume:()=>void;onEnsaio:(role:LocalRole)=>void;
}) {
  const valid=codePattern.test(code);
  const [showTv, setShowTv]=useState(false);
  return <main className="shell pb-safe corrida-entry corrida-opening">
    <p className="kicker">Fisiologia em turma</p>
    <h1 className="mt-1 text-3xl font-bold text-ink">Sistemas em Corrida</h1>
    <div className="corrida-opening-intro">
      <p className="text-sm leading-relaxed text-muted">Oito grupos, um atleta. A corrida fica no telão. Cada grupo regula seu próprio sistema para levar o atleta à meta.</p>
      <img className="corrida-opening-athlete" src={corridaAsset("/organismo/atleta-abertura.jpeg")} width={1024} height={1024} alt="" />
    </div>
    <form className="card corrida-entry-card" onSubmit={e=>{e.preventDefault();if(valid&&!busy)onJoin("aluno");}} aria-label="Entrar na sala da turma">
      <h2 className="font-display text-lg font-bold">Entrar com o código</h2>
      <p className="text-sm text-muted" id="codigo-ajuda">Digite o código mostrado no telão ou no convite.</p>
      <label htmlFor="codigo" className="text-sm font-semibold">Código da sala</label>
      <input id="codigo" name="codigo" value={code} autoCapitalize="characters" autoComplete="off" spellCheck={false} maxLength={4}
        placeholder="4 caracteres" aria-describedby="codigo-ajuda" readOnly={busy}
        className="rounded-full border border-line bg-white px-4 py-3 text-center font-display text-xl tracking-widest"
        onChange={e=>onCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,4))} />
      <button type="submit" className="gbtn gbtn-cyan" disabled={busy||!valid}><strong>{busy?"Conectando…":"Entrar"}</strong></button>
    </form>
    {note && <p className="card text-sm" role="status">{note}</p>}
    <section className="card" aria-labelledby="corrida-organizacao">
      <h2 id="corrida-organizacao" className="font-display text-lg font-bold">Organização da prova</h2>
      <div className="mt-2 grid gap-2">
        {mesaReady ? <>
          <p className="text-sm text-muted">Mesa autorizada.</p>
          {mesaCode && <button className="gbtn gbtn-cyan" disabled={busy} onClick={onResume}><strong>Retomar sala {mesaCode}</strong></button>}
          <button className="gbtn gbtn-amber" disabled={busy} onClick={onCreate}><strong>Criar sala</strong></button>
        </> : <>
          <p className="text-sm text-muted">Use sua conta Google autorizada para criar ou retomar uma sala.</p>
          <button className="gbtn gbtn-amber" disabled={busy} onClick={onGoogle}><strong>Entrar com Google</strong></button>
        </>}
      </div>
      <button type="button" className="corrida-entry-secondary mt-2 w-full" aria-expanded={showTv} aria-controls="corrida-telao-acesso" onClick={()=>setShowTv(open=>!open)}>Abrir telão</button>
      {showTv && <form id="corrida-telao-acesso" className="mt-2 grid gap-2" onSubmit={e=>{e.preventDefault();if(valid&&!busy)onJoin("telao");}}>
        <label htmlFor="codigo-telao" className="text-sm font-semibold">Código da sala no telão</label>
        <input id="codigo-telao" value={code} maxLength={4} autoCapitalize="characters" autoComplete="off" spellCheck={false} readOnly={busy} placeholder="4 caracteres" className="min-w-0 rounded-full border border-line bg-white px-4 py-3 text-center font-display text-xl tracking-widest" onChange={e=>onCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,4))} />
        <button type="submit" className="corrida-entry-secondary" disabled={!valid||busy}>Entrar como telão</button>
      </form>}
    </section>
    <div className="icon-row" aria-hidden="true">
      {GROUPS.map(g=><img key={g.id} src={g.icon} alt="" className="icon-disc" />)}
    </div>
    <details className="card">
      <summary className="cursor-pointer font-display font-bold">Ensaio neste aparelho</summary>
      <p className="mt-2 text-sm text-muted">Pratique sem criar sala nem conectar outros aparelhos.</p>
      <div className="mt-2 grid gap-2">
        <button className="gbtn gbtn-cyan" disabled={busy} onClick={()=>onEnsaio("aluno")}><strong>Sou um grupo</strong></button>
        <button className="gbtn gbtn-amber" disabled={busy} onClick={()=>onEnsaio("professor")}><strong>Mesa do professor</strong></button>
        <button className="gbtn gbtn-coral" disabled={busy} onClick={()=>onEnsaio("telao")}><strong>Telão</strong></button>
      </div>
    </details>
  </main>;
}

export function RoomInvite({code,mesa,dismiss}:{code:string;mesa?:boolean;dismiss?:()=>void}) {
  const link=corridaRoomLink(code,"aluno");
  const [img,setImg]=useState("");
  const [copy,setCopy]=useState("");
  useEffect(()=>{
    let keep=true;
    void QRCode.toDataURL(link,{width:256,margin:4,errorCorrectionLevel:"M"})
      .then(src=>{if(keep)setImg(src);},()=>{if(keep)setImg("");});
    return ()=>{keep=false;};
  },[link]);
  async function copyLink() {
    try {await navigator.clipboard.writeText(link);setCopy("Convite copiado.");}
    catch {setCopy("Não foi possível copiar automaticamente. Use o link abaixo.");}
  }
  return <section className="card corrida-invite" aria-label="Convite da sala">
    <div>
      <h2 className="font-display text-lg font-bold">Convite da sala</h2>
      <p className="text-sm text-muted">Aponte a câmera para o QR ou digite o código.</p>
      <code className="sala" aria-label="Código da sala">{code}</code>
      <div className="corrida-invite-actions">
        {mesa && <button type="button" className="corrida-entry-secondary" onClick={()=>void copyLink()}><Clipboard size={16} aria-hidden /> Copiar convite</button>}
        <a className="corrida-entry-secondary" href={link} target="_blank" rel="noopener noreferrer">Link do grupo</a>
        {mesa && <a className="corrida-entry-secondary" href={corridaRoomLink(code,"telao")} target="_blank" rel="noopener noreferrer"><Presentation size={16} aria-hidden /> Abrir telão</a>}
        {dismiss && <button type="button" className="corrida-entry-secondary" onClick={dismiss}>Fechar QR</button>}
      </div>
      {copy&&<p role="status" className="text-sm">{copy}</p>}
    </div>
    {img&&<img className="corrida-invite-qr" src={img} alt="QR para entrar como grupo nesta sala" />}
  </section>;
}
