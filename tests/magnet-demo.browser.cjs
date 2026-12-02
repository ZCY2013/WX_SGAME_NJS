const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright-core');
const { OrthographicCamera, Vector3 } = require('three');
const { createServer } = require('../tools/serve.cjs');

const output = path.resolve(__dirname, '../.preview/magnet-demo');

async function floorProjection(page) {
  const rect = await page.locator('#board').boundingBox();
  const aspect = rect.width / rect.height;
  const halfHeight = Math.max(7.9, 10.45 / aspect);
  const halfWidth = halfHeight * aspect;
  const camera = new OrthographicCamera(-halfWidth, halfWidth, halfHeight, -halfHeight, 0.1, 70);
  camera.position.set(4.2, 17, 12);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();
  return (x, z) => {
    const point = new Vector3(x, 0, z).project(camera);
    return {
      x: rect.x + (point.x + 1) * rect.width / 2,
      y: rect.y + (1 - point.y) * rect.height / 2,
    };
  };
}

async function read(page, id) {
  return Number(await page.locator(id).textContent());
}

async function run() {
  fs.mkdirSync(output, { recursive: true });
  const server = createServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  let browser;
  try {
    browser = await chromium.launch({
      executablePath: process.env.MAGNET_BROWSER || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
      headless: true,
      args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--disable-gpu-sandbox'],
    });
    const url = `http://127.0.0.1:${server.address().port}/web/magnet-demo/`;
    const errors = [];
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(url);
    await page.locator('#start:enabled').waitFor();
    await page.screenshot({ path: path.join(output, 'desktop.png') });
    await page.click('#start');

    const project = await floorProjection(page);
    let previous = [0, 4.15];
    const origin = project(...previous);
    await page.mouse.move(origin.x, origin.y);
    await page.mouse.down();
    async function dragTo(x, z) {
      const point = project(x, z);
      const distance = Math.hypot(x - previous[0], z - previous[1]);
      await page.mouse.move(point.x, point.y);
      await page.waitForTimeout(Math.ceil(220 * distance) + 180);
      previous = [x, z];
    }

    await dragTo(0, -2.85);
    await dragTo(-1.05, -2.85);
    await dragTo(1.08, -2.85);
    assert.equal(await read(page, '#cargo'), 2);
    await dragTo(0, -2.85);
    await dragTo(0, 4.15);
    assert.equal(await read(page, '#score'), 2, 'two blocks fit through the central gate');
    assert.equal(await read(page, '#cargo'), 0);

    await dragTo(6.8, 4.15);
    await dragTo(6.8, -3.62);
    await dragTo(5.92, -3.62);
    await dragTo(4.2, -4.7);
    await dragTo(3.46, -2.67);
    await dragTo(-1.85, -4.74);
    assert.equal(await read(page, '#cargo'), 4);
    await dragTo(0, -2.45);
    await dragTo(0, 2.45);
    assert.match(await page.locator('#notice').textContent(), /货物太宽/);
    assert.equal(await read(page, '#score'), 2);
    await page.screenshot({ path: path.join(output, 'blocked.png') });

    await dragTo(0, -2.6);
    await dragTo(6.8, -2.6);
    await dragTo(6.8, 4.15);
    await dragTo(0, 4.15);
    await page.mouse.up();
    assert.equal(await read(page, '#score'), 6, 'a full load passes through the wide route');
    await page.locator('#result').waitFor();
    await page.screenshot({ path: path.join(output, 'result.png') });
    await page.click('#retry');
    assert.equal(await read(page, '#score'), 0);
    assert.equal(await read(page, '#time'), 60);

    const mobile = await browser.newPage({
      viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true,
    });
    mobile.on('pageerror', error => errors.push(error.message));
    await mobile.clock.install();
    await mobile.goto(url);
    await mobile.locator('#start').tap();
    const mobileProject = await floorProjection(mobile);
    const touch = await mobile.context().newCDPSession(mobile);
    async function sendTouch(type, x, z) {
      const touchPoints = type === 'touchEnd' ? [] : [mobileProject(x, z)];
      await touch.send('Input.dispatchTouchEvent', { type, touchPoints });
    }
    await sendTouch('touchStart', 0, 4.15);
    await sendTouch('touchMove', 0, -2.85);
    await mobile.waitForTimeout(1800);
    await sendTouch('touchMove', -1.05, -2.85);
    await mobile.waitForTimeout(500);
    await sendTouch('touchEnd');
    assert.equal(await read(mobile, '#cargo'), 1, 'touch drag reaches the first pickup');
    assert(await mobile.evaluate(() => document.documentElement.scrollWidth === innerWidth));
    await mobile.screenshot({ path: path.join(output, 'mobile.png') });
    await mobile.clock.fastForward(60_100);
    await mobile.locator('#result').waitFor();
    assert.equal(await mobile.locator('#result-title').textContent(), '时间到');
    assert.deepEqual(errors, []);
    console.log('PASS magnet demo: both routes, 4-block limit, automatic delivery, win, retry, touch drag and timeout');
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
}

run().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
