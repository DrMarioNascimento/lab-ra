import * as E from './engine.js'
import assert from 'node:assert/strict'
const test=(mode,run,n=10,count=run===2?20:12)=>{
 let t=100000,seed=run===2?72871:1276
 const cfg={seats:n,count,mode,read:10,review:25,auto:false,sec:run===2?8:10}
 let s=E.fresh(cfg,seed)
 const log=[],ids=Array.from({length:n},(_,i)=>'ID'+i)
 for(const [i,u] of ids.entries())assert.equal(E.enter(s,u,{name:'Corredor '+i,icon:i%16},t),'')
 const op=a=>assert(E.control(s,a,t+=100))
 op('draw');op('start')
 const results=ids.map(()=>({choices:new Set(),sent:0,effect:0,feedback:0,steps:0,hits:0}))
 while(s.phase!=='end'){
   const phase=s.phase
   if(E.active(s)){
    const now=t
    for(const [i,u] of ids.entries()){
      let p=s.people[E.idFor(u)],a=E.task(s,p),g=results[i],k=g.steps++
      let miss=(i===9&&k===2)||(i===5&&k===3)||(run===2&&i%3===1&&k===5)
      let pick=(k*7+i*5+run*13)%11<3+i%4?(a.expected+1)%a.options.length:a.expected
      const ms=500+((i*619+k*73+seed)%7000)
      let pre=structuredClone(s)
      let post=structuredClone(s)
      const send=(s,pick)=>E.answer(s,u,{key:a.key,pick},now+ms)
      assert(send(pre,a.expected));assert(send(post,(a.expected+1)%a.options.length))
      E.control(pre,'next',now+ms);E.control(post,'next',now+ms)
      if(E.score(pre,pre.people[E.idFor(u)]).hits===1+E.score(post,post.people[E.idFor(u)]).hits)g.effect++
      if(!miss){assert(send(s,pick));g.sent++;g.choices.add(E.round(s).title+'-'+a.options[pick]);g.hits+=Number(pick===a.expected)}
      assert(!E.answer(s,u,{key:a.key,pick},now+s.limit+1))
      let result=E.record(s,p,a.key)
      assert.equal(result.ms,miss?null:ms)
      log.push([mode,i,k,a.key,a.atom,result.choice,result.right,result.hit,ms,miss])
    }
    t+=s.limit+750
   }
   if(phase==='feedback'){
    const pub=E.project(s)
    assert(!pub.people)
    for(const [i,u] of ids.entries()){
      const p=s.people[E.idFor(u)]
      const g=results[i]
      for(const k of s.done.filter(k=>parseInt(k)===s.r)){
       const a=E.record(pub,p,k)
       if(a.choice&&a.right&&E.round(s).why&&a.hit===(a.choice===a.right))g.feedback++
      }
    }
   }
   op('next');s=JSON.parse(JSON.stringify(s))
 }
 assert(!E.control(s,'next',t))
 assert.equal(E.rank(s).length,n)
 let marks=results.map((x,i)=>{
   const p=s.people[E.idFor(ids[i])],score=E.score(s,p)
   assert.equal(x.hits,score.hits);assert.equal(score.sent,x.sent)
   const pts=(x.sent+x.effect*2+x.feedback)/x.steps+Math.min(x.choices.size/4,1)
   return pts
 })
 console.log({mode,n,count,steps:s.done.length,marks:marks.slice(0,10),mean:marks.reduce((a,b)=>a+b,0)/n,log:log.length})
 return {mode,n,count,steps:s.done.length,marks,log}
}
const runs=[test(0,1),test(1,1),test(0,2),test(1,2),test(1,2,35,20)]

