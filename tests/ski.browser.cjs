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
    const page = await browser.newPage({ viewport: { width: 700, height: 360 }, deviceScaleFactor: 2 });
    const errors = [];
    page.on('pageerror', e => { errors.push(e.message); console.error(e.stack); });
    await page.addInitScript(() => {
      window.hudUploads = [];
      const upload = WebGL2RenderingContext.prototype.texSubImage2D;
      WebGL2RenderingContext.prototype.texSubImage2D = function (...args) {
        const image = args[args.length - 1];
        if (gameActive() && image instanceof HTMLCanvasElement) hudUploads.push([image.width, image.height]);
        return upload.apply(this, args);
      };
      function gameActive() { return window.gameHub?.activeId === 'ski'; }
      window.webAudioCalls = 0;
      window.AudioContext = function () {
        window.webAudioCalls++;
        throw Error('Unexpected Web Audio on the native ski path');
      };
      for (const method of ['setTargetAtTime', 'exponentialRampToValueAtTime']) {
        AudioParam.prototype[method] = () => { throw Error('Unexpected native AudioParam automation'); };
      }
      const AudioElement = window.Audio;
      window.skiPlayers = [];
      window.Audio = function (...args) {
        const audio = new AudioElement(...args);
        audio.addEventListener('playing', () => {
          if (audio.src.endsWith('/ski/glide.wav') && !skiPlayers.includes(audio)) skiPlayers.push(audio);
        });
        return audio;
      };
    });
    page.on('console', m => { if (['error','warning'].includes(m.type())) console.log(m.type(), m.text().slice(0,400)); });
    const requests = [];
    page.on('request', r => requests.push(new URL(r.url()).pathname));
    const wait = async fn => {
      try {
        await page.waitForFunction(fn, null, { polling: 200, timeout: 180000 });
      } catch (error) {
        console.error(String(fn), await page.evaluate(() => ({
          active: gameHub.activeId, hidden: gameHub.hidden, loading: gameHub.loading?.stage,
          error: gameHub.error, players: window.skiPlayers.length, webAudioCalls: window.webAudioCalls,
        })));
        throw error;
      }
    };
    await page.goto('http://127.0.0.1:' + server.address().port + '/web/wechat.html');
    await wait(() => window.gameHub?.buttons.some(b => b.id === 'ski'));
    const card = await page.evaluate(() => gameHub.buttons.find(b => b.id === 'ski'));
    const enter = () => page.mouse.click(card.x + card.w / 2, card.y + card.h / 2);
    assert(!requests.includes('/ski/game.js'));
    await enter();
    await wait(() => gameHub.activeId === 'ski' || gameHub.error);
    assert.equal(await page.evaluate(() => gameHub.error), '');
    assert(!requests.some(p => p.startsWith('/ski-scenery/')));
    assert.equal(await page.evaluate(() => skiPlayers.length), 0);
    await wait(() => !gameHub.session.shouldRender(performance.now() + 500));
    assert(await page.evaluate(() => {
      const c = gameHub.session.sceneCanvas;
      return c.width === 700 && c.height === 360 && gameHub.overlay.width === 1400 &&
        gameHub.overlay.height === 720 && c.getContext('webgl2') === gameHub.world.renderer.getContext();
    }));
    await page.evaluate(() => {
      const screen = gameHub.session, present = screen.present;
      screen.present = function (...args) {
        present.apply(this, args);
        if (gameHub.session?.state.mode !== 'run') return;
        screen.present = present;
        const gl = gameHub.world.renderer.getContext(), w = gl.drawingBufferWidth, h = gl.drawingBufferHeight;
        const pixels = new Uint8Array(w * h * 4), colors = new Set();
        gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
        for (let y = Math.floor(h / 3); y < h * 0.8; y += 8) for (let x = 15; x < w - 15; x += 8) {
          const i = (y * w + x) * 4;
          colors.add((pixels[i] >> 3) * 1024 + (pixels[i + 1] >> 3) * 32 + (pixels[i + 2] >> 3));
        }
        window.skiSceneColors = colors.size;
      };
    });
    await page.mouse.click(434, 302);
    await wait(() => gameHub.session?.state.mode === 'run' && gameHub.session.state.speed > 0);
    await wait(() => skiPlayers.length === 1 && !skiPlayers[0].paused && skiPlayers[0].currentTime > 0);
    assert(await page.evaluate(() => skiSceneColors > 12), 'visible mountain scene below the HUD');
    await page.evaluate(() => gameHub.session.memoryWarning());
    await wait(() => gameHub.session.state.landscapeScale === 0.58);
    assert(await page.evaluate(() => gameHub.session.sceneCanvas.width === 700 && gameHub.overlay.width === 1400));
    await wait(() => hudUploads.some(([w, h]) => w === 264 && h === 90));
    await page.evaluate(() => dispatchEvent(new Event('blur')));
    await wait(() => gameHub.hidden && skiPlayers[0].paused);
    await page.evaluate(() => dispatchEvent(new Event('focus')));
    await wait(() => !gameHub.hidden && !skiPlayers[0].paused);
    await page.mouse.move(210,175); await page.mouse.down(); await page.mouse.move(270,175);
    await wait(() => gameHub.session.state.steer > 0.2);
    await page.mouse.up();
    // Some devices cannot explicitly lose the context. Exercise individual resource deletion.
    await page.evaluate(() => {
      const gl = gameHub.session.sceneCanvas.getContext('webgl2'), extension = gl.getExtension;
      gl.getExtension = function (name) {
        return name === 'WEBGL_lose_context' ? null : extension.call(this, name);
      };
      window.skiGL = gl;
      const draw = gl.getParameter(gl.CURRENT_PROGRAM);
      window.skiProgram = draw;
      if (!draw) throw Error('Expected an active ski shader');
    });
    await page.mouse.click(55,28);
    await wait(() => !gameHub.activeId);
    await wait(() => !gameHub.sessions.has('ski') && !gameHub.world.background &&
      skiPlayers[0].paused && !skiPlayers[0].hasAttribute('src'));
    assert.equal(await page.evaluate(() => skiGL.isProgram(skiProgram) || skiGL.isContextLost()), false);
    // Also cover devices where the display context is occupied and only an offscreen WebGL2 canvas is available.
    await page.evaluate(() => { gameHub.world.shareSkiContext = () => null; });
    await enter();
    await wait(() => gameHub.session?.state.mode === 'title');
    assert(await page.evaluate(() => !gameHub.session.present &&
      gameHub.session.sceneCanvas.getContext('webgl2') !== gameHub.world.renderer.getContext()));
    await page.mouse.click(270,302);
    await page.mouse.click(434,302);
    await wait(() => gameHub.session?.state.mountain === '天脊峰' && gameHub.session.state.mode === 'run');
    await wait(() => skiPlayers.length === 2 && !skiPlayers[1].paused && skiPlayers[1].currentTime > 0);
    assert.equal(await page.evaluate(() => window.webAudioCalls), 0);
    assert.equal(requests.filter(p => p === '/ski-scenery/game.js').length, 1);
    await wait(() => performance.getEntriesByType('resource').some(e => e.name.endsWith('/ski-scenery/tianji_vista.jpg')));
    await page.reload();
    await wait(() => window.gameHub?.buttons.some(b => b.id === 'ski'));
    await page.route('**/ski/game.js', r => r.abort(), { times: 1 });
    await enter();
    await wait(() => gameHub.error && !gameHub.loading);
    await enter();
    await wait(() => gameHub.activeId === 'ski' || gameHub.error);
    assert.equal(await page.evaluate(() => gameHub.error), '');
    assert.deepEqual(errors, []);
    console.log('PASS ski audio on direct entry and re-entry, native package retry, steering and scenery');
  } finally { if (browser) await browser.close(); server.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
