const pp=require('puppeteer-core');const fs=require('fs');
const url='file:///home/claude/lab-ra/golpe-tres-pulsos/index.html';
const exe=['/usr/bin/chromium','/usr/bin/chromium-browser','/usr/bin/google-chrome','/opt/google/chrome/chrome'].find(p=>fs.existsSync(p));
(async()=>{const b=await pp.launch({executablePath:exe,args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});const erros=[];let est=0,peq=0,alt=new Set();
 const cl=(p,s)=>p.evaluate(s=>{const e=document.querySelector(s);if(!e)throw new Error('sem '+s);e.dispatchEvent(new MouseEvent('click',{bubbles:true}))},s);
 async function mede(p,rot,vh){const r=await p.evaluate(()=>{const w=innerWidth;let o=document.documentElement.scrollWidth>w?1:0,s=0;document.querySelectorAll('button,a').forEach(e=>{const q=e.getBoundingClientRect();if(q.width&&(q.height<44||q.width<44))s++;if(q.right>w+1||q.left<-1)o++});return {o,s,h:document.documentElement.scrollHeight}});est+=r.o;peq+=r.s;if(rot&&r.h>vh)alt.add(rot+':'+r.h+'>'+vh)}
 // soluções por força bruta
 for(const [w,h] of [[320,568],[390,664],[430,740]]){const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2,isMobile:true});p.on('pageerror',e=>erros.push(String(e)));
  await p.goto(url);await p.evaluate(()=>localStorage.clear());await p.reload();const man=await p.evaluate(()=>document.getElementById('dlg').open);await cl(p,'[data-a="fecha"]');await mede(p);
  await p.evaluate(()=>{window.__g.rapido=true});const sols=await p.evaluate(()=>window.__g.casos.map(c=>{const r=[];for(const un of (c.rec?[1,2]:[1]))for(let a=1;a<=11;a++)for(let d=a+1;d<=12;d++){if(c.fixo&&c.fixo.p2!=null&&a!==c.fixo.p2)continue;if(window.__g.tudo(c,[0,a,d],un))r.push([a,d,un])}return r}));
  if(w===320)console.log('soluções por caso:',sols.map(s=>s.length).join(' '),'| exemplos',sols.map(s=>s[0]&&s[0].join('-')).join(' '));
  const res=[];
  for(let i=0;i<sols.length;i++){await cl(p,'[data-a="abre"][data-i="'+i+'"]');await mede(p,'boato',h);let e=await p.evaluate(()=>window.__g.estado());await cl(p,'[data-a="op"][data-i="'+e.certa+'"]');await cl(p,'[data-a="vai"]');await mede(p,'bancada',h);
   await cl(p,'[data-a="dispara"]');const falhou=!(await p.evaluate(()=>window.__g.estado().abriu));
   const [a,d,un]=sols[i][0];if(un>1)await cl(p,'[data-a="rec"]');
   for(let k=0;k<30;k++){e=await p.evaluate(()=>window.__g.estado());if(e.ps[1]===a&&e.ps[2]===d)break;if(e.ps[2]<d)await cl(p,'[data-a="mais"][data-k="2"]');else if(e.ps[1]>a)await cl(p,'[data-a="menos"][data-k="1"]');else if(e.ps[1]<a)await cl(p,'[data-a="mais"][data-k="1"]');else if(e.ps[2]>d)await cl(p,'[data-a="menos"][data-k="2"]')}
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
 {const p=await b.newPage();await p.setViewport({width:390,height:664,isMobile:true});await p.goto(url);await p.evaluate(()=>localStorage.clear());await p.reload();await cl(p,'[data-a="fecha"]');await p.evaluate(()=>{window.__g.rapido=true});
  await cl(p,'[data-a="abre"][data-i="0"]');await cl(p,'[data-a="op"][data-i="0"]');await cl(p,'[data-a="vai"]');await cl(p,'[data-a="menos"][data-k="2"]').catch(()=>{});
  for(let k=0;k<12;k++){const e=await p.evaluate(()=>window.__g.estado());if(e.ps[2]>2)await cl(p,'[data-a="menos"][data-k="'+(e.ps[1]>1?1:2)+'"]')}
  await cl(p,'[data-a="dispara"]');await cl(p,'[data-a="selo"]');const v=[];for(const et of ['selo','virada']){const e=await p.evaluate(()=>window.__g.estado());await cl(p,'[data-a="op"][data-i="'+((e.certa+1)%3)+'"]');await cl(p,'[data-a="cert"][data-k="2"]');v.push((await p.evaluate(()=>window.__g.estado())).vidas);await cl(p,'[data-a="segue"]')}
  const f=await p.evaluate(()=>({et:window.__g.estado().etapa,r:window.__g.P.casos.g1,trancado:document.querySelectorAll('.fase.tr').length}));console.log('errando com certeza: vidas',v.join(','),'fim',JSON.stringify(f));await p.close()}
 console.log('estouros',est,'botões <44px',peq,'telas mais altas que a janela',JSON.stringify([...alt].filter(x=>!x.endsWith('>568'))),'| em 568:',[...alt].filter(x=>x.endsWith('>568')).length,'| erros',erros.length,erros.slice(0,3));await b.close()})();
