// uso: node sim.js <pasta-do-jogo> [sessoes]
const pp=require('puppeteer-core');const dir=process.argv[2];const NS=+(process.argv[3]||60);
const path='/home/claude/lab-ra/deducao-fisiologica/'+dir+'/index.html';
(async()=>{
 const b=await pp.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
 const p=await b.newPage();await p.setViewport({width:390,height:844,deviceScaleFactor:2,isMobile:true,hasTouch:true});
 const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await p.evaluateOnNewDocument(()=>{
  const D={get S(){return window.__deducao.S},get CASOS(){return window.__deducao.CASOS},P:()=>window.__deducao.P(),novoCaso:(...a)=>window.__deducao.novoCaso(...a)},q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)];
  const dbl=e=>{e.click();e.click()};
  // devolve {certo:el, erradas:[els]} da decisão atual, ou null
  window.decisao=()=>{const k=D.S.caso;if(!k)return null;const c=k.c,nome=k.passos[k.i],v=c.inv;
   const ops=qa('.ops .op:not(:disabled)');if(!ops.length)return null;const by=i=>ops.find(o=>+o.dataset.i===i);let ci;
   if(nome==='aposta')return{livre:ops};
   if(nome==='selo')ci=c.selo.certa;else if(nome==='virada')ci=c.virada.certa;
   else if(v.tipo==='pares')ci=v.certa;else if(v.tipo==='ese')ci=v.teste.certa;
   else if(v.tipo==='cadeia')ci=k.st.n;else if(v.tipo==='suspeitos')ci=v.alibi[k.st.fila[0]];
   const certo=by(ci);return{certo,erradas:ops.filter(o=>o!==certo),ops};};
  // joga um caso; escolhe(d) devolve o botão. retorna 'ouro'|'prata'|'arq'
  window.jogaCaso=(c,escolhe)=>{D.novoCaso(c);let g=0;
   while(g++<200){ if(q('.fecho.arq'))return'arq'; if(q('.fecho'))return D.P().casos[c.id];
    const arq=q('[data-a=arquivar]');if(arq){arq.click();continue}
    const d=window.decisao();
    if(d&&d.livre){dbl(d.livre[Math.floor(Math.random()*d.livre.length)]);q('[data-a=segue]').click();continue}
    if(d&&d.certo){dbl(escolhe(d));const s=q('[data-a=segue]');if(s)s.click();else{const e=q('[data-a=ese]');if(e)e.click()}continue}
    const e=q('[data-a=ese]');if(e){e.click();continue}
    const s=q('[data-a=segue]');if(s){s.click();continue}
    throw new Error('travou em '+c.id+' passo '+D.S.caso.passos[D.S.caso.i]);}
   throw new Error('laço em '+c.id);};
  window.zera=()=>{localStorage.clear();const P=D.P();P.casos={};P.seq=0;P.and=null;P.vistas={};P.som=false;};
 });
 await p.goto('file://'+path);await new Promise(r=>setTimeout(r,700));
 // 1) partida perfeita
 const perf=await p.evaluate(()=>{window.zera();const D=window.__deducao;return D.CASOS.map(c=>c.id+':'+window.jogaCaso(c,d=>d.certo)).filter(x=>!x.endsWith(':ouro'))});
 console.log('perfeito: fora do ouro =',perf.length,perf.join(' '));
 // 2) perfis
 const perfis={iniciante:.5,mediano:.72,experiente:.93,naosabe:-1,atalho:-2};const tab={};
 for(const [nome,pr] of Object.entries(perfis)){
  tab[nome]=await p.evaluate((pr,NS)=>{const D=window.__deducao;const r={};for(let n=1;n<=5;n++)r[n]={t:0,f:0,lib:0};
   for(let s=0;s<NS;s++){window.zera();
    for(let n=1;n<=5;n++){const cs=D.CASOS.filter(c=>c.nv===n);let fech=0,tent=0;const visto={};
     while(fech<2&&tent<5){const c=cs[(tent+s)%cs.length];tent++;const bonus=visto[c.id]?.22:0;visto[c.id]=1;
      const esc=d=>{ if(pr===-1){return d.ops[Math.floor(Math.random()*d.ops.length)]}
        if(pr===-2){return d.ops.slice().sort((a,b)=>b.textContent.length-a.textContent.length)[0]}
        return (Math.random()<Math.min(.98,pr+bonus)||!d.erradas.length)?d.certo:d.erradas[Math.floor(Math.random()*d.erradas.length)]};
      const rep=!!bonus;const out=window.jogaCaso(c,esc);r[n].t++;r.t1=(r.t1||0)+(rep?0:1);r.t2=(r.t2||0)+(rep?1:0);if(out!=='arq'){r[n].f++;fech++;if(rep)r.f2=(r.f2||0)+1;else r.f1=(r.f1||0)+1}}
     if(fech>=2)r[n].lib++;else break;}}
   return r},pr,NS);
  console.log(nome.padEnd(10),Object.entries(tab[nome]).filter(([n])=>+n>0).map(([n,v])=>`P${n} fecha ${v.t?Math.round(v.f/v.t*100):'--'}% lib ${Math.round(v.lib/NS*100)}%`).join(' | '),'| 1ª vez',Math.round((tab[nome].f1||0)/(tab[nome].t1||1)*100)+'%','repetindo',tab[nome].t2?Math.round((tab[nome].f2||0)/tab[nome].t2*100)+'%':'--');
 }
 // 3) largura depois do fecho, em 3 telas
 for(const w of [320,390,430]){await p.setViewport({width:w,height:780,deviceScaleFactor:2,isMobile:true,hasTouch:true});
  const o=await p.evaluate(async()=>{window.zera();const D=window.__deducao;const bad=[];const chk=t=>{if(document.documentElement.scrollWidth>innerWidth+1)bad.push(t+':'+document.documentElement.scrollWidth)};
   for(const c of D.CASOS){window.jogaCaso(c,d=>d.certo);chk(c.id+'-fecho');await new Promise(r=>setTimeout(r,30));chk(c.id+'-fecho2')}
   D.telaQuadro();chk('quadro');
   // alvos de toque
   const peq=[...document.querySelectorAll('button')].filter(b=>b.offsetParent&&(b.offsetHeight<44)).length;
   return{bad,peq,iw:innerWidth}});
  console.log('largura',w,'estouros',o.bad.length,o.bad.slice(0,3).join(' '),'botões <44px',o.peq);}
 // 4) retomar caso e som
 await p.setViewport({width:390,height:844,deviceScaleFactor:2,isMobile:true,hasTouch:true});
 await p.evaluate(()=>{window.zera();const D=window.__deducao;D.novoCaso(D.CASOS[0]);document.querySelector('[data-a=segue]').click();const o=document.querySelector('.ops .op');o.click();o.click();});
 await p.reload();await new Promise(r=>setTimeout(r,500));
 const ret=await p.evaluate(()=>{const t=!!document.querySelector('[data-a=retomar]');if(t)document.querySelector('[data-a=retomar]').click();return t+':'+(window.__deducao.S.caso?window.__deducao.S.caso.i:'x')});
 console.log('retomar após recarregar:',ret);
 // 5) telas
 const sh=async(n,full)=>p.screenshot({path:`/tmp/pt/out/${dir}-${n}.png`,fullPage:!!full});
 await p.evaluate(()=>{window.zera();location.reload()});await new Promise(r=>setTimeout(r,700));await sh('capa');
 const ids=await p.evaluate(()=>{const D=window.__deducao;return[1,2,3,4,5].map(n=>D.CASOS.find(c=>c.nv===n).id)});
 for(const id of ids){
  await p.evaluate(id=>{const D=window.__deducao;D.P().som=false;D.novoCaso(D.CASOS.find(c=>c.id===id))},id);await sh(id+'-boato',1);
  await p.evaluate(()=>{document.querySelector('[data-a=segue]').click();const o=document.querySelector('.ops .op');o.click();o.click();document.querySelector('[data-a=segue]').click();const d=window.decisao();if(d&&d.erradas[0]){d.erradas[0].click();d.erradas[0].click()}});
  await new Promise(r=>setTimeout(r,900));await sh(id+'-inv',1);
 }
 await p.evaluate(()=>{const D=window.__deducao;const c=D.CASOS.find(c=>c.nv===2);window.jogaCaso(c,d=>d.certo)});await new Promise(r=>setTimeout(r,800));await sh('fecho',1);
 await p.evaluate(()=>{const D=window.__deducao;const c=D.CASOS.find(c=>c.nv===2);D.novoCaso(c);for(let i=0;i<4;i++){if(document.querySelector('.rod [data-a=segue]'))document.querySelector('.rod [data-a=segue]').click();const o=document.querySelector('.ops .op:not(:disabled)');if(o){o.click();o.click()}}; while(!document.querySelector('.laudo')){const d=window.decisao();if(d&&d.certo){d.certo.click();d.certo.click()}const e=document.querySelector('[data-a=ese]');if(e)e.click();const s=document.querySelector('[data-a=segue]');if(s)s.click()}});
 await new Promise(r=>setTimeout(r,500));await sh('laudo',1);
 await p.evaluate(()=>window.__deducao.telaQuadro());await sh('quadro',1);
 console.log('erros de página:',errs.length,errs.slice(0,4));
 await b.close();
})().catch(e=>{console.error('FALHA',e);process.exit(1)});
