const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright-core');
const { OrthographicCamera, Vector3 } = require('three');
const { createServer } = require('../tools/serve.cjs');

const output = path.resolve(__dirname, '../.preview/pinball-demo');

async function launchDrag(page) {
  const rect = await page.locator('#board').boundingBox();
  const aspect = rect.width / rect.height;
  const halfHeight = Math.max(7.2, 7.65 / aspect);
  const halfWidth = halfHeight * aspect;
  const camera = new OrthographicCamera(-halfWidth, halfWidth, halfHeight, -halfHeight, 0.1, 70);
  camera.position.set(2.15, 17, 13.5);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();
  return [4.55, 6.93].map(z => {
    const point = new Vector3(0, 0, z).project(camera);
    return { x: rect.x + (point.x + 1) / 2 * rect.width, y: rect.y + (1 - point.y) / 2 * rect.height };
  });
}

async function run() {
  fs.mkdirSync(output, { recursive: true });
  const server = createServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  let browser;
  try {
    browser = await chromium.launch({
      executablePath: process.env.PINBALL_BROWSER || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
      headless: true,
      args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--disable-gpu-sandbox'],
    });
    const url = `http://127.0.0.1:${server.address().port}/web/pinball-demo/`;
    const errors = [];
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(url);
    await page.screenshot({ path: path.join(output, 'desktop.png') });
    const [from, to] = await launchDrag(page);
    await page.mouse.move(from.x, from.y);
    await page.mouse.down();
    await page.mouse.move(to.x, to.y, { steps: 5 });
    await page.mouse.up();
    await page.waitForFunction(() => document.querySelector('#shots').value === '2');
    await page.waitForFunction(() => {
      const message = document.querySelector('#notice').textContent;
      return message.includes('弹簧芯触发') || message.includes('瞄准下一发');
    });
    await page.waitForFunction(() => document.querySelector('#notice').textContent.includes('瞄准下一发'));
    const firstScore = Number(await page.locator('#score').textContent());
    assert(firstScore >= 6 && firstScore < 18, `central spring launched ${firstScore} bricks`);

    for (let i = 0; i < 8; i++) await page.keyboard.press('ArrowRight');
    await page.keyboard.press('Space');
    await page.waitForFunction(previous => Number(document.querySelector('#score').value) > previous, firstScore);
    await page.waitForFunction(() => !document.querySelector('#result').hidden || document.querySelector('#notice').textContent.includes('瞄准下一发'));
    if (await page.locator('#result').isHidden()) {
      for (let i = 0; i < 8; i++) await page.keyboard.press('ArrowLeft');
      await page.keyboard.press('Space');
    }
    await page.locator('#result').waitFor();
    assert.equal(await page.locator('#result-title').textContent(), '拆塔成功！');
    await page.screenshot({ path: path.join(output, 'result.png') });
    await page.click('#retry');
    assert.equal(await page.locator('#score').textContent(), '0');
    assert.equal(await page.locator('#shots').textContent(), '3');
    await page.close();

    const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    mobile.on('pageerror', error => errors.push(error.message));
    await mobile.goto(url);
    await mobile.screenshot({ path: path.join(output, 'mobile.png') });
    const [touchFrom, touchTo] = await launchDrag(mobile);
    const touch = await mobile.context().newCDPSession(mobile);
    await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [touchFrom] });
    await touch.send('Input.dispatchTouchEvent', {
      type: 'touchMove',
      touchPoints: [{ x: (touchFrom.x + touchTo.x) / 2, y: (touchFrom.y + touchTo.y) / 2 }],
    });
    await touch.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [touchTo] });
    await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    assert.equal(await mobile.locator('#shots').textContent(), '2', 'a touch drag launches one ball');
    await mobile.waitForFunction(() => Number(document.querySelector('#score').value) >= 6);
    assert.deepEqual(errors, []);
    console.log(`PASS pinball demo: spring shot (${firstScore} blocks), side shot, win, reset and mobile launch`);
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
}

run().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
