import { createServerFn } from "@tanstack/react-start";
import { getSql } from "@/lib/db";
import { asPack, GROUP_IDS, PROVAS, resolveVotos, type GroupId, type Controls, type Voto, type Pack } from "./model";

function codeOf(raw: string) {
  const code = String(raw ?? "").trim().toUpperCase();
  if (!/^[A-Z0-9]{4}$/.test(code)) throw new Error("O código da sala tem 4 caracteres.");
  return code;
}
function tokenOf(raw: string) {
  if(typeof raw!=="string" || !/^[a-f0-9]{32}$/.test(raw)) throw new Error("Sessão inválida.");
  return raw;
}
function groupOf(raw: string): GroupId {
  if ((GROUP_IDS as string[]).includes(raw)) return raw as GroupId;
  throw new Error("Grupo inválido.");
}
const ranges: Record<GroupId,Record<string,[number,number]>>={sensores:{ganho:[.4,1.6]},centro:{sns:[0,100],psns:[0,100]},coracao:{fc:[40,200],vs:[30,110],tonus:[0,100]},resp:{fr:[8,52],vc:[.35,2.6]},renal:{filtracao:[.4,1.6],reabsorcao:[.4,1.5]},endo:{adrenalina:[0,100],noradrenalina:[0,100],insulina:[0,100],cortisol:[0,100],adh:[0,100],aldo:[0,100]},musculo:{passada:[.8,2.2],forca:[0,100]},pele:{suor:[0,100],vaso:[0,100]}};
function controlsOf(group:GroupId,raw:unknown){
  if(!raw||typeof raw!=="object")throw new Error("Controle inválido.");
  const input=raw as Record<string,unknown>,out:Record<string,number>={};
  for(const [k,[lo,hi]] of Object.entries(ranges[group])){
    const n=input[k];if(typeof n!=="number"||!Number.isFinite(n)||n<lo||n>hi)throw new Error("Controle fora da faixa: "+k);out[k]=n;
  }
  return out;
}
function stateOf(raw:unknown){const s=asPack(raw);if(!s)throw new Error("Estado inválido.");const p=JSON.stringify(s);if(p.length>80000)throw new Error("Estado grande demais.");return p;}
type Slot={token:string;seen:number;controls:Controls[GroupId];blocked?:boolean};
type Row={revision:number;state:Pack;slots:Partial<Record<GroupId,Slot>>;votos:Partial<Record<GroupId,Voto>>;ballot_epoch:number;ballot_open:boolean;host_token:string};
const TTL=5000;
export const pullSala=createServerFn({method:"POST"}).validator((input:{code:string;token?:string})=>({code:codeOf(input.code),token:input.token?tokenOf(input.token):""})).handler(async({data})=>{
  const sql=await getSql();const [r]=await sql.query<Row>("select revision,state,slots,votos,ballot_epoch,ballot_open,host_token from salas where code=$1",[data.code]);if(!r)return null;
  const state=asPack(r.state);if(!state)return null;
  const now=Date.now(),host=data.token===r.host_token;
  const commands:Partial<Record<GroupId,Controls[GroupId]>>={},owned:GroupId[]=[],occupied:GroupId[]=[];
  for(const g of GROUP_IDS){const slot=r.slots?.[g];if(!slot||(!slot.blocked&&now-slot.seen>TTL))continue;occupied.push(g);if(slot.blocked)continue;if(slot.token===data.token)owned.push(g);if(host)commands[g]=slot.controls;}
  state.votacao={...state.votacao,aberta:r.ballot_open,votos:r.votos??{}};
  return {revision:Number(r.revision),state,commands,owned,occupied,isHost:host,epoch:Number(r.ballot_epoch)};
});
export const createSala=createServerFn({method:"POST"}).validator((input:{code:string;token:string;state:unknown})=>({code:codeOf(input.code),token:tokenOf(input.token),payload:stateOf(input.state)})).handler(async({data})=>{
  const sql=await getSql();const rows=await sql.query<{revision:number}>("insert into salas(code,revision,state,host_token) values($1,1,$2::jsonb,$3) on conflict(code) do update set revision=salas.revision+1,state=excluded.state,host_token=excluded.host_token,slots='{}'::jsonb,votos='{}'::jsonb,ballot_epoch=salas.ballot_epoch+1,ballot_open=false,updated_at=now() where salas.updated_at<now()-interval '8 hours' returning revision",[data.code,data.payload,data.token]);if(!rows.length)throw new Error("Código já utilizado.");return {revision:Number(rows[0].revision)};
});
export const pushSala=createServerFn({method:"POST"}).validator((input:{code:string;token:string;state:unknown})=>({code:codeOf(input.code),token:tokenOf(input.token),payload:stateOf(input.state)})).handler(async({data})=>{
  const sql=await getSql();const rows=await sql.query<{revision:number}>("update salas set state=$2::jsonb,revision=revision+1,updated_at=now() where code=$1 and host_token=$3 returning revision",[data.code,data.payload,data.token]);return rows[0]?{revision:Number(rows[0].revision)}:null;
});
export const pushGrupo=createServerFn({method:"POST"}).validator((input:{code:string;token:string;group:string;controls:unknown;manual:boolean;claim?:boolean})=>{const group=groupOf(input.group);return {code:codeOf(input.code),token:tokenOf(input.token),group,controls:controlsOf(group,input.controls),manual:!!input.manual,claim:!!input.claim};}).handler(async({data})=>{
  const sql=await getSql(),now=Date.now(),slot=JSON.stringify({token:data.token,seen:now,controls:data.controls});
  // Claim explicit only. A heartbeat cannot reclaim a slot revoked by the professor.
  const rows=data.manual?await sql.query<{revision:number}>(`update salas set slots=jsonb_set(slots,array[$2],$3::jsonb,true),revision=revision+1 where code=$1 and not coalesce((slots->$2->>'blocked')::boolean,false) and not exists (select 1 from jsonb_each(slots) x where x.key<>$2 and x.value->>'token'=$4 and coalesce((x.value->>'seen')::bigint,0)>=$5) and ((slots->$2->>'token'=$4 and coalesce((slots->$2->>'seen')::bigint,0)>=$5) or ($6::boolean and (not(slots ? $2) or coalesce((slots->$2->>'seen')::bigint,0)<$5))) returning revision`,[data.code,data.group,slot,data.token,now-TTL,data.claim]):await sql.query<{revision:number}>(`update salas set slots=slots-$2,revision=revision+1 where code=$1 and slots->$2->>'token'=$3 returning revision`,[data.code,data.group,data.token]);
  return rows[0]?{revision:Number(rows[0].revision)}:null;
});
export const releaseGrupo=createServerFn({method:"POST"}).validator((input:{code:string;token:string;group:string;block?:boolean})=>({code:codeOf(input.code),token:tokenOf(input.token),group:groupOf(input.group),block:!!input.block})).handler(async({data})=>{const sql=await getSql();return (await sql.query("update salas set slots=case when $4::boolean then jsonb_set(slots,array[$2],jsonb_build_object('blocked',true,'token',host_token,'seen',0),true) else slots-$2 end,revision=revision+1 where code=$1 and host_token=$3 returning revision",[data.code,data.group,data.token,data.block])).length>0;});
export const abrirVotacao=createServerFn({method:"POST"}).validator((input:{code:string;token:string})=>({code:codeOf(input.code),token:tokenOf(input.token)})).handler(async({data})=>{const sql=await getSql();const [r]=await sql.query<{ballot_epoch:number}>("update salas set votos='{}'::jsonb,ballot_open=true,ballot_epoch=ballot_epoch+1 where code=$1 and host_token=$2 and state->>'phase'='ready' returning ballot_epoch",[data.code,data.token]);return r?Number(r.ballot_epoch):null;});
export const votarSala=createServerFn({method:"POST"}).validator((input:{code:string;token:string;group:string;epoch:number;voto:Voto})=>{const v=input.voto;if(!v||!PROVAS.some(p=>p.id===v.provaId)||!Number.isFinite(v.ritmo)||v.ritmo<6||v.ritmo>16||!Number.isInteger(input.epoch))throw new Error("Voto inválido.");return {code:codeOf(input.code),token:tokenOf(input.token),group:groupOf(input.group),epoch:input.epoch,voto:JSON.stringify(v)};}).handler(async({data})=>{const sql=await getSql();return (await sql.query("update salas set votos=jsonb_set(votos,array[$2],$3::jsonb,true) where code=$1 and ballot_open and ballot_epoch=$4 and slots->$2->>'token'=$5 and coalesce((slots->$2->>'seen')::bigint,0)>=$6 returning code",[data.code,data.group,data.voto,data.epoch,data.token,Date.now()-TTL])).length>0;});
export const fecharVotacao=createServerFn({method:"POST"}).validator((input:{code:string;token:string})=>({code:codeOf(input.code),token:tokenOf(input.token)})).handler(async({data})=>{
  const sql=await getSql();const [r]=await sql.query<{votos:Partial<Record<GroupId,Voto>>;ballot_epoch:number}>("select votos,ballot_epoch from salas where code=$1 and host_token=$2 and ballot_open",[data.code,data.token]);if(!r)return null;
  const result=resolveVotos(r.votos);if(!result)return null;
  // A alteração é condicional à mesma urna: votos concorrentes obrigam nova apuração.
  const rows=await sql.query("update salas set ballot_open=false where code=$1 and host_token=$2 and ballot_open and votos=$3::jsonb and ballot_epoch=$4 returning code",[data.code,data.token,JSON.stringify(r.votos),r.ballot_epoch]);return rows.length?{result,votos:r.votos}:null;
});
