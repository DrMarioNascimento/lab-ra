import base64,io
from playwright.sync_api import sync_playwright
from PIL import Image,ImageChops
M='/tmp/mini/';O='/home/claude/lab/mini/';W='/tmp/wt/'
def grava(I,n):
  I=I.convert('RGB');s=min(I.size);x=(I.width-s)//2;y=(I.height-s)//2;I.crop((x,y,x+s,y+s)).resize((240,240),Image.LANCZOS).save(O+n+'.webp',quality=84)
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader']);q=b.new_page();q.on('pageerror',lambda e:print(e));q.goto('file:///home/claude/lab/p.html')
  for n in q.evaluate('NOMES'):grava(Image.open(io.BytesIO(base64.b64decode(q.evaluate('n=>FAZ(n)',n).split(',')[1]))),n)
  b.close()
def corta(n,f,x0,y0,x1,y1):I=Image.open(f).convert('RGB');w,h=I.size;grava(I.crop((int(x0*w),int(y0*h),int(x1*w),int(y1*h))),n)
corta('potencial',M+'potencial.png',.17,.02,.80,1);corta('starling',M+'starling.png',.08,.12,.92,.82);corta('juncao',M+'juncao.png',.1,.05,.93,.95);corta('sarcomero',M+'sarcomero.png',.22,.02,.74,.9);corta('biceps',M+'biceps.png',.1,.1,.85,1);corta('osso',M+'osso.png',.1,.03,.9,.95);corta('coracao',M+'coracao.png',.28,.2,.72,.82);corta('retorno',M+'retorno.png',.25,.12,.75,.9);corta('pleura',M+'pleura.png',.33,.2,.75,.82)
corta('celula',W+'biblioteca/fisiologia/celula/visualizador/celula-nova-poster.webp',0,0,1,1)
corta('o2',M+'o2.png',.60,.27,.98,.65);corta('loop',M+'loop.png',.34,.07,.66,.39);corta('casa-mesa',M+'casamesa.png',.1,.25,.94,.95);corta('casa-impostor',M+'casaimp.png',.36,.55,.74,.93);corta('carro-impostor',M+'carroimp.png',.14,.12,.84,.80);corta('eco',M+'eco.png',.18,.08,.92,.82);corta('bonde',M+'bonde.png',.08,.22,.92,.83);corta('caravana',M+'caravana.webp',.2,0,.8,1)
