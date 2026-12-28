const pp=require('puppeteer-core');const fs=require('fs');
const url='file:///home/claude/lab-ra/sabotagem-calcio/index.html';
const exe=['/usr/bin/chromium','/usr/bin/chromium-browser','/usr/bin/google-chrome','/opt/google/chrome/chrome'].find(p=>fs.existsSync(p));
(async()=>{const b=await pp.launch({executablePath:exe,args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});const erros=[];let est=0,peq=0,alt=new Set();
 const cl=(p,s)=>p.evaluate(s=>{const e=document.querySelector(s);if(!e)throw new Error('sem '+s);e.dispatchEvent(new MouseEvent('click',{bubbles:true}))},s);
 async function mede(p,rot,vh){const r=await p.evaluate(()=>{const w=innerWidth;let o=document.documentElement.scrollWidth>w?1:0,s=0;document.querySelectorAll('button,a').forEach(e=>{const q=e.getBoundingClientRect();if(q.width&&(q.height<44||q.width<44))s++;if(q.right>w+1||q.left<-1)o++});return {o,s,h:document.documentElement.scrollHeight}});est+=r.o;peq+=r.s;if(rot&&r.h>vh)alt.add(rot+':'+r.h+'>'+vh)}
 const st=p=>p.evaluate(()=>window.__s.estado());
 for(const [w,h] of [[320,568],[390,664],[430,740]]){const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2,isMobile:true});p.on('pageerror',e=>erros.push(String(e)));
  await p.goto(url);await p.evaluate(()=>(localStorage.clear(),localStorage.setItem('fisiologia-curso-v1','bach')));await p.reload();const man=await p.evaluate(()=>document.getElementById('dlg').open);await cl(p,'[data-a="fecha"]');await mede(p);
  const n=await p.evaluate(()=>window.__s.casos.length),res=[];
  for(let i=0;i<n;i++){await cl(p,'[data-a="abre"][data-i="'+i+'"]');let e=await st(p);await mede(p,'boato',h);await cl(p,'[data-a="vai"]');await mede(p,'insp',h);
   for(const id of e.prova)await cl(p,'[data-a="est"][data-id="'+id+'"]');await mede(p,'insp2',h);
   if(w===390&&i===1)await p.screenshot({path:'/tmp/sabo-insp.png'});
   await cl(p,'[data-a="acusar"]');await cl(p,'[data-a="est"][data-id="'+e.culpado+'"]');await mede(p,'acusa',h);await cl(p,'[data-a="cert"][data-k="2"]');e=await st(p);const et=e.etapa;
   await cl(p,'[data-a="op"][data-i="'+e.certa+'"]');await mede(p,'virada',h);await cl(p,'[data-a="cert"][data-k="2"]');await mede(p,'fb',h);await cl(p,'[data-a="segue"]');await mede(p);
   const r=await p.evaluate(i=>window.__s.P.casos[window.__s.casos[i].id],i);res.push((et==='virada'?'V':'x')+(r&&r.fechado?'F':'x')+(r&&r.limpo?'L':'-')+r.melhor);await cl(p,'[data-a="capa"]')}
  await p.reload();const dep=await p.evaluate(()=>({man:document.getElementById('dlg').open,lib:document.querySelectorAll('.fase:not(.tr)').length}));
  console.log('largura',w,'manual 1ª vez',man,'| perfeito',res.join(' '),'| recarregou: manual',dep.man,'liberados',dep.lib);await p.close()}
 // prova insuficiente, acusação errada, fichas e nova passagem
 {const p=await b.newPage();await p.setViewport({width:390,height:664,isMobile:true});await p.goto(url);await p.evaluate(()=>{localStorage.setItem('sabotagem-calcio-v1',JSON.stringify({visto:true,som:false,casos:{k1:{fechado:true,melhor:1},k2:{fechado:true,melhor:1}}}))});await p.reload();
  await cl(p,'[data-a="abre"][data-i="2"]');const semMapa=await p.evaluate(()=>!document.querySelector('.mapa'));await p.screenshot({path:'/tmp/sabo-caso.png'});await cl(p,'[data-a="vai"]');
  await cl(p,'[data-a="est"][data-id="rimd"]');await cl(p,'[data-a="acusar"]');await cl(p,'[data-a="est"][data-id="rimd"]');await cl(p,'[data-a="cert"][data-k="2"]');let e=await st(p);const a1=e.etapa+'/'+e.vidas+'/'+e.pts;
  await cl(p,'[data-a="acusar"]');await cl(p,'[data-a="est"][data-id="osso"]');await cl(p,'[data-a="cert"][data-k="2"]');e=await st(p);const a2=e.etapa+'/'+e.vidas;
  await cl(p,'[data-a="est"][data-id="pele"]');await cl(p,'[data-a="est"][data-id="parat"]');e=await st(p);const f0=e.fichas;const bloq=await p.evaluate(()=>!document.querySelector('[data-a="est"]'));
  await cl(p,'[data-a="passagem"]');e=await st(p);const f1=e.fichas+'/'+e.passagens;await cl(p,'[data-a="est"][data-id="figado"]');await cl(p,'[data-a="acusar"]');await cl(p,'[data-a="est"][data-id="rimd"]');await cl(p,'[data-a="cert"][data-k="1"]');e=await st(p);
  console.log('abertura sem mapa',semMapa,'| prova insuficiente:',a1,'| acusação errada com certeza:',a2,'| fichas',f0,'sem toque disponível',bloq,'| nova passagem',f1,'| com álibi aberto:',e.etapa,e.pts);await p.close()}
 {const p=await b.newPage();await p.goto(url);await p.evaluate(()=>(localStorage.clear(),localStorage.setItem('fisiologia-curso-v1','bach')));await p.reload();
  const v=await p.evaluate(()=>{const S=window.__s,est=Object.keys(window.SABOTAGEM.estacoes),err=[];S.variantes.forEach(c=>{if(c.prova.indexOf(c.culpado)<0)err.push(c.id+' prova sem culpado');Object.keys(c.leituras).concat(c.prova,[c.culpado]).forEach(k=>{if(est.indexOf(k)<0)err.push(c.id+' estação '+k)});if(c.virada.certa>=c.virada.ops.length)err.push(c.id+' virada')});
   const seq=S.casos.map((g,i)=>{const o=[];for(let n=0;n<6;n++)o.push(S.variante(i,n).vid);return o});return {err,seq:seq.map(o=>new Set(o).size),primeira:seq.map(o=>o[0])}});
  console.log('variantes: erros de dados',JSON.stringify(v.err),'| variantes distintas por gaveta em 6 partidas',v.seq.join(' '),'| 1ª partida',v.primeira.join(' '),'| repetidas na 1ª volta',v.primeira.length-new Set(v.primeira).size);await p.close()}
 console.log('estouros',est,'botões <44px',peq,'telas mais altas que a janela',JSON.stringify([...alt].filter(x=>!x.endsWith('>568'))),'| em 568:',[...alt].filter(x=>x.endsWith('>568')).length,'| erros',erros.length,erros.slice(0,3));await b.close()})();
