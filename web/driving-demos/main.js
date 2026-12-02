import * as THREE from 'three';
import { DRIVING_STEP, games, hitchAngle } from '../../js/driving-world.js';
import { createDrivingView } from '../../js/driving-view.js';
import { dragSteer } from '../../js/driving-input.js';

const mode = document.body.dataset.mode;
const game = games[mode];
const canvas = document.querySelector('#board');
const notice = document.querySelector('#notice');
const primary = document.querySelector('#primary');
const secondary = document.querySelector('#secondary');
const result = document.querySelector('#result');
const retryButton = document.querySelector('#retry');
const steeringPad = document.querySelector('.steering');
const edgeGuard = document.querySelector('#edge-guard');
const buttons = [...document.querySelectorAll('[data-control]')];

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
} catch (error) {
  notice.textContent = '无法启动 3D 画面。请在启用 WebGL 的浏览器中打开。';
  for (const button of buttons) button.disabled = true;
  throw error;
}
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));

let state = game.create();
const view = createDrivingView(state, () => document.createElement('canvas'));

const keys = new Map([
  ['KeyA', 'left'], ['KeyD', 'right'], ['KeyS', 'reverse'], ['KeyW', 'gas'],
  ['Space', 'boost'],
]);
const activeKeys = new Set();
const pointers = new Map();
let steering = null;
let boostRequested = false;
let live = false;
let lastFrame = performance.now();
let accumulator = 0;

function text(element, value) {
  if (element.textContent !== value) element.textContent = value;
}

function sync() {
  const { car } = state;
  text(notice, state.status);
  if (mode === 'cargo') {
    const alive = state.crates.filter(crate => !crate.loose).length;
    text(primary, `${alive} / 3`);
    text(secondary, `${Math.round(Math.abs(car.speed) * 3.6)} km/h`);
  }
  if (mode === 'parking') {
    const degrees = Math.round(hitchAngle(state) * 180 / Math.PI);
    text(primary, `${degrees}°`);
    text(secondary, car.speed < -0.35 ? '倒车' : car.speed > 0.35 ? '前进' : '静止');
  }
  if (mode === 'arena') {
    const out = state.rivals.filter(rival => rival.out).length;
    text(primary, `${out} / ${state.rivals.length}`);
    text(secondary, state.cooldown > 0 ? `${state.cooldown.toFixed(1)} 秒` : '就绪');
    text(edgeGuard, state.edgeGuard ? '护边 1 次' : '护边已用');
  }
}

function controls() {
  const active = new Set([...activeKeys].map(key => keys.get(key)));
  for (const command of pointers.values()) active.add(command);
  for (const button of buttons) button.classList.toggle('is-down', active.has(button.dataset.control));
  const steer = steering?.value ?? (Number(active.has('right')) - Number(active.has('left')));
  steeringPad.style.setProperty('--steer', steer);
  return {
    gas: active.has('gas'), reverse: active.has('reverse'),
    steer, boost: mode === 'arena' && (boostRequested || active.has('boost')),
  };
}

function clearControls() {
  activeKeys.clear();
  pointers.clear();
  steering = null;
  boostRequested = false;
}

function reset() {
  state = game.create();
  clearControls();
  live = false;
  accumulator = 0;
  result.hidden = true;
  sync();
}

function finish() {
  document.querySelector('#result-title').textContent = game.titles[state.won ? 0 : 1];
  document.querySelector('#result-detail').textContent = state.summary;
  result.hidden = false;
  clearControls();
  retryButton.focus({ preventScroll: true });
}

window.addEventListener('keydown', event => {
  const command = keys.get(event.code);
  if (!command || event.ctrlKey || event.metaKey || state.won !== null) return;
  if (command === 'boost' && (mode !== 'arena' || (event.target instanceof HTMLButtonElement && event.target.dataset.control !== 'boost'))) return;
  event.preventDefault();
  activeKeys.add(event.code);
  if (command === 'boost' && !event.repeat) boostRequested = true;
});
window.addEventListener('keyup', event => activeKeys.delete(event.code));
window.addEventListener('blur', clearControls);
steeringPad.addEventListener('pointerdown', event => {
  if (event.button !== 0 || steering || state.won !== null) return;
  steeringPad.setPointerCapture(event.pointerId);
  steering = { id: event.pointerId, x: event.clientX, value: 0 };
});
steeringPad.addEventListener('pointermove', event => {
  if (steering?.id === event.pointerId) {
    steering.value = dragSteer(event.clientX - steering.x, steeringPad.clientWidth * 0.32);
  }
});
for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  steeringPad.addEventListener(type, event => {
    if (steering?.id === event.pointerId) steering = null;
  });
}
for (const button of buttons) {
  button.addEventListener('pointerdown', event => {
    if (event.button !== 0 || state.won !== null) return;
    button.setPointerCapture(event.pointerId);
    pointers.set(event.pointerId, button.dataset.control);
    if (button.dataset.control === 'boost') boostRequested = true;
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    button.addEventListener(type, event => {
      if (type === 'pointercancel' && pointers.get(event.pointerId) === 'boost') boostRequested = false;
      pointers.delete(event.pointerId);
    });
  }
}
document.querySelector('#reset').addEventListener('click', reset);
retryButton.addEventListener('click', reset);

function resize() {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!width || !height) return;
  view.resize(width, height);
  renderer.setSize(width, height, false);
}

function frame(now) {
  const delta = Math.min((now - lastFrame) / 1000, 0.055);
  lastFrame = now;
  const input = controls();
  live ||= Boolean(input.gas || input.reverse || input.boost);
  if (live && state.won === null) {
    accumulator += delta;
    while (accumulator >= DRIVING_STEP && state.won === null) {
      game.step(state, input, DRIVING_STEP);
      boostRequested = false;
      accumulator -= DRIVING_STEP;
    }
    if (state.won !== null) finish();
  } else if (mode === 'arena' && state.won !== null) {
    for (const car of [state.car, ...state.rivals]) {
      if (car.out) car.fall += delta;
    }
  }
  sync();
  view.draw(renderer, state);
  requestAnimationFrame(frame);
}

resize();
new ResizeObserver(resize).observe(canvas);
sync();
requestAnimationFrame(frame);
