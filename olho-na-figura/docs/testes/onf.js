// node soc.js <coracao|respiracao>
const pp=require('puppeteer-core');const fs=require('fs');
const dir=process.argv[2];const url='file:///home/claude/lab-ra/olho-na-figura/'+dir+'/index.html';
const exe=['/usr/bin/chromium','/usr/bin/chromium-browser','/usr/bin/google-chrome','/opt/google/chrome/chrome'].find(p=>fs.existsSync(p))||process.env.CHROME;
(async()=>{
 const b=await pp.launch({executablePath:exe,args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
 const erros=[];let est=0,peq=0,alt=[];
 async function mede(p,rot,vh){const r=await p.evaluate(()=>{const w=innerWidth;let o=document.documentElement.scrollWidth>w?1:0;let s=0;document.querySelectorAll('button,a').forEach(e=>{const q=e.getBoundingClientRect();if(q.width&&(q.height<44||q.width<44))s++;if(q.right>w+1||q.left<-1)o++});return {o,s,h:document.documentElement.scrollHeight}});est+=r.o;peq+=r.s;if(rot&&r.h>vh)alt.push(rot+':'+r.h+'>'+vh)}
 const clica=(p,sel)=>p.evaluate(s=>{const e=document.querySelector(s);if(!e)throw new Error('sem '+s);e.dispatchEvent(new MouseEvent('click',{bubbles:true}))},sel);
 async function fase(p,n,perfil,vh){
   await clica(p,'[data-a="joga"][data-n="'+n+'"]');
   for(;;){const e=await p.evaluate(()=>window.__onf.estado());if(!e||e.etapa==='fim')break;
     if(e.etapa==='dir'){await mede(p,perfil==='perfeito'?'dir':null,vh);let d=e.certa[0],k=2;const zs=await p.evaluate(()=>[...document.querySelectorAll('.fig .z')].map(g=>g.getAttribute('data-z')));const erradas=zs.filter(x=>!e.certa.includes(x));
       if(perfil==='mediano'){if(Math.random()>0.8)d=erradas[Math.floor(Math.random()*erradas.length)];k=Math.random()<0.5?1:Math.random()<0.5?2:0}
       if(perfil==='naosabe'){d=zs[Math.floor(Math.random()*zs.length)];k=Math.floor(Math.random()*3)}
       await clica(p,'[data-z="'+d+'"]');await mede(p,perfil==='perfeito'?'cert':null,vh);await clica(p,'[data-a="cert"][data-k="'+k+'"]');await mede(p,perfil==='perfeito'?'fb':null,vh)}
     else if(e.etapa==='fb'){const mc=await p.evaluate(()=>window.__onf.motCerta());if(mc!=null){await mede(p,perfil==='perfeito'?'mot':null,vh);await clica(p,'[data-a="mot"][data-i="'+(perfil==='perfeito'?mc:Math.random()<0.6?mc:1-mc)+'"]');await mede(p,perfil==='perfeito'?'fb2':null,vh)}await clica(p,'[data-a="segue"]')}
     else break}
   await mede(p);return await p.evaluate(n=>{const r=window.__onf.progresso().fases[n];return r||{}},n)}
 for(const [w,h] of [[320,568],[390,664],[430,740]]){
   const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2,isMobile:true,hasTouch:true});
   p.on('pageerror',e=>erros.push(String(e)));p.on('console',m=>{if(m.type()==='error'&&!/fonts|ERR_|net::/.test(m.text()))erros.push(m.text())});
   await p.goto(url);await p.evaluate(()=>(localStorage.clear(),localStorage.setItem('fisiologia-curso-v1','bach')));await p.reload();
   const man=await p.evaluate(()=>document.getElementById('dlg').open);await mede(p);await clica(p,'[data-a="fecha"]');await mede(p);
   let ok=[];for(let n=1;n<=4;n++){const r=await fase(p,n,'perfeito',h);ok.push((r.passou?'P':'x')+(r.limpa?'L':'-')+r.melhor);await clica(p,'[data-a="capa"]')}
   await p.reload();const dep=await p.evaluate(()=>({man:document.getElementById('dlg').open,f:Object.keys(window.__onf.progresso().fases).length,lib:document.querySelectorAll('.fase:not(.tr)').length}));
   console.log(dir,'largura',w,'manual abre na 1ª vez',man,'| perfeito',ok.join(' '),'| depois de recarregar: manual',dep.man,'fases salvas',dep.f,'liberadas',dep.lib);
   if(w===390){await clica(p,'[data-a="joga"][data-n="2"]');await p.screenshot({path:'/tmp/onf-'+dir+'-dir.png'});const e=await p.evaluate(()=>window.__onf.estado());await clica(p,'[data-z="'+e.certa[0]+'"]');await p.screenshot({path:'/tmp/onf-'+dir+'-cert.png'});await clica(p,'[data-a="cert"][data-k="2"]');await p.screenshot({path:'/tmp/onf-'+dir+'-fb.png'});await clica(p,'[data-a="capa"]');await p.screenshot({path:'/tmp/onf-'+dir+'-capa.png'})}
   await p.close()}
 // perfis
 for(const perfil of ['mediano','naosabe']){const p=await b.newPage();await p.setViewport({width:390,height:664,isMobile:true});p.on('pageerror',e=>erros.push(String(e)));await p.goto(url);
   const res=[0,0,0,0],N=60;
   for(let i=0;i<N;i++){await p.evaluate(()=>{(localStorage.clear(),localStorage.setItem('fisiologia-curso-v1','bach'))});await p.reload();await clica(p,'[data-a="fecha"]');
     for(let n=1;n<=4;n++){let passou=false;for(let t=0;t<2&&!passou;t++){const r=await fase(p,n,perfil,664);passou=!!r.passou;await clica(p,'[data-a="capa"]')}if(!passou)break;res[n-1]++}}
   console.log(dir,perfil,'conclui em até 2 tentativas (fases 1 a 4):',res.map(x=>Math.round(x/N*100)+'%').join(' '));await p.close()}
 // tempo esgotado
 {const p=await b.newPage();await p.setViewport({width:390,height:664,isMobile:true});await p.goto(url);await p.evaluate(()=>(localStorage.clear(),localStorage.setItem('fisiologia-curso-v1','bach')));await p.reload();await clica(p,'[data-a="fecha"]');await clica(p,'[data-a="joga"][data-n="4"]').catch(()=>{});const tr=await p.evaluate(()=>window.__onf.estado());
  await clica(p,'[data-a="joga"][data-n="1"]');await new Promise(r=>setTimeout(r,26800));const e=await p.evaluate(()=>({e:window.__onf.estado(),t:document.querySelector('.fb b')?.textContent}));console.log(dir,'fase trancada não abre:',tr===null,'| tempo esgotado:',e.e.etapa,JSON.stringify(e.t),'vidas',e.e.vidas);await p.close()}
 const zmin=await (async()=>{const p=await b.newPage();await p.setViewport({width:320,height:568,isMobile:true});await p.goto(url);let m=999;for(const f of ['A','B','C']){const r=await p.evaluate(f=>{const d=document.createElement('div');d.className='figura';d.style.width='296px';d.innerHTML=window.FIGURAS[f]();document.body.appendChild(d);const v=[...d.querySelectorAll('.hit')].map(h=>{const q=h.getBoundingClientRect();return Math.min(q.width,q.height)});d.remove();return Math.min(...v)},f);m=Math.min(m,r)}await p.close();return Math.round(m)})();console.log(dir,'menor zona tocável a 320 de largura:',zmin,'px');console.log(dir,'estouros',est,'botões <44px',peq,'telas mais altas que a janela',JSON.stringify([...new Set(alt)].filter(x=>!x.endsWith('>568'))),'erros',erros.length,erros.slice(0,3));
 await b.close()})();
