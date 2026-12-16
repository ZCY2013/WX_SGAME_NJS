// Compare both renderers on the same route. Run on an idle GPU for meaningful timings.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright-core');
const { createServer } = require('../tools/serve.cjs');

async function main() {
  const mountains = ['hanyan', 'tianji', 'danya'];
  const mountain = process.argv[2] || 'hanyan';
  assert(mountains.includes(mountain), 'Choose hanyan, tianji or danya');
  const server = createServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const output = path.resolve(__dirname, '../.preview/ski-three', mountain === 'hanyan' ? '' : mountain);
  fs.mkdirSync(output, { recursive: true });
  let browser;
  try {
    browser = await chromium.launch({
      executablePath: process.env.GAME_BROWSER || path.join(process.env['ProgramFiles(x86)'], 'Microsoft/Edge/Application/msedge.exe'),
      args: ['--enable-gpu', '--use-angle=d3d11', '--ignore-gpu-blocklist'],
    });
    const refs = [];
    for (const backend of ['legacy', 'three']) {
      const page = await browser.newPage({ viewport: { width: 852, height: 393 }, deviceScaleFactor: 3 });
      const errors = [];
      page.on('pageerror', e => { errors.push(e.message); console.error(e.message); });
      page.on('console', m => { if (m.type() === 'error') { errors.push(m.text()); console.error(m.text()); } });
      await page.addInitScript(backend => {
        localStorage.setItem('ski:renderer', JSON.stringify(backend));
        let seed = 1002;
        Math.random = () => { seed = (Math.imul(1664525, seed) + 1013904223) >>> 0; return seed / 4294967296; };
      }, backend);
      await page.goto('http://127.0.0.1:' + server.address().port + '/web/wechat.html');
      await page.waitForFunction(() => window.gameHub?.buttons.some(b => b.id === 'ski'));
      const card = await page.evaluate(() => gameHub.buttons.find(b => b.id === 'ski'));
      await page.mouse.click(card.x + card.w / 2, card.y + card.h / 2);
      await page.waitForFunction(() => gameHub.session?.state.mode === 'title' || gameHub.error, null, { timeout: 180000 });
      assert.equal(await page.evaluate(() => gameHub.error), '');
      assert.equal(await page.evaluate(() => gameHub.session.state.renderer), backend);
      await page.waitForFunction(() => !gameHub.session.shouldRender());
      if (backend === 'three') await page.screenshot({ path: path.join(output, 'menu.png') });
      console.log(backend, 'ready');
      await page.evaluate(() => {
        const s = gameHub.session, frame = s.frame, present = s.present, gl = gameHub.world.renderer.getContext();
        // Pixel comparisons use a fixed delta and a synchronous terrain strip update.
        // Restore the real clock and worker before the timed descent.
        const createWorker = wx.createWorker;
        wx.createWorker = undefined;
        let n = 0, start = 0, last = 0, actionStep = -1;
        const taps = (kind, id, x, y) => gameHub.touch(kind, { changedTouches: [{ identifier: id, clientX: x, clientY: y }] });
        function actions(step) {
          if (step === 0) taps('TouchStart', 1, 270, 196);
          if (step === 3) taps('TouchMove', 1, 295, 196);
          if (step === 26) taps('TouchEnd', 1, 295, 196);
          if (step === 30) taps('TouchStart', 2, 700, 335);
          if (step === 43) taps('TouchEnd', 2, 700, 335);
          if (step === 56) taps('TouchStart', 3, 785, 335);
          if (step === 85) taps('TouchEnd', 3, 785, 335);
        }
        const stamps = [];
        window.skiShots = [];
        s.frame = time => {
          if (s.state.mode !== 'run') return frame(time);
          n++;
          if (n <= 150) { actions(n % 100); return frame(20000 + n * 1000 / 30); }
          if (n === 151) { wx.createWorker = createWorker; s.hide(); s.show(); }
          if (start) {
            const step = Math.floor((performance.now() - start) * .03);
            while (actionStep < step) actions(++actionStep % 126);
          }
          return frame(time);
        };
        s.present = function (...args) {
          present.apply(this, args);
          if (n === 42 || n === 75 || n === 135) {
            const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight;
            const bytes = new Uint8Array(w * h * 4);
            gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, bytes);
            const image = document.createElement('canvas'); image.width = w; image.height = h;
            const c = image.getContext('2d'), data = c.createImageData(w, h);
            for (let y = 0; y < h; y++) data.data.set(bytes.subarray((h - y - 1) * w * 4, (h - y) * w * 4), y * w * 4);
            c.putImageData(data, 0, 0); skiShots.push(image.toDataURL());
          }
          if (n < 200) return;
          last = performance.now(); start ||= last; stamps.push(last);
          if (last - start < 32000) return;
          const ds = stamps.slice(1).map((t, i) => t - stamps[i]).sort((a, b) => a - b);
          const windows = Array.from({ length: 16 }, (_, i) => stamps.filter(t => t > start + i * 2000 && t <= start + (i + 1) * 2000).length / 2);
          const debug = gl.getExtension('WEBGL_debug_renderer_info');
          window.skiResult = { backend: s.state.renderer, fps: 1000 * ds.length / (last - start), p95ms: ds[Math.ceil(.95 * ds.length) - 1],
            worst2s: Math.min(...windows), scale: s.state.landscapeScale, worker: s.state.terrainWorker,
            gpu: debug && gl.getParameter(debug.UNMASKED_RENDERER_WEBGL), glError: gl.getError() };
          s.frame = frame; s.present = present;
        };
      });
      for (let i = 0; i < mountains.indexOf(mountain); i++) await page.mouse.click(222, 327);
      await page.mouse.click(111, 327);
      await page.waitForFunction(() => gameHub.session?.state.mode === 'run' || gameHub.error, null, { timeout: 180000 });
      assert.equal(await page.evaluate(() => gameHub.session.state.mountain), ['寒烟山', '天脊峰', '丹崖谷'][mountains.indexOf(mountain)]);
      assert.equal(await page.evaluate(() => gameHub.session.state.renderer), backend);
      await page.waitForFunction(() => window.skiResult || gameHub.error, null, { timeout: 180000 });
      assert.equal(await page.evaluate(() => gameHub.error), '');
      const result = await page.evaluate(() => skiResult);
      console.log(JSON.stringify(result));
      assert.equal(result.glError, 0); assert.equal(result.scale, 1); assert.deepEqual(errors, []);
      const shots = await page.evaluate(() => skiShots);
      assert.equal(shots.length, 3);
      shots.forEach((shot, i) => fs.writeFileSync(path.join(output, backend + '-' + i + '.png'), Buffer.from(shot.split(',')[1], 'base64')));
      if (backend === 'legacy') refs.push(...shots);
      else {
        const errors = await page.evaluate(async ({ shots, refs }) => {
          const pixels = async url => {
            const image = new Image(); image.src = url; await image.decode();
            const c = document.createElement('canvas'); c.width = image.width; c.height = image.height;
            const ctx = c.getContext('2d'); ctx.drawImage(image, 0, 0);
            return ctx.getImageData(0, 0, c.width, c.height).data;
          };
          return Promise.all(shots.map(async (shot, i) => {
            const [a, b] = await Promise.all([pixels(shot), pixels(refs[i])]);
            let total = 0;
            for (let j = 0; j < a.length; j++) if (j % 4 !== 3) total += Math.abs(a[j] - b[j]);
            return total / (a.length * .75);
          }));
        }, { shots, refs });
        console.log('Mean absolute RGB differences (0–255)', errors);
        assert(errors.every(e => e < .5), 'Three and legacy differ on the fixed route');
      }
      await page.close();
    }
  } finally { await browser?.close(); server.close(); }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
