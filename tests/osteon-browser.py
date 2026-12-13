"""OSTEON: browser smoke test, entirely local. No Firebase or real participant data."""
import pathlib, threading, http.server, functools
from playwright.sync_api import sync_playwright

ROOT=pathlib.Path(__file__).resolve().parents[1]
OUT=ROOT/"osteon-test-artifacts"
OUT.mkdir(exist_ok=True)
server=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=str(ROOT)))
threading.Thread(target=server.serve_forever,daemon=True).start()
BASE=f"http://127.0.0.1:{server.server_port}/construa-o-osso-v2/"
errors=[]
def page(ctx,w,h):
    p=ctx.new_page()
    p.set_viewport_size({"width":w,"height":h})
    p.on("pageerror", lambda err: errors.append(str(err)))
    return p
def fit(p,label):
    assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),f"Horizontal overflow: {label}"
    p.screenshot(path=str(OUT/f"{label}.png"),full_page=True,animations="disabled")
def action(p,key,tail=""):
    p.locator(f'[data-do="{key}"]{tail}').first.click()
def state(p,condition):
    p.wait_for_function("window.OSTEON_UI && ("+condition+")",timeout=12000)
def select_plan(p,mobile=False):
    state(p,"OSTEON_UI.state.pv && OSTEON_UI.state.pv.phase==='planning'")
    v=p.evaluate("OSTEON_UI.state.pv")
    if mobile: action(p,"tab",'[data-tab="cards"]')
    for i,r in enumerate(v["roles"]):
        if mobile and len(v["roles"])>1: action(p,"roleFocus",f'[data-focus="{i}"]')
        p.locator(f'[data-do="chooseAction"][data-role="{r}"]').first.click()
    if mobile: action(p,"tab",'[data-tab="board"]')
    if v["representative"]:
        p.locator('.quick-tray [data-piece="composite"]').click()
        p.locator('.zone-chip[data-zone="diafise"]').click()
        assert p.locator(".planned-piece").count()==1
    if mobile: action(p,"tab",'[data-tab="evidence"]')
    p.locator('[data-do="answer"][data-answer="3"]').click()
    p.locator("#submitPlan").click()
with sync_playwright() as pw:
    browser=pw.chromium.launch(headless=True,args=["--no-sandbox"])
    for w,h in [(320,700),(390,844),(430,932),(1440,900)]:
        ctx=browser.new_context()
        p=page(ctx,w,h)
        p.goto(BASE+"?ensaio=1&modo=construtor")
        p.locator("#soloFormat").select_option("lab1")
        fit(p,f"entrada-{w}")
        action(p,"solo")
        state(p,"OSTEON_UI.state.solo && OSTEON_UI.state.solo.total===1")
        fit(p,f"construtor-tabuleiro-{w}")
        if w<=600:
            action(p,"tab",'[data-tab="cards"]')
            fit(p,f"construtor-cartas-{w}")
        select_plan(p,w<=600)
        state(p,"OSTEON_UI.state.solo.phase==='review'")
        fit(p,f"construtor-resolucao-{w}")
        action(p,"soloAdvance")
        state(p,"OSTEON_UI.state.solo.phase==='finished'")
        fit(p,f"construtor-final-{w}")
        ctx.close()
    ctx=browser.new_context()
    host=page(ctx,1440,900)
    host.goto(BASE+"?ensaio=1&modo=arena")
    action(host,"login")
    host.locator("#format").select_option("t3")
    host.locator("#roundSeconds").select_option("45")
    host.locator("#competitive").check()
    fit(host,"arena-configuracao")
    action(host,"create")
    state(host,"!!OSTEON_UI.state.code")
    code=host.evaluate("OSTEON_UI.state.code")
    students=[]
    for i in range(6):
        p=page(ctx,390,844)
        p.goto(BASE+f"?ensaio=1&sala={code}")
        p.locator("#nick").fill(f"Teste {i+1}")
        p.locator("#joinForm button[type=submit]").click()
        state(p,"!!OSTEON_UI.state.pv")
        students.append(p)
    host.wait_for_function("Object.keys(OSTEON_UI.state.host.players).length===6")
    fit(host,"arena-lobby")
    action(host,"sort")
    state(host,"OSTEON_UI.state.host.teams.length===2")
    action(host,"begin")
    state(host,"OSTEON_UI.state.host.phase==='planning'")
    action(host,"pause")
    state(host,"OSTEON_UI.state.host.paused")
    action(host,"addTime")
    action(host,"pause")
    state(host,"!OSTEON_UI.state.host.paused")
    tv=page(ctx,1440,900)
    tv.goto(BASE+f"?ensaio=1&telao={code}")
    state(tv,"!!OSTEON_UI.state.pub")
    fit(tv,"arena-telao")
    for r in range(3):
        for p in students:
            state(p,f"OSTEON_UI.state.pv && OSTEON_UI.state.pv.round==={r} && !OSTEON_UI.state.pv.paused")
            select_plan(p,True)
        host.wait_for_function("OSTEON_UI.state.host.teams.every(t=>Osteon.readyCount(t,OSTEON_UI.state.host).ready)",timeout=20000)
        if r==0: fit(students[0],"arena-plano-mobile")
        action(host,"resolve")
        state(host,"OSTEON_UI.state.host.phase==='review'")
        action(host,"advance")
    state(host,"OSTEON_UI.state.host.phase==='finished'")
    fit(host,"arena-final")
    state(tv,"OSTEON_UI.state.pub.phase==='finished'")
    fit(tv,"arena-telao-final")
    assert not errors,errors
    ctx.close();browser.close()
print("OK: 4 larguras, Construtor completo, Arena 6 alunos em 2 equipes, 3 missões, pausa/retomada, projeção e finalização. Ensaio local; não valida Firebase.")
