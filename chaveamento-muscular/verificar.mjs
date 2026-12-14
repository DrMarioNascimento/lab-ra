import assert from 'node:assert/strict'
import * as E from './engine.js'
import { QUESTIONS, SOURCES } from './questions.js'

let checks=0
const verify=(condition,message)=>{assert.ok(condition,message);checks++}
const same=(a,b,message)=>{assert.deepEqual(a,b,message);checks++}
const correct=s=>{const q=E.question(s),b=QUESTIONS.find(x=>x.id===q.id);return q.options.indexOf(b.options[b.correct])}
function setup({teams=8,people=35,seed=1,questions=3,tie='knowledge',sec=30}={}){
  const s=E.fresh({teams,seats:Math.max(people,teams),questions,tie,sec},seed)
  for(let i=0;i<people;i++)same(E.enter(s,'id'+i,{name:'Pessoa '+i,icon:i%16},100),'','entrada válida')
  same(E.control(s,'start',200),false,'não iniciar sem sortear')
  verify(E.control(s,'draw',200),'sortear com pessoas suficientes')
  const sizes=s.teams.map(t=>t.members.length)
  verify(Math.max(...sizes)-Math.min(...sizes)<=1,'times equilibrados')
  same(sizes.reduce((a,b)=>a+b,0),people,'ninguém excluído do sorteio')
  const teamsBefore=E.roster(s).map(p=>p.team)
  same(E.canStart(s),'','formação pronta')
  verify(E.control(s,'start',1000),'iniciar campeonato')
  same(E.roster(s).map(p=>p.team),teamsBefore,'início mantém a formação conferida')
  return s
}

same(QUESTIONS.length,36,'36 itens no banco')
same(new Set(QUESTIONS.map(q=>q.id)).size,36,'IDs únicos')
for(const kind of ['recognize','predict','apply','analyze'])same(QUESTIONS.filter(q=>q.kind===kind).length,9,'equilíbrio de objetivos')
for(const q of QUESTIONS){
  same(q.options.length,4,'quatro alternativas')
  same(q.distractors.length,4,'quatro devolutivas alinhadas')
  verify(Number.isInteger(q.correct)&&q.correct>=0&&q.correct<4,'gabarito válido')
  verify((q.sourceIds||[]).every(id=>SOURCES[id]),'fontes indicadas são rastreáveis')
}

// Entrada, lotação, duplicidade e identificação técnica.
{
  const s=E.fresh({teams:4,seats:4},3)
  same(E.question(E.project(s)),null,'abertura sem pergunta não lança exceção')
  same(E.enter(s,'a',{name:'',icon:0},0),'Informe um apelido e escolha uma figurinha.','apelido obrigatório')
  same(E.enter(s,'a',{name:'Ágata',icon:0},0),'','acentos aceitos')
  same(E.enter(s,'b',{name:'Ágata',icon:0},0),'Esse apelido com essa figurinha já está em uso. Troque um dos dois.','identidade visual repetida é recuperável')
  same(E.enter(s,'b',{name:'Ágata',icon:1},0),'','apelido pode repetir com outra figurinha')
  same(E.enter(s,'c',{name:'C',icon:2},0),'','terceira pessoa')
  same(E.enter(s,'d',{name:'D',icon:3},0),'','quarta pessoa')
  verify(E.enter(s,'e',{name:'E',icon:4},0).includes('lotada'),'limite aplicado')
  const before=JSON.stringify(s.people.u_a)
  same(E.enter(s,'a',{name:'Outro',icon:6},0),'','reentrada usa UID')
  same(JSON.stringify(s.people.u_a),before,'reentrada não altera identidade silenciosamente')
  E.control(s,'gate',1)
  same(E.enter(s,'a',{},2),'','fechar entradas preserva reentrada')
  verify(E.enter(s,'e',{name:'E',icon:4},2).includes('fechada'),'fechamento distinto de lotação')
  E.control(s,'gate',3);E.control(s,'out',4,'u_d')
  same(E.enter(s,'d',{returning:true},5),'','retorno na espera preserva identidade')
  same(E.roster(s).length,4,'retorno não duplica participante')
  E.control(s,'out',6,'u_d')
  same(E.enter(s,'e',{name:'E',icon:4},7),'','vaga liberada operacionalmente')
  verify(E.enter(s,'d',{returning:true},8).includes('lotada'),'retorno respeita capacidade da espera')
  E.control(s,'draw',9);E.control(s,'start',10)
  verify(E.enter(s,'d',{returning:true},11).includes('começou sem'),'retirada na espera não vira ingresso tardio')
}

// Registros únicos, pausa, recuperação, término antecipado e privacidade.
{
  const s=setup({teams:4,people:9,seed:44,questions:2}),p=s.people.u_id0,key=s.current.key,right=correct(s)
  verify(!('correct' in E.project(s).question),'gabarito ausente antes do fechamento')
  verify(!('explanation' in E.project(s).question),'explicação ausente antes do fechamento')
  same(E.answer(s,'id0',{cmd:'pick',key,pick:right},999),false,'rejeita envio anterior à abertura')
  same(E.answer(s,'id0',{cmd:'pick',key:'anterior',pick:right},1100),false,'rejeita chave antiga')
  same(E.answer(s,'id0',{cmd:'pick',key,pick:NaN},1100),false,'rejeita valor não numérico')
  verify(E.answer(s,'id0',{cmd:'pick',key,pick:right},1200),'primeiro envio aceito')
  same(E.answer(s,'id0',{cmd:'pick',key,pick:(right+1)%4},1300),false,'duplo envio rejeitado')
  same(p.log[key].pick,right,'primeira escolha preservada')
  same(E.personal(s,p).records.length,0,'registro correto não é revelado antes do prazo')
  E.control(s,'pause',2000)
  same(E.answer(s,'id1',{cmd:'pick',key,pick:right},2100),false,'pausa bloqueia respostas')
  same(E.control(s,'next',2100),false,'pausa bloqueia avanço')
  same(E.left(s,20000),29000,'pausa conserva restante')
  E.control(s,'resume',20000)
  verify(E.answer(s,'id1',{cmd:'pick',key,pick:right},20100),'retomada aceita resposta no tempo conservado')
  E.control(s,'out',20200,'u_id2')
  same(E.answer(s,'id2',{cmd:'pick',key,pick:right},20210),false,'retirada operacional bloqueia envio')
  verify(E.enter(s,'id2',{},20220).includes('retirado'),'retorno precisa ação explícita')
  same(E.enter(s,'id2',{returning:true},20230),'','retorno autorizado pelo mesmo UID')
  verify(E.answer(s,'id2',{cmd:'pick',key,pick:right},20240),'retorno retoma a própria equipe')
  same(E.answer(s,'id3',{cmd:'pick',key,pick:right},50000),false,'prazo encerrado rejeita envio')
  const frozen=structuredClone(s)
  same(E.project(s),E.project(frozen),'serialização/recarga conserva projeção')
  E.control(s,'finish',51000)
  same(s.phase,'end','término antecipado explícito')
  same(s.reason,'Encerrada pelo professor','motivo real registrado')
  same(E.stats(s).length,1,'conta somente a pergunta aberta')
  same(E.stats(s)[0].n,3,'respostas aceitas conferem')
  same(E.stats(s)[0].missing,6,'omissões não viram respostas erradas')
  same(E.stats(s)[0].errors,0,'não confunde omissão com erro conceitual')
  verify(E.rank(s).every(t=>t.place===null),'não inventa campeão num encerramento incompleto')
  same(E.personal(s,p).hits,1,'resultado individual corresponde à escolha')
  same(E.control(s,'next',52000),false,'nenhum avanço depois do fim')
  const beforeEndReturn=JSON.stringify(s)
  same(E.enter(s,'id0',{returning:true},53000),'','UID elegível recupera balanço após o fim')
  same(JSON.stringify(s),beforeEndReturn,'reentrada final apenas recupera visão; não reativa nem pontua')
  verify(E.enter(s,'new',{name:'Nova',icon:0},53000).includes('terminou'),'pessoa nova não ingressa depois do fim')
  const pub=JSON.stringify(E.project(s))
  verify(!pub.includes('u_id')&&!pub.includes('Pessoa '),'projeção final sem UID nem nomes pessoais')
  const csv=E.csv(s)
  verify(csv.startsWith('\ufeff'),'CSV adequado ao Excel')
  verify(!csv.includes('Pessoa ')&&!csv.includes('u_id'),'CSV usa pseudônimos locais')
}

// Troca manual exige equilíbrio e nunca sorteia de novo ao iniciar.
{
  const s=setup({teams:4,people:8,seed:445,questions:2}),key=s.current.key,pick=correct(s)
  E.control(s,'pause',2000)
  verify(E.answer(s,'id0',{cmd:'pick',key,pick},1800),'pedido pré-pausa entregue durante pausa é aceito pelo carimbo de servidor')
  same(s.people.u_id0.log[key].ms,800,'tempo anterior à pausa preservado')
  same(E.answer(s,'id1',{cmd:'pick',key,pick},3000),false,'pedido carimbado durante pausa é recusado')
  E.control(s,'resume',10000)
  verify(E.answer(s,'id1',{cmd:'pick',key,pick},1900),'pedido pré-pausa entregue depois da retomada é aceito')
  same(E.answer(s,'id2',{cmd:'pick',key,pick},3000),false,'retomada não valida pedido originado durante pausa')
  verify(E.answer(s,'id2',{cmd:'pick',key,pick},10100),'pedido originado depois da retomada é válido')
  same(s.people.u_id2.log[key].ms,1100,'tempo registrado desconta pausa')
  E.control(s,'pause',11000)
  E.control(s,'resume',20000)
  verify(E.answer(s,'id3',{cmd:'pick',key,pick},10500),'histórico mantém intervalo anterior após segunda pausa')
  same(E.answer(s,'id4',{cmd:'pick',key,pick},15000),false,'segunda pausa também bloqueia timestamps')
  const restored=JSON.parse(JSON.stringify(s))
  verify(E.answer(restored,'id4',{cmd:'pick',key,pick},20100),'segmentos persistem após serialização')
  same(E.answer(restored,'id5',{cmd:'pick',key,pick},48001),false,'pedido posterior ao prazo ativo total é rejeitado')
  E.control(restored,'out',21000,'u_id6')
  same(E.answer(restored,'id6',{cmd:'pick',key,pick},1800),false,'retirada impede recuperar envio para jogador inativo')
  E.enter(restored,'id6',{returning:true},22000)
  same(E.answer(restored,'id6',{cmd:'pick',key,pick},1800),false,'retorno não aceita pedido anterior à reentrada')
  same(E.answer(restored,'id7',{cmd:'pick',key,pick},900),false,'nenhum pedido anterior à abertura da fase')
  E.control(restored,'next',23000)
  same(E.answer(restored,'id7',{cmd:'pick',key,pick},22010),false,'fase já encerrada recusa pedidos antigos')
}

// Troca manual exige equilíbrio e nunca sorteia de novo ao iniciar.
{
  const s=E.fresh({teams:4,seats:12},8)
  for(let i=0;i<12;i++)E.enter(s,''+i,{name:'P'+i,icon:i%16},0)
  E.control(s,'draw',1)
  const id=Object.keys(s.people)[0],from=s.people[id].team,to=s.teams.find(t=>t.id!==from).id
  verify(E.control(s,'swap',2,{id,team:to}),'troca docente altera equipe')
  verify(E.canStart(s).includes('Ajuste'),'formação desequilibrada bloqueia início')
  const other=Object.keys(s.people).find(k=>k!==id&&s.people[k].team===to)
  E.control(s,'swap',3,{id:other,team:from})
  same(E.canStart(s),'','troca de duas pessoas conserva equilíbrio')
}

// Denominadores congelados para equipes de tamanhos diferentes.
{
  const s=setup({teams:4,people:10,seed:22,questions:2}),right=correct(s)
  const small=s.teams.find(t=>t.members.length===2),big=s.teams.find(t=>t.members.length===3)
  for(const id of small.members)E.answer(s,id.slice(2),{cmd:'pick',key:s.current.key,pick:right},1100)
  for(const id of big.members)E.answer(s,id.slice(2),{cmd:'pick',key:s.current.key,pick:right},1100)
  E.control(s,'next',1200)
  same(E.teamScore(s,small.id).ratio,E.teamScore(s,big.id).ratio,'todos acertando rende mesma proporção')
  const before=E.teamScore(s,big.id)
  E.control(s,'out',1300,big.members[0])
  same(E.teamScore(s,big.id),before,'retirada não reduz denominador nem apaga respostas')
}

const scenarios=[]
function simulate({teams,seed,people,questions,tie,allCorrect=false,reaction='different'}){
  const s=setup({teams,seed,people,questions,tie}),profile=new Map(E.roster(s).map(p=>[p.lane,{sent:0,missing:0,correct:0,kinds:new Set()}]))
  let now=1100,steps=0,accepted=0,duplicates=0
  while(s.phase!=='end'){
    verify(++steps<100,'campeonato termina sem laço')
    if(s.phase==='question'){
      const right=correct(s),q=E.question(s)
      verify(!('correct' in E.project(s).question),'cada pergunta oculta gabarito no começo')
      for(const [id,p] of Object.entries(s.people)){
        const score=profile.get(p.lane),v=(seed*3+p.lane+s.stage*2+s.q)%7
        score.kinds.add(q.kind)
        if(!allCorrect&&v===0){score.missing++;continue}
        const pick=allCorrect||v<5?right:(right+1)%4
        verify(E.answer(s,id.slice(2),{cmd:'pick',key:q.key,pick},now+p.lane),'escolha individual processada')
        accepted++;score.sent++;if(pick===right)score.correct++
        same(E.answer(s,id.slice(2),{cmd:'pick',key:q.key,pick:(pick+1)%4},now+p.lane+1),false,'reenvio em massa não muda escolha')
        duplicates++
      }
    }else if(s.phase==='feedback'){
      const q=E.question(s)
      verify(Number.isInteger(q.correct),'devolutiva mostra resposta após fechar')
      for(const p of E.roster(s)){
        const r=E.personal(s,p).records.at(-1)
        same(r.key,q.key,'devolutiva pessoal é da pergunta encerrada')
        same(r.missing,!p.log[q.key],'omissão pessoal identificada')
      }
    }else if(s.phase==='reaction'){
      for(const [id,p] of Object.entries(s.people)){
        if(reaction==='incomplete'&&p.lane===0)continue
        const ms=reaction==='equal'?300:220+Number(p.team.slice(1))*23+p.lane%3
        const attempts=reaction==='invalid'?[{ms:null,reason:'antecipação'},{ms:null,reason:'tempo esgotado'},{ms:ms}]:[{ms:ms-12},{ms},{ms:ms+7}]
        verify(E.answer(s,id.slice(2),{cmd:'reaction',key:s.reactionKey,attempts},now+p.lane),'reação com três tentativas aceita')
        same(E.answer(s,id.slice(2),{cmd:'reaction',key:s.reactionKey,attempts},now+p.lane+1),false,'reação não duplica')
      }
    }
    now+=1000
    verify(E.control(s,'next',now),'controle avança fase válida')
    // Simula persistência a cada fronteira: JSON exato e sem números inválidos.
    const copy=JSON.parse(JSON.stringify(s))
    same(E.project(copy),E.project(s),'recarga conserva cada fronteira')
    now+=100
  }
  same(s.stages.length,Math.log2(teams),'todas as etapas concluídas')
  same(new Set(E.rank(s).map(t=>t.place)).size,teams,'colocação única por equipe')
  same(E.rank(s).map(t=>t.place),Array.from({length:teams},(_,i)=>i+1),'todas as posições são disputadas')
  same(new Set(s.questions.map(q=>q.index)).size,s.questions.length,'perguntas sem repetição')
  same(E.stats(s).reduce((sum,q)=>sum+q.n,0),accepted,'total agregado bate com envios')
  same(E.roster(s).reduce((sum,p)=>sum+E.personal(s,p).answered,0),accepted,'registro individual bate com agregado')
  verify(E.roster(s).every(p=>p.eligible),'todos participam até fim, inclusive perdedores da chave principal')
  for(const [id,p] of Object.entries(s.people)){
    const actual=E.personal(s,p),expected=profile.get(p.lane)
    same(actual.hits,expected.correct,'acertos pessoais auditáveis')
    same(actual.missing,expected.missing,'ausências pessoais auditáveis')
    same(actual.total,s.done.length,'mesma quantidade de oportunidades a todas as pessoas')
  }
  if(allCorrect&&tie==='knowledge')verify(s.stages.every(st=>st.matches.every(m=>m.draw&&m.reason.includes('sorteio'))),'empate persistente é sorteio explícito')
  if(allCorrect&&tie==='reaction'&&reaction==='different')verify(s.stages.every(st=>st.matches.every(m=>m.reason.startsWith('Reação recreativa'))),'reação só desempata quando cobertura integral')
  if(allCorrect&&tie==='reaction'&&reaction==='invalid')verify(s.stages.every(st=>st.matches.every(m=>m.draw)),'reação sem amostra suficiente não vira 0 ms')
  const again=JSON.parse(JSON.stringify(s))
  same(E.csv(again),E.csv(s),'exportação reproduzível após recarga final')
  return {teams,seed,people,questions,tie,mode:allCorrect?reaction:'mixed',stages:s.stages.length,questionsPlayed:s.done.length,accepted,duplicatesRejected:duplicates,
    records:E.roster(s).map(p=>({profile:p.lane+1,...Object.fromEntries(Object.entries(profile.get(p.lane)).filter(([k])=>k!=='kinds')),kinds:[...profile.get(p.lane).kinds]})),s}
}

// Dez cenários independentes por tamanho da chave, incluindo 25–35 pessoas.
for(const teams of [4,8])for(let i=0;i<10;i++){
  const result=simulate({teams,seed:100+i*19+teams,people:i===9?35:25+i,questions:i%2?3:2,tie:i%3===0?'reaction':'knowledge'})
  const {s,records,...summary}=result;scenarios.push(summary)
}
for(const setup of [
  {teams:8,seed:990,people:35,questions:3,tie:'knowledge',allCorrect:true},
  {teams:8,seed:991,people:35,questions:3,tie:'reaction',allCorrect:true,reaction:'different'},
  {teams:4,seed:992,people:10,questions:2,tie:'reaction',allCorrect:true,reaction:'equal'},
  {teams:4,seed:993,people:10,questions:2,tie:'reaction',allCorrect:true,reaction:'invalid'},
  {teams:4,seed:994,people:10,questions:2,tie:'reaction',allCorrect:true,reaction:'incomplete'}
]){
  const {s,records,...summary}=simulate(setup);scenarios.push(summary)
}

// Sorteio registrado tem a mesma decisão ao repetir semente e escolhas.
{
  const cfg={teams:4,seed:2026,people:8,questions:2,tie:'knowledge',allCorrect:true}
  const a=simulate(cfg).s,b=simulate(cfg).s
  same(a.stages,b.stages,'desempates e sementes reproduzíveis')
  const empty=E.fresh({teams:4,seats:4},2)
  E.control(empty,'finish',1)
  same(E.stats(empty),[],'encerramento vazio não inventa evidências')
  same(empty.reason,'Sala encerrada antes do início','motivo de sala vazia')
  verify(!E.csv(empty).includes('NaN'),'CSV vazio válido')
}

// C1 é fixada antes de executar esta bateria. Ela mede ações e consequências
// demonstradas no motor, não diversão, aprendizagem ou satisfação de pessoas.
const C1_PROTOCOL={
  role:'Participante; professor não é jogador e não recebe C1',
  sample:'Dez perfis, cada um em uma sala independente, por tamanho de chave e por bateria.',
  criteria:[
    'Decisão registrada: envios do perfil aceitos / questões abertas a ele.',
    'Alternativa com efeito: fração das questões em que duas cópias do mesmo estado, variando apenas a resposta do perfil, geram acertos pessoais e proporções da equipe diferentes.',
    'Ação principal tem efeito: fração das questões em que a resposta efetivamente enviada pelo perfil, comparada com uma alternativa de correção oposta, muda os acertos e a proporção da equipe. Omissão não recebe ponto nesta parcela.',
    'Variedade: quantidade dos quatro objetivos cognitivos em que o perfil efetivamente respondeu / 4. Não mede quantidade de cliques.',
    'Devolutiva individual: registros encerrados que identificam a escolha ou a omissão, a correção, a resposta esperada e a explicação / questões abertas.'
  ],
  profiles:Array.from({length:10},(_,i)=>({id:i+1,latencyMs:800+i*120,choiceRule:i%3===0?'acerta três de quatro':i%3===1?'acerta uma de duas':'acerta todas',
    omission:i===4||i===9?'uma omissão programada na segunda questão':'sem omissão programada'})),
  threshold:'Média estritamente maior que 4/5; comparação antes de arredondar.',
  evidence:'Motor, contrafactuais controlados, visões pessoais e serialização; sem interface ou observação humana.',
  c2:'Não avaliada nesta rotina. O motor não demonstra dimensão de toque, foco, leitura ou layout.'
}
function evaluateC1(teams,profile,battery){
  const confirmation=battery==='confirmation',seed=4200+teams*100+profile*31+(confirmation?9000:0),people=25+profile,
    s=setup({teams,seed,people,questions:confirmation?2:3,tie:'knowledge'}),uid='id0',id=E.idFor(uid),counts={offered:0,sent:0,alternative:0,primary:0,feedback:0},variety=new Set(),trace=[]
  let now=1100,guard=0
  while(s.phase!=='end'){
    verify(++guard<100,'C1 chega ao fechamento')
    if(s.phase==='question'){
      const q=E.question(s),right=correct(s),wrong=(right+1)%4,omit=(profile===4||profile===9)&&counts.offered===1
      for(const [other,p] of Object.entries(s.people))if(other!==id){
        const hit=(p.lane+profile+s.stage+s.q)%5!==0
        E.answer(s,other.slice(2),{cmd:'pick',key:q.key,pick:hit?right:wrong},now+Math.min(500,p.lane*3))
      }
      const before=structuredClone(s),yes=structuredClone(before),no=structuredClone(before),at=now+800+profile*120
      verify(E.answer(yes,uid,{cmd:'pick',key:q.key,pick:right},at),'contrafactual A foi executado')
      verify(E.answer(no,uid,{cmd:'pick',key:q.key,pick:wrong},at),'contrafactual B foi executado')
      E.control(yes,'next',at+1);E.control(no,'next',at+1)
      const yesPersonal=E.personal(yes,yes.people[id]),noPersonal=E.personal(no,no.people[id]),
        yesTeam=E.teamScore(yes,yes.people[id].team,[q.key]),noTeam=E.teamScore(no,no.people[id].team,[q.key]),
        effect=yesPersonal.hits!==noPersonal.hits&&yesTeam.ratio!==noTeam.ratio
      counts.offered++;if(effect)counts.alternative++
      let pick=null
      if(!omit){
        const hit=profile%3===2||profile%3===0&&counts.offered%4!==0||profile%3===1&&counts.offered%2===1
        pick=hit?right:wrong
        if(E.answer(s,uid,{cmd:'pick',key:q.key,pick},at)){counts.sent++;variety.add(q.kind);if(effect)counts.primary++}
      }
      now=at+20
      E.control(s,'next',now)
      const r=E.personView(s,s.people[id]).personal.records.at(-1)
      const feedback=r?.key===q.key&&r.pick===pick&&r.missing===omit&&r.hit===(!omit&&pick===right)&&r.right===q.options[right]&&Boolean(r.explanation)
      if(feedback)counts.feedback++
      trace.push({key:q.key,kind:q.kind,sent:!omit,correct:!omit&&pick===right,alternativeEffect:effect,feedback})
    }else E.control(s,'next',now)
    now+=500
  }
  const pieces=[counts.sent/counts.offered,counts.alternative/counts.offered,counts.primary/counts.offered,variety.size/4,counts.feedback/counts.offered]
  const score=pieces.reduce((a,b)=>a+b,0)
  return {profile:profile+1,seed,people,questions:s.done.length,components:pieces,score,counts,cognitiveKinds:[...variety],trace}
}
const c1=[]
for(const battery of ['baseline','retest','confirmation'])for(const teams of [4,8]){
  const profiles=Array.from({length:10},(_,i)=>evaluateC1(teams,i,battery)),mean=profiles.reduce((sum,p)=>sum+p.score,0)/10
  verify(mean>4,'C1 média ultrapassa o corte sem arredondamento')
  c1.push({battery,teams,profiles,mean,threshold:4,passed:mean>4})
}
for(const teams of [4,8])same(c1.find(b=>b.battery==='baseline'&&b.teams===teams).profiles,c1.find(b=>b.battery==='retest'&&b.teams===teams).profiles,'reteste C1 repete condições e resultados da linha de base')

console.log(JSON.stringify({ok:true,engineVersion:E.VERSION,exercisedRoomVersion:'1.0.0',scope:'Regressão do adaptador de salas 1.0; motor puro, sem navegador, Firebase, pessoas reais ou aparelhos físicos. Os resultados C1 abaixo referem-se ao formato original de 4/8 equipes.',checks,
  independentScenarios:scenarios.length,regularBatteries:{fourTeams:10,eightTeams:10},scenarios,C1_PROTOCOL,c1},null,2))
