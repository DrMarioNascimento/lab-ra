import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
const origin = 'http://127.0.0.1:8741';
await fs.mkdir('angulos-qa', {recursive:true});
const browser = await chromium.launch({headless:true,args:['--no-sandbox','--disable-webgl']});
let bad=[];
try {
 for (const course of (process.env.COURSE ? [process.env.COURSE] : ['angulos','angulos-licenciatura'])) for (const number of (process.env.N_ALUNOS ? [Number(process.env.N_ALUNOS)] : [6,35,40])) {
  const page=await browser.newPage({viewport:{width:1440,height:1000},deviceScaleFactor:1});
  page.on('pageerror', e=>bad.push(`${course}/${number}: ${e.message}`));
  page.on('console', e=>{if(e.type()==='error'&&!/fonts.googleapis|fonts.gstatic/.test(e.text()))bad.push(`${course}/${number}: ${e.text().slice(0,300)}`)});
  await page.goto(`${origin}/${course}/simulador/${course==="angulos"?"?cena=academia":""}`); await page.waitForSelector('#nAl',{timeout:120000});
  await page.getByText(/16 fotos conferidas/).waitFor();
  assert.equal(await page.locator('#nAl').inputValue(),'35');
  await page.locator('#nAl').fill(String(number));
  await page.getByRole('button',{name:'Sortear papéis'}).click();
  const avancar=page.locator('#prof').getByRole('button',{name:'Avançar',exact:true});
  const fases=['grupos','lider','viagem','cena','posto','canais','laboratorio','confronto','linhas','integracao'];
  for (const fase of fases) {
   console.log(`Testando ${course}, ${number} alunos: ${fase}`);
   await page.locator('#prof').getByText('Fase '+(fases.indexOf(fase)+2)+' de 11',{exact:true}).waitFor({timeout:45000});
   if(fase==='posto') {
    await page.waitForSelector('.foto img',{timeout:180000});
    if(number===6){await page.locator('.foto img').first().screenshot({path:`angulos-qa/${course}-foto.png`});}
    const info=await page.locator('.foto img').first().evaluate(img=>({loaded:img.complete&&img.naturalWidth>0,w:img.naturalWidth,h:img.naturalHeight}));
    assert.ok(info.loaded&&info.w>=585&&info.w*2===info.h*3,`${course}: foto indisponível ou pequena ${JSON.stringify(info)}`);
    if(number===6){
      const angulos = await page.evaluate(async () => {
        const modulo = await import(new URL('../../angulos/js/registros.js', location.href).href);
        const fotos = modulo.fotosDaCena();
        const saida = {};
        for (const [id, foto] of Object.entries(fotos)) {
          const blob = await (await fetch(foto.url)).blob();
          saida[id] = await new Promise((resolve, reject) => {
            const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.onerror = reject; reader.readAsDataURL(blob);
          });
        }
        return saida;
      });
      assert.equal(Object.keys(angulos).length,16,`${course}: número de ângulos`);
      for (const [id, imagem] of Object.entries(angulos)) await fs.writeFile(`angulos-qa/${course}-angulo-${id}.webp`,Buffer.from(imagem.split(',')[1],'base64'));
      await page.locator('#auto').click();
      const label=page.locator('.foto-zoom-controle').first();
      await label.click();
      assert.equal(await page.locator('.foto-zoom-input:checked').count(),1);
      await page.screenshot({path:`angulos-qa/${course}-ampliada.png`});
      await page.locator('.foto-box:has(.foto-zoom-input:checked) .foto-zoom-controle').click();
      assert.equal(await page.locator('.foto-zoom-input:checked').count(),0);
      await page.locator('#auto').click();
    }
   }
   if(fase==='canais' && number >= 6) {
    await page.locator('#telaoIn .card.row .badge').first().waitFor();
    const rotas=await page.locator('#telaoIn .card.row').evaluateAll(rows=>
      rows.map(row=>Array.from(row.querySelectorAll('.badge'),e=>e.textContent)));
    const envios=rotas.map(([origem])=>origem);
    const entregas=rotas.map(([,destino])=>destino);
    assert.equal(new Set(entregas).size,rotas.length);
    assert.deepEqual(entregas.sort(),envios.sort());
    assert.ok(rotas.every(([de,para])=>de!==para));
    if(number===35) assert.equal(rotas.length,7);
   }
   if(fase==='confronto') {
    const visor=page.frameLocator('#slot3d iframe');
    await visor.locator('#at-a').waitFor({state:'visible',timeout:60000});
    assert.equal(await visor.locator('#at-station').inputValue(),number>=18?'A3':'R1');
    await page.locator('#prof [data-a="foco"][data-val="R1"]').click();
    await visor.locator('#at-station option[value="R1"]:checked').waitFor({state:'attached'});
    await visor.locator('[data-view="p"]').click();
    await visor.locator('#at-image').waitFor({state:'visible'});
    // Selecionar o mesmo posto no painel também deve recuperar o registro inteiro.
    await page.locator('#prof [data-a="foco"][data-val="R1"]').click();
    await visor.locator('#at-a').waitFor({state:'visible'});
    await visor.locator('[data-view="p"]').click();
    await visor.locator('#at-image').waitFor({state:'visible'});
    await visor.locator('[data-view="f"]').click();
    await visor.locator('#at-a').waitFor({state:'visible'});
    if(number===6){
      const rotas=page.locator('#telao [aria-label="Relatos para conferir"] details');
      assert.equal(await rotas.count(),2);
      await rotas.first().locator('summary').click();
      const botao=rotas.first().locator('[data-rever-foto]').first();
      const posto=await botao.getAttribute('data-rever-foto');
      await botao.click();
      await visor.locator('#at-station option[value="'+posto+'"]:checked').waitFor({state:'attached'});
      await visor.locator('#at-a').waitFor({state:'visible'});
      await rotas.first().locator('summary').click();
      const personagens=page.getByText('Personagens da cena',{exact:true});
      assert.equal(await personagens.count(),1);
      await page.locator('#telao').screenshot({path:`angulos-qa/${course}-confronto.png`});
      await personagens.click();
      assert.equal(await page.locator('#telao details').filter({hasText:'Personagens da cena'}).evaluate(el=>el.open),true);
      await personagens.click();
    }
   }
   if (!['cena','confronto','linhas'].includes(fase)) {
     await page.waitForFunction(()=>{
       const parts=document.querySelector('#prof .mono')?.textContent.split('/').map(Number);
       return parts?.length===2 && parts[1]>0 && parts[0]===parts[1];
     },null,{timeout:180000});
   }
   if(fase==='posto') await page.locator('#prof').getByText(`individuais: ${number}/${number}`,{exact:true}).waitFor();
   if(fase==='integracao') {
     assert.equal(await page.locator('#prof .mono').innerText(),`${number}/${number}`);
     assert.ok(await avancar.isDisabled());
   } else await avancar.click({timeout:30000});
  }
  assert.equal(bad.length,0,bad.join('\n'));
  console.log(`OK ${course}: ${number} alunos, da entrada ao encerramento`); await page.close();
 }
} finally { await browser.close(); }
