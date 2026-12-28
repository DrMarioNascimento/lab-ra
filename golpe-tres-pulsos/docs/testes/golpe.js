const pp=require('puppeteer-core');const fs=require('fs');
const url='file:///home/claude/lab-ra/golpe-tres-pulsos/index.html';
const exe=['/usr/bin/chromium','/usr/bin/chromium-browser','/usr/bin/google-chrome','/opt/google/chrome/chrome'].find(p=>fs.existsSync(p));
(async()=>{const b=await pp.launch({executablePath:exe,args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});const erros=[];let est=0,peq=0,alt=new Set();
 const cl=(p,s)=>p.evaluate(s=>{const e=document.querySelector(s);if(!e)throw new Error('sem '+s);e.dispatchEvent(new MouseEvent('click',{bubbles:true}))},s);
 async function mede(p,rot,vh){const r=await p.evaluate(()=>{const w=innerWidth;let o=document.documentElement.scrollWidth>w?1:0,s=0;document.querySelectorAll('button,a').forEach(e=>{const q=e.getBoundingClientRect();if(q.width&&(q.height<44||q.width<44))s++;if(q.right>w+1||q.left<-1)o++});return {o,s,h:document.documentElement.scrollHeight}});est+=r.o;peq+=r.s;if(rot&&r.h>vh)alt.add(rot+':'+r.h+'>'+vh)}
 // soluções por força bruta
 for(const [w,h] of [[320,568],[390,664],[430,740]]){const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2,isMobile:true});p.on('pageerror',e=>erros.push(String(e)));
  await p.goto(url);await p.evaluate(()=>(localStorage.clear(),localStorage.setItem('fisiologia-curso-v1','bach')));await p.reload();const man=await p.evaluate(()=>document.getElementById('dlg').open);await cl(p,'[data-a="fecha"]');await mede(p);
  await p.evaluate(()=>{window.__g.rapido=true});await p.evaluate(()=>{window.__sol=c=>{const r=[],o=c.off;for(const un of (c.rec?[1,2]:[1]))for(let a=o+1;a<=14;a++)for(let d=a+1;d<=15;d++){if(c.fixo&&c.fixo.p2!=null&&a!==c.fixo.p2)continue;if(window.__g.tudo(c,[o,a,d],un))r.push([a,d,un])}return r}});
  const vars=await p.evaluate(()=>window.__g.casos.map((c,i)=>{const o=[];for(let n=0;n<12;n++){const v=window.__g.variante(c,i,n);o.push({n:window.__sol(v).length,ini:window.__g.tudo(v,v.ini,1),off:v.off,tk:/\{m\d+\}/.test(JSON.stringify(v)),meta:v.metaTxt})}return o}));
  if(w===320){console.log('variações por cofre (12 partidas seguidas): soluções mín–máx',vars.map(v=>Math.min(...v.map(x=>x.n))+'–'+Math.max(...v.map(x=>x.n))).join(' '),'| sem solução',vars.flat().filter(x=>!x.n).length,'| começa resolvido',vars.flat().filter(x=>x.ini).length,'| marca sem trocar',vars.flat().filter(x=>x.tk).length,'| combinações distintas',vars.map(v=>new Set(v.map(x=>x.off+x.meta)).size).join(' '));console.log('  1ª partida começa na marca',vars.map(v=>v[0].off).join(' '),'| exemplo cofre 8:',vars[7].slice(0,3).map(x=>x.meta).join(' / '))}
  const sols=vars;
  const res=[];
  for(let i=0;i<sols.length;i++){await cl(p,'[data-a="abre"][data-i="'+i+'"]');await mede(p,'boato',h);let e=await p.evaluate(()=>window.__g.estado());await cl(p,'[data-a="op"][data-i="'+e.certa+'"]');await cl(p,'[data-a="vai"]');await mede(p,'bancada',h);
   await cl(p,'[data-a="dispara"]');const falhou=!(await p.evaluate(()=>window.__g.estado().abriu));
   const [a,d,un]=(await p.evaluate(()=>window.__sol(window.__g.atual())))[0];if(un>1)await cl(p,'[data-a="rec"]');
   for(let k=0;k<40;k++){e=await p.evaluate(()=>window.__g.estado());if(e.ps[1]===a&&e.ps[2]===d)break;if(e.ps[1]>a)await cl(p,'[data-a="menos"][data-k="1"]');else if(e.ps[2]<d)await cl(p,'[data-a="mais"][data-k="2"]');else if(e.ps[1]>a)await cl(p,'[data-a="menos"][data-k="1"]');else if(e.ps[1]<a)await cl(p,'[data-a="mais"][data-k="1"]');else if(e.ps[2]>d)await cl(p,'[data-a="menos"][data-k="2"]')}
   await cl(p,'[data-a="dispara"]');await mede(p,'aberto',h);e=await p.evaluate(()=>window.__g.estado());const abriu=e.abriu;await cl(p,'[data-a="selo"]');
   for(const et of ['selo','virada']){e=await p.evaluate(()=>window.__g.estado());await cl(p,'[data-a="op"][data-i="'+e.certa+'"]');await mede(p,et,h);await cl(p,'[data-a="cert"][data-k="2"]');await mede(p,et+'-fb',h);await cl(p,'[data-a="segue"]')}
   await mede(p,null,h);const r=await p.evaluate(i=>window.__g.P.casos[window.__g.casos[i].id],i);res.push((abriu?'A':'x')+(r&&r.fechado?'F':'x')+(r&&r.limpo?'L':'-')+(falhou?'':'!'));
   if(w===390&&i===2){await cl(p,'[data-a="abre"][data-i="2"]');e=await p.evaluate(()=>window.__g.estado());await cl(p,'[data-a="op"][data-i="0"]');await p.screenshot({path:'/tmp/golpe-boato.png'});await cl(p,'[data-a="vai"]');await cl(p,'[data-a="dispara"]');await cl(p,'[data-a="menos"][data-k="2"]');await p.screenshot({path:'/tmp/golpe-banc.png'})}
   await cl(p,'[data-a="capa"]')}
  await p.reload();const dep=await p.evaluate(()=>({man:document.getElementById('dlg').open,lib:document.querySelectorAll('.fase:not(.tr)').length}));
  console.log('largura',w,'manual 1ª vez',man,'| perfeito',res.join(' '),'| recarregou: manual',dep.man,'liberados',dep.lib);
  if(w===390){await p.screenshot({path:'/tmp/golpe-capa.png'})}
  await p.close()}
 // vidas: errar 3 vezes com certeza arquiva
 {const p=await b.newPage();await p.setViewport({width:390,height:664,isMobile:true});await p.goto(url);await p.evaluate(()=>(localStorage.clear(),localStorage.setItem('fisiologia-curso-v1','bach')));await p.reload();await cl(p,'[data-a="fecha"]');await p.evaluate(()=>{window.__g.rapido=true;window.__sol=c=>{const r=[],o=c.off;for(let a=o+1;a<=14;a++)for(let d=a+1;d<=15;d++)if(window.__g.tudo(c,[o,a,d],1))r.push([a,d,1]);return r}});
  await cl(p,'[data-a="abre"][data-i="0"]');await cl(p,'[data-a="op"][data-i="0"]');await cl(p,'[data-a="vai"]');
  const al=[];for(let k=0;k<5;k++){await cl(p,'[data-a="dispara"]');const e=await p.evaluate(()=>window.__g.estado());al.push(e.vidas+'/'+e.tent)}console.log('alarme: vidas/tentativa após cada disparo errado',al.join(' '));await mede(p,'alarme',664);
  {const [a,d]=(await p.evaluate(()=>window.__sol(window.__g.atual())))[0];for(let k=0;k<40;k++){const e=await p.evaluate(()=>window.__g.estado());if(e.ps[1]===a&&e.ps[2]===d)break;if(e.ps[1]>a)await cl(p,'[data-a="menos"][data-k="1"]');else if(e.ps[2]>d)await cl(p,'[data-a="menos"][data-k="2"]');else if(e.ps[2]<d)await cl(p,'[data-a="mais"][data-k="2"]');else await cl(p,'[data-a="mais"][data-k="1"]')}}
  await cl(p,'[data-a="dispara"]');await cl(p,'[data-a="selo"]');const v=[];for(const et of ['selo','virada']){const e=await p.evaluate(()=>window.__g.estado());await cl(p,'[data-a="op"][data-i="'+((e.certa+1)%3)+'"]');await cl(p,'[data-a="cert"][data-k="2"]');v.push((await p.evaluate(()=>window.__g.estado())).vidas);await cl(p,'[data-a="segue"]')}
  const f=await p.evaluate(()=>({et:window.__g.estado().etapa,r:window.__g.P.casos.g1,trancado:document.querySelectorAll('.fase.tr').length}));console.log('errando com certeza: vidas',v.join(','),'fim',JSON.stringify(f));await p.close()}
 console.log('estouros',est,'botões <44px',peq,'telas mais altas que a janela',JSON.stringify([...alt].filter(x=>!x.endsWith('>568'))),'| em 568:',[...alt].filter(x=>x.endsWith('>568')).length,'| erros',erros.length,erros.slice(0,3));await b.close()})();
