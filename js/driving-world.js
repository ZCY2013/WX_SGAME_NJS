import { approachSpeed } from './speed-control.js';

const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
const wrap = angle => Math.atan2(Math.sin(angle), Math.cos(angle));

function cargoLevel(title, detail, depth, start, openings, finishX, minimum, surface, stripe, guideFactor = 1) {
  const width = 14.6;
  const gates = openings.map(([x, z, width]) => ({ x, z, width }));
  const walls = gates.flatMap(gate => [
    wall(-width / 2, gate.x - gate.width / 2, gate.z, 0.55),
    wall(gate.x + gate.width / 2, width / 2, gate.z, 0.55),
  ]);
  return {
    title, detail, width, depth, start, gates, walls, minimum, surface, stripe,
    guide: gates.map(gate => [gate.x * guideFactor, gate.z]),
    finish: { x: finishX, z: -depth / 2 + 1.65, width: 5.6, depth: 2.25 },
  };
}

export const CARGO_LEVELS = [
  cargoLevel('入门弯道', '三道宽门，熟悉货箱惯性', 22.4, [-2.45, 8.42],
    [[-2.7, 4, 6.2], [2.5, -0.7, 6.1], [-2.18, -5.35, 6.5]], -0.8, 2, 0xb9b79e, 0xdbad64),
  cargoLevel('连续换向', '左右交替，过门前先收油', 27, [2.35, 11],
    [[2.4, 6.8, 5.35], [-2.15, 1.65, 5.35], [2.35, -3.6, 5.25], [-1.85, -8.1, 5.5]], -1.65, 2, 0xc2b095, 0xe9a165, 0.55),
  cargoLevel('窄门小径', '四道窄门，慢开留出余量', 26.4, [-1.8, 10.5],
    [[-2.05, 6.2, 4.1], [-0.65, 1.3, 3.75], [2.1, -3.7, 3.6], [0.55, -8.35, 3.5]], 0.48, 2, 0xa6b5af, 0xe3c178),
  cargoLevel('交错长线', '五次换线，三箱必须全到', 33, [-1.65, 14],
    [[-2.3, 9.4, 4.8], [1.9, 4, 4.8], [-1.9, -1.4, 4.6], [2.1, -6.85, 4.7], [-1.2, -11.7, 4.7]], -1.12, 3, 0xafa9bc, 0xe5b276, 0.59),
];
function parkingLevel(title, detail, start, bay, { posts = [], clean = false, surface = 0xa8b4c0 } = {}) {
  const { left, right, front, back } = bay;
  return {
    title, detail, width: 15.4, depth: 20.4, start, bay, clean, surface,
    walls: [
      wall(left - 0.49, left, (front + back) / 2, back - front),
      wall(right, right + 0.49, (front + back) / 2, back - front),
      wall(left - 0.49, right + 0.49, back + 0.12, 0.44),
      ...posts.map(([x, z]) => wall(x - 0.32, x + 0.32, z, 0.7)),
    ],
  };
}

const parkingLevels = [
  parkingLevel('宽位练习', '左侧宽车位，熟悉挂车转向', [-2.22, 0.33, 0.24],
    { left: -5.03, right: -1.37, front: 4, back: 9.7 }),
  parkingLevel('右舷靠泊', '车位在右侧，换方向修正', [2.12, 0.33, -0.24],
    { left: 1.44, right: 5.02, front: 4, back: 9.7 }, { surface: 0xadbcc8 }),
  parkingLevel('双桩窄门', '先穿过双桩，再倒进窄位', [0.14, -1.4, 0.045],
    { left: -1.32, right: 1.32, front: 4.55, back: 9.7 },
    { posts: [[-1.48, 2.9], [1.48, 2.9]], surface: 0xa4bbb1 }),
  parkingLevel('短位零碰擦', '车位更短，擦碰即失败', [-2.72, 1.05, 0.12],
    { left: -4.79, right: -1.94, front: 4.9, back: 9.13 }, { clean: true, surface: 0xb9b4c5 }),
];

const arenaLevels = [
  { title: '平地擂台', detail: '平稳的圆台，熟悉碰撞和冲刺', terrain: 'flat', surface: 0x777294 },
  { title: '变向斜坡', detail: '擂台定时换斜面，车辆会滑向下坡', terrain: 'tilt', surface: 0x668c88 },
  { title: '旋转平台', detail: '盘面持续转动，越靠外圈带偏越明显', terrain: 'turntable', surface: 0x8e718c },
  { title: '阵风场', detail: '阵风从不同方向吹来，留意边缘', terrain: 'wind', surface: 0x655e98 },
];
export const arenaRadius = 9.8;
const tiltPeriod = 5.5;
const rotationSpeed = 0.52;
const windPeriod = 5.2;
const directions = [
  { x: 1, z: 0, arrow: '右 →' }, { x: 0, z: -1, arrow: '上 ↑' },
  { x: -1, z: 0, arrow: '左 ←' }, { x: 0, z: 1, arrow: '下 ↓' },
];
const hitchOffset = 1.02;
const hitchLength = 2.05;
const cargoLimits = { forward: 7.6, reverse: 3.5, acceleration: 4.7, turn: 0.335 };
const parkingLimits = { forward: 5.2, reverse: 3.25, acceleration: 4.4, turn: 0.25 };
const arenaLimits = { forward: 6.4, reverse: 3.3, acceleration: 6.2, turn: 0.48 };
const boostLimits = { ...arenaLimits, forward: 10.2, acceleration: 15 };
const rivalLimits = { forward: 3.35, reverse: 3.4, acceleration: 3.25, turn: 0.43 };

function makeCar(x, z, angle, color) {
  return { x, z, angle, color, speed: 0, steer: 0, acceleration: 0, turnRate: 0, pushX: 0, pushZ: 0, out: false, fall: 0 };
}

export function worldPoint(pose, lateral, behind) {
  const sin = Math.sin(pose.angle);
  const cos = Math.cos(pose.angle);
  return { x: pose.x + lateral * cos - behind * sin, z: pose.z + lateral * sin + behind * cos };
}

function drive(car, control, limits, dt) {
  const desired = control.gas ? limits.forward : control.reverse ? -limits.reverse : 0;
  const rate = desired * car.speed < 0 ? 11.8 : desired ? limits.acceleration : 6.4;
  const previous = car.speed;
  car.speed = approachSpeed(car.speed, desired, rate, rate, dt);
  const steer = clamp(control.steer, -1, 1);
  car.steer += (steer - car.steer) * (1 - Math.exp(-14 * dt));
  car.turnRate = clamp(car.speed * car.steer * limits.turn, -2.05, 2.05);
  car.angle = wrap(car.angle + car.turnRate * dt);
  car.x += Math.sin(car.angle) * car.speed * dt;
  car.z -= Math.cos(car.angle) * car.speed * dt;
  car.acceleration = (car.speed - previous) / dt;
}

function wall(left, right, z, depth) {
  return { left, right, front: z - depth / 2, back: z + depth / 2 };
}

function collides(pose, geometry, radius, axleOffsets) {
  return axleOffsets.some(offset => {
    const { x, z } = worldPoint(pose, 0, offset);
    if (Math.abs(x) + radius > geometry.width / 2 || Math.abs(z) + radius > geometry.depth / 2) return true;
    return geometry.walls.some(side => {
      const dx = x - clamp(x, side.left, side.right);
      const dz = z - clamp(z, side.front, side.back);
      return dx * dx + dz * dz < radius * radius;
    });
  });
}

function restore(car, before) {
  const impact = Math.abs(car.speed);
  Object.assign(car, before, { speed: 0, turnRate: 0, acceleration: 0 });
  return impact;
}

function createCargo(levelIndex = 0) {
  const road = CARGO_LEVELS[levelIndex];
  return {
    mode: 'cargo',
    levelIndex,
    road,
    car: makeCar(...road.start, 0, 0xdf7950),
    crates: [[-0.34, 0.18], [0.34, 0.18], [0, 0.86]].map(([x, z]) => ({
      x, z, vx: 0, vz: 0, y: 0.77, vy: 0, loose: false,
    })),
    gate: 0,
    won: null,
    status: `通过弯道，把至少 ${road.minimum} 箱货送到卸货区。`,
  };
}

function updateCrates(state, dt, impact) {
  const { car, crates } = state;
  const lateral = car.speed * car.turnRate;
  const damp = Math.exp(-3.15 * dt);
  for (const item of crates) {
    if (item.loose) {
      item.x += item.vx * dt;
      item.z += item.vz * dt;
      item.y += item.vy * dt;
      item.vy -= 13 * dt;
      if (item.y <= 0.23) {
        item.y = 0.23;
        item.vx *= Math.exp(-5 * dt);
        item.vz *= Math.exp(-5 * dt);
      }
      continue;
    }
    const lateralForce = Math.sign(lateral) * Math.max(0, Math.abs(lateral) - 0.8);
    const forwardForce = Math.sign(car.acceleration) * Math.max(0, Math.abs(car.acceleration) - 1.4);
    item.vx = (item.vx - lateralForce * 0.52 * dt) * damp;
    item.vz = (item.vz + forwardForce * 0.41 * dt - impact * 0.48) * damp;
    item.x += item.vx * dt;
    item.z += item.vz * dt;
    if (Math.abs(item.x) <= 0.81 && item.z <= 1.45 && item.z >= -0.48) continue;
    const point = worldPoint(car, item.x, item.z);
    const velocity = worldPoint(car, item.vx, item.vz - car.speed);
    item.x = point.x;
    item.z = point.z;
    item.vx = velocity.x - car.x;
    item.vz = velocity.z - car.z;
    item.loose = true;
    state.sound = 'glass';
    state.status = '有货箱滑落了。放慢速度，避免急打方向。';
  }
}

function cargoStep(state, control, dt) {
  state.sound = null;
  const { car, crates, road } = state;
  const before = { x: car.x, z: car.z, angle: car.angle };
  drive(car, control, cargoLimits, dt);
  const impact = collides(car, road, 0.73, [-0.69, 0.78]) ? restore(car, before) : 0;
  if (impact > 1.1) {
    state.status = '擦到挡墙。倒一点再把车头摆正。';
    state.sound = 'bump';
  }
  updateCrates(state, dt, impact);
  if (state.gate < road.gates.length && car.z < road.gates[state.gate].z - 1.2) {
    state.gate++;
    state.sound ??= 'checkpoint';
    if (state.gate === road.gates.length) state.status = '前面就是卸货区，驶进绿色区域。';
  }
  const finish = road.finish;
  if (state.gate === road.gates.length && Math.abs(car.x - finish.x) < finish.width / 2 - 0.5
      && Math.abs(car.z - finish.z) < finish.depth / 2) {
    const kept = crates.filter(item => !item.loose).length;
    state.won = kept >= road.minimum;
    state.summary = `送达 ${kept} 箱，共 3 箱。过关需要至少 ${road.minimum} 箱。`;
  }
}

function attach(car, previous) {
  const hitch = worldPoint(car, 0, hitchOffset);
  const angle = previous ? Math.atan2(hitch.x - previous.x, -(hitch.z - previous.z)) : car.angle;
  return { ...worldPoint({ ...hitch, angle }, 0, hitchLength), angle };
}

function createParking(levelIndex = 0) {
  const lot = parkingLevels[levelIndex];
  const car = makeCar(...lot.start, 0x43a7c2);
  return {
    mode: 'parking', levelIndex, lot, car, trailer: attach(car), won: null,
    status: lot.clean ? '擦碰即失败。挂车进位后，及时松开倒车。' : '把挂车完整倒进蓝色车位，再松开油门停稳。',
  };
}

export function hitchAngle(state) {
  return Math.abs(wrap(state.car.angle - state.trailer.angle));
}

function inBay(trailer, bay) {
  if (Math.abs(wrap(trailer.angle)) > 0.22) return false;
  return [-0.7, 0.7].every(x => [-1.34, 1.38].every(z => {
    const corner = worldPoint(trailer, x, z);
    return corner.x >= bay.left && corner.x <= bay.right && corner.z >= bay.front && corner.z <= bay.back;
  }));
}

function parkingStep(state, control, dt) {
  state.sound = null;
  const { car, trailer, lot } = state;
  const before = { x: car.x, z: car.z, angle: car.angle };
  drive(car, control, parkingLimits, dt);
  const next = attach(car, trailer);
  const folded = Math.abs(wrap(car.angle - next.angle)) > 1.32;
  const hitWall = collides(car, lot, 0.72, [-0.57, 0.55]) || collides(next, lot, 0.71, [-0.71, 0.73]);
  if (folded || hitWall) {
    const impact = restore(car, before);
    if (hitWall && impact > 0.18) state.sound = 'bump';
    if (lot.clean && hitWall && impact > 0) {
      state.won = false;
      state.summary = '碰到了挡条或场地边缘。重新对准车位，慢慢倒入。';
      return;
    }
    if (impact > 0.18) state.status = folded ? '折角太大。向前开一点，把挂车拉直。' : '碰到车位挡条。向前调整角度再倒。';
  } else {
    state.trailer = next;
    if (hitchAngle(state) >= 0.72) state.status = '挂车折角偏大。向前开能把它拉直。';
    else if (Math.abs(car.speed) > 0.55) state.status = '看挂车尾部的方向。小幅转向，进位后松开油门。';
  }
  const parked = inBay(state.trailer, lot.bay);
  if (parked && !state.inBay) state.sound ??= 'checkpoint';
  state.inBay = parked;
  if (!parked) return;
  if (Math.abs(car.speed) > 0.42 || control.gas || control.reverse) {
    state.status = '挂车已经进位，松开油门停稳。';
    return;
  }
  state.won = true;
  state.summary = `挂车完整入位，车头与挂车折角 ${Math.round(hitchAngle(state) * 180 / Math.PI)}°。`;
}

function createArena(levelIndex = 0) {
  const arena = arenaLevels[levelIndex];
  const state = {
    mode: 'arena', levelIndex, arena,
    car: makeCar(0, 2.75, 0, 0xffbd55),
    rivals: [makeCar(0, -4.2, Math.PI, 0xd56c8e), makeCar(3.12, -4.48, -2.75, 0x8c8cec)],
    elapsed: 0, fieldX: 0, fieldZ: 0, fieldStrength: 0, rotation: 0, terrainHint: '',
    won: null, edgeGuard: true, burst: 0, cooldown: 0, boostHeld: false, impact: 0, impactX: 0, impactZ: 0,
    status: '金色是你。对准对手后冲刺，把它撞出擂台。',
  };
  updateTerrain(state);
  return state;
}

function updateTerrain(state) {
  const { arena, elapsed } = state;
  if (arena.terrain === 'turntable') {
    state.rotation = elapsed * rotationSpeed;
    state.terrainHint = '盘面逆时针旋转';
  } else if (arena.terrain === 'tilt' || arena.terrain === 'wind') {
    const tilt = arena.terrain === 'tilt';
    const period = tilt ? tiltPeriod : windPeriod;
    const cycle = Math.floor(elapsed / period);
    const phase = elapsed - cycle * period;
    const direction = directions[cycle % directions.length];
    state.fieldX = direction.x;
    state.fieldZ = direction.z;
    const gust = Math.sin(Math.PI * clamp((phase - 1.05) / 3.35, 0, 1));
    state.fieldStrength = tilt ? 1.85 : gust * 3.05;
    state.terrainHint = tilt ? `下坡方向 ${direction.arrow}`
      : gust > 0.015 ? `阵风向${direction.arrow}` : `下一阵风向${direction.arrow}`;
  }
}

function collisionVelocity(car) {
  return { x: Math.sin(car.angle) * car.speed + car.pushX + (car.floorX || 0),
    z: -Math.cos(car.angle) * car.speed + car.pushZ + (car.floorZ || 0) };
}

function bump(state, a, b) {
  const dx = b.x - a.x;
  const dz = b.z - a.z;
  const distance = Math.hypot(dx, dz);
  if (distance >= 1.77 || a.out || b.out) return;
  const nx = distance > 0.001 ? dx / distance : 1;
  const nz = distance > 0.001 ? dz / distance : 0;
  const overlap = (1.77 - distance) / 2;
  a.x -= nx * overlap;
  a.z -= nz * overlap;
  b.x += nx * overlap;
  b.z += nz * overlap;
  const av = collisionVelocity(a);
  const bv = collisionVelocity(b);
  const closing = (av.x - bv.x) * nx + (av.z - bv.z) * nz;
  if (closing < 0.45) return;
  const aForce = Math.max(0, av.x * nx + av.z * nz);
  const bForce = Math.max(0, -bv.x * nx - bv.z * nz);
  const playerHit = a === state.car;
  const recoil = (closing * 0.27 + bForce * 0.62) * (playerHit ? 0.4 : 1);
  const push = (closing * 0.27 + aForce * 0.62) * (playerHit ? 1.95 : 1);
  a.pushX -= nx * recoil;
  a.pushZ -= nz * recoil;
  b.pushX += nx * push;
  b.pushZ += nz * push;
  a.speed *= playerHit ? 0.58 : 0.33;
  b.speed *= 0.33;
  state.impactX = (a.x + b.x) / 2;
  state.impactZ = (a.z + b.z) / 2;
  state.impact = 0.36;
  if (playerHit) {
    state.status = '撞上了！松开油门可以减速。';
    state.sound ??= 'bump';
  }
}

function arenaStep(state, control, dt) {
  const { car, rivals, arena } = state;
  state.sound = null;
  const previousEliminated = rivals.filter(rival => rival.out).length;
  const cars = [car, ...rivals];
  const { fieldX, fieldZ, fieldStrength } = state;
  state.elapsed += dt;
  updateTerrain(state);
  if ((arena.terrain === 'tilt' && (fieldX !== state.fieldX || fieldZ !== state.fieldZ))
      || (arena.terrain === 'wind' && fieldStrength < 0.35 && state.fieldStrength >= 0.35)) state.sound = 'terrain';
  state.burst = Math.max(0, state.burst - dt);
  state.cooldown = Math.max(0, state.cooldown - dt);
  state.impact = Math.max(0, state.impact - dt);
  if (control.boost && !state.boostHeld && state.cooldown === 0 && !control.reverse) {
    state.burst = 0.52;
    state.cooldown = 1.35;
    car.speed = Math.max(car.speed, 6.9);
    state.sound = 'boost';
    state.status = '冲刺！踩稳方向，别冲出边缘。';
  }
  state.boostHeld = control.boost;
  if (control.reverse) state.burst = 0;
  const boosting = state.burst > 0;
  drive(car, { ...control, gas: !control.reverse && (control.gas || boosting) },
    boosting ? boostLimits : arenaLimits, dt);
  for (const [index, rival] of rivals.entries()) {
    if (rival.out) continue;
    const recover = Math.hypot(rival.x, rival.z) > arenaRadius * 0.8;
    const aimX = recover ? 0 : car.x;
    const aimZ = recover ? 0 : car.z;
    const targetAngle = Math.atan2(aimX - rival.x, -(aimZ - rival.z));
    const error = wrap(targetAngle - rival.angle);
    drive(rival, { gas: index === 0 || state.elapsed > 1.4, steer: clamp(error * 1.9, -1, 1) }, rivalLimits, dt);
  }
  const friction = Math.exp(-1.54 * dt);
  for (const model of cars) {
    if (model.out) {
      model.fall += dt;
      continue;
    }
    if (arena.terrain === 'turntable') {
      model.floorX = model.z * rotationSpeed * 0.55;
      model.floorZ = -model.x * rotationSpeed * 0.55;
      model.angle = wrap(model.angle - rotationSpeed * 0.21 * dt);
    }
    model.pushX += state.fieldX * state.fieldStrength * dt;
    model.pushZ += state.fieldZ * state.fieldStrength * dt;
    model.x += (model.pushX + (model.floorX || 0)) * dt;
    model.z += (model.pushZ + (model.floorZ || 0)) * dt;
    model.pushX *= friction;
    model.pushZ *= friction;
  }
  for (let i = 0; i < cars.length - 1; i++) {
    for (let j = i + 1; j < cars.length; j++) bump(state, cars[i], cars[j]);
  }
  const edge = arenaRadius + 0.12;
  const distance = Math.hypot(car.x, car.z);
  const saved = distance > edge && state.edgeGuard;
  if (saved) {
    const inset = (arenaRadius - 1.45) / distance;
    car.x *= inset;
    car.z *= inset;
    car.angle = Math.atan2(-car.x, car.z);
    car.speed = car.steer = car.pushX = car.pushZ = 0;
    state.burst = 0;
    state.edgeGuard = false;
    state.status = '护边救回了车，车头已转向场内。';
    state.sound = 'checkpoint';
  } else if (distance > edge) car.out = true;
  for (const rival of rivals) if (Math.hypot(rival.x, rival.z) > edge) rival.out = true;
  const eliminated = rivals.filter(rival => rival.out).length;
  if (car.out || eliminated === rivals.length) {
    state.won = !car.out;
    state.summary = car.out ? `你冲出了擂台，淘汰了 ${eliminated} 辆对手。` : `已淘汰 ${eliminated} 辆对手，达成过关目标。`;
  } else if (eliminated > previousEliminated && !saved) {
    state.status = `已淘汰 ${eliminated} 辆，还有 ${rivals.length - eliminated} 辆对手。`;
    state.sound = 'checkpoint';
  }
}

export const DRIVING_STEP = 1 / 90;
export const cargoGame = { levels: CARGO_LEVELS, create: createCargo, step: cargoStep, titles: ['货物顺利送达', '这趟损失太多'] };

export const parkingGame = { levels: parkingLevels, create: createParking, step: parkingStep, titles: ['倒车入位成功', '再试一次'] };
export const arenaGame = { levels: arenaLevels, create: createArena, step: arenaStep, titles: ['拿下擂台', '掉出擂台了'] };
export const games = { cargo: cargoGame, parking: parkingGame, arena: arenaGame };
