const assert = require('node:assert/strict');
const path = require('node:path');
const { chromium } = require('playwright-core');
const { createServer } = require('../tools/serve.cjs');

(async () => {
  const server = createServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  let browser;
  try {
    browser = await chromium.launch({
      executablePath: process.env.GAME_BROWSER || path.join(process.env['ProgramFiles(x86)'], 'Microsoft/Edge/Application/msedge.exe'),
      args: ['--enable-gpu', '--enable-unsafe-swiftshader'],
    });
    const page = await browser.newPage({ viewport: { width: 700, height: 360 } });
    page.on('pageerror', e => console.error(e.stack));
    page.on('console', m => { if (['error','warning'].includes(m.type())) console.log(m.type(), m.text().slice(0,400)); });
    const requests = [];
    page.on('request', r => requests.push(new URL(r.url()).pathname));
    const wait = fn => page.waitForFunction(fn, null, { polling: 200, timeout: 180000 });
    await page.goto('http://127.0.0.1:' + server.address().port + '/web/wechat.html');
    await wait(() => window.gameHub?.buttons.some(b => b.id === 'ski'));
    const card = await page.evaluate(() => gameHub.buttons.find(b => b.id === 'ski'));
    const enter = () => page.mouse.click(card.x + card.w / 2, card.y + card.h / 2);
    assert(!requests.includes('/ski/game.js'));
    await page.route('**/ski/game.js', r => r.abort(), { times: 1 });
    await enter();
    await wait(() => gameHub.error && !gameHub.loading);
    await enter();
    await wait(() => gameHub.activeId === 'ski' || gameHub.error);
    assert.equal(await page.evaluate(() => gameHub.error), '');
    assert(!requests.some(p => p.startsWith('/ski-scenery/')));
    await page.mouse.click(434, 302);
    await wait(() => gameHub.session?.state.mode === 'run' && gameHub.session.state.speed > 0);
    await page.mouse.move(210,175); await page.mouse.down(); await page.mouse.move(270,175);
    await wait(() => gameHub.session.state.steer > 0.2);
    await page.mouse.up();
    await page.mouse.click(55,28);
    await wait(() => !gameHub.activeId);
    await enter();
    await wait(() => gameHub.session?.state.mode === 'title');
    await page.mouse.click(270,302);
    await page.mouse.click(434,302);
    await wait(() => gameHub.session?.state.mountain === '天脊峰' && gameHub.session.state.mode === 'run');
    assert.equal(requests.filter(p => p === '/ski-scenery/game.js').length, 1);
    await wait(() => performance.getEntriesByType('resource').some(e => e.name.endsWith('/ski-scenery/tianji_vista.jpg')));
    console.log('PASS native ski package retry, touch steering, return, optional mountain scenery');
  } finally { if (browser) await browser.close(); server.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
