import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const canvas = document.querySelector('#room');
const arena = document.querySelector('#arena');
const notice = document.querySelector('#notice');
const chargeOutput = document.querySelector('#charge');
const flipsOutput = document.querySelector('#flips');
const result = document.querySelector('#result');
const retryButton = document.querySelector('#retry');
const directionButtons = [...document.querySelectorAll('[data-direction]')];

const HALF_WIDTH = 6;
const HALF_HEIGHT = 3.65;
const RADIUS = 0.33;
const START_X = -3.82;
const BATTERY_Y = HALF_HEIGHT - RADIUS - 0.03;
const shelf = { left: -HALF_WIDTH, right: -4.45, top: 0.18, bottom: -0.12 };
const EXIT_Y = shelf.top + RADIUS;
const EXIT_HALF = 0.78;
const traps = [
  { left: -0.84, right: 0.84, top: HALF_HEIGHT, bottom: 3.02 },
  { left: -1.16, right: 2.73, top: -3.03, bottom: -HALF_HEIGHT },
];
const directions = {
  left: { x: -1, y: 0, angle: -Math.PI / 2 },
  up: { x: 0, y: 1, angle: Math.PI },
  down: { x: 0, y: -1, angle: 0 },
  right: { x: 1, y: 0, angle: Math.PI / 2 },
};
const keys = { ArrowLeft: 'left', ArrowUp: 'up', ArrowDown: 'down', ArrowRight: 'right' };
const readyMessage = '向上滑，把天花板变成地板。';
const batteryMessage = '电池到手。借左侧落脚台，绕开尖刺去右侧出口。';

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
} catch (error) {
  notice.textContent = '无法启动 3D 画面。请在启用 WebGL 的浏览器中打开。';
  for (const button of directionButtons) button.disabled = true;
  throw error;
}
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));

const scene = new THREE.Scene();
const camera = new THREE.OrthographicCamera(-7, 7, 5.4, -5.4, 0.1, 85);
camera.position.set(5.5, 4.4, 25);
camera.lookAt(0, 0, 0);
const keyLight = new THREE.DirectionalLight(0xe4daff, 2.8);
keyLight.position.set(-5, 8, 9);
scene.add(keyLight, new THREE.HemisphereLight(0xd0dcff, 0x484364, 1.75));

const palette = new Map();
function solid(color) {
  if (!palette.has(color)) palette.set(color, new THREE.MeshStandardMaterial({ color, roughness: 0.68 }));
  return palette.get(color);
}

function box(parent, w, h, d, surface, x, y, z, bevel = 0) {
  const geometry = bevel ? new RoundedBoxGeometry(w, h, d, 2, bevel) : new THREE.BoxGeometry(w, h, d);
  const mesh = new THREE.Mesh(geometry, typeof surface === 'number' ? solid(surface) : surface);
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}

function flat(color) {
  return new THREE.MeshBasicMaterial({ color });
}

function sign(text, x, y, z) {
  const image = document.createElement('canvas');
  image.width = 256;
  image.height = 100;
  const ctx = image.getContext('2d');
  ctx.font = 'bold 66px "Microsoft YaHei", "PingFang SC", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#e7ddff';
  ctx.fillText(text, 128, 54);
  const map = new THREE.CanvasTexture(image);
  map.colorSpace = THREE.SRGBColorSpace;
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1.35, 0.53), new THREE.MeshBasicMaterial({ map, transparent: true }));
  mesh.position.set(x, y, z);
  scene.add(mesh);
}

box(scene, 12.55, 7.8, 0.33, 0x1a233f, 0, 0, -1.38, 0.12);
for (let col = 0; col < 12; col++) {
  for (let row = 0; row < 7; row++) {
    box(scene, 0.98, 1.01, 0.035, (col + row) % 2 ? 0x252b4a : 0x282f51,
      col - 5.5, (row - 3) * 1.03, -1.18);
  }
}

const dimStrip = new THREE.Color(0x676298);
const litStrip = new THREE.Color(0xc99aff);
const gravityStrips = {};
for (const [name, direction] of Object.entries(directions)) {
  const horizontal = direction.y !== 0;
  const x = direction.x * (HALF_WIDTH + 0.11);
  const y = direction.y * (HALF_HEIGHT + 0.11);
  const width = horizontal ? 12.42 : 0.23;
  const height = horizontal ? 0.24 : 7.3;
  box(scene, width, height, 2.35, 0x383659, x, y, -0.13, 0.075);
  const stripMaterial = flat(0x676298);
  box(scene, horizontal ? 12.37 : 0.058, horizontal ? 0.058 : 7.25, 0.065, stripMaterial, x, y, 1.078, 0.015);
  gravityStrips[name] = stripMaterial;
}
const glass = new THREE.MeshBasicMaterial({ color: 0x8a96ed, transparent: true, opacity: 0.12, depthWrite: false });
for (const x of [-HALF_WIDTH + 0.11, HALF_WIDTH - 0.11]) {
  box(scene, 0.049, 7.1, 1.38, glass, x, 0, 0.26);
}
for (const x of [-HALF_WIDTH - 0.1, HALF_WIDTH + 0.1]) {
  for (const y of [-HALF_HEIGHT - 0.1, HALF_HEIGHT + 0.1]) {
    box(scene, 0.38, 0.38, 0.19, 0xb8acd7, x, y, 1.12, 0.05);
  }
}

const shelfWidth = shelf.right - shelf.left;
const shelfCenter = (shelf.left + shelf.right) / 2;
box(scene, shelfWidth, shelf.top - shelf.bottom, 1.95, 0x4567a1, shelfCenter, (shelf.top + shelf.bottom) / 2, 0, 0.045);
box(scene, shelfWidth - 0.07, 0.052, 0.056, flat(0x95c9ff), shelfCenter, 0.1, 1.0);

const spikeMaterial = solid(0xf25e71);
const spikeShape = new THREE.ConeGeometry(0.29, 0.57, 4);
for (const trap of traps) {
  const ceiling = trap.top > 0;
  const span = trap.right - trap.left;
  const count = Math.round(span / 0.46);
  const baseY = ceiling ? trap.top - 0.055 : trap.bottom + 0.055;
  box(scene, span, 0.11, 1.9, 0x932f53, (trap.left + trap.right) / 2, baseY, 0);
  for (let index = 0; index < count; index++) {
    for (const z of [-0.35, 0.48]) {
      const spike = new THREE.Mesh(spikeShape, spikeMaterial);
      spike.rotation.y = Math.PI / 4;
      spike.rotation.z = ceiling ? Math.PI : 0;
      spike.position.set(trap.left + (index + 0.5) * span / count, baseY + (ceiling ? -0.285 : 0.285), z);
      scene.add(spike);
    }
  }
}

const portalX = HALF_WIDTH - 0.82;
const portalBase = new THREE.Color(0x374674);
const portalReady = new THREE.Color(0x55e7b7);
const portalMaterial = flat(0x374674);
box(scene, 0.98, 1.78, 0.16, 0x7184aa, portalX, EXIT_Y, -0.94, 0.065);
box(scene, 0.81, 1.54, 0.075, portalMaterial, portalX, EXIT_Y, -0.82, 0.045);
box(scene, 0.05, 1.47, 0.052, 0x9ea9c9, portalX - 0.31, EXIT_Y, -0.76);
box(scene, 0.05, 1.47, 0.052, 0x9ea9c9, portalX + 0.31, EXIT_Y, -0.76);
sign('出口', portalX, EXIT_Y + 1.14, -0.68);
sign('落脚台', shelfCenter, shelf.top - 0.43, 0.78);

const battery = new THREE.Group();
battery.position.set(START_X, BATTERY_Y, 0.44);
scene.add(battery);
box(battery, 0.36, 0.48, 0.27, 0xf5c654, 0, 0, 0, 0.06);
box(battery, 0.16, 0.073, 0.14, 0xffe3a0, 0, 0.26, 0, 0.016);
box(battery, 0.26, 0.098, 0.048, flat(0x6af3b5), 0, 0.02, 0.14, 0.02);
box(battery, 0.26, 0.098, 0.048, flat(0x6af3b5), 0, 0.02, -0.14, 0.02);
const batteryHalo = new THREE.Mesh(new THREE.RingGeometry(0.45, 0.48, 36), flat(0x7de6bc));
batteryHalo.position.set(START_X, BATTERY_Y, 0.14);
scene.add(batteryHalo);

const robot = new THREE.Group();
scene.add(robot);
box(robot, 0.65, 0.58, 0.5, 0xf4b347, 0, 0.04, 0, 0.095);
box(robot, 0.42, 0.235, 0.046, 0x352d55, 0, 0.07, 0.247, 0.055);
for (const x of [-0.105, 0.105]) {
  box(robot, 0.066, 0.083, 0.028, flat(0xc6fbf2), x, 0.08, 0.277, 0.018);
}
for (const x of [-0.21, 0.21]) {
  box(robot, 0.154, 0.115, 0.32, 0x766194, x, -0.27, 0, 0.027);
}
const trail = [];
const trailShape = new THREE.SphereGeometry(0.081, 10, 8);
for (let index = 0; index < 4; index++) {
  const mesh = new THREE.Mesh(trailShape, flat(index < 2 ? 0xeec27a : 0xb98bda));
  scene.add(mesh);
  trail.push(mesh);
}

let phase = 'play';
let directionName = 'down';
let x = START_X;
let y = -HALF_HEIGHT + RADIUS;
let speed = 0;
let flips = 0;
let charged = false;
let restartAt = 0;
let lastFrame = performance.now();
let touchOrigin = null;

function paintDirection() {
  for (const button of directionButtons) {
    const name = button.dataset.direction;
    const selected = name === directionName;
    button.setAttribute('aria-pressed', selected);
    gravityStrips[name].color.copy(selected ? litStrip : dimStrip);
  }
}

function reset(message = readyMessage) {
  phase = 'play';
  directionName = 'down';
  x = START_X;
  y = -HALF_HEIGHT + RADIUS;
  speed = 0;
  flips = 0;
  charged = false;
  touchOrigin = null;
  robot.visible = true;
  robot.rotation.z = 0;
  battery.visible = batteryHalo.visible = true;
  portalMaterial.color.copy(portalBase);
  chargeOutput.value = flipsOutput.value = 0;
  notice.textContent = message;
  arena.classList.remove('hit');
  result.hidden = true;
  paintDirection();
}

function flip(name) {
  if (phase !== 'play' || name === directionName) return;
  directionName = name;
  speed = 1.7;
  flipsOutput.value = ++flips;
  paintDirection();
}

function advance(dt) {
  const dir = directions[directionName];
  speed = Math.min(13.6, speed + 24 * dt);
  const travel = speed * dt;
  const minX = -HALF_WIDTH + RADIUS;
  const maxX = HALF_WIDTH - RADIUS;
  const minY = -HALF_HEIGHT + RADIUS;
  const maxY = HALF_HEIGHT - RADIUS;
  let nextX = THREE.MathUtils.clamp(x + dir.x * travel, minX, maxX);
  let nextY = THREE.MathUtils.clamp(y + dir.y * travel, minY, maxY);
  const epsilon = 0.0001;
  if (x + RADIUS > shelf.left && x - RADIUS < shelf.right) {
    if (dir.y < 0 && y >= shelf.top + RADIUS - epsilon) nextY = Math.max(nextY, shelf.top + RADIUS);
    if (dir.y > 0 && y <= shelf.bottom - RADIUS + epsilon) nextY = Math.min(nextY, shelf.bottom - RADIUS);
  }
  if (y + RADIUS > shelf.bottom + epsilon && y - RADIUS < shelf.top - epsilon) {
    if (dir.x < 0 && x >= shelf.right + RADIUS - epsilon) nextX = Math.max(nextX, shelf.right + RADIUS);
  }
  if (Math.abs(nextX - x) + Math.abs(nextY - y) < epsilon) speed = 0;
  x = nextX;
  y = nextY;
}

function overlapsTrap(trap) {
  return x + RADIUS * 0.68 > trap.left && x - RADIUS * 0.68 < trap.right
    && y + RADIUS * 0.68 > trap.bottom && y - RADIUS * 0.68 < trap.top;
}

function checkRoom(now) {
  if (traps.some(overlapsTrap)) {
    phase = 'hit';
    speed = 0;
    restartAt = now + 720;
    arena.classList.add('hit');
    notice.textContent = '碰到尖刺，正在回到起点。';
    return;
  }
  if (!charged && Math.hypot(x - START_X, y - BATTERY_Y) < 0.46) {
    charged = true;
    chargeOutput.value = 1;
    battery.visible = batteryHalo.visible = false;
    portalMaterial.color.copy(portalReady);
    notice.textContent = batteryMessage;
  }
  if (x < HALF_WIDTH - RADIUS - 0.025 || Math.abs(y - EXIT_Y) > EXIT_HALF - RADIUS * 0.75) return;
  if (!charged) {
    notice.textContent = '出口需要电池。到天花板上拿一块。';
    return;
  }
  phase = 'done';
  speed = 0;
  document.querySelector('#summary').textContent = `你用 ${flips} 次重力翻转完成了挑战。`;
  result.hidden = false;
  retryButton.focus({ preventScroll: true });
}

function frame(now) {
  const dt = Math.min((now - lastFrame) / 1000, 0.045);
  lastFrame = now;
  if (phase === 'play') {
    advance(dt);
    checkRoom(now);
  } else if (phase === 'hit' && now >= restartAt) {
    reset('已回到起点。红色尖刺会挡住直线捷径。');
  }
  robot.position.set(x, y, 0.46);
  const dir = directions[directionName];
  const turn = dir.angle - robot.rotation.z;
  robot.rotation.z += Math.atan2(Math.sin(turn), Math.cos(turn)) * (1 - Math.exp(-16 * dt));
  robot.visible = phase !== 'hit' || Math.floor((restartAt - now) / 82) % 2 === 0;
  if (battery.visible) battery.rotation.y += dt * 2.2;
  for (const [index, mesh] of trail.entries()) {
    mesh.visible = phase === 'play' && speed > 6;
    const offset = (index + 1) * Math.min(0.19, speed * 0.016) + 0.22;
    mesh.position.set(x - dir.x * offset, y - dir.y * offset, 0.44);
    mesh.scale.setScalar(1 - index * 0.17);
  }
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}

for (const button of directionButtons) {
  button.addEventListener('click', () => flip(button.dataset.direction));
}
for (const button of [document.querySelector('#reset'), retryButton]) {
  button.addEventListener('click', () => {
    reset();
    canvas.focus({ preventScroll: true });
  });
}
window.addEventListener('keydown', event => {
  const name = keys[event.code];
  if (!name || phase !== 'play') return;
  event.preventDefault();
  flip(name);
});
canvas.addEventListener('pointerdown', event => {
  if (phase !== 'play' || event.button !== 0 || touchOrigin) return;
  touchOrigin = { id: event.pointerId, x: event.clientX, y: event.clientY };
  canvas.setPointerCapture(event.pointerId);
});
canvas.addEventListener('pointerup', event => {
  if (event.pointerId !== touchOrigin?.id) return;
  const dx = event.clientX - touchOrigin.x;
  const dy = event.clientY - touchOrigin.y;
  touchOrigin = null;
  if (Math.max(Math.abs(dx), Math.abs(dy)) < 18) return;
  if (Math.abs(dx) > Math.abs(dy)) flip(dx > 0 ? 'right' : 'left');
  else flip(dy > 0 ? 'down' : 'up');
});
for (const type of ['pointercancel', 'lostpointercapture']) {
  canvas.addEventListener(type, event => {
    if (event.pointerId === touchOrigin?.id) touchOrigin = null;
  });
}

function resize() {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!width || !height) return;
  const aspect = width / height;
  const halfHeight = Math.max(4.95, 7.1 / aspect);
  camera.left = -halfHeight * aspect;
  camera.right = halfHeight * aspect;
  camera.top = halfHeight;
  camera.bottom = -halfHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height, false);
}

reset();
resize();
new ResizeObserver(resize).observe(canvas);
requestAnimationFrame(frame);
