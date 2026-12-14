from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).parent
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
    errors=[]
    context=browser.new_context(viewport={'width':390,'height':844},device_scale_factor=1,is_mobile=True,has_touch=True,accept_downloads=True)
    page=context.new_page();page.on('pageerror',lambda err:errors.append(str(err)))
    page.set_content((ROOT/'index.html').read_text().replace('<head>','<head><script>const mem=new Map();Object.defineProperty(window,\"localStorage\",{value:{getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,String(v)),removeItem:k=>mem.delete(k)}});</script>')); page.locator('#demoBtn').click();page.wait_for_timeout(100)
    page.screenshot(path=str(ROOT/'preview-report.png'))
    assert page.locator('#report').is_visible();assert 'DADOS SIMULADOS' in page.locator('#reportKind').inner_text();assert page.locator('#saveReport').is_disabled()
    for tab in ['evolution','stats','compare','data','overview']:
        page.locator(f'[data-tab={tab}]').click();assert page.locator('#tab-'+tab).is_visible();assert page.locator('.tabpage.show').count()==1
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    assert page.locator('#report').bounding_box()['height']<=844
    assert 'session_id' in page.evaluate('exportCsv(TRLocal.getReport())')
    print('PASS relatório sintético, cinco abas, largura mobile, exportação CSV')
    page.locator('#homeReport').click();page.locator('[data-protocol=fixed]').click();page.locator('#fixed').select_option('10');page.locator('#saveOption').check();page.locator('#participant').fill('QA-01');page.locator('#prepare').click();page.locator('#readyPosition').check();page.locator('#start').click();page.clock.install();page.locator('#train').click();
    def advance_to_state(target,limit=400):
        for i in range(limit):
            if page.evaluate('TRLocal.getStatus().screen')==target:return
            if page.evaluate('TRLocal.getStatus().phase')=='active':
                page.clock.run_for(220);page.locator('[data-response="0"]').dispatch_event('pointerdown',{'button':0,'isPrimary':True,'pointerType':'touch','pointerId':1})
            page.clock.run_for(300)
        raise AssertionError(f'Não chegou a {target}: '+str(page.evaluate('TRLocal.getStatus()')))
    advance_to_state('intro');assert page.locator('#evalStart').is_visible();page.locator('#evalStart').click();
    # Force one omission and press during the closed phase, to confirm there is only one primary outcome.
    for i in range(100):
        if page.evaluate('TRLocal.getStatus().phase')=='active':break
        page.clock.run_for(100)
    page.clock.run_for(1510);page.locator('[data-response="0"]').dispatch_event('pointerdown',{'button':0,'isPrimary':True,'pointerType':'touch','pointerId':1});page.clock.run_for(400)
    advance_to_state('report');s=page.evaluate('TRLocal.getReport()');r=s['blocks'][0]['records'];print('records:',len(r),[x['outcome'] for x in r]);assert len(r)==10;assert len({x['id'] for x in r})==10;assert r[0]['outcome']=='omission';assert sum(x['outcome']=='hit' for x in r)>=8;assert page.locator('#reportMsg').inner_text().startswith('Sessão salva');
    page.locator('#homeReport').click();page.locator('#historyBtn').click();assert 'QA-01' in page.locator('#historyList').inner_text();page.locator('[data-open="0"]').click();assert page.evaluate('TRLocal.getReport().id')==s['id'];print('PASS fluxo completo TRS, treino, omissão + toque tardio, unicidade, histórico')
    # Pause during evaluation, preserving interrupted trial and allowing partial results.
    page.locator('#homeReport').click();page.locator('#prepare').click();page.locator('#readyPosition').check();page.locator('#start').click();page.locator('#train').click();advance_to_state('intro');page.locator('#evalStart').click();page.clock.run_for(800);page.locator('#pause').click();assert page.locator('#paused').is_visible();page.locator('#stop').click();s=page.evaluate('TRLocal.getReport()');assert s['status']=='interrompida';assert s['blocks'][0]['records'][0]['outcome']=='interrupted';print('PASS pausa e relatório parcial')
    assert not errors,errors
    browser.close()
