import sys
from playwright.sync_api import sync_playwright
INI="""window.__n=0;window.__f=[];window.requestAnimationFrame=f=>(__f.push(f),__f.length);window.anda=ms=>{for(let t=0;t<ms;t+=1000/30){__n+=1000/30;const L=__f;__f=[];for(const f of L)f(__n)}}"""
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
  for w,h in((844,390),(568,320),(390,844)):
    q=b.new_context(viewport={'width':w,'height':h},has_touch=True).new_page();er=[];q.on('pageerror',lambda e:er.append(str(e)));q.route('**/*google*',lambda r:r.abort());q.add_init_script(INI)
    q.goto('file:///home/claude/arena/index.html');q.wait_for_function('window.CENA',timeout=60000);q.add_script_tag(path='/tmp/botui.js');q.evaluate("window.DES=CENA.desenha;CENA.desenha=()=>{}")
    R=q.evaluate("""async()=>{const out=[],$=i=>document.getElementById(i),v=e=>!$(e).hidden;
     out.push('travas '+[...$('fs').children].map(b=>b.disabled).join());
     for(let f=1;f<=3;f++){let ok=0;for(let k=0;k<8&&!ok;k++){API.comeca(f,k%2);anda(3300);const r=BOT.rng(k*31+f),m={};let n=0;while(API.modo==='jogo'&&n++<5400){BOT.age(S,BOT.P.mediano,r,m);anda(30)}
       await new Promise(r=>setTimeout(r,900));const re=MOTOR.refaz(f,k%2,API.log);out.push([f,'C',S.C,'P',S.P,'hom',S.hom,'pts',MOTOR.pontos(S),S.venceu,'refeito igual',re.C===S.C&&re.hom===S.hom&&re.erros===S.erros,'fim',v('fim'),API.modo].join(' '));ok=S.venceu;if(S.quedas.length&&!window.RV){window.RV=1;$('fv').click();anda(4000);out.push('rever '+API.modo);let c=0;while(API.modo==='rever'&&c++<40)anda(1000);out.push('volta '+API.modo+' '+v('fim'))}}}
     $('fm').click();out.push('travas '+[...$('fs').children].map(b=>b.disabled).join());
     // cancelar mira, perder foco no meio da mira, girar
     API.comeca(1,0);anda(3300);const e=$('bmira'),B=e.getBoundingClientRect(),P=(t,x,y)=>e.dispatchEvent(new PointerEvent(t,{pointerId:9,clientX:B.x+B.width/2+x,clientY:B.y+B.height/2+y,bubbles:true}));const c0=S.carga;
     P('pointerdown',0,0);P('pointermove',40,0);anda(100);P('pointermove',2,0);P('pointerup',2,0);anda(100);out.push('cancelou '+(S.carga===c0));
     P('pointerdown',0,0);P('pointermove',40,0);window.dispatchEvent(new Event('blur'));P('pointerup',40,0);out.push('foco: '+API.modo+' sem tiro '+(S.carga===c0));$('pc').click();anda(100);out.push(API.modo+' '+S.carga);
     P('pointerdown',0,0);P('pointermove',40,0);P('pointercancel',40,0);anda(60);out.push('toque interrompido sem tiro '+(S.carga===c0));
     // regra 20/4
     const s=MOTOR.novo(1);s.C=20;s.P=4;s.hom=100-48;out.push('20/4 -> '+s.hom+' '+MOTOR.pontos(s)+' vence '+(s.hom>=MOTOR.META_H));
     // sobreposicao de botoes e barra
     API.comeca(3,0);anda(3400);const N=['bmov','bmira','besp','besq','bsin','btel','bpausa','hv','hh','ht','hc','bsom'].map(i=>[i,$(i).getBoundingClientRect()]);for(let i=0;i<N.length;i++){const r=N[i][1];if(r.x<-1||r.y<-1||r.right>innerWidth+1||r.bottom>innerHeight+1)out.push('fora '+N[i][0]);for(let j=i+1;j<N.length;j++){const o=N[j][1],cx=a=>a.x+a.width/2,cy=a=>a.y+a.height/2;const red=i<7&&j<7?Math.hypot(cx(r)-cx(o),cy(r)-cy(o))<(r.width+o.width)/2-1:(r.x<o.right-1&&o.x<r.right-1&&r.y<o.bottom-1&&o.y<r.bottom-1);if(red)out.push('sobre '+N[i][0]+' '+N[j][0])}}
     out.push('min '+Math.min(...N.slice(0,5).map(n=>Math.round(n[1].width))));
     // treino inteiro
     API.treina();anda(200);const mk=(a)=>{const g=innerHeight>innerWidth,x=Math.cos(a)*40,y=Math.sin(a)*40*.766;P('pointerdown',0,0);g?P('pointermove',-y,x):P('pointermove',x,y);anda(60)};let n=0;while(API.modo==='treino'&&n++<900){const t=S.bac.filter(b=>!b.res).sort((a,b)=>(a.L-a.d)-(b.L-b.d))[0],txt=$('m').textContent;if(!t||S.cap){anda(60);continue}const a=Math.atan2(t.y-S.y,t.x-S.x);if(/cancelar/.test(txt)){mk(a);P('pointermove',0,0);P('pointerup',0,0);anda(60);continue}const L=MOTOR.livre(S,t);if(L&&Math.hypot(t.x-S.x,t.y-S.y)<3.6){API.cmd('m',0,0);mk(a);P('pointerup',0,0)}else{const by=!L&&S.x<15.6?(S.y>4.2?[0,-1]:[1,0]):[Math.cos(a),Math.sin(a)];API.cmd('m',...by);anda(120)}anda(60)}out.push('treino '+API.modo+' passos '+n+' '+$('m').textContent);return out}""")
    print('##',w,h,'erros',er);print('\n'.join(R));sys.stdout.flush()
  b.close()
