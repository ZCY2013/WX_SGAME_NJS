// Browser-shaped values are local to this instance. Only the package entry is
// shared with the lobby. All drawing and input come from native game canvases.
GameGlobal.ski = { createSession };
async function createSession({ ctx, progress, cancelled, downloadSubpackage }) {
  const canvas = wx.createCanvas();
  if (!canvas.addEventListener) canvas.addEventListener = () => {};
  const info = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync();
  let innerWidth = info.windowWidth, innerHeight = info.windowHeight;
  const devicePixelRatio = 1;
  const screen = { width: innerWidth, height: innerHeight };
  const addEventListener = () => {};
  const matchMedia = () => ({ matches: true });
  const self = { COLD_SMOKE: { lang: 'zh', noDev: true, maxPx: 450000 } };
  const window = Object.assign(self, { matchMedia });
  const navigator = { language: 'zh-CN', maxTouchPoints: 5 };
  const performance = { now: () => Date.now() };
  const document = {
    hidden: false, addEventListener,
    getElementById: id => id === 'view' ? canvas : null,
    createElement: tag => tag === 'canvas' ? wx.createCanvas() : null,
  };
  const location = { search: '', hash: '', pathname: '', protocol: '' };
  const params = { backend: 'webgl2', quality: '2', vistares: '1024', nebres: '512', cityres: '512' };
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
  if (wx.createWebAudioContext) window.AudioContext = function () {
    const audio = wx.createWebAudioContext();
    if (!audio.addEventListener) audio.addEventListener = () => {};
    return audio;
  };
  /*__ENGINE__*/

  function dispose() {
    if (Sound.ctx) Sound.ctx.close?.();
    const gl = App.gfx?.gl;
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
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
  let sceneryDownload;
  let jumpId = null, tuckId = null;
  const mountains = Course.mountains.filter(m => m.released);
  const session = {
    get state() { return { mode, mountain: Course.mountainName(), speed: Game.s.speed, drop: Game.drop, steer: Input.u, jump: Input.jump, tuck: Input.tuck }; },
    resize(w, h) { innerWidth = w; innerHeight = h; if (View.w !== w || View.h !== h) fit(); },
    reset() {
      generation++; mode = 'title'; message = ''; last = 0; release();
      Game.mode = 'title'; Game.reset();
    },
    hide() {
      generation++;
      sceneryDownload?.cancel();
      if (mode === 'loading') { mode = 'title'; message = ''; }
      document.hidden = true; last = 0; release(); Sound.setOn(false);
      Sound.ctx?.suspend?.();
    },
    show() { document.hidden = false; last = 0; if (mode === 'run') Sound.setOn(true); },
    dispose,
    frame(time) {
      const dt = last ? clamp((time - last) / 1000, 0, 0.05) : 1 / 60;
      last = time;
      if (App.gfx.lost) throw Error('雪迹图形上下文已丢失');
      tick(dt, true);
      ctx.drawImage(canvas, 0, 0, innerWidth, innerHeight);
      drawControls();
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
    const launch = () => {
      if (generation !== token) return;
      if (mountain.seed !== Course.seed) App.newMountain(mountain.seed, true);
      Game.start({ stand: true }); mode = 'run'; last = 0;
      Sound.setOn(true); Sound.unlock();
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
      button([12, innerHeight - 67, 132, 45], Math.round(Game.s.speed * 3.6) + ' km/h');
      button(b.jump,'跳跃'); button(b.tuck,'加速');
    } else {
      ctx.fillStyle = 'rgba(8,23,36,.52)'; ctx.fillRect(0,0,innerWidth,innerHeight);
      label('雪迹',x,innerHeight * .36,38);
      label(message || '横拖转向 · 按住蓄力，松开跳跃',x,innerHeight * .54,16);
      if (mode === 'title') { button(b.mountain,mountains[selection].zh + '  ›'); button(b.start,'自由滑'); }
    }
    ctx.restore();
  }
  return session;
}
