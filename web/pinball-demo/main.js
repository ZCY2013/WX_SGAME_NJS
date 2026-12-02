import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import * as CANNON from 'cannon-es';

const canvas = document.querySelector('#board');
const notice = document.querySelector('#notice');
const scoreOutput = document.querySelector('#score');
const shotsOutput = document.querySelector('#shots');
const result = document.querySelector('#result');
const resetButton = document.querySelector('#reset');
const retryButton = document.querySelector('#retry');
const GOAL = 18;
const TOTAL_SHOTS = 3;
const RADIUS = 0.43;
const RAIL_X = 5.85;
const LAUNCH_Z = 4.55;
const MAX_PULL = 2.5;
const MIN_PULL = 0.24;
const prompt = '按住弹球向后拉，松手发射。';

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
} catch (error) {
  notice.textContent = '无法启动 3D 画面。请在启用 WebGL 的浏览器中打开。';
  resetButton.disabled = true;
  throw error;
}
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const camera = new THREE.OrthographicCamera(-7, 7, 7, -7, 0.1, 70);
camera.position.set(2.15, 17, 13.5);
camera.lookAt(0, 0, 0);
const lamp = new THREE.DirectionalLight(0xffead0, 2.65);
lamp.position.set(-4, 10, 5);
lamp.castShadow = true;
const shadowSize = window.matchMedia('(max-width: 600px)').matches ? 512 : 1024;
lamp.shadow.mapSize.set(shadowSize, shadowSize);
Object.assign(lamp.shadow.camera, { left: -8, right: 8, top: 9, bottom: -8, far: 30 });
lamp.shadow.normalBias = 0.025;
scene.add(lamp, new THREE.HemisphereLight(0xc5d8ff, 0x414461, 1.85));

const world = new CANNON.World({ gravity: new CANNON.Vec3(0, -12, 0), allowSleep: true });
world.defaultContactMaterial.friction = 0.34;
world.defaultContactMaterial.restitution = 0.12;
world.solver.iterations = 10;
const railSurface = new CANNON.Material();
const ballSurface = new CANNON.Material();
world.addContactMaterial(new CANNON.ContactMaterial(railSurface, ballSurface, { friction: 0.04, restitution: 0.77 }));

const surfaces = new Map();
function material(color) {
  if (!surfaces.has(color)) surfaces.set(color, new THREE.MeshStandardMaterial({ color, roughness: 0.59 }));
  return surfaces.get(color);
}

function box(parent, width, height, depth, color, x, y, z, radius = 0) {
  const geometry = radius ? new RoundedBoxGeometry(width, height, depth, 2, radius) : new THREE.BoxGeometry(width, height, depth);
  const mesh = new THREE.Mesh(geometry, material(color));
  mesh.position.set(x, y, z);
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function staticBox(width, height, depth, x, y, z, physicsMaterial) {
  const body = new CANNON.Body({
    mass: 0,
    position: new CANNON.Vec3(x, y, z),
    shape: new CANNON.Box(new CANNON.Vec3(width / 2, height / 2, depth / 2)),
    material: physicsMaterial,
  });
  world.addBody(body);
}

box(scene, 12.4, 0.37, 13.72, 0x18263f, 0, -0.31, 0, 0.09);
box(scene, 12.2, 0.24, 13.5, 0x314c74, 0, -0.12, 0, 0.06);
staticBox(12.2, 0.25, 13.5, 0, -0.125, 0);
const grid = new THREE.GridHelper(12, 16, 0x55749c, 0x55749c);
grid.scale.z = 13.4 / 12;
grid.position.y = 0.011;
scene.add(grid);

for (const side of [-1, 1]) {
  const x = side * (RAIL_X + 0.15);
  staticBox(0.3, 0.48, 12.55, x, 0.24, -0.1, railSurface);
  box(scene, 0.3, 0.48, 12.55, 0x26314d, x, 0.24, -0.1, 0.05);
  box(scene, 0.08, 0.033, 12.18, 0x8295b5, x, 0.487, -0.1, 0.012);
}
staticBox(11.7, 0.48, 0.3, 0, 0.24, -6.34, railSurface);
box(scene, 11.7, 0.48, 0.3, 0x26314d, 0, 0.24, -6.34, 0.05);
box(scene, 11.48, 0.032, 0.08, 0x8295b5, 0, 0.487, -6.34, 0.012);

function ring(radius, width, color, x, z) {
  const mesh = new THREE.Mesh(
    new THREE.RingGeometry(radius - width, radius, 48),
    new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, transparent: true, depthWrite: false }),
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(x, 0.035, z);
  scene.add(mesh);
  return mesh;
}

ring(0.77, 0.055, 0xeec87e, 0, LAUNCH_Z);
ring(1.02, 0.025, 0x9e8c73, 0, LAUNCH_Z);
for (let i = 0; i < 7; i++) {
  box(scene, 0.035, 0.012, 0.23, 0x8296b3, 0, 0.018, 0.6 + i * 0.49);
}

const ball = new THREE.Mesh(new THREE.SphereGeometry(RADIUS, 32, 22), material(0xffc355));
ball.castShadow = true;
scene.add(ball);
const ballBody = new CANNON.Body({
  mass: 3.1,
  material: ballSurface,
  shape: new CANNON.Sphere(RADIUS),
  linearDamping: 0.12,
  angularDamping: 0.18,
});
const launchPoint = new CANNON.Vec3(0, RADIUS, LAUNCH_Z);

const bricks = [];
const brickWidth = 0.82;
const brickHeight = 0.54;
const brickDepth = 0.92;
let spring;
let springPending = false;
for (const [towerIndex, towerX] of [-3.45, 0, 3.45].entries()) {
  const z = towerIndex === 1 ? -1.94 : -2.62;
  const color = [0x59c8b6, 0xeab870, 0x9e96e3][towerIndex];
  box(scene, 2.87, 0.015, 1.36, color, towerX, 0.016, z, 0.006);
  for (let row = 0; row < 3; row++) {
    for (let col = -1; col <= 1; col++) {
      const isSpring = towerIndex === 1 && row === 0 && col === 0;
      const model = new THREE.Group();
      box(model, brickWidth, brickHeight, brickDepth, isSpring ? 0xff6fb3 : color, 0, 0, 0, 0.063).castShadow = true;
      if (isSpring) {
        const face = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.043, 12, 30), new THREE.MeshBasicMaterial({ color: 0xffe9f3 }));
        face.position.set(0, 0, brickDepth / 2 - 0.003);
        model.add(face);
      } else {
        box(model, 0.32, 0.036, 0.014, 0x2c3a59, 0, 0.014, brickDepth / 2);
      }
      scene.add(model);
      const origin = new CANNON.Vec3(towerX + col * 0.845, (row + 0.5) * brickHeight + 0.009, z);
      const body = new CANNON.Body({
        mass: 0.69,
        shape: new CANNON.Box(new CANNON.Vec3(brickWidth / 2, brickHeight / 2, brickDepth / 2)),
        sleepSpeedLimit: 0.15,
        sleepTimeLimit: 0.4,
      });
      world.addBody(body);
      const brick = { body, model, origin, counted: false };
      bricks.push(brick);
      if (isSpring) spring = brick;
    }
  }
}

const pulse = ring(1, 0.085, 0xff9fd5, 0, 0);
pulse.visible = false;
let pulseAt = 0;
let springUsed = false;
spring.body.addEventListener('collide', event => {
  if (!springUsed && event.body === ballBody && Math.abs(event.contact.getImpactVelocityAlongNormal()) > 2.7) {
    springPending = true;
  }
});

const pathDots = new THREE.Group();
const dotGeometry = new THREE.SphereGeometry(0.06, 9, 7);
const dotMaterial = new THREE.MeshBasicMaterial({ color: 0xffe7a5 });
for (let index = 0; index < 24; index++) pathDots.add(new THREE.Mesh(dotGeometry, dotMaterial));
pathDots.visible = false;
scene.add(pathDots);

const ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const ray = new THREE.Raycaster();
const anchor = new THREE.Vector3();
const hit = new THREE.Vector3();
const aim = new THREE.Vector2(0, -1);
let pointer = null;
let keyboardAngle = 0;
let pull = 0;
let state = 'aim';
let shotAge = 0;
let score = 0;
let scoreBeforeShot = 0;
let shots = TOTAL_SHOTS;
let lastFrame = performance.now();
let needsRender = true;

function placeBall() {
  if (ballBody.world) world.removeBody(ballBody);
  ball.position.set(launchPoint.x, launchPoint.y, launchPoint.z);
  ball.visible = true;
  pointer = null;
  pull = 0;
  keyboardAngle = 0;
  pathDots.visible = false;
}

function reset() {
  placeBall();
  for (const brick of bricks) {
    const { body, model, origin } = brick;
    body.position.copy(origin);
    body.quaternion.set(0, 0, 0, 1);
    body.velocity.setZero();
    body.angularVelocity.setZero();
    body.force.setZero();
    body.torque.setZero();
    body.aabbNeedsUpdate = true;
    body.sleep();
    model.position.set(origin.x, origin.y, origin.z);
    model.quaternion.identity();
    model.visible = true;
    brick.counted = false;
  }
  world.broadphase.dirty = true;
  springUsed = false;
  springPending = false;
  pulse.visible = false;
  state = 'aim';
  scoreOutput.value = score = 0;
  shotsOutput.value = shots = TOTAL_SHOTS;
  notice.textContent = prompt;
  result.hidden = true;
  needsRender = true;
}

function displayAim() {
  pathDots.visible = pull >= MIN_PULL;
  needsRender = true;
  let x = 0;
  let z = LAUNCH_Z;
  let vx = aim.x;
  pathDots.children.forEach((dot, index) => {
    const spacing = 0.19 + pull * 0.095;
    x += vx * spacing;
    z += aim.y * spacing;
    const edge = RAIL_X - RADIUS;
    if (Math.abs(x) > edge) {
      x = Math.sign(x) * (2 * edge - Math.abs(x));
      vx *= -1;
    }
    dot.position.set(x, 0.08, z);
    dot.scale.setScalar(1 - index * 0.024);
    dot.visible = z > -5.95;
  });
}

function launch() {
  if (state !== 'aim' || pull < MIN_PULL) return;
  const speed = 4.2 + (pull / MAX_PULL) * 15.2;
  ballBody.position.copy(launchPoint);
  ballBody.quaternion.set(0, 0, 0, 1);
  ballBody.velocity.set(aim.x * speed, 0, aim.y * speed);
  ballBody.angularVelocity.set(aim.y * speed / RADIUS, 0, -aim.x * speed / RADIUS);
  ballBody.force.setZero();
  ballBody.torque.setZero();
  ballBody.aabbNeedsUpdate = true;
  world.addBody(ballBody);
  ballBody.wakeUp();
  for (const { body } of bricks) body.wakeUp();
  scoreBeforeShot = score;
  shotsOutput.value = --shots;
  shotAge = 0;
  pathDots.visible = false;
  state = 'shot';
  notice.textContent = '弹球已发射。';
}

function springPulse(now) {
  springPending = false;
  springUsed = true;
  pulseAt = now;
  const center = spring.body.position;
  pulse.position.set(center.x, 0.035, center.z);
  pulse.visible = true;
  for (const { body } of bricks) {
    const dx = body.position.x - center.x;
    const dz = body.position.z - center.z;
    const distance = Math.hypot(dx, dz);
    if (distance > 2.95) continue;
    const strength = 5.4 * (1 - distance / 3.6);
    body.applyImpulse(new CANNON.Vec3(dx * strength, 1.55 + strength * 0.19, dz * strength + 0.24));
  }
}

function updateShot(now) {
  ball.position.set(ballBody.position.x, ballBody.position.y, ballBody.position.z);
  ball.visible = ball.position.y > -3;
  const pastScore = score;
  for (const brick of bricks) {
    const { body, model, origin } = brick;
    const { x, y, z } = body.position;
    model.position.set(x, y, z);
    model.quaternion.set(body.quaternion.x, body.quaternion.y, body.quaternion.z, body.quaternion.w);
    model.visible = y > -3;
    const { x: tiltX, z: tiltZ } = body.quaternion;
    const tippedOver = tiltX * tiltX + tiltZ * tiltZ > 0.21;
    if (!brick.counted && (tippedOver || Math.hypot(x - origin.x, z - origin.z) > 0.66 || y < origin.y - 0.32)) {
      brick.counted = true;
      score++;
    }
  }
  if (score !== pastScore || (pulse.visible && now === pulseAt)) {
    scoreOutput.value = score;
    const label = pulse.visible ? '弹簧芯触发！' : '本发';
    notice.textContent = `${label}撞倒 ${score - scoreBeforeShot} 块。`;
  }
  if (shotAge < 2.35 || (shotAge < 3.9 && ballBody.position.y > -3 && ballBody.velocity.lengthSquared() > 2.8)) return;
  if (score >= GOAL || shots === 0) {
    state = 'done';
    document.querySelector('#result-title').textContent = score >= GOAL ? '拆塔成功！' : '弹球用完了';
    document.querySelector('#result-detail').textContent = `撞倒 ${score} 块积木，目标是 ${GOAL} 块。`;
    result.hidden = false;
    retryButton.focus({ preventScroll: true });
  } else {
    placeBall();
    state = 'aim';
    notice.textContent = `本发撞倒 ${score - scoreBeforeShot} 块。拖动瞄准下一发。`;
  }
}

function floorPoint(event, point) {
  const rect = canvas.getBoundingClientRect();
  ray.setFromCamera({
    x: 2 * (event.clientX - rect.left) / rect.width - 1,
    y: 1 - 2 * (event.clientY - rect.top) / rect.height,
  }, camera);
  return ray.ray.intersectPlane(ground, point);
}

canvas.addEventListener('pointerdown', event => {
  if (state !== 'aim' || pointer !== null || event.button !== 0 || !floorPoint(event, anchor)) return;
  canvas.focus({ preventScroll: true });
  pointer = event.pointerId;
  pull = 0;
  pathDots.visible = false;
  needsRender = true;
  canvas.setPointerCapture(pointer);
});
function aimAtPointer(event) {
  if (!floorPoint(event, hit)) return;
  aim.set(anchor.x - hit.x, anchor.z - hit.z);
  if (aim.y > -0.03) {
    pull = 0;
  } else {
    pull = Math.min(MAX_PULL, aim.length());
    aim.normalize();
  }
  displayAim();
}
canvas.addEventListener('pointermove', event => {
  if (event.pointerId === pointer) aimAtPointer(event);
});
canvas.addEventListener('pointerup', event => {
  if (event.pointerId !== pointer) return;
  aimAtPointer(event);
  pointer = null;
  launch();
});
for (const type of ['pointercancel', 'lostpointercapture']) {
  canvas.addEventListener(type, event => {
    if (event.pointerId !== pointer) return;
    pointer = null;
    pull = 0;
    pathDots.visible = false;
    needsRender = true;
  });
}
window.addEventListener('keydown', event => {
  if (state !== 'aim' || pointer !== null || event.target instanceof HTMLButtonElement) return;
  if (event.code === 'ArrowLeft' || event.code === 'ArrowRight') {
    event.preventDefault();
    keyboardAngle = THREE.MathUtils.clamp(keyboardAngle + (event.code === 'ArrowRight' ? 0.052 : -0.052), -1.18, 1.18);
    aim.set(Math.sin(keyboardAngle), -Math.cos(keyboardAngle));
    pull = MAX_PULL;
    displayAim();
  }
  if (event.code === 'Space' && !event.repeat) {
    event.preventDefault();
    aim.set(Math.sin(keyboardAngle), -Math.cos(keyboardAngle));
    pull = MAX_PULL;
    launch();
  }
});
for (const button of [resetButton, retryButton]) {
  button.addEventListener('click', () => {
    reset();
    canvas.focus({ preventScroll: true });
  });
}

function frame(now) {
  const dt = Math.min((now - lastFrame) / 1000, 0.05);
  lastFrame = now;
  const animating = state === 'shot' || pulse.visible;
  if (state === 'shot') {
    shotAge += dt;
    world.step(1 / 90, dt, 6);
    if (springPending) springPulse(now);
    updateShot(now);
  }
  if (pulse.visible) {
    const progress = (now - pulseAt) / 500;
    pulse.scale.setScalar(0.5 + progress * 3.6);
    pulse.material.opacity = Math.max(0, 0.9 - progress);
    pulse.visible = progress < 1;
  }
  if (animating || needsRender) {
    renderer.render(scene, camera);
    needsRender = false;
  }
  requestAnimationFrame(frame);
}

function resize() {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!width || !height) return;
  const aspect = width / height;
  const halfHeight = Math.max(7.2, 7.65 / aspect);
  camera.left = -halfHeight * aspect;
  camera.right = halfHeight * aspect;
  camera.top = halfHeight;
  camera.bottom = -halfHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height, false);
  needsRender = true;
}

reset();
resize();
new ResizeObserver(resize).observe(canvas);
requestAnimationFrame(frame);
