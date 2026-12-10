// v0.5 — estratégia da integração com consequência em todos os contextos; ventilação do quarto; meditação e sono.
import assert from 'node:assert/strict';
import * as E from '../life-engine.js';
const solo=(o={})=>({...E.initial({days:28,mode:'solo',seed:2,step:1,...o}),config:{days:28,profile:'turnos',mode:'solo',teamCount:5,students:35,seed:2,step:1,rotation:0,...o}});
const go=(r,plan,resp,n)=>{for(let i=0;i<n;i++)r=E.stepDay(r,plan,resp);return r;};
const day=(profile,d)=>E.workday(d,profile);

// 1) Dia de folga (perfil turnos: dias 5 e 6 do ciclo de 6): as três estratégias se diferenciam.
{
 let r=solo(); const plan={...r.plan};
 r=go(r,plan,'maintain',4); // chega ao dia 4; próximos dias 5 e 6 são folga
 assert.ok(!day('turnos',5)&&!day('turnos',6));
 const m=E.stepDay(r,plan,'maintain'), n=E.stepDay(r,plan,'negotiate'), c=E.stepDay(r,plan,'recover');
 assert.ok(n.state.arousal-m.state.arousal>=1,'negociar na folga mantém ativação');
 assert.ok(c.state.sleepQuality>m.state.sleepQuality,'recuperar na folga melhora a continuidade do sono');
 // com continuidade mais baixa (noite com interrupções), o ganho da desaceleração é de pelo menos 1 ponto
 const low={...r,state:{...r.state,sleepQuality:60,circadian:40}};
 assert.ok(E.stepDay(low,plan,'recover').state.sleepQuality-E.stepDay(low,plan,'maintain').state.sleepQuality>=1);
 assert.ok(c.history.at(-1).effective.sleep>m.history.at(-1).effective.sleep,'recuperar na folga amplia a oportunidade de sono');
 assert.ok(n.history.at(-1).mechanisms.offNeg&&c.history.at(-1).mechanisms.offRecover);
}
// 2) Resultado oposto conforme o contexto: negociar baixa a ativação no dia de atividade e a mantém alta na folga.
{
 const plan={...solo().plan};
 const w0=solo(), wd={m:E.stepDay(w0,plan,'maintain'),n:E.stepDay(w0,plan,'negotiate')};
 assert.ok(day('turnos',1));
 assert.ok(wd.n.state.arousal<wd.m.state.arousal,'dia de atividade: negociar reduz a pressão');
 const off=go(solo(),plan,'maintain',4);
 assert.ok(E.stepDay(off,plan,'negotiate').state.arousal>E.stepDay(off,plan,'maintain').state.arousal,'folga: negociar mantém ativação');
}
// 3) Pendências: na folga, negociar adianta pendências quando elas existem; com pendências zero, só resta o custo de ativação.
{
 const off=go(solo({profile:'escritorio'}),{...solo().plan},'maintain',5); // dia 6 e 7: folga no ciclo de 7
 assert.ok(!day('escritorio',6));
 const withB={...off,state:{...off.state,backlog:8}};
 assert.ok(E.stepDay(withB,{...solo().plan},'negotiate').state.backlog<E.stepDay(withB,{...solo().plan},'maintain').state.backlog);
 const zero={...off,state:{...off.state,backlog:0}};
 assert.equal(E.stepDay(zero,{...solo().plan},'negotiate').state.backlog,E.stepDay(zero,{...solo().plan},'maintain').state.backlog);
}
// 4) Ambiente: sem a proteção (quarto fechado), a continuidade do sono cai mesmo sem ruído; com a proteção, não.
{
 const r=solo({profile:'escritorio'});
 const quiet={...r.plan,noise:0,temperature:20};
 const prot=E.stepDay(r,{...quiet,shade:1},'maintain'), closed=E.stepDay(r,{...quiet,shade:0},'maintain');
 assert.ok(prot.state.sleepQuality-closed.state.sleepQuality>=E.CONTEXT.VENT-0.001);
}
// 5) Regulação: meditação melhora a continuidade do sono com retorno decrescente.
{
 const r=solo({profile:'escritorio'});
 const a=E.stepDay(r,{...r.plan,meditation:0},'maintain'), b=E.stepDay(r,{...r.plan,meditation:15},'maintain'), c=E.stepDay(r,{...r.plan,meditation:60},'maintain');
 assert.ok(b.state.sleepQuality>a.state.sleepQuality);
 assert.ok(c.state.sleepQuality-b.state.sleepQuality<b.state.sleepQuality-a.state.sleepQuality);
}
console.log(JSON.stringify({contextChecks:5}));
