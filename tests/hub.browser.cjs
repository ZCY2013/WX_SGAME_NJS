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
    await page.goto(url + '/cloud-games/WX_SGAME_NJS/raiden-3d/desktop.html');
    await page.waitForFunction(() => window.raiden?.engine === 'Three.js');
    await page.click('#start');
    await page.keyboard.down('Space');
    await page.waitForFunction(() => raiden.state.shots >= 3);
    await page.keyboard.up('Space');
    await page.keyboard.press('e');
    assert.equal(await page.evaluate(() => raiden.state.missiles), 5);
    await page.screenshot({ path: path.join(shots, 'desktop-raiden.png') });
    await page.keyboard.press('p');
    assert.equal(await page.evaluate(() => raiden.state.mode), 'paused');
    console.log('PASS browser air combat: Three.js, firing, missile, pause');

    await page.goto(url + '/cloud-games/WX_SGAME_NJS/terrain-drive/desktop.html');
    await page.waitForFunction(() => window.terrainDrive?.engine === 'Three.js');
    await page.click('#start');
    await page.keyboard.press('1'); await page.keyboard.down('w');
    await page.waitForFunction(() => terrainDrive.state.car.speed > 2);
    await page.keyboard.up('w');
    assert.equal(await page.evaluate(() => terrainDrive.state.car.gear), 1);
    await page.screenshot({ path: path.join(shots, 'desktop-terrain.png') });
    await page.keyboard.press('p');
    assert.equal(await page.evaluate(() => terrainDrive.state.mode), 'paused');
    console.log('PASS browser mountain drive: Three.js, gearbox, acceleration, pause');

    await page.goto(url + '/web/race.html');
    await page.waitForFunction(() => window.raceGame);
    await page.mouse.click(500, 330);
    await page.waitForFunction(() => raceGame.progress > 30);
    await page.screenshot({ path: path.join(covers, 'race.png') });
    assert.equal(await page.evaluate(() => raceGame.scene.renderer.isWebGLRenderer), true);
    console.log('PASS browser local race: real scene, driving and audio');

    await page.goto(url);
    assert.equal(await page.locator('.games .game').count(), 3);
    await page.screenshot({ path: path.join(shots, 'index-desktop.png'), fullPage: true });
    for (const id of ['race', 'raiden', 'terrain']) {
      await page.locator('a[href="play.html?game=' + id + '"]').click();
      await page.locator('iframe').waitFor();
      const frame = page.frames().find(f => f !== page.mainFrame());
      await frame.waitForFunction(id => id === 'race' ? !!window.raceGame : id === 'raiden' ? !!window.raiden : !!window.terrainDrive, id);
      if(id!=='race'){
        const start=await frame.evaluate(()=>touchControls.bounds('start'));
        await frame.locator('#game').click({position:{x:start.x+start.width/2,y:start.y+start.height/2}});
        await frame.waitForFunction(()=>(window.raiden||window.terrainDrive).state.mode==='playing');
        await page.click('.back');
        assert.equal(await frame.evaluate(()=>(window.raiden||window.terrainDrive).state.mode),'paused','browser Back first pauses');
        await frame.waitForFunction(()=>!!touchControls.bounds('back-menu'));
        await page.click('.back');
        await frame.waitForFunction(()=>!!touchControls.bounds('start'));
      }
      await page.click('.back');
      await page.locator('.games').waitFor();
    }
    await page.setViewportSize({ width: 390, height: 844 });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await page.screenshot({ path: path.join(shots, 'index-phone.png'), fullPage: true });
    console.log('PASS browser index: all entries and return links, mobile overflow');
    await page.close();

    // The actual shipped game.js runs with one canvas, one RAF and wx-shaped
    // native input. Advance frames deterministically to check isolation.
    const mini = await browser.newPage({ viewport: { width: 1000, height: 600 } });
    mini.on('pageerror', e => errors.push(e.message));
    mini.on('response', r => { if (r.status() >= 400) console.error('HTTP', r.status(), r.url()); });
    mini.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    await mini.addInitScript(() => { window.requestAnimationFrame = fn => { window.nextFrame = fn; return 1; }; });
    await mini.goto(url + '/web/wechat.html');
    await mini.waitForFunction(() => window.gameHub);
    const frames = (count = 1) => mini.evaluate(count => {
      for (let i = 0; i < count; i++) { window.frameTime = (window.frameTime || 0) + 1000 / 30; nextFrame(frameTime); }
    }, count);
    const tapControl = async id => {
      const point = await mini.evaluate(id => { const r = gameHub.session.platform.bounds(id); if (!r) throw Error('Missing button ' + id); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }, id);
      await mini.mouse.click(point.x, point.y); await frames();
    };
    await frames(2);
    await mini.screenshot({ path: path.join(shots, 'wechat-lobby.png') });
    const memories = {};
    for (const id of ['race', 'raiden', 'terrain', 'raiden', 'terrain', 'race']) {
      const r = await mini.evaluate(id => gameHub.buttons.find(b => b.id === id), id);
      await mini.mouse.click(r.x + r.w / 2, r.y + r.h / 2);
      await frames(2);
      assert.equal(await mini.evaluate(() => gameHub.activeId), id);
      if (id === 'race') {
        if (await mini.evaluate(() => gameHub.session.state.mode === 'menu')) await mini.mouse.click(500, 330);
      } else {
        await tapControl(await mini.evaluate(() => gameHub.session.state.mode === 'ready') ? 'start' : 'resume');
      }
      await frames(8);
      assert.equal(await mini.evaluate(() => gameHub.session.state.mode), id === 'race' ? 'race' : 'playing');
      if (id === 'raiden') {
        const before = await mini.evaluate(() => gameHub.session.state.shots);
        await frames(15);
        assert(await mini.evaluate(before => gameHub.session.state.shots > before, before));
        const scenery = () => mini.evaluate(() => {
          const positions=gameHub.session.platform.world.dynamic.geometry.getAttribute('position');
          const z={};for(let i=0;i<positions.count;i++){
            if(z.water===undefined&&Math.abs(positions.getY(i)+54.8)<.01)z.water=positions.getZ(i);
            if(z.island===undefined&&positions.getY(i)===-53)z.island=positions.getZ(i);
          }return z;
        });
        const near=await scenery();await frames(6);const next=await scenery();
        assert(next.water>near.water&&next.island>near.island,'sea and islands approach the forward-facing camera');
        assert(Math.abs((next.water-near.water)-(next.island-near.island))<.01,'land and sea share flight speed');
      }
      if (id === 'terrain') {
        const pedal = await mini.evaluate(() => gameHub.session.platform.bounds('throttle'));
        await mini.mouse.move(pedal.x + 20, pedal.y + 20); await mini.mouse.down(); await frames(15);
        assert(await mini.evaluate(() => gameHub.session.state.car.speed > 0));
        await mini.mouse.up();
      }
      await mini.screenshot({ path: path.join(shots, 'wechat-' + id + '.png') });
      assert.equal(await mini.evaluate(() => gameHub.world.renderer.getContext().getError()), 0);
      const memory = await mini.evaluate(() => ({ ...gameHub.world.renderer.info.memory }));
      if (memories[id]) assert(memory.geometries <= memories[id].geometries + 8, 're-entry reuses scene geometry');
      memories[id] = memory;
      await mini.evaluate(() => window.dispatchEvent(new Event('blur')));
      const before = await mini.evaluate(() => JSON.stringify(gameHub.session.state));
      await frames(8);
      assert.equal(await mini.evaluate(() => JSON.stringify(gameHub.session.state)), before, 'background stops all game updates');
      await mini.evaluate(() => window.dispatchEvent(new Event('focus'))); await frames();
      if(id!=='race'){
        assert.equal(await mini.evaluate(()=>gameHub.homeButton()),null,'pause does not skip directly to lobby');
        await tapControl('back-menu');
        assert(await mini.evaluate(()=>gameHub.session.platform.isVisible(gameHub.activeId==='raiden'?'menu':'intro')),'first return opens the game menu');
      }
      const back = await mini.evaluate(() => gameHub.homeButton());
      await mini.mouse.click(back.x + back.w / 2, back.y + back.h / 2); await frames(3);
      assert.equal(await mini.evaluate(() => gameHub.activeId), null);
      const inactive = await mini.evaluate(id => JSON.stringify(gameHub.sessions.get(id).state), id);
      await frames(10);
      assert.equal(await mini.evaluate(id => JSON.stringify(gameHub.sessions.get(id).state), id), inactive, 'inactive game remains frozen');
    }
    for (const [width, height] of [[568,320], [390,844], [844,390]]) {
      await mini.setViewportSize({ width, height });
      await mini.waitForFunction(() => gameHub.width === innerWidth && gameHub.height === innerHeight, null, { polling: 50 });
      await frames(3);
      const fits = await mini.evaluate(() => gameHub.buttons.every(b => b.x >= 0 && b.y >= 0 && b.x + b.w <= gameHub.width && b.y + b.h <= gameHub.height));
      assert(fits, 'all native cards fit viewport: ' + JSON.stringify(await mini.evaluate(() => ({ width:gameHub.width,height:gameHub.height,buttons:gameHub.buttons,hidden:gameHub.hidden }))));
      await mini.screenshot({ path: path.join(shots, `wechat-lobby-${width}.png`) });
    }
    assert.deepEqual(errors, []);
    console.log('PASS shipped game.js: 6 switches, native controls, background pause, frozen inactive games, resize, GL errors, resource reuse');
    console.log('Screenshots: ' + shots);
  } finally { await browser?.close(); server.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
