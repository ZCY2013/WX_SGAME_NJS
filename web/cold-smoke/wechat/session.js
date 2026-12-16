import { createMountainRenderer } from './mountain-renderer';
import { trailLayout, drawTrailMenu, drawTrailSpeed, drawTrailKey, drawBoardStart } from './trail-ui';
import { readSkyFields } from './sky-fields';
// Browser-shaped values are local to this instance. Only the package entry is
// shared with the lobby. All drawing and input come from native game canvases.
GameGlobal.ski = { createSession };
// Native playback starts on the first run. There is no synthesis graph on the device.
function createSkiSound() {
  let glide, impact, playing = false, lastImpact = 0;
  function track(name, loop) {
    const audio = wx.createInnerAudioContext();
    audio.loop = loop;
    audio.volume = loop ? 0.65 : 0.8;
    audio.src = 'ski/' + name + '.wav';
    return audio;
  }
  return {
    ensure() {}, frame() {},
    setOn(on) {
      if (playing === on || !wx.createInnerAudioContext) return;
      playing = on;
      if (on) {
        glide = glide || track('glide', true);
        glide.play();
      } else {
        glide?.pause();
        impact?.stop();
      }
    },
    event(ev) {
      if (!playing || !(ev.type === 'crash' || ev.type === 'land' && (ev.v > 1.6 || ev.airT > 0.14))) return;
      const now = Date.now();
      if (now - lastImpact < 220) return;
      lastImpact = now;
      if (impact) impact.stop(); else impact = track('land', false);
      impact.play();
    },
    dispose() {
      playing = false;
      glide?.destroy(); impact?.destroy();
      glide = impact = null;
    },
  };
}
async function createSession({ ctx, progress, cancelled, downloadSubpackage, surface }) {
  if (surface?.graphics && wx.getStorageSync('ski:renderer') !== 'legacy') {
    surface.createMountainRenderer = (...args) => createMountainRenderer(surface, ...args);
  }
  // Scene dimensions are independent of the physical display used for text.
  const canvas = surface ? { width: 1, height: 1, getContext: () => surface.gl } : wx.createCanvas();
  if (!canvas.addEventListener) canvas.addEventListener = () => {};
  const info = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync();
  let innerWidth = info.windowWidth, innerHeight = info.windowHeight;
  const devicePixelRatio = 1;
  const screen = { width: innerWidth, height: innerHeight };
  const addEventListener = () => {};
  const matchMedia = () => ({ matches: true });
  const self = { COLD_SMOKE: { lang: 'zh', noDev: true, maxPx: 450000, fixedQuality: true, releaseGraphics: true, surface } };
  const window = Object.assign(self, { matchMedia });
  const navigator = { language: 'zh-CN', maxTouchPoints: 5 };
  const performance = { now: () => Date.now() };
  const document = {
    hidden: false, addEventListener,
    getElementById: id => id === 'view' ? canvas : null,
    createElement: tag => tag === 'canvas' ? wx.createCanvas() : null,
  };
  const location = { search: '', hash: '', pathname: '', protocol: '' };
  const params = { backend: 'webgl2', quality: '2', vistares: '1024', nebres: '512', cityres: '512', cloudres: '160' };
  class URLSearchParams {
    get(key) { return params[key] ?? null; }
    has(key) { return key in params; }
  }
  const localStorage = {
    getItem: k => wx.getStorageSync('ski:' + k) || null,
    setItem: (k, v) => wx.setStorageSync('ski:' + k, String(v)),
    removeItem: k => wx.removeStorageSync?.('ski:' + k),
  };
  function Image() { return wx.createImage(); }
  const atob = s => {
    const bytes = new Uint8Array(wx.base64ToArrayBuffer(s));
    let result = '';
    for (let i = 0; i < bytes.length; i += 4096) result += String.fromCharCode(...bytes.subarray(i, i + 4096));
    return result;
  };
  const XR = { active: false, probe: async () => false };
  const UI = { hh: true, paused: false };
  const Sound = createSkiSound();
  /*__ENGINE__*/

  Variants.val.par = Variants.val.bcache = 'a';
  // Build the wildlife and first-person meshes under the loading screen. A player
  // can leave the title immediately, before the browser's deferred boot would run.
  Variants.val.bootlz = 'a';
  // Keep the original animated snow, wildlife, lighting and photographic post passes.
  Object.assign(Quality.LEVELS[2], { blur: true, grain: 1, dust: 1, glitter: 1, wind: 1 });
  TreeModel.compact = true;
  Object.assign(Trees, { NK: 8, tileW: 80, tileH: 160, ss: 1, maxFar: 3200 });
  Tracks.N = 512;
  PATCH.sub = 12;
  Terrain.ringBlock = 8;
  Render.landscapeScale = 1;
  Post.singlePlayer = true;
  const yieldFrame = () => new Promise(resolve => setTimeout(resolve, 0));
  Terrain.yieldFill = async () => {
    if (cancelled()) throw Error('已取消');
    await yieldFrame();
  };

  let terrainThread, terrainReply, terrainBusy = false, recovering = false, sentAt = 0;
  let lastCameraX = NaN, lastCameraZ = NaN;
  function stopTerrainThread() {
    const old = terrainThread;
    terrainThread = terrainReply = null;
    terrainBusy = recovering = false;
    lastCameraX = lastCameraZ = NaN;
    try { old?.terminate(); } catch { /* The host may already have reclaimed it. */ }
  }
  function postTerrain(msg) {
    sentAt = Date.now(); terrainBusy = true; terrainThread.postMessage(msg);
  }
  function startTerrainThread() {
    const started = Date.now();
    const thread = terrainThread = wx.createWorker('workers/ski-terrain.js');
    const created = Date.now();
    thread.onMessage(msg => {
      if (thread !== terrainThread) return;
      if (msg.type === 'failed') { stopTerrainThread(); return; }
      terrainBusy = false;
      if (msg.type === 'frame' && !recovering) {
        if (msg.uploads.some(u => u.buffer?.byteLength !== u.w * u.h * (u.field === 'hTex' ? 4 : 8))) {
          stopTerrainThread(); return;
        }
        terrainReply = msg;
      }
    });
    thread.onProcessKilled?.(() => { if (thread === terrainThread) stopTerrainThread(); });
    Terrain.flushStrips();
    const levels = Terrain.levels;
    postTerrain({ type: 'init', seed: Course.seed, variants: { ...Variants.val }, az: Sky.az, gates: Gates.enabled,
      cx: levels.map(l => l.cx), cz: levels.map(l => l.cz), heights: levels.map(l => l.H.slice().buffer) });
    const sent = Date.now();
    if (sent - started >= 50) console.info('[ski:worker] ' + JSON.stringify({
      mountain: Course.mountainName(), createMs: created - started, snapshotMs: sent - created,
    }));
  }
  function prepareTerrainThread() {
    if (terrainThread || !wx.createWorker) return;
    try { startTerrainThread(); } catch { stopTerrainThread(); }
  }
  function applyTerrainFrame(msg) {
    const levels = Terrain.levels;
    for (const {level, field, x, y, w, h, buffer} of msg.uploads) {
      const L = levels[level], data = field === 'hTex' ? new Float32Array(buffer) : new Uint16Array(buffer);
      App.gfx.updateTexture(L[field], x, y, w, h, data);
      if (field !== 'hTex') continue;
      if (w === Terrain.N || h === 1) L.H.set(data, y * Terrain.N + x);
      else for (let row = 0; row < h; row++) {
        const dest = (y + row) * Terrain.N + x, src = row * w;
        for (let col = 0; col < w; col++) L.H[dest + col] = data[src + col];
      }
    }
    for (const L of levels) { L.cx = msg.cx[L.l]; L.cz = msg.cz[L.l]; }
  }
  const updateTerrain = Terrain.update;
  let terrainMs = 0, terrainGap = 0, terrainUploads = 0;
  Terrain.update = function (x, z, force) {
    const start = Date.now();
    terrainUploads = terrainReply?.uploads.length || 0;
    terrainGap = 0;
    const generated = streamTerrain(x, z, force);
    terrainMs = Date.now() - start;
    return generated;
  };
  function streamTerrain(x, z, force) {
    if (terrainThread && (force || Terrain.rebuilding())) stopTerrainThread();
    if (!terrainThread) return updateTerrain(x, z, force);
    const cameraStep = Math.max(Math.abs(x - lastCameraX), Math.abs(z - lastCameraZ));
    lastCameraX = x; lastCameraZ = z;
    if (terrainReply) { applyTerrainFrame(terrainReply); terrainReply = null; }
    const L = Terrain.levels[0], tx = Math.floor(x / (2 * L.cell)) * 2;
    const tz = Math.floor((z / L.cell - Terrain.BIAS) / 2) * 2;
    const distance = Math.max(Math.abs(tx - L.cx), Math.abs(tz - L.cz));
    terrainGap = distance * L.cell;
    const cut = cameraStep > 20;
    if (distance >= Terrain.N / 4 || (cut && distance > 40)) recovering = true;
    if (recovering) {
      // A stalled worker can lag dozens of metres behind the skier. Recover
      // while there is still half the fine grid in reserve, four cells at a
      // time. A camera cut still requires a complete new view immediately.
      const deadline = Date.now() + 8;
      const catchingUp = !cut && distance > 4;
      const cx = L.cx + clamp(tx - L.cx, -4, 4);
      const cz = L.cz + clamp(tz - L.cz, -4, 4);
      let generated = catchingUp ? updateTerrain(cx * L.cell, (cz + Terrain.BIAS) * L.cell) : updateTerrain(x, z);
      while (Terrain.queue.length && Date.now() < deadline) generated += Terrain.flushStrips(1);
      if (catchingUp || Terrain.queue.length) return generated;
      // Discard the late reply, then realign the existing worker. Recreating
      // it here would synchronously copy a 2 MiB snapshot during the run.
      if (!terrainBusy) {
        recovering = false;
        try { postTerrain({ type: 'align', x, z }); } catch { stopTerrainThread(); }
      } else if (Date.now() - sentAt > 5000) {
        stopTerrainThread();
      }
      return generated;
    }
    if (terrainBusy && Date.now() - sentAt > 5000) {
      stopTerrainThread();
      return updateTerrain(x, z);
    }
    if (!terrainBusy && (tx !== L.cx || tz !== L.cz)) {
      try { postTerrain({ type: 'step', x, z }); } catch { stopTerrainThread(); return updateTerrain(x, z); }
    }
    return 0;
  }

  function dispose() {
    stopTerrainThread();
    Sound.dispose();
    App.gfx?.dispose();
    surface?.release();
    canvas.width = canvas.height = 1;
  }
  try {
    // The fields are independent of route, time, and weather. Keep the procedural
    // path for runtimes that cannot read the packaged bytes.
    try { Nebula.fields = await readSkyFields(); } catch (error) { console.warn('星云纹理将现场生成', error); }
    await boot((fraction, label) => {
      if (cancelled()) throw Error('已取消');
      progress(fraction, label);
    });
    await App.later;
    Terrain.surfaceCache = new Array(16384);
  } catch (error) {
    dispose();
    throw error;
  }

  let mode = 'title', last = 0, selection = 0, message = '', sceneryReady = false, generation = 0;
  let sceneryDownload, lastTitle = '', lastHud = '', lastSpeed = -1;
  let sampleMs = 0, sampleFrames = 0, overBudget = 0, fps = 0, over48BudgetPct = 0;
  let sceneMs = 0, presentMs = 0, lastHitch = -Infinity, lastHitchMs = 0;
  const gear = () => Board.on() ? 'snowboard' : 'skis';
  // The interval ending now belongs to the previous frame. Read its timings
  // before tick overwrites them, and rate-limit console work on slower devices.
  function reportHitch(time, elapsed) {
    if (time - lastHitch < 2000 && elapsed < lastHitchMs * 2) return;
    lastHitch = time;
    lastHitchMs = elapsed;
    const stepMs = Math.round(App.stepS * 1000);
    console.warn('[ski:hitch] ' + JSON.stringify({
      mountain: Course.mountainName(), gear: gear(), renderer: App.gfx.threeActive ? 'three' : 'legacy',
      frame: Render.frame, z: Math.round(Render.cam.pos[2]), kmh: lastSpeed,
      intervalMs: Math.round(elapsed), stepMs, terrainMs, renderMs: Math.max(0, sceneMs - stepMs), presentMs,
      worker: !!terrainThread, recovering, gapM: terrainGap, uploads: terrainUploads, queued: Terrain.queue.length,
    }));
  }
  let jumpId = null, tuckId = null;
  let preparedRide = Variants.val.ride, bothRidesReady = false;
  let layout = trailLayout(innerWidth, innerHeight, info.safeArea), lastKeys = '';
  const mountains = Course.mountains.filter(m => m.released);
  const session = {
    sceneCanvas: canvas,
    get homeButton() { return { x: layout.left + 12, y: layout.top + 12, w: 96, h: 36 }; },
    present: surface ? present : null,
    memoryWarning() { stopTerrainThread(); Trees.trimCache(Render.cam.pos); Terrain.surfaceCache.fill(null); },
    shouldRender() {
      if (mode === 'run' || preparedRide !== Variants.val.ride) return true;
      return !last || lastTitle !== [mode, selection, message].join('|');
    },
    get state() { return { mode, gear: gear(), fps, over48BudgetPct, renderer: App.gfx.threeActive ? 'three' : 'legacy', terrainWorker: !!terrainThread, landscapeScale: Render.landscapeScale, mountain: Course.mountainName(), speed: Game.s.speed, drop: Game.drop, steer: Input.u, jump: Input.jump, tuck: Input.tuck }; },
    resize(w, h) {
      innerWidth = w; innerHeight = h; last = 0; lastTitle = lastHud = '';
      layout = trailLayout(w, h, (wx.getWindowInfo?.() || info).safeArea);
      if (View.w !== w || View.h !== h) fit();
    },
    reset() {
      stopTerrainThread();
      Sound.setOn(false);
      generation++; mode = 'title'; message = ''; last = 0; release();
      Game.mode = 'title'; Game.reset();
    },
    hide() {
      generation++;
      stopTerrainThread();
      sceneryDownload?.cancel();
      if (mode === 'loading') { mode = 'title'; message = ''; }
      document.hidden = true; last = sampleMs = sampleFrames = overBudget = fps = over48BudgetPct = 0; release(); Sound.setOn(false);
    },
    show() {
      document.hidden = false; last = 0;
      if (mode === 'run') { prepareTerrainThread(); Sound.setOn(!Game.s.sbStand); }
    },
    dispose,
    frame(time) {
      const elapsed = last ? time - last : 0;
      const dt = elapsed ? clamp(elapsed / 1000, 0, 0.05) : 1 / 60;
      if (mode === 'run' && elapsed > 0) {
        if (elapsed >= 50) reportHitch(time, elapsed);
        sampleMs += elapsed;
        sampleFrames++;
        if (elapsed > 1000 / 48) overBudget++;
        if (sampleMs >= 2000) {
          fps = Math.round(10000 * sampleFrames / sampleMs) / 10;
          over48BudgetPct = Math.round(1000 * overBudget / sampleFrames) / 10;
          sampleMs = sampleFrames = overBudget = 0;
        }
      } else {
        sampleMs = sampleFrames = overBudget = fps = over48BudgetPct = 0;
      }
      last = time;
      if (App.gfx.lost) throw Error('雪迹图形上下文已丢失');
      // First show the selection and progress text, then build the second
      // model and track materials once, before posing the static preview.
      if (preparedRide !== Variants.val.ride && mode !== 'changing') {
        Skier.want();
        Tracks.prepareRide();
        preparedRide = Variants.val.ride;
        bothRidesReady = true;
        lastTitle = lastHud = '';
      }
      const redrawScene = mode === 'run' || !lastTitle;
      if (redrawScene) {
        const start = Date.now();
        App.gfx.renderFrame(() => tick(dt, true));
        sceneMs = Date.now() - start;
      }
      lastTitle = mode === 'run' ? '' : [mode, selection, message].join('|');
      const speed = Math.round(Game.s.speed * 3.6);
      const keys = Math.round(Game.s.charge * 24) + '/' + (tuckId !== null);
      const standing = mode === 'run' && Game.s.sbStand;
      let hud = mode === 'run' ? (standing ? 'standing' : 'run') : lastTitle;
      if (mode === 'run' && !surface) hud += '|' + speed + '|' + keys;
      const redrawKeys = mode === 'run' && keys !== lastKeys;
      lastKeys = keys;
      const redrawHud = hud !== lastHud;
      const redrawSpeed = mode === 'run' && speed !== lastSpeed;
      if (redrawHud) {
        if (mode === 'run') Sound.setOn(!standing);
        lastHud = hud;
        ctx.clearRect(0, 0, innerWidth, innerHeight);
        drawControls();
      }
      if (mode === 'changing') { mode = 'title'; message = ''; }
      lastSpeed = speed;
      return { redrawScene, redrawHud, redrawSpeed, redrawKeys };
    },
    touch(type, event) {
      for (const p of event.changedTouches) {
        const id = p.identifier, x = p.clientX, y = p.clientY;
        if (type === 'TouchStart') {
          if (mode === 'title') {
            if (inside(x, y, layout.start)) start();
            else if (inside(x, y, layout.mountain)) { selection = (selection + 1) % mountains.length; message = ''; }
            else if (inside(x, y, layout.gear)) {
              const ride = x < layout.gear[0] + layout.gear[2] / 2 ? 'a' : 'b';
              if (ride !== Variants.val.ride) {
                Variants.set('ride', ride);
                if (!bothRidesReady) {
                  mode = 'changing';
                  message = Board.on() ? '正在换上单板…' : '正在换上双板…';
                }
              }
            }
          } else if (mode === 'run') {
            if (inside(x, y, layout.jump)) { jumpId = id; Input.btn.jump = true; }
            else if (inside(x, y, layout.tuck)) { tuckId = id; Input.btn.tuck = true; }
            else if (!Input.drag) Input.drag = { id, x0: x, y0: y, x, y };
          }
        } else if (type === 'TouchMove') {
          if (Input.drag?.id === id) Object.assign(Input.drag, { x, y });
        } else {
          if (Input.drag?.id === id) Input.drag = null;
          if (jumpId === id) { jumpId = null; Input.btn.jump = false; }
          if (tuckId === id) { tuckId = null; Input.btn.tuck = false; }
        }
      }
    },
  };
  function release() { Input.drag = null; Input.btn.jump = Input.btn.tuck = false; jumpId = tuckId = null; }
  async function start() {
    const mountain = mountains[selection], token = ++generation;
    const launch = async () => {
      if (generation !== token) return;
      if (mountain.seed !== Course.seed) App.newMountain(mountain.seed, 'defer');
      if (Terrain.rebuilding()) {
        mode = 'loading'; message = '正在铺设雪道';
        while (!Terrain.rebuildStep(8)) {
          await yieldFrame();
          if (generation !== token) return;
        }
        // Submit the selected mountain's actual materials before starting the
        // simulation and its worker timeout. The title already drew Hanyan.
        if (App.gfx.threeActive) App.gfx.renderFrame(Render.render);
      }
      // WeChat may synchronously copy the complete height snapshot across
      // the worker bridge. Do this before the first timed skiing frame.
      prepareTerrainThread();
      Game.start({ stand: true }); mode = 'run'; last = 0;
      wx.setPreferredFramesPerSecond?.(60);
      Sound.setOn(!Game.s.sbStand);
    };
    if (!mountain.alpine || sceneryReady) return launch();
    mode = 'loading'; message = '正在下载雪场风景';
    const download = downloadSubpackage('ski-scenery', percent => {
      if (generation === token) message = '正在下载雪场风景 ' + percent + '%';
    });
    sceneryDownload = download;
    try {
      if (!await download.promise || generation !== token) return;
      sceneryReady = true;
    } catch (error) {
      if (generation === token) { mode = 'title'; message = '风景下载失败，点自由滑重试'; }
      return;
    } finally {
      if (sceneryDownload === download) sceneryDownload = null;
    }
    launch();
  }
  function inside(x, y, [l,t,w,h]) { return x >= l && x <= l+w && y >= t && y <= t+h; }
  function drawKeys(c) {
    drawTrailKey(c, layout.jump, true, Math.round(Game.s.charge * 24) / 24);
    drawTrailKey(c, layout.tuck, false, tuckId !== null ? 1 : 0);
  }
  function drawControls() {
    ctx.save();
    if (mode === 'run') {
      if (Game.s.sbStand) drawBoardStart(ctx, layout);
      if (!surface) {
        drawTrailSpeed(ctx, layout.speed[0], layout.speed[1], Math.round(Game.s.speed * 3.6));
        drawKeys(ctx);
      }
    } else {
      drawTrailMenu(ctx, layout, mountains[selection].zh, selection, mountains.length, message, mode !== 'title', Board.on());
    }
    ctx.restore();
  }
  // Compose directly on the display GPU. Only changing HUD pixels cross the canvas bridge.
  let hudTexture, composite, speedCanvas, keysCanvas;
  function updateTile(canvas, overlay, box, draw) {
    const rx = overlay.width / innerWidth, ry = overlay.height / innerHeight;
    const [l, t, width, height] = box, x = Math.floor(l * rx), y = Math.floor(t * ry);
    const w = Math.ceil((l + width) * rx) - x, h = Math.ceil((t + height) * ry) - y;
    if (canvas.width !== w) canvas.width = w;
    if (canvas.height !== h) canvas.height = h;
    const c = canvas.getContext('2d');
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, w, h);
    c.setTransform(rx, 0, 0, ry, -x, -y); draw(c);
    App.gfx.updateImage(hudTexture, canvas, x, y);
  }
  function present(overlay, frame) {
    const start = Date.now();
    const gfx = App.gfx, gl = gfx.gl;
    if (!composite) composite = gfx.pipeline({ name: 'skiDisplay',
      buffers: [], varyings: { uv: 'vec2f' }, textures: { tGame: '2d', tHud: '2d' },
      depth: false, depthTest: false, cull: 'none', vs: VS_FULLSCREEN,
      fs: `fn frag(v: VOut) -> FOut { var o: FOut;
        let hud: vec4f = tex(tHud, v.uv);
        o.color = vec4f(tex(tGame, v.uv).rgb, 1.0);
        if (hud.a > 0.0) { o.color = vec4f(mix(o.color.rgb, hud.rgb, hud.a), 1.0); }
        return o; }` });
    if (!hudTexture || hudTexture.w !== overlay.width || hudTexture.h !== overlay.height) {
      gfx.destroyTexture(hudTexture);
      hudTexture = gfx.texture({ w: overlay.width, h: overlay.height, format: 'rgba8', filter: 'linear' });
      frame.redrawHud = true;
    }
    if (frame.redrawHud) gfx.updateImage(hudTexture, overlay);
    if (mode === 'run' && (frame.redrawSpeed || frame.redrawHud)) {
      if (!speedCanvas) speedCanvas = wx.createCanvas();
      updateTile(speedCanvas, overlay, layout.speed, c => drawTrailSpeed(c, layout.speed[0], layout.speed[1], lastSpeed));
    }
    if (mode === 'run' && (frame.redrawKeys || frame.redrawHud)) {
      if (!keysCanvas) keysCanvas = wx.createCanvas();
      const [x, y, size] = layout.jump;
      updateTile(keysCanvas, overlay, [x, y, size * 2 + 10, size], drawKeys);
    }
    gfx.beginRaw(null, 0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
    gfx.draw(composite, { tex: { tGame: gfx.screen.color, tHud: hudTexture }, count: 3 });
    gfx.endPass();
    presentMs = Date.now() - start;
  }
  return session;
}
