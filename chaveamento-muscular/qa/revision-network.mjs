import {readFile, writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {initializeTestEnvironment} from '@firebase/rules-unit-testing'
import * as fs from 'firebase/firestore'
import * as E from '../engine.js'
import {QUESTIONS} from '../questions.js'

// One focused integration scenario for 1.1: 35 people, seven teams, a bye,
// double elimination and a second grand final. No production service is used.
const rules = await readFile(new URL('../../deriva-jornada-source/firebase/firestore.rules', import.meta.url), 'utf8')
const env = await initializeTestEnvironment({projectId:'demo-chaveamento-muscular', firestore:{host:'127.0.0.1', port:8792, rules}})
const source = await readFile(new URL('../network.js', import.meta.url), 'utf8')
const factory = Function('E', 'fs', 'db', 'auth', source
  .replace(/^import \* as E from ['"]\.\/engine\.js(?:\?[^'"]*)?['"];?\s*$/m, '')
  .replace('let fs, db, au, auth, ready', 'let au={}, ready=Promise.resolve()')
  .replaceAll('export ', '') + '\nreturn {check,create,request,watch,pub,view,host};')
const claims = {email:'docente@example.test', email_verified:true, firebase:{sign_in_provider:'google.com'}}
const ownerDb = env.authenticatedContext('revision-teacher', claims).firestore()
const make = (uid, db, sdk=fs) => factory(E, sdk, db, {currentUser:{uid, email:'docente@example.test', emailVerified:true}})
let holdInbox = false
const held = []
const delayedSdk = {...fs, onSnapshot(ref, ...args) {
  if (ref.type === 'collection' && ref.path.endsWith('/pedidos')) {
    const position = args.findIndex(arg => typeof arg === 'function'), callback = args[position]
    args[position] = snapshot => { if (holdInbox) held.push(() => callback(snapshot)); else callback(snapshot) }
  }
  return fs.onSnapshot(ref, ...args)
}}
const owner = make('revision-teacher', ownerDb, delayedSdk)
const clients = Array.from({length:35}, (_, i) => {
  const uid = 'revision-player-' + i
  const db = env.authenticatedContext(uid, {firebase:{sign_in_provider:'anonymous'}}).firestore()
  return {uid, db, net:make(uid, db)}
})
await env.withSecurityRulesDisabled(ctx => fs.setDoc(fs.doc(ctx.firestore(), 'config/mestres'), {emails:['docente@example.test']}))
const checks = [], errors = [], hosts = []
let state, clock, host, code, completed = false
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))
async function until(test, label, timeout=18000) {
  const start = Date.now()
  while (!(await test())) { if (Date.now() - start > timeout) throw Error('Timeout: ' + label); await sleep(35) }
}
async function proof(name, run) { await run(); checks.push({name, passed:true}) }
async function command(cmd, arg) {
  const rev = state.rev
  host.command(cmd, arg)
  await until(() => state.rev > rev, cmd)
}
const read = async (path, db=ownerDb) => (await fs.getDocFromServer(fs.doc(db, path))).data()
const parse = data => JSON.parse(data.j)
const activeTeams = s => E.project(s).playingTeams || s.teams.map(team => team.id)
const activeClients = s => clients.filter(client => activeTeams(s).includes(s.people[E.idFor(client.uid)].team))
const finals = new Map()
function picks(s) {
  const q = E.question(s), original = QUESTIONS.find(item => item.id === q.id)
  const right = q.options.indexOf(original.options[original.correct]), wrong = (right + 1) % 4
  assert.notEqual(right, -1)
  const winners = new Set()
  const alive = s.teams.filter(team => !team.eliminated)
  for (const match of s.matches.filter(match => match.a && match.b)) {
    const a = s.teams.find(team => team.id === match.a), b = s.teams.find(team => team.id === match.b)
    let winner = match.a
    if (alive.length === 2 && a.losses !== b.losses) winner = a.losses > b.losses ? match.a : match.b
    winners.add(winner)
    if (alive.length === 2) finals.set(s.stage, {stage:s.stage, losses:[a.losses,b.losses], selectedWinner:winner})
  }
  return client => winners.has(s.people[E.idFor(client.uid)].team) ? right : wrong
}

try {
  assert.equal(E.VERSION, '1.1.0', 'The focused suite requires the 1.1 engine.')
  code = await owner.create({seats:35, teamSize:5, format:'repechage', questions:2, sec:90, review:15, auto:false, tie:'knowledge'}, 'revision-teacher')
  host = await owner.host(code, 'revision-teacher', (s, now) => {state=s; clock=now}, error => errors.push(error.message))
  hosts.push(host)
  await proof('35 identities enter once and form seven teams of five', async () => {
    await Promise.all(clients.map((client, i) => client.net.request(code, client.uid, {cmd:'enter', name:'Perfil '+(i+1), icon:i%16})))
    await until(() => Object.keys(state.people).length === 35, '35 entrants')
    await command('draw')
    assert.equal(state.teams.length, 7)
    assert.deepEqual(state.teams.map(team => team.members.length), Array(7).fill(5))
    assert.equal(state.version, '1.1.0')
    assert.equal(state.cfg.format, 'repechage')
  })
  const assignments = Object.fromEntries(Object.entries(state.people).map(([id, person]) => [id, person.team]))
  await proof('Start preserves the reviewed team assignment and bye players observe', async () => {
    await command('start')
    assert.deepEqual(Object.fromEntries(Object.entries(state.people).map(([id, person]) => [id, person.team])), assignments)
    assert.equal(activeTeams(state).length, 6)
    assert.equal(activeClients(state).length, 30)
    const publicView = parse(await read(owner.pub(code)))
    assert.equal(publicView.question.correct, undefined)
    assert.equal(JSON.stringify(publicView).includes(clients[0].uid), false)
  })
  const firstKey = state.current.key
  const playing = activeClients(state), observer = clients.find(client => !playing.includes(client))
  const plannedPick = picks(state)
  await proof('Observer cannot submit a competitive answer and has no omission', async () => {
    await observer.net.request(code, observer.uid, {cmd:'pick', key:firstKey, pick:0})
    await until(async () => parse(await read(owner.view(code, observer.uid), observer.db)).rejected === firstKey, 'observer rejection')
    assert.equal(state.people[E.idFor(observer.uid)].log[firstKey], undefined)
    assert.equal(E.personal(state, state.people[E.idFor(observer.uid)]).missing, 0)
  })
  await proof('Active answers are unique; a pre-pause timestamp survives delayed delivery', async () => {
    await Promise.all(playing.slice(0,-1).map(client => client.net.request(code, client.uid, {cmd:'pick', key:firstKey, pick:plannedPick(client)})))
    await until(() => playing.slice(0,-1).every(client => state.people[E.idFor(client.uid)].log[firstKey]), 'active submissions')
    const first = playing[0], accepted = state.people[E.idFor(first.uid)].log[firstKey].pick
    await first.net.request(code, first.uid, {cmd:'pick', key:firstKey, pick:(accepted+1)%4})
    await until(async () => parse(await read(owner.view(code, first.uid), first.db)).rejected === firstKey, 'duplicate rejection')
    assert.equal(state.people[E.idFor(first.uid)].log[firstKey].pick, accepted)
    const last = playing.at(-1)
    holdInbox = true
    await last.net.request(code, last.uid, {cmd:'pick', key:firstKey, pick:plannedPick(last)})
    await until(() => held.length > 0, 'delayed listener')
    await command('pause')
    const timeLeft = E.left(state, clock())
    assert.equal(state.people[E.idFor(last.uid)].log[firstKey], undefined)
    holdInbox = false; held.splice(0).forEach(deliver => deliver())
    await until(() => state.people[E.idFor(last.uid)].log[firstKey], 'pre-pause answer')
    assert.equal(state.paused, true)
    assert.equal(E.left(state, clock()), timeLeft)
    await command('resume')
  })
  await proof('Round totals and personal histories count only the active thirty', async () => {
    await command('next')
    const stats = E.stats(state).find(row => row.key === firstKey)
    assert.equal(stats.total, 30); assert.equal(stats.n, 30); assert.equal(stats.missing, 0)
    const record = E.personal(state, state.people[E.idFor(observer.uid)])
    assert.equal(record.total, 0); assert.equal(record.missing, 0)
    const view = parse(await read(owner.view(code, observer.uid), observer.db))
    assert.equal(view.personal.total, 0)
  })
  await proof('Teacher takeover keeps the tournament and pauses the exact state', async () => {
    const before = structuredClone(state)
    const nextHost = await owner.host(code, 'revision-teacher', (s, now) => {state=s; clock=now}, error => errors.push(error.message))
    hosts.push(nextHost)
    await until(() => errors.some(message => message.includes('outra aba')), 'old teacher revoked')
    host.close(); host = nextHost
    assert.equal(state.paused, true)
    assert.deepEqual(state.teams, before.teams)
    assert.deepEqual(state.people, before.people)
    assert.deepEqual(state.done, before.done)
    await command('resume')
  })
  let steps = 0
  await proof('Double elimination reaches a second grand final and complete classification', async () => {
    while (state.phase !== 'end') {
      if (++steps > 120) throw Error('Tournament did not terminate within its declared bound.')
      if (state.phase === 'question') {
        const key = state.current.key, current = activeClients(state), choice = picks(state)
        await Promise.all(current.map(client => client.net.request(code, client.uid, {cmd:'pick', key, pick:choice(client)})))
        await until(() => current.every(client => state.people[E.idFor(client.uid)].log[key]), 'active round '+key)
      }
      await command('next')
      for (const row of E.stats(state)) assert.equal(row.missing, 0, 'Spectators must not become omissions.')
    }
    assert.equal(finals.size, 2, 'The losing-bracket finalist must trigger a second grand final.')
    assert.deepEqual([...finals.values()].at(-1).losses, [1,1])
    const places = Object.values(state.placements)
    assert.equal(places.length, 7)
    assert.ok(places.every(place => Number.isInteger(place) && place >= 1 && place <= 7))
    assert.equal(places.filter(place => place === 1).length, 1)
    assert.equal(places.filter(place => place === 2).length, 1)
    for (const person of Object.values(state.people)) {
      const expected = state.questions.filter(q => state.done.includes(q.key) && q.activeTeams.includes(person.team)).length
      const result = E.personal(state, person)
      assert.equal(result.total, expected); assert.equal(result.missing, 0)
    }
  })
  const completed = structuredClone(state)
  await proof('End recovery and a new room preserve isolation', async () => {
    host.close()
    host = await owner.host(code, 'revision-teacher', (s, now) => {state=s; clock=now}, error => errors.push(error.message))
    hosts.push(host)
    assert.equal(state.phase, 'end')
    assert.deepEqual(state.placements, completed.placements)
    const other = await owner.create({seats:10, teamSize:5, format:'placement', questions:2, sec:30}, 'revision-teacher')
    assert.notEqual(other, code)
    assert.equal(parse(await read('salas/'+other+'/kv/chave')).phase, 'lobby')
    assert.deepEqual(parse(await read('salas/'+code+'/kv/chave')).placements, completed.placements)
  })
  await proof('Authentic 1.0 room resumes unchanged with its original championship', async () => {
    const fixture = JSON.parse(await readFile(new URL('./fixtures/sala-v1.0.json', import.meta.url), 'utf8'))
    const legacyCode = 'CLGCY'
    await env.withSecurityRulesDisabled(async context => {
      const db = context.firestore(), batch = fs.writeBatch(db)
      batch.set(fs.doc(db, 'salas/'+legacyCode), {jogo:'chaveamento-muscular', dono:'revision-teacher'})
      batch.set(fs.doc(db, 'salas/'+legacyCode+'/kv/chave'), {j:JSON.stringify(fixture.state)})
      await batch.commit()
    })
    let old
    const legacyHost = await owner.host(legacyCode, 'revision-teacher', s => {old=s}, error => errors.push(error.message))
    hosts.push(legacyHost)
    assert.deepEqual(old, fixture.state)
    assert.equal(old.version, '1.0.0'); assert.equal(old.cfg.teams, 4)
    const logs = Object.values(old.people).map(person => person.log)
    legacyHost.command('resume')
    await until(() => !old.paused, 'legacy resume')
    legacyHost.command('next')
    await until(() => old.phase === 'question', 'legacy next question')
    assert.deepEqual(Object.values(old.people).map(person => person.log), logs)
    assert.equal(old.current.key, 's0q1')
    assert.equal(old.version, '1.0.0')
    legacyHost.close()
  })
  assert.deepEqual(errors.filter(message => !message.includes('outra aba')), [])
  completed = true
} finally {
  for (const running of hosts) running.close()
  const report = {
    ok:completed,
    version:E.VERSION,
    scope:'Focused 1.1 integration: real Firestore SDK and reference rules in emulator; no production access',
    participants:35, requestedTeamSize:5, format:'repechage',
    checks, expectedTeacherTransfers:errors.filter(message => message.includes('outra aba')).length,
    unexpectedErrors:errors.filter(message => !message.includes('outra aba')),
    final:state ? {phase:state.phase, teamCount:state.teams.length, rounds:state.stage+1, questions:state.done.length, placements:state.placements} : null,
    grandFinals:[...finals.values()],
  }
  await writeFile(new URL('./revision-network-report.json', import.meta.url), JSON.stringify(report,null,2)+'\n')
  console.log(JSON.stringify({checks:checks.length, errors:report.unexpectedErrors, final:report.final, grandFinals:report.grandFinals}))
  await env.cleanup()
}
