const assert = require('node:assert/strict');
const esbuild = require('esbuild');
const compiled = esbuild.buildSync({
  stdin: { contents: "export * from './js/race-replay'; export * from './js/track';", resolveDir: process.cwd() },
  platform: 'node', format: 'cjs', bundle: true, write: false,
});
const loaded = { exports: {} };
new Function('module', compiled.outputFiles[0].text)(loaded);
const { ReplayLibrary, CAR_DISTANCE, FINISH, RACE_SPLITS, timeDifference } = loaded.exports;
const records = new Map();
const storage = {
  getStorageSync: key => records.get(key),
  setStorageSync: (key, value) => records.set(key, JSON.parse(JSON.stringify(value))),
};
const library = new ReplayLibrary(storage);

function drive(book, seed, seconds, fps, mode = 'simple') {
  const replay = book.start(mode, seed);
  const game = { elapsed: 0, lane: 0, motion: { steerYaw: 0, roll: { position: 0 } }, flights: [],
    events: {}, flightPose: { height: 0, pitch: 0, deploy: 0 } };
  let world = CAR_DISTANCE;
  for (let i = 1; i <= seconds * fps; i++) {
    const previousElapsed = game.elapsed, before = world;
    game.elapsed = i / fps;
    world = CAR_DISTANCE + (FINISH - CAR_DISTANCE) * i / (seconds * fps);
    game.lane = Math.sin(i / fps) * .4;
    replay.update(game, before, world, previousElapsed);
  }
  book.save(replay, seconds);
  return replay;
}

const first = drive(library, 0, 65, 60);
assert.equal(first.best, undefined);
assert.equal(first.splits.length, 2);
assert(first.frames.length <= 652);
for (let i = 0; i < 2; i++) {
  const expected = 65 * (RACE_SPLITS[i].world - CAR_DISTANCE) / (FINISH - CAR_DISTANCE);
  assert(Math.abs(first.splits[i] - expected) < 1e-8, 'checkpoint time is interpolated inside the crossing frame');
}
const persisted = new ReplayLibrary(storage);
const same = drive(persisted, 0, 66, 30);
assert.equal(same.best.time, 65);
assert(same.splitText(1).startsWith('慢'));
assert(same.ghostAt(20).world < same.ghostAt(20.015).world, 'ghost moves between recorded frames');
assert.equal(same.ghostAt(65).world, FINISH);
assert.equal(same.ghostAt(65.001), null);
assert.equal(persisted.start('advanced', 0).best, undefined);
assert.equal(persisted.start('simple', 67).best, undefined);
const faster = drive(persisted, 0, 59, 120);
assert.equal(faster.best.time, 65, 'results compare against the run that was chased');
assert(faster.splitText(0).startsWith('快'));
assert.equal(persisted.start('simple', 0).best.time, 59, 'same-layout rematch chases new best');
assert.equal(timeDifference(59.23, 59.23), '持平');
for (const seed of [1, 2, 3, 4]) drive(persisted, seed, 52, 30);
assert.equal(persisted.recordsFor('simple').length, 4);
assert.equal(persisted.start('simple', 0).best, undefined, 'old layouts stay within the storage budget');
const [key] = records.keys();
const malformed = JSON.parse(JSON.stringify(records.get(key)[0]));
malformed.frames[1][0] = -1;
records.set(key, [malformed, {}, { frames: [], time: 2 }]);
assert.equal(new ReplayLibrary(storage).start('simple', malformed.seed).best, undefined);
const offline = new ReplayLibrary({
  getStorageSync() { throw Error('unavailable'); }, setStorageSync() { throw Error('full'); },
});
drive(offline, 90, 65, 60);
assert.equal(offline.start('simple', 90).best.time, 65, 'same-session rematch works without disk storage');
console.log('Race replay recording, checkpoint timing, ghost playback and best-run persistence passed');
