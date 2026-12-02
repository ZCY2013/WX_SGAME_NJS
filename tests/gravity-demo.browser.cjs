const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright-core');
const { createServer } = require('../tools/serve.cjs');

const screenshots = path.resolve(__dirname, '../.preview/gravity-demo');

async function play() {
  fs.mkdirSync(screenshots, { recursive: true });
  const server = createServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  let browser;
  try {
    browser = await chromium.launch({
      executablePath: process.env.GRAVITY_BROWSER || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
      headless: true,
      args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--disable-gpu-sandbox'],
    });
    const url = `http://127.0.0.1:${server.address().port}/web/gravity-demo/`;
    const errors = [];
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(url);
    await page.screenshot({ path: path.join(screenshots, 'desktop.png') });

    await page.keyboard.press('ArrowUp');
    await page.waitForFunction(() => document.querySelector('#charge').value === '1');
    await page.keyboard.press('ArrowRight');
    await page.locator('.arena.hit').waitFor();
    await page.waitForFunction(() => document.querySelector('#notice').textContent.startsWith('已回到起点'));
    assert.equal(await page.locator('#charge').textContent(), '0');
    assert.equal(await page.locator('#flips').textContent(), '0');

    await page.keyboard.press('ArrowUp');
    await page.waitForFunction(() => document.querySelector('#charge').value === '1');
    await page.keyboard.press('ArrowLeft');
    await page.waitForTimeout(1050);
    await page.getByRole('button', { name: '重力向下' }).click();
    await page.waitForTimeout(1050);
    await page.screenshot({ path: path.join(screenshots, 'shelf.png') });
    const rect = await page.locator('#room').boundingBox();
    await page.mouse.move(rect.x + rect.width * 0.4, rect.y + rect.height * 0.53);
    await page.mouse.down();
    await page.mouse.move(rect.x + rect.width * 0.62, rect.y + rect.height * 0.53, { steps: 5 });
    await page.mouse.up();
    await page.locator('#result').waitFor();
    assert.match(await page.locator('#summary').textContent(), /4 次/);
    await page.screenshot({ path: path.join(screenshots, 'escaped.png') });
    await page.click('#retry');
    assert.equal(await page.locator('#charge').textContent(), '0');
    await page.close();

    const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    mobile.on('pageerror', error => errors.push(error.message));
    await mobile.goto(url);
    await mobile.screenshot({ path: path.join(screenshots, 'mobile.png') });
    const bounds = await mobile.locator('#room').boundingBox();
    const touch = await mobile.context().newCDPSession(mobile);
    const x = bounds.x + bounds.width / 2;
    const y = bounds.y + bounds.height / 2;
    await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y: y + 62 }] });
    await touch.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y }] });
    await touch.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y: y - 62 }] });
    await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await mobile.waitForFunction(() => document.querySelector('#charge').value === '1');
    assert.equal(await mobile.getByRole('button', { name: '重力向上' }).getAttribute('aria-pressed'), 'true');
    assert(await mobile.evaluate(() => document.documentElement.scrollWidth === innerWidth));
    assert.deepEqual(errors, []);
    console.log('PASS gravity demo: battery, trap and reset, four-flip escape, mouse, keyboard and mobile swipe');
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
}

play().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
