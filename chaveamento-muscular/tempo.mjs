import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import * as E from './engine.js'
import { QUESTIONS } from './questions.js'

// Regressão focada do teto de tempo 1.2. Usa o motor público, timestamps de
// servidor simulados e fixtures das revisões publicadas. Não força fases,
// perdas ou classificações; não atribui notas C1/C2 nem simula observação humana.
let checks=0
let legacyFixture=null
const cases=[]
const ok=(value,message)=>{assert.ok(value,message);checks++}
const eq=(a,b,message)=>{assert.deepEqual(a,b,message);checks++}
async function test(name,fn){const before=checks;await fn();cases.push({name,checks:checks-before,passed:true})}
const matches=s=>s.matches.filter(m=>m.b&&!m.bye)
const correct=s=>{const q=E.question(s),bank=QUESTIONS.find(x=>x.id===q.id);return q.options.indexOf(bank.options[bank.correct])}
const people=s=>Object.entries(s.people)
const uid=id=>id.slice(2)
function lobby({total=4,size=2,format='placement',questions=2,sec=90,tie='knowledge',minutes=1,seed=1200}={}){
  const s=E.fresh({seats:total,teamSize:size,format,questions,sec,tie,minutes},seed)
  for(let i=0;i<total;i++)eq(E.enter(s,'tempo'+i,{name:'Perfil '+i,icon:i%16},100+i),'','inscrição aceita')
  ok(E.control(s,'draw',200),'sorteio explícito aceito')
  return s
}
function setup(options={}){const s=lobby(options);eq(E.canStart(s),'','formação pronta');ok(E.control(s,'start',1000),'início aceito');return s}
function send(s,{zero=false,winner=null,omit=[],at=s.began+100}={}){
  const right=correct(s),chosen=new Set(matches(s).map(m=>typeof winner==='function'?winner(m):winner||m.a))
  for(const [id,p] of people(s))if(s.playingTeams.includes(p.team)&&!omit.includes(id)){
    const hit=!zero&&chosen.has(p.team)
    ok(E.answer(s,uid(id),{cmd:'pick',key:s.current.key,pick:hit?right:(right+1)%4},at),'resposta de convocado no prazo aceita')
  }
}
function next(s,delta=1000){ok(E.control(s,'next',s.began+delta),'transição pública aceita antes do teto')}
function baseToFeedback(s,options={}){
  const step=options.step||1000
  while(s.phase==='question'&&!s.current.tie){
    send(s,options);next(s,step)
    if(s.q+1<s.cfg.questions)next(s,step);else break
  }
  eq(s.phase,'feedback','parou na devolutiva da última base')
}
function reactionPhase(s,step=1000){
  baseToFeedback(s,{zero:true,step});next(s,step)
  ok(s.phase==='question'&&s.current.tie,'extra aberto pelo empate real')
  send(s,{zero:true});next(s,step);next(s,step)
  eq(s.phase,'reaction','empate persistente abre reação configurada')
}
function reactions(s,all=true){
  const winner=matches(s)[0].a
  for(const [i,[id,p]] of people(s).entries())if(all||i===0){
    const fast=p.team===winner,base=fast?220:440
    ok(E.answer(s,uid(id),{cmd:'reaction',key:s.reactionKey,attempts:[{ms:base},{ms:base+20},{ms:null,reason:'tempo esgotado'}]},s.began+1000),'tentativas de reação válidas preservadas')
  }
  return winner
}
function expire(s,lag=800){
  const deadline=s.deadlineAt
  ok(E.control(s,'timeout',deadline+lag),'timeout explicitamente aceito no teto')
  eq(s.phase,'end','atividade encerrada')
  eq(s.reason,'Limite de tempo atingido','motivo específico do limite')
  eq(s.finishKind,'time','tipo de encerramento por tempo')
  eq(s.deadlineAt,deadline,'prazo original permanece fixo')
  eq(s.endedAt,deadline+lag,'instante real do processamento registrado')
  eq(E.durationLeft(s,deadline+lag+9999),0,'relógio final permanece zerado')
}
function noNewOutcome(s){
  eq(s.champion,null,'não inventa campeão')
  ok(s.stages.at(-1).interrupted,'rodada incompleta registrada como interrompida')
  ok(s.stages.at(-1).matches.every(m=>m.winner===null&&m.loser===null&&!m.draw),'sem vencedores ou sorteios na rodada interrompida')
  ok(s.teams.every(t=>t.losses===0),'rodada parcial não aplica derrota')
  eq(s.placements,{},'rodada parcial não define colocação')
}

await test('Configuração livre, 1–120 minutos, relógio só depois de Iniciar e orçamento do banco',()=>{
  eq(E.VERSION,'1.2.0','versão atual')
  eq(E.fresh({teamSize:5}).cfg.minutes,25,'padrão de 25 minutos')
  eq(E.fresh({teamSize:5,minutes:1}).timeLimitMs,60000,'mínimo de um minuto')
  eq(E.fresh({teamSize:5,minutes:120}).timeLimitMs,7200000,'máximo de 120 minutos')
  const s=lobby({total:35,size:2,format:'repechage',questions:3,sec:90,minutes:1})
  eq(E.canStart(s),'','estimativa longa não bloqueia a escolha do professor')
  eq([s.cfg.teamSize,s.cfg.format,s.cfg.questions,s.cfg.sec],[2,'repechage',3,90],'escolhas conservadas')
  ok(E.hasTimeLimit(s),'limite configurado já é visível no lobby')
  eq(s.deadlineAt,null,'prazo não começou no lobby')
  eq(E.durationLeft(s,999999999),60000,'espera no lobby não consome tempo')
  eq(E.durationExpired(s,999999999),false,'lobby não expira')
  eq(E.control(s,'timeout',999999999),false,'timeout não encerra lobby')
  const teams=E.roster(s).map(p=>p.team),draw=s.draw
  ok(E.control(s,'duration',250,{minutes:120}),'professor altera duração antes de iniciar')
  eq(E.durationLeft(s,999999999),7200000,'duração atualizada no lobby')
  eq(E.roster(s).map(p=>p.team),teams,'alterar tempo não redistribui equipes')
  eq(s.draw,draw,'alterar tempo não ressorteia')
  for(const minutes of [0,121,1.5,'2',null])eq(E.control(s,'duration',260,{minutes}),false,'duração inválida rejeitada')
  ok(E.control(s,'duration',270,{minutes:1}),'professor confirma um minuto')
  ok(E.control(s,'start',1000),'inicia mesmo com previsão maior que limite')
  eq(s.deadlineAt,61000,'prazo calculado uma única vez desde Iniciar')
  eq(E.durationLeft(s,0),60000,'instante anterior ao início não exibe mais que o limite')
  eq(E.control(s,'duration',1100,{minutes:120}),false,'duração não muda durante partida')
  eq(s.deadlineAt,61000,'tentativa de extensão não altera prazo')
  const p=E.plan(1,35,{teamSize:2,format:'repechage',questions:3,sec:90,review:15,tie:'reaction'})
  eq([p.teamSize,p.format,p.questions,p.sec,p.review],[2,'repechage',3,90,15],'planejamento não troca escolhas para caber')
  eq(p.estimatedMinutes,Math.round(E.roundsFor(18,'repechage')*(4*105+15+40)/6)/10,'estimativa começa em Iniciar e reserva extra e reação')
  eq([E.plan(1).sec,E.plan(1).review],[30,15],'tempo máximo não altera defaults de fase')
  const over=lobby({total:64,size:2,questions:3,format:'repechage',minutes:120})
  ok(E.canStart(over).includes('40 questões'),'orçamento sem repetição permanece restrição independente')
});

await test('Pausa não suspende teto; entrega pré-pausa atrasada; interrupções fora do denominador',()=>{
  const s=setup(),key=s.current.key,right=correct(s),[[a,pa],[b],[c,pc]]=people(s)
  ok(E.answer(s,uid(a),{cmd:'pick',key,pick:right},2000),'primeira resposta aceita')
  ok(E.control(s,'pause',3000),'pausa da fase aceita')
  eq(E.left(s,50000),88000,'pausa conserva relógio da questão')
  eq(E.durationLeft(s,41000),20000,'pausa consome tempo global')
  const snapshot=JSON.stringify(s)
  for(const cmd of ['next','resume','pause','finish','out'])eq(E.control(s,cmd,s.deadlineAt+100,a),false,'comando pós-prazo bloqueado sem encerramento implícito')
  eq(JSON.stringify(s),snapshot,'bloqueio não muda fase nem elimina pedido pendente')
  ok(E.answer(s,uid(b),{cmd:'pick',key,pick:right},2500),'pedido de antes da pausa entregue após prazo global ainda é aceito antes de timeout')
  eq(E.answer(s,uid(c),{cmd:'pick',key,pick:right},4000),false,'timestamp durante pausa continua inválido')
  expire(s)
  eq(s.current.interrupted,true,'questão cortada antes do prazo próprio')
  eq(s.current.closedAt,61000,'questão fecha no corte efetivo, não no processamento tardio')
  const stat=E.stats(s)[0]
  eq([stat.convoked,stat.total,stat.n,stat.hits,stat.errors,stat.missing,stat.interrupted],[4,2,2,2,0,0,2],'corte separado de acertos, erros e omissões')
  ok(stat.questionInterrupted,'estatística identifica a janela cortada')
  const cut=E.personal(s,pc),sent=E.personal(s,pa)
  eq([cut.answered,cut.total,cut.missing,cut.interrupted,cut.records.length],[0,0,0,1,1],'registro cortado existe sem inflar oportunidade')
  eq(cut.records[0].choice,'Interrompida pelo limite','rótulo pessoal próprio')
  eq(cut.records[0].missing,false,'corte não vira omissão')
  eq(cut.records[0].interrupted,true,'registro identifica interrupção')
  eq([sent.hits,sent.answered,sent.total,sent.interrupted],[1,1,1,0],'resposta aceita continua válida')
  ok(sent.records[0].questionInterrupted&&!sent.records[0].interrupted,'contexto cortado difere de resposta interrompida')
  eq(E.rank(s).reduce((n,t)=>n+t.opportunities,0),2,'oportunidades descritivas de equipes também excluem cortes')
  eq(E.rank(s).reduce((n,t)=>n+t.interrupted,0),2,'interrupções das equipes contabilizadas à parte')
  noNewOutcome(s)
  const pub=E.project(s),reload=JSON.parse(JSON.stringify(s))
  eq([pub.timeLimitMs,pub.deadlineAt,pub.finishKind,pub.endedAt,pub.interruptedCount],[60000,61000,'time',61800,2],'projeção pública completa do limite')
  ok(pub.current.interrupted&&pub.question.interrupted&&pub.stats[0].questionInterrupted,'interrupção visível nas projeções')
  eq(E.project(s),E.project(reload),'recarga conserva corte, balanço e prazo')
  eq(E.personal(s,pc),E.personal(reload,reload.people[c]),'recarga conserva registro individual')
  const stable=JSON.stringify(s)
  eq(E.control(s,'timeout',70000),false,'timeout duplicado não reaplica encerramento')
  eq(JSON.stringify(s),stable,'idempotência após terminar')
  const csv=E.csv(s)
  ok(csv.includes('"Interrompidas pelo limite"')&&csv.includes('"Interrompida pelo limite"'),'CSV separa cortes e mantém rótulo pessoal')
  ok(csv.includes('"Tipo de encerramento";"time"'),'CSV registra tipo e prazo do fim')
  ok(!csv.includes('u_tempo')&&!csv.includes('Perfil '),'CSV mantém pseudônimos')
});

await test('Fronteira estrita do timestamp: antes aceita; igual/depois rejeita; timeout só após drenagem',()=>{
  const s=setup(),key=s.current.key,right=correct(s),ids=people(s).map(([id])=>id)
  eq(E.control(s,'timeout',s.deadlineAt-1),false,'timeout antecipado rejeitado')
  eq(E.durationExpired(s,s.deadlineAt-1),false,'um milissegundo restante ainda não expira')
  eq(E.durationExpired(s,s.deadlineAt),true,'prazo expira no instante exato')
  eq(E.control(s,'next',s.deadlineAt),false,'não abre feedback/fase após teto')
  eq(s.phase,'question','bloqueio aguarda timeout explícito')
  ok(E.answer(s,uid(ids[0]),{cmd:'pick',key,pick:right},s.deadlineAt-1),'timestamp anterior ao teto aceito mesmo entregue depois do bloqueio')
  eq(E.answer(s,uid(ids[1]),{cmd:'pick',key,pick:right},s.deadlineAt),false,'timestamp igual ao teto rejeitado')
  eq(E.answer(s,uid(ids[2]),{cmd:'pick',key,pick:right},s.deadlineAt+1),false,'timestamp após teto rejeitado')
  ok(E.answer(s,uid(ids[3]),{cmd:'pick',key,pick:(right+1)%4},s.deadlineAt-2),'resposta incorreta válida preservada')
  eq(E.answer(s,uid(ids[0]),{cmd:'pick',key,pick:(right+1)%4},s.deadlineAt-1),false,'duplicidade continua rejeitada')
  expire(s,0)
  eq([E.stats(s)[0].hits,E.stats(s)[0].errors,E.stats(s)[0].interrupted],[1,1,2],'erro aceito não se converte em interrupção')
  eq(E.answer(s,uid(ids[1]),{cmd:'pick',key,pick:right},s.deadlineAt-3),false,'entrega após timeout concluído não reabre resultado')
});

await test('Prazo próprio já vencido, inclusive igualdade: ausência permanece omissão',()=>{
  for(const sec of [15,60]){
    const s=setup({sec}),key=s.current.key,id=people(s)[0][0]
    ok(E.answer(s,uid(id),{cmd:'pick',key,pick:correct(s)},s.began+sec*1000-1),'último instante válido da janela própria')
    expire(s,120000)
    eq(s.current.interrupted,false,'janela integral concluída antes ou exatamente no teto')
    const stat=E.stats(s)[0]
    eq([stat.convoked,stat.total,stat.n,stat.missing,stat.interrupted],[4,4,1,3,0],'ausências de prazo completo são omissões')
    eq(stat.questionInterrupted,false,'não rotula como cortada a janela completa')
    ok(s.stages[0].interrupted,'rodada continua incompleta porque segunda base não foi aberta')
    eq(s.champion,null,'uma pergunta concluída não substitui a rodada inteira')
  }
});

await test('Feedback pausado expira sem criar oportunidades para perguntas ainda não abertas',()=>{
  const s=setup(),omit=people(s).slice(2).map(([id])=>id)
  send(s,{omit});next(s)
  ok(E.control(s,'pause',s.began+100),'devolutiva pausada')
  const before=E.stats(s)
  expire(s)
  eq(E.stats(s),before,'questão já fechada mantém seus números, inclusive omissões')
  eq(s.questions.length,1,'não abre segunda pergunta no limite')
  eq(E.stats(s)[0].missing,2,'omissões anteriores preservadas')
  eq(E.stats(s)[0].interrupted,0,'não transforma omissão anterior em interrupção')
  noNewOutcome(s)
});

await test('Timeout em transição conserva rodada concluída e aguarda final sem inventar campeão',()=>{
  const s=setup({format:'repechage'})
  baseToFeedback(s);next(s)
  eq(s.phase,'stage','primeira rodada resolvida aguarda grande final')
  const stages=structuredClone(s.stages),losses=s.teams.map(t=>t.losses)
  expire(s)
  eq(s.stages,stages,'não duplica nem interrompe rodada já concluída')
  eq(s.teams.map(t=>t.losses),losses,'derrotas já confirmadas preservadas')
  eq(s.champion,null,'sem campeão antes da grande final')
  eq(s.questions.length,2,'transição não abre rodada adicional')
});

await test('Última base já encerrada: timeout na devolutiva pode confirmar resultado legítimo',()=>{
  const s=setup(),winner=matches(s)[0].a
  baseToFeedback(s,{winner});expire(s)
  eq(s.champion,winner,'campeão determinado por todas as bases completas')
  eq(E.rank(s).map(t=>t.place),[1,2],'classificação completa legítima')
  ok(s.stages.length===1&&!s.stages[0].interrupted,'rodada confirmada integralmente')
  eq(s.stages[0].matches.find(m=>m.b).winner,winner,'confronto decidido pelas proporções')
});

await test('Última base com janela integral esgotada: tick tardio conserva resultado legítimo',()=>{
  const s=setup({sec:15}),winner=matches(s)[0].a
  send(s,{winner});next(s);next(s)
  send(s,{winner})
  eq(s.phase,'question','última base ainda aparece aberta antes do tick tardio')
  expire(s,30000)
  eq(s.current.interrupted,false,'prazo próprio terminou antes do teto')
  eq(s.champion,winner,'última base integral permite terminar a final')
});

await test('Todos responderam, mas janela da última base foi cortada: contexto interrompido sem amostra decisiva',()=>{
  const s=setup(),winner=matches(s)[0].a
  send(s,{winner});next(s);next(s);send(s,{winner})
  expire(s)
  const stat=E.stats(s).at(-1)
  ok(stat.questionInterrupted,'pergunta sinaliza corte mesmo com todas as respostas')
  eq([stat.total,stat.n,stat.interrupted],[4,4,0],'todas as respostas aceitas preservadas, sem inventar interrupções individuais')
  noNewOutcome(s)
});

await test('Questão extra cortada não decide pelo subconjunto que conseguiu responder',()=>{
  const s=setup()
  baseToFeedback(s,{zero:true});next(s)
  ok(s.current.tie,'desempate extra aberto')
  const id=people(s)[0][0]
  ok(E.answer(s,uid(id),{cmd:'pick',key:s.current.key,pick:correct(s)},s.began+100),'uma resposta correta no extra')
  expire(s)
  eq([E.stats(s).at(-1).n,E.stats(s).at(-1).interrupted],[1,3],'corte do extra separado das bases concluídas')
  noNewOutcome(s)
});

await test('Extra concluído pode resolver; empate ainda pendente não recebe sorteio por causa do teto',()=>{
  for(const zero of [false,true]){
    const s=setup(),winner=matches(s)[0].a
    baseToFeedback(s,{zero:true});next(s);send(s,{zero,winner});next(s)
    expire(s)
    if(zero){noNewOutcome(s);ok(matches(s).every(m=>!m.draw),'nenhum sorteio imposto pelo tempo')}
    else {eq(s.champion,winner,'extra integral e com diferença determina campeão');ok(!s.stages[0].interrupted,'extra concluído permite fechar rodada')}
  }
});

await test('Reação cortada antes de 40 segundos preserva tentativas e não força classificação',()=>{
  const s=setup({tie:'reaction'})
  reactionPhase(s,4500)
  ok(s.deadlineAt-s.began<s.limit,'cenário realmente corta janela de reação')
  reactions(s)
  const rows=people(s).map(([,p])=>structuredClone(p.reaction))
  expire(s)
  eq(people(s).map(([,p])=>p.reaction),rows,'tentativas já recebidas preservadas')
  noNewOutcome(s)
  eq(E.stats(s).reduce((n,q)=>n+q.interrupted,0),0,'corte de reação não cria omissões/interrupções conceituais fictícias')
});

await test('Reação com janela completa só decide com cobertura integral e diferença real',()=>{
  for(const all of [true,false]){
    const s=setup({tie:'reaction'})
    reactionPhase(s)
    ok(s.deadlineAt-s.began>s.limit,'janela integral de reação terminou antes do teto')
    const winner=reactions(s,all)
    expire(s)
    if(all)eq(s.champion,winner,'medianas completas e diferentes resolvem confronto já concluído')
    else {noNewOutcome(s);ok(matches(s).every(m=>!m.draw),'cobertura incompleta no limite não força sorteio')}
  }
});

await test('Repescagem vence grande final: teto confirma rodada, mas exige reset e não declara campeão',()=>{
  const s=setup({format:'repechage'})
  baseToFeedback(s);next(s);next(s)
  eq(s.roundKind,'grand-final','grande final aberta pelo fluxo normal')
  const lower=s.teams.find(t=>t.losses===1).id
  baseToFeedback(s,{winner:lower});expire(s)
  eq(s.teams.map(t=>t.losses),[1,1],'grande final deixou ambas com uma derrota')
  ok(s.finalReset,'final decisiva ainda necessária')
  eq(s.champion,null,'vitória da repescagem não encerra sozinha a dupla eliminação')
  eq(s.placements,{},'não inventa colocações antes do reset')
  eq(s.stages.length,2,'duas rodadas completas preservadas')
  ok(s.stages.every(r=>!r.interrupted),'resultados completos não são apagados pelo teto')
});

await test('Final com segunda derrota confirmada: campeão legítimo preservado ao atingir o limite',()=>{
  for(const reset of [false,true]){
    const s=setup({format:'repechage'})
    baseToFeedback(s);next(s);next(s)
    let winner=s.teams.find(t=>t.losses===0).id
    if(reset){
      const lower=s.teams.find(t=>t.losses===1).id
      baseToFeedback(s,{winner:lower});next(s);next(s)
      eq(s.roundKind,'reset','final decisiva realmente aberta')
      winner=matches(s)[0].a
    }
    baseToFeedback(s,{winner});expire(s)
    eq(s.champion,winner,'segunda derrota adversária define campeão verdadeiro')
    eq(E.rank(s).map(t=>t.place),[1,2],'classificação final correta')
    eq(s.teams.find(t=>t.id!==winner).losses,2,'vice recebeu exatamente duas derrotas')
  }
});

await test('Conclusão ou encerramento docente antes do prazo congela relógio e metadados reais',()=>{
  const complete=setup()
  baseToFeedback(complete);next(complete)
  eq(complete.finishKind,'complete','conclusão natural identificada')
  eq(complete.reason,'Campeonato concluído','motivo natural preservado')
  const remaining=complete.deadlineAt-complete.endedAt
  ok(remaining>0,'concluiu antes do teto')
  eq(E.durationLeft(complete,complete.deadlineAt+9999),remaining,'relógio final congela na conclusão')
  eq(E.durationExpired(complete,complete.deadlineAt+9999),false,'fim natural não se transforma em timeout posteriormente')
  eq(E.control(complete,'timeout',complete.deadlineAt+9999),false,'timeout posterior não muda motivo nem campeão')
  const manual=setup()
  ok(E.control(manual,'finish',2000),'encerramento docente antes do teto')
  eq([manual.finishKind,manual.endedAt,manual.reason],['teacher',2000,'Encerrada pelo professor'],'metadados de fim docente')
  eq(E.durationLeft(manual,999999),59000,'tempo congela no fim manual')
  eq(manual.champion,null,'fim manual incompleto não cria campeão')
});

await test('Fixture autêntica 1.1: retomada, projeção, registros, resultados e CSV sem migração',async()=>{
  const fixture=JSON.parse(await readFile(new URL('./qa/fixtures/sala-v1.1.json',import.meta.url),'utf8'))
  legacyFixture={path:'chaveamento-muscular/qa/fixtures/sala-v1.1.json',sourceCommit:fixture.sourceCommit}
  const source=execFileSync('git',['show',fixture.sourceCommit+':chaveamento-muscular/engine.js'],{cwd:new URL('..',import.meta.url),encoding:'utf8'})
    .replace("'./questions.js'",JSON.stringify(new URL('./questions.js',import.meta.url).href))
  const Old=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'))
  const s=structuredClone(fixture.state),old=structuredClone(fixture.state)
  eq(s.version,'1.1.0','fixture da versão anterior')
  eq(E.hasTimeLimit(s),false,'sala anterior não recebe limite global')
  eq(E.durationLeft(s,1e15),null,'tempo restante indefinido no formato anterior')
  eq(E.durationExpired(s,1e15),false,'tempo real não expira sala anterior')
  const initial=JSON.stringify(s)
  eq(E.control(s,'timeout',1e15),false,'timeout não aplicado à sala anterior')
  eq(E.control(s,'duration',s.began,{minutes:1}),false,'não converte sala anterior pelo comando duration')
  eq(JSON.stringify(s),initial,'nenhuma migração implícita')
  eq(E.project(s),Old.project(old),'projeção anterior idêntica')
  eq(E.control(s,'resume',s.began+10000000),Old.control(old,'resume',old.began+10000000),'retomada muito depois do minutes histórico continua permitida')
  eq(s,old,'estado idêntico após retomada')
  let guard=0
  while(s.phase!=='end'){
    ok(++guard<80,'fixture anterior conclui normalmente')
    if(s.phase==='question')for(const [id,p] of people(s)){
      const msg={cmd:'pick',key:s.current.key,pick:p.lane%4},at=s.began+200
      eq(E.answer(s,uid(id),msg,at),Old.answer(old,uid(id),msg,at),'mesma aceitação de respostas na versão anterior')
    }
    const now=s.began+1000
    eq(E.control(s,'next',now),Old.control(old,'next',now),'transição anterior preservada')
    eq(s,old,'estado anterior sem novos campos a cada fase')
    eq(E.project(s),Old.project(old),'projeção anterior preservada a cada fase')
    eq(E.rank(s),Old.rank(old),'resultados anteriores preservados')
    eq(E.stats(s),Old.stats(old),'estatísticas anteriores preservadas')
    for(const [id,p] of people(s))eq(E.personView(s,p),Old.personView(old,old.people[id]),'visão individual anterior preservada')
    eq(E.csv(s),Old.csv(old),'CSV anterior idêntico a cada fase')
  }
  ok(!('deadlineAt' in s)&&!('timeLimitMs' in s)&&!('endedAt' in s),'estado final 1.1 permanece sem campos de limite')
  const legacy=E.fresh({teams:4,minutes:1},77),stable=JSON.stringify(legacy)
  eq(legacy.version,'1.0.0','API antiga de equipes fixas permanece no adaptador 1.0')
  eq(E.durationLeft(legacy,1e15),null,'adaptador 1.0 continua sem limite global')
  eq(E.control(legacy,'timeout',1e15),false,'adaptador 1.0 ignora timeout')
  eq(JSON.stringify(legacy),stable,'adaptador 1.0 não é migrado')
});

console.log(JSON.stringify({ok:true,version:E.VERSION,scope:'Regressão funcional do motor 1.2; timestamps simulados e fixtures históricas. Sem navegador, Firebase, participantes humanos ou notas C1/C2.',
  method:'Inscrições, respostas e comandos públicos; relógio absoluto testado em fronteiras antes/igual/depois, pausas e processamento tardio. Resultados completos comparados ao fluxo real, sem forçar perdas/colocações. Fixture 1.1 comparada à revisão publicada em cada transição.',
  reproduce:{cwd:'Raiz do repositório lab-ra',command:'node chaveamento-muscular/tempo.mjs',fixture:legacyFixture},
  checks,independentCases:cases.length,cases},null,2))
