import Main from './main';
import { screenCanvas, PIXEL_RATIO } from './render';
import { HubScreen } from './hub-screen';

export const GAMES = [
  { id: 'race', title: '小小赛车手', subtitle: '穿过隧道，追上风', detail: '水果加速 · 跳台飞跃', color: '#E8763E', background: '#F6DFC5' },
];

function rounded(ctx, x, y, w, h, radius, fill) {
  const r = Math.min(radius, w / 2, h / 2);
  ctx.beginPath();ctx.moveTo(x + r, y);ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);ctx.closePath();ctx.fillStyle = fill;ctx.fill();
}

export default class GameHub {
  constructor() {
    this.world = new HubScreen(screenCanvas);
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
    this.label('小小赛车手', margin, compact ? 40 : 46, compact ? 25 : 30);
    this.label('3:00 倒计时 · 陆地、水面与天空', margin, compact ? 74 : 82, 14, '#526B67');
    const gap = 16, y = 112, bottom = 34;
    const cardWidth = compact ? w - margin * 2 : Math.min(440, w - margin * 2);
    const cardHeight = compact ? Math.min(156, h - y - bottom) : h - y - bottom;
    this.buttons = GAMES.map((game, i) => ({ id: game.id, x: (w - cardWidth) / 2,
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
    this.label(this.error || '横屏游玩 · 左右拖动转向', w / 2, h - 15, 11, this.error ? '#A43C20' : '#526B67', 'center');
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
