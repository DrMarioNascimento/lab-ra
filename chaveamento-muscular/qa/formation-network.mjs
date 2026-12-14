import {readFile,writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {initializeTestEnvironment} from '@firebase/rules-unit-testing'
import * as fs from 'firebase/firestore'
import * as E from '../engine.js'

// Regression for an entrant arriving after a reviewed draw. Reference rules and
// real network.js run only against the local emulator, with synthetic identities.
const rules=await readFile(new URL('../../deriva-jornada-source/firebase/firestore.rules',import.meta.url),'utf8')
const env=await initializeTestEnvironment({projectId:'demo-chaveamento-muscular',firestore:{host:'127.0.0.1',port:8792,rules}})
const source=await readFile(new URL('../network.js',import.meta.url),'utf8')
const factory=Function('E','fs','db','auth',source.replace(/^import \* as E from ['"]\.\/engine\.js(?:\?[^'"]*)?['"];?\s*$/m,'').replace('let fs, db, au, auth, ready','let au={}, ready=Promise.resolve()').replaceAll('export ','')+'\nreturn {create,host,request,view,pub};')
const ownerId='formation-teacher',claims={email:'docente@example.test',email_verified:true,firebase:{sign_in_provider:'google.com'}}
const ownerDb=env.authenticatedContext(ownerId,claims).firestore()
const make=(uid,db)=>factory(E,fs,db,{currentUser:{uid,email:claims.email,emailVerified:true}})
const owner=make(ownerId,ownerDb),clients=Array.from({length:5},(_,i)=>{const uid='formation-player-'+i,db=env.authenticatedContext(uid,{firebase:{sign_in_provider:'anonymous'}}).firestore();return {uid,db,net:make(uid,db)}})
const checks=[],errors=[]
let state,host,code,ok=false
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms))
async function until(test,label){const start=Date.now();while(!(await test())){if(Date.now()-start>15000)throw Error('Timeout '+label);await sleep(40)}}
async function command(cmd){const revision=state.rev;host.command(cmd);await until(()=>state.rev>revision,cmd)}
const read=async(path,db=ownerDb)=>JSON.parse((await fs.getDocFromServer(fs.doc(db,path))).data().j)
try{
 await env.withSecurityRulesDisabled(ctx=>fs.setDoc(fs.doc(ctx.firestore(),'config/mestres'),{emails:[claims.email]}))
 code=await owner.create({seats:6,teamSize:2,format:'repechage',questions:2,sec:90},ownerId)
 host=await owner.host(code,ownerId,s=>{state=s},error=>errors.push(error.message))
 await Promise.all(clients.slice(0,4).map((client,i)=>client.net.request(code,client.uid,{cmd:'enter',name:'Pessoa '+(i+1),icon:i})))
 await until(()=>Object.keys(state.people).length===4,'four entrants')
 await command('draw')
 assert.equal(state.assigned,true);assert.equal(state.teams.length,2)
 for(const client of clients.slice(0,4))assert.equal((await read(owner.view(code,client.uid),client.db)).team,state.people[E.idFor(client.uid)].team)
 checks.push('Quatro participantes recebem o sorteio de duas equipes.')
 await clients[4].net.request(code,clients[4].uid,{cmd:'enter',name:'Pessoa 5',icon:4})
 await until(()=>Object.keys(state.people).length===5,'late entrant')
 assert.equal(state.assigned,false)
 assert.equal((await read(owner.pub(code))).assigned,false)
 for(const client of clients)assert.equal((await read(owner.view(code,client.uid),client.db)).team,null)
 checks.push('Entrada após sorteio invalida a formação pública e limpa a equipe nas cinco visões privadas.')
 assert.match(E.canStart(state),/Sorteie/)
 await command('draw')
 assert.equal(state.assigned,true)
 assert.deepEqual(state.teams.map(team=>team.members.length),[2,2,1])
 for(const client of clients)assert.equal((await read(owner.view(code,client.uid),client.db)).team,state.people[E.idFor(client.uid)].team)
 checks.push('Novo sorteio distribui cinco presentes em três equipes e atualiza cada visão.')
 const teams=structuredClone(state.teams),draw=state.draw
 await clients[0].net.request(code,clients[0].uid,{cmd:'enter',name:'Ignorado',icon:0})
 await until(()=>state.people[E.idFor(clients[0].uid)].last>state.people[E.idFor(clients[0].uid)].since,'same identity returns')
 assert.equal(state.assigned,true);assert.equal(state.draw,draw);assert.deepEqual(state.teams,teams)
 checks.push('Reentrada da mesma identidade preserva o sorteio já conferido.')
 assert.deepEqual(errors,[]);ok=true
}finally{
 host?.close()
 const report={ok,version:E.VERSION,scope:'Focused late entrant regression; real SDK and unchanged reference rules in local emulator',participants:5,checks,errors}
 await writeFile(new URL('./formation-network-report.json',import.meta.url),JSON.stringify(report,null,2)+'\n')
 console.log(JSON.stringify(report))
 await env.cleanup()
}
