import * as THREE from 'three';

const canvas = document.querySelector('#board');
const notice = document.querySelector('#notice');
const startButton = document.querySelector('#start');
const retryButton = document.querySelector('#retry');
const result = document.querySelector('#result');
const scoreOutput = document.querySelector('#score');
const cargoOutput = document.querySelector('#cargo');
const timeOutput = document.querySelector('#time');
const clock = document.querySelector('#clock');

const GOAL = 6;
const DURATION = 60;
const SPEED = 6;
const LIMIT_X = 8.8;
const LIMIT_Z = 5.8;
const HALF_BODY = 0.46;
const HALF_DEPTH = 0.46;
const HALF_CARGO = 0.24;
const DOCK_Z = 4.15;
const SLOTS = [-0.69, 0.69, -1.17, 1.17];
const walls = [
  { left: -8.9, right: -1.1 },
  { left: 1.1, right: 4.8 },
];
const cargoSpawns = [
  [-1.05, -2.85], [1.08, -2.85], [-3.1, -3.58], [3.46, -2.67],
  [-5.55, -4.03], [5.92, -3.62], [4.2, -4.7], [-1.85, -4.74],
];
const keyDirections = {
  ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0],
  ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1],
};

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
} catch (error) {
  notice.textContent = '无法启动 3D 画面。请在启用 WebGL 的浏览器中打开。';
  startButton.disabled = true;
  throw error;
}
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));

const scene = new THREE.Scene();
const camera = new THREE.OrthographicCamera(-10, 10, 8, -8, 0.1, 70);
camera.position.set(4.2, 17, 12);
camera.lookAt(0, 0, 0);
const sunlight = new THREE.DirectionalLight(0xffeed0, 2.15);
sunlight.position.set(-5, 10, 7);
scene.add(sunlight, new THREE.HemisphereLight(0xfffaf0, 0x657d75, 1.9));

const materials = new Map();
function box(parent, width, height, depth, color, x, y, z) {
  if (!materials.has(color)) materials.set(color, new THREE.MeshStandardMaterial({ color, roughness: 0.76 }));
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), materials.get(color));
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}

function floorSign(text, x, z, width, color, background) {
  const image = document.createElement('canvas');
  image.width = 384;
  image.height = 96;
  const ctx = image.getContext('2d');
  ctx.fillStyle = background;
  ctx.fillRect(4, 4, 376, 88);
  ctx.fillStyle = color;
  ctx.font = 'bold 47px "Microsoft YaHei", "PingFang SC", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 192, 51);
  const map = new THREE.CanvasTexture(image);
  map.colorSpace = THREE.SRGBColorSpace;
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(width, width / 4), new THREE.MeshBasicMaterial({ map, transparent: true }));
  sign.rotation.x = -Math.PI / 2;
  sign.position.set(x, 0.045, z);
  scene.add(sign);
}

box(scene, 18.15, 0.37, 12.15, 0x405859, 0, -0.3, 0);
box(scene, 18, 0.23, 12, 0xaaa78e, 0, -0.115, 0);
box(scene, 17.78, 0.019, 11.78, 0xbab9a0, 0, 0, 0);
const grid = new THREE.GridHelper(17.75, 18, 0x99a18f, 0x99a18f);
grid.scale.z = 11.75 / 17.75;
grid.position.y = 0.014;
scene.add(grid);

// Floor paint follows the same opening widths as the collision rectangles.
box(scene, 2.2, 0.014, 2.1, 0xd28c4e, 0, 0.023, 0);
box(scene, 4, 0.014, 2.1, 0x639e89, 6.8, 0.023, 0);
for (const [x, color] of [[0, 0xf9d28e], [6.8, 0xc2e3b6]]) {
  for (const z of [-0.72, 0, 0.72]) {
    box(scene, 0.07, 0.015, 0.37, color, x, 0.035, z);
  }
}
floorSign('窄门', 0, 1.6, 1.9, '#613514', '#f9e3ab');
floorSign('宽道', 6.8, 1.6, 2, '#153c33', '#c4ead4');
floorSign('取货区', -4.5, -5.15, 2.6, '#3a3b4c', '#e7e0c9');
floorSign('回收区', 0, 5.44, 2.55, '#163b2f', '#c4ead4');

const dock = box(scene, 3.65, 0.028, 2.18, 0x409580, 0, 0.02, DOCK_Z);
for (const z of [DOCK_Z - 1.02, DOCK_Z + 1.02]) {
  box(scene, 3.6, 0.027, 0.065, 0xc6ebbd, 0, 0.033, z);
}
for (const x of [-1.77, 1.77]) {
  box(scene, 0.065, 0.027, 2.12, 0xc6ebbd, x, 0.033, DOCK_Z);
}

for (const wall of walls) {
  const length = wall.right - wall.left;
  const center = (wall.right + wall.left) / 2;
  box(scene, length, 0.16, 1.44, 0x435755, center, 0.08, 0);
  box(scene, length - 0.1, 0.64, 1.3, 0x354e53, center, 0.43, 0);
  box(scene, length, 0.085, 1.36, 0x6d8582, center, 0.79, 0);
  for (const z of [-0.69, 0.69]) {
    box(scene, length - 0.18, 0.11, 0.027, 0xd59451, center, 0.65, z);
    for (let x = wall.left + 0.33; x < wall.right - 0.15; x += 0.56) {
      box(scene, 0.15, 0.115, 0.035, 0x31464a, x, 0.65, z).rotation.z = -0.48;
    }
  }
}
const gateLights = [-1.22, 1.22].map(x => box(scene, 0.18, 0.09, 0.23, 0xe8b34a, x, 0.87, 0.49));

const shadeImage = document.createElement('canvas');
shadeImage.width = shadeImage.height = 64;
const shadeContext = shadeImage.getContext('2d');
const shade = shadeContext.createRadialGradient(32, 32, 3, 32, 32, 31);
shade.addColorStop(0, '#20393565');
shade.addColorStop(1, '#20393500');
shadeContext.fillStyle = shade;
shadeContext.fillRect(0, 0, 64, 64);
const shadowMaterial = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(shadeImage), transparent: true, depthWrite: false });
const shadowGeometry = new THREE.PlaneGeometry(1, 1);
function groundShadow(parent, width, depth) {
  const mesh = new THREE.Mesh(shadowGeometry, shadowMaterial);
  mesh.rotation.x = -Math.PI / 2;
  mesh.scale.set(width, depth, 1);
  mesh.position.y = 0.052;
  parent.add(mesh);
  return mesh;
}

const robot = new THREE.Group();
scene.add(robot);
const robotShadow = groundShadow(robot, 1.64, 1.42);
box(robot, 0.92, 0.19, 0.92, 0x2e3e40, 0, 0.18, 0);
box(robot, 0.78, 0.39, 0.79, 0xe96936, 0, 0.42, 0);
box(robot, 0.71, 0.07, 0.71, 0xf69e58, 0, 0.64, 0);
box(robot, 0.52, 0.19, 0.034, 0x263c42, 0, 0.45, 0.406);
for (const x of [-0.13, 0.13]) {
  box(robot, 0.077, 0.073, 0.022, 0xbbeede, x, 0.46, 0.43);
}
box(robot, 0.075, 0.19, 0.075, 0x394b50, 0.19, 0.75, -0.13);
box(robot, 0.15, 0.1, 0.15, 0xfbd276, 0.19, 0.86, -0.13);
for (const x of [-0.42, 0.42]) {
  box(robot, 0.12, 0.15, 0.43, 0xf4b66c, x, 0.36, 0);
}

const blocks = cargoSpawns.map(([x, z]) => {
  const model = new THREE.Group();
  groundShadow(model, 0.88, 0.82);
  box(model, 0.48, 0.29, 0.52, 0x566976, 0, 0.19, 0);
  box(model, 0.43, 0.073, 0.47, 0x9bafbd, 0, 0.36, 0);
  box(model, 0.12, 0.014, 0.47, 0xf1c878, 0, 0.403, 0);
  scene.add(model);
  return { x, z, model, state: 'loose' };
});

const carried = [];
const keys = new Set();
const target = new THREE.Vector3();
const ray = new THREE.Raycaster();
const ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const dragOrigin = new THREE.Vector3();
const dragHit = new THREE.Vector3();
const pointerStart = new THREE.Vector3();
const backdrop = new THREE.Color(0x409580);
let pointerId = null;
let mode = 'ready';
let score = 0;
let startedAt = 0;
let lastFrame = performance.now();
let tipUntil = 0;
let dockFlashUntil = 0;

function displayNotice(message, until = 0) {
  if (notice.textContent !== message) notice.textContent = message;
  tipUntil = until;
}

function reset() {
  robot.position.set(0, 0, DOCK_Z);
  target.copy(robot.position);
  keys.clear();
  pointerId = null;
  carried.length = 0;
  score = 0;
  dockFlashUntil = 0;
  for (const block of blocks) {
    block.state = 'loose';
    block.model.visible = true;
    block.model.position.set(block.x, 0, block.z);
  }
  scoreOutput.value = 0;
  cargoOutput.value = 0;
  timeOutput.value = DURATION;
  clock.classList.remove('is-low');
  result.hidden = true;
  startButton.disabled = false;
}

function start() {
  reset();
  mode = 'running';
  startedAt = performance.now();
  startButton.textContent = '重新开始';
  displayNotice('吸起金属块，运回绿色回收区。');
  canvas.focus({ preventScroll: true });
}

function finish(won, remaining) {
  mode = 'finished';
  keys.clear();
  pointerId = null;
  document.querySelector('#result-title').textContent = won ? '回收完成！' : '时间到';
  const suffix = won ? `，还剩 ${remaining} 秒` : '';
  document.querySelector('#result-detail').textContent = `已回收 ${score} 块金属${suffix}。`;
  result.hidden = false;
  startButton.disabled = true;
  retryButton.focus({ preventScroll: true });
}

function cargoExtents() {
  const left = carried.length >= 3 ? -SLOTS[2] + HALF_CARGO : carried.length >= 1 ? -SLOTS[0] + HALF_CARGO : HALF_BODY;
  const right = carried.length >= 4 ? SLOTS[3] + HALF_CARGO : carried.length >= 2 ? SLOTS[1] + HALF_CARGO : HALF_BODY;
  return { left, right };
}

function blocked(x, z, { left, right }) {
  if (x - left < -LIMIT_X || x + right > LIMIT_X || Math.abs(z) + HALF_DEPTH > LIMIT_Z) return true;
  return Math.abs(z) < 0.71 + HALF_DEPTH && walls.some(wall => x - left < wall.right && x + right > wall.left);
}

function move(dt, now) {
  let dx = target.x - robot.position.x;
  let dz = target.z - robot.position.z;
  if (keys.size) {
    dx = 0;
    dz = 0;
    for (const key of keys) {
      const [x, z] = keyDirections[key];
      dx += x;
      dz += z;
    }
  }
  const distance = Math.hypot(dx, dz);
  if (distance < 0.001) return;
  const step = Math.min(1, SPEED * dt / distance);
  const extents = cargoExtents();
  const x = robot.position.x + dx * step;
  const z = robot.position.z + dz * step;
  if (!blocked(x, robot.position.z, extents)) robot.position.x = x;
  if (!blocked(robot.position.x, z, extents)) {
    robot.position.z = z;
  } else if (carried.length > 2 && Math.abs(robot.position.x) < 1.3 && Math.abs(z) < 1.2) {
    displayNotice('货物太宽，走右侧宽道。', now + 1750);
  }
  if (keys.size && pointerId === null) target.copy(robot.position);
}

function handleCargo(now, remaining) {
  const { x, z } = robot.position;
  for (const block of blocks) {
    if (carried.length === SLOTS.length) break;
    if (block.state !== 'loose' || Math.hypot(block.x - x, block.z - z) > 0.78) continue;
    block.state = 'carried';
    carried.push(block);
    cargoOutput.value = carried.length;
    const route = carried.length <= 2 ? '可以穿窄门。' : '改走右侧宽道。';
    displayNotice(`已吸起 ${carried.length} 块。${route}`, now + 2250);
  }
  if (!carried.length || Math.abs(x) > 1.62 || Math.abs(z - DOCK_Z) > 0.87) return;
  score += carried.length;
  displayNotice(`已交付 ${carried.length} 块金属。`, now + 2200);
  for (const block of carried) {
    block.state = 'delivered';
    block.model.visible = false;
  }
  carried.length = 0;
  scoreOutput.value = score;
  cargoOutput.value = 0;
  dockFlashUntil = now + 580;
  if (score >= GOAL) finish(true, remaining);
}

function pointerOnFloor(event, point) {
  const rect = canvas.getBoundingClientRect();
  ray.setFromCamera({
    x: (event.clientX - rect.left) / rect.width * 2 - 1,
    y: 1 - (event.clientY - rect.top) / rect.height * 2,
  }, camera);
  return ray.ray.intersectPlane(ground, point);
}

startButton.addEventListener('click', start);
retryButton.addEventListener('click', start);
canvas.addEventListener('pointerdown', event => {
  if (mode !== 'running' || pointerId !== null || event.button !== 0) return;
  if (!pointerOnFloor(event, pointerStart)) return;
  pointerId = event.pointerId;
  dragOrigin.copy(robot.position);
  canvas.setPointerCapture(pointerId);
});
canvas.addEventListener('pointermove', event => {
  if (pointerId !== event.pointerId || !pointerOnFloor(event, dragHit)) return;
  target.copy(dragHit).sub(pointerStart).add(dragOrigin);
  target.x = THREE.MathUtils.clamp(target.x, -LIMIT_X, LIMIT_X);
  target.z = THREE.MathUtils.clamp(target.z, -LIMIT_Z, LIMIT_Z);
});
for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  canvas.addEventListener(type, event => {
    if (event.pointerId !== pointerId) return;
    pointerId = null;
    target.copy(robot.position);
  });
}
window.addEventListener('keydown', event => {
  if (mode !== 'running' || !Object.prototype.hasOwnProperty.call(keyDirections, event.code)) return;
  event.preventDefault();
  keys.add(event.code);
});
window.addEventListener('keyup', event => keys.delete(event.code));
window.addEventListener('blur', () => keys.clear());

const gateOpen = new THREE.Color(0xe3ad55);
const gateClosed = new THREE.Color(0xd55136);
const dockFlash = new THREE.Color(0x9ee5ad);
// The dock is the only mesh that animates its surface color.
dock.material = dock.material.clone();

function frame(now) {
  const dt = Math.min((now - lastFrame) / 1000, 0.05);
  lastFrame = now;
  if (mode === 'running') {
    const remaining = Math.max(0, Math.ceil(DURATION - (now - startedAt) / 1000));
    if (Number(timeOutput.value) !== remaining) timeOutput.value = remaining;
    clock.classList.toggle('is-low', remaining <= 10);
    if (tipUntil && now >= tipUntil) displayNotice('吸起金属块，运回绿色回收区。');
    if (remaining) {
      move(dt, now);
      handleCargo(now, remaining);
    } else {
      finish(false, 0);
    }
  }
  const ease = 1 - Math.exp(-dt * 20);
  carried.forEach(({ model }, index) => {
    model.position.x = THREE.MathUtils.lerp(model.position.x, robot.position.x + SLOTS[index], ease);
    model.position.z = THREE.MathUtils.lerp(model.position.z, robot.position.z, ease);
    model.position.y = THREE.MathUtils.lerp(model.position.y, 0.14, ease);
  });
  robotShadow.scale.x = 1.64 + Math.floor((carried.length + 1) / 2) * 0.62;
  dock.material.color.copy(backdrop).lerp(dockFlash, Math.max(0, (dockFlashUntil - now) / 580));
  for (const light of gateLights) light.material.color.copy(carried.length <= 2 ? gateOpen : gateClosed);
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}

function resize() {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!width || !height) return;
  const aspect = width / height;
  const halfHeight = Math.max(7.9, 10.45 / aspect);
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
