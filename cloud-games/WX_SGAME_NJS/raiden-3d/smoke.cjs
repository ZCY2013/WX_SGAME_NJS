// Run npm install in the repository first; GAME_BROWSER may override Chromium.
const assert = require('node:assert/strict');
const { chromium } = require('playwright-core');
const executablePath = process.env.GAME_BROWSER || process.env.CHROMIUM_PATH || (process.platform === 'win32' ? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' : '/usr/bin/chromium');
(async () => {
  const browser = await chromium.launch({ executablePath, headless: true, args: ['--no-sandbox', '--enable-unsafe-swiftshader'] });
  try {
    const page = await browser.newPage({ viewport: { width: 960, height: 600 } });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    // Control rAF time, while keeping real WebGL rendering and gameplay intact.
    await page.addInitScript(() => {
      let callback, now = 0;
      window.requestAnimationFrame = fn => { callback = fn; return 1; };
      window.advanceFrames = count => { for (let i = 0; i < count; i++) { now += 1000 / 60; callback(now); } };
      let seed = 1977;
      Math.random = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    });
    await page.goto(process.argv[2] || 'http://127.0.0.1:8080');
    const advance = n => page.evaluate(n => window.advanceFrames(n), n);
    const state = () => page.evaluate(() => window.raiden.state);
    await advance(1);
    assert.equal((await state()).mode, 'ready');
    await page.click('#start');
    await advance(1);
    assert.equal((await state()).shield, 100);
    assert.equal((await state()).missiles, 6);
    await page.keyboard.down('d'); await advance(30); await page.keyboard.up('d');
    assert.ok((await state()).player.x > 19, 'flight movement');
    await page.keyboard.press('p');
    const paused = await state(); await advance(60);
    assert.equal((await state()).mode, 'paused');
    assert.deepEqual((await state()).enemies, paused.enemies, 'pause freezes enemies');
    await page.click('#resume');
    await page.keyboard.press('e'); await advance(220);
    assert.equal((await state()).missiles, 5);
    assert.ok((await state()).kills >= 1, 'guided missile destroys target');
    assert.ok((await state()).score >= 250);
    // Aim at the nearest target, then hold the real fire input and track it.
    await page.mouse.down();
    for (let i = 0; i < 80; i++) {
      const s = await state(), target = s.enemies[0];
      if (target) await page.mouse.move(480+(target.x-s.player.x)*534/-target.z,300-(target.y-s.player.y)*534/-target.z);
      await advance(4);
    }
    await page.mouse.up();
    assert.ok((await state()).shots > 20, 'held input fires repeatedly');
    assert.ok((await state()).hits > 1, 'cannon shots collide with 3D targets');
    console.log('PASS: flight, pause, missile, cannon hits and scoring');
    await page.click('#pause'); await page.click('#restart');
    // Fight through a full wave using the real aiming and weapon controls.
    await page.mouse.down();
    for (let i=0;i<60;i++) {
      const s=await state(), target=s.enemies[0];
      if(target) await page.mouse.move(480+(target.x-s.player.x)*534/-target.z,300-(target.y-s.player.y)*534/-target.z);
      if(i%10===0) await page.keyboard.press('e');
      await advance(30);
    }
    await page.mouse.up();
    assert.equal((await state()).mode, 'playing', 'active combat survives first wave');
    assert.ok((await state()).wave >= 2, 'next wave and resupply');
    assert.ok((await state()).missiles >= 3, 'missile resupply');
    console.log('PASS: wave progression and resupply');
    await page.setViewportSize({ width: 390, height: 844 }); await advance(1);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 390);
    await page.setViewportSize({ width: 960, height: 600 });
    // No firing: real hostile bullets and escaped enemies eventually deplete shields.
    for (let i=0;i<18 && (await state()).mode !== 'over';i++) await advance(600);
    assert.equal((await state()).mode, 'over', 'shield depletion ends mission');
    await page.click('#restart'); await advance(1);
    assert.equal((await state()).shield, 100);
    assert.equal((await state()).score, 0);
    assert.equal((await state()).wave, 1);
    assert.equal((await state()).mode, 'playing');
    assert.deepEqual(errors, []);
    console.log('PASS: WebGL startup, movement, pause/resume, missiles, cannon hits, scoring, waves/resupply, mobile viewport, shield depletion, game over, restart; no page errors.');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
