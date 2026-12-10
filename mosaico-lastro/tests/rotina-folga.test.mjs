// v0.6 — Rotina na folga: a carga planejada para os dias de atividade invade a folga (continuidade do sono);
// nos dias de atividade a mesma mudança age pelos mecanismos já existentes. Casos de resultado oposto por contexto.
import assert from 'node:assert/strict';
import * as E from '../life-engine.js';
const novo=(o={})=>E.initial({days:28,profile:'turnos',mode:'solo',seed:2,step:1,...o});
const go=(r,plan,n)=>{for(let i=0;i<n;i++)r=E.stepDay(r,plan,'maintain');return r;};
// 1) Folga (turnos: dia 5): mais horas planejadas → menor continuidade do sono.
{
 const r=go(novo(),novo().plan,4); assert.ok(!E.workday(5,'turnos'));
 const baixa=E.stepDay(r,{...r.plan,work:2},'maintain'), alta=E.stepDay(r,{...r.plan,work:8},'maintain');
 assert.ok(baixa.state.sleepQuality-alta.state.sleepQuality>=1,'folga: carga planejada maior piora a continuidade do sono');
 assert.equal(alta.history.at(-1).effective.work,0,'folga: o trabalho planejado não é executado');
}
// 2) Autonomia amortece a invasão na folga.
{
 const r=go(novo(),novo().plan,4);
 const sem=E.stepDay(r,{...r.plan,autonomy:0},'maintain'), com=E.stepDay(r,{...r.plan,autonomy:1},'maintain');
 assert.ok(com.state.sleepQuality>sem.state.sleepQuality,'folga: autonomia protege o sono');
}
// 3) Resultado oposto por contexto: no dia de atividade, a carga vira pressão e fadiga; a continuidade do sono não recebe a invasão da folga.
{
 const r=novo(); assert.ok(E.workday(1,'turnos'));
 const baixa=E.stepDay(r,{...r.plan,work:2},'maintain'), alta=E.stepDay(r,{...r.plan,work:8},'maintain');
 assert.equal(baixa.history.at(-1).mechanisms.spill,0); assert.equal(alta.history.at(-1).mechanisms.spill,0);
 assert.ok(alta.state.mental>baixa.state.mental,'dia de atividade: mais trabalho, mais fadiga cognitiva');
}
// 4) Intensidade da tarefa amplia a invasão na folga.
{
 const r=go(novo(),novo().plan,4);
 const red=E.stepDay(r,{...r.plan,demand:0.65},'maintain'), inten=E.stepDay(r,{...r.plan,demand:1.35},'maintain');
 assert.ok(red.state.sleepQuality>inten.state.sleepQuality);
}
console.log(JSON.stringify({rotinaFolgaChecks:4}));
