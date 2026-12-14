import { readFile, writeFile } from 'node:fs/promises'
import assert from 'node:assert/strict'
import { initializeTestEnvironment } from '@firebase/rules-unit-testing'
import * as firestore from 'firebase/firestore'
import * as E from '../engine.js'

const rules=await readFile(new URL('../../deriva-jornada-source/firebase/firestore.rules',import.meta.url),'utf8')
const env=await initializeTestEnvironment({projectId:'demo-chaveamento-muscular',firestore:{host:'127.0.0.1',port:8792,rules}})
const source=await readFile(new URL('../network.js',import.meta.url),'utf8')
const factory=Function('E','fs','db','auth',source.replace(/^import \* as E from ['"]\.\/engine\.js(?:\?[^'"]*)?['"];?\s*$/m,'')
  .replace('let fs, db, au, auth, ready','let au={}, ready=Promise.resolve()').replaceAll('export ','')+
  '\nreturn {boot,teacher,identify,check,create,request,watch,pub,view,host};')
const token={email:'docente@example.test',email_verified:true,firebase:{sign_in_provider:'google.com'}}
const ownerDb=env.authenticatedContext('teacher',token).firestore()
const make=(uid,db,sdk=firestore)=>factory(E,sdk,db,{currentUser:{uid,email:'docente@example.test',emailVerified:true}})
let holdInbox=false
const held=[]
const hostSDK={...firestore,onSnapshot(ref,...args){
  if(ref.type==='collection' && ref.path.endsWith('/pedidos')){
    const index=args.findIndex(arg=>typeof arg==='function'),callback=args[index]
    args[index]=snapshot=>{if(holdInbox)held.push(()=>callback(snapshot));else callback(snapshot)}
  }
  return firestore.onSnapshot(ref,...args)
}}
const owner=make('teacher',ownerDb,hostSDK)
const clients=Array.from({length:35},(_,i)=>({uid:'p'+i,net:make('p'+i,env.authenticatedContext('p'+i,{firebase:{sign_in_provider:'anonymous'}}).firestore())}))
await env.withSecurityRulesDisabled(ctx=>firestore.setDoc(firestore.doc(ctx.firestore(),'config/mestres'),{emails:['docente@example.test']}))
const results=[],errors=[],unsub=[]
let state,clock,host,host2
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
async function until(test,message,timeout=18000){let start=Date.now();while(!test()){if(Date.now()-start>timeout)throw Error('Timeout: '+message);await sleep(35)}}
async function proof(name,run){await run();results.push({name,passed:true})}
async function command(cmd,arg){const previous=state.rev;host.command(cmd,arg);await until(()=>state.rev>previous,cmd)}
const json=async(path)=>(await firestore.getDocFromServer(firestore.doc(ownerDb,path))).data()
try {
  const code=await owner.create({seats:35,teams:8,questions:2,sec:90,review:15,auto:false,tie:'knowledge'},'teacher')
  host=await owner.host(code,'teacher',(next,now)=>{state=next;clock=now},e=>errors.push(e.message))
  await proof('Criação isolada e 35 ingressos simultâneos',async()=>{
    await Promise.all(clients.map(({net,uid},i)=>net.request(code,uid,{cmd:'enter',name:'Perfil '+i,icon:i%16})))
    await until(()=>Object.keys(state.people).length===35,'35 ingressos')
    assert.equal((await owner.check(code)).jogo,'chaveamento-muscular')
  })
  await proof('Reentrada usa mesma identidade sem duplicar vaga',async()=>{
    await clients[0].net.request(code,'p0',{cmd:'enter',name:'Novo nome',icon:5})
    await until(()=>state.people.u_p0.last>state.people.u_p0.since,'reentrada')
    assert.equal(Object.keys(state.people).length,35);assert.equal(state.people.u_p0.name,'Perfil 0')
  })
  await proof('Turma completa rejeita 36ª pessoa',async()=>{
    const visitor=make('extra',env.authenticatedContext('extra',{firebase:{sign_in_provider:'anonymous'}}).firestore())
    let view;unsub.push(visitor.watch(visitor.view(code,'extra'),v=>view=v,e=>errors.push(e.message)))
    await visitor.request(code,'extra',{cmd:'enter',name:'Extra',icon:0})
    await until(()=>view?.error,'lotação');assert.match(view.error,/lotada/)
  })
  await proof('Sorteio preserva 35 pessoas em oito equipes equilibradas',async()=>{
    await command('draw')
    const sizes=state.teams.map(t=>t.members.length)
    assert.deepEqual(sizes.sort((a,b)=>a-b),[4,4,4,4,4,5,5,5]);assert.equal(state.assigned,true)
  })
  const teams=Object.fromEntries(Object.entries(state.people).map(([id,p])=>[id,p.team]))
  await proof('Início usa a formação conferida e retira gabarito da projeção',async()=>{
    await command('start')
    assert.deepEqual(Object.fromEntries(Object.entries(state.people).map(([id,p])=>[id,p.team])),teams)
    const pub=JSON.parse((await json(owner.pub(code))).j)
    assert.equal(pub.phase,'question');assert.equal(pub.question.correct,undefined);assert.equal(pub.question.explanation,undefined)
    assert.equal(JSON.stringify(pub).includes('u_p0'),false)
  })
  await proof('Escolhas simultâneas são aceitas uma única vez',async()=>{
    const key=state.current.key
    await Promise.all(clients.slice(0,33).map(({net,uid})=>net.request(code,uid,{cmd:'pick',key,pick:0})))
    await until(()=>Object.values(state.people).filter(p=>p.log[key]).length===33,'33 escolhas')
    await clients[0].net.request(code,'p0',{cmd:'pick',key,pick:1})
    await sleep(200);assert.equal(state.people.u_p0.log[key].pick,0)
  })
  await proof('Pedido pré-pausa entregue por listener atrasado permanece válido',async()=>{
    const key=state.current.key
    holdInbox=true
    await clients[33].net.request(code,'p33',{cmd:'pick',key,pick:0})
    await until(()=>held.length>0,'listener retido')
    await command('pause')
    assert.equal(state.people.u_p33.log[key],undefined)
    holdInbox=false
    held.splice(0).forEach(deliver=>deliver())
    await until(()=>state.people.u_p33.log[key],'pedido pré-pausa entregue durante pausa')
    assert.equal(state.paused,true);assert.equal(state.people.u_p33.log[key].pick,0)
    await command('resume')
  })
  await proof('Pausa congela prazo e rejeita resposta até retomar',async()=>{
    await command('pause')
    const frozen=E.left(state,clock()),key=state.current.key
    await clients[34].net.request(code,'p34',{cmd:'pick',key,pick:0})
    await sleep(220);assert.equal(E.left(state,clock()),frozen);assert.equal(state.people.u_p34.log[key],undefined)
    await command('resume')
    await clients[34].net.request(code,'p34',{cmd:'pick',key,pick:0})
    await until(()=>state.people.u_p34.log[key],'resposta após pausa')
  })
  await proof('Avanço publica devolutiva pessoal e coletiva coerentes',async()=>{
    const key=state.current.key
    await command('next')
    assert.equal(state.phase,'feedback');assert.equal(state.done.length,1)
    const guestDb=env.authenticatedContext('p0',{firebase:{sign_in_provider:'anonymous'}}).firestore()
    const v=JSON.parse((await firestore.getDocFromServer(firestore.doc(guestDb,owner.view(code,'p0')))).data().j)
    assert.equal(v.personal.total,1);assert.equal(v.personal.records[0].key,key);assert.equal(v.personal.records[0].pick,0)
    assert.equal(E.stats(state)[0].n,35)
  })
  await proof('Retomada revoga a aba docente anterior e pausa a fase',async()=>{
    host2=await owner.host(code,'teacher',(next,now)=>{state=next;clock=now},e=>errors.push(e.message))
    await until(()=>errors.some(e=>e.includes('outra aba')),'revogação')
    assert.equal(state.paused,true)
    host.close();host=host2;host2=null
    await command('resume')
  })
  await proof('Retirada operacional e retorno preservam equipe e histórico',async()=>{
    const history=JSON.stringify(state.people.u_p0.log),team=state.people.u_p0.team
    await command('out','u_p0');assert.equal(state.people.u_p0.out,true)
    await clients[0].net.request(code,'p0',{cmd:'enter',returning:true})
    await until(()=>!state.people.u_p0.out,'retorno retirado')
    assert.equal(state.people.u_p0.team,team);assert.equal(JSON.stringify(state.people.u_p0.log),history)
  })
  let steps=0
  await proof('35 participantes atravessam chave e colocações até o fechamento',async()=>{
    while(state.phase!=='end'){
      if(++steps>45)throw Error('Ciclo inesperado')
      if(state.phase==='question'){
        const key=state.current.key
        await Promise.all(clients.map(({net,uid})=>net.request(code,uid,{cmd:'pick',key,pick:0})))
        await until(()=>Object.values(state.people).every(p=>p.log[key]),'todas respostas '+key)
      }
      await command('next')
    }
    assert.equal(Object.keys(state.placements).length,8)
    assert.deepEqual(Object.values(state.placements).sort((a,b)=>a-b),[1,2,3,4,5,6,7,8])
    assert.equal(state.reason,'Campeonato concluído')
    for(const p of Object.values(state.people))assert.equal(E.personal(state,p).total,state.done.length)
  })
  await proof('Recarga do professor recupera fim e rejeita novo avanço',async()=>{
    host.close();host=await owner.host(code,'teacher',(next,now)=>{state=next;clock=now},e=>errors.push(e.message))
    const seq=state.seq,rev=state.rev;host.command('next');await sleep(250)
    assert.equal(state.seq,seq);assert.equal(state.rev,rev);assert.equal(state.phase,'end')
    assert.match(E.csv(state),/Motivo/)
  })
  await proof('Outra sala mantém estado independente',async()=>{
    const other=await owner.create({seats:10,teams:4,questions:2,sec:30},'teacher')
    assert.notEqual(other,code);assert.equal(JSON.parse((await json('salas/'+other+'/kv/chave')).j).phase,'lobby')
    assert.equal(JSON.parse((await json('salas/'+code+'/kv/chave')).j).phase,'end')
  })
} finally {
  host?.close();host2?.close();unsub.forEach(stop=>stop())
  const report={scope:'Real Firestore SDK + DERIVA source rules in emulator; production transport transformed only to inject emulator identities',clients:35,proofs:results.length,results,expectedLeaseError:errors.filter(e=>e.includes('outra aba')),unexpectedErrors:errors.filter(e=>!e.includes('outra aba')),final:state?{phase:state.phase,questions:state.done.length,players:Object.keys(state.people).length,placements:state.placements}:null}
  await writeFile('runtime-report.json',JSON.stringify(report,null,2))
  console.log(JSON.stringify({proofs:results.length,unexpectedErrors:report.unexpectedErrors,final:report.final}))
  await env.cleanup()
}
