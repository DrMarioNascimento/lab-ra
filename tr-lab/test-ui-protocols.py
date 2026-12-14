from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).parent
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
    ctx=br.new_context(viewport={'width':360,'height':740},is_mobile=True,has_touch=True)
    page=ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    # UI exercises in a synthetic environment. No real sensory hardware.
    page.set_content((ROOT/'index.html').read_text().replace('<head>','<head><script>const mem=new Map();Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,String(v))}});</script>'))
    page.clock.install()
    def drive(target,max_steps=2000):
        for _ in range(max_steps):
            st=page.evaluate('({screen,phase,expected:current?.trial?.expected,rt:t0===null?null:performance.now()-t0,recorded:current?.recorded})')
            if st['screen']==target:return
            if st['screen']!='test':raise AssertionError(st)
            if st['phase']=='active' and not st['recorded'] and st['expected'] is not None:
                if st['rt']<250:page.clock.run_for(max(1,round(250-st['rt'])))
                page.evaluate('(k)=>response(k,t0+250)',st['expected'])
            page.clock.run_for(400)
        raise AssertionError('Limite virtual atingido '+str(st))
    def begin(t,proto='fixed',choices=2):
        page.locator('[data-type='+t+']').click()
        if t!='CPT':
            page.locator('[data-protocol='+proto+']').click()
            page.locator('[data-p=isolada]').click()
            if t=='TRE':page.locator('#choices').select_option(str(choices))
            if proto=='fixed':page.locator('#fixed').select_option('10')
        else:page.locator('#cptDuration').select_option('60')
        page.locator('#prepare').click();page.locator('#readyPosition').check();page.locator('#start').click();page.locator('#train').click();drive('intro');page.locator('#evalStart').click();drive('report');return page.evaluate('TRLocal.getReport()')
    s=begin('TRD');r=s['blocks'][0]['records'];assert len(r)==20;assert sum(x['outcome']=='correct_rejection' for x in r)==10;assert sum(x['outcome']=='hit' for x in r)==10;print('PASS TRD (simulado): acertos e contenções corretas')
    page.locator('#homeReport').click();s=begin('TRE',choices=4);r=s['blocks'][0]['records'];assert len(r)==40;assert len({x['response'] for x in r})==4;assert all(x['outcome']=='hit' for x in r);print('PASS TRE (simulado): 4 alternativas e 40 registros')
    page.locator('#homeReport').click();s=begin('TRS','adaptive');r=s['blocks'][0]['records'];assert s['blocks'][0]['endReason']=='precisao';assert len(r)==20;print('PASS adaptativo (simulado): encerra em 20 respostas consistentes')
    page.locator('#homeReport').click();s=begin('CPT');r=s['blocks'][0]['records'];assert len(r)==60;assert sum(x['outcome']=='hit' for x in r)==12;assert sum(x['outcome']=='correct_rejection' for x in r)==48;gaps=[b['commandAt']-a['commandAt'] for a,b in zip(r,r[1:])];assert max(gaps)-min(gaps)<30;print('PASS CPT (simulado): 12 alvos, 48 não alvos, cadência simulada')
    assert not errors,errors
    for tab in ['evolution','stats','compare','data','overview']:
        page.locator('[data-tab='+tab+']').click();assert page.locator('#tab-'+tab).is_visible();assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    print('PASS abas no viewport 360×740')
    br.close()
