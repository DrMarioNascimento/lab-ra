// Teste opcional de interface. Requer Playwright e Chromium. Sem conexão externa.
const { chromium, webkit } = require("playwright");
const http = require("node:http"), fs = require("node:fs"), path = require("node:path");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");
const server = http.createServer((req,res) => {
  const file=path.resolve(root,"."+req.url.split("?")[0]);
  if (!file.startsWith(root+path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) return res.writeHead(404).end();
  res.writeHead(200,{"Content-Type":({".js":"application/javascript",".html":"text/html; charset=utf-8",".css":"text/css"})[path.extname(file)] || "application/octet-stream"});
  res.end(fs.readFileSync(file));
});
(async()=>{
  await new Promise(r=>server.listen(0,"127.0.0.1",r));
  const base = "http://127.0.0.1:"+server.address().port;
  const browser=process.env.ENGINE === "webkit" ? await webkit.launch() :
    await chromium.launch({executablePath:process.env.CHROME_BIN || undefined,args:["--disable-dev-shm-usage","--disable-gpu"]});
  const errors=[];
  try {
    for (const [width,height,count] of [[320,670,0],[390,844,6],[844,390,4],[1440,900,5],[1366,768,0]]) {
      const page=await browser.newPage({viewport:{width,height}});
      page.setDefaultTimeout(2500);
      page.on("pageerror",e=>{errors.push(e.message);console.error(e.message,e.stack)});
      await page.route("**/*",r=>r.request().url().startsWith(base)?r.continue():r.abort());
      const visible=selector=>page.locator(selector).first().isVisible();
      const tap=selector=>page.locator(selector).first().click();
      const action=k=>tap('[data-action="'+k+'"]');
      const size=async pos=>{
        const [excess,short]=await page.evaluate(()=>{
          const visible=el=>!!el.offsetWidth;
          const elements=[...document.querySelectorAll('.think-input button,.think-input select,.think-result button,.think-result select,.think-note summary')].filter(visible);
          return [Math.max(document.documentElement.scrollWidth-innerWidth,...[...document.querySelectorAll('.think-input,.think-result,dialog[open]')].map(el=>el.scrollWidth-el.clientWidth)),elements.filter(e=>e.offsetHeight<44).length];
        });
        assert.ok(excess<2, pos+" overflow "+excess+" at "+width);assert.equal(short,0);
      };
      const predict=async()=>{
        assert.equal(await visible("#think-key"),true);
        await size("previsão");
        await tap('[data-think="predict"]');
        assert.ok((await page.locator(".think-input .think-alert").innerText()).length>5);
        if(count) assert.equal(await page.locator("textarea").count(),0);
        else {
          await tap(".think-note summary");
          await page.locator(".think-note textarea").fill("TESTE-PRIVADO");
        }
        await page.selectOption("#think-clue",{index:1});
        await tap('[data-think="predict"][data-value="1"]');
      };
      await page.goto(base+"/index.html");
      await action("model");
      assert.equal(await page.locator("#modal-content li a").count(),18);
      await action("close");
      await action(count?"setup-teams":"setup-solo");
      await page.selectOption("#setup-days","28");
      await page.selectOption("#setup-profile","turnos");
      await page.fill("#setup-seed", process.env.ENGINE === "webkit" ? "1003" : "31");
      if (count) await page.selectOption("#setup-count",String(count));
      await action("begin");
      assert.equal(await page.locator(".strategy-context table").count(),0);
      if (width === 1366) {
        await tap("[data-tab='0']");
        await action("sector-forecast");
        await page.selectOption("#think-key","commute");
        await predict();
        assert.equal(await page.locator("#modal-content tbody tr:first-child td:first-child").innerText(),"Fadiga física");
        await action("close");
      }
      if(count) {
        for(let i=0;i<count;i++){
          await action("approve"); await predict();
        }
        await action("advance");
      } else {
        await tap("[data-tab='2']");
        await page.locator("[data-field=sleep]").press("ArrowLeft");
        assert.equal(await page.locator(".strategy-context table").count(),0);
        if(width===320) {
          await action("sector-forecast"); await predict();
          assert.ok(await visible("#modal-content table"));
          await action("close");
        }
        await action("advance");
        if (await visible("#think-key")) await predict();
      }
      assert.ok(await visible(".think-result"));
      assert.equal(await page.locator(".think-result textarea").count(),count?0:1);
      if(count) {
        assert.equal(await page.locator("#think-entry option").count(),count);
        await page.selectOption("#think-entry",{index:0});
      }
      await size("resultado");
      if (!count) {
        await tap(".think-result .think-note summary");
        await page.locator(".think-result textarea").fill("TESTE-PRIVADO");
        const [rawReport] = await Promise.all([page.waitForEvent("download"),action("report").then(()=>action("html"))]);
        assert.doesNotMatch(fs.readFileSync(await rawReport.path(),"utf8"),/TESTE-PRIVADO|think-result/);
      }
      await tap("[data-think=review]");
      assert.ok(await visible(".think-alert"));
      await page.selectOption(".think-day",{index:1});
      await tap("[data-think=review][data-value='1']");
      assert.ok(await visible("[data-think=try]"));
      await tap("[data-think=try]");
      assert.match(await page.locator(".think-result").innerText(),/Comparação realizada/);
      assert.ok(!JSON.stringify(await page.evaluate(()=>({...localStorage}))).includes("TESTE-PRIVADO"));
      await size("transferência");
      if (count) await action("report");
      assert.match(await page.locator(".think-result").innerText(),/Comparação realizada/);
      assert.ok(await visible("#cf-turn"));
      assert.equal(await page.locator("#cf-response option").count(),2);
      await action("counterfactual");
      assert.ok(await visible("#cf-result .chart"));
      const [download] = await Promise.all([page.waitForEvent("download"),action("html")]);
      const html=fs.readFileSync(await download.path(),"utf8");
      assert.doesNotMatch(html,/TESTE-PRIVADO|think-result|Previsão alternativa/);
      await page.emulateMedia({media:"print"});
      assert.ok(!await visible(".think-result"));
      await page.emulateMedia({media:"screen"});
      await action("continue");
      if(!count){
        await action("compare-plans"); await predict(); assert.ok(await visible(".strategy-context table"));
        assert.match(await page.locator(".strategy-context table").innerText(), /Desempenho de atenção ao fim da etapa/);
        await tap("[data-tab='5']");await action("forecast");assert.ok(await visible("#modal-content .delta-row"));await action("close");
      }
      await page.reload();
      await action("resume");await action("report");
      assert.equal(await page.locator(".think-result").count(),0);
      assert.equal(errors.length,0);
      console.log({width,height,count,trace:"ok"});
      await page.close();
    }
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
