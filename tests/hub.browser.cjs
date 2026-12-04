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
    assert.equal(await page.locator('.game').count(), 3);
    await page.getByRole('link', { name: '开始玩雪迹' }).click();
    assert.equal(await page.title(), '雪迹 Cold Smoke');
    assert.equal(await page.locator('#go').textContent(), '自由滑');
    await page.goBack();
    await page.getByRole('link', { name: '开始玩小小赛车手' }).click();
    await page.frameLocator('iframe').locator('canvas').first().waitFor();
    for (const removed of ['raiden-3d','terrain-drive']) {
      const response = await page.request.get(url + '/cloud-games/WX_SGAME_NJS/' + removed + '/index.html');
      assert.equal(response.status(), 404);
    }
    // Release the first race renderer before starting a second WebGL game in the simulator.
    await page.goto('about:blank');
    const mini = await browser.newPage({ viewport: { width: 844, height: 390 }, hasTouch: true });
    const packages = [];
    mini.on('request', request => {
      const route = new URL(request.url()).pathname.match(/^\/([^/]+)\/game\.js$/);
      if (route) packages.push(route[1]);
    });
    mini.on('pageerror', e => errors.push(e.message));
    mini.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    await mini.addInitScript(() => {
      window.unsupportedUnpackCalls = 0;
      for (const api of [window.WebGLRenderingContext, window.WebGL2RenderingContext]) {
        if (!api) continue;
        const pixelStorei = api.prototype.pixelStorei;
        api.prototype.pixelStorei = function (parameter, value) {
          if (parameter === 0x9243) { // UNPACK_COLORSPACE_CONVERSION_WEBGL
            window.unsupportedUnpackCalls++;
            throw new Error('UNPACK_COLORSPACE_CONVERSION_WEBGL is not supported in wechat');
          }
          return pixelStorei.call(this, parameter, value);
        };
      }
      window.observedAudio = new Set();
      window.playedAudio = new Set();
      const play = HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play = function () {
        if (!window.observedAudio.has(this)) {
          window.observedAudio.add(this);
          this.addEventListener('playing', () => window.playedAudio.add(new URL(this.src).pathname));
        }
        return play.call(this);
      };
    });
    await mini.goto(url + '/web/wechat.html');
    await mini.waitForFunction(() => window.gameHub?.buttons.length === 6 && gameHub.covers.size === 6);
    assert.equal(await mini.evaluate(() => window.unsupportedUnpackCalls), 0, 'lobby texture uploads support WeChat WebGL');
    await mini.screenshot({ path: path.join(shots, 'minigame-lobby.png') });
    async function tap(rect) {
      await mini.mouse.click(rect.x + rect.w / 2, rect.y + rect.h / 2);
    }
    async function launch(id) {
      await tap(await mini.evaluate(id => gameHub.buttons.find(card => card.id === id), id));
      await mini.waitForFunction(id => gameHub.activeId === id, id);
    }
    async function home() {
      await tap(await mini.evaluate(() => gameHub.homeButton()));
      await mini.waitForFunction(() => gameHub.activeId === null);
      await mini.waitForFunction(() => [...window.observedAudio].every(audio => audio.paused));
    }
    async function choose(index) {
      await mini.waitForFunction(() => gameHub.session.game === null && gameHub.session.levelButtons.length === 4);
      await tap(await mini.evaluate(index => gameHub.session.levelButtons[index], index));
      await mini.waitForFunction(index => gameHub.session.game?.levelIndex === index, index);
    }
    async function heard(asset) {
      await mini.waitForFunction(asset => window.playedAudio.has(asset), asset);
    }
    const button = await mini.evaluate(() => gameHub.buttons[0]);
    assert.equal(button.id, 'race');
    assert.deepEqual(packages, [], 'opening the lobby loads no game packages');
    // A native task with no completion callback must not block the next tap.
    await mini.evaluate(() => {
      const original = wx.loadSubpackage;
      wx.loadSubpackage = options => {
        window.stalledPackage = options;
        wx.loadSubpackage = original;
      };
    });
    await tap(button);
    await mini.waitForFunction(() => window.stalledPackage && gameHub.loading?.name === 'race');
    await tap(await mini.evaluate(() => gameHub.cancelLoadButton()));
    await mini.waitForFunction(() => !gameHub.loading);
    // A completed download after cancellation is cached, but cannot open the game.
    let hold;
    const waitingForRoute = new Promise(resolve => { hold = resolve; });
    await mini.route('**/race/game.js', route => { hold(route); }, { times: 1 });
    await Promise.all([mini.waitForRequest('**/race/game.js'), tap(button)]);
    await mini.waitForFunction(() => gameHub.loading?.name === 'race');
    const heldRoute = await waitingForRoute;
    await mini.evaluate(() => window.stalledPackage.fail({ errMsg: 'old request failed' }));
    assert.equal(await mini.evaluate(() => gameHub.loading?.name), 'race');
    await tap(await mini.evaluate(() => gameHub.cancelLoadButton()));
    await mini.waitForFunction(() => !gameHub.loading);
    await heldRoute.continue();
    await mini.waitForFunction(() => GameGlobal.race && !gameHub.loading);
    assert.equal(await mini.evaluate(() => gameHub.activeId), null);
    await mini.mouse.click(button.x + button.w/2, button.y + button.h/2);
    await mini.waitForFunction(() => gameHub.activeId === 'race');
    await mini.mouse.click(422, 210);
    await mini.waitForFunction(() => gameHub.session.game.progress > 5);
    await heard('/race/audio/bgm.mp3');
    assert.deepEqual(packages, ['race']);
    await mini.mouse.click(422, 360);
    await mini.waitForFunction(() => gameHub.activeId === null);

    const cargo = await mini.evaluate(() => gameHub.buttons.find(card => card.id === 'cargo'));
    assert.ok(cargo.x > button.x + button.w, 'landscape cards have independent hit areas');
    await launch('cargo');
    await mini.waitForFunction(() => gameHub.session.game === null && gameHub.session.levelButtons.length === 4);
    await mini.screenshot({ path: path.join(shots, 'minigame-cargo-levels.png') });
    await tap(await mini.evaluate(() => gameHub.session.levelButtons[2]));
    await mini.waitForFunction(() => gameHub.session.game?.levelIndex === 2);
    await heard('/cargo/audio/driving/cargo-bgm.mp3');
    assert.deepEqual(packages, ['race', 'cargo']);
    await mini.screenshot({ path: path.join(shots, 'minigame-cargo.png') });
    const { controls, steeringPad } = await mini.evaluate(() => ({
      controls: gameHub.session.buttons, steeringPad: gameHub.session.steeringPad,
    }));
    const touch = await mini.context().newCDPSession(mini);
    assert.deepEqual(controls.map(control => control.id), ['reverse', 'gas']);
    const points = [controls.find(item => item.id === 'gas'), steeringPad].map((control, index) => {
      return { id: index, x: control.x + control.w / 2, y: control.y + control.h / 2 };
    });
    const dragged = { ...points[1], x: points[1].x - 28 };
    await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [points[1]] });
    await touch.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [dragged] });
    await mini.waitForFunction(() => gameHub.session.steering?.value < 0);
    assert.equal(await mini.evaluate(() => gameHub.session.live), false, 'trying the steering pad alone does not start a level');
    await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [points[0], dragged] });
    await mini.waitForFunction(() => gameHub.session.game.car.speed > 0.8 && gameHub.session.game.car.angle < -0.045);
    assert(await mini.evaluate(() => gameHub.session.steering.value > -1 && gameHub.session.steering.value < 0));
    await touch.send('Input.dispatchTouchEvent', { type: 'touchCancel', touchPoints: [] });
    await mini.waitForFunction(() => gameHub.session.touches.size === 0 && !gameHub.session.steering && gameHub.session.game.car.speed < 0.05);

    const restart = await mini.evaluate(() => gameHub.session.restartButton);
    await mini.mouse.click(restart.x + restart.w / 2, restart.y + restart.h / 2);
    await mini.waitForFunction(() => gameHub.session.game.car.speed === 0 && gameHub.session.game.car.angle === 0);
    assert.equal(await mini.evaluate(() => gameHub.session.game.levelIndex), 2);
    await mini.evaluate(() => {
      const session = gameHub.session;
      const game = session.game;
      game.gate = game.road.gates.length;
      game.car.x = game.road.finish.x;
      game.car.z = game.road.finish.z;
      session.live = true;
    });
    await heard('/cargo/audio/driving/clear.wav');
    await mini.waitForFunction(() => [...window.observedAudio].every(audio => !audio.loop || audio.paused));
    await tap(await mini.evaluate(() => gameHub.session.nextButton));
    await mini.waitForFunction(() => gameHub.session.game?.levelIndex === 3 && gameHub.session.game.road.minimum === 3);
    await tap(await mini.evaluate(() => gameHub.session.levelMenuButton));
    await choose(0);
    await home();
    await launch('cargo');
    assert.equal(await mini.evaluate(() => gameHub.session.game), null, 'cargo always opens the level picker');
    await home();

    await launch('parking');
    await choose(2);
    await heard('/parking/audio/driving/parking-bgm.mp3');
    assert.deepEqual(packages, ['race', 'cargo', 'parking']);
    await mini.screenshot({ path: path.join(shots, 'minigame-parking.png') });
    const reverse = await mini.evaluate(() => gameHub.session.buttons.find(button => button.id === 'reverse'));
    await mini.mouse.move(reverse.x + reverse.w / 2, reverse.y + reverse.h / 2);
    await mini.mouse.down();
    await mini.waitForFunction(() => gameHub.session.game.car.speed < -0.45 && gameHub.session.game.trailer.z > 1.9);
    await mini.mouse.up();
    await heard('/parking/audio/driving/reverse.wav');
    await mini.evaluate(() => { gameHub.session.game.won = true; gameHub.session.game.summary = '挂车完整入位。'; });
    await tap(await mini.evaluate(() => gameHub.session.nextButton));
    await mini.waitForFunction(() => gameHub.session.game?.levelIndex === 3 && gameHub.session.game.lot.clean);
    await home();

    await launch('arena');
    await choose(3);
    await heard('/arena/audio/driving/arena-bgm.mp3');
    assert.deepEqual(packages, ['race', 'cargo', 'parking', 'arena']);
    assert.equal(await mini.evaluate(() => gameHub.session.game.rivals.length), 2);
    assert.equal(await mini.evaluate(() => gameHub.session.game.arena.terrain), 'wind');
    await mini.screenshot({ path: path.join(shots, 'minigame-arena.png') });
    await tap(await mini.evaluate(() => gameHub.session.buttons.find(button => button.id === 'boost')));
    await mini.waitForFunction(() => gameHub.session.game.cooldown > 0);
    await heard('/arena/audio/driving/boost.wav');
    await tap(await mini.evaluate(() => gameHub.session.levelMenuButton));
    await choose(2);
    assert.equal(await mini.evaluate(() => gameHub.session.game.rivals.length), 2);
    assert.equal(await mini.evaluate(() => gameHub.session.game.arena.terrain), 'turntable');
    await home();
    await mini.setViewportSize({ width: 390, height: 844 });
    await mini.waitForFunction(() => gameHub.buttons[2].y > gameHub.buttons[0].y);
    await mini.screenshot({ path: path.join(shots, 'minigame-lobby-portrait.png') });
    assert.equal(await mini.evaluate(() => window.unsupportedUnpackCalls), 0, 'vehicle textures support WeChat WebGL');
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
    console.log('PASS Mini Game lobby, level progression, four music tracks, gameplay sound effects, audio stops on return, race and submarine flow');
  } finally { if(browser)await browser.close();server.close(); }
})().catch(error=>{console.error(error);process.exitCode=1;});
