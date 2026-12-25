# pela tela, com o dedo rolando ao soltar: verde -> captura?
import re
from playwright.sync_api import sync_playwright
INI=re.search(r'INI="""(.*?)"""',open('testa.py').read(),re.S).group(1)
import sys
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
  for arq in sys.argv[1:]:
    q=b.new_context(viewport={'width':844,'height':390},has_touch=True).new_page();q.on('pageerror',lambda e:print('ERRO',e));q.route('**/*google*',lambda r:r.abort());q.add_init_script(INI);q.goto('file://'+arq);q.wait_for_function('window.CENA',timeout=60000);q.add_script_tag(path='/tmp/botui.js');q.evaluate("window.VI=null;CENA.desenha=(s,dt,o)=>{VI=o};0")
    print(arq,q.evaluate("""()=>{const r=BOT.rng(4);let n=0,ok=0,oc=0,okoc=0;for(let f=1;f<=3;f++)for(let k=0;k<6;k++){API.comeca(f,k%2);anda(3300);const e=document.getElementById('bmira'),B=e.getBoundingClientRect(),P=(t,x,y)=>e.dispatchEvent(new PointerEvent(t,{pointerId:9,clientX:B.x+B.width/2+x,clientY:B.y+B.height/2+y,bubbles:true}));const Q=(a,m)=>[Math.cos(a)*m,Math.sin(a)*m*.766];let g=0;while(API.modo==='jogo'&&g++<900){const L=S.bac.filter(b=>!b.res&&!MOTOR.lisa(b)).sort((a,b)=>Math.hypot(a.x-S.x,a.y-S.y)-Math.hypot(b.x-S.x,b.y-S.y)),t=L[0];if(!t){anda(100);continue}if(S.M.uso&&S.uso<2)S.uso=6;const d=Math.hypot(t.x-S.x,t.y-S.y),a=Math.atan2(t.y-S.y,t.x-S.x);API.cmd('m',d>2?Math.cos(a):0,d>2?Math.sin(a):0);if(S.carga<1||S.esq<0){anda(100);continue}
      if(MOTOR.raio(S,a).alvo===t){P('pointerdown',0,0);P('pointermove',...Q(a,40));anda(70);if(MOTOR.raio(S,a).alvo&&S.carga>0){const ocup=!!S.cap;anda(40+r()*90);const a2=a+(r()-.5)*.35;P('pointermove',...Q(a2,34+r()*10));P('pointerup',...Q(a2,30));let w=0;while(!t.res&&w++<(ocup?30:4))anda(34);n++;oc+=ocup;if(t.res){ok++;okoc+=ocup}}else P('pointercancel',0,0)}else anda(66)}}return{verdes:n,capturou:+(ok/n*100).toFixed(0)+'%',comCelulaOcupada:oc,dessasCapturou:okoc}}"""))
  b.close()
