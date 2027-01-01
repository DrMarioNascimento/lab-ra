/* Algoritmo Vital · teste da tela em navegador (Chromium sem janela).
   Uso: NODE_PATH=<pasta com playwright>/node_modules node algoritmo-vital/docs/testes/tela.cjs [pasta das capturas]
   Cobre: fluxo inteiro, casos de borda, larguras de celular, alvos de toque e recarga. Não substitui iPhone de verdade. */
const http = require("http"), fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const raiz = path.join(__dirname, "..", "..", ".."), fotos = process.argv[2] || "";
const TIPO = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp" };
const REF = {   // planos de referência para a primeira variante de cada sala: [peça, rótulo do valor]
  folego: [["vc", "1,2 L"], ["fr", "16/min"], ["vc", "1,6 L"], ["fr", "20/min"], null],
  pressao: [["veno", "aperto 2"], ["fc", "100 bpm"], ["contr", "+30%"], ["veno", "aperto 3"], ["fc", "120 bpm"], null],
  calor: [["fc", "180 bpm"], ["pele", "aberta 2"], ["suor", "1,5 L/h"], ["agua", "600 mL"], ["agua", "400 mL"], null],
  sal: [["iso", "600 mL"], ["iso", "600 mL"], ["iso", "600 mL"], ["iso", "600 mL"], ["iso", "600 mL"], ["sal", "1,5 g"], ["iso", "600 mL"], null],
  altitude: [["vc", "0,8 L"], ["fr", "16/min"], ["vc", "1,2 L"], ["fr", "20/min"], ["fc", "140 bpm"], ["vc", "1,6 L"]],
  prova: [["fc", "140 bpm"], ["contr", "+30%"], ["fc", "160 bpm"], ["contr", "+45%"], ["fc", "180 bpm"], null, ["calma", "caminhar"], null]
};
const ORDEM = ["folego", "pressao", "calor", "sal", "altitude", "prova"];
let passou = 0, falhou = 0; const falhas = [];
function ok(c, nome) { if (c) passou++; else { falhou++; falhas.push(nome); console.log("  ✖ " + nome); } }

(async () => {
  const srv = http.createServer((q, a) => { let u = decodeURIComponent(q.url.split("?")[0]); if (u.endsWith("/")) u += "index.html"; fs.readFile(path.join(raiz, u), (e, d) => { if (e) { a.writeHead(404); a.end(); return; } a.writeHead(200, { "content-type": TIPO[path.extname(u)] || "application/octet-stream" }); a.end(d); }); });
  await new Promise(r => srv.listen(0, r));
  const url = "http://localhost:" + srv.address().port + "/algoritmo-vital/";
  const nav = await chromium.launch();

  async function abre(w, h, toque) {
    const ctx = await nav.newContext({ viewport: { width: w, height: h }, hasTouch: !!toque, isMobile: !!toque, deviceScaleFactor: 1 });
    const p = await ctx.newPage(); p.erros = [];
    p.on("pageerror", e => p.erros.push(e.message));
    await p.route("**/fonts.g*/**", r => r.abort());
    await p.goto(url); await p.waitForSelector("#app .topo");
    return p;
  }
  const foto = async (p, nome) => { if (fotos) await p.screenshot({ path: path.join(fotos, nome + ".png") }); };
  const larguraOk = p => p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
  const pequenos = p => p.evaluate(() => [...document.querySelectorAll("#app button, dialog[open] button, dialog[open] summary")].filter(b => { const r = b.getBoundingClientRect(); return r.width > 0 && r.height > 0 && (r.height < 43.5 || r.width < 43.5); }).map(b => (b.getAttribute("data-a") || b.className) + " " + Math.round(b.getBoundingClientRect().width) + "x" + Math.round(b.getBoundingClientRect().height)));
  const aviso = p => p.evaluate(() => document.getElementById("aviso").className === "on" ? document.getElementById("aviso").textContent : "");
  const estado = p => p.evaluate(() => JSON.parse(localStorage.getItem("algoritmo-vital-v1") || "{}"));
  async function poe(p, t, peca, rot) {          // toque na peça, toque no passo, + ou − até o valor
    await p.click('.bandeja [data-p="' + peca + '"]');
    await p.click('.passo[data-t="' + t + '"] [data-a="passo"], .passo[data-t="' + t + '"] [data-a="pegar"]');
    for (let k = 0; k < 12; k++) {
      const v = await p.textContent('.passo[data-t="' + t + '"] .vl'); if (v === rot) return true;
      const vals = await p.evaluate(x => AV_EXEC.PECAS[x].vals.map(AV_EXEC.PECAS[x].rot), peca), at = vals.indexOf(v), al = vals.indexOf(rot);
      await p.click('.passo[data-t="' + t + '"] [data-a="' + (al > at ? "mais" : "menos") + '"]');
    }
    return false;
  }
  async function monta(p, id) { await p.click('[data-a="limpa"]:not([disabled])').catch(() => { }); for (const [t, it] of REF[id].entries()) if (it) ok(await poe(p, t, it[0], it[1]), id + ": regula " + it[0] + " no passo " + (t + 1)); }
  async function roda(p) { await p.click('[data-a="roda"]'); await p.waitForSelector("dialog[open] .res", { timeout: 8000 }); }

  /* ---------- 1. Primeira entrada e caminho feliz, em três larguras de celular ---------- */
  for (const [w, h] of [[320, 568], [390, 844], [430, 932]]) {
    console.log("Celular " + w + " × " + h);
    const p = await abre(w, h, true), T = w + ": ";
    ok(await p.isVisible("dialog[open] .man"), T + "o manual abre na primeira entrada");
    ok((await p.locator("dialog[open] .man ol li").count()) === 3, T + "manual em três passos");
    ok((await pequenos(p)).length === 0, T + "manual sem botão pequeno " + (await pequenos(p)).join(", "));
    await foto(p, w + "-1-manual");
    await p.click('[data-a="entendi"]');
    ok(await p.isVisible("#curso-dlg"), T + "pergunta do curso depois do manual");
    await p.click('#curso-dlg [data-c="bach"]');
    ok(await p.isVisible(".papel") && /você vive o papel/.test(await p.textContent(".papel")), T + "papel do jogador na capa");
    ok((await p.locator(".porta").count()) === 6 && (await p.locator(".porta.tr").count()) === 5, T + "seis portas, cinco trancadas");
    ok(await larguraOk(p), T + "capa sem rolagem lateral"); ok((await pequenos(p)).length === 0, T + "capa sem botão pequeno " + (await pequenos(p)).join(", "));
    await foto(p, w + "-2-capa");
    await p.click('.porta[data-i="3"]', { force: true }); ok(/depois da anterior/.test(await aviso(p)), T + "porta trancada explica por quê");
    ok(!(await p.isVisible(".trilha")), T + "porta trancada não entra");
    await p.click('.porta[data-i="0"]'); await p.waitForSelector(".trilha");
    ok(await p.isVisible(".mao"), T + "o primeiro gesto é mostrado");
    ok(await larguraOk(p), T + "sala sem rolagem lateral"); ok((await pequenos(p)).length === 0, T + "sala sem botão pequeno " + (await pequenos(p)).join(", "));
    await foto(p, w + "-3-sala");
    // teste em branco: grátis
    await roda(p);
    ok(/Falhou no passo 1!/.test(await p.textContent("dialog h2")), T + "em branco falha no passo 1");
    ok(/^Sua decisão levou o gás carbônico/.test(await p.textContent("dialog .conseq")), T + "resultado conta a consequência");
    ok(/não gastou tentativa/.test(await p.textContent("dialog")), T + "teste em branco é grátis");
    ok((await pequenos(p)).length === 0, T + "resultado sem botão pequeno " + (await pequenos(p)).join(", "));
    await foto(p, w + "-4-falha");
    await p.click('dialog [data-a="fecha"]');
    ok((await estado(p)).salas.folego.tent === 0, T + "contador não andou no teste em branco");
    // toque: peça e passo; + e −; tirar
    await p.click('.bandeja [data-p="vc"]'); ok(/Quanto ar entra/.test(await p.textContent(".dica")), T + "a peça explica o que faz ao ser tocada");
    await p.click('.passo[data-t="0"] [data-a="passo"]');
    const rots = await p.evaluate(() => AV_EXEC.PECAS.vc.vals.map(AV_EXEC.PECAS.vc.rot));
    ok(rots.indexOf(await p.textContent('.passo[data-t="0"] .vl')) >= 0, T + "peça encaixada com um valor da lista");
    for (let k = 0; k < 6 && (await p.textContent('.passo[data-t="0"] .vl')) !== "0,8 L"; k++) await p.click('.passo[data-t="0"] [data-a="' + (rots.indexOf(await p.textContent('.passo[data-t="0"] .vl')) > 1 ? "menos" : "mais") + '"]');
    ok(!(await p.isVisible(".mao")), T + "a demonstração some depois do primeiro encaixe");
    await p.click('.passo[data-t="0"] [data-a="mais"]'); ok((await p.textContent('.passo[data-t="0"] .vl')) === "1,2 L", T + "+ aumenta");
    await p.click('.passo[data-t="0"] [data-a="menos"]'); await p.click('.passo[data-t="0"] [data-a="menos"]');
    ok((await p.textContent('.passo[data-t="0"] .vl')) === "0,5 L" && await p.isDisabled('.passo[data-t="0"] [data-a="menos"]'), T + "− para no menor valor");
    ok(await larguraOk(p), T + "peça encaixada não estoura a largura");
    ok((await pequenos(p)).length === 0, T + "peça encaixada sem botão pequeno " + (await pequenos(p)).join(", "));
    await p.click('.passo[data-t="0"] [data-a="tira"]'); ok(await p.isVisible('.passo[data-t="0"] .vazio'), T + "✕ tira a peça");
    // Limpar tem Desfazer
    await poe(p, 2, "vc", "1,2 L"); await p.click('[data-a="limpa"]'); ok((await p.locator(".trilha .peca").count()) === 0 && await p.isVisible('[data-a="desfaz"]'), T + "Limpar oferece Desfazer");
    await p.click('[data-a="desfaz"]'); ok((await p.textContent('.passo[data-t="2"] .vl')) === "1,2 L", T + "Desfazer devolve o plano"); await p.click('.passo[data-t="2"] [data-a="tira"]');
    // mover por toque: pegar e tocar em outro passo
    await poe(p, 1, "fr", "20/min"); await p.click('.passo[data-t="1"] [data-a="pegar"]'); await p.click('.passo[data-t="3"] [data-a="passo"]');
    ok(await p.isVisible('.passo[data-t="1"] .vazio') && (await p.textContent('.passo[data-t="3"] .vl')) === "20/min", T + "peça muda de passo por toque");
    // plano de referência abre a sala
    await monta(p, "folego"); await foto(p, w + "-5-plano");
    await roda(p);
    ok(/Porta aberta!|Marca de mestre!/.test(await p.textContent("dialog h2")), T + "o plano de referência abre a porta: " + (await p.textContent("dialog .conseq")));
    ok(/PaCO₂ de \d+ mmHg/.test(await p.textContent("dialog .conseq")), T + "chegada com número e unidade");
    ok(await p.evaluate(() => document.querySelector("dialog .pq").open), T + "explicação aberta na primeira vez");
    ok((await pequenos(p)).length === 0, T + "vitória sem botão pequeno " + (await pequenos(p)).join(", "));
    await foto(p, w + "-6-abriu");
    await p.click('dialog [data-a="prox"]'); await p.waitForSelector(".trilha");
    ok(/Sala da Pressão/.test(await p.textContent(".topo .tt b")), T + "próxima sala abre");
    ok((await p.locator(".bandeja .nova").count()) === 4, T + "peças novas marcadas");
    ok(await larguraOk(p), T + "sala 2 sem rolagem lateral");
    // recarga preserva
    await poe(p, 0, "veno", "aperto 2"); await p.reload(); await p.waitForSelector("#app .topo");
    ok(!(await p.isVisible("dialog[open]")), T + "manual não reabre sozinho");
    ok((await p.locator(".porta.ab").count()) === 1 && (await p.locator(".porta.tr").count()) === 4, T + "progresso guardado na recarga");
    await p.click('.porta[data-i="1"]'); ok((await p.textContent('.passo[data-t="0"] .vl')) === "aperto 2", T + "plano em andamento guardado na recarga");
    ok(p.erros.length === 0, T + "nenhum erro de página " + p.erros.join(" | "));
    await p.context().close();
  }

  /* ---------- 2. Casos de borda (390 × 844) ---------- */
  console.log("Casos de borda");
  {
    const p = await abre(390, 844, true);
    await p.click('[data-a="entendi"]'); await p.click('#curso-dlg [data-c="lic"]'); await p.click('.porta[data-i="0"]');
    ok(/aula de Educação Física/.test(await p.textContent(".fatos")), "cena muda com o curso");
    ok(await p.isDisabled('[data-a="pista"]') && await p.isDisabled('[data-a="diario"]'), "pista e testes começam desligados");
    // cinco falhas diferentes esgotam o organismo
    const ev0 = await p.locator(".qd em").allTextContents();
    for (let k = 0; k < 5; k++) {
      await p.click('[data-a="limpa"]:not([disabled])').catch(() => { }); await poe(p, 0, "fr", ["16/min", "20/min", "24/min", "30/min", "36/min"][k]);
      if (k === 0) { await p.evaluate(() => { const b = document.querySelector('[data-a="roda"]'); b.click(); b.click(); b.click(); }); await p.waitForSelector("dialog[open] .res"); ok((await estado(p)).salas.folego.tent === 1, "toque triplo em Executar gasta uma tentativa só"); }
      else await roda(p);
      if (k === 1) ok(/primeira pista/.test(await p.textContent("dialog")), "resultado avisa que a pista abriu");
      if (k === 4) { ok(/esgotou as 5 tentativas/.test(await p.textContent("dialog")), "quinta falha esgota o organismo"); await foto(p, "borda-esgotou"); await p.keyboard.press("Escape"); } else await p.click('dialog [data-a="fecha"]');
      if (k === 0) { await p.click('[data-a="roda"]'); ok(/já testou/.test(await aviso(p)) && !(await p.isVisible("dialog[open]")), "plano repetido não gasta tentativa"); ok((await estado(p)).salas.folego.tent === 1, "contador igual depois do plano repetido"); }
      if (k === 1) { await p.click('[data-a="pista"]'); ok((await p.locator("dialog .pt").count()) === 1, "uma pista depois de duas falhas"); await p.click('dialog [data-a="fecha"]'); }
      if (k === 3) { await p.click('[data-a="pista"]'); ok((await p.locator("dialog .pt").count()) === 2, "duas pistas depois de quatro falhas"); await p.click('dialog [data-a="fecha"]'); }
    }
    const e = (await estado(p)).salas.folego;
    ok(e.vari === 1 && e.tent === 0 && e.diario.length === 0, "organismo novo: variante trocada, contador e testes zerados");
    ok(JSON.stringify(await p.locator(".qd em").allTextContents()) !== JSON.stringify(ev0), "os passos mudam com o organismo novo");
    ok((await p.textContent('.passo[data-t="0"] .vl')) === "36/min", "o plano continua na trilha depois da troca");
    // diário e voltar a um plano
    await roda(p); await p.click('dialog [data-a="fecha"]');
    await p.click('[data-a="limpa"]'); await poe(p, 0, "vc", "1,6 L"); await roda(p); await p.click('dialog [data-a="fecha"]');
    await p.click('[data-a="diario"]'); ok((await p.locator("dialog .reg").count()) === 2, "o diário lista os testes"); await foto(p, "borda-diario");
    await p.click('dialog [data-a="volta"]'); ok((await p.textContent('.passo[data-t="0"] .vl')) === "36/min", "voltar a um plano testado");
    // arrastar com o ponteiro: bandeja → passo, passo → passo, passo → fora
    const centro = async s => { const b = await p.locator(s).boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };
    const arrasta = async (de, para) => { await p.locator(de.startsWith('.passo') ? de : para).evaluate(e => e.scrollIntoView({ block: 'center' })); await p.waitForTimeout(80); const [x1, y1] = await centro(de), [x2, y2] = await centro(para); await p.mouse.move(x1, y1); await p.mouse.down(); await p.mouse.move(x1 + 6, y1 - 12, { steps: 3 }); await p.mouse.move(x2, y2, { steps: 8 }); await p.mouse.up(); };
    await p.click('[data-a="limpa"]');
    await arrasta('.bandeja [data-p="vc"]', '.passo[data-t="2"]'); ok(await p.isVisible('.passo[data-t="2"] .peca'), "arrastar da bandeja para o passo");
    await arrasta('.passo[data-t="2"] .pega', '.passo[data-t="4"]'); ok(await p.isVisible('.passo[data-t="4"] .peca') && await p.isVisible('.passo[data-t="2"] .vazio'), "arrastar de um passo para outro");
    await arrasta('.bandeja [data-p="fr"]', '.passo[data-t="4"]'); ok(/Respirações/.test(await p.textContent('.passo[data-t="4"] .nm')), "soltar em passo ocupado troca a peça");
    await arrasta('.passo[data-t="4"] .pega', '.bandeja'); ok((await p.locator(".trilha .peca").count()) === 0, "arrastar para a bandeja tira a peça");
    ok(!(await p.isVisible(".fantasma")) && !(await p.evaluate(() => document.body.classList.contains("arrastando"))), "arrasto termina limpo");
    // som, tela cheia, manual pelo i
    await p.click('[data-a="som"]'); ok((await estado(p)).som === false && (await p.getAttribute('[data-a="som"]', "aria-pressed")) === "false", "som desliga com um toque e fica guardado");
    await p.click('[data-a="cheia"]'); ok((await p.getAttribute('[data-a="cheia"]', "aria-pressed")) === "true" && /Sair da tela cheia/.test(await p.getAttribute('[data-a="cheia"]', "aria-label")), "tela cheia liga e o botão de sair fica visível");
    await p.click('[data-a="cheia"]'); ok((await p.getAttribute('[data-a="cheia"]', "aria-pressed")) === "false", "tela cheia desliga");
    await p.click('[data-a="manual"]'); ok(await p.isVisible("dialog[open] .man"), "manual no i"); await p.click('[data-a="entendi"]');
    // girar e encolher a tela no meio da sala
    await poe(p, 0, "vc", "1,2 L");
    for (const [w, h] of [[844, 390], [320, 568], [1280, 800], [390, 844]]) { await p.setViewportSize({ width: w, height: h }); ok(await larguraOk(p), "sem rolagem lateral em " + w + " × " + h); ok((await p.textContent('.passo[data-t="0"] .vl')) === "1,2 L", "plano intacto em " + w + " × " + h); }
    await foto(p, "borda-sala");
    // voltar à capa e zerar com dois toques
    await p.click('[data-a="capa"]'); await p.click('[data-a="zerar"]'); ok(Object.keys((await estado(p)).salas).length > 0, "um toque em Recomeçar não apaga");
    await p.click('[data-a="zerar"]'); ok(Object.keys((await estado(p)).salas).length === 0, "o segundo toque apaga o progresso");
    ok(p.erros.length === 0, "nenhum erro de página " + p.erros.join(" | "));
    await p.context().close();
  }

  /* ---------- 3. Partida inteira, teclado e fim de jogo (computador) ---------- */
  console.log("Partida inteira no computador");
  {
    const p = await abre(1280, 800, false);
    await p.keyboard.press("Enter");                         // Entendi já está com o foco
    ok(await p.isVisible("#curso-dlg"), "Enter no manual segue para o curso"); await p.click('#curso-dlg [data-c="fisio"]');
    for (const [i, id] of ORDEM.entries()) {
      await p.click('.porta[data-i="' + i + '"]'); await p.waitForSelector(".trilha");
      if (i === 0) {                                          // teclado: foca a peça, Enter, foca o passo, Enter
        await p.focus('.bandeja [data-p="fr"]'); await p.keyboard.press("Enter"); await p.focus('.passo[data-t="0"] [data-a="passo"]'); await p.keyboard.press("Enter");
        ok(await p.isVisible('.passo[data-t="0"] .peca'), "encaixe só com o teclado");
        for (let k = 0; k < 7 && (await p.textContent('.passo[data-t="0"] .vl')) !== "12/min"; k++) await p.click('.passo[data-t="0"] [data-a="menos"]');
        await p.focus('.passo[data-t="0"] [data-a="mais"]'); await p.keyboard.press("Enter"); await p.keyboard.press("Enter");
        ok((await p.textContent('.passo[data-t="0"] .vl')) === "20/min", "+ pelo teclado mantém o foco");
      }
      await monta(p, id); await roda(p);
      const titulo = await p.textContent("dialog h2");
      ok(/Porta aberta!|Marca de mestre!/.test(titulo), id + ": abre com o plano de referência (" + (await p.textContent("dialog .conseq")) + ")");
      await foto(p, "pc-" + (i + 1) + "-" + id);
      if (i < 5) { ok(await p.isVisible('dialog [data-a="prox"]'), id + ": botão de próxima sala"); await p.click('dialog [data-a="capa"], .topo [data-a="capa"]').catch(async () => { await p.keyboard.press("Escape"); await p.click('.topo [data-a="capa"]'); }); }
      else { await p.click('dialog [data-a="capa2"]'); }
      if (await p.isVisible("dialog[open]")) { await p.keyboard.press("Escape"); }
      if (!(await p.isVisible(".salas"))) await p.click('.topo [data-a="capa"]');
      ok((await p.locator(".porta.ab").count()) === i + 1, id + ": porta marcada como aberta na capa");
    }
    ok(/Laboratório aberto!/.test(await p.textContent(".final")), "fim de jogo: laboratório aberto");
    ok(/marca de mestre/.test(await p.textContent(".final")), "o fechamento aponta o que ainda dá para buscar");
    await foto(p, "pc-7-fim");
    // jogar de novo: outro organismo depois de abrir
    await p.click('.porta[data-i="0"]'); await roda(p).catch(() => { });
    if (await p.isVisible("dialog[open]")) await p.keyboard.press("Escape");
    ok(p.erros.length === 0, "nenhum erro de página " + p.erros.join(" | "));
    await p.context().close();
  }

  await nav.close(); srv.close();
  console.log("\nVerificações: " + (passou + falhou) + " · passaram " + passou + " · falharam " + falhou);
  if (falhou) { console.log(falhas.map(f => " - " + f).join("\n")); process.exit(1); }
})().catch(e => { console.error(e); process.exit(2); });
