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
const flightModule = loadModule('flight-motion.js');
const speedModule = loadModule('speed-control.js');
const layoutModule = loadModule('run-layout.js');
const { createRunLayout, FRUITS, LANES, OBSTACLE_GAP } = layoutModule;
const track = fs.readFileSync(path.join(__dirname, '../js/track.js'), 'utf8').replace(/export /g, '');
const source = track + '\n' + fs.readFileSync(path.join(__dirname, '../js/main.js'), 'utf8')
  .replace(/^import .*;$/gm, '')
  .replace('export default class Main', 'class Main') + '\nthis.Main = Main;this.roadCenter = roadCenter;this.roadYaw = roadYaw;this.roadPoint = roadPoint;this.ROAD_POINTS = ROAD_POINTS;this.course = {FINISH,CAR_DISTANCE,COURSE_ID,GATES,RAMPS,TUNNELS,BRIDGES,STAGES,SPEED,BOOST_SECONDS};';
const labels = [];
const draw = new Proxy({}, { get: (_, key) => key === 'createLinearGradient'
  ? () => ({ addColorStop() {} }) : key === 'fillText' ? value => labels.push(value) : () => {} });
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
  playRail() { this.events.push('rail'); }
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
const eventModule=loadModule('course-events.js');
const rivalsModule = loadModule('race-rivals.js');
const replayModule = loadModule('race-replay.js');
const context = { canvas, Music, RaceScene, VehicleMotion, ObstaclePhysics, CameraRig, ...rivalsModule, ...layoutModule, ...flightModule, ...speedModule, ...loadModule('water-motion.js'), ...loadModule('submarine-motion.js'), ...loadModule('gentle-wind.js'), ...eventModule, wx, requestAnimationFrame: () => {} };
vm.createContext(context);
Object.assign(context, loadModule('hairpin-drift.js'));
Object.assign(context, replayModule);
vm.runInContext(source, context);
const course = context.course;
const bestKey = `raceBest_${course.COURSE_ID}_simple`;
const route = loadModule('track.js').SUB_ROUTE;
const features=eventModule.FEATURES;
for (const mode of ['simple', 'advanced']) {
  for (const fps of [30, 60, 120]) {
    const run = new context.Main({ manual: true });
    run.mode = mode;
    run.startState(11);
    run.state = 'race';
    if (mode === 'advanced') run.gas = 2;
    const finger = { identifier: 1, clientX: 250, clientY: 280 };
    run.touchStart({ changedTouches: [finger] });
    const steer = lane => run.touchMove({ touches: [{ ...finger, clientX: 250 + lane * canvas.width * .26 }] });
    assert.equal(run.place, 3);
    steer(run.rivals[0].lane);
    for (let i = 0; i < fps * 2.5 && run.draft.charge < rivalsModule.DRAFT.seconds; i++) run.update(1 / fps);
    assert.equal(run.draft.charge, rivalsModule.DRAFT.seconds, 'opening wake can be charged in both modes');
    assert.equal(run.boost, 0, 'holding the line saves the burst');
    steer(.18);
    for (let i = 0; i < fps / 3; i++) run.update(1 / fps);
    assert.equal(run.boostSource, 'draft');
    assert(run.boost > 1 && run.draftBoosts === 1 && run.draft.target === null);
    for (let i = 0; i < 2 * fps; i++) run.update(1 / fps);
    assert(run.place < 3, 'the opening burst can pass a rival');
    run.startState(11);
    assert(run.place === 3 && run.draftBoosts === 0 && run.draft.charge === 0);
  }
}

// An interruption clears the saved charge, including a brake on the release frame.
for (const block of ['brake', 'collisionRecovery', 'flight', 'dive', 'rail', 'water', 'range']) {
  const run = new context.Main({ manual: true });
  const rival = run.rivals[0];
  run.draft = { target: rival, charge: rivalsModule.DRAFT.seconds };
  run.lane = rival.lane + .3;
  run.motion.lateralSpeed = 2;
  if (block === 'brake') run.brake = 0;
  if (block === 'collisionRecovery') run.collisionRecovery = { time: 1 };
  if (block === 'flight') run.flightPose.airborne = true;
  if (block === 'dive') run.dive = {};
  if (block === 'rail') run.events.onRail = true;
  if (block === 'water') run.waterPose = {};
  if (block === 'range') rival.world += 250;
  rivalsModule.updateDraft(run, course.CAR_DISTANCE, .016);
  assert(run.boost === 0 && run.draft.charge === 0, block + ' cancels the wake');
}

for (const [lead, place] of [[.5, 2], [4, 1]]) {
  const run = new context.Main({ manual: true });
  run.state = 'race';
  run.progress = course.FINISH - course.CAR_DISTANCE - 1;
  run.rivals[0].world = course.FINISH - lead;
  run.update(.05);
  assert.equal(run.state, 'finish');
  assert.equal(run.place, place, 'same-frame finishes compare actual line crossing order');
}
records.delete(bestKey);
assert(features.mine.start-route.landing >= 400);
function eventRun(at,lane=0,seed=12345){
  const run=new context.Main({manual:true});
  run.mode='simple';run.startState(seed);run.state='race';
  run.progress=at-course.CAR_DISTANCE;run.lane=run.targetLane=lane;
  run.obstacles.forEach(item=>item.hit=true);
  run.gatesDone.fill(true);
  return run;
}
function driveTo(run,world){
  for(let i=0;i<1200 && run.progress+course.CAR_DISTANCE<world;i++)run.update(1/60);
  assert(run.progress+course.CAR_DISTANCE>=world);
}
const rail=eventRun(features.mine.start-10,features.mine.lane);
driveTo(rail,features.mine.rubble);
assert(rail.events.onRail && rail.events.railBlend===1 && rail.music.events.includes('rail'));
assert.equal(rail.collisions,0);
driveTo(rail,features.mine.end+1);
assert(!rail.events.onRail && rail.events.railBlend===0);
for(const fps of [30,60,120]){
  const cart=eventRun(features.mine.start-2,features.mine.lane);
  cart.mode='advanced';
  cart.update(1/30);
  assert(cart.events.onRail);
  let peak=0, summit=0, lastRoll=0;
  for(let i=0;cart.events.onRail && i<fps*6;i++){
    const pose=cart.events.railPose;
    assert(pose.roll<=lastRoll+1e-8 && pose.height>=0);
    lastRoll=pose.roll;
    summit=Math.max(summit,pose.height);
    peak=Math.max(peak,cart.speed);
    cart.update(1/fps);
  }
  assert(!cart.events.onRail && lastRoll < -6.28 && summit>5,'unpowered entry completes a full corkscrew');
  assert(peak>260 && cart.speed<peak-40,'automatic hauler accelerates then eases off before release');
  const released=cart.speed;
  cart.targetLane=0;
  cart.update(1/fps);
  assert(cart.speed<released && cart.lane>features.mine.lane,'road steering and throttle resume after release');
}
const bypass=eventRun(features.mine.start-10);
driveTo(bypass,features.mine.end+1);
assert(!bypass.music.events.includes('rail') && bypass.collisions===0);
for(const [id,at,lead,lane] of [['rock',features.rock,255,.60],['truck',features.truck,335,.35],
  ['log',features.log,170,.60]]){
  const run=eventRun(at-lead,lane);
  driveTo(run,at+45);
  assert(run.events.hits.has(id) && run.collisions===1,id+' applies exactly one impact');
}
const ice=eventRun(features.ice.start+60,.55), dry=eventRun(features.ice.start+60,-.55);
ice.targetLane=.79;dry.targetLane=-.31;
for(let i=0;i<6;i++){ice.update(1/60);dry.update(1/60);}
assert(ice.progress>dry.progress && ice.lane-.55<dry.lane+.55,'ice cuts distance and reduces steering grip');
const wind=eventRun(course.RAMPS[1]-2);
driveTo(wind,features.wind.start+240);
assert(wind.flightPose.airborne && wind.lane*wind.events.windSide>.12);
const jet=eventRun(route.entrance-10,route.lane);
assert.equal((route.outlet-route.entrance)*loadModule('track.js').WORLD_SCALE,53);
const shaftFinger = { identifier: 1, clientX: 300, clientY: 300 };
jet.touchStart({changedTouches:[shaftFinger]});
jet.update(.05);
jet.touchMove({touches:[{...shaftFinger,clientX:300+(.22-route.lane)*canvas.width*.26}]});
let tookJet=false;
for(let i=0; i<900 && jet.dive; i++){
  jet.update(1/60);
  if(jet.events.jetUsed && jet.lane<0)tookJet=true;
  if(jet.subPose?.docked){assert.equal(jet.speed,0);assert.equal(jet.lane,route.lane);}
}
assert(tookJet && jet.recovered && jet.speed>190,'the jet carries the sub through the open shaft at racing speed');
function routeSections(mode, seed, routeName, fps) {
  const takingDive = routeName === 'dock' || routeName === 'jet';
  const run = eventRun(route.entrance-22,takingDive ? route.lane : 0,seed);
  run.mode = mode;
  run.speed = course.SPEED[mode];
  run.gas = mode === 'advanced' ? 1 : null;
  let mergeTime, railTaken = false;
  while (run.progress+course.CAR_DISTANCE < features.mine.end+30 && run.elapsed < 25) {
    const previous = run.progress+course.CAR_DISTANCE;
    if (run.dive && routeName === 'jet') run.targetLane = .22;
    if (previous > route.landing+5) run.targetLane = routeName === 'mine' ? features.mine.lane : 0;
    run.update(1/fps);
    const world = run.progress+course.CAR_DISTANCE;
    if (world >= route.landing+5 && mergeTime === undefined) mergeTime = run.elapsed;
    railTaken ||= run.events.onRail;
    assert(world >= previous-1e-7 && world-previous < 480/fps,'powered and carried travel stay continuous');
    if (run.dive?.jet && run.subPose.height > -4 && run.subPose.height < -.4) {
      assert(run.hatchOpen>.99 && Math.abs(world-route.outlet)<18,'jet emerges through the open hatch');
    }
  }
  assert(run.elapsed < 25 && run.collisions === 0 && railTaken === (routeName === 'mine'));
  return { total: run.elapsed, merge: mergeTime };
}
for (const mode of ['simple','advanced']) {
  for (const [seed,fps] of [[11,30],[29,60],[71,120]]) {
    const road = routeSections(mode,seed,'road',fps);
    const dock = routeSections(mode,seed,'dock',fps);
    const jetLine = routeSections(mode,seed,'jet',fps);
    const mine = routeSections(mode,seed,'mine',fps);
    assert(dock.merge-jetLine.merge > 4 && jetLine.merge < road.merge+2.2,'jet recovers the docking delay');
    assert(Math.abs(road.total-mine.total)<2.3,'mine and road both remain competitive');
  }
}

// Run the same opponents under pressure and with a clear lead, observing the
// actual path, posture, boost stock and rejoin, not just their desired lanes.
const trackNitroCharges = loadModule('track.js').NITRO_CHARGES;
for (const pressure of [false,true]) {
  const run=eventRun(course.CAR_DISTANCE);
  run.mode='advanced';
  run.obstacles=[];
  const rivals=rivalsModule.createRivals(run.mode);
  let goldDive=false, goldRail=false, goldIce=false, stored=false, spent=false;
  for (let i=0;i<3600 && rivals[1].world<features.ice.end+10;i++) {
    run.progress=rivals[1].world-course.CAR_DISTANCE+(pressure ? -40 : -550);
    for (const rival of rivals) rivalsModule.stepRival(rival,run,1/60);
    const [blue,gold]=rivals;
    goldDive ||= Boolean(gold.dive?.jet);
    goldRail ||= Boolean(gold.rail && gold.height>2);
    goldIce ||= eventModule.iceGrip(gold.world,gold.lane)>.80;
    stored ||= gold.nitroCharges===trackNitroCharges;
    spent ||= stored && gold.nitroCharges===0 && gold.boost>0;
    assert(!blue.rail && !blue.dive);
  }
  assert(goldDive===pressure && goldRail===pressure && goldIce && stored && spent);
}
for (const mode of ['simple','advanced']) {
  const run = new context.Main({manual:true});
  run.mode=mode;
  run.startState(12345);
  run.state='race';
  run.progress=route.entrance-course.CAR_DISTANCE-9;
  run.lane=run.targetLane=route.lane;
  run.speed=165;
  run.gas=mode === 'advanced' ? 1 : null;
  run.update(1/60);
  assert(run.dive, 'steering into the marked shaft starts the sequence');
  let stoppedFrames=0, wheelDistance, carried=false;
  for (let i=0;run.dive && i<900;i++) {
    run.update(1/60);
    if (!run.subPose?.docked) continue;
    if (!stoppedFrames) wheelDistance=run.wheelDistance;
    stoppedFrames++;
    assert.equal(run.speed,0,'powered speed must remain zero through pickup and release');
    assert.equal(run.wheelDistance,wheelDistance);
    if (run.subPose.transfer>0 && run.subPose.transfer<1) carried=true;
  }
  assert(run.recovered && carried && stoppedFrames>90);
  assert.equal(run.progress+course.CAR_DISTANCE,route.landing);
  assert.equal(run.speed,0);
  run.update(1/60);
  assert(run.speed>0 && run.speed<3,'normal throttle resumes only after release');
  const releaseTime=run.elapsed;
  const chooseRail=mode==='advanced';
  if(chooseRail) run.targetLane=features.mine.lane;
  driveTo(run,features.mine.start);
  assert(run.elapsed-releaseTime>2,'release leaves time to accelerate and change lanes');
  assert.equal(run.events.onRail,chooseRail,'the driver can enter or bypass the mine after recovery');
  run.startState(12345);
  run.progress=route.entrance-course.CAR_DISTANCE-9;
  run.speed=165;
  for(let i=0;i<8;i++)run.update(1/60);
  assert(run.progress+course.CAR_DISTANCE>route.entrance && !run.dive && !run.recovered,'centre lane bypasses the shaft after replay');
}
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
game.progress = course.GATES[0].at-course.CAR_DISTANCE-1;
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
game.flight = null;
game.flightPose = flightModule.sampleFlight(null, 0);
game.progress = 1729;
game.update(0.02);
assert(game.bump > 0, 'barrier slows the car after landing');
assert.equal(game.collisions, 1);
assert(game.music.events.includes('impact'));
assert(game.physics.bodies[1].mass > 0, 'a hit activates the barrier rigid body');
assert(game.physics.bodies[1].velocity.z < 0, 'the barrier moves forward after impact');
for (let i = 0; i < 180; i++) game.update(1 / 60);
game.progress = course.RAMPS[1]-course.CAR_DISTANCE-1;
game.update(0.02);
assert(game.rampsUsed[1], 'second half of the course has a jump');
game.progress = course.GATES[1].at-course.CAR_DISTANCE-1;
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
while (!cruise.gatesDone[0]) cruise.update(0.05);
assert(cruise.flightPose.airborne && cruise.flightPose.height > 2, 'fruit selection also works during the longer flight');
while (cruise.jump > 0) cruise.update(0.05);
assert.equal(cruise.flightPose.airTime, cruise.flights[0].duration, 'landing preserves the configured airtime');
for (let i = 0; i < 8000 && cruise.state === 'race'; i++) cruise.update(0.05);
assert.equal(cruise.state, 'finish');
assert(!cruise.timedOut && cruise.elapsed > 45 && cruise.elapsed <= 90);
const idle = new context.Main();
idle.mode = 'advanced'; idle.startState(1); idle.state = 'race';
for (const [elapsed, expected] of [[0,'3:00'], [.5,'2:59'], [45,'1:30'], [60,'1:00'], [89.99,'0:01']]) {
  idle.update(.01, elapsed-idle.elapsed);
  assert.equal(idle.state,'race');
  labels.length=0;
  idle.hud();
  assert(labels.includes(expected), 'race clock should show '+expected);
}
idle.update(.02, .02);
assert(idle.timedOut && idle.elapsed === 90 && idle.progress === 0);
labels.length=0;
idle.hud();
idle.overlay();
assert(labels.includes('0:00') && labels.includes('比赛用时  3:00'));
function completeRace(mode, seed = 12345, takeDive = false, spendNitro = true) {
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
    const truckDistance=eventModule.FEATURES.truck-world;
    if(truckDistance<145 && truckDistance>-25){
      const crossingTime=run.events.truckTime+Math.max(0,truckDistance)/Math.max(1,run.speed);
      lane=eventModule.truckX(crossingTime,run.events.side)>0 ? -.80 : .80;
    }
    if(Math.abs(world-eventModule.FEATURES.rock)<85)lane=-.65*run.events.side;
    if(Math.abs(world-eventModule.FEATURES.log)<100)lane=-.65*run.events.side;
    run.targetLane = takeDive && world > route.entrance-110 && world < route.entrance ? route.lane : lane;
    if (spendNitro && run.nitroCharges && run.boost <= 0 && !run.flightPose.airborne) run.useNitro();
    const previousSpeed = run.speed;
    run.update(1 / 60);
    if (!run.collisionRecovery && !run.dive) assert(Math.abs(run.speed - previousSpeed) <= 160 / 60 + .011,
      'boost pickup/expiry, takeoff, flight and landing never snap the speed');
    if (run.flightPose.airborne) {
      assert(run.speed <= run.flight.recipe.speedLimit + 1e-9, 'boost respects the flight corridor');
      assert(!course.TUNNELS.some(([start, end]) => run.progress + course.CAR_DISTANCE >= start
        && run.progress + course.CAR_DISTANCE <= end), 'the vehicle lands before entering any tunnel');
    }
  }
  assert.equal(run.state, 'finish');
  assert.equal(run.fruitHits, course.GATES.length, 'full run collects every boost');
  assert.equal(run.collisions, 0, 'clean driver avoids obstacles across the entire course');
  if (takeDive) assert(run.recovered,'the optional route rejoins the full race');
  assert(!run.timedOut && run.elapsed > 35 && run.elapsed <= 90, 'clean driver can finish the sprint');
  return Number(run.elapsed.toFixed(2));
}
const courseTimes = { simpleAllBoosts: completeRace('simple'), simpleDive: completeRace('simple',12345,true), advancedAllBoosts: completeRace('advanced'),
  advancedSavingNitro: completeRace('advanced', 12345, false, false),
  ordinaryCruise: Number(cruise.elapsed.toFixed(2)) };
assert(courseTimes.advancedAllBoosts < courseTimes.advancedSavingNitro, 'spending stored nitro saves time on the same layout');

function speedAt(fps) {
  let speed = 165;
  for (const target of [260, 165, 320, 140]) for (let i = 0; i < fps; i++) {
    speed = speedModule.approachSpeed(speed, target, 150, 160, 1 / fps);
  }
  return speed;
}
assert(Math.abs(speedAt(30) - speedAt(120)) < .02, 'speed response is stable across frame rates');
const fadingBoost = new context.Main();
fadingBoost.mode = 'advanced'; fadingBoost.startState(12345); fadingBoost.state = 'race';
fadingBoost.obstacles.forEach(item => { item.hit = true; });
fadingBoost.gatesDone[0] = true;
fadingBoost.progress = 2000; fadingBoost.speed = 320; fadingBoost.boost = .001; fadingBoost.gas = 1;
fadingBoost.update(1 / 60); fadingBoost.update(1 / 60);
assert(fadingBoost.speed > 315 && fadingBoost.speed < 320, 'expired boost eases down instead of snapping to 225');
for (let i = 0; i < 180; i++) fadingBoost.update(1 / 60);
assert(fadingBoost.speed < 226, 'boost does not leave a permanent higher speed');

assert.equal(JSON.stringify(createRunLayout(0)), JSON.stringify(createRunLayout(0)), 'zero is a reproducible seed');
assert.notEqual(JSON.stringify(createRunLayout(1)), JSON.stringify(createRunLayout(2)), 'different seeds produce different rounds');
for (let seed = 0; seed < 1024; seed++) {
  const layout = createRunLayout(seed);
  assert.equal(layout.obstacles.length, 5);
  assert.equal(layout.gates.length, course.GATES.length);
  layout.obstacles.forEach((item, index) => {
    assert(item.at < route.outlet-150 || item.at > features.mine.end+160, 'recovery straight and rail stay clear');
    assert(LANES.includes(item.lane));
    assert(item.at >= course.CAR_DISTANCE + 640 && item.at <= course.FINISH - 200);
    if (index) assert(item.at - layout.obstacles[index - 1].at >= OBSTACLE_GAP, 'obstacles leave time to change lanes');
    assert(!layout.flights.some(flight => item.at >= flight.at - 160 && item.at <= flight.clearUntil), 'the entire flight and landing zone stay clear');
    assert(!course.GATES.some(gate => item.at >= gate.at - 450 && item.at <= gate.at + 260), 'fruit selection zones stay clear');
    assert(!course.TUNNELS.some(([start, end]) => Math.abs(item.at - start) <= 160 || Math.abs(item.at - end) <= 160),
      'portals stay clear');
  });
  assert.equal(layout.flights.length, course.RAMPS.length);
  for (const flight of layout.flights) {
    assert(flight.duration >= 3.8 && flight.duration <= 6 && flight.height >= 6 && flight.height <= 10);
    assert(flight.speedLimit > 0 && flight.speedLimit <= flightModule.FLIGHT_MAX_SPEED + 1e-9);
    const nextBoundary = Math.min(course.TUNNELS.find(([start]) => start > flight.at)?.[0] ?? course.FINISH,
      course.RAMPS[flight.index + 1] ?? course.FINISH, course.FINISH);
    assert(flight.at + flight.speedLimit * flight.duration + 650 <= nextBoundary + 1e-9,
      'each random flight has room to land and fold before the next structure');
  }
  for (const stage of course.STAGES) {
    const obstacles = layout.obstacles.filter(item => item.at >= stage.start && item.at < stage.end);
    assert.equal(obstacles.length, stage.number === 1 ? 3 : 2);
    assert.equal(obstacles.filter(item => item.big).length, stage.number === 1 ? 2 : 1, 'every seed has the same obstacle difficulty budget');
  }
  layout.gates.forEach((gate, index) => {
    assert.equal(gate.at, course.GATES[index].at);
    assert.equal(new Set(gate.choices.map(fruit => fruit.id)).size, 3, 'all candidate fruits are distinct');
    assert.equal(gate.choices[LANES.indexOf(gate.lane)].id, gate.fruit.id, 'the highlighted lane contains the requested fruit');
    if (index) assert.notEqual(gate.fruit.id, layout.gates[index - 1].fruit.id, 'consecutive goals vary');
  });
  assert.equal(new Set(layout.gates.map(g => g.fruit.id)).size, layout.gates.length);
  assert.equal(new Set(layout.gates.map(g => g.lane)).size, 3);
}
for (const seed of [0, 42, 2026, 4294967295]) completeRace('advanced', seed);
const seededRun = new context.Main();
seededRun.startState(0);
const seededLayout = JSON.stringify([seededRun.obstacles, seededRun.gates, seededRun.flights]);
seededRun.startState(1);
assert.notEqual(JSON.stringify([seededRun.obstacles, seededRun.gates, seededRun.flights]), seededLayout);
seededRun.startState(0);
assert.equal(JSON.stringify([seededRun.obstacles, seededRun.gates, seededRun.flights]), seededLayout, 'replaying a seed restores its exact layout and flight combinations');
seededRun.startState();
assert.notEqual(seededRun.seed, 0, 'a normal restart draws a fresh seed');

// Exercise all composable visual recipes and the integrated takeoff/landing lifecycle.
for (const wing of ['straight', 'swept', 'delta']) for (const profile of ['glide', 'arc']) {
  for (const trail of ['cyan', 'gold', 'mint']) {
    const recipe = { wing, profile, trail, duration: 6, height: 10 };
    const { sampleFlight } = flightModule;
    const launch = sampleFlight(recipe, 0), cruisePose = sampleFlight(recipe, 3);
    const descent = sampleFlight(recipe, 5.9), landing = sampleFlight(recipe, 6.01);
    const folded = sampleFlight(recipe, 6 + flightModule.FLIGHT_LANDING_TIME);
    assert.equal(launch.height, flightModule.FLIGHT_RAMP_HEIGHT);
    assert(launch.deploy === 0 && launch.retract === 0, 'wheels leave the ramp before transforming');
    assert(cruisePose.deploy === 1 && cruisePose.retract === 1 && cruisePose.height >= 9.9);
    assert(descent.deploy === 1 && descent.retract === 0, 'wheels extend before touchdown, wings stay open');
    assert(!landing.airborne && landing.height === 0 && landing.deploy > .9 && landing.impact > .9);
    assert(folded.deploy === 0 && folded.impact < 1e-9 && folded.retract === 0, 'landing finishes as the original car');
    for (let time = 0; time < 6.85; time += .025) {
      const pose = sampleFlight(recipe, time);
      assert(Object.values(pose).filter(value => typeof value === 'number').every(Number.isFinite));
      assert(pose.height >= 0 && pose.deploy >= 0 && pose.deploy <= 1);
    }
  }
}
const airBrake = new context.Main();
airBrake.mode = 'advanced'; airBrake.startState(12345); airBrake.state = 'race';
airBrake.progress = 0;
airBrake.speed = 300; airBrake.boost = 3; airBrake.gas = 1;
while (!airBrake.flight) airBrake.update(1 / 60);
assert(airBrake.flightPose.airborne && airBrake.speed <= airBrake.flights[0].speedLimit);
airBrake.targetLane = .55; airBrake.brake = 2;
for (let frame = 0; frame < 90; frame++) airBrake.update(1 / 60);
assert(airBrake.speed === 0 && airBrake.boost === 0 && airBrake.lane > .5, 'airborne steering and brake remain effective');
const pausedFlightTime = airBrake.flight.elapsed;
airBrake.hidden = true; airBrake.last = 16; airBrake.loop(1016);
assert.equal(airBrake.flight.elapsed, pausedFlightTime, 'backgrounding also pauses the transformation');
airBrake.hidden = false;
while (airBrake.flight) airBrake.update(1 / 60);
assert.equal(airBrake.jump, 0); assert.equal(airBrake.flightPose.height, 0);
assert.equal(airBrake.rampsUsed.filter(Boolean).length, 1, 'a stopped landing cannot retrigger the same ramp');
airBrake.startState(12345);
assert(airBrake.flight === null && airBrake.flightPose.deploy === 0 && airBrake.cameraRig.elevation === 0,
  'restart resets flight, transformation and camera together');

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
braking.progress = course.GATES[0].at-course.CAR_DISTANCE-1;
braking.lane = braking.targetLane = braking.gates[0].lane;
braking.rampsUsed[0] = true;
braking.update(1 / 60);
assert.equal(braking.fruitHits, 1, 'braking still allows collecting the fruit');
assert.equal(braking.boost, 0, 'crossing a fruit gate cannot override a held brake');
assert(braking.speed < 150, 'fruit pickup does not accelerate during braking');
assert.equal(braking.gateNotice().title, `${braking.gates[0].fruit.name}命中`);
assert.equal(braking.nitroCharges, 3, 'advanced fruit refills one tank while braking');
const nitroTap = { identifier: 41, clientX: canvas.width * .88, clientY: canvas.height * .34 };
const pressNitro = () => braking.touchStart({ changedTouches: [nitroTap] });
pressNitro();
assert.equal(braking.nitroCharges, 3, 'blocked use keeps the stored charge');
braking.brake = null;
pressNitro();
assert.equal(braking.nitroCharges, 2);
assert.equal(braking.boost, 1);
assert.equal(braking.boostSource, 'nitro');
braking.update(.05);
pressNitro();
assert(Math.abs(braking.boost - 1.95) < .001, 'another tap extends the current burst');
braking.applyImpact(false, braking.lane);
pressNitro();
assert.equal(braking.boost, 0);
assert.equal(braking.nitroCharges, 1, 'a crash cancels the burst but saves unused fuel');
braking.collisionRecovery = null;
braking.touchStart({ changedTouches: [nitroTap, { identifier: 42, clientX: nitroTap.clientX, clientY: canvas.height * .8 }] });
assert.equal(braking.nitroCharges, 1, 'brake has priority for simultaneous touches');
braking.startState(12345);
assert.equal(braking.nitroCharges, 0, 'a restart empties the tank');

const guidance = new context.Main();
guidance.startState(12345);
guidance.state = 'race';
guidance.progress = 730;
guidance.lane = guidance.targetLane = guidance.gates[0].lane === 0 ? 0.7 : 0;
assert.equal(guidance.gateNotice().direction, Math.sign(guidance.gates[0].lane));
assert.equal(guidance.gateNotice().positive, false, 'wrong lane shows a directional instruction');
guidance.lane = guidance.targetLane = guidance.gates[0].lane;
assert.equal(guidance.gateNotice().positive, true, 'aligned lane gets clear confirmation');
guidance.progress = course.GATES[0].at-course.CAR_DISTANCE-1;
guidance.update(1 / 60);
assert.equal(guidance.gateNotice().title, '加速成功');
for (let i = 0; i < 100; i++) guidance.update(1 / 60);
assert.equal(guidance.gateFeedback, null, 'success notice clears automatically');
guidance.progress = course.GATES[1].at-course.CAR_DISTANCE-350;
assert.equal(guidance.gateNotice().direction, Math.sign(guidance.gates[1].lane), 'second gate follows the generated lane');
guidance.lane = guidance.targetLane = guidance.gates[1].lane === 0 ? 0.7 : 0;
guidance.progress = course.GATES[1].at-course.CAR_DISTANCE-1;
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
blockedPickup.progress = course.GATES[0].at-course.CAR_DISTANCE-1;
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

const hairpin = loadModule('track.js').HAIRPIN;
for (let world = 0; world <= course.FINISH; world += 5) {
  if (world < hairpin.start) assert(Math.abs(context.roadYaw(world)) < 0.22, 'approach bends stay gentle');
  assert(Math.abs(context.roadYaw(world + 5) - context.roadYaw(world)) < (world + 5 > hairpin.start ? .034 : .012), 'heading changes continuously');
  const left = context.roadPoint(world, -6), right = context.roadPoint(world, 6);
  assert(Math.abs(Math.hypot(right.x - left.x, right.z - left.z) - 12) < 0.0001, 'road width stays constant through bends');
}
assert.equal(context.roadYaw(hairpin.end), -Math.PI);
assert(context.roadPoint(course.FINISH).z > context.roadPoint(hairpin.end).z, 'finish heads back after the hairpin');
const testKart = loadModule('rival-kart.js').makeRivalKart('#438bea');
const middle = (hairpin.start + hairpin.end) / 2, middleYaw = context.roadYaw(middle);
const centre = context.roadPoint(middle, .49 * 5.8);
const wakeVertices = testKart.wake.geometry.attributes.position;
const last = wakeVertices.count - 1;
const lateral = wakeVertices.getX(last), trailing = wakeVertices.getZ(last);
testKart.alignWake(middle, .49, centre);
const tail = context.roadPoint(middle - trailing * 10, .49 * 5.8 + lateral);
assert(Math.abs(centre.x + Math.cos(middleYaw) * wakeVertices.getX(last) + Math.sin(middleYaw) * wakeVertices.getZ(last) - tail.x) < .001);
assert(Math.abs(centre.z - Math.sin(middleYaw) * wakeVertices.getX(last) + Math.cos(middleYaw) * wakeVertices.getZ(last) - tail.z) < .001);
testKart.alignWake(course.FINISH, .49, context.roadPoint(course.FINISH, .49 * 5.8));
assert.equal(wakeVertices.getX(last), lateral);
function enterDrift(fps, mode) {
  const game = new context.Main({ manual: true });
  game.mode = mode;
  game.startState(11);
  game.state = 'race';
  game.progress = hairpin.start - 100 - course.CAR_DISTANCE;
  game.lane = game.targetLane = -.6;
  game.speed = 165;
  game.gas = mode === 'advanced' ? 99 : null;
  game.rampsUsed.fill(true);
  game.gatesDone.fill(true);
  const finger = { identifier: 27, clientX: 140, clientY: 155 };
  game.touchStart({ changedTouches: [finger] });
  while (game.progress + course.CAR_DISTANCE < hairpin.start + 4) game.update(1 / fps);
  game.touchMove({ touches: [{ ...finger, clientX: finger.clientX + 1.25 * canvas.width * .26 }] });
  while (game.progress + course.CAR_DISTANCE < hairpin.end - 70) game.update(1 / fps);
  assert.equal(game.drift.tier, 2, 'outer entry and steady inside line charge both drift tiers');
  return { game, finger };
}
for (const mode of ['advanced', 'simple']) for (const fps of [30, 60, 120]) {
  const { game, finger } = enterDrift(fps, mode);
  game.touchEnd({ changedTouches: [finger] });
  assert.equal(game.boostSource, 'drift');
  assert.equal(game.boost, 2);
  game.update(1 / fps);
  const remaining = game.boost;
  game.touchEnd({ changedTouches: [finger] });
  assert.equal(game.boost, remaining, 'a second release cannot reuse the drift');
}
for (const interrupt of ['cancel', 'hide', 'brake', 'impact']) {
  const { game, finger } = enterDrift(30, 'advanced');
  if (interrupt === 'cancel') game.touchEnd({ changedTouches: [finger] }, true);
  if (interrupt === 'hide') game.clearControls();
  if (interrupt === 'brake') game.touchStart({ changedTouches: [{identifier: 99, clientX: canvas.width * .88, clientY: canvas.height * .8}] });
  if (interrupt === 'impact') game.applyImpact(false, game.lane);
  game.touchEnd({ changedTouches: [finger] });
  assert.equal(game.drift.released, 0, interrupt + ' cannot release a drift reward');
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
