import { initializeTestEnvironment, assertSucceeds, assertFails } from '@firebase/rules-unit-testing'
import { doc, setDoc, getDoc, getDocs, collection, deleteDoc, serverTimestamp, Timestamp } from 'firebase/firestore'
import { readFile, writeFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'

const file = new URL('../../deriva-jornada-source/firebase/firestore.rules', import.meta.url)
const rules = await readFile(file, 'utf8')
const testEnv = await initializeTestEnvironment({ projectId:'demo-chaveamento-muscular', firestore:{host:'127.0.0.1',port:8792,rules} })
const results=[]
async function proof(name, run) { try { await run(); results.push({name,passed:true}) } catch(error) { results.push({name,passed:false,error:error.message}); throw error } }
const token = (email='docente@example.test', verified=true, provider='google.com') => ({email,email_verified:verified,firebase:{sign_in_provider:provider}})
const owner = testEnv.authenticatedContext('teacher',token()).firestore()
const otherTeacher = testEnv.authenticatedContext('teacher2',token()).firestore()
const guest = testEnv.authenticatedContext('guest',{firebase:{sign_in_provider:'anonymous'}}).firestore()
const peer = testEnv.authenticatedContext('peer',{firebase:{sign_in_provider:'anonymous'}}).firestore()
const unsigned = testEnv.unauthenticatedContext().firestore()
const ref = (db,path) => doc(db,path)
const room='salas/CTEST'
const data={jogo:'chaveamento-muscular',dono:'teacher',em:serverTimestamp()}
try {
  await testEnv.withSecurityRulesDisabled(async ctx=>setDoc(ref(ctx.firestore(),'config/mestres'),{emails:['docente@example.test']}))
  await proof('Google verificado e autorizado pode criar sala',()=>assertSucceeds(setDoc(ref(owner,room),data)))
  await proof('Anônimo não cria sala',()=>assertFails(setDoc(ref(guest,'salas/CFAIL'),{...data,dono:'guest'})))
  await proof('Google de email não autorizado não cria sala',()=>assertFails(setDoc(ref(testEnv.authenticatedContext('outside',token('outro@example.test')).firestore(),'salas/COUTS'),{...data,dono:'outside'})))
  await proof('Google sem email verificado não cria sala',()=>assertFails(setDoc(ref(testEnv.authenticatedContext('unverified',token('docente@example.test',false)).firestore(),'salas/CUNVE'),{...data,dono:'unverified'})))
  await proof('Email coincidente com provedor diferente não cria sala',()=>assertFails(setDoc(ref(testEnv.authenticatedContext('password',token('docente@example.test',true,'password')).firestore(),'salas/CPASS'),{...data,dono:'password'})))
  await proof('Dono não pode ser forjado na criação',()=>assertFails(setDoc(ref(owner,'salas/CFORG'),{...data,dono:'guest'})))
  await proof('Não autenticado não lê sala',()=>assertFails(getDoc(ref(unsigned,room))))
  await proof('Anônimo pode conferir metadado de sala por código',()=>assertSucceeds(getDoc(ref(guest,room))))
  await proof('Anônimo não enumera salas',()=>assertFails(getDocs(collection(guest,'salas'))))
  await proof('Dono grava memória privada',()=>assertSucceeds(setDoc(ref(owner,room+'/kv/chave'),{j:'{"seq":1,"private":true}'})))
  await proof('Anônimo não lê memória privada',()=>assertFails(getDoc(ref(guest,room+'/kv/chave'))))
  await proof('Anônimo não controla memória',()=>assertFails(setDoc(ref(guest,room+'/kv/chave'),{j:'{"seq":2}'})))
  await proof('Outro professor não lê memória da sala',()=>assertFails(getDoc(ref(otherTeacher,room+'/kv/chave'))))
  await proof('Outro professor não controla memória da sala',()=>assertFails(setDoc(ref(otherTeacher,room+'/kv/chave'),{j:'{}'})))
  await proof('Dono não transfere propriedade por update',()=>assertFails(setDoc(ref(owner,room),{...data,dono:'teacher2'})))
  await proof('Dono publica telão',()=>assertSucceeds(setDoc(ref(owner,room+'/pub/chave'),{j:'{"phase":"lobby"}'})))
  await proof('Anônimo lê telão',()=>assertSucceeds(getDoc(ref(guest,room+'/pub/chave'))))
  await proof('Anônimo não falsifica telão',()=>assertFails(setDoc(ref(guest,room+'/pub/chave'),{j:'{"phase":"end"}'})))
  await proof('Dono grava visão individual',()=>assertSucceeds(setDoc(ref(owner,room+'/visoes/guest'),{uid:'guest',j:'{"name":"Perfil A"}'})))
  await proof('Participante lê própria visão',()=>assertSucceeds(getDoc(ref(guest,room+'/visoes/guest'))))
  await proof('Outro participante não lê visão alheia',()=>assertFails(getDoc(ref(peer,room+'/visoes/guest'))))
  await proof('Participante não altera própria pontuação',()=>assertFails(setDoc(ref(guest,room+'/visoes/guest'),{uid:'guest',j:'{"score":100}'})))
  const req={uid:'guest',tipo:'aluno',j:'{"cmd":"pick","key":"0","pick":1}',em:serverTimestamp()}
  await proof('Pedido próprio com timestamp servidor é aceito',()=>assertSucceeds(setDoc(ref(guest,room+'/pedidos/valid'),req)))
  await proof('Pedido não pode falsificar UID',()=>assertFails(setDoc(ref(guest,room+'/pedidos/forged'),{...req,uid:'peer'})))
  await proof('Pedido não pode falsificar horário',()=>assertFails(setDoc(ref(guest,room+'/pedidos/early'),{...req,em:Timestamp.fromMillis(1)})))
  await proof('Pedido não aceita campo extra de autoridade',()=>assertFails(setDoc(ref(guest,room+'/pedidos/admin'),{...req,admin:true})))
  await proof('Participante não lê fila de pedidos',()=>assertFails(getDocs(collection(guest,room+'/pedidos'))))
  await proof('Participante não altera pedido enviado',()=>assertFails(setDoc(ref(guest,room+'/pedidos/valid'),req)))
  await proof('Participante não apaga pedido enviado',()=>assertFails(deleteDoc(ref(guest,room+'/pedidos/valid'))))
  await proof('Dono lê fila para processar',()=>assertSucceeds(getDocs(collection(owner,room+'/pedidos'))))
  await proof('Dono consome pedido',()=>assertSucceeds(deleteDoc(ref(owner,room+'/pedidos/valid'))))
  await proof('Anônimo não lê lista docente',()=>assertFails(getDoc(ref(guest,'config/mestres'))))
  await proof('Docente autorizado lê lista docente',()=>assertSucceeds(getDoc(ref(owner,'config/mestres'))))
  await proof('Nenhum cliente modifica autorização docente',()=>assertFails(setDoc(ref(owner,'config/mestres'),{emails:['outra@example.test']})))
  await proof('Anônimo não escreve relógio privado',()=>assertFails(setDoc(ref(guest,room+'/kv/clock'),{em:serverTimestamp()})))
} finally {
  const report={scope:'Firestore emulator; reference DERIVA rules, no production mutation',project:'demo-chaveamento-muscular',source:file,sha256:createHash('sha256').update(rules).digest('hex'),passed:results.filter(x=>x.passed).length,total:results.length,results}
  await writeFile(new URL('./rules-report.json', import.meta.url),JSON.stringify(report,null,2))
  console.log(JSON.stringify({passed:report.passed,total:report.total,sha256:report.sha256}))
  await testEnv.cleanup()
}
