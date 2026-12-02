const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { chromium } = require('playwright-core');
const { buildSync } = require('esbuild');
const { createServer } = require('../tools/serve.cjs');

const screenshots = path.resolve(__dirname, '../.preview/driving-demos');
const step = 1 / 90;

function checkGames() {
  const { outputFiles } = buildSync({
    entryPoints: [path.resolve(__dirname, '../js/driving-world.js')],
    bundle: true, platform: 'node', format: 'cjs', write: false,
  });
  const module = { exports: {} };
  vm.runInNewContext(outputFiles[0].text, { module });
  const { CARGO_LEVELS, arenaRadius, games } = module.exports;
  function run(mode, state, seconds, control) {
    for (let tick = 0; tick < Math.round(seconds / step) && state.won === null; tick++) {
      games[mode].step(state, { steer: 0, ...control }, step);
    }
  }

  const delivery = games.cargo.create();
  const route = [[-2.2, 5.2], [-1.64, 2.84], [-0.05, 1.4], [1.05, -0.86], [0.8, -2.1],
    [0.13, -3.35], [-1.05, -5.5], [-0.85, -8.1], [-0.8, -9.65]];
  let waypoint = 0;
  for (let tick = 0; tick < 2700 && delivery.won === null && waypoint < route.length; tick++) {
    const [x, z] = route[waypoint];
    const dx = x - delivery.car.x;
    const dz = z - delivery.car.z;
    if (Math.hypot(dx, dz) < 0.81) {
      waypoint++;
      continue;
    }
    const error = Math.atan2(dx, -dz) - delivery.car.angle;
    const steer = Math.max(-1, Math.min(1, Math.atan2(Math.sin(error), Math.cos(error)) * 2.7));
    games.cargo.step(delivery, { gas: delivery.car.speed < 3.1, steer }, step);
  }
  assert(delivery.won && delivery.crates.every(crate => !crate.loose), 'a slow slalom delivers all three crates');
  for (let index = 1; index < CARGO_LEVELS.length; index++) {
    const level = games.cargo.create(index);
    const { guide, finish, gates } = level.road;
    const points = [...guide, [finish.x, finish.z]];
    let next = 0;
    for (let tick = 0; tick < 3800 && level.won === null && next < points.length; tick++) {
      const [x, z] = points[next];
      const dx = x - level.car.x;
      const dz = z - level.car.z;
      if (Math.hypot(dx, dz) < 1.05) { next++; continue; }
      const error = Math.atan2(dx, -dz) - level.car.angle;
      const steer = Math.max(-1, Math.min(1, Math.atan2(Math.sin(error), Math.cos(error)) * 2.8));
      games.cargo.step(level, { gas: level.car.speed < 2.65, steer }, step);
    }
    assert.equal(level.gate, gates.length, level.road.title);
    assert(level.won && level.crates.every(crate => !crate.loose), level.road.title);
  }
  const rushed = games.cargo.create();
  run('cargo', rushed, 2, { gas: true });
  run('cargo', rushed, 2, { gas: true, steer: 1 });
  assert(rushed.crates.some(crate => crate.loose), 'a sudden turn drops cargo');

  for (let index = 0; index < games.parking.levels.length; index++) {
    const parking = games.parking.create(index);
    if (index < 2) {
      run('parking', parking, 0.1, { reverse: true, steer: index === 0 ? -1 : 1 });
      assert.notEqual(parking.car.angle, parking.trailer.angle, 'the hitch articulates while steering');
    }
    for (let tick = 0; tick < 225 && !parking.status.startsWith('挂车已经进位') && parking.won === null; tick++) {
      games.parking.step(parking, { reverse: true, steer: 0 }, step);
    }
    assert(parking.status.startsWith('挂车已经进位'), parking.lot.title);
    run('parking', parking, 1, {});
    assert.equal(parking.won, true, parking.lot.title);
  }
  const rushedParking = games.parking.create(3);
  run('parking', rushedParking, 5, { reverse: true });
  assert.equal(rushedParking.won, false, 'contact fails the no-scrape level');

  const arena = games.arena.create();
  run('arena', arena, 0.7, { gas: true, boost: true });
  run('arena', arena, 0.86, {});
  assert(arena.rivals[0].out && !arena.rivals[1].out && arena.edgeGuard, 'a straight opening rush can knock out the first rival');

  const guarded = games.arena.create();
  run('arena', guarded, step, { boost: true });
  run('arena', guarded, step, { gas: true, reverse: true });
  assert.equal(guarded.burst, 0, 'brake cancels a boost even if gas is held');
  Object.assign(guarded.car, { x: 9, z: 0, speed: 0 });
  Object.assign(guarded.rivals[0], { x: -9, z: 0 });
  run('arena', guarded, step, {});
  assert(guarded.edgeGuard && !guarded.car.out && !guarded.rivals[0].out, 'the extended floor is playable for both the player and rivals');
  guarded.car.x = arenaRadius + 1;
  run('arena', guarded, step, {});
  assert(!guarded.edgeGuard && !guarded.car.out && Math.hypot(guarded.car.x, guarded.car.z) < arenaRadius - 1);
  assert.equal(guarded.car.speed, 0);
  assert(guarded.car.x * Math.sin(guarded.car.angle) - guarded.car.z * Math.cos(guarded.car.angle) < 0);
  guarded.car.x = arenaRadius + 1;
  run('arena', guarded, step, {});
  assert.equal(guarded.won, false, 'the second ring-out ends the round');

  for (let index = 0; index < games.arena.levels.length; index++) {
    const game = games.arena.create(index);
    assert.equal(game.rivals.length, 2, game.arena.title);
    for (let attempt = 0; attempt < 90 && game.won === null; attempt++) {
      const { car, rivals } = game;
      const distance = rival => Math.hypot(rival.x - car.x, rival.z - car.z);
      const [target] = rivals.filter(rival => !rival.out).sort((a, b) => distance(a) - distance(b));
      const nearEdge = Math.hypot(car.x, car.z) > arenaRadius - 1.75;
      const angle = nearEdge ? Math.atan2(-car.x, car.z) : Math.atan2(target.x - car.x, car.z - target.z);
      const error = Math.atan2(Math.sin(angle - car.angle), Math.cos(angle - car.angle));
      const reverse = nearEdge && Math.abs(error) > 1.3;
      const steer = Math.abs(error) < 0.13 ? 0 : Math.sign(error) * (reverse ? -1 : 1);
      const boost = !nearEdge && distance(target) > 1.7 && distance(target) < 6.5 && Math.abs(error) < 0.25 && game.cooldown === 0;
      run('arena', game, 20 * step, { steer, gas: !reverse, reverse, boost });
    }
    assert.equal(game.won, true, game.arena.title);
    assert(game.rivals.every(rival => rival.out), game.arena.title);
  }
  const incline = games.arena.create(1);
  run('arena', incline, 0.4, {});
  assert(incline.car.x > 0.08 && incline.rivals.every(rival => rival.pushX > 0), 'the slope pulls all vehicles downhill');
  incline.elapsed = 5.5;
  run('arena', incline, step, {});
  assert.equal(incline.fieldZ, -1, 'slope direction changes');
  const turntable = games.arena.create(2);
  const startZ = turntable.car.z;
  run('arena', turntable, 0.4, {});
  assert(turntable.rotation > 0.15 && turntable.car.x > startZ * 0.1, 'the turntable carries idle vehicles');
  const wind = games.arena.create(3);
  run('arena', wind, 0.35, {});
  assert.equal(wind.car.x, 0, 'the field starts in a lull');
  wind.elapsed = 2;
  run('arena', wind, 0.25, {});
  assert(wind.fieldStrength > 0 && wind.car.x > 0.03, 'the gust pushes vehicles sideways');
}

async function checkBrowser() {
  fs.mkdirSync(screenshots, { recursive: true });
  const server = createServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  let browser;
  try {
    browser = await chromium.launch({
      executablePath: process.env.DRIVING_BROWSER || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
      headless: true,
      args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--disable-gpu-sandbox'],
    });
    const base = `http://127.0.0.1:${server.address().port}/web/driving-demos/`;
    const errors = [];
    for (const mode of ['cargo', 'parking', 'arena']) {
      const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
      page.on('pageerror', error => errors.push(error.message));
      const response = await page.goto(base + mode + '/');
      assert.equal(response.status(), 200);
      await page.waitForFunction(() => document.querySelector('#board').width > 300);
      await page.screenshot({ path: path.join(screenshots, mode + '.png') });
      const secondaryBefore = await page.locator('#secondary').textContent();
      const key = mode === 'cargo' ? 'w' : mode === 'parking' ? 's' : 'Space';
      await page.keyboard.down(key);
      await page.waitForFunction(value => document.querySelector('#secondary').textContent !== value, secondaryBefore);
      await page.keyboard.up(key);
      await page.click('#reset');
      assert.equal(await page.locator('#secondary').textContent(), secondaryBefore);
      await page.close();
    }

    const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    mobile.on('pageerror', error => errors.push(error.message));
    await mobile.goto(base + 'arena/');
    await mobile.waitForFunction(() => document.querySelector('#board').width > 300);
    await mobile.screenshot({ path: path.join(screenshots, 'arena-phone.png') });
    assert(await mobile.evaluate(() => document.documentElement.scrollWidth === innerWidth));
    const center = async (selector, id) => {
      const box = await mobile.locator(selector).boundingBox();
      return { x: box.x + box.width / 2, y: box.y + box.height / 2, id };
    };
    const steering = await center('.steering', 1);
    const boost = await center('[data-control="boost"]', 2);
    const touch = await mobile.context().newCDPSession(mobile);
    await touch.send('Input.dispatchTouchEvent', {
      type: 'touchStart', touchPoints: [steering, boost],
    });
    await mobile.waitForFunction(() => document.querySelector('#secondary').textContent.includes('秒'));
    await touch.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ ...steering, x: steering.x + 24 }, boost] });
    await mobile.waitForFunction(() => {
      const steer = Number(document.querySelector('.steering').style.getPropertyValue('--steer'));
      return steer > 0 && steer < 1;
    });
    await touch.send('Input.dispatchTouchEvent', { type: 'touchCancel', touchPoints: [] });
    await mobile.waitForFunction(() => Number(document.querySelector('.steering').style.getPropertyValue('--steer')) === 0);
    await mobile.setViewportSize({ width: 320, height: 568 });
    assert(await mobile.evaluate(() => document.documentElement.scrollWidth === innerWidth));
    assert.deepEqual(errors, []);
    console.log('PASS twelve driving levels, no-scrape failure, three web pages, keyboard and touch');
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
}

Promise.resolve().then(checkGames).then(checkBrowser).catch(error => {
  console.error(error);
  process.exitCode = 1;
});
