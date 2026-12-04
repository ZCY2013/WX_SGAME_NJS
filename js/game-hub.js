import { contains } from './driving-input';
import { rounded } from './hub-drawing';
import { screenCanvas, PIXEL_RATIO } from './render';
import { HubScreen } from './hub-screen';
import { downloadSubpackage } from './subpackage';

function windowInfo() {
  return wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync();
}

function defenseInsets(width, height) {
  const { safeArea: area } = windowInfo();
  const menu = wx.getMenuButtonBoundingClientRect?.();
  // The safe rectangle and capsule can still describe the previous orientation.
  const fits = area && area.left >= 0 && area.right <= width && area.top >= 0 &&
    area.bottom <= height && area.right - area.left >= width * .7 && area.bottom - area.top >= height * .7;
  const menuFits = height > width && menu && menu.right <= width && menu.bottom > 0 && menu.bottom < height * .2;
  return { left: fits ? area.left : 0, right: fits ? width - area.right : 0,
    top: Math.max(fits ? area.top : 0, menuFits ? menu.bottom : 0), bottom: fits ? height - area.bottom : 0 };
}

export const GAMES = [
  { id: 'race', title: '小小赛车手', subtitle: '穿过隧道，追上风', detail: '水果加速 · 跳台飞跃', color: '#E8763E', background: '#F6DFC5' },
  { id: 'cargo', title: '山路玻璃车', detail: '重载运输 · 稳住货箱', color: '#3A8069', background: '#DCE5CA' },
  { id: 'parking', title: '倒车入港', detail: '精准操控 · 挂车入位', color: '#38788F', background: '#DCE7F0' },
  { id: 'arena', title: '碰碰车擂台', detail: '碰撞竞技 · 冲刺出招', color: '#A54A6E', background: '#E2D7ED' },
  { id: 'wasteland', title: '黄沙旧道', detail: '单车守线 · 武器三选一', color: '#996024', background: '#EBC499', cover: 'wasteland.jpg' },
  { id: 'ski', title: '雪迹', detail: '自由滑雪 · 高山刻滑', color: '#35667E', background: '#C9E1ED', cover: 'ski.jpg' },
];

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
      image.src = 'assets/hub/' + (game.cover || game.id + '.png');
    }
    this.resize();
    for (const name of ['TouchStart', 'TouchMove', 'TouchEnd', 'TouchCancel']) wx['on' + name](event => this.touch(name, event));
    wx.onHide(() => { this.hidden = true; this.session?.hide(); this.returnTouches.clear(); });
    wx.onShow(() => { this.hidden = false; this.session?.show(); this.resize(); });
    wx.onWindowResize?.(event => {
      this.lastResizeEvent = event?.size || event;
      this.resize(this.lastResizeEvent);
    });
    wx.onMemoryWarning?.(() => {
      if (this.activeId === 'ski') this.session.memoryWarning();
    });
    GameGlobal.gameHub = this;
    requestAnimationFrame(time => this.loop(time));
  }

  get session() { return this.sessions.get(this.activeId); }

  launch(id) {
    const card = GAMES.find(game => game.id === id);
    if (this.loading || !card) return;
    this.session?.hide();
    this.returnTouches.clear();
    this.error = '';
    if (id === 'wasteland') return this.launchWasteland();
    if (id === 'ski') return this.launchSki();
    return this.launchVehicle(card);
  }

  async loadPackage(name, pending) {
    if (!GameGlobal[name]?.createSession) {
      pending.download = downloadSubpackage(name, progress => { pending.progress = progress; });
      if (!await pending.download.promise || this.loading !== pending) return false;
    }
    if (!GameGlobal[name]?.createSession) throw new Error('游戏分包缺少入口 ' + name);
    pending.download = null;
    pending.progress = 100;
    return this.loading === pending;
  }

  async launchVehicle(card) {
    const pending = { name: card.id, title: card.title, progress: 0 };
    this.loading = pending;
    try {
      if (!await this.loadPackage(card.id, pending)) return;
      let session = this.sessions.get(card.id);
      if (!session) {
        session = GameGlobal[card.id].createSession(this.world.renderer);
        this.sessions.set(card.id, session);
      }
      this.activeCard = card;
      this.activeId = card.id;
      session.selectLevels?.();
      if (this.hidden) session.hide(); else session.show();
      this.resize();
      this.loading = null;
    } catch (error) {
      if (this.loading === pending) this.fail(error);
    }
  }

  async launchWasteland() {
    const pending = { name: 'wasteland', title: '黄沙旧道', progress: 0 };
    this.loading = pending;
    try {
      if (!await this.loadPackage('wasteland', pending)) return;
      let session = this.sessions.get('wasteland');
      if (!session) {
        session = await GameGlobal.wasteland.createSession({
          ctx: this.ctx, image: () => wx.createImage(), base: 'wasteland/',
          rotateLandscape: true, home: () => this.home(),
          sound: name => {
            if (!this.defenseAudio) this.defenseAudio = wx.createInnerAudioContext();
            this.defenseAudio.stop(); this.defenseAudio.volume = .22;
            this.defenseAudio.src = 'wasteland/' + name + '.wav'; this.defenseAudio.play();
          },
          silence: () => this.defenseAudio?.stop(),
          insets: defenseInsets,
        });
        if (this.loading !== pending) return;
        this.sessions.set('wasteland', session);
      } else session.reset();
      this.activeId = 'wasteland';
      this.resize(this.lastResizeEvent);
      this.orient('portrait');
      this.loading = null;
    } catch (err) { if (this.loading === pending) this.fail(err); }
  }

  async launchSki() {
    const pending = { name: 'ski', title: '雪迹', progress: 0, stage: '' };
    this.loading = pending;
    const cancelled = () => this.loading !== pending;
    let surface;
    try {
      if (!await this.loadPackage('ski', pending)) return;
      let session = this.sessions.get('ski');
      if (!session) {
        surface = this.world.shareSkiContext();
        session = await GameGlobal.ski.createSession({ ctx: this.ctx, cancelled, downloadSubpackage,
          surface,
          progress: (fraction, label) => { if (label) pending.stage = label + ' ' + Math.round(fraction * 100) + '%'; },
        });
        if (cancelled()) { session.dispose(); return; }
        this.sessions.set('ski', session);
      } else session.reset();
      this.activeId = 'ski';
      if (this.hidden) session.hide(); else session.show();
      this.resize();
      this.loading = null;
    } catch (err) {
      surface?.release();
      if (!cancelled()) {
        this.fail(err);
        if (/WebGL2/i.test(err?.message || '')) this.error = '此设备暂不支持雪迹所需的 WebGL2。';
      }
    }
  }

  home() {
    this.loading?.download?.cancel();
    this.loading = null;
    const wasDefense = this.activeId === 'wasteland';
    this.session?.hide();
    if (this.activeId === 'ski') this.releaseSki();
    this.activeId = null;
    this.returnTouches.clear();
    this.resize();
    if (wasDefense) this.orient('landscape');
  }

  fail(error) {
    console.error(error);
    const pending = this.loading;
    this.home();
    const reason = error?.message === '分包下载超时' ? '下载超时' : '分包加载失败';
    this.error = pending?.download ? pending.title + reason + '，点游戏重试。' : '暂时无法启动，请重新选择游戏。';
  }

  releaseSki() {
    this.world.releaseBackground();
    this.sessions.get('ski')?.dispose();
    this.sessions.delete('ski');
  }

  orient(value) {
    const previous = this.lastResizeEvent;
    const refresh = () => {
      if ((this.activeId === 'wasteland') !== (value === 'portrait')) return;
      // A late completion must not overwrite dimensions delivered by onWindowResize.
      this.resize(this.lastResizeEvent !== previous ? this.lastResizeEvent : undefined);
    };
    wx.setDeviceOrientation?.({ value, complete: refresh });
  }

  resize(size) {
    const info = windowInfo();
    const reported = size?.windowWidth > 0 && size?.windowHeight > 0 ? size : info;
    const width = reported.windowWidth || info.screenWidth, height = reported.windowHeight || info.screenHeight;
    if (!(width > 0 && height > 0)) return;
    this.width = width; this.height = height;
    this.staticFrame = null;
    const ratio = PIXEL_RATIO;
    const pixelsWide = Math.round(width * ratio), pixelsHigh = Math.round(height * ratio);
    if (this.overlay.width !== pixelsWide) this.overlay.width = pixelsWide;
    if (this.overlay.height !== pixelsHigh) this.overlay.height = pixelsHigh;
    this.ctx.setTransform(this.overlay.width / this.width, 0, 0, this.overlay.height / this.height, 0, 0);
    // Keep the 2D texture economical while presenting it across the native screen.
    const screenRatio = this.activeId === 'wasteland' ? info.pixelRatio || PIXEL_RATIO : ratio;
    this.world.resize(this.width, this.height, screenRatio);
    this.session?.resize(this.width, this.height);
    // Rotation clears the onscreen buffer and WeChat can defer the next animation frame.
    if (this.activeId === 'wasteland' && !this.hidden) {
      this.session.draw();
      this.world.present(this.overlay, true);
    }
  }

  touch(type, event) {
    if (this.hidden) return;
    if (this.loading) {
      if (type === 'TouchStart' && event.changedTouches?.some(p => contains(this.cancelLoadButton(),p))) this.home();
      return;
    }
    if (!this.activeId) {
      if (type !== 'TouchStart') return;
      const finger = event.changedTouches?.[0];
      if (!finger) return;
      const button = this.buttons.find(b => contains(b, finger));
      if (button) this.launch(button.id);
      return;
    }
    const b = this.homeButton();
    const changedTouches = (event.changedTouches || []).filter(finger => {
      if (b && type === 'TouchStart' && contains(b, finger)) {
        this.returnTouches.add(finger.identifier);
        return false;
      }
      if (!this.returnTouches.has(finger.identifier)) return true;
      if (type === 'TouchEnd') {
        this.returnTouches.delete(finger.identifier);
        if (b && contains(b, finger)) this.home();
      } else if (type === 'TouchCancel') this.returnTouches.delete(finger.identifier);
      return false;
    });
    if (changedTouches.length) this.session?.touch(type, { ...event, changedTouches,
      touches: (event.touches || []).filter(t => !this.returnTouches.has(t.identifier)) });
  }

  homeButton() {
    if (!this.activeId || this.activeId === 'wasteland') return null;
    if (this.activeId !== 'race') return { x: 12, y: 12, w: 96, h: 36 };
    return { x: this.width / 2 - 60, y: this.height - 46, w: 120, h: 36 };
  }

  label(text, x, y, size, color = '#173F47', align = 'left', maxWidth) {
    const c = this.ctx;
    c.font = `bold ${size}px "Microsoft YaHei", "PingFang SC", sans-serif`;
    c.fillStyle = color; c.textBaseline = 'middle'; c.textAlign = align;
    if (maxWidth) c.fillText(text, x, y, maxWidth);
    else c.fillText(text, x, y);
  }

  drawHome() {
    const c = this.ctx, w = this.width, h = this.height;
    c.fillStyle = '#FFF8E8'; c.fillRect(0, 0, w, h);
    const compact = h > w, short = h < 360;
    const margin = compact || w < 620 ? 16 : 36;
    this.label('小小游乐场', margin, short ? 31 : 42, compact || short ? 25 : 30);
    this.label('选一个游戏开始玩', margin, short ? 61 : 77, 14, '#526B67');
    const gap = short ? 12 : 16, y = short ? 86 : 106, bottom = 32;
    const columns = compact ? 2 : (w >= 700 || h < 320) ? GAMES.length : 3;
    const rows = Math.ceil(GAMES.length / columns);
    const cardWidth = Math.min(260, (w - margin * 2 - (columns - 1) * gap) / columns);
    const cardHeight = Math.min(compact ? 228 : 300, (h - y - bottom - (rows - 1) * gap) / rows);
    const sideBySide = !compact && cardHeight < 140;
    const left = (w - columns * cardWidth - (columns - 1) * gap) / 2;
    this.buttons = GAMES.map((game, i) => ({ id: game.id,
      x: left + i % columns * (cardWidth + gap),
      y: y + Math.floor(i / columns) * (cardHeight + gap), w: cardWidth, h: cardHeight }));
    for (let i = 0; i < GAMES.length; i++) {
      const game = GAMES[i], b = this.buttons[i];
      rounded(c, b.x, b.y, b.w, b.h, 20, '#FFFFFF');
      const visualHeight = sideBySide ? b.h : Math.max(25, b.h - (short ? 88 : 103));
      const visualWidth = sideBySide ? b.w * .32 : b.w;
      c.save();rounded(c, b.x, b.y, visualWidth, visualHeight, 20, game.background);c.clip();
      const cover = this.covers.get(game.id);
      if (cover) {
        const scale = Math.max(visualWidth / cover.width, visualHeight / cover.height);
        const focusY = game.id === 'cargo' ? 0.73 : 0.5;
        c.drawImage(cover, b.x + (visualWidth - cover.width * scale) / 2, b.y + (visualHeight - cover.height * scale) * focusY, cover.width * scale, cover.height * scale);
      }
      c.restore();
      const pad = 12;
      const tx = b.x + (sideBySide ? visualWidth : 0) + pad;
      const ty = sideBySide ? b.y + 19 : b.y + visualHeight + (short ? 16 : 20);
      const copyWidth = b.x + b.w - tx - pad;
      this.label(game.title, tx, ty, compact || short ? 18 : 20, '#173F47', 'left', copyWidth);
      this.label(game.detail, tx, ty + (short ? 19 : 22), 11, '#526B67', 'left', copyWidth);
      const by = b.y + b.h - 35;
      rounded(c, tx, by, copyWidth, 26, 9, game.color);
      this.label('开始玩', tx + copyWidth / 2, by + 13, 13, '#FFFFFF', 'center');
    }
    this.label(this.error || '横屏体验更好', w / 2, h - 15, 11, this.error ? '#A43C20' : '#526B67', 'center');
  }

  cancelLoadButton() { return { x:this.width/2-58, y:this.height/2+26, w:116, h:35 }; }

  drawLoading() {
    const c = this.ctx, x = this.width/2, y = this.height/2;
    c.fillStyle = '#252d29'; c.fillRect(0,0,this.width,this.height);
    this.label(this.loading.title || '黄沙旧道',x,y-49,25,'#fff0cb','center');
    const progress = this.loading.progress;
    this.label(progress === 100 ? this.loading.stage || '正在准备场景' : '正在加载 '+progress+'%',x,y-14,15,'#ffbc68','center');
    const b = this.cancelLoadButton(); rounded(c,b.x,b.y,b.w,b.h,8,'#46564c');
    this.label('返回大厅',x,b.y+b.h/2,14,'#ffffff','center');
  }

  loop(time) {
    if (!Number.isFinite(time)) time = Date.now();
    const staticFrame = this.loading ? [this.loading.name, this.loading.progress, this.loading.stage].join('|') :
      !this.activeId ? ['home', this.covers.size, this.error].join('|') : null;
    if (staticFrame !== null && staticFrame === this.staticFrame) {
      requestAnimationFrame(next => this.loop(next));
      return;
    }
    if (!this.hidden && (this.loading || !this.session?.shouldRender || this.session.shouldRender(time))) {
      try {
        this.staticFrame = staticFrame;
        const c = this.ctx;
        const ski = !this.loading && this.activeId === 'ski' ? this.session : null;
        let frame;
        if (!ski) c.clearRect(0, 0, this.width, this.height);
        if (this.loading) this.drawLoading();
        else if (this.activeId === 'wasteland') this.session.frame(time);
        else if (this.session) {
          frame = this.session.frame(time);
          this.session.drawOverlay?.(this, this.activeCard);
          const b = this.homeButton();
          if (!ski || frame.redrawHud) {
            rounded(c, b.x, b.y, b.w, b.h, 18, '#173F47');
            this.label('返回大厅', b.x + b.w / 2, b.y + b.h / 2, 14, '#FFFFFF', 'center');
          }
        } else { this.world.render(); this.drawHome(); }
        if (ski?.present) ski.present(this.overlay, frame);
        else this.world.present(this.overlay, this.activeId === 'wasteland', ski?.sceneCanvas, frame?.redrawScene, frame?.redrawHud);
      } catch (error) { this.fail(error); }
    }
    requestAnimationFrame(next => this.loop(next));
  }
}
