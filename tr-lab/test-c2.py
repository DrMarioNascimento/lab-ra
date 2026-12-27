# Verificação técnica C2 (guia de escalas 1.2): dez sessões simuladas, dez pontos por sessão.
# Uso: python test-c2.py [url]   (padrão: http://localhost:8772/tr-lab/index.html, servido por `python -m http.server 8772` na raiz do repositório)
# Respostas sintéticas com relógio virtual: não mede latência de tela, toque, som ou vibração.
import sys,json,random,statistics
from playwright.sync_api import sync_playwright
URL=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8772/tr-lab/index.html'
CHROME='/usr/bin/google-chrome'
SESSOES=[('TRS','fixed',2,320,568,'certo'),('TRS','fixed',2,390,844,'lento'),('TRS','adaptive',2,430,932,'certo'),('TRD','fixed',2,320,568,'certo'),('TRD','fixed',2,390,844,'erra'),
 ('TRE','fixed',2,430,932,'certo'),('TRE','fixed',4,320,568,'erra'),('CPT','fixed',2,390,844,'certo'),('TRS','fixed',2,430,932,'erra'),('TRE','fixed',4,390,844,'lento')]
NOMES=['1 ação visível em cada tela','2 sem rolagem lateral','3 controles com 44 px','4 salvo e pendente distinguíveis','5 nada é registrado antes de começar a avaliação','6 recarregar preserva a sessão salva','7 resultado legível e igual aos dados','8 um registro por tentativa, sem erro de página','9 histórico e exportação acessíveis depois','10 valores coerentes e sessões isoladas']
def sessao(br,n,cfg):
    tipo,proto,esc,W,H,perfil=cfg;rnd=random.Random(1000+n);ctx=br.new_context(viewport={'width':W,'height':H},is_mobile=True,has_touch=True);page=ctx.new_page();erros=[];page.on('pageerror',lambda e:erros.append(str(e)))
    page.goto(URL);page.wait_for_function('window.TRLocal');page.clock.install();P={i:True for i in range(1,11)};obs=[]
    def falha(i,t):
        P[i]=False;obs.append(f'{i}: {t}')
    larg=lambda onde:(page.evaluate('document.documentElement.scrollWidth<=innerWidth') or falha(2,'rolagem lateral em '+onde))
    def visivel(sel,onde):
        b=page.locator(sel).first
        if not b.is_visible():return falha(1,f'{sel} não aparece em {onde}')
        b.scroll_into_view_if_needed();q=b.bounding_box()
        if q['x']<-1 or q['x']+q['width']>W+1:falha(1,f'{sel} fora da tela em {onde}')
        if min(q['width'],q['height'])<43.5:falha(3,f'{sel} com {q["width"]:.0f}×{q["height"]:.0f} px em {onde}')
    def conduz(alvo,dobra=False):
        for _ in range(4000):
            st=page.evaluate('({screen,phase,expected:current?.trial?.expected,rt:t0===null?null:performance.now()-t0,recorded:current?.recorded,n:session?.blocks?.[blockIndex]?.records?.length??0})')
            if st['screen']==alvo:return
            if st['screen']!='test':raise AssertionError(st)
            if st['phase']=='active' and not st['recorded']:
                rt={'certo':250,'lento':420+rnd.randint(-60,60),'erra':300+rnd.randint(-40,40)}[perfil];e=st['expected'];falhou=perfil=='erra' and (rnd.random()<.2 or st['n'] in(1,4))
                if e is not None and not (falhou and tipo in('TRS','CPT')):
                    k=(e+1)%esc if falhou and tipo=='TRE' else e
                    if st['rt']<rt:page.clock.run_for(max(1,round(rt-st['rt'])))
                    page.evaluate('([k,rt])=>response(k,t0+rt)',[k,rt])
                    if dobra:page.evaluate('([k,rt])=>response(k,t0+rt+30)',[k,rt])
                elif e is None and falhou:
                    page.clock.run_for(300);page.evaluate('()=>response(0,t0+300)')
            page.clock.run_for(400)
        raise AssertionError('limite de passos')
    # configuração
    page.locator(f'[data-type={tipo}]').click()
    if tipo!='CPT':
        page.locator(f'[data-protocol={proto}]').click();page.locator('[data-p=isolada]').click()
        if tipo=='TRE':page.locator('#choices').select_option(str(esc))
        if proto=='fixed':page.locator('#fixed').select_option('10')
    else:page.locator('#cptDuration').select_option('60')
    nome=f'C2-{n:02d}';page.locator('#participant').fill(nome);salva=n%2==0
    if salva:page.locator('#saveOption').check()
    visivel('#prepare','configuração');larg('configuração');page.locator('#prepare').click()
    visivel('#start','preparação');larg('preparação');page.locator('#readyPosition').check();page.locator('#start').click()
    visivel('#train','instrução');larg('instrução')
    # 5: tocar antes de começar não registra nada
    page.evaluate('()=>{try{response(0,performance.now())}catch(e){}}')
    if page.evaluate('session?.blocks?.[blockIndex]?.records?.length??0')!=0:falha(5,'registro antes do começo')
    page.locator('#train').click();conduz('intro');visivel('#evalStart','instrução, depois do treino')
    if page.evaluate('session?.blocks?.[blockIndex]?.records?.length??0')!=0:falha(5,'o treino entrou nos registros da avaliação')
    page.locator('#evalStart').click();page.clock.run_for(50)
    for sel in page.evaluate('[...document.querySelectorAll("[data-response]")].filter(e=>e.offsetParent).map(e=>`[data-response="${e.dataset.response}"]`)'):visivel(sel,'teste')
    visivel('#pause','teste');larg('teste');conduz('report',dobra=True)
    rep=page.evaluate('TRLocal.getReport()');r=rep['blocks'][0]['records'];espera={'TRS':10,'TRD':20,'TRE':10*esc,'CPT':60}[tipo]
    if proto=='fixed' and len(r)!=espera:falha(8,f'{len(r)} registros, esperados {espera}')
    if len({x['id'] for x in r})!=len(r):falha(8,'registro repetido')
    visivel('#report','relatório');visivel('#homeReport','relatório');visivel('#saveReport','relatório')
    for tab in ['evolution','stats','compare','data','overview']:
        visivel(f'[data-tab={tab}]','relatório');page.locator(f'[data-tab={tab}]').click();larg('relatório, aba '+tab)
        if not page.locator('#tab-'+tab).is_visible():falha(1,'aba '+tab+' não abre')
    # 7: a mediana mostrada é a dos dados
    ac=[x['rt'] for x in r if x['outcome']=='hit'];txt=page.locator('#tab-overview').inner_text()
    if ac:
        med=statistics.median(ac)
        if not any(str(v) in txt.replace('.','').replace(',','.') for v in {round(med),int(med),int(med)+1,round(med,1)}):falha(7,f'mediana {med} não aparece no resumo')
    if page.evaluate('Math.min(...[...document.querySelectorAll("#tab-overview *")].filter(e=>e.children.length===0&&e.textContent.trim()).map(e=>parseFloat(getComputedStyle(e).fontSize)))')<12:falha(7,'letra menor que 12 px no resumo')
    # 4: salvo e pendente
    msg=page.locator('#reportMsg').inner_text().strip()
    if salva:
        if not msg.startswith('Sessão salva'):falha(4,'salvamento automático sem aviso: "'+msg+'"')
    else:
        if not msg or msg.startswith('Sessão salva'):falha(4,'sessão não salva sem aviso de pendência: "'+msg+'"')
        if page.evaluate('(id)=>JSON.parse(localStorage.getItem(Object.keys(localStorage)[0])||"[]").some(s=>s.id===id)',rep['id']):falha(4,'gravou sem pedir')
        page.locator('#saveReport').click()
        if not page.locator('#reportMsg').inner_text().startswith('Sessão salva'):falha(4,'salvar não confirma')
    # 10: coerência
    if any(x['outcome']=='hit' and not(100<=x['rt']<=1500) for x in r):falha(10,'TR fora da janela')
    if perfil=='certo' and any(x['outcome'] not in('hit','correct_rejection') for x in r):falha(10,'respostas certas classificadas como erro')
    if perfil=='erra' and all(x['outcome'] in('hit','correct_rejection') for x in r):falha(10,'erros não classificados')
    chave=page.evaluate('Object.keys(localStorage).find(k=>{try{return Array.isArray(JSON.parse(localStorage.getItem(k)))}catch(e){return false}})');antes=page.evaluate('([k,id])=>JSON.stringify(JSON.parse(localStorage.getItem(k)).find(s=>s.id===id))',[chave,rep['id']])
    # 9: histórico e exportação
    if 'session_id' not in page.evaluate('exportCsv(TRLocal.getReport())'):falha(9,'CSV sem cabeçalho')
    page.locator('#homeReport').click();visivel('#historyBtn','início');page.locator('#historyBtn').click()
    if nome not in page.locator('#historyList').inner_text():falha(9,'sessão não aparece no histórico')
    # 6: recarrega
    page.reload();page.wait_for_function('window.TRLocal');page.locator('#historyBtn').click()
    if nome not in page.locator('#historyList').inner_text():falha(6,'sessão sumiu depois de recarregar')
    else:
        page.locator('[data-open="0"]').click();r2=page.evaluate('TRLocal.getReport()')
        if r2['id']!=rep['id'] or len(r2['blocks'][0]['records'])!=len(r):falha(6,'sessão reaberta diferente')
        larg('relatório reaberto');page.locator('#homeReport').click()
    # 10: segunda sessão curta no mesmo navegador não mexe na primeira
    page.clock.install();page.locator('[data-type=TRS]').click();page.locator('[data-protocol=fixed]').click();page.locator('#fixed').select_option('10');page.locator('#participant').fill(nome+'-b');page.locator('#saveOption').check();page.locator('#prepare').click();page.locator('#readyPosition').check();page.locator('#start').click();page.locator('#train').click();perfil='certo';tipo='TRS';conduz('intro');page.locator('#evalStart').click();conduz('report')
    depois=page.evaluate('([k,id])=>JSON.stringify(JSON.parse(localStorage.getItem(k)).find(s=>s.id===id))',[chave,rep['id']])
    if antes!=depois:falha(10,'a segunda sessão alterou a primeira')
    if erros:falha(8,'erro de página: '+erros[0][:80])
    ctx.close();return P,obs,rep['id']
with sync_playwright() as p:
    br=p.chromium.launch(executable_path=CHROME,headless=True,args=['--no-sandbox','--disable-dev-shm-usage']);tot=[];ids=set();soma={i:0 for i in range(1,11)}
    for n,cfg in enumerate(SESSOES,1):
        try:P,obs,i=sessao(br,n,cfg)
        except Exception as e:P={k:False for k in range(1,11)};obs=['sessão interrompida: '+str(e)[:160]];i=None
        nota=sum(P.values());tot.append(nota);ids.add(i)
        for k in P:soma[k]+=P[k]
        print(f'sessão {n:2d} {cfg[0]:3s} {cfg[1]:8s} {cfg[3]}×{cfg[4]} {cfg[5]:6s}: {nota}/10',' · '.join(obs))
    if len(ids)!=len(SESSOES):print('ATENÇÃO: identificadores de sessão repetidos')
    print('\npor ponto (sessões que passaram, de 10):');[print(f'  {NOMES[k-1]}: {soma[k]}') for k in soma]
    m=sum(tot)/len(tot);print(f'\nmédia C2: {m:.2f}/10',' PASSA (acima de 9)' if m>9 and len(ids)==len(SESSOES) else ' NÃO PASSA');br.close();sys.exit(0 if m>9 else 1)
