const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const path = require('node:path');
const esbuild = require('esbuild');
function loadModule(file) {
  const code = esbuild.buildSync({ entryPoints: [path.join(__dirname, '../js', file)],
    bundle: true, write: false, platform: 'node', format: 'cjs' }).outputFiles[0].text;
  const module = { exports: {} };
  vm.runInNewContext(code, { module, exports: module.exports, require, performance });
  return module.exports.default || module.exports;
}
const VehicleMotion = loadModule('vehicle-motion.js');
const ObstaclePhysics = loadModule('obstacle-physics.js');
const CameraRig = loadModule('camera-rig.js');
const layoutModule = loadModule('run-layout.js');
const { createRunLayout, FRUITS, LANES, OBSTACLE_GAP } = layoutModule;
const track = fs.readFileSync(path.join(__dirname, '../js/track.js'), 'utf8').replace(/export /g, '');
const source = track + '\n' + fs.readFileSync(path.join(__dirname, '../js/main.js'), 'utf8')
  .replace(/^import .*;$/gm, '')
  .replace('export default class Main', 'class Main') + '\nthis.Main = Main;this.roadCenter = roadCenter;this.roadYaw = roadYaw;this.roadPoint = roadPoint;this.ROAD_POINTS = ROAD_POINTS;this.course = {FINISH,CAR_DISTANCE,COURSE_ID,GATES,RAMPS,TUNNELS,BRIDGES,STAGES,SPEED,BOOST_SECONDS};';
const draw = new Proxy({}, { get: (_, key) => key === 'createLinearGradient'
  ? () => ({ addColorStop() {} }) : () => {} });
let rendered = 0;
class RaceScene {
  resetLayout() {}
  render() { rendered++; }
  resize(width, height) { canvas.width = width; canvas.height = height; }
}
const canvas = { width: 800, height: 450, getContext: () => draw };
class Music {
  constructor() { this.events = []; }
  start() { this.events.push('start'); }
  stop() { this.events.push('stop'); }
  playCue() { this.events.push('cue'); }
  playImpact() { this.events.push('impact'); }
}
const records = new Map();
const hideHandlers = [];
const showHandlers = [];
const wx = {
  createImage: () => ({ width: 100, height: 100 }),
  getStorageSync: (key) => records.get(key),
  setStorageSync: (key, value) => records.set(key, value),
  onTouchStart() {}, onTouchMove() {}, onTouchEnd() {}, onTouchCancel() {}, vibrateShort() {},
  onHide(callback) { hideHandlers.push(callback); },
  onShow(callback) { showHandlers.push(callback); },
};
const context = { canvas, Music, RaceScene, VehicleMotion, ObstaclePhysics, CameraRig, ...layoutModule, wx, requestAnimationFrame: () => {} };
vm.createContext(context);
vm.runInContext(source, context);
const course = context.course;
const bestKey = `raceBest_${course.COURSE_ID}_simple`;
records.set('raceBest_simple', 7);

function placeObstacle(run, index, item) {
  run.obstacles.forEach(obstacle => { obstacle.hit = true; });
  run.obstacles[index] = { ...item, hit: false };
  run.physics.reset(run.obstacles);
}

const game = new context.Main();
game.touchStart({ changedTouches: [{ identifier: 1, clientX: 400, clientY: 250 }] });
game.startState(12345);
assert.equal(game.mode, 'simple');
assert(game.music.events.includes('start'));
game.touchStart({ changedTouches: [{ identifier: 2, clientX: 200, clientY: 300 }] });
game.touchMove({ touches: [{ identifier: 2, clientX: 280 }] });
assert(game.targetLane > 0);
assert.equal(game.lane, 0, 'drag sets the target without teleporting the car');
game.update(1 / 60);
assert(game.lane > 0 && game.lane < game.targetLane, 'steering responds on the next frame');
game.progress = 379;
game.update(0.02);
assert(game.jump > 0 && game.rampsUsed[0]);
game.progress = 949;
game.lane = game.targetLane = game.gates[0].lane;
game.update(0.02);
assert.equal(game.fruitHits, 1);
assert(game.boost > 0);
placeObstacle(game, 1, { at: 1830, lane: -0.45, big: true });
game.progress = 1729;
game.lane = game.targetLane = -0.45;
game.update(0.02);
assert.equal(game.bump, 0, 'airborne car clears a barrier');
game.jump = 0;
game.progress = 1729;
game.update(0.02);
assert(game.bump > 0, 'barrier slows the car after landing');
assert.equal(game.collisions, 1);
assert(game.music.events.includes('impact'));
assert(game.physics.bodies[1].mass > 0, 'a hit activates the barrier rigid body');
assert(game.physics.bodies[1].velocity.z < 0, 'the barrier moves forward after impact');
for (let i = 0; i < 180; i++) game.update(1 / 60);
game.progress = 2999;
game.update(0.02);
assert(game.rampsUsed[1], 'second half of the course has a jump');
game.progress = 3649;
game.lane = game.targetLane = game.gates[1].lane;
game.update(0.02);
assert.equal(game.fruitHits, 2);
game.progress = course.FINISH - course.CAR_DISTANCE - 1;
game.update(0.02);
assert.equal(game.state, 'finish');
assert(game.music.events.includes('stop'));
assert.equal(records.get(bestKey), game.elapsed);
assert.equal(records.get('raceBest_simple'), 7, 'short-course records are preserved but not compared with the long course');
const savedBest = game.elapsed;
const slower = new context.Main();
slower.state = 'race';
slower.elapsed = savedBest + 10;
slower.progress = course.FINISH - course.CAR_DISTANCE - 1;
slower.update(0.02);
assert.equal(slower.best, savedBest, 'personal best stays with the same mode');

game.touchStart({ changedTouches: [{ identifier: 9, clientX: 504, clientY: 360 }] });
assert.equal(game.state, 'menu', 'finish screen returns to main menu');
assert(game.physics.bodies.every(body => body.mass === 0 && body.velocity.length() === 0), 'returning home resets debris');
assert.equal(game.motion.heave.velocity, 0, 'returning home resets suspension');
canvas.height = 320;
game.state = 'finish';
game.touchStart({ changedTouches: [{ identifier: 10, clientX: 504, clientY: 276 }] });
assert.equal(game.state, 'menu', 'home button stays tappable at 320px height');

canvas.width = 844;
canvas.height = 390;
game.state = 'menu';
game.touchStart({ changedTouches: [{ identifier: 3, clientX: 400, clientY: 315 }] });
assert.equal(game.mode, 'advanced');
game.touchStart({ changedTouches: [{ identifier: 8, clientX: 760, clientY: 30 }] });
assert.equal(game.gas, null, 'timer is not an accelerator');
assert.equal(game.brake, null);
game.touchStart({ changedTouches: [{ identifier: 7, clientX: 760, clientY: 269 }] });
assert.equal(game.gas, null, 'gap between pedals does nothing');
assert.equal(game.brake, null);
game.touchStart({ changedTouches: [{ identifier: 4, clientX: 760, clientY: 225 }] });
game.update(1);
assert(game.speed > 0);
game.touchEnd({ changedTouches: [{ identifier: 4 }] });
assert.equal(game.gas, null);
game.touchStart({ changedTouches: [{ identifier: 5, clientX: 760, clientY: 315 }] });
const beforeBrake = game.speed;
game.update(0.1);
assert(game.speed < beforeBrake);
game.loop(16);
assert(rendered > 0, 'normal frame loop renders the Three.js scene');
for (const [start, end] of course.TUNNELS) {
  for (let world = start - 1190; world <= end; world += 10) {
    assert(context.roadCenter(world) === 0, 'tunnel and approach share a straight centreline');
  }
}
const beforeHide = game.elapsed;
const seedBeforeHide = game.seed;
hideHandlers.forEach(callback => callback());
game.loop(32);
assert.equal(game.elapsed, beforeHide, 'backgrounding pauses the race');
assert.equal(game.gas, null);
showHandlers.forEach(callback => callback());
game.loop(10000);
assert.equal(game.elapsed, beforeHide, 'returning does not advance the clock by hidden time');
assert.equal(game.seed, seedBeforeHide, 'backgrounding does not reroll the round');
const cruise = new context.Main();
cruise.startState(12345);
cruise.state = 'race';
while (!cruise.rampsUsed[0] || cruise.jump > 0) cruise.update(0.05);
const firstLanding = cruise.elapsed;
while (!cruise.gatesDone[0]) cruise.update(0.05);
assert(cruise.elapsed - firstLanding > 1.8, 'first fruit choice follows landing');
for (let i = 0; i < 8000 && cruise.state === 'race'; i++) cruise.update(0.05);
assert.equal(cruise.state, 'finish');
assert(cruise.elapsed >= 180 && cruise.elapsed < 360, 'ordinary driving lasts at least three minutes');
assert(cruise.rampsUsed.length === course.RAMPS.length && cruise.rampsUsed.every(Boolean), 'all extended ramps activate');
assert(cruise.gatesDone.length === course.GATES.length && cruise.gatesDone.every(Boolean), 'all extended gates are processed');
assert.equal(cruise.currentStage().number, course.STAGES.length);

const distance = course.FINISH - course.CAR_DISTANCE;
const optimisticBoostTime = course.GATES.length * (course.BOOST_SECONDS + 0.05);
const advancedLowerBound = (distance - (course.SPEED.boost - course.SPEED.advanced) * optimisticBoostTime) / course.SPEED.advanced;
assert(advancedLowerBound >= 180, 'even maximum boost speed for every available boost cannot beat three minutes');
assert(distance / course.SPEED.simpleBoost >= 180, 'simple mode cannot beat three minutes even at continuous boost speed');

function completeRace(mode, seed = 12345) {
  const run = new context.Main();
  run.mode = mode;
  run.startState(seed);
  run.state = 'race';
  run.gas = mode === 'advanced' ? 1 : null;
  for (let frame = 0; frame < 21600 && run.state === 'race'; frame++) {
    const world = run.progress + course.CAR_DISTANCE;
    const gate = run.upcomingGate();
    let lane = gate ? gate.lane : 0;
    const obstacle = run.obstacles.find(item => !item.hit && item.at - world > -35
      && item.at - world < Math.max(180, run.speed * 0.75) && Math.abs(lane - item.lane) < 0.43);
    if (obstacle) lane = [-0.7, 0, 0.7].filter(value => Math.abs(value - obstacle.lane) > 0.43)
      .sort((a, b) => Math.abs(a - lane) - Math.abs(b - lane))[0];
    run.targetLane = lane;
    run.update(1 / 60);
  }
  assert.equal(run.state, 'finish');
  assert.equal(run.fruitHits, course.GATES.length, 'full run collects every boost');
  assert.equal(run.collisions, 0, 'clean driver avoids obstacles across the entire course');
  assert(run.elapsed >= 180 && run.elapsed < 330, 'clean boosted run still lasts over three minutes');
  return Number(run.elapsed.toFixed(2));
}
const courseTimes = { simpleAllBoosts: completeRace('simple'), advancedAllBoosts: completeRace('advanced'),
  ordinaryCruise: Number(cruise.elapsed.toFixed(2)), theoreticalFastest: Number(advancedLowerBound.toFixed(2)) };

assert.equal(JSON.stringify(createRunLayout(0)), JSON.stringify(createRunLayout(0)), 'zero is a reproducible seed');
assert.notEqual(JSON.stringify(createRunLayout(1)), JSON.stringify(createRunLayout(2)), 'different seeds produce different rounds');
for (let seed = 0; seed < 1024; seed++) {
  const layout = createRunLayout(seed);
  assert.equal(layout.obstacles.length, 40);
  assert.equal(layout.gates.length, course.GATES.length);
  layout.obstacles.forEach((item, index) => {
    assert(LANES.includes(item.lane));
    assert(item.at >= course.CAR_DISTANCE + 640 && item.at <= course.FINISH - 200);
    if (index) assert(item.at - layout.obstacles[index - 1].at >= OBSTACLE_GAP, 'obstacles leave time to change lanes');
    assert(!course.RAMPS.some(at => item.at >= at - 160 && item.at <= at + 640), 'ramps and landing zones stay clear');
    assert(!course.GATES.some(gate => item.at >= gate.at - 450 && item.at <= gate.at + 260), 'fruit selection zones stay clear');
    assert(!course.TUNNELS.some(([start, end]) => Math.abs(item.at - start) <= 160 || Math.abs(item.at - end) <= 160),
      'portals stay clear');
  });
  for (const stage of course.STAGES) {
    const obstacles = layout.obstacles.filter(item => item.at >= stage.start && item.at < stage.end);
    assert.equal(obstacles.length, 5);
    assert.equal(obstacles.filter(item => item.big).length, 3, 'every seed has the same obstacle difficulty budget');
  }
  layout.gates.forEach((gate, index) => {
    assert.equal(gate.at, course.GATES[index].at);
    assert.equal(new Set(gate.choices.map(fruit => fruit.id)).size, 3, 'all candidate fruits are distinct');
    assert.equal(gate.choices[LANES.indexOf(gate.lane)].id, gate.fruit.id, 'the highlighted lane contains the requested fruit');
    if (index) assert.notEqual(gate.fruit.id, layout.gates[index - 1].fruit.id, 'consecutive goals vary');
  });
  for (const fruit of FRUITS) assert(layout.gates.filter(gate => gate.fruit.id === fruit.id).length >= 3, 'every round includes all five fruits');
  for (const lane of LANES) assert(layout.gates.filter(gate => gate.lane === lane).length >= 5, 'targets use all three lanes');
}
for (const seed of [0, 42, 2026, 4294967295]) completeRace('advanced', seed);
const seededRun = new context.Main();
seededRun.startState(0);
const seededLayout = JSON.stringify([seededRun.obstacles, seededRun.gates]);
seededRun.startState(1);
assert.notEqual(JSON.stringify([seededRun.obstacles, seededRun.gates]), seededLayout);
seededRun.startState(0);
assert.equal(JSON.stringify([seededRun.obstacles, seededRun.gates]), seededLayout, 'replaying a seed restores its exact layout');
seededRun.startState();
assert.notEqual(seededRun.seed, 0, 'a normal restart draws a fresh seed');

const braking = new context.Main();
braking.mode = 'advanced';
braking.startState();
braking.state = 'race';
braking.speed = 280;
braking.boost = 3;
braking.gas = 1;
braking.brake = 2;
for (let i = 0; i < 30; i++) braking.update(1 / 60);
assert.equal(braking.boost, 0, 'braking cancels the active boost');
assert(braking.speed < 150, 'brake overrides both boost and held accelerator');
for (let i = 0; i < 60; i++) braking.update(1 / 60);
assert.equal(braking.speed, 0, 'brake can bring the car to a complete stop');
braking.brake = null;
braking.update(0.1);
assert(braking.speed > 0 && braking.speed < 30, 'released brake restores normal throttle without resurrecting boost');
braking.brake = 2;
braking.speed = 150;
braking.progress = 949;
braking.lane = braking.targetLane = braking.gates[0].lane;
braking.rampsUsed[0] = true;
braking.update(1 / 60);
assert.equal(braking.fruitHits, 1, 'braking still allows collecting the fruit');
assert.equal(braking.boost, 0, 'crossing a fruit gate cannot override a held brake');
assert(braking.speed < 150, 'fruit pickup does not accelerate during braking');
assert.equal(braking.gateNotice().title, `${braking.gates[0].fruit.name}命中`);

const guidance = new context.Main();
guidance.startState(12345);
guidance.state = 'race';
guidance.progress = 730;
guidance.lane = guidance.targetLane = guidance.gates[0].lane === 0 ? 0.7 : 0;
assert.equal(guidance.gateNotice().direction, Math.sign(guidance.gates[0].lane));
assert.equal(guidance.gateNotice().positive, false, 'wrong lane shows a directional instruction');
guidance.lane = guidance.targetLane = guidance.gates[0].lane;
assert.equal(guidance.gateNotice().positive, true, 'aligned lane gets clear confirmation');
guidance.progress = 949;
guidance.update(1 / 60);
assert.equal(guidance.gateNotice().title, '加速成功');
for (let i = 0; i < 100; i++) guidance.update(1 / 60);
assert.equal(guidance.gateFeedback, null, 'success notice clears automatically');
guidance.progress = 3300;
assert.equal(guidance.gateNotice().direction, Math.sign(guidance.gates[1].lane), 'second gate follows the generated lane');
guidance.lane = guidance.targetLane = guidance.gates[1].lane === 0 ? 0.7 : 0;
guidance.progress = 3649;
guidance.update(1 / 60);
assert.equal(guidance.gateNotice().phase, 'miss', 'missing the gate gives truthful feedback');
guidance.startState();
assert.equal(guidance.gateNotice(), null, 'replay clears the previous gate notice');

function crash(mode, heavy, boosted = true) {
  const run = new context.Main();
  run.mode = mode;
  run.startState();
  run.state = 'race';
  placeObstacle(run, 0, { at: heavy ? 1830 : 330, lane: heavy ? -0.45 : -0.5, big: heavy });
  run.progress = (heavy ? 1830 : 330) - 105;
  run.gatesDone = run.gates.map(gate => gate.at < run.progress + course.CAR_DISTANCE);
  run.lane = run.targetLane = heavy ? -0.45 : -0.5;
  run.rampsUsed = [true, true];
  run.speed = boosted ? 280 : mode === 'simple' ? 165 : 225;
  run.boost = boosted ? 3 : 0;
  run.gas = mode === 'advanced' ? 1 : null;
  run.update(1 / 60);
  return run;
}
for (const mode of ['simple', 'advanced']) {
  for (const heavy of [false, true]) {
    const run = crash(mode, heavy);
    assert.equal(run.collisions, 1);
    assert(run.speed <= (heavy ? 40 : 65), 'impact heavily reduces speed even during boost');
    assert.equal(run.boost, 0, 'collision cancels boost immediately');
    assert.equal(run.gateNotice().phase, 'collision');
    assert(run.gateNotice().title.includes('加速中断'), 'HUD explains that boost was interrupted');
    for (let i = 0; i < 36; i++) run.update(1 / 60);
    assert(run.speed < (heavy ? 60 : 90), 'auto throttle and held gas cannot erase the penalty');
    assert.equal(run.collisions, 1, 'remaining in the same obstacle does not repeatedly penalize');
    run.targetLane = 0;
    run.update(0.1);
    assert(Math.abs(run.lane) < 0.2, 'steering stays responsive during recovery');
    while (run.collisionRecovery) run.update(1 / 60);
    for (let i = 0; i < 60; i++) run.update(1 / 60);
    assert(run.speed > 155, 'normal acceleration returns after recovery');
    assert.equal(run.boost, 0, 'the cancelled boost does not return after recovery');
  }
}
const ordinaryBarrel = crash('simple', false, false);
assert(Math.abs(ordinaryBarrel.speed - 49.5) < 0.01, '165 km/h barrel hit reduces speed by 70%');
assert.equal(ordinaryBarrel.collisionRecovery.duration, 1.8);
const ordinaryBarrier = crash('simple', true, false);
assert(Math.abs(ordinaryBarrier.speed - 29.7) < 0.01, '165 km/h barrier hit reduces speed by 82%');
assert.equal(ordinaryBarrier.collisionRecovery.duration, 2.6);
const beforePenalty = ordinaryBarrier.progress;
for (let i = 0; i < 120; i++) ordinaryBarrier.update(1 / 60);
assert(ordinaryBarrier.progress - beforePenalty < 130, 'collision loses substantial distance over two seconds');

const blockedPickup = crash('simple', true);
blockedPickup.progress = 949;
blockedPickup.gatesDone[0] = false;
blockedPickup.lane = blockedPickup.targetLane = blockedPickup.gates[0].lane;
blockedPickup.collisionRecovery.time = 0.2;
blockedPickup.update(1 / 30);
assert.equal(blockedPickup.fruitHits, 1, 'recovery still allows collecting fruit');
assert.equal(blockedPickup.boost, 0, 'fruit cannot bypass collision recovery');
assert.equal(blockedPickup.gateFeedback.blockedBy, 'collision');
for (let i = 0; i < 15; i++) blockedPickup.update(1 / 60);
assert(blockedPickup.gateNotice().detail.includes('碰撞影响'), 'pickup feedback gives the correct reason for no boost');

const blockedRamp = crash('simple', false);
blockedRamp.progress = 379;
blockedRamp.rampsUsed[0] = false;
blockedRamp.update(1 / 30);
assert(blockedRamp.jump > 0 && blockedRamp.speed < 70, 'jump ramps cannot erase the recovery speed limit');

const recoveryBrake = crash('advanced', true);
recoveryBrake.brake = 2;
for (let i = 0; i < 20; i++) recoveryBrake.update(1 / 60);
assert.equal(recoveryBrake.speed, 0, 'brake still stops the car during recovery');
const remainingRecovery = recoveryBrake.collisionRecovery.time;
recoveryBrake.hidden = true;
recoveryBrake.last = 16;
recoveryBrake.loop(1016);
assert.equal(recoveryBrake.collisionRecovery.time, remainingRecovery, 'backgrounding pauses recovery');
recoveryBrake.startState();
assert.equal(recoveryBrake.collisionRecovery, null, 'replay clears the collision penalty');
assert.equal(recoveryBrake.gateNotice(), null, 'replay clears the collision warning');

for (let world = 0; world <= course.FINISH; world += 5) {
  assert(Math.abs(context.roadYaw(world)) < 0.22, 'bends stay gentle');
  assert(Math.abs(context.roadYaw(world + 5) - context.roadYaw(world)) < 0.012, 'heading changes gradually along the road');
  const left = context.roadPoint(world, -6), right = context.roadPoint(world, 6);
  assert(Math.abs(Math.hypot(right.x - left.x, right.z - left.z) - 12) < 0.0001, 'road width stays constant through bends');
}
for (const [world] of context.ROAD_POINTS.slice(1, -1)) {
  assert(Math.abs(context.roadYaw(world + 0.01) - context.roadYaw(world - 0.01)) < 0.0001, 'road joins share a continuous heading');
}
function cameraAt(fps) {
  const rig = new CameraRig();
  const state = { progress: 2800, speed: 225, lane: 0 };
  rig.reset(state);
  let biggestStep = 0;
  for (let i = 0; i < fps * 2; i++) {
    const previous = rig.x;
    state.progress += state.speed / fps;
    rig.update(state, 1 / fps);
    biggestStep = Math.max(biggestStep, Math.abs(rig.x - previous));
  }
  assert(biggestStep < 0.15, 'camera follows the joining bends without lateral snaps');
  assert(rig.distance > 9.5 && rig.distance < 10.2, 'speed changes camera distance gently within bounds');
  return rig;
}
assert(Math.abs(cameraAt(30).x - cameraAt(60).x) < 0.05, 'camera damping is stable across frame rates');

// Behaviour checks use the actual spring model and cannon-es solver.
function steerAt(fps) {
  const motion = new VehicleMotion();
  motion.reset(165);
  const state = { lane: 0, targetLane: 0.7, speed: 165 };
  let largestRoll = 0;
  for (let i = 0; i < fps; i++) {
    motion.update(state, 1 / fps);
    largestRoll = Math.max(largestRoll, Math.abs(motion.roll.position));
    assert(state.lane >= 0 && state.lane <= state.targetLane, 'steering must not overshoot the road');
  }
  assert(largestRoll > 0.025, 'steering produces visible body roll');
  return state.lane;
}
assert(Math.abs(steerAt(30) - steerAt(60)) < 0.001, 'steering is consistent at 30 and 60 fps');
const suspension = new VehicleMotion();
const standing = { lane: 0, targetLane: 0, speed: 0 };
suspension.land();
let compression = 0;
let rebound = 0;
for (let i = 0; i < 180; i++) {
  suspension.update(standing, 1 / 60);
  compression = Math.min(compression, suspension.heave.position);
  rebound = Math.max(rebound, suspension.heave.position);
}
assert(compression < -0.05 && rebound > 0.005, 'landing compresses and then rebounds');
assert(Math.abs(suspension.heave.position) < 0.001, 'suspension settles');
suspension.reset(0);
for (let i = 0; i < 30; i++) { standing.speed += 2.5; suspension.update(standing, 1 / 60); }
assert(suspension.pitch.position > 0.04, 'acceleration lifts the nose');
for (let i = 0; i < 30; i++) { standing.speed -= 2.5; suspension.update(standing, 1 / 60); }
assert(suspension.pitch.position < -0.04, 'braking dips the nose');

function physicsFixture() {
  const physics = new ObstaclePhysics();
  const obstacles = createRunLayout(12345).obstacles;
  obstacles[0] = { at: 330, lane: -0.5, big: false };
  obstacles[1] = { at: 1830, lane: -0.45, big: true };
  obstacles[2] = { at: 2360, lane: 0.45, big: true };
  physics.reset(obstacles);
  return physics;
}
const debris = physicsFixture();
const originalBodies = debris.world.bodies.length;
const untouched = debris.bodies[2].position.clone();
debris.hit(0, -0.4, 165);
debris.hit(1, -0.6, 225);
assert(debris.bodies[0].velocity.x < 0 && debris.bodies[1].velocity.x > 0, 'impact side directs debris away from the car');
const velocity = debris.bodies[0].velocity.clone();
debris.hit(0, -0.4, 165);
assert(debris.bodies[0].velocity.almostEquals(velocity), 'a single obstacle receives only one hit');
for (let i = 0; i < 1800; i++) {
  debris.update(1 / 60);
  for (const body of debris.bodies) {
    assert(Number.isFinite(body.position.x + body.position.y + body.position.z), 'rigid body stays finite');
    assert(body.position.y > -1.1, 'debris does not fall through the ground');
  }
}
assert(Math.abs(debris.bodies[0].quaternion.w) < 0.99, 'barrel tumbles after impact');
assert(debris.bodies[2].position.almostEquals(untouched), 'unhit obstacles remain in place');
assert(debris.bodies[0].velocity.length() < 0.3 && debris.bodies[1].velocity.length() < 0.3, 'debris loses energy and settles');
for (let run = 0; run < 5; run++) {
  debris.reset();
  assert.equal(debris.world.bodies.length, originalBodies, 'replaying does not accumulate bodies');
  assert(debris.bodies.every(body => body.mass === 0 && body.velocity.length() === 0 && body.angularVelocity.length() === 0), 'replay clears all impulses');
  debris.hit(0, -0.4, 165);
  debris.update(1 / 60);
}
const physics30 = physicsFixture();
const physics60 = physicsFixture();
for (const physics of [physics30, physics60]) physics.hit(2, 0.6, 225);
for (let i = 0; i < 30; i++) physics30.update(1 / 30);
for (let i = 0; i < 60; i++) physics60.update(1 / 60);
assert(physics30.bodies[2].position.distanceTo(physics60.bodies[2].position) < 0.01, 'fixed physics steps agree at 30 and 60 fps');
const pooledBodies = debris.bodies.slice();
for (const seed of [0, 1, 2026, 4294967295]) {
  const layout = createRunLayout(seed);
  debris.reset(layout.obstacles);
  assert.equal(debris.world.bodies.length, originalBodies);
  debris.bodies.forEach((body, index) => {
    assert.equal(body, pooledBodies[index], 'rerolling reuses the physical bodies');
    assert.equal(body.shapes.length, 1, 'switching barrel/barrier does not accumulate colliders');
    assert.equal(body.obstacleKind, layout.obstacles[index].big);
    const point = context.roadPoint(layout.obstacles[index].at, layout.obstacles[index].lane * 5.8);
    assert(Math.abs(body.position.x - point.x) < 0.001 && Math.abs(body.position.z - point.z) < 0.001);
    assert(body.mass === 0 && body.velocity.length() === 0 && body.angularVelocity.length() === 0);
  });
}
console.log('prototype, vehicle motion and rigid-body checks OK');
console.log('1024 seeded layouts, five fruit types and five clean full-course advanced runs OK');
console.log(JSON.stringify({ courseTimes, stages: course.STAGES.length, gates: course.GATES.length,
  ramps: course.RAMPS.length, tunnels: course.TUNNELS.length, bridges: course.BRIDGES.length }, null, 2));
