import { hudCanvas as canvas } from './render';
import Music from './runtime/music';
import RaceScene from './race-scene';
import VehicleMotion from './vehicle-motion';
import ObstaclePhysics from './obstacle-physics';
import CameraRig from './camera-rig';
import { GATES, FINISH, CAR_DISTANCE, BOOST_SECONDS, RAMPS, WORLD_SCALE, COURSE_ID, STAGES, SPEED, stageAt, clamp } from './track';
import { createRunLayout, newRunSeed } from './run-layout';

const ctx = canvas.getContext('2d');

function rect(x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.fill();
}

function panel(x, y, w, h, r, top, bottom = top) {
  const gradient = ctx.createLinearGradient(x, y, x, y + h);
  gradient.addColorStop(0, top);
  gradient.addColorStop(1, bottom);
  ctx.save();
  ctx.shadowColor = '#16364b66';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 6;
  rect(x, y, w, h, r, gradient);
  ctx.restore();
}

function text(value, x, y, size, color = '#fff', align = 'center') {
  ctx.fillStyle = color;
  ctx.font = `bold ${size}px sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(value, x, y);
}

export default class Main {
  constructor({ manual = false, renderer } = {}) {
    this.manual = manual;
    this.state = 'menu';
    this.mode = 'simple';
    this.music = new Music();
    this.scene = new RaceScene({ renderer });
    this.motion = new VehicleMotion();
    this.physics = new ObstaclePhysics();
    this.cameraRig = new CameraRig();
    this.last = 0;
    this.hidden = false;
    this.startState();
    if (!manual) this.bindEvents();
  }

  bindEvents() {
    wx.onTouchStart(e => this.touchStart(e));
    wx.onTouchMove(e => this.touchMove(e));
    wx.onTouchEnd(e => this.touchEnd(e));
    wx.onTouchCancel(e => this.touchEnd(e));
    wx.onHide(() => {
      this.hidden = true;
      this.steer = this.gas = this.brake = null;
      this.music.stop();
    });
    wx.onShow(() => {
      this.hidden = false;
      this.last = 0;
      if (this.state === 'race') this.music.start();
    });
    if (wx.onWindowResize) wx.onWindowResize(({ windowWidth, windowHeight }) => {
      this.scene.resize(windowWidth, windowHeight);
      this.steer = this.gas = this.brake = null;
    });
    requestAnimationFrame(t => this.loop(t));
  }

  startState(seed = newRunSeed(this.seed)) {
    this.seed = seed >>> 0;
    const layout = createRunLayout(this.seed);
    this.obstacles = layout.obstacles.map(item => ({ ...item, hit: false }));
    this.gates = layout.gates;
    this.progress = 0;
    this.elapsed = 0;
    this.lane = 0;
    this.targetLane = 0;
    this.speed = this.mode === 'simple' ? SPEED.simple : 0;
    this.motion.reset(this.speed);
    this.physics.reset(this.obstacles);
    this.scene.resetLayout(this.obstacles, this.gates);
    this.cameraRig.reset(this);
    this.boost = 0;
    this.bump = 0;
    this.collisionRecovery = null;
    this.jump = 0;
    this.rampsUsed = RAMPS.map(() => false);
    this.gatesDone = GATES.map(() => false);
    this.gateFeedback = null;
    this.fruitHits = 0;
    this.collisions = 0;
    this.best = null;
    this.steer = null;
    this.gas = null;
    this.brake = null;
  }

  touchStart(e) {
    const w = canvas.width;
    const h = canvas.height;
    for (const finger of e.changedTouches) {
      if (this.state !== 'race') {
        const onButton = finger.clientX >= w * 0.3 && finger.clientX <= w * 0.7;
        if (this.state === 'menu') {
          if (!onButton) return;
          if (finger.clientY >= h * 0.48 && finger.clientY <= h * 0.64) this.mode = 'simple';
          else if (finger.clientY >= h * 0.71 && finger.clientY <= h * 0.87) this.mode = 'advanced';
          else return;
        } else {
          const finishBottom = h * 0.72 + Math.max(48, h * 0.16);
          if (finger.clientY >= h * 0.72 && finger.clientY <= finishBottom && finger.clientX >= w * 0.51 && finger.clientX <= w * 0.75) {
            this.music.stop();
            this.state = 'menu';
            this.startState();
            return;
          }
          if (finger.clientY < h * 0.72 || finger.clientY > finishBottom || finger.clientX < w * 0.25 || finger.clientX > w * 0.49) return;
        }
        this.startState();
        this.state = 'race';
        this.music.start();
        return;
      }
      if (this.mode === 'advanced' && finger.clientX > w * 0.73) {
        const pad = Math.min(8, h * 0.025);
        const pedalX = finger.clientX >= w * 0.79 - pad && finger.clientX <= w * 0.97 + pad;
        if (pedalX && finger.clientY >= h * 0.49 - pad && finger.clientY <= h * 0.66 + pad) this.gas = finger.identifier;
        else if (pedalX && finger.clientY >= h * 0.72 - pad && finger.clientY <= h * 0.89 + pad) this.brake = finger.identifier;
      } else if (!this.steer) {
        this.steer = { id: finger.identifier, x: finger.clientX, lane: this.targetLane };
      }
    }
  }

  touchMove(e) {
    if (!this.steer || this.state !== 'race') return;
    for (const finger of e.touches) {
      if (finger.identifier === this.steer.id) {
        this.targetLane = clamp(this.steer.lane + (finger.clientX - this.steer.x) / (canvas.width * 0.26), -0.82, 0.82);
        break;
      }
    }
  }

  touchEnd(e) {
    for (const finger of e.changedTouches) {
      if (this.steer && finger.identifier === this.steer.id) this.steer = null;
      if (finger.identifier === this.gas) this.gas = null;
      if (finger.identifier === this.brake) this.brake = null;
    }
  }

  update(dt) {
    if (this.state !== 'race') return;
    this.elapsed += dt;
    if (this.gateFeedback) {
      this.gateFeedback.time -= dt;
      if (this.gateFeedback.time <= 0) this.gateFeedback = null;
    }
    if (this.collisionRecovery) {
      this.collisionRecovery.time = Math.max(0, this.collisionRecovery.time - dt);
      this.boost = 0;
      if (this.collisionRecovery.time < 0.000001) this.collisionRecovery = null;
    }
    if (this.mode === 'simple') {
      const target = this.boost > 0 ? SPEED.simpleBoost : SPEED.simple;
      this.speed += (target - this.speed) * Math.min(1, dt * 2.8);
    } else {
      if (this.brake !== null) {
        this.boost = 0;
        this.speed = Math.max(0, this.speed - 300 * dt);
      } else {
        this.speed += (this.gas !== null ? 150 : -48) * dt;
        this.speed = clamp(this.speed, 0, this.boost > 0 ? SPEED.boost : SPEED.advanced);
        if (this.boost > 0) this.speed = Math.max(this.speed, 245);
      }
    }
    if (this.collisionRecovery) {
      const recovery = this.collisionRecovery;
      const restored = 1 - recovery.time / recovery.duration;
      // Power returns gradually: an impact cannot be erased by auto throttle.
      const speedLimit = recovery.initialSpeed + (SPEED.simple - recovery.initialSpeed) * restored * restored;
      this.speed = Math.min(this.speed, speedLimit);
    }
    this.boost = Math.max(0, this.boost - dt);
    this.bump = Math.max(0, this.bump - dt);
    this.motion.update(this, dt);
    this.progress += this.speed * dt;
    RAMPS.forEach((at, index) => {
      if (!this.rampsUsed[index] && this.progress + CAR_DISTANCE >= at) {
        this.rampsUsed[index] = true;
        this.jump = 1.15;
        if (!this.collisionRecovery && (this.mode !== 'advanced' || this.brake === null)) this.speed = Math.max(this.speed, 210);
        this.music.playCue();
      }
    });
    const wasJumping = this.jump > 0;
    this.jump = Math.max(0, this.jump - dt);
    if (wasJumping && this.jump === 0) {
      this.motion.land();
      this.music.playCue();
    }
    for (const [index, item] of this.obstacles.entries()) {
      if (!item.hit && this.jump === 0 && Math.abs(this.progress + CAR_DISTANCE - item.at) < 20 && Math.abs(this.lane - item.lane) < (item.big ? 0.32 : 0.27)) {
        item.hit = true;
        this.collisions++;
        this.bump = 0.45;
        this.physics.hit(index, this.lane, this.speed);
        this.motion.impact(this.lane >= item.lane ? 1 : -1, this.speed);
        const impactSpeed = this.speed;
        this.speed = Math.min(this.speed * (item.big ? 0.18 : 0.30), item.big ? 40 : 65);
        const duration = item.big ? 2.6 : 1.8;
        this.collisionRecovery = { time: duration, duration, initialSpeed: this.speed, heavy: Boolean(item.big),
          loss: impactSpeed > 0 ? Math.round((1 - this.speed / impactSpeed) * 100) : 0,
          cancelledBoost: this.boost > 0 };
        this.boost = 0;
        this.gateFeedback = null;
        this.music.playImpact();
        if (wx.vibrateShort) wx.vibrateShort({ type: 'light' });
      }
    }
    this.physics.update(dt);
    this.gates.forEach((gate, index) => {
      if (!this.gatesDone[index] && this.progress + CAR_DISTANCE >= gate.at) {
        this.gatesDone[index] = true;
        const hit = Math.abs(this.lane - gate.lane) < 0.3;
        const braking = this.mode === 'advanced' && this.brake !== null;
        const blockedBy = braking ? 'brake' : this.collisionRecovery ? 'collision' : null;
        this.gateFeedback = { index, hit, time: 1.6, blockedBy, fruitName: gate.fruit.name };
        if (hit) {
          this.fruitHits++;
          if (!blockedBy) {
            this.boost = BOOST_SECONDS;
            this.speed = Math.max(this.speed, 250);
          }
          this.music.playCue();
        }
      }
    });
    if (this.progress + CAR_DISTANCE >= FINISH) {
      this.progress = FINISH;
      this.state = 'finish';
      const key = `raceBest_${COURSE_ID}_${this.mode}`;
      const previous = wx.getStorageSync(key);
      this.best = typeof previous === 'number' && previous > 0 ? Math.min(previous, this.elapsed) : this.elapsed;
      if (this.best === this.elapsed) wx.setStorageSync(key, this.elapsed);
      this.music.stop();
      this.music.playCue();
    }
    this.cameraRig.update(this, dt);
  }

  upcomingGate() {
    const world = this.progress + CAR_DISTANCE;
    return this.gates.find((gate, index) => !this.gatesDone[index]
      && gate.at >= world && gate.at - world <= Math.max(420, this.speed * 2.8));
  }

  currentStage() {
    return stageAt(this.progress + CAR_DISTANCE);
  }

  gateNotice() {
    if (this.state !== 'race') return null;
    if (this.collisionRecovery) {
      const recovery = this.collisionRecovery;
      return { phase: 'collision', direction: 0, positive: false,
        title: `${recovery.heavy ? '重撞路障' : '碰撞减速'}${recovery.cancelledBoost ? ' · 加速中断' : ''}`,
        detail: `速度 -${recovery.loss}% · 恢复 ${recovery.time.toFixed(1)} s` };
    }
    if (this.gateFeedback) {
      const hit = this.gateFeedback.hit;
      const fruitName = this.gateFeedback.fruitName;
      return {
        phase: hit ? 'hit' : 'miss', direction: 0, positive: hit,
        title: hit ? (this.boost > 0 ? '加速成功' : `${fruitName}命中`) : '错过加速',
        detail: hit ? (this.boost > 0 ? `${fruitName}命中 · 加速剩余 ${this.boost.toFixed(1)} s`
          : this.gateFeedback.blockedBy === 'collision' ? '碰撞影响 · 本次加速未触发' : '刹车优先 · 已取消加速')
          : '下次对准绿色车道',
      };
    }
    const gate = this.upcomingGate();
    if (!gate) return null;
    const aligned = Math.abs(this.lane - gate.lane) < 0.3;
    const side = gate.lane < 0 ? '左侧' : gate.lane > 0 ? '右侧' : '中间';
    const distance = Math.ceil((gate.at - this.progress - CAR_DISTANCE) * WORLD_SCALE);
    return { phase: 'approach', direction: Math.sign(gate.lane), positive: aligned,
      title: `${aligned ? '保持' : '驶入'}${side} · ${gate.fruit.name}车道`,
      detail: `距目标 ${distance} m · ${aligned ? '已对准' : '沿绿色箭头行驶'}` };
  }

  dashboard() {
    const h = canvas.height;
    const displayRadius = Math.min(44, h * 0.12);
    const screenX = displayRadius + 14;
    const screenY = displayRadius + 72;
    const x = 0, y = 0, r = 50;
    ctx.save();
    ctx.translate(screenX, screenY);
    ctx.scale(displayRadius / r, displayRadius / r);
    ctx.save();
    ctx.shadowColor = '#14344c88'; ctx.shadowBlur = 15;
    ctx.fillStyle = '#16446deb';
    ctx.beginPath(); ctx.arc(x, y, r + 8, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#e8fbff';
    ctx.beginPath(); ctx.arc(x, y, r + 2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#214c73';
    ctx.beginPath(); ctx.arc(x, y, r - 3, 0, Math.PI * 2); ctx.fill();
    const start = Math.PI * 0.75;
    const sweep = Math.PI * 1.5;
    ctx.lineCap = 'round';
    ctx.lineWidth = 7;
    ctx.strokeStyle = '#5883a4';
    ctx.beginPath(); ctx.arc(x, y, r - 11, start, start + sweep); ctx.stroke();
    ctx.strokeStyle = this.speed > 245 ? '#ff8b55' : this.speed > 170 ? '#ffd35d' : '#7de2c3';
    ctx.beginPath(); ctx.arc(x, y, r - 11, start, start + sweep * clamp(this.speed / 320, 0, 1)); ctx.stroke();
    for (let i = 0; i <= 8; i++) {
      const angle = start + sweep * i / 8;
      ctx.strokeStyle = '#d9f1f7'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x + Math.cos(angle) * (r - 22), y + Math.sin(angle) * (r - 22));
      ctx.lineTo(x + Math.cos(angle) * (r - 17), y + Math.sin(angle) * (r - 17)); ctx.stroke();
    }
    const needle = start + sweep * clamp(this.speed / 320, 0, 1);
    ctx.strokeStyle = '#ffcf5b'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x, y - 5);
    ctx.lineTo(x + Math.cos(needle) * (r - 25), y + Math.sin(needle) * (r - 25)); ctx.stroke();
    ctx.fillStyle = '#ffcf5b';
    ctx.beginPath(); ctx.arc(x, y - 5, 4, 0, Math.PI * 2); ctx.fill();
    text(`${Math.round(this.speed)}`, x, y + 4, 23, '#fff9d7');
    text('km/h', x, y + 24, 10, '#bfe9f1');
    ctx.restore();
    if (this.boost > 0) {
      panel(12, screenY + displayRadius + 16, 108, 28, 12, '#d9ff9d', '#72d872');
      text(`加速 ${this.boost.toFixed(1)} s`, 66, screenY + displayRadius + 30, 14, '#24583b');
    }
  }

  hud() {
    const w = canvas.width;
    const h = canvas.height;
    const progressWidth = clamp(w * 0.3, 162, 260);
    panel(12, 12, progressWidth, 42, 14, '#24597ddd', '#173c61dd');
    text(`赛段 ${this.currentStage().number}/${STAGES.length}`, 24, 27, 15, '#fff', 'left');
    text(`${Math.round(this.progress / FINISH * 100)}%`, progressWidth, 27, 14, '#fff3ce', 'right');
    rect(24, 40, progressWidth - 24, 5, 3, '#ffffff66');
    rect(24, 40, (progressWidth - 24) * this.progress / FINISH, 5, 3, '#ffda65');
    panel(w - 106, 12, 94, 42, 14, '#24597ddd', '#173c61dd');
    const seconds = Math.floor(this.elapsed);
    text(`${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`, w - 59, 33, 21, '#fff6d8');
    this.dashboard();
    const notice = this.gateNotice();
    if (notice) {
      const availableWidth = w - progressWidth - 142;
      const noticeWidth = Math.min(310, availableWidth);
      const noticeX = progressWidth + 24 + (availableWidth - noticeWidth) / 2;
      const collision = notice.phase === 'collision';
      panel(noticeX, 12, noticeWidth, 42, 14, collision ? '#ffe1cf' : notice.positive ? '#d9ffb9' : '#fff5d7',
        collision ? '#ffb693' : notice.positive ? '#9de1a3' : '#ffe4a2');
      const icon = collision ? '!' : notice.direction < 0 ? '←' : notice.direction > 0 ? '→'
        : notice.phase === 'approach' ? '↑' : notice.positive ? '✓' : '—';
      text(icon, noticeX + 23, 33, 25, collision ? '#873b26' : '#24583b');
      text(notice.title, noticeX + 45, 25, 15, collision ? '#74311f' : '#244837', 'left');
      text(notice.detail, noticeX + 45, 43, 11, collision ? '#873b26' : '#365c46', 'left');
    }
    if (this.mode === 'advanced') {
      panel(w * 0.79, h * 0.49, w * 0.18, h * 0.17, 18, this.gas !== null ? '#a0ed9b' : '#55bd83', '#2b9869');
      text('油门', w * 0.88, h * 0.575, 21);
      panel(w * 0.79, h * 0.72, w * 0.18, h * 0.17, 18, this.brake !== null ? '#ffc297' : '#f49476', '#d9635d');
      text('刹车', w * 0.88, h * 0.805, 21);
    } else {
      panel(14, h - 49, 152, 34, 16, '#24597dbb', '#173c61bb');
      text('← 左右拖动 →', 90, h - 32, 15);
    }
  }

  overlay() {
    const w = canvas.width;
    const h = canvas.height;
    ctx.fillStyle = '#102a44b8'; ctx.fillRect(0, 0, w, h);
    panel(w * 0.22, h * 0.07, w * 0.56, h * 0.86, 24, '#3675a8', '#1c446f');
    if (this.state === 'menu') {
      text('★  小小赛车手  ★', w / 2, h * 0.21, 39, '#fff4cc');
      text(`${STAGES.length} 个赛段 · 完整一局 3 分钟以上`, w / 2, h * 0.35, Math.min(18, w * 0.027), '#d5f5ff');
      panel(w * 0.3, h * 0.48, w * 0.4, h * 0.16, 20, '#ffe891', '#ffc34e');
      text('简单模式', w / 2, h * 0.535, 22, '#493b35');
      text('左右驾驶 · 自动加速', w / 2, h * 0.60, 14, '#6b563a');
      panel(w * 0.3, h * 0.71, w * 0.4, h * 0.16, 20, '#b0f1cf', '#6dd0aa');
      text('复杂模式', w / 2, h * 0.765, 22, '#244c4a');
      text('左右驾驶 · 油门 · 刹车', w / 2, h * 0.83, 14, '#386a61');
    } else {
      text('★  到达终点！  ★', w / 2, h * 0.20, 36, '#fff4cc');
      const seconds = Math.floor(this.elapsed);
      const best = Math.floor(this.best || this.elapsed);
      text(`完成时间  ${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`, w / 2, h * 0.34, 21, '#fff1b7');
      text(`水果命中  ${this.fruitHits} / ${GATES.length}       碰撞  ${this.collisions}`, w / 2, h * 0.46, 19, '#e4f9ff');
      text(`本模式最佳  ${Math.floor(best / 60)}:${String(best % 60).padStart(2, '0')}`, w / 2, h * 0.58, 19, '#e4f9ff');
      panel(w * 0.25, h * 0.72, w * 0.24, Math.max(48, h * 0.16), 18, '#ffe891', '#ffc34e');
      text('再玩一次', w * 0.37, h * 0.80, 19, '#4b3a35');
      panel(w * 0.51, h * 0.72, w * 0.24, Math.max(48, h * 0.16), 18, '#79b9d5', '#4e91b9');
      text('回到主页', w * 0.63, h * 0.80, 19);
    }
  }

  loop(time) {
    const dt = this.last ? clamp((time - this.last) / 1000, 0, 0.05) : 0;
    this.last = time;
    if (!this.hidden) {
      this.update(dt);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      this.hud();
      if (this.state !== 'race') this.overlay();
      this.scene.render(this);
    }
    if (!this.manual) requestAnimationFrame(next => this.loop(next));
  }
}
