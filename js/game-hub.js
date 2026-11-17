import Main from './main';
import { screenCanvas, PIXEL_RATIO } from './render';
import { ThreeWorld, revision } from '../cloud-games/WX_SGAME_NJS/shared/three-world';
import Platform from '../cloud-games/WX_SGAME_NJS/shared/platform';
import startRaiden from '../cloud-games/WX_SGAME_NJS/raiden-3d/game';
import startTerrain from '../cloud-games/WX_SGAME_NJS/terrain-drive/game';
import DrivePhysics from '../cloud-games/WX_SGAME_NJS/terrain-drive/physics';

export const GAMES = [
  { id: 'race', title: '小小赛车手', subtitle: '穿过隧道，追上风', detail: '水果加速 · 跳台飞跃', color: '#E8763E', background: '#F6DFC5' },
  { id: 'raiden', title: '零号空域', subtitle: '飞过海岛，守护天空', detail: '摇杆机动 · 自动射击', color: '#226E83', background: '#CBE3E8' },
  { id: 'terrain', title: '驭境', subtitle: '沿着山路，开往营地', detail: '触屏驾驶 · 自动换挡', color: '#358064', background: '#D9E5D4' },
];

function rounded(ctx, x, y, w, h, radius, fill) {
  const r = Math.min(radius, w / 2, h / 2);
  ctx.beginPath();ctx.moveTo(x + r, y);ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);ctx.closePath();ctx.fillStyle = fill;ctx.fill();
}

// Each game receives its own input/lifecycle callbacks and frame slot. Inactive
// games cannot keep advancing or respond to another game's touches.
function cloudSession(kind, screen, renderer) {
  const hooks = {}, host = {};
  let first = true, nextFrame;
  const scopedWx = {
    createCanvas() { if (first) { first = false; return screen; } return wx.createCanvas(); },
    getWindowInfo: () => wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync(),
    getMenuButtonBoundingClientRect: () => wx.getMenuButtonBoundingClientRect?.(),
    getStorageSync: key => wx.getStorageSync?.(key),
    setStorageSync: (key,value) => wx.setStorageSync?.(key,value),
    createInnerAudioContext() {
      const native = wx.createInnerAudioContext();
      const wrapper = {};
      for (const name of ['play', 'pause', 'stop', 'destroy', 'onError']) wrapper[name] = (...args) => native[name]?.(...args);
      for (const name of ['src', 'loop', 'volume', 'playbackRate', 'obeyMuteSwitch']) Object.defineProperty(wrapper, name, {
        get: () => native[name],
        set: value => { native[name] = name === 'src' ? value.replace(/^audio\//, `audio/cloud/${kind}/`) : value; },
      });
      return wrapper;
    },
    showModal({ content }) { throw new Error(content); },
    showToast: args => wx.showToast?.(args),
  };
  for (const name of ['TouchStart', 'TouchMove', 'TouchEnd', 'TouchCancel', 'Hide', 'Show', 'WindowResize']) {
    scopedWx['on' + name] = callback => { hooks[name] = callback; };
  }
  const platform = Platform.create(kind, { wx: scopedWx, global: host, raf: callback => { nextFrame = callback; return 1; } });
  platform.renderer = renderer;
  platform.hasHome = true;
  if (kind === 'raiden') startRaiden(platform, { ThreeWorld, revision });
  else startTerrain(platform, DrivePhysics, { ThreeWorld, revision });
  return {
    kind, platform, host,
    frame(time) { const callback = nextFrame; nextFrame = null; callback?.(time); },
    touch(type, event) { hooks[type]?.(event); },
    hide() { hooks.Hide?.(); },
    show() { hooks.Show?.(); },
    resize() { hooks.WindowResize?.(); },
    get state() { return (host.raiden || host.terrainDrive).state; },
  };
}

export default class GameHub {
  constructor() {
    this.world = new ThreeWorld(screenCanvas, { background: [1, .973, .91] });
    this.overlay = wx.createCanvas();
    this.ctx = this.overlay.getContext('2d');
    this.sessions = new Map();
    this.activeId = null;
    this.hidden = false;
    this.error = '';
    this.buttons = [];
    this.returnTouches = new Set();
    this.covers = new Map();
    if (wx.createImage) for (const game of GAMES) {
      const image = wx.createImage();
      image.onload = () => this.covers.set(game.id, image);
      image.src = `assets/hub/${game.id}.png`;
    }
    this.resize();
    for (const name of ['TouchStart', 'TouchMove', 'TouchEnd', 'TouchCancel']) wx['on' + name](event => this.touch(name, event));
    wx.onHide(() => { this.hidden = true; this.session?.hide(); this.returnTouches.clear(); });
    wx.onShow(() => { this.hidden = false; this.session?.show(); this.resize(); });
    wx.onWindowResize?.(() => this.resize());
    GameGlobal.gameHub = this;
    requestAnimationFrame(time => this.loop(time));
  }

  get session() { return this.sessions.get(this.activeId); }

  launch(id) {
    if (!GAMES.some(game => game.id === id)) return;
    this.session?.hide();
    this.returnTouches.clear();
    this.error = '';
    try {
      if (!this.sessions.has(id)) {
        if (id === 'race') {
          const game = new Main({ manual: true, renderer: this.world.renderer });
          this.sessions.set(id, {
            kind: id, game,
            frame: time => game.loop(time),
            touch: (type, event) => ({ TouchStart: e => game.touchStart(e), TouchMove: e => game.touchMove(e),
              TouchEnd: e => game.touchEnd(e), TouchCancel: e => game.touchEnd(e) })[type](event),
            hide() { game.hidden = true; game.steer = game.gas = game.brake = null; game.music.stop(); },
            show() { game.hidden = false; game.last = 0; if (game.state === 'race') game.music.start(); },
            resize: () => { game.scene.renderer.setPixelRatio(PIXEL_RATIO); game.scene.resize(this.width, this.height); game.steer = game.gas = game.brake = null; },
            get state() { return { mode: game.state, progress: game.progress, elapsed: game.elapsed }; },
          });
        } else this.sessions.set(id, cloudSession(id, screenCanvas, this.world.renderer));
      }
      this.activeId = id;
      this.session.show();
      this.resize();
    } catch (error) { this.fail(error); }
  }

  home() {
    this.session?.hide();
    this.activeId = null;
    this.returnTouches.clear();
    this.resize();
  }

  fail(error) {
    console.error(error);
    this.home();
    this.error = '暂时无法启动，请重新选择游戏。';
  }

  resize() {
    const info = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync();
    this.width = info.windowWidth; this.height = info.windowHeight;
    this.overlay.width = Math.round(this.width * PIXEL_RATIO);
    this.overlay.height = Math.round(this.height * PIXEL_RATIO);
    this.ctx.setTransform(PIXEL_RATIO, 0, 0, PIXEL_RATIO, 0, 0);
    this.world.resize(this.width, this.height, PIXEL_RATIO);
    this.session?.resize();
  }

  touch(type, event) {
    if (this.hidden) return;
    if (!this.activeId) {
      if (type !== 'TouchStart') return;
      const finger = event.changedTouches?.[0];
      if (!finger) return;
      const x = finger.clientX ?? finger.x, y = finger.clientY ?? finger.y;
      const button = this.buttons.find(b => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h);
      if (button) this.launch(button.id);
      return;
    }
    const b = this.homeButton();
    const changedTouches = (event.changedTouches || []).filter(finger => {
      const x = finger.clientX ?? finger.x, y = finger.clientY ?? finger.y;
      if (b && type === 'TouchStart' && x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
        this.returnTouches.add(finger.identifier);
        return false;
      }
      if (!this.returnTouches.has(finger.identifier)) return true;
      if (type === 'TouchEnd') {
        this.returnTouches.delete(finger.identifier);
        if (b && x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) this.home();
      } else if (type === 'TouchCancel') this.returnTouches.delete(finger.identifier);
      return false;
    });
    if (changedTouches.length) this.session?.touch(type, { ...event, changedTouches,
      touches: (event.touches || []).filter(t => !this.returnTouches.has(t.identifier)) });
  }

  homeButton() {
    const home = this.session?.platform?.bounds('home');
    if (home) return {x:home.x,y:home.y,w:home.width,h:home.height};
    if (this.activeId !== 'race') return null;
    return { x: this.width / 2 - 60, y: this.height - 46, w: 120, h: 36 };
  }

  label(text, x, y, size, color = '#173F47', align = 'left') {
    const c = this.ctx;
    c.font = `bold ${size}px "Microsoft YaHei", "PingFang SC", sans-serif`;
    c.fillStyle = color; c.textBaseline = 'middle'; c.textAlign = align;
    c.fillText(text, x, y);
  }

  drawHome() {
    const c = this.ctx, w = this.width, h = this.height;
    c.fillStyle = '#FFF8E8'; c.fillRect(0, 0, w, h);
    const compact = h > w, margin = compact || w < 620 ? 20 : 32;
    this.label('今天，想去哪里玩？', margin, compact ? 40 : 46, compact ? 25 : 30);
    this.label('选一个世界，开始一段小冒险。', margin, compact ? 74 : 82, 14, '#526B67');
    const gap = 16, y = 112, bottom = 34;
    const cardWidth = compact ? w - margin * 2 : (w - margin * 2 - gap * 2) / 3;
    const cardHeight = compact ? Math.min(156, (h - y - bottom - gap * 2) / 3) : h - y - bottom;
    this.buttons = GAMES.map((game, i) => ({ id: game.id, x: margin + (compact ? 0 : i * (cardWidth + gap)),
      y: y + (compact ? i * (cardHeight + gap) : 0), w: cardWidth, h: cardHeight }));
    for (let i = 0; i < GAMES.length; i++) {
      const game = GAMES[i], b = this.buttons[i];
      rounded(c, b.x, b.y, b.w, b.h, 20, '#FFFFFF');
      const visualHeight = compact ? b.h : Math.max(54, b.h - 110);
      const visualWidth = compact ? b.w * .36 : b.w;
      c.save();rounded(c, b.x, b.y, visualWidth, visualHeight, 20, game.background);c.clip();
      const cover = this.covers.get(game.id);
      if (cover) {
        const scale = Math.max(visualWidth / cover.width, visualHeight / cover.height);
        c.drawImage(cover, b.x + (visualWidth - cover.width * scale) / 2, b.y + (visualHeight - cover.height * scale) / 2, cover.width * scale, cover.height * scale);
      } else this.label(String(i + 1).padStart(2, '0'), b.x + visualWidth / 2, b.y + visualHeight / 2, 38, game.color, 'center');
      c.restore();
      const tx = compact ? b.x + visualWidth + 16 : b.x + 16;
      const ty = compact ? b.y + 28 : b.y + visualHeight + 26;
      this.label(game.title, tx, ty, compact ? 20 : Math.min(24, b.w / 8));
      this.label(game.detail, tx, ty + 27, compact ? 11 : 12, '#526B67');
      const by = compact ? b.y + b.h - 38 : b.y + b.h - 38;
      rounded(c, tx, by, compact ? b.w - visualWidth - 32 : b.w - 32, 28, 10, game.color);
      this.label('开始玩', compact ? tx + (b.w - visualWidth - 32) / 2 : b.x + b.w / 2, by + 14, 13, '#FFFFFF', 'center');
    }
    this.label(this.error || '随时可以返回大厅，换一个世界。', w / 2, h - 15, 11, this.error ? '#A43C20' : '#526B67', 'center');
  }

  loop(time) {
    if (!this.hidden) {
      try {
        const c = this.ctx;
        c.clearRect(0, 0, this.width, this.height);
        if (this.session) {
          this.session.frame(time);
          if (this.activeId === 'race') {
            const b = this.homeButton();
            rounded(c, b.x, b.y, b.w, b.h, 18, '#173F47');
            this.label('返回大厅', this.width / 2, b.y + b.h / 2, 14, '#FFFFFF', 'center');
          }
        } else { this.world.render(); this.drawHome(); }
        this.world.present(this.overlay);
      } catch (error) { this.fail(error); }
    }
    requestAnimationFrame(next => this.loop(next));
  }
}
