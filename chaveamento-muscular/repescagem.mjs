import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import * as E from './engine.js'
import { QUESTIONS } from './questions.js'

// Regressão funcional 1.1, sem avaliação subjetiva, navegador ou Firebase.
// Cada cenário usa inscrições, sorteio e comandos públicos. Não força fases,
// perdas, colocações ou respostas diretamente no estado.
let checks=0
const ok=(value,message)=>{assert.ok(value,message);checks++}
const eq=(a,b,message)=>{assert.deepEqual(a,b,message);checks++}
const real=s=>s.matches.filter(m=>m.b&&!m.bye)
const right=s=>{const q=E.question(s),item=QUESTIONS.find(x=>x.id===q.id);return q.options.indexOf(item.options[item.correct])}
const byId=(s,id)=>s.teams.find(t=>t.id===id)
const scenarios=[]

function lobby({total=35,size=5,format='repechage',questions=2,tie='knowledge',seed=101,seats=total}={}) {
  const s=E.fresh({seats,teamSize:size,format,questions,tie,minutes:40},seed)
  for(let i=0;i<total;i++)eq(E.enter(s,'qa'+i,{name:'Perfil '+i,icon:i%16},100),'','inscrição real aceita')
  return s
}
function setup(options={}) {
  const s=lobby(options),n=E.roster(s).length
  eq(E.control(s,'start',200),false,'início exige sorteio explícito')
  ok(E.control(s,'draw',300),'sorteio explícito')
  const f=E.formation(n,s.cfg.teamSize)
  eq(s.teams.length,f.teams,'número de equipes usa presentes')
  eq(s.teams.map(t=>t.members.length).sort((a,b)=>b-a),f.sizes,'formação equilibrada')
  eq(new Set(s.teams.flatMap(t=>t.members)).size,n,'ninguém duplicado ou excluído')
  eq(new Set(s.teams.map(t=>t.name)).size,s.teams.length,'nomes das equipes únicos até 32')
  const draw=E.roster(s).map(p=>p.team)
  eq(E.canStart(s),'','formação pronta')
  ok(E.control(s,'start',1000),'início confirmado')
  eq(E.roster(s).map(p=>p.team),draw,'iniciar não sorteia novamente')
  return s
}
function preferred(s,m,reset) {
  if(s.roundKind==='grand-final')return [m.a,m.b].find(id=>byId(s,id).losses===(reset?1:0))
  return (s.stage+Number(m.id.match(/m(\d+)$/)?.[1]||0))%2?m.b:m.a
}
function checkRound(s) {
  const playing=real(s).flatMap(m=>[m.a,m.b])
  eq(new Set(playing).size,playing.length,'equipe disputa no máximo um confronto por rodada')
  ok(s.waitingTeams.every(id=>!playing.includes(id)),'espera não disputa confronto')
  for(const m of real(s)){
    ok(!byId(s,m.a).eliminated&&!byId(s,m.b).eliminated,'eliminadas não retornam à disputa')
    if(s.cfg.format==='repechage'&&!['grand-final','reset'].includes(s.roundKind))eq(byId(s,m.a).losses,byId(s,m.b).losses,'confrontos dentro da mesma faixa de derrotas')
  }
  for(const waiting of s.matches.filter(m=>m.bye)){
    const peers=s.matches.filter(m=>m.group===waiting.group).flatMap(m=>[m.a,m.b].filter(Boolean))
    const past=id=>s.stages.filter(r=>r.waits.includes(id)).length
    ok(peers.every(id=>past(waiting.a)<=past(id)),'espera atribuída a quem menos esperou no mesmo pool')
  }
  const noRematchPossible=ids=>{
    if(!ids.length)return true
    const [a,...rest]=ids
    return rest.some(b=>byId(s,a).lastOpponent!==b&&byId(s,b).lastOpponent!==a&&noRematchPossible(rest.filter(id=>id!==b)))
  }
  for(const group of new Set(real(s).map(m=>m.group))){
    const matches=real(s).filter(m=>m.group===group),ids=matches.flatMap(m=>[m.a,m.b])
    if(matches.some(m=>byId(s,m.a).lastOpponent===m.b||byId(s,m.b).lastOpponent===m.a))
      eq(noRematchPossible(ids),false,'revanche imediata somente quando inevitável entre as convocadas do pool')
  }
  eq(JSON.stringify(s),JSON.stringify(JSON.parse(JSON.stringify(s))),'estado serializável sem perda')
  eq(E.project(s),E.project(JSON.parse(JSON.stringify(s))),'recarga preserva projeção')
}
function run(s,{reset=false,tieMode='none',reaction='valid'}={}) {
  let guard=0,now=s.began,seenStage=-1,inactiveAttempts=0,submitted=0,reactionPhases=0
  while(s.phase!=='end'){
    ok(++guard<250,'campeonato termina em número limitado de transições')
    if(s.stage!==seenStage){checkRound(s);seenStage=s.stage}
    now=Math.max(now,s.began)+1000
    if(s.phase==='question'){
      const q=E.question(s),correct=right(s),first=real(s)[0]
      ok(!('correct' in q)&&!('explanation' in q),'gabarito não é antecipado')
      eq(s.current.activeTeams,s.playingTeams,'convocação gravada na questão')
      const intended=new Map(real(s).map(m=>[m.id,preferred(s,m,reset)]))
      const before=new Map(E.roster(s).map(p=>[p.lane,E.personal(s,p).total]))
      for(const [id,p] of Object.entries(s.people)){
        const m=real(s).find(m=>m.a===p.team||m.b===p.team),offered=s.playingTeams.includes(p.team)
        let hit=!!m&&intended.get(m.id)===p.team
        if(tieMode==='all'||tieMode==='one'&&m===first)hit=false
        const pick=hit?correct:(correct+1)%4,accepted=E.answer(s,id.slice(2),{cmd:'pick',key:q.key,pick},s.began+200)
        eq(accepted,offered,'somente convocados enviam respostas')
        if(accepted){submitted++;eq(E.answer(s,id.slice(2),{cmd:'pick',key:q.key,pick},s.began+201),false,'envio único por questão')}
        else inactiveAttempts++
      }
      ok(E.control(s,'next',now),'fecha questão')
      for(const p of E.roster(s))eq(E.personal(s,p).total,before.get(p.lane)+(s.current.activeTeams.includes(p.team)?1:0),'espera não gera omissão nem registro pessoal')
      const stat=E.stats(s).at(-1),expected=E.roster(s).filter(p=>s.current.activeTeams.includes(p.team)).length
      eq(stat.total,expected,'denominador somente de participantes convocados')
      eq(stat.n,expected,'todas as respostas dos convocados contabilizadas')
      eq(stat.missing,0,'observadores não viram omissões')
    }else if(s.phase==='reaction'){
      reactionPhases++
      const tied=real(s).filter(m=>m.status==='tied').flatMap(m=>[m.a,m.b])
      eq(s.playingTeams,tied,'reação convoca apenas equipes ainda empatadas')
      for(const [id,p] of Object.entries(s.people)){
        const offered=tied.includes(p.team),m=real(s).find(m=>m.a===p.team||m.b===p.team)
        const fast=m&&preferred(s,m,reset)===p.team,base=fast?220:440
        const attempts=reaction==='incomplete'&&p.lane===E.roster(s).find(x=>tied.includes(x.team))?.lane?
          [{ms:base},{ms:null,reason:'interrompido'},{ms:null,reason:'sem sinal'}]:[{ms:base},{ms:base+10},{ms:null,reason:'tempo esgotado'}]
        eq(E.answer(s,id.slice(2),{cmd:'reaction',key:s.reactionKey,attempts},s.began+20000),offered,'reação somente para convocados')
      }
      now=s.began+30000;ok(E.control(s,'next',now),'encerra reação')
    }else ok(E.control(s,'next',now),'avança fase')
  }
  ok(s.stages.length<=E.roundsFor(s.cfg.teams,s.cfg.format),'limite de rodadas suficiente')
  eq(new Set(s.questions.map(q=>q.index)).size,s.questions.length,'nenhuma questão repetida, incluindo extras')
  eq(s.cursor,s.questions.length,'cursor consumido exatamente uma vez por pergunta')
  ok(s.questions.length<=QUESTIONS.length,'banco respeitado')
  ok(E.rank(s).every(t=>t.place!==null),'colocações finais definidas')
  eq(E.rank(s).filter(t=>t.place===1).length,1,'campeão único')
  eq(s.champion,E.rank(s).find(t=>t.place===1).id,'campeão corresponde à colocação')
  for(const p of E.roster(s)){
    const offered=s.questions.filter(q=>q.activeTeams.includes(p.team)).length
    eq(E.personal(s,p).total,offered,'balanço pessoal só contém oportunidades reais')
    eq(E.personal(s,p).missing,0,'ausência de omissões artificiais no balanço final')
    const main=s.questions.filter(q=>!q.tie&&q.activeTeams.includes(p.team)).length
    eq(E.teamScore(s,p.team,s.done.filter(key=>!s.questions.find(q=>q.key===key).tie)).opportunities,main*byId(s,p.team).members.length,'denominador da equipe conserva elegíveis fixos por convocação')
  }
  const matches=s.stages.flatMap(r=>r.matches.filter(m=>m.b))
  if(s.cfg.format==='repechage'){
    const champion=byId(s,s.champion)
    eq(matches.length,2*s.cfg.teams-2+champion.losses,'dupla eliminação tem total matemático de confrontos')
    ok(s.teams.filter(t=>t.id!==s.champion).every(t=>t.losses===2&&t.eliminated),'todas as demais equipes sofrem exatamente duas derrotas')
    ok(champion.losses<=1&&!champion.eliminated,'campeão mantém uma vida')
    let alive=s.cfg.teams
    for(const stage of s.stages){alive-=stage.eliminated.length;for(const id of stage.eliminated)eq(s.placements[id],alive+1,'eliminadas juntas compartilham a colocação correta')}
    if(tieMode==='none')eq(s.stages.some(r=>r.kind==='reset'),reset,'final decisiva ocorre somente se repescagem vence grande final')
  }else eq(E.rank(s).map(t=>t.place),Array.from({length:s.cfg.teams},(_,i)=>i+1),'classificação completa não deixa lacunas ou empates inventados')
  const stable=JSON.stringify(s)
  eq(E.enter(s,'qa0',{returning:true},now+100),'','retorno final permitido para inscrição elegível')
  eq(JSON.stringify(s),stable,'retorno final não altera estado')
  eq(E.control(s,'next',now+200),false,'fim não avança novamente')
  const pub=JSON.stringify(E.project(s)),csv=E.csv(s)
  ok(!pub.includes('u_qa')&&!pub.includes('Perfil '),'projeção pública não contém identidades pessoais')
  ok(!csv.includes('u_qa')&&!csv.includes('Perfil '),'CSV pseudônimo')
  return {teams:s.cfg.teams,people:E.roster(s).length,teamSize:s.cfg.teamSize,format:s.cfg.format,seed:s.seed,rounds:s.stages.length,reset:s.stages.some(r=>r.kind==='reset'),questions:s.questions.length,matches:matches.length,submitted,inactiveAttempts,reactionPhases}
}

// Formação real, sobras, mínimo e mudança explícita na ante-sala.
{
  const p=E.plan(40,35,{teamSize:5,format:'repechage',questions:2,sec:90,review:15,tie:'reaction'})
  eq(p.estimatedMinutes,Math.round((7*(3*105+15+40))/6)/10,'estimativa desde Iniciar reserva extra, reação e transição em cada rodada')
  eq([p.teamSize,p.format],[5,'repechage'],'planejamento conserva formação e formato escolhidos')
}
for(const [size,teams,sizes] of [[4,9,[4,4,4,4,4,4,4,4,3]],[5,7,[5,5,5,5,5,5,5]],[6,6,[6,6,6,6,6,5]]]){
  const f=E.formation(35,size);eq(f.teams,teams,'35 presentes: quantidade esperada');eq(f.sizes,sizes,'35 presentes: sobras equilibradas')
}
{
  const s=lobby({total:8,size:15,seats:64})
  ok(E.canStart(s).includes('somente uma equipe'),'uma equipe pede redução do tamanho')
  eq(E.control(s,'start',200),false,'não cria segunda equipe silenciosamente')
  ok(E.control(s,'formation',300,{teamSize:3}),'professor ajusta tamanho no lobby')
  eq(s.assigned,false,'ajuste não sorteia')
  ok(E.control(s,'draw',400),'sorteio usa presentes e não capacidade 64')
  eq(s.teams.length,3,'oito presentes distribuídos em três equipes')
  eq(s.teams.map(t=>t.members.length),[3,3,2],'sobras não geram exclusão')
  const draw=s.draw
  ok(E.control(s,'formation',500,{teamSize:2}),'novo tamanho invalida sorteio')
  eq(s.draw,draw,'ajuste não incrementa sorteios')
  eq(E.roster(s).every(p=>p.team===null),true,'formação anterior descartada explicitamente')
  eq(E.control(s,'formation',501,{teamSize:1}),false,'tamanho inválido rejeitado')
  ok(E.control(s,'draw',600),'novo sorteio autorizado')
  E.control(s,'out',700,'u_qa0');eq(s.assigned,false,'saída na ante-sala invalida formação')
  eq(E.enter(s,'qa0',{returning:true},710),'','retorno preserva identidade')
  eq(E.roster(s).length,8,'retorno não duplica inscrição')
  eq(E.formation(3,2).sizes,[2,1],'singleton permitido sem forçar tamanho mínimo de equipe')
  ok(E.formation(3,2).warning.includes('uma pessoa'),'singleton tem aviso específico')
}

// Orçamento do banco antes do início: pior caso inclui um extra a cada rodada.
{
  const s=lobby({total:64,size:2,questions:3})
  ok(E.control(s,'draw',300),'formação 32 equipes é válida')
  ok(E.canStart(s).includes('40 questões'),'configuração excedente informa orçamento exato')
  eq(E.control(s,'start',1000),false,'configuração que pode repetir pergunta é bloqueada')
  eq(s.questions.length,0,'bloqueio não abre questão parcial')
  ok(E.control(s,'formation',1100,{teamSize:4}),'tamanho maior pode reduzir rodadas')
  ok(E.control(s,'draw',1200),'refaz formação após ajuste')
  eq(E.canStart(s),'','configuração com banco suficiente liberada')
}

// Todos os números permitidos de equipes; as duas saídas da grande final.
for(let teams=2;teams<=32;teams++){
  for(const reset of [false,true]){
    const s=setup({total:teams*2,size:2,seed:3000+teams*10+Number(reset)})
    scenarios.push(run(s,{reset}))
  }
  const s=setup({total:teams*2,size:2,format:'placement',seed:5000+teams})
  scenarios.push(run(s))
}
// Sobras reais em turma de 35, 7/9 equipes ímpares e convocações desiguais.
for(const size of [4,5,6])for(const format of ['repechage','placement']){
  const s=setup({total:35,size,format,seed:7000+size})
  scenarios.push(run(s,{reset:true}))
}
// Questões extras e reação apenas para os empates; falta nunca vira zero ms.
for(const [tie,tieMode,reaction] of [['knowledge','one','valid'],['reaction','one','valid'],['reaction','one','incomplete'],['knowledge','all','valid']]){
  const s=setup({total:35,size:5,tie,seed:8100+scenarios.length})
  scenarios.push(run(s,{tieMode,reaction}))
  ok(s.questions.some(q=>q.tie),'cenário realmente abriu questão extra')
  if(tieMode==='one')ok(s.questions.filter(q=>q.tie).some(q=>q.activeTeams.length<s.cfg.teams),'extra excluiu equipes não empatadas')
  if(reaction==='incomplete')ok(s.stages.some(r=>r.matches.some(m=>m.reason.includes('sem cobertura completa')&&m.draw)),'cobertura incompleta usa sorteio registrado')
}
// Limites reais do banco: todos empatam na base e no extra, e há final decisiva.
for(const [teams,questions,expected] of [[32,2,30],[18,3,36]]){
  const s=setup({total:teams*2,size:2,questions,tie:'reaction',seed:8800+teams})
  scenarios.push(run(s,{reset:true,tieMode:'all'}))
  eq(s.questions.length,expected,'pior caso consome exatamente o orçamento previsto')
  eq(s.stages.length,E.roundsFor(teams,'repechage'),'pior caso atinge o limite de rodadas com final decisiva')
}

// Pausa, timestamps anteriores à pausa, exclusão, retorno e término antecipado.
{
  const s=setup({total:35,size:5,seed:9001}),q=s.current.key,correct=right(s)
  const p=E.roster(s).find(p=>s.playingTeams.includes(p.team)),uid='qa'+p.lane
  eq(E.answer(s,uid,{cmd:'pick',key:q,pick:correct},999),false,'timestamp anterior à abertura rejeitado')
  ok(E.control(s,'pause',2000),'pausa aceita')
  eq(E.answer(s,uid,{cmd:'pick',key:q,pick:correct},2100),false,'timestamp durante pausa rejeitado')
  ok(E.answer(s,uid,{cmd:'pick',key:q,pick:correct},1900),'pedido pré-pausa entregue atrasado é aceito')
  eq(E.control(s,'next',2200),false,'pausa impede avanço')
  ok(E.control(s,'resume',10000),'retoma a mesma questão')
  const second=E.roster(s).find(x=>x.lane!==p.lane&&s.playingTeams.includes(x.team)),secondUid='qa'+second.lane
  ok(E.answer(s,secondUid,{cmd:'pick',key:q,pick:correct},1950),'pedido pré-pausa entregue após retomada é aceito')
  const third=E.roster(s).find(x=>x!==p&&x!==second&&s.playingTeams.includes(x.team)),thirdUid='qa'+third.lane
  const beforeTeam=third.team,denominator=byId(s,beforeTeam).members.length
  ok(E.control(s,'out',10100,'u_'+thirdUid),'retirada após início')
  eq(E.answer(s,thirdUid,{cmd:'pick',key:q,pick:correct},10200),false,'retirado não pontua')
  eq(E.enter(s,thirdUid,{returning:true},10300),'','retorno após início permitido com mesmo UID')
  eq(third.team,beforeTeam,'retorno conserva equipe sorteada')
  eq(E.answer(s,thirdUid,{cmd:'pick',key:q,pick:correct},10250),false,'timestamp anterior ao retorno rejeitado')
  ok(E.answer(s,thirdUid,{cmd:'pick',key:q,pick:correct},10400),'retorno permite enviar dentro da própria convocação')
  eq(byId(s,beforeTeam).members.length,denominator,'retirada não reduz denominador congelado')
  const fourth=E.roster(s).find(x=>x!==p&&x!==second&&x!==third&&s.playingTeams.includes(x.team))
  eq(E.answer(s,'qa'+fourth.lane,{cmd:'pick',key:q,pick:correct},45000),false,'prazo após descontar pausa permanece obrigatório')
  ok(E.control(s,'finish',45001),'término antecipado permitido')
  eq(s.champion,null,'encerramento antecipado não inventa campeão')
  ok(E.rank(s).every(t=>t.place===null),'primeira rodada incompleta não inventa classificação')
  eq(E.stats(s)[0].n,3,'balanço confirma apenas respostas realmente aceitas')
  eq(E.stats(s)[0].missing,E.stats(s)[0].total-3,'omissões só entre convocados')
  ok(E.stats(s)[0].total<35,'equipe em espera não entra no denominador')
}

// Encerramento com eliminadas preserva apenas posições já definidas.
{
  const s=setup({total:18,size:2,seed:9002})
  while(s.stages.length<2){
    if(s.phase==='question'){
      for(const [id,p] of Object.entries(s.people))if(s.playingTeams.includes(p.team)){
        const match=real(s).find(m=>m.a===p.team||m.b===p.team),pick=preferred(s,match,false)===p.team?right(s):(right(s)+1)%4
        E.answer(s,id.slice(2),{cmd:'pick',key:s.current.key,pick},s.began+100)
      }
    }
    E.control(s,'next',s.began+1000)
  }
  const confirmed=structuredClone(s.placements)
  ok(Object.keys(confirmed).length>0,'cenário inclui eliminações já confirmadas')
  E.control(s,'finish',s.began+100)
  eq(s.placements,confirmed,'encerrar conserva somente colocações confirmadas')
  eq(s.champion,null,'não promove a melhor sobrevivente a campeã')
  ok(E.rank(s).some(t=>t.place===null),'sobreviventes continuam sem posição definida')
}

// Fixture autêntica 1.0: compara cada mutação com o código da revisão publicada.
{
  const fixture=JSON.parse(await readFile(new URL('./qa/fixtures/sala-v1.0.json',import.meta.url),'utf8'))
  const original=execFileSync('git',['show',fixture.sourceCommit+':chaveamento-muscular/engine.js'],{cwd:new URL('..',import.meta.url),encoding:'utf8'})
  const source=original.replace("'./questions.js'",JSON.stringify(new URL('./questions.js',import.meta.url).href))
  const Old=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'))
  const s=structuredClone(fixture.state),old=structuredClone(fixture.state),initial=JSON.stringify(s)
  eq(s.version,'1.0.0','fixture realmente usa versão publicada')
  E.project(s);E.personView(s,E.roster(s)[0]);eq(JSON.stringify(s),initial,'projeção não migra sala antiga')
  eq(E.control(s,'resume',s.began+10000),Old.control(old,'resume',old.began+10000),'retomada legada igual ao original')
  eq(s,old,'estado idêntico após retomar')
  let guard=0
  while(s.phase!=='end'){
    ok(++guard<80,'fixture legada termina')
    if(s.phase==='question')for(const [id,p] of Object.entries(s.people)){
      const pick=p.lane%4,msg={cmd:'pick',key:s.current.key,pick},at=s.began+300
      eq(E.answer(s,id.slice(2),msg,at),Old.answer(old,id.slice(2),msg,at),'resposta legada preservada')
    }
    const at=s.began+1000
    eq(E.control(s,'next',at),Old.control(old,'next',at),'transição legada preservada')
    eq(s,old,'estado legado igual byte a byte por conteúdo')
    eq(E.rank(s),Old.rank(old),'pontuação legada preservada')
    eq(E.stats(s),Old.stats(old),'denominadores legados preservados')
  }
  eq(E.csv(s),Old.csv(old),'CSV legado preservado integralmente')
  eq(E.fresh({teams:4},10).version,'1.0.0','API explícita 4/8 sem teamSize mantém compatibilidade')
  eq(E.fresh({teamSize:5},10).version,'1.2.0','nova API cria versão 1.2 com limite global')
}

const report={ok:true,version:E.VERSION,scope:'Motor puro e fixture histórica; sem navegador, Firebase, avaliações humanas ou C2.',checks,
  method:'Inscrições e comandos reais da API. Resultados controlados por respostas corretas/incorretas, sem forçar fases, perdas ou classificações. Verificação matemática de duas derrotas, final decisiva, oportunidades e serialização.',
  independentChampionships:scenarios.length,range:'2 a 32 equipes, ambos os formatos; repescagem com e sem final decisiva',
  totals:{questions:scenarios.reduce((n,s)=>n+s.questions,0),submitted:scenarios.reduce((n,s)=>n+s.submitted,0),inactiveAttemptsRejected:scenarios.reduce((n,s)=>n+s.inactiveAttempts,0)},scenarios}
console.log(JSON.stringify(report,null,2))
