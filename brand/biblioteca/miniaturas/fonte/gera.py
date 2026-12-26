import re,html
A=open('/home/claude/pub/bancadas_ant.html',encoding='utf8').read()
M='brand/biblioteca/miniaturas/'
def m(n):return M+n+'.webp'
# item: id, nome, texto, imagem, link, selos, extras
def item(i,nome,txt,img,href,selos=(),extras=(),fit=False):
  s=''.join(f'<i class="s {k}">{t}</i>' for k,t in selos)
  c=f'<img src="{img}" alt="" width="72" height="72" loading="lazy"{" class=fit" if fit else ""}><span class="tx"><b>{nome}</b><span>{txt}</span>{"<em>"+s+"</em>" if s else ""}</span>'
  cab=f'<a class="it" href="{href}">{c}<span class="ir" aria-hidden="true">›</span></a>' if href else f'<div class="it parado">{c}</div>'
  ex='<p class="ex">'+''.join(f'<a href="{u}">{t}</a>' for t,u in extras)+'</p>' if extras else ''
  return f'<div class="item"{f" id={chr(34)}{i}{chr(34)}" if i else ""}>{cab}{ex}</div>'
SOLO=('solo','Solo');SALA=('sala','Sala 🔒');SL=('sala','Sala');RA=('ra','3D e RA');PR=('pr','Protótipo');BR=('pr','Em breve')
def grupo(i,num,tit,sub,cor,partes,ancoras=()):
  T=[x for _,L in partes for x in L];im=re.findall(r'<img src="([^"]+)"',''.join(T))
  v=''.join(f'<img src="{u}" alt="" width="34" height="34" loading="lazy">' for u in im[:4])+(f'<u>+{len(im)-4}</u>' if len(im)>4 else '')
  corpo=''.join((f'<h4>{t}</h4>' if t else '')+'<div class="gr">'+''.join(L)+'</div>' for t,L in partes)
  an=''.join(f'<span id="{a}"></span>' for a in ancoras)
  return f'<details class="un" id="{i}" style="--c:{cor}">{an}<summary><span class="n">{num}</span><span class="t"><b>{tit}</b><small>{sub}</small></span><span class="v" aria-hidden="true">{v}</span></summary>{corpo}</details>'
F='biblioteca/fisiologia/';N='fisiologia-na-mira/'
mira=lambda k,n,t:item(k,n,t,N+k+'/marca.webp',N+k+'/',[SOLO])
U=[
grupo('unidade-1','1','Fisiologia celular','Membrana, transporte e potenciais','#B49BFF',[
 ('Jogos',[item('ion-race','Íon Race','Seja uma partícula, leia a membrana e escolha o destino.','ion-race/ion.svg','ion-race/',[SALA],fit=True),mira('sinapse','Fogo cruzado','Some as sinapses até o limiar e faça o atleta saltar.')]),
 ('Modelos 3D',[item('','Célula viva','Organelas, membrana e travessias.',m('celula'),F+'celula/',[RA]),item('','Do neurônio ao impulso','O potencial de ação passo a passo.',m('potencial'),F+'potencial-membrana/',[RA]),item('','Forças de Starling','A água entre o capilar e o tecido.',m('starling'),F+'starling/',[RA])])]),
grupo('unidade-2','2','Músculo e movimento','Placa motora, contração e força','#FF9F57',[
 ('Jogos',[item('chaveamento-muscular','Chaveamento Muscular','Equipes, chave e repescagem: pense junto, decida por você.','chaveamento-muscular/marca.svg','chaveamento-muscular/',[SALA],fit=True),item('rio-da-forca','Rio da Força','Abasteça a fibra certa com o combustível certo.','rio-da-forca/marca.webp','rio-da-forca/',[SOLO],[('Ver os jogos Fisiologia na Mira','fisiologia-na-mira/')])]),
 ('Modelos 3D',[item('','Do nervo à força','A junção neuromuscular de perto.',m('juncao'),F+'juncao-neuromuscular/',[RA]),item('','Do músculo ao sarcômero','Cinco níveis, do músculo ao filamento.',m('sarcomero'),F+'musculo-sarcomero/',[RA]),item('','Bíceps braquial','Origens, inserções e ventres.',m('biceps'),F+'biceps-braquial/',[RA])])]),
grupo('unidade-3','3','Sistema ósseo','Matriz, minerais, carga e remodelação','#5ED9A6',[
 ('Jogos',[item('osteon','OSTEON — Construa o Osso','Dois modos: Construtor, para cooperar, e Arena, para disputar.',m('osteon'),'construa-o-osso/',[SALA]),item('osso-em-acao','Osso em ação','Corridas de 1 minuto: cor, forma e leitura do osso.','osso-em-acao/marca.webp','osso-em-acao/',[SOLO])]),
 ('Modelos 3D',[item('','Viagem ao osso vivo','Do osso inteiro ao osteoclasto.',m('osso'),F+'osso-vivo/',[RA])])]),
grupo('unidade-4','4','Sangue e coração','Hemostasia, pressão, fluxo e débito','#FF7478',[
 ('Jogos',[item('var-coracao','VAR do Coração','Defenda a jogada sobre pressão, fluxo ou débito.','var-coracao/marca.svg','var-coracao/',[SALA],fit=True),mira('pulso','Precisão cardíaca','Marque o ritmo certo para cada trecho da corrida.'),mira('ruptura','Operação Ruptura','Plaquetas e fibrina: feche o vaso a tempo.')]),
 ('Modelos 3D',[item('','Coração em ação','Valvas, câmaras e ciclo cardíaco.',m('coracao'),F+'coracao/',[RA]),item('','A coluna de sangue','Retorno venoso, valvas e gravidade.',m('retorno'),F+'retorno-venoso/',[RA]),item('','ECG','Aprofundamento: um coração, doze perspectivas.',m('ecg'),'eletrocardiografia/?v=graus-20261119')])]),
grupo('unidade-5','5','Sistema respiratório','Ventilação, hematose e transporte de gases','#63B8FF',[
 ('Jogos',[item('var-folego','VAR do Fôlego','Julgue ventilação, hematose e transporte de gases.','var-folego/marca.svg','var-folego/',[SALA],fit=True),mira('hematose','Missão Hematose','Leve o ar ao alvéolo que mais precisa.'),item('','A Viagem do Oxigênio','Do ar aos tecidos, no seu ritmo.',m('o2'),'viagem-o2/')]),
 ('Modelos 3D',[item('','O espaço pleural','Camadas, pressões e ventilação.',m('pleura'),F+'pleura/',[RA])])]),
grupo('unidade-7','7','Linfático e defesa','Fagocitose, anticorpos e inflamação','#D4E157',[
 ('Jogos',[item('fisio-arena','Fisio Arena','Seja um neutrófilo: capture, marque e proteja o tecido.','fisio-arena/marca.webp','fisio-arena/',[SOLO,('pr','Novo')]),mira('imune','Zona de invasão','Escolha a célula de defesa certa para cada invasor.')])]),
grupo('fisiologia-integrada','∞','Fisiologia integrada','O corpo inteiro: rotina, exercício e adaptação','#3FE0C8',[
 ('Jogos e simulações',[
  item('mosaico-alostase','Mosaico Alostase','Cortisol, glicemia e sono ao longo do dia e da semana.','mosaico-alostase/jogo/icones/dia.jpg','mosaico-alostase/',[SOLO,SL]),
  item('lastro','Mosaico Homeodinâmico','Campanhas de 28 a 365 dias: a vida acontece, o corpo registra.',m('lastro'),'mosaico-lastro/',[SOLO,PR],[('Proposta','mosaico-lastro/proposta.html'),('Versão antiga individual','mosaico-lastro/legacy.html'),('Versão antiga em equipes','mosaico-lastro/legacy-teams.html')]),
  item('limiar','Alostase','Uma noite, um corpo e escolhas que se conectam.',m('alostase'),'limiar/',[SOLO],[('Arquivos e documentação','alostase-arquivos/#alostase')]),
  item('deriva-fisiologico','DERIVA Fisiológico','Caravana entre oásis: esforço, calor e hidratação.',m('caravana'),'https://deriva-caravana-entre-oasis.mariocnascimento.chatgpt.site/?edicao=travessia',[SOLO,PR]),
  item('tr-lab','TR Lab','Meça o seu tempo de reação: visual, auditivo e tátil.',m('trlab'),'tr-lab/',[SOLO,PR]),
  item('sistemas-em-corrida','Sistemas em Corrida','Oito sistemas, um atleta, uma meta coletiva.',m('sistemas'),None,[SL,BR])])],['gamificacao-em-fisiologia']),
grupo('avaliacao-fisiologia','✓','Recuperação','Avaliação 1 · Unidades 1 e 2','#7de1d0',[
 ('',[item('recuperacao-fisiologia','Recuperação de Fisiologia','Quatro investigações: prever, medir e interpretar.',m('recuperacao'),'recuperacao-fisiologia/',[('pr','Proposta')],[('Experimentar a demonstração','recuperacao-fisiologia/#demonstracao')])])])]
# Dragon Games: capítulos aproveitados da página atual, sem reescrever
def caps(tit):
  i=A.index('<h3>'+tit);b=A[i:A.index('</section>',i)]
  L=re.findall(r'<li><a href="([^"]+)">(.*?) <span',b);assert L,tit
  return '<ol class="cap">'+''.join(f'<li><a href="{u}">{t}</a></li>' for u,t in L)+'</ol>'
def historia(i,tit,sub,cor,img,L):
  g=grupo(i,'','%s'%tit,sub,cor,[]);g=g.replace('<span class="n"></span>',f'<img class="n" src="{img}" alt="" width="60" height="60" loading="lazy">').replace('<span class="v" aria-hidden="true"></span>','')
  return g.replace('</details>',''.join(f'<h4>{t}</h4>{c}' for t,c in L)+'</details>')
D=[item('loop','Mosaico Loop','A mesma noite no museu. O museu recomeça. Você não.',m('loop'),'mosaico-loop/',[SOLO,SL],[('Museu em 3D e RA','mosaico-loop/museu/'),('Documento de projeto','https://github.com/DrMarioNascimento/lab-ra/blob/main/mosaico-loop/GDD.md')]),
historia('casa-da-costa','A Casa da Costa','A Mesa e O Impostor · 12 peças','#9fb6c9',m('casa-mesa'),[('A Mesa',caps('A Casa da Costa — A Mesa')),('O Impostor',caps('A Casa da Costa — O Impostor'))]),
historia('carro-forte','A Manhã do Carro-Forte','A Mesa e O Impostor · 12 peças','#e8b45a',m('carro-impostor'),[('A Mesa',caps('A Manhã do Carro-Forte — A Mesa')),('O Impostor',caps('A Manhã do Carro-Forte — O Impostor'))]),
historia('eco-do-amanha','O Eco do Amanhã','VestChip · 10 peças','#5fd0e8',m('eco'),[('O Impostor',caps('O Eco do Amanhã — VestChip'))])]
E_=[item('','Dilema do Bonde','A maquete para observar, decidir e discutir.',m('bonde'),'dilema-bonde-3d/',[RA],[('Abrir em realidade aumentada','dilema-bonde-3d/ar/')]),
item('limiar-etica','Limiar Ético','Um dia de decisões no trabalho, na escola ou no projeto do bairro.',m('limiaretica'),'limiar-etica/um-dia/',[SOLO]),
item('mosaico-vila','Mosaico Vila','A turma vira uma vila: uma mata, um caixa e uma regra para votar.','mosaico-vila/assets/icones/app-mosaico-vila.webp','mosaico-vila/',[SL,PR],fit=True),
item('deriva','Deriva','Jornada ética entre ilhas: um barco, papéis e dilemas.','deriva/assets/icones/app-deriva.webp','deriva/',[SL],[('Simulador','deriva/simulador/'),('Jornada entre ilhas, versão nova (solo)','deriva-jornada/')],fit=True),
item('angulos','Ângulos','Uma cena, diferentes pontos de vista. Pausado até a cena 3D ficar no padrão.',m('angulos'),'angulos/',[('pr','Congelado')],[('Simulador','angulos/simulador/')])]
CSS='''.apresentacao h1{margin:4px 0 6px}.intro{margin:8px auto;font-size:15px}.emblemas{max-width:560px;margin:14px auto 20px}
.ir-para{position:sticky;top:0;z-index:5;display:grid;grid-template-columns:repeat(3,1fr);gap:10px;max-width:760px;margin:0 auto 22px;padding:10px 0;background:linear-gradient(#050a0cf5 80%,#050a0c00)}
.ir-para a{display:grid;place-items:center;min-height:50px;padding:6px 4px;border-radius:15px;font-weight:800;text-align:center;line-height:1.1;color:#fff;background:linear-gradient(180deg,color-mix(in srgb,var(--c) 78%,#fff),var(--c) 45%,color-mix(in srgb,var(--c) 70%,#000));box-shadow:inset 0 2px 1px #ffffff70,0 5px 0 color-mix(in srgb,var(--c) 45%,#000),0 10px 18px #0007;text-shadow:0 1px 2px #0008}.ir-para a:active{transform:translateY(4px);box-shadow:inset 0 2px 3px #0005,0 1px 0 color-mix(in srgb,var(--c) 45%,#000)}
.cards{grid-template-columns:minmax(0,1fr);max-width:900px;margin:auto}.card{padding:22px;scroll-margin-top:76px;border-top:4px solid var(--c)!important;background:linear-gradient(150deg,#ffffff10,transparent 36%),linear-gradient(145deg,color-mix(in srgb,var(--c) 17%,#0b1216),#080d11 78%);box-shadow:inset 0 1px 0 #ffffff24,0 7px 0 #030706,0 24px 45px #0006}.card h2{margin:0 0 4px}.card>.resumo{margin:0 0 16px;font-size:15px}
.un{--b:color-mix(in srgb,var(--c) 45%,#1c2a30);border:1px solid var(--b);border-radius:18px;margin-top:14px;background:linear-gradient(180deg,#ffffff12,#ffffff04);box-shadow:inset 0 1px 0 #ffffff26,0 5px 0 #03070699,0 10px 18px #0005;scroll-margin-top:84px}.un summary{list-style:none;display:flex;align-items:center;gap:13px;padding:11px 13px;cursor:pointer;min-height:64px;border-radius:18px}.un summary::-webkit-details-marker{display:none}.un summary:focus-visible{outline:2px solid #f5c518;outline-offset:3px}.un summary::after{content:"›";font-size:28px;line-height:1;color:var(--c);transition:transform .2s;margin-left:auto}.un[open] summary::after{transform:rotate(90deg)}
.n{flex:0 0 auto;width:48px;height:48px;border-radius:15px;display:grid;place-items:center;font-size:23px;font-weight:900;color:#0b1418;background:radial-gradient(circle at 34% 24%,#fff,var(--c) 52%,color-mix(in srgb,var(--c) 58%,#000));box-shadow:inset 0 -4px 6px #0004,0 4px 0 color-mix(in srgb,var(--c) 40%,#000),0 7px 10px #0006}img.n{width:60px;height:60px;object-fit:cover}
.t{min-width:0}.t b{display:block;font-size:18px;line-height:1.2}.t small{display:block;color:#a9bbb4;font-size:13px;line-height:1.3;margin-top:2px}.v{display:flex;margin-left:auto;align-items:center}.v img{width:34px;height:34px;border-radius:10px;object-fit:cover;margin-left:-8px;border:2px solid #111c21;background:#16242b}.v u{margin-left:5px;text-decoration:none;font-size:13px;font-weight:800;color:var(--c)}.v+*{margin-left:0}.un .v~*{margin-left:8px}
.un h4{margin:4px 15px 0;font-size:13px;letter-spacing:.06em;color:var(--c)}.gr{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;padding:9px 13px 16px}.gr.solta{padding:0!important}.item{scroll-margin-top:96px;min-width:0}
.it{display:flex;align-items:center;gap:12px;height:100%;padding:9px 11px 9px 9px;border-radius:16px;border:1px solid #ffffff24;background:linear-gradient(180deg,#ffffff1f,#ffffff08);box-shadow:inset 0 1px 0 #ffffff30,0 5px 0 #020608cc,0 9px 15px #0005;transition:transform .12s,box-shadow .12s}.item:has(.ex) .it{height:auto}a.it:active{transform:translateY(4px);box-shadow:inset 0 2px 4px #0006,0 1px 0 #020608}@media(hover:hover){a.it:hover{filter:brightness(1.18)}}.it.parado{opacity:.72}.it img{flex:0 0 auto;width:72px;height:72px;border-radius:14px;object-fit:cover;box-shadow:0 3px 7px #0008;background:#0d1c26}.it img.fit{object-fit:contain;padding:5px}
.tx{min-width:0;flex:1}.tx b{display:block;font-size:16px;line-height:1.18;color:#fff}.tx>span{display:block;font-size:13.5px;line-height:1.3;color:#b9c8c1;margin-top:2px}.tx em{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px}.s{font-style:normal;font-size:12px;font-weight:800;line-height:1;padding:4px 8px;border-radius:8px;color:#0a1418}.s.solo{background:#8df0b4}.s.sala{background:#cdb4ff}.s.ra{background:#8fd8ff}.s.pr{background:#ffd27a}.ir{font-size:25px;color:#ffffff80}
.ex{display:flex;flex-wrap:wrap;gap:8px;margin:11px 2px 4px}.ex a{font-size:13px;min-height:40px;display:inline-flex;align-items:center;padding:4px 12px;border-radius:11px;border:1px solid #ffffff2e;background:#ffffff10}
.cap{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;padding:9px 13px 16px!important}.cap a{display:flex;align-items:center;min-height:46px;height:100%;padding:7px 13px;border:1px solid #ffffff22;border-radius:13px;background:linear-gradient(180deg,#ffffff1a,#ffffff06);box-shadow:inset 0 1px 0 #ffffff28,0 4px 0 #020608bb;line-height:1.25}.cap a:active{transform:translateY(3px);box-shadow:none}.alvo .it{outline:3px solid #f5c518;outline-offset:3px}
@media(max-width:700px){main{padding:18px 13px}.card{padding:17px 13px}.gr,.cap{grid-template-columns:minmax(0,1fr)}.v img:nth-of-type(n+3){display:none}.v u{display:none}.emblemas{max-width:330px}.un summary{gap:11px;padding:10px 11px}.gr,.cap{padding-left:10px!important;padding-right:10px!important}}@media(prefers-reduced-motion:reduce){.it,.un summary::after{transition:none}}'''
JS='''(()=>{const jogos={sinapse:1,pulso:1,hematose:1,ruptura:1,imune:1};function vai(){let h=decodeURIComponent(location.hash.slice(1));const de=(document.referrer.match(/fisiologia-na-mira\\/(\\w+)\\//)||[])[1];if(h==='rio-da-forca'&&jogos[de])h=de;const e=h&&document.getElementById(h);if(!e)return;for(let d=e;d;d=d.parentElement)if(d.tagName==='DETAILS')d.open=true;document.querySelectorAll('.alvo').forEach(x=>x.classList.remove('alvo'));if(e.classList.contains('item'))e.classList.add('alvo');requestAnimationFrame(()=>e.scrollIntoView({block:e.classList.contains('item')?'center':'start'}))}addEventListener('hashchange',vai);vai()})()'''
emb=A[A.index('<div class="emblemas"'):A.index('<div class="cards"')]
cab=A[:A.index('<style>')]+'<style>'+CSS+'</style></head>'+A[A.index('<body>'):A.index('<div class="emblemas"')]
fim=A[A.index('<footer>'):]
fim=fim.replace('</body>','<script>'+JS+'</script></body>')
nav='<nav class="ir-para" aria-label="Áreas da biblioteca"><a href="#dragon" style="--c:#c8643f">Dragon Games</a><a href="#fisiologia" style="--c:#1f9c89">Fisiologia</a><a href="#etica" style="--c:#7a5bd0">Ética</a></nav>'
corpo=f'''<div class="cards"><article id="dragon" class="card" style="--c:#d17f5e"><h2>Dragon Games</h2><p class="resumo">Mistérios, histórias e maquetes para investigar.</p><div class="gr solta">{D[0]}</div>{''.join(D[1:])}</article>
<article id="fisiologia" class="card" style="--c:#58b6a5"><span id="fisiologia-por-unidade"></span><h2>Fisiologia</h2><p class="resumo">Jogos e modelos na ordem das unidades. Toque na unidade para abrir.</p>{''.join(U)}</article>
<article id="etica" class="card" style="--c:#9a7be6"><h2>Ética</h2><p class="resumo">Situações para decidir, comparar e discutir.</p><div class="gr solta">{''.join(E_)}</div></article></div>'''
S=cab+emb+nav+corpo+fim
S=S.replace('<span id="fisiologia-por-unidade"></span>','<span id="fisiologia-por-unidade"></span><span id="fisiologia-na-mira"></span><span id="lastro-arquivado"></span>')
open('bancadas.html','w',encoding='utf8').write(S)
# nada pode sumir
a=set(re.findall(r'href="([^"]+)"',A));b=set(re.findall(r'href="([^"]+)"',S));print('links perdidos:',sorted(a-b))
ia=set(re.findall(r'\bid="([^"]+)"',A));ib=re.findall(r'\bid="([^"]+)"',S);print('ids perdidos:',sorted(x for x in ia-set(ib) if not x.endswith('-titulo') and not x.endswith('-acesso')),'repetidos:',[x for x in set(ib) if ib.count(x)>1]);print(len(A),len(S))
import os
for u in set(re.findall(r'src="([^"]+)"',S)):
  if not u.startswith(M) and not u.startswith('fisio-arena') and not os.path.exists('/tmp/wt/'+u):print('falta',u)
  if u.startswith(M) and not os.path.exists('mini/'+u[len(M):]):print('falta',u)
