const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright-core');
const { createServer } = require('../tools/serve.cjs');
const root = path.resolve(__dirname, '..');
const shots = path.join(root, '.preview/hub');
const covers = path.join(root, 'assets/hub');
fs.mkdirSync(shots, { recursive: true }); fs.mkdirSync(covers, { recursive: true });
const executablePath = process.env.GAME_BROWSER || path.join(process.env['ProgramFiles(x86)'] || '', 'Microsoft/Edge/Application/msedge.exe');

(async () => {
  const server = createServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const url = 'http://127.0.0.1:' + server.address().port;
  let browser;
  try {
    browser = await chromium.launch({ executablePath, headless: true, args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--disable-gpu-sandbox'] });
    const page = await browser.newPage({ viewport: { width: 1000, height: 600 } });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('response', r => { if (r.status() >= 400) console.error('HTTP', r.status(), r.url()); });
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    await page.goto(url);
    assert.equal(await page.locator('.game').count(), 1);
    await page.getByRole('link', { name: '开始玩小小赛车手' }).click();
    await page.frameLocator('iframe').locator('canvas').first().waitFor();
    for (const removed of ['raiden-3d','terrain-drive']) {
      const response = await page.request.get(url + '/cloud-games/WX_SGAME_NJS/' + removed + '/index.html');
      assert.equal(response.status(), 404);
    }
    const mini = await browser.newPage({ viewport: { width: 844, height: 390 } });
    mini.on('pageerror', e => errors.push(e.message));
    await mini.goto(url + '/web/wechat.html');
    await mini.waitForFunction(() => window.gameHub?.buttons.length === 1);
    const button = await mini.evaluate(() => gameHub.buttons[0]);
    assert.equal(button.id, 'race');
    await mini.mouse.click(button.x + button.w/2, button.y + button.h/2);
    await mini.waitForFunction(() => gameHub.activeId === 'race');
    await mini.mouse.click(422, 210);
    await mini.waitForFunction(() => gameHub.session.game.progress > 5);
    await mini.mouse.click(422, 360);
    await mini.waitForFunction(() => gameHub.activeId === null);
    await mini.close();

    await page.addInitScript(() => { window.requestAnimationFrame = callback => { window.tick = callback; }; });
    await page.goto(url + '/web/submarine-demo/');
    await page.waitForFunction(() => window.tick);
    async function frames(count) {
      await page.evaluate(count => {
        for(let i=0;i<count;i++) {window.timestamp=(window.timestamp||0)+50;window.tick(window.timestamp);}
      },count);
    }
    await page.click('#dive'); await frames(125);
    assert.match(await page.locator('output').innerText(), /潜水航行/);
    await page.screenshot({path:path.join(shots,'submerged.png')});
    const speed = page.locator('#speed');
    for (const [count, phase] of [[105,/已停稳/],[29,/夹爪合拢/],[18,/吊离水面/],
      [50,/移向路面/],[35,/下放小车/],[24,/夹爪松开/]]) {
      await frames(count);
      assert.match(await page.locator('output').innerText(), phase);
      assert.equal(await speed.innerText(), '0 km/h');
    }
    await frames(30);
    assert.match(await page.locator('output').innerText(), /已返回路面/);
    assert.ok(parseInt(await speed.innerText(), 10) > 0);
    await page.click('#pass'); await frames(110);
    assert.match(await page.locator('output').innerText(), /已绕过/);
    assert.deepEqual(errors, []);
    console.log('PASS single-game index, removed routes, WeChat navigation, optional submarine entrance and exit');
  } finally { if(browser)await browser.close();server.close(); }
})().catch(error=>{console.error(error);process.exitCode=1;});
