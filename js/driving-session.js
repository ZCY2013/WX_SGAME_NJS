import { DRIVING_STEP } from './driving-world.js';
import { createDrivingView } from './driving-view.js';
import { contains, dragSteer } from './driving-input.js';
import Music from './runtime/music.js';
import { drawDriving } from './driving-hud.js';

const backgrounds = { cargo: 0xe3ead5, parking: 0xdce7f0, arena: 0xe2d7ed };

export default class DrivingSession {
  constructor(mode, rules, renderer) {
    this.mode = mode;
    this.rules = rules;
    this.renderer = renderer;
    this.music = new Music(mode + '/');
    this.touches = new Map();
  }

  selectLevels() {
    this.game = null;
    this.hide();
  }

  get staticScreen() {
    if (!this.game) return 'levels';
    // Eliminated cars keep falling on the arena results screen.
    return this.mode === 'arena' ? null : this.game.won;
  }

  drawOverlay(hub, card) { drawDriving(hub, card); }

  reset(index = this.game?.levelIndex) {
    this.music.stop();
    this.game = this.rules.create(index);
    if (!this.view || this.viewLevel !== index) {
      this.view?.dispose();
      this.view = createDrivingView(this.game, () => wx.createCanvas(), backgrounds[this.mode]);
      this.viewLevel = index;
      if (this.width) this.view.resize(this.width, this.height);
    }
    this.live = false;
    this.accumulator = 0;
    this.show();
  }

  clearControls() {
    this.touches.clear();
    this.steering = null;
    this.boostRequested = false;
    this.reverseDelay = 0;
  }

  hide() {
    this.clearControls();
    this.music.stop();
  }

  show() {
    this.clearControls();
    this.lastTime = null;
    if (this.game?.won === null) this.music.start(this.mode);
  }

  resize(width, height) {
    this.width = width;
    this.height = height;
    this.view?.resize(width, height);
    const margin = width < 440 ? 12 : 18;
    const steeringWidth = Math.min(152, Math.floor(width * 0.39));
    const pedalCount = this.mode === 'arena' ? 3 : 2;
    const size = Math.min(68, Math.floor((width - margin * 2 - steeringWidth - 8 * pedalCount) / pedalCount));
    const y = height - size - margin;
    this.steeringPad = { x: margin, y, w: steeringWidth, h: size };
    this.buttons = [
      { id: 'reverse', title: '倒车', x: width - margin - size * 2 - 8, y, w: size, h: size },
      { id: 'gas', title: '油门', x: width - margin - size, y, w: size, h: size },
    ];
    if (this.mode === 'arena') {
      this.buttons.unshift({ id: 'boost', title: '冲刺', x: width - margin - size * 3 - 16, y, w: size, h: size });
    }
    this.restartButton = { id: 'restart', title: '重开', x: 12, y: 98, w: 80, h: 36 };
    this.levelMenuButton = { id: 'levels', title: '选关', x: 12, y: 55, w: 80, h: 36 };
    const retryY = height / 2 + 25;
    this.retryButton = { id: 'restart', title: '再玩一次', x: width / 2 - 56, y: retryY, w: 112, h: 40 };
    this.nextButton = { id: 'next', title: '下一关', x: width / 2 + 6, y: retryY, w: 100, h: 40 };
    const compact = width < 470;
    const levelWidth = Math.min(270, (width - (compact ? 38 : 84)) / 2);
    const levelHeight = Math.min(106, (height - 122) / 2);
    this.levelButtons = this.rules.levels.map((_, index) => ({
      id: index, x: width / 2 + (index % 2 ? 7 : -levelWidth - 7),
      y: 80 + Math.floor(index / 2) * (levelHeight + 13), w: levelWidth, h: levelHeight,
    }));
    this.clearControls();
  }

  actions() {
    if (!this.game) return this.levelButtons;
    const choices = [this.levelMenuButton];
    if (this.game.won === null) return [...choices, this.restartButton];
    if (this.game.won && this.game.levelIndex < this.rules.levels.length - 1) {
      return [...choices, { ...this.retryButton, title: '重玩本关', x: this.width / 2 - 106, w: 100 }, this.nextButton];
    }
    return [...choices, this.retryButton];
  }

  activate(id) {
    if (id === 'levels') this.selectLevels();
    else if (id === 'restart') this.reset();
    else if (id === 'next') this.reset(this.game.levelIndex + 1);
    else this.reset(id);
  }

  touch(type, event) {
    for (const finger of event.changedTouches || []) {
      const { identifier } = finger;
      const x = finger.clientX ?? finger.x;
      const previous = this.touches.get(identifier);
      const action = this.actions().find(button => contains(button, finger));
      if (type === 'TouchStart') {
        if (action) this.touches.set(identifier, action.id);
        else if (this.game?.won === null) {
          const control = this.buttons.find(button => contains(button, finger));
          if (control) {
            this.touches.set(identifier, control.id);
            if (control.id === 'boost') this.boostRequested = true;
          } else if (!this.steering && contains(this.steeringPad, finger)) {
            this.steering = { identifier, x, value: 0 };
          }
        }
      } else if (type === 'TouchMove') {
        if (this.steering?.identifier === identifier) {
          this.steering.value = dragSteer(x - this.steering.x, this.steeringPad.w * 0.32);
        } else if (['gas', 'reverse', ''].includes(previous)) {
          const control = this.buttons.find(button => button.id !== 'boost' && contains(button, finger));
          this.touches.set(identifier, control?.id ?? '');
        }
      } else if (type === 'TouchEnd' || type === 'TouchCancel') {
        if (this.steering?.identifier === identifier) this.steering = null;
        this.touches.delete(identifier);
        if (type === 'TouchCancel' && previous === 'boost') this.boostRequested = false;
        if (type === 'TouchEnd' && action && previous === action.id) this.activate(action.id);
      }
    }
  }

  frame(time) {
    this.renderer.info.reset();
    this.renderer.clear();
    if (!this.game) return;
    const delta = this.lastTime === null ? 0 : Math.max(0, Math.min((time - this.lastTime) / 1000, 0.055));
    this.lastTime = time;
    const active = new Set(this.touches.values());
    const input = {
      gas: active.has('gas'), reverse: active.has('reverse'),
      steer: this.steering?.value ?? 0,
    };
    this.live ||= Boolean(input.gas || input.reverse || this.boostRequested);
    if (this.live && this.game.won === null) {
      this.accumulator += delta;
      let sound;
      while (this.accumulator >= DRIVING_STEP && this.game.won === null) {
        this.rules.step(this.game, { ...input, boost: this.boostRequested }, DRIVING_STEP);
        sound = this.game.sound || sound;
        this.boostRequested = false;
        this.accumulator -= DRIVING_STEP;
      }
      if (this.game.won !== null) {
        this.clearControls();
        this.music.stop();
        this.music.play(this.game.won ? 'clear' : 'fail');
      } else {
        if (sound) this.music.play(sound);
        if (this.mode === 'parking') this.reverseBeep(delta);
      }
    } else if (this.mode === 'arena' && this.game.won !== null) {
      for (const car of [this.game.car, ...this.game.rivals]) {
        if (car.out) car.fall += delta;
      }
    }
    this.view.draw(this.renderer, this.game);
  }

  reverseBeep(delta) {
    if (this.game.car.speed >= -0.45) {
      this.reverseDelay = 0;
      return;
    }
    this.reverseDelay -= delta;
    if (this.reverseDelay <= 0) {
      this.music.play('reverse');
      this.reverseDelay = 0.82;
    }
  }
}
