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
  // Keep the original animated snow, wildlife, lighting and photographic post passes.
  Object.assign(Quality.LEVELS[2], { blur: true, grain: 1, dust: 1, glitter: 1, wind: 1 });
  TreeModel.compact = true;
  Object.assign(Trees, { NK: 8, tileW: 80, tileH: 160, ss: 1, maxFar: 3200 });
  Tracks.N = 512;
  PATCH.sub = 12;
  Terrain.ringBlock = 8;
  Render.landscapeScale = 0.78;
  const yieldFrame = () => new Promise(resolve => setTimeout(resolve, 0));
  Terrain.yieldFill = async () => {
    if (cancelled()) throw Error('已取消');
    await yieldFrame();
  };

  function dispose() {
    Sound.dispose();
    App.gfx?.dispose();
    surface?.release();
    canvas.width = canvas.height = 1;
  }
  try {
    await boot((fraction, label) => {
      if (cancelled()) throw Error('已取消');
      progress(fraction, label);
    });
    await App.later;
  } catch (error) {
    dispose();
    throw error;
  }

  let mode = 'title', last = 0, selection = 0, message = '', sceneryReady = false, generation = 0;
  let sceneryDownload, lastTitle = '', lastHud = '', lastSpeed = -1;
  let slowFrames = 0, fastFrames = 0, holdUntil = 0;
  function setLandscapeScale(value) {
    if (Render.landscapeScale === value) return;
    Render.setLandscapeScale(value);
    lastTitle = '';
    last = 0;
  }
  let jumpId = null, tuckId = null;
  const mountains = Course.mountains.filter(m => m.released);
  const session = {
    sceneCanvas: canvas,
    present: surface ? present : null,
    memoryWarning() {
      setLandscapeScale(0.58);
      fastFrames = 0; holdUntil = Date.now() + 15000;
    },
    shouldRender(time) {
      if (mode === 'run') return !last || time - last >= 1000 / 30 - 1;
      return !last || lastTitle !== [mode, selection, message].join('|');
    },
    get state() { return { mode, landscapeScale: Render.landscapeScale, mountain: Course.mountainName(), speed: Game.s.speed, drop: Game.drop, steer: Input.u, jump: Input.jump, tuck: Input.tuck }; },
    resize(w, h) { innerWidth = w; innerHeight = h; last = 0; lastTitle = lastHud = ''; if (View.w !== w || View.h !== h) fit(); },
    reset() {
      generation++; mode = 'title'; message = ''; last = 0; release();
      Game.mode = 'title'; Game.reset();
    },
    hide() {
      generation++;
      sceneryDownload?.cancel();
      if (mode === 'loading') { mode = 'title'; message = ''; }
      document.hidden = true; last = slowFrames = fastFrames = 0; release(); Sound.setOn(false);
    },
    show() { document.hidden = false; last = 0; if (mode === 'run') Sound.setOn(true); },
    dispose,
    frame(time) {
      const elapsed = last ? time - last : 0;
      const dt = elapsed ? clamp(elapsed / 1000, 0, 0.05) : 1 / 60;
      slowFrames = mode === 'run' && elapsed > 52 ? slowFrames + 1 : 0;
      fastFrames = mode === 'run' && elapsed > 0 && elapsed < 39 ? fastFrames + 1 : 0;
      if (slowFrames >= 12) {
        setLandscapeScale(0.58);
        slowFrames = 0;
      } else if (fastFrames >= 90 && Date.now() >= holdUntil) {
        setLandscapeScale(Render.landscapeScale < 0.78 ? 0.78 : 1);
        fastFrames = 0;
      }
      last = time;
      if (App.gfx.lost) throw Error('雪迹图形上下文已丢失');
      const redrawScene = mode === 'run' || !lastTitle;
      if (redrawScene) tick(dt, true);
      lastTitle = mode === 'run' ? '' : [mode, selection, message].join('|');
      const speed = Math.round(Game.s.speed * 3.6);
      const hud = mode === 'run' ? (surface ? 'run' : 'run|' + speed) : lastTitle;
      const redrawHud = hud !== lastHud;
      const redrawSpeed = mode === 'run' && speed !== lastSpeed;
      if (redrawHud) {
        lastHud = hud;
        ctx.clearRect(0, 0, innerWidth, innerHeight);
        drawControls();
      }
      lastSpeed = speed;
      return { redrawScene, redrawHud, redrawSpeed };
    },
    touch(type, event) {
      for (const p of event.changedTouches) {
        const id = p.identifier, x = p.clientX, y = p.clientY;
        if (type === 'TouchStart') {
          if (mode === 'title') {
            if (inside(x, y, buttons().start)) start();
            else if (inside(x, y, buttons().mountain)) { selection = (selection + 1) % mountains.length; message = ''; }
          } else if (mode === 'run') {
            if (inside(x, y, buttons().jump)) { jumpId = id; Input.btn.jump = true; }
            else if (inside(x, y, buttons().tuck)) { tuckId = id; Input.btn.tuck = true; }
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
      }
      Game.start({ stand: true }); mode = 'run'; last = 0;
      Sound.setOn(true);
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
  function buttons() {
    const x = innerWidth / 2, h = innerHeight;
    return { mountain: [x - 150, h - 81, 140, 48], start: [x + 10, h - 81, 140, 48],
      jump: [innerWidth - 178, h - 76, 72, 56], tuck: [innerWidth - 94, h - 76, 72, 56] };
  }
  function inside(x, y, [l,t,w,h]) { return x >= l && x <= l+w && y >= t && y <= t+h; }
  function drawControls() {
    const b = buttons(), x = innerWidth / 2;
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    function label(text, x, y, size) { ctx.font = 'bold ' + size + 'px sans-serif'; ctx.fillStyle = '#ffffff'; ctx.fillText(text,x,y); }
    function button([l,t,w,h], text) { ctx.fillStyle = 'rgba(14,35,51,.84)'; ctx.fillRect(l,t,w,h); label(text,l+w/2,t+h/2,17); }
    if (mode === 'run') {
      if (!surface) button([12, innerHeight - 67, 132, 45], Math.round(Game.s.speed * 3.6) + ' km/h');
      button(b.jump,'跳跃'); button(b.tuck,'加速');
    } else {
      ctx.fillStyle = 'rgba(8,23,36,.52)'; ctx.fillRect(0,0,innerWidth,innerHeight);
      label('雪迹',x,innerHeight * .36,38);
      label(message || '横拖转向 · 按住蓄力，松开跳跃',x,innerHeight * .54,16);
      if (mode === 'title') { button(b.mountain,mountains[selection].zh + '  ›'); button(b.start,'自由滑'); }
    }
    ctx.restore();
  }
  // Compose directly on the display GPU. Only changing HUD pixels cross the canvas bridge.
  let hudTexture, composite, speedCanvas;
  function present(overlay, frame) {
    const gfx = App.gfx, gl = gfx.gl;
    if (!composite) composite = gfx.pipeline({ name: 'skiDisplay', lib: [SL.common, SL.tonemap],
      buffers: [], varyings: { uv: 'vec2f' }, textures: { tGame: '2d', tHud: '2d' },
      depth: false, depthTest: false, cull: 'none', vs: VS_FULLSCREEN,
      fs: `fn frag(v: VOut) -> FOut { var o: FOut;
        let hud: vec4f = tex(tHud, v.uv);
        o.color = vec4f(tex(tGame, v.uv).rgb, 1.0);
        if (hud.a > 0.0) { o.color = vec4f(mix(o.color.rgb, toSRGB(hud.rgb), hud.a), 1.0); }
        return o; }` });
    if (!hudTexture || hudTexture.w !== overlay.width || hudTexture.h !== overlay.height) {
      gfx.destroyTexture(hudTexture);
      hudTexture = gfx.texture({ w: overlay.width, h: overlay.height, format: 'rgba8', filter: 'linear' });
      frame.redrawHud = true;
    }
    if (frame.redrawHud) gfx.updateImage(hudTexture, overlay);
    if (mode === 'run' && (frame.redrawSpeed || frame.redrawHud)) {
      const rx = overlay.width / innerWidth, ry = overlay.height / innerHeight;
      const x = Math.floor(12 * rx), y = Math.floor((innerHeight - 67) * ry);
      const w = Math.ceil(144 * rx) - x, h = Math.ceil((innerHeight - 22) * ry) - y;
      if (!speedCanvas) speedCanvas = wx.createCanvas();
      if (speedCanvas.width !== w) speedCanvas.width = w;
      if (speedCanvas.height !== h) speedCanvas.height = h;
      const c = speedCanvas.getContext('2d');
      c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, w, h);
      c.setTransform(rx, 0, 0, ry, 12 * rx - x, (innerHeight - 67) * ry - y);
      c.fillStyle = 'rgba(14,35,51,.84)'; c.fillRect(0, 0, 132, 45);
      c.fillStyle = '#ffffff'; c.font = 'bold 17px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(lastSpeed + ' km/h', 66, 22.5);
      gfx.updateImage(hudTexture, speedCanvas, x, y);
    }
    gfx.beginRaw(null, 0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
    gfx.draw(composite, { tex: { tGame: gfx.screen.color, tHud: hudTexture }, count: 3 });
    gfx.endPass();
  }
  return session;
}
