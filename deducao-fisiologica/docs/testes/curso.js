const pp=require('puppeteer-core');const fs=require('fs');
const exe=['/usr/bin/chromium','/usr/bin/chromium-browser','/usr/bin/google-chrome','/opt/google/chrome/chrome'].find(p=>fs.existsSync(p));
(async()=>{const b=await pp.launch({executablePath:exe,args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});const er=[];
 for(const g of ['sabotagem-calcio/index.html','golpe-tres-pulsos/index.html','sobe-ou-cai/coracao/index.html','sobe-ou-cai/respiracao/index.html','olho-na-figura/membrana/index.html','deducao-fisiologica/sangue/index.html','deducao-fisiologica/transporte-membrana/index.html']){
  const p=await b.newPage();await p.setViewport({width:390,height:740,deviceScaleFactor:2,isMobile:true});p.on('pageerror',e=>er.push(g+' '+e));await p.goto('file:///home/claude/lab-ra/'+g);await p.evaluate(()=>localStorage.clear());await p.reload();
  const d1=await p.evaluate(()=>{const d=document.getElementById('curso-dlg');return !!(d&&d.open)});
  await p.evaluate(()=>document.querySelector('#curso-dlg [data-c="lic"]').click());await new Promise(r=>setTimeout(r,200));
  const r=await p.evaluate(()=>({dlg:!!document.getElementById('curso-dlg'),chip:(document.querySelector('.curso-chip')||{}).textContent,papel:(document.querySelector('.capa .papel')||{}).textContent,man:[...document.querySelectorAll('dialog')].filter(d=>d.open).length,cur:localStorage.getItem('fisiologia-curso-v1'),est:document.documentElement.scrollWidth>innerWidth}));
  console.log(g.split('/').slice(0,2).join('/'),'| pergunta na 1ª vez',d1,'| depois',r.cur,r.chip,'| manual aberto',r.man,'| estouro',r.est,'|',(r.papel||'').slice(0,70));
  if(g.startsWith('sobe-ou-cai/coracao')){await p.evaluate(()=>{const d=[...document.querySelectorAll('dialog')].find(d=>d.open);if(d)d.close()});await p.screenshot({path:'/tmp/curso-capa.png'});await p.evaluate(()=>document.querySelector('.curso-chip').click());await new Promise(r=>setTimeout(r,150));await p.screenshot({path:'/tmp/curso-dlg.png'})}
  await p.close()}
 console.log('erros',er.length,er.slice(0,3));await b.close()})();
