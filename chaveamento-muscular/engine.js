import { QUESTIONS } from './questions.js'

export const VERSION = '1.0.0'
export const icons = ['🦊','🐨','🐸','🦉','🐙','🦁','🐼','🐝','🔬','🧬','🦴','💪','⚡','🧠','🫀','🫁']
export const labels = ['Raposa','Coala','Sapo','Coruja','Polvo','Leão','Panda','Abelha','Microscópio','DNA','Osso','Braço','Raio','Cérebro','Coração','Pulmões']
export const teamNames = ['Actina','Miosina','Cálcio','ATP','Troponina','Sarcômero','Linha Z','Linha M']
export const teamIcons = ['⚡','💪','🔬','🔋','🧬','🧩','🔷','🔶']
export const teamColors = ['#67e8f9','#fbbf24','#c4b5fd','#86efac','#fda4af','#93c5fd','#fdba74','#d8b4fe']
export const norm = c => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,5)
export const clean = s => String(s ?? '').normalize('NFC').replace(/[\x00-\x1f\x7f<>‌​‍‎‏‪-‮⁦-⁩]/gu,'').trim().replace(/\s+/g,' ').slice(0,18)
export const okName = s => typeof s === 'string' && /[\p{L}\p{N}]/u.test(clean(s))
export const idFor = uid => 'u_' + uid
export const roster = s => Object.values(s.people || {})
const clamp = (n,min,max,fallback) => Number.isFinite(Number(n)) ? Math.max(min,Math.min(max,Number(n))) : fallback
const nextRand = n => (Math.imul(n,1664525) + 1013904223) >>> 0
function shuffled(values,seed) {
  const a = [...values]; let x = seed >>> 0
  for (let i=a.length-1;i>0;i--) { x=nextRand(x); const j=x%(i+1); [a[i],a[j]]=[a[j],a[i]] }
  return a
}
function hash(text,seed=2166136261) {
  let x=seed>>>0
  for (const c of String(text)) x=Math.imul(x^c.charCodeAt(0),16777619)>>>0
  return x
}
const kinds = ['recognize','predict','apply','analyze']
export function plan(minutes=15,seats=35) {
  const short=minutes<=12
  const teams=seats>=16?8:4, questions=short?2:3, sec=short?20:minutes>=20?40:30, review=short?10:15
  const stages=Math.log2(teams)
  const seconds=120+stages*(questions*(sec+review)+60)+120
  return {teams,questions,sec,review,estimatedMinutes:Math.round(seconds/6)/10,
    assumptions:`Estimativa: 2 min de entrada, ${review} s de devolutiva, até 1 min adicional por etapa e 2 min de fechamento. Pausas, comentários e desempates por reação podem ampliar a duração.`}
}
export function fresh(input={},seed=1) {
  const cfg={seats:Math.round(clamp(input.seats,4,64,35)),teams:input.teams===4?4:8,
    questions:input.questions===2?2:3,sec:Math.round(clamp(input.sec,15,90,30)),
    review:Math.round(clamp(input.review,8,60,15)),auto:input.auto===true,
    tie:input.tie==='reaction'?'reaction':'knowledge',
    stimulus:['visual','audio','both'].includes(input.stimulus)?input.stimulus:'both',
    minutes:Math.round(clamp(input.minutes,10,25,15)),reactionSeconds:40}
  const stableSeed=seed>>>0, pools=kinds.map((k,i)=>shuffled(QUESTIONS.map((q,n)=>q.kind===k?n:-1).filter(n=>n>=0),hash(k,stableSeed+i)))
  const ordered=[]
  for(let pos=0;pools.some(p=>p.length);pos++) {
    const pool=pools[pos%pools.length]
    if(pool.length)ordered.push(pool.shift())
  }
  const mainCount=Math.log2(cfg.teams)*cfg.questions
  if(ordered.length<mainCount+Math.log2(cfg.teams))throw Error('Banco insuficiente para perguntas e desempates sem repetição.')
  const teams=teamNames.slice(0,cfg.teams).map((name,i)=>({id:'t'+i,name,icon:teamIcons[i],color:teamColors[i],members:[]}))
  return {version:VERSION,cfg,seed:stableSeed,people:{},teams,mainOrder:ordered.slice(0,mainCount),tieOrder:ordered.slice(mainCount),
    phase:'lobby',stage:0,q:-1,current:null,seq:0,rev:0,open:true,draw:0,assigned:false,
    paused:false,began:0,spent:0,limit:0,periods:[],reason:'',done:[],questions:[],groups:[],matches:[],stages:[],placements:{},reactionKey:null,startedAt:null}
}
function syncTeams(s) {
  for(const t of s.teams)t.members=Object.entries(s.people).filter(([,p])=>!p.out&&p.team===t.id).map(([id])=>id)
}
export function enter(s,uid,msg={},now=0) {
  const key=idFor(uid), old=s.people[key]
  if(s.phase==='end')return old?.eligible?'':'A partida terminou. Consulte seu resultado ou peça o código da próxima sala.'
  if(old) {
    if(s.phase!=='lobby'&&!old.eligible)return 'A partida começou sem esta inscrição. Peça ao professor o código da próxima sala.'
    if(old.out&&!msg.returning)return 'Você foi retirado desta sessão. Use Voltar à sala para retornar.'
    if(old.out) {
      if(s.phase==='lobby'&&roster(s).filter(p=>!p.out).length>=s.cfg.seats)return 'Sala lotada. Peça ao professor para conferir as vagas.'
      old.out=false;old.since=now
      if(s.phase==='lobby'){s.assigned=false;syncTeams(s)}
    }
    old.last=now;return ''
  }
  if(!s.open||s.phase!=='lobby')return 'Sala fechada para novas entradas. Quem já entrou pode voltar.'
  if(roster(s).filter(p=>!p.out).length>=s.cfg.seats)return 'Sala lotada. Peça ao professor para conferir as vagas.'
  if(!okName(msg.name)||!Number.isInteger(msg.icon)||!icons[msg.icon])return 'Informe um apelido e escolha uma figurinha.'
  const name=clean(msg.name)
  if(roster(s).some(p=>!p.out&&p.name.toLocaleLowerCase('pt-BR')===name.toLocaleLowerCase('pt-BR')&&p.icon===msg.icon))return 'Esse apelido com essa figurinha já está em uso. Troque um dos dois.'
  s.people[key]={name,icon:msg.icon,lane:roster(s).length,team:null,out:false,last:now,since:now,eligible:false,log:{},reaction:{}}
  s.assigned=false
  return ''
}
export const active = s => s.phase==='question'||s.phase==='reaction'
export const elapsed = (s,t) => s.spent+(s.paused?0:Math.max(0,t-s.began))
export const left = (s,t) => Math.max(0,s.limit-elapsed(s,t))
export function elapsedAt(s,at) {
  // O instante é atribuído pelo servidor ao pedido. Um listener atrasado pode
  // entregar, após a pausa, um pedido que entrou durante um intervalo válido.
  let spent=0
  for(const period of s.periods||[]) {
    if(at>=period.start&&(period.end===null||at<=period.end))return spent+at-period.start
    if(period.end!==null)spent+=Math.max(0,period.end-period.start)
  }
  return null
}
function phase(s,name,now,seconds=0) {
  s.phase=name;s.began=now;s.paused=false;s.spent=0;s.limit=seconds*1000;s.periods=[{start:now,end:null}];s.seq++
}
function questionRecord(s,key=s.current?.key) { return s.questions?.find(r=>r.key===key) }
function fullQuestion(s,key=s.current?.key) {
  const r=questionRecord(s,key)
  if(!r)return null
  const b=QUESTIONS[r.index], order=shuffled([0,1,2,3],hash(b.id,s.seed))
  return {...b,key:r.key,stage:r.stage,tie:r.tie,number:r.number,options:order.map(i=>b.options[i]),
    correct:order.indexOf(b.correct),distractors:order.map(i=>b.distractors?.[i]??''),sourceIds:b.sourceIds||[]}
}
export function question(s,key=s.current?.key) {
  // A projeção tem uma cópia já filtrada, nunca necessita do estado privado.
  if(!s.questions)return s.question??null
  const q=fullQuestion(s,key)
  if(!q)return null
  if(s.done.includes(key))return q
  const {correct,explanation,distractors,...publicQuestion}=q
  return publicQuestion
}
export function canStart(s) {
  if(s.phase!=='lobby')return 'A partida já começou.'
  const people=roster(s).filter(p=>!p.out)
  if(people.length<s.cfg.teams)return `São necessários pelo menos ${s.cfg.teams} participantes para ${s.cfg.teams} equipes.`
  if(!s.assigned||people.some(p=>!p.team))return 'Sorteie as equipes e confira a formação antes de iniciar.'
  const sizes=s.teams.map(t=>people.filter(p=>p.team===t.id).length)
  if(sizes.some(n=>!n)||Math.max(...sizes)-Math.min(...sizes)>1)return 'Ajuste as equipes: todas precisam ter participantes e a diferença máxima é de uma pessoa.'
  return ''
}
function setMatches(s) {
  s.matches=[]
  s.groups.forEach((g,gi)=>{
    for(let i=0;i<g.ids.length;i+=2)s.matches.push({id:`s${s.stage}g${gi}m${i/2}`,group:gi,a:g.ids[i],b:g.ids[i+1],from:g.from,to:g.to,
      status:'playing',winner:null,loser:null,reason:'',scoreA:null,scoreB:null,tieA:null,tieB:null,reactionA:null,reactionB:null,draw:null})
  })
}
function openQuestion(s,now,tie=false) {
  const index=tie?s.tieOrder[s.stage]:s.mainOrder[s.stage*s.cfg.questions+s.q]
  const item={key:`s${s.stage}${tie?'t':'q'+s.q}`,index,stage:s.stage,tie,number:s.q+1}
  s.current=item;s.questions.push(item)
  phase(s,'question',now,s.cfg.sec)
}
function closeQuestion(s) { if(s.current&&!s.done.includes(s.current.key))s.done.push(s.current.key) }
const eligible = s => roster(s).filter(p=>p.eligible)
export function teamScore(s,team,keys=s.done) {
  const people=eligible(s).filter(p=>p.team===team)
  let correct=0,answered=0
  for(const key of keys){ const q=fullQuestion(s,key);if(!q)continue;for(const p of people){const a=p.log[key];if(a){answered++;if(a.pick===q.correct)correct++}} }
  const opportunities=people.length*keys.length
  return {correct,answered,missing:opportunities-answered,eligible:people.length,questions:keys.length,opportunities,ratio:opportunities?correct/opportunities:0}
}
function compare(a,b) { return a.correct*b.opportunities-b.correct*a.opportunities }
function resolve(m,sign,reason) {
  m.winner=sign>0?m.a:m.b;m.loser=sign>0?m.b:m.a;m.status='done';m.reason=reason
}
function stageKeys(s,tie=false) { return s.questions.filter(q=>q.stage===s.stage&&q.tie===tie&&s.done.includes(q.key)).map(q=>q.key) }
function judgeMain(s) {
  const keys=stageKeys(s)
  for(const m of s.matches){m.scoreA=teamScore(s,m.a,keys);m.scoreB=teamScore(s,m.b,keys);const d=compare(m.scoreA,m.scoreB);if(d)resolve(m,d,'Proporção de acertos da etapa');else m.status='tied'}
}
function judgeExtra(s) {
  const keys=stageKeys(s,true)
  for(const m of s.matches.filter(m=>m.status==='tied')){
    m.tieA=teamScore(s,m.a,keys);m.tieB=teamScore(s,m.b,keys)
    const d=compare(m.tieA,m.tieB)
    if(d)resolve(m,d,'Questão conceitual de desempate')
  }
}
function lottery(s,m,reason) {
  // Semente de sala + confronto: sorteio reprodutível, sem depender da ordem dos envios.
  const value=hash(m.id+':desempate',s.seed)
  m.draw={seed:s.seed,value,side:value%2===0?'a':'b'}
  resolve(m,value%2===0?1:-1,reason+' · sorteio registrado')
}
export function reactionScore(s,team) {
  const people=eligible(s).filter(p=>p.team===team),rows=people.map(p=>p.reaction[s.reactionKey])
  const valid=rows.filter(r=>Number.isFinite(r?.median))
  return {ready:valid.length,eligible:people.length,complete:people.length>0&&valid.length===people.length,
    mean:valid.length?valid.reduce((sum,r)=>sum+r.median,0)/valid.length:null}
}
function judgeReaction(s) {
  for(const m of s.matches.filter(m=>m.status==='tied')){
    m.reactionA=reactionScore(s,m.a);m.reactionB=reactionScore(s,m.b)
    if(m.reactionA.complete&&m.reactionB.complete&&m.reactionA.mean!==m.reactionB.mean)
      resolve(m,m.reactionB.mean-m.reactionA.mean,'Reação recreativa: menor média das medianas pessoais')
    else lottery(s,m,m.reactionA.complete&&m.reactionB.complete?'Empate persistente':'Reação sem cobertura completa dos dois times')
  }
}
function finishStage(s,now) {
  s.stages.push({stage:s.stage,label:stageLabel(s),matches:structuredClone(s.matches)})
  const groups=[]
  for(let gi=0;gi<s.groups.length;gi++){
    const g=s.groups[gi],ms=s.matches.filter(m=>m.group===gi),mid=(g.from+g.to-1)/2
    if(g.ids.length===2){s.placements[ms[0].winner]=g.from;s.placements[ms[0].loser]=g.to}
    else groups.push({ids:ms.map(m=>m.winner),from:g.from,to:mid},{ids:ms.map(m=>m.loser),from:mid+1,to:g.to})
  }
  s.groups=groups
  if(s.stage+1===Math.log2(s.cfg.teams)){s.reason='Campeonato concluído';phase(s,'end',now);s.open=false}
  else phase(s,'stage',now)
}
function resolveStage(s,now) {
  if(!s.current.tie){
    judgeMain(s)
    if(s.matches.some(m=>m.status==='tied')){openQuestion(s,now,true);return}
  }else {
    judgeExtra(s)
    if(s.matches.some(m=>m.status==='tied')){
      if(s.cfg.tie==='reaction'){
        s.reactionKey=`s${s.stage}r`;phase(s,'reaction',now,s.cfg.reactionSeconds);return
      }
      for(const m of s.matches.filter(m=>m.status==='tied'))lottery(s,m,'Empate após a questão extra')
    }
  }
  finishStage(s,now)
}
export function answer(s,uid,msg={},at=0) {
  const p=s.people[idFor(uid)]
  const used=Number.isFinite(at)?elapsedAt(s,at):null
  if(!p||p.out||!p.eligible||!active(s)||used===null||at<p.since||used>s.limit)return false
  if(msg.cmd==='reaction'){
    if(s.phase!=='reaction'||msg.key!==s.reactionKey||p.reaction[msg.key]||!Array.isArray(msg.attempts)||msg.attempts.length!==3)return false
    // Todos podem experimentar; só confrontos empatados usam esta métrica.
    const reasons=['antecipação','tempo esgotado','interrompido','sem sinal','inválido']
    const attempts=[]
    for(const a of msg.attempts){
      if(!a||typeof a!=='object')return false
      if(a.ms===null)attempts.push({ms:null,reason:reasons.includes(a.reason)?a.reason:'inválido'})
      else if(typeof a.ms==='number'&&Number.isFinite(a.ms)&&a.ms>=120&&a.ms<=2000)attempts.push({ms:Math.round(a.ms*10)/10})
      else return false
    }
    const values=attempts.filter(a=>a.ms!==null).map(a=>a.ms).sort((a,b)=>a-b)
    const median=values.length>=2?(values.length===2?(values[0]+values[1])/2:values[1]):null
    p.reaction[msg.key]={attempts,median,valid:values.length};p.last=Math.max(p.last,at);return true
  }
  if(s.phase!=='question'||msg.cmd!=='pick'||msg.key!==s.current.key||!Number.isInteger(msg.pick)||msg.pick<0||msg.pick>3||p.log[msg.key])return false
  p.log[msg.key]={pick:msg.pick,ms:Math.round(used)};p.last=Math.max(p.last,at);return true
}
export function control(s,cmd,now=0,arg=null) {
  if(s.phase==='end'||!Number.isFinite(now))return false
  const lobby=s.phase==='lobby'
  if(cmd==='gate'&&lobby){s.open=!s.open;return true}
  if(cmd==='draw'&&lobby){
    const ids=Object.entries(s.people).filter(([,p])=>!p.out).map(([id])=>id)
    if(ids.length<s.cfg.teams)return false
    const order=shuffled(ids,hash('draw'+ ++s.draw,s.seed))
    order.forEach((id,i)=>s.people[id].team='t'+(i%s.cfg.teams));s.assigned=true;syncTeams(s);return true
  }
  if(cmd==='swap'&&lobby&&arg&&s.people[arg.id]&&!s.people[arg.id].out&&s.teams.some(t=>t.id===arg.team)){
    s.people[arg.id].team=arg.team;syncTeams(s);return true
  }
  if(cmd==='out'&&s.people[arg]&&!s.people[arg].out){
    s.people[arg].out=true
    if(lobby){s.assigned=false;syncTeams(s)}
    return true
  }
  if(cmd==='finish'){
    if(s.phase==='question')closeQuestion(s)
    s.reason=lobby?'Sala encerrada antes do início':'Encerrada pelo professor';s.open=false;phase(s,'end',now);return true
  }
  if(lobby){
    if(cmd!=='start'||canStart(s))return false
    for(const p of roster(s))p.eligible=!p.out
    syncTeams(s);s.groups=[{ids:s.teams.map(t=>t.id),from:1,to:s.cfg.teams}];setMatches(s)
    s.open=false;s.q=0;s.startedAt=now;openQuestion(s,now);return true
  }
  if(cmd==='pause'&&!s.paused){s.spent=elapsed(s,now);s.paused=true;if(s.periods.length)s.periods.at(-1).end=now;return true}
  if(cmd==='resume'&&s.paused){s.began=now;s.paused=false;s.periods.push({start:now,end:null});return true}
  if(cmd!=='next'||s.paused)return false
  if(s.phase==='question'){closeQuestion(s);phase(s,'feedback',now,s.cfg.review)}
  else if(s.phase==='feedback'){
    if(!s.current.tie&&s.q+1<s.cfg.questions){s.q++;openQuestion(s,now)}else resolveStage(s,now)
  }else if(s.phase==='reaction'){judgeReaction(s);finishStage(s,now)}
  else if(s.phase==='stage'){s.stage++;s.q=0;setMatches(s);openQuestion(s,now)}
  else return false
  return true
}
export function stageLabel(s,stage=s.stage) {
  const total=Math.log2(s.cfg.teams)
  return stage===total-1?'Final e colocações':stage===total-2?'Semifinais e classificação':'Quartas e classificação'
}
export function record(s,p,key) {
  const q=fullQuestion(s,key),a=p.log[key]
  if(!q||!s.done.includes(key))return null
  return {key,stage:q.stage,tie:q.tie,id:q.id,topic:q.topic,kind:q.kind,prompt:q.prompt,options:q.options,
    pick:a?.pick??null,choice:a?q.options[a.pick]:'Sem resposta',correct:q.correct,right:q.options[q.correct],
    hit:!!a&&a.pick===q.correct,missing:!a,ms:a?.ms??null,explanation:q.explanation,
    why:a?q.distractors[a.pick]:'Não houve resposta confirmada no prazo.',sourceIds:q.sourceIds}
}
export function personal(s,p) {
  const records=p.eligible?s.done.map(key=>record(s,p,key)).filter(Boolean):[]
  const answered=records.filter(r=>!r.missing),hits=answered.filter(r=>r.hit).length
  return {hits,answered:answered.length,total:records.length,missing:records.length-answered.length,records,
    team:p.team,place:s.placements[p.team]??null}
}
export function personView(s,p) {
  if(!p)return {out:true}
  return {...p,personal:personal(s,p)}
}
export function stats(s) {
  const people=eligible(s)
  return s.done.map(key=>{
    const q=fullQuestion(s,key),answers=people.map(p=>p.log[key]).filter(Boolean),hits=answers.filter(a=>a.pick===q.correct).length
    return {key,stage:q.stage,tie:q.tie,id:q.id,topic:q.topic,prompt:q.prompt,options:q.options,correct:q.correct,right:q.options[q.correct],
      explanation:q.explanation,sourceIds:q.sourceIds,hits,n:answers.length,errors:answers.length-hits,missing:people.length-answers.length,total:people.length,
      distribution:q.options.map((_,i)=>answers.filter(a=>a.pick===i).length)}
  })
}
export function rank(s) {
  return s.teams.map(t=>({id:t.id,name:t.name,icon:t.icon,color:t.color,place:s.placements[t.id]??null,
    ...teamScore(s,t.id,s.done.filter(key=>!questionRecord(s,key)?.tie))})).sort((a,b)=>(a.place??99)-(b.place??99)||a.id.localeCompare(b.id))
}
export function project(s) {
  const {version,cfg,seed,phase,stage,q,seq,open,began,spent,limit,paused,done,reason,reactionKey,startedAt,assigned}=s
  const teams=s.teams.map(({id,name,icon,color,members})=>({id,name,icon,color,size:members.length}))
  const state={version,cfg,seed,phase,stage,q,seq,open,began,spent,limit,paused,done:[...done],reason,reactionKey,startedAt,assigned,
    current:s.current?{key:s.current.key,tie:s.current.tie,number:s.current.number,stage:s.current.stage}:null,
    question:question(s),teams,size:roster(s).filter(p=>!p.out).length,eligible:eligible(s).length,stageLabel:stageLabel(s),
    matches:structuredClone(s.matches),stages:structuredClone(s.stages),ranking:rank(s),stats:stats(s)}
  if(phase==='lobby')state.list=roster(s).filter(p=>!p.out).map(({name,icon,team})=>({name,icon,team}))
  if(phase==='reaction')state.reactionReady=s.teams.map(t=>({id:t.id,submitted:eligible(s).filter(p=>p.team===t.id&&p.reaction[reactionKey]).length,total:eligible(s).filter(p=>p.team===t.id).length}))
  return state
}
export function csv(s) {
  const row=a=>a.map(v=>'"'+String(v??'').replace(/^[\s]*[=+\-@]/,"'$&").replaceAll('"','""')+'"').join(';')
  const lines=[row(['CHAVEAMENTO MUSCULAR',VERSION,'Semente',s.seed,'Motivo',s.reason]),'',
    row(['Etapa','Pergunta','Tipo','Acertos','Erros','Sem resposta','Respostas','Elegíveis'])]
  for(const a of stats(s))lines.push(row([a.stage+1,a.prompt,a.tie?'Desempate':'Base',a.hits,a.errors,a.missing,a.n,a.total]))
  lines.push('',row(['Equipe','Colocação confirmada','Acertos base','Oportunidades base','Proporção']))
  for(const t of rank(s))lines.push(row([t.name,t.place??'Não definida',t.correct,t.opportunities,t.opportunities?t.ratio:'']))
  lines.push('',row(['Participante','Equipe','Etapa','Pergunta','Escolha','Esperado','Acerto','Sem resposta','Tempo de resposta (ms)']))
  for(const p of eligible(s))for(const a of personal(s,p).records)lines.push(row(['P'+(p.lane+1),s.teams.find(t=>t.id===p.team)?.name,a.stage+1,a.prompt,a.choice,a.right,a.missing?'':Number(a.hit),a.missing?'Sim':'Não',a.ms??'']))
  lines.push('',row(['Etapa','Equipe A','Equipe B','Vencedora','Critério','Valor do sorteio']))
  for(const stage of s.stages)for(const m of stage.matches)lines.push(row([stage.stage+1,m.a,m.b,m.winner,m.reason,m.draw?.value??'']))
  return '\ufeff'+lines.join('\r\n')
}
