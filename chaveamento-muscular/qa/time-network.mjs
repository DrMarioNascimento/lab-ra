import {readFile,writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {initializeTestEnvironment,assertFails} from '@firebase/rules-unit-testing'
import * as fs from 'firebase/firestore'
import * as E from '../engine.js'
import {QUESTIONS} from '../questions.js'

// Focused 1.2 transport checks. Near-deadline rooms represent an already elapsed
// one-minute session; only emulator fixtures move their start into the past.
// Exact boundary timestamps are seeded by emulator admin, never by app code.
const rules=await readFile(new URL('../../deriva-jornada-source/firebase/firestore.rules',import.meta.url),'utf8')
const env=await initializeTestEnvironment({projectId:'demo-chaveamento-muscular',firestore:{host:'127.0.0.1',port:8792,rules}})
const source=await readFile(new URL('../network.js',import.meta.url),'utf8')
const factory=Function('E','fs','db','auth',source.replace(/^import \* as E from ['"]\.\/engine\.js(?:\?[^'"]*)?['"];?\s*$/m,'').replace('let fs, db, au, auth, ready','let au={}, ready=Promise.resolve()').replaceAll('export ','')+'\nreturn {create,host,request,view,pub};')
const uid='time-teacher',claims={email:'docente@example.test',email_verified:true,firebase:{sign_in_provider:'google.com'}}
const ownerDb=env.authenticatedContext(uid,claims).firestore()
const make=(id,db,sdk=fs)=>factory(E,sdk,db,{currentUser:{uid:id,email:claims.email,emailVerified:true}})
const owner=make(uid,ownerDb)
const clients=Array.from({length:8},(_,i)=>{const id='time-player-'+i,db=env.authenticatedContext(id,{firebase:{sign_in_provider:'anonymous'}}).firestore();return {id,db,net:make(id,db)}})
const checks=[],errors=[],rooms=[],phaseEvidence=[]
let completed=false,boundaryEvidence=null
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms))
async function until(test,label,timeout=12000){const start=Date.now();while(!(await test())){if(Date.now()-start>timeout)throw Error('Timeout '+label);await sleep(20)}}
const read=async(path,db=ownerDb)=>JSON.parse((await fs.getDocFromServer(fs.doc(db,path))).data().j)
async function proof(name,run){await run();checks.push({name,passed:true})}
async function command(room,cmd,arg){const before=room.state.rev;room.host.command(cmd,arg);await until(()=>room.state.rev>before,cmd)}
function fixture(phase,{remaining=2400,previousOmission=false}={}){
 const start=Date.now()-60000+remaining,s=E.fresh({seats:8,teamSize:2,format:'placement',questions:2,sec:90,review:15,minutes:1,auto:false,tie:'knowledge'},12021)
 for(let i=0;i<clients.length;i++)assert.equal(E.enter(s,clients[i].id,{name:'Tempo '+(i+1),icon:i},start-1000+i),'')
 assert.ok(E.control(s,'draw',start-100));assert.ok(E.control(s,'start',start))
 function answerAt(at,omitLast=false){
  const q=E.question(s),original=QUESTIONS.find(item=>item.id===q.id),right=q.options.indexOf(original.options[original.correct]),winners=new Set(s.matches.filter(m=>m.b).map(m=>m.a))
  for(const [i,client]of clients.entries())if(!(omitLast&&i===clients.length-1))assert.ok(E.answer(s,client.id,{cmd:'pick',key:s.current.key,pick:winners.has(s.people[E.idFor(client.id)].team)?right:(right+1)%4},at+i))
 }
 if(phase==='feedback'||phase==='stage'||previousOmission){answerAt(start+1000,previousOmission);assert.ok(E.control(s,'next',start+2000))}
 if(phase==='stage'||previousOmission)assert.ok(E.control(s,'next',start+3000))
 if(phase==='stage'){answerAt(start+4000);assert.ok(E.control(s,'next',start+5000));assert.ok(E.control(s,'next',start+6000));assert.equal(s.phase,'stage')}
 if(phase==='paused')assert.ok(E.control(s,'pause',start+3000))
 return s
}
async function openFixture(phase,options={},sdk=fs){
 const code=await owner.create({seats:8,teamSize:2,minutes:1,format:'placement'},uid)
 const original=options.state?structuredClone(options.state):fixture(phase,options)
 const batch=fs.writeBatch(ownerDb)
 batch.set(fs.doc(ownerDb,'salas/'+code+'/kv/chave'),{j:JSON.stringify(original)})
 batch.set(fs.doc(ownerDb,owner.pub(code)),{j:JSON.stringify({...E.project(original),hostAt:Date.now()})})
 await batch.commit()
 const room={code,original,trace:[]},net=make(uid,ownerDb,sdk)
 room.host=await net.host(code,uid,(s,clock)=>{room.state=s;room.clock=clock;room.trace.push({phase:s.phase,rev:s.rev,cursor:s.cursor,accepted:Object.values(s.people).filter(p=>p.log[s.current?.key]).length})},e=>errors.push(e.message))
 rooms.push(room)
 return room
}
await env.withSecurityRulesDisabled(ctx=>fs.setDoc(fs.doc(ctx.firestore(),'config/mestres'),{emails:[claims.email]}))

try{
 assert.equal(E.VERSION,'1.2.0')
 await proof('Duration changes in the lobby preserve the reviewed teams and start once',async()=>{
  const room=await openFixture('question',{state:E.fresh({seats:8,teamSize:2,minutes:1,format:'placement',sec:90},12022)})
  await Promise.all(clients.map((c,i)=>c.net.request(room.code,c.id,{cmd:'enter',name:'Tempo '+(i+1),icon:i})))
  await until(()=>Object.keys(room.state.people).length===8,'lobby entrants')
  await command(room,'draw');const teams=structuredClone(room.state.teams)
  await command(room,'duration',{minutes:2})
  assert.deepEqual(room.state.teams,teams);assert.equal(room.state.assigned,true);assert.equal(room.state.deadlineAt,null)
  assert.equal(E.durationLeft(room.state,room.clock()+500000),120000)
  await command(room,'start');const deadline=room.state.deadlineAt
  assert.equal(deadline-room.state.startedAt,120000)
  await command(room,'pause');await sleep(180)
  assert.equal(room.state.deadlineAt,deadline)
  await command(room,'resume');assert.equal(room.state.deadlineAt,deadline)
  room.host.close()
 })
 await Promise.all(['question','feedback','paused','stage'].map(phase=>proof('Global deadline closes '+phase+' without opening another question',async()=>{
  const room=await openFixture(phase)
  if(phase!=='paused'&&room.state.paused)await command(room,'resume')
  const before={phase:room.state.phase,seq:room.state.seq,cursor:room.state.cursor,deadline:room.state.deadlineAt,placements:structuredClone(room.state.placements)}
  await until(()=>room.clock()>=before.deadline,'deadline '+phase)
  room.host.command('next');room.host.command('resume');room.host.command('finish')
  await sleep(100)
  assert.equal(room.state.phase,before.phase);assert.equal(room.state.seq,before.seq)
  await until(()=>room.state.phase==='end','timeout '+phase)
  assert.equal(room.state.finishKind,'time');assert.equal(room.state.reason,'Limite de tempo atingido')
  assert.equal(room.state.deadlineAt,before.deadline);assert.ok(room.state.endedAt>=before.deadline+800)
  assert.equal(room.state.cursor,before.cursor);assert.deepEqual(room.state.placements,before.placements)
  assert.equal((await read(owner.pub(room.code))).finishKind,'time')
  for(const client of clients){const view=await read(owner.view(room.code,client.id),client.db);assert.deepEqual(view.personal,E.personal(room.state,room.state.people[E.idFor(client.id)]))}
  phaseEvidence.push({phase,finishKind:room.state.finishKind,overshootMs:room.state.endedAt-before.deadline,questionsBefore:before.cursor,questionsAfter:room.state.cursor})
  room.host.close()
 })))
 await proof('More than 80 pending requests drain before timeout; strict server timestamp boundary and old omissions survive',async()=>{
  const delayed={hold:true,callbacks:[]}
  const sdk={...fs,onSnapshot(ref,...args){
   if(ref.type==='collection'&&ref.path.endsWith('/pedidos')){const i=args.findIndex(arg=>typeof arg==='function'),callback=args[i];args[i]=snap=>delayed.hold?delayed.callbacks.push(()=>callback(snap)):callback(snap)}
   return fs.onSnapshot(ref,...args)
  }}
  const room=await openFixture('question',{remaining:15000,previousOmission:true},sdk)
  await command(room,'resume')
  const key=room.state.current.key,deadline=room.state.deadlineAt,previous=E.stats(room.state)[0]
  assert.equal(previous.missing,1)
  await Promise.all(Array.from({length:90},(_,i)=>clients[i%8].net.request(room.code,clients[i%8].id,{cmd:'ping'})))
  await clients[0].net.request(room.code,clients[0].id,{cmd:'pick',key,pick:0})
  const packets=await fs.getDocsFromServer(fs.query(fs.collection(ownerDb,'salas/'+room.code+'/pedidos'),fs.orderBy('em')))
  const sorted=packets.docs.map(d=>d.data()).sort((a,b)=>a.em.toMillis()-b.em.toMillis())
  const actual=sorted.find(d=>JSON.parse(d.j).cmd==='pick')
  assert.ok(actual,'Held request missing: '+JSON.stringify({packets:sorted.length,phase:room.state.phase,remaining:deadline-room.clock(),held:delayed.callbacks.length,trace:room.trace.slice(-3)}))
  assert.ok(actual.em.toMillis()<deadline);assert.ok(sorted.indexOf(actual)>=80);assert.equal(sorted.length,91)
  await assertFails(fs.addDoc(fs.collection(clients[1].db,'salas/'+room.code+'/pedidos'),{uid:clients[1].id,tipo:'aluno',j:JSON.stringify({cmd:'pick',key,pick:1}),em:fs.Timestamp.fromMillis(deadline-1)}))
  await until(()=>room.clock()>=deadline+30,'strict boundary',25000)
  room.host.command('next')
  await clients[1].net.request(room.code,clients[1].id,{cmd:'pick',key,pick:1})
  await env.withSecurityRulesDisabled(async ctx=>{
   const batch=fs.writeBatch(ctx.firestore())
   for(const [index,at]of [[2,deadline],[3,deadline-1]])batch.set(fs.doc(fs.collection(ctx.firestore(),'salas/'+room.code+'/pedidos')),{uid:clients[index].id,tipo:'aluno',j:JSON.stringify({cmd:'pick',key,pick:2}),em:fs.Timestamp.fromMillis(at)})
   await batch.commit()
  })
  assert.equal(room.state.phase,'question');assert.equal(room.state.people[E.idFor(clients[0].id)].log[key],undefined)
  await until(()=>room.state.phase==='end','backlog timeout')
  assert.ok(room.state.people[E.idFor(clients[0].id)].log[key])
  assert.ok(room.state.people[E.idFor(clients[3].id)].log[key])
  assert.equal(room.state.people[E.idFor(clients[1].id)].log[key],undefined)
  assert.equal(room.state.people[E.idFor(clients[2].id)].log[key],undefined)
  const stats=E.stats(room.state),cut=stats.find(q=>q.key===key)
  assert.equal(stats[0].missing,1);assert.equal(cut.n,2);assert.equal(cut.total,2);assert.equal(cut.missing,0);assert.equal(cut.interrupted,6)
  assert.equal((await fs.getDocsFromServer(fs.collection(ownerDb,'salas/'+room.code+'/pedidos'))).size,0)
  assert.ok(room.trace.some(s=>s.phase==='question'&&s.accepted===0&&s.rev>room.original.rev))
  boundaryEvidence={queuedBeforeDeadline:91,acceptedAfterCutoff:2,serverStampedActualAccepted:actual.em.toMillis()<deadline,equalDeadlineRejected:true,lateServerStampRejected:true,clientForgedStampRejected:true,previousOmissions:stats[0].missing,currentOmissions:cut.missing,currentInterruptions:cut.interrupted,currentOpportunities:cut.total,overshootMs:room.state.endedAt-deadline}
  room.host.close();delayed.callbacks.length=0
 })
 await proof('Returning after the deadline drains earlier requests and preserves the absolute cutoff',async()=>{
  const room=await openFixture('question',{remaining:2000})
  await command(room,'resume');const deadline=room.state.deadlineAt,key=room.state.current.key
  room.host.close()
  await clients[0].net.request(room.code,clients[0].id,{cmd:'pick',key,pick:0})
  await until(()=>room.clock()>=deadline+900,'absent teacher deadline')
  room.host=await owner.host(room.code,uid,(s,clock)=>{room.state=s;room.clock=clock},e=>errors.push(e.message))
  await until(()=>room.state.phase==='end','return timeout')
  assert.equal(room.state.deadlineAt,deadline);assert.equal(room.state.finishKind,'time')
  assert.ok(room.state.people[E.idFor(clients[0].id)].log[key])
  const final=structuredClone(room.state);room.host.close()
  room.host=await owner.host(room.code,uid,(s,clock)=>{room.state=s;room.clock=clock},e=>errors.push(e.message))
  assert.deepEqual(room.state,final);room.host.close()
 })
 await proof('Existing 1.0 and 1.1 rooms retain their original clocks without migration',async()=>{
  for(const version of ['1.0','1.1']){
   const data=JSON.parse(await readFile(new URL('./fixtures/sala-v'+version+'.json',import.meta.url),'utf8'))
   const room=await openFixture('feedback',{state:data.state})
   assert.deepEqual(room.state,data.state);assert.equal(E.durationLeft(room.state,room.clock()),null)
   await sleep(500);assert.equal(room.state.phase,'feedback');assert.equal(room.state.deadlineAt,undefined)
   await command(room,'resume');await command(room,'next')
   assert.equal(room.state.phase,'question');assert.equal(room.state.version,version+'.0');assert.equal(room.state.deadlineAt,undefined)
   room.host.close()
  }
 })
 assert.deepEqual(errors,[]);completed=true
}finally{
 for(const room of rooms)room.host?.close()
 const report={ok:completed,version:E.VERSION,scope:'Focused 1.2 SDK/rules emulator tests; near-deadline synthetic rooms, with actual server-stamped delayed and late requests and explicit admin boundary fixtures',checks,phaseEvidence,boundaryEvidence,errors}
 await writeFile(new URL('./time-network-report.json',import.meta.url),JSON.stringify(report,null,2)+'\n')
 console.log(JSON.stringify({ok:completed,checks:checks.length,phaseEvidence,boundaryEvidence,errors}))
 await env.cleanup()
}
