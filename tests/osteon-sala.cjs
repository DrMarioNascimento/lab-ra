/* Ensaio de sala OSTEON. node tests/osteon-sala.cjs [pasta-do-jogo]
 * Requer Node, playwright com Chromium instalado ou CHROMIUM_PATH.
 * O servidor e o contexto de navegação ficam restritos ao loopback. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright');
const root = path.resolve(process.argv[2] || path.join(__dirname, '../construa-o-osso'));
assert.ok(fs.statSync(path.join(root, 'index.html')).isFile(), 'Informe a pasta do OSTEON');
const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const file = path.resolve(
    root,
    '.' + (url.pathname === '/' ? '/index.html' : decodeURIComponent(url.pathname))
  );
  if (!file.startsWith(root + path.sep) || !fs.statSync(file, { throwIfNoEntry: false })?.isFile()) {
    res.writeHead(404);
    return res.end();
  }
  const mime = {
    html: 'text/html',
    css: 'text/css',
    js: 'text/javascript',
    mjs: 'text/javascript',
    svg: 'image/svg+xml',
    webp: 'image/webp',
    png: 'image/png'
  };
  res.setHeader('Content-Type', mime[path.extname(file).slice(1)] || 'application/octet-stream');
  fs.createReadStream(file).pipe(res);
});
const ctl = (page, action) => page.locator('[data-do="' + action + '"]');
const press = (page, action) => ctl(page, action).click();
const read = (page, key) => page.evaluate((k) => window.OSTEON_UI.state[k], key);
const until = (page, predicate, arg) => page.waitForFunction(predicate, arg, { polling: 80 });
const names = Array.from({ length: 6 }, (_, i) => 'TestePrivado' + (i + 1));
const arena = process.env.OSTEON_ARENA === '1';
const errors = [],
  external = [],
  pages = [];
async function tab(ctx, nickname, url, mobile = false) {
  let p = await ctx.newPage();
  pages.push([nickname, p]);
  if (mobile) await p.setViewportSize({ width: 390, height: 844 });
  p.on('pageerror', (err) => errors.push(nickname + ': ' + err.message));
  p.on('dialog', async (d) => {
    if (/Retirar esta pessoa|Encerrar esta sala/.test(d.message())) await d.accept();
    else {
      errors.push(nickname + ': ' + d.message());
      await d.dismiss();
    }
  });
  await p.goto(url, { waitUntil: 'domcontentloaded' });
  return p;
}
async function privacy(tv, secret) {
  const projection = await tv.evaluate(() => {
    const { role, host, pv, pub } = window.OSTEON_UI.state;
    return { role, host, pv, pub, text: document.body.innerText };
  });
  assert.equal(projection.role, 'tv');
  assert.ok(!projection.host && !projection.pv, 'Telão recebeu dados privados');
  const visible = JSON.stringify(projection);
  for (const s of [...names, ...secret])
    if (s) assert.ok(!visible.includes(s), 'Dado individual exposto no telão: ' + s);
  for (const t of projection.pub.teams) {
    for (const k of [
      'names',
      'members',
      'answers',
      'actions',
      'question',
      'feedback',
      'representativeName',
      'assignment',
      'notes'
    ])
      assert.equal(Object.hasOwn(t, k), false, 'Dado privado da equipe no telão: ' + k);
  }
  assert.equal(
    await tv
      .locator('[data-do=answer],[data-do=submit],[data-do=resolve],[data-do=eject],[data-do=chooseAction]')
      .count(),
    0
  );
}
async function step(p, key) {
  const b = p.locator('[data-do="step"][data-step="' + key + '"]');
  if (await b.count()) await b.first().click();
}
async function plan(p) {
  const v = await read(p, 'pv');
  assert.ok(v.active && v.phase === 'planning' && !v.paused);
  const cards =
    v.round === 0
      ? { matriz: 'marrow', mineral: 'food', remodel: 'load', articular: 'ligament' }
      : { matriz: 'vascular', mineral: 'kit', remodel: 'opg', articular: 'synovia' };
  for (const r of v.roles) {
    await step(p, r);
    await p
      .locator('[data-do="chooseAction"][data-role="' + r + '"][data-action="' + cards[r] + '"]')
      .click();
  }
  if (v.representative) {
    await step(p, 'build');
    await p.locator('[data-do="piece"][data-piece="composite"]').click();
    const zone = p.locator('[data-do="zone"][data-zone="diafise"]');
    if (await zone.count()) await zone.first().click();
  }
  if (v.round === 1 && v.representative) {
    await step(p, 'pact');
    const choice = v.team === 0 ? 'network' : 'local';
    await p.locator('[data-do="pact"][data-choice="' + choice + '"]').click();
  }
  await step(p, 'answer');
  await ctl(p, 'answer').first().click();
}
async function main() {
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const origin = 'http://127.0.0.1:' + server.address().port,
    url = origin + '/?ensaio=1';
  const executablePath = process.env.CHROMIUM_PATH || undefined;
  const browser = await chromium.launch({
    executablePath,
    headless: true,
    args: [
      '--no-sandbox',
      '--disable-dev-shm-usage',
      '--disable-background-timer-throttling',
      '--disable-renderer-backgrounding',
      '--disable-backgrounding-occluded-windows',
      '--disable-background-networking',
      '--disable-gpu'
    ]
  });
  try {
    const ctx = await browser.newContext({
      viewport: { width: 1366, height: 768 },
      reducedMotion: 'reduce',
      serviceWorkers: 'block'
    });
    ctx.setDefaultTimeout(10000);
    await ctx.route('**/*', (r) => {
      const target = new URL(r.request().url());
      if (target.origin === origin) return r.continue();
      external.push(target.origin);
      return r.abort();
    });
    const host = await tab(ctx, 'docente', url);
    assert.equal(await ctl(host, 'solo').count(), 0);
    assert.equal(await ctl(host, 'setupMode').count(), 0);
    await press(host, 'login');
    assert.equal(await host.locator('#format option').count(), 9);
    await host.fill('#expected', '6');
    if (arena) {
      await host.click('[data-mode=arena]');
      assert.equal(await host.locator('#format option').count(), 4);
      await host.check('#competitive');
    }
    await host.selectOption('#format', 't5');
    await host.selectOption('#roundSeconds', '90');
    await press(host, 'create');
    await until(host, () => window.OSTEON_UI?.state.host?.phase === 'lobby');
    const code = await read(host, 'code');
    assert.match(code, /^OT[A-Z0-9]{3}$/);
    const tv = await tab(ctx, 'telão', url + '&telao=' + code);
    await until(tv, () => window.OSTEON_UI?.state.pub?.phase === 'lobby');
    const students = await Promise.all(
      names.map(async (name, i) => {
        const p = await tab(ctx, name, url + '&sala=' + code, i % 2 === 0);
        assert.equal(await p.inputValue('#joinCode'), code);
        await p.fill('#nick', name);
        await p.locator('#joinForm [type=submit]').click();
        await p.locator('#helpClose').click();
        await until(p, () => window.OSTEON_UI?.state.pv?.phase === 'lobby');
        return p;
      })
    );
    await until(tv, () => window.OSTEON_UI.state.pub.count === 6);
    if (process.env.OSTEON_ENCERRAR === '1') {
      await press(host, 'end');
      for (const p of [host, tv, ...students]) {
        await p.getByRole('heading', { name: 'Sala encerrada' }).waitFor();
        const view = await p.locator('body').innerText();
        assert.doesNotMatch(view, /Aguardando equipe|Expedição concluída|Aguarde o início/);
        assert.equal(await ctl(p, 'home').count(), 1);
      }
      await privacy(tv, []);
      await press(students[0], 'home');
      await press(host, 'home');
      await ctl(host, 'login').waitFor();
      await students[0].locator('#joinForm').waitFor();
      assert.deepEqual(errors, []);
      assert.deepEqual(external, []);
      console.log('✓ Encerramento antes do sorteio confirmado em professor, telão e seis participantes.');
      return;
    }
    await press(host, 'sort');
    await until(tv, () => window.OSTEON_UI.state.pub.teams.length === 2);
    await until(host, () => window.OSTEON_UI.state.host.teams.length === 2);
    const lobby = await read(host, 'host');
    assert.equal(lobby.expected, 6);
    assert.equal(lobby.gameMode, arena ? 'arena' : 'construtor');
    assert.equal(lobby.competitive, arena);
    const groups = lobby.teams;
    assert.deepEqual(
      groups.map((g) => g.members.length),
      [3, 3]
    );
    assert.equal(new Set(groups.flatMap((g) => g.members)).size, 6);
    await privacy(tv, []);
    console.log('✓ Sala em ensaio, seis inscrições distintas, duas equipes de três e telão.');
    await press(host, 'begin');
    await Promise.all(students.map((p) => until(p, () => window.OSTEON_UI.state.pv?.phase === 'planning')));
    const participants = await Promise.all(students.map((p) => read(p, 'pv')));
    for (const p of students) {
      assert.equal(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      if ((await read(p, 'pv')).roles.includes('remodel')) {
        await step(p, 'remodel');
        assert.equal(await p.locator('[data-action=rival]').count(), Number(arena));
      }
    }
    const secrets = participants.map((v) => v.question.question);
    await until(host, () => window.OSTEON_UI.state.host.phase === 'planning');
    const started = await read(host, 'host');
    const visitor = started.teams[0].rep;
    const excluded = students[names.indexOf(started.players[visitor].name)];
    const ejection = host.locator('[data-do="eject"][data-uid="' + visitor + '"]');
    if (!(await ejection.isVisible()))
      await host
        .locator('summary')
        .filter({ hasText: /Gerenciar participantes/ })
        .click();
    await ejection.click();
    await until(excluded, () => !window.OSTEON_UI.state.pv.active);
    await until(tv, () => window.OSTEON_UI.state.pub.count === 5);
    await press(excluded, 'reenter');
    await until(excluded, () => window.OSTEON_UI.state.pv.active);
    await until(tv, () => window.OSTEON_UI.state.pub.count === 6);
    await until(host, (id) => window.OSTEON_UI.state.host.players[id].active, visitor);
    const restored = await read(host, 'host');
    assert.equal(Object.keys(restored.players).length, 6);
    assert.ok(restored.players[visitor].active);
    assert.equal(restored.players[visitor].team, 0);
    assert.deepEqual(
      restored.teams.map((t) => t.members),
      groups.map((g) => g.members)
    );
    console.log('✓ Retirada e reentrada do representante com grupo e identidade preservados.');
    await press(host, 'pause');
    await Promise.all(students.map((p) => until(p, () => window.OSTEON_UI.state.pv.paused)));
    await until(tv, () => window.OSTEON_UI.state.pub.paused);
    await until(host, () => window.OSTEON_UI.state.host.paused);
    const paused = await read(host, 'host');
    assert.equal(paused.deadline, null);
    assert.ok(paused.remaining > 0 && paused.remaining <= 90000);
    assert.ok(await ctl(host, 'resolve').isDisabled());
    for (const p of students) {
      const enabled = p.locator(
        '[data-do=submit]:visible:enabled,[data-do=chooseAction]:visible:enabled,[data-do=answer]:visible:enabled'
      );
      assert.equal(await enabled.count(), 0, 'Controles ativos durante a pausa');
    }
    await privacy(tv, secrets);
    await press(host, 'pause');
    await Promise.all(students.map((p) => until(p, () => !window.OSTEON_UI.state.pv.paused)));
    await until(tv, () => !window.OSTEON_UI.state.pub.paused);
    await until(host, () => !window.OSTEON_UI.state.host.paused);
    const resumed = await read(host, 'host');
    assert.ok(resumed.deadline > Date.now() && resumed.remaining === null);
    console.log('✓ Pausa, bloqueio dos comandos e retomada com o tempo restante.');
    await Promise.all(students.map(plan));
    await Promise.all(students.map((p) => press(p, 'submit')));
    await until(tv, () => window.OSTEON_UI.state.pub.teams.every((t) => t.ready.ready));
    await until(host, () =>
      window.OSTEON_UI.state.host.teams.every(
        (t) => window.Osteon.readyCount(t, window.OSTEON_UI.state.host).ready
      )
    );
    const ready = await read(tv, 'pub');
    for (const t of ready.teams)
      assert.deepEqual([t.ready.roles, t.ready.answers, t.ready.build], [4, 3, true]);
    await privacy(tv, secrets);
    console.log('✓ Seis planos simultâneos, oito cartas de função, seis respostas e dois encaixes.');
    await press(host, 'resolve');
    await Promise.all(students.map((p) => until(p, () => window.OSTEON_UI.state.pv.phase === 'review')));
    await until(tv, () => window.OSTEON_UI.state.pub.phase === 'review');
    for (const p of students) {
      const v = await read(p, 'pv');
      assert.equal(v.feedback.evidence.answered, true);
      assert.equal(v.feedback.actions.length, v.roles.length);
      if (v.representative) assert.equal(v.feedback.build.ok, true);
      secrets.push(v.feedback.evidence.why);
    }
    await until(host, () => window.OSTEON_UI.state.host.phase === 'review');
    const done = await read(host, 'host');
    assert.deepEqual(
      done.teams.map((t) => t.history.length),
      [1, 1]
    );
    assert.deepEqual(
      done.teams.map((t) => t.science.total),
      [3, 3]
    );
    await privacy(tv, secrets);
    console.log('✓ Primeira missão resolvida com feedback individual, sem dados privados no telão.');
    await press(host, 'advance');
    await until(
      tv,
      () => window.OSTEON_UI.state.pub.phase === 'planning' && window.OSTEON_UI.state.pub.round === 1
    );
    await Promise.all(students.map((p) => until(p, () => window.OSTEON_UI.state.pv.round === 1)));
    await until(host, () => window.OSTEON_UI.state.host.round === 1);
    const second = await read(host, 'host');
    for (const t of second.teams) {
      assert.notEqual(t.rep, started.teams[t.id].rep);
      assert.equal(Object.keys(t.actions).length, 0);
      assert.equal(Object.keys(t.answers).length, 0);
      assert.ok(!t.build);
      assert.equal(new Set(Object.values(t.assignment)).size, 3);
    }
    await privacy(tv, secrets);
    console.log('✓ Segunda missão com papéis alternados.');
    assert.ok(Object.hasOwn(second.teams[0], 'pact'));
    {
      for (const p of students) {
        const v = await read(p, 'pv');
        assert.equal(await p.locator('[data-do="step"][data-step="pact"]').count(), Number(v.representative));
        secrets.push(v.question.question);
      }
      await Promise.all(students.map(plan));
      await Promise.all(students.map((p) => press(p, 'submit')));
      await until(tv, () => window.OSTEON_UI.state.pub.teams.every((t) => t.ready.ready));
      await privacy(tv, [...secrets, '"network"', '"local"']);
      await until(host, () =>
        window.OSTEON_UI.state.host.teams.every(
          (t) => window.Osteon.readyCount(t, window.OSTEON_UI.state.host).ready
        )
      );
      const voted = await read(host, 'host');
      assert.deepEqual(
        voted.teams.map((t) => t.pact),
        ['network', 'local']
      );
      await press(host, 'resolve');
      await Promise.all(students.map((p) => until(p, () => window.OSTEON_UI.state.pv.phase === 'review')));
      await until(tv, () => window.OSTEON_UI.state.pub.phase === 'review');
      await until(host, () => window.OSTEON_UI.state.host.phase === 'review');
      const pact = await read(host, 'host');
      assert.deepEqual(
        pact.teams.map((t) => t.history.length),
        [2, 2]
      );
      assert.deepEqual(
        pact.teams.map((t) => t.deal.votes),
        [1, 1]
      );
      assert.deepEqual(
        pact.teams.map((t) => t.deal.reward),
        [0, 1]
      );
      assert.deepEqual(
        pact.teams.map((t) => t.deal.alternative),
        [1, 2]
      );
      assert.deepEqual(
        pact.teams.map((t) => t.bonus),
        [0, 1]
      );
      await privacy(tv, secrets);
      console.log(
        '✓ Pacto de pesquisa simultâneo com um voto em rede, um local, recompensas 0/1 e alternativas 1/2.'
      );
    }
    for (let round = 2; round < 5; round++) {
      await press(host, 'advance');
      await Promise.all(students.map((p) => until(p, (r) => window.OSTEON_UI.state.pv.round === r, round)));
      await Promise.all(students.map(plan));
      if (round === 2) {
        for (const p of students) {
          const v = await read(p, 'pv');
          if (v.representative && v.team === 1) {
            await step(p, 'build');
            await press(p, 'extra');
            await p.click('[data-do=piece][data-piece=matrix]');
            await p.click('[data-do=zone][data-zone=epifise]');
            await step(p, 'answer');
          }
          if (arena && v.roles.includes('remodel')) {
            await step(p, 'remodel');
            await p.click(v.team === 0 ? '[data-action=rival]' : '[data-action=opg]');
            if (v.team === 0) await p.selectOption('[data-rival-role]', '1');
            await step(p, 'answer');
          }
        }
      }
      await Promise.all(students.map((p) => press(p, 'submit')));
      await until(host, () =>
        window.OSTEON_UI.state.host.teams.every(
          (t) => window.Osteon.readyCount(t, window.OSTEON_UI.state.host).ready
        )
      );
      await press(host, 'resolve');
      await until(tv, () => window.OSTEON_UI.state.pub.phase === 'review');
      await Promise.all(students.map((p) => until(p, () => window.OSTEON_UI.state.pv.phase === 'review')));
      const review = await read(host, 'host');
      if (arena && round === 2) {
        assert.equal(review.teams[0].attack, 0);
        assert.equal(review.teams[1].pressure, 1);
        assert.equal(review.teams[1].block, true);
      }
      await privacy(tv, secrets);
    }
    await press(host, 'advance');
    await until(tv, () => window.OSTEON_UI.state.pub.phase === 'finished');
    await until(host, () => window.OSTEON_UI.state.host.phase === 'finished');
    assert.ok((await read(host, 'host')).teams.every((t) => t.history.length === 5));
    assert.equal(await ctl(host, 'export').count(), 1);
    await privacy(tv, secrets);
    console.log('✓ Percurso de cinco missões encerrado em', arena ? 'Arena' : 'Construtor');
    assert.deepEqual(errors, []);
    assert.deepEqual(external, []);
    console.log('✓ Nenhum erro JS nem acesso externo.');
  } catch (e) {
    console.error('Falha de integração', errors, external);
    for (const [id, p] of pages) {
      const debug = await p
        .evaluate(() => [document.querySelector('#notice')?.textContent, document.body.innerText.slice(-260)])
        .catch(() => []);
      console.error(id, ...debug);
    }
    throw e;
  } finally {
    await browser.close();
  }
}
main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => server.close());
