import { CAR_DISTANCE, CLOCK_RATE, COURSE_ID, FINISH, HAIRPIN, RACE_SECONDS, SUB_ROUTE, clamp } from './track';
import { FLIGHT_RAMP_HEIGHT } from './flight-motion';

export const RACE_SPLITS = [
  { world: SUB_ROUTE.landing + 25, label: '出水汇合' },
  { world: HAIRPIN.end, label: '发卡弯出口' },
];
const EVERY_MS = 100;
const MAX_FRAMES = RACE_SECONDS * 1000 / EVERY_MS + 2;
const layoutsPerMode = 4;

function validRun(run) {
  if (!run || !Number.isInteger(run.seed) || run.seed < 0 || run.seed > 0xffffffff
    || !Number.isFinite(run.time) || run.time <= 0 || run.time > RACE_SECONDS
    || !Array.isArray(run.splits) || run.splits.length !== RACE_SPLITS.length
    || !run.splits.every((t, i) => Number.isFinite(t) && t > 0 && t <= run.time && (!i || t > run.splits[i - 1]))) return false;
  const frames = run.frames;
  if (!Array.isArray(frames) || frames.length < 2 || frames.length > MAX_FRAMES) return false;
  return frames.every((f, i) => Array.isArray(f) && f.length === 8 && f.every(Number.isSafeInteger)
    && (i ? f[0] > frames[i - 1][0] : f[0] === 0) && f[1] >= CAR_DISTANCE && f[1] <= FINISH
    && Math.abs(f[2]) <= 1000 && Math.abs(f[3]) <= 3000 && Math.abs(f[4]) <= 8000
    && Math.abs(f[5]) <= 8000 && Math.abs(f[6]) <= 8000 && f[7] >= 0 && f[7] <= 1000)
    && frames[0][1] === CAR_DISTANCE && frames[frames.length - 1][1] === FINISH
    && frames[frames.length - 1][0] === Math.round(run.time * 1000);
}

// One bounded storage entry per mode. Keep a working copy when device storage is unavailable.
export class ReplayLibrary {
  constructor(storage) {
    this.storage = storage;
    this.records = new Map();
  }

  recordsFor(mode) {
    const key = 'raceGhost1_' + COURSE_ID + '_' + mode;
    if (!this.records.has(key)) {
      let stored;
      try { stored = this.storage.getStorageSync(key); } catch (_) { /* Private storage can be unavailable. */ }
      this.records.set(key, Array.isArray(stored) ? stored.slice(0, layoutsPerMode).filter(validRun) : []);
    }
    return this.records.get(key);
  }

  start(mode, seed) {
    return new RaceReplay(mode, seed, this.recordsFor(mode).find(run => run.seed === seed));
  }

  save(replay, time) {
    const run = { seed: replay.seed, time, frames: replay.frames, splits: replay.splits };
    if ((replay.best && time >= replay.best.time) || !validRun(run)) return;
    const records = [run, ...this.recordsFor(replay.mode).filter(old => old.seed !== run.seed)].slice(0, layoutsPerMode);
    const key = 'raceGhost1_' + COURSE_ID + '_' + replay.mode;
    this.records.set(key, records);
    try { this.storage.setStorageSync(key, records); } catch (_) { /* Rematches in this session still work. */ }
  }
}

class RaceReplay {
  constructor(mode, seed, best) {
    this.mode = mode;
    this.seed = seed;
    this.best = best;
    // Integer samples keep the same-layout gallery small on WeChat devices.
    this.frames = [[0, CAR_DISTANCE, 0, 0, 0, 0, 0, 0]];
    this.splits = [];
    this.noticeUntil = 0;
    this.cursor = 0;
  }

  update(game, before, world, previousElapsed) {
    for (let i = this.splits.length; i < RACE_SPLITS.length; i++) {
      const marker = RACE_SPLITS[i].world;
      if (before >= marker || world < marker) break;
      this.splits.push(previousElapsed + (game.elapsed - previousElapsed) * (marker - before) / (world - before));
      this.noticeUntil = game.elapsed + 2.8;
    }
    const now = Math.round(game.elapsed * 1000);
    const last = this.frames[this.frames.length - 1];
    if (now <= last[0] || (now - last[0] < EVERY_MS && world < FINISH)) return;
    const rail = game.events.railPose;
    const pose = game.subPose || rail || game.waterPose || game.flightPose;
    let height = pose.height, pitch = pose.pitch;
    if (!game.flight && !game.dive && !rail && !game.waterPose) {
      const ramp = game.flights.find(r => world < r.at && world > r.at - 100);
      if (ramp) {
        height = .03 + (1 - (ramp.at - world) / 100) * (FLIGHT_RAMP_HEIGHT - .03);
        pitch = Math.atan((FLIGHT_RAMP_HEIGHT - .03) / 10);
      }
    }
    this.frames.push([now, Math.round(Math.min(world, FINISH)), Math.round(game.lane * 1000),
      Math.round(height * 100), Math.round(pitch * 1000), Math.round((rail?.yaw ?? game.motion.steerYaw) * 1000),
      Math.round((rail?.roll ?? game.motion.roll.position) * 1000), Math.round(game.flightPose.deploy * 1000)]);
  }

  ghostAt(time) {
    if (!this.best || time > this.best.time) return null;
    const frames = this.best.frames, ms = time * 1000;
    if (frames[this.cursor][0] > ms) this.cursor = 0;
    while (this.cursor < frames.length - 2 && frames[this.cursor + 1][0] <= ms) this.cursor++;
    const a = frames[this.cursor], b = frames[this.cursor + 1];
    const u = clamp((ms - a[0]) / (b[0] - a[0]), 0, 1);
    const mix = i => a[i] + (b[i] - a[i]) * u;
    // The mine corkscrew ends at -2π and the following road resumes at zero.
    const rollDelta = (b[6] - a[6]) / 1000;
    const roll = a[6] / 1000 + Math.atan2(Math.sin(rollDelta), Math.cos(rollDelta)) * u;
    return { world: mix(1), lane: mix(2) / 1000, height: mix(3) / 100,
      pitch: mix(4) / 1000, yaw: mix(5) / 1000, roll, wing: mix(7) / 1000 };
  }

  splitText(i) {
    if (this.splits[i] == null) return '未通过';
    if (!this.best) return (this.splits[i] * CLOCK_RATE).toFixed(1) + ' 秒';
    return timeDifference(this.splits[i], this.best.splits[i]);
  }
}

export function timeDifference(time, best) {
  const tenths = Math.round((time - best) * CLOCK_RATE * 10);
  if (!tenths) return '持平';
  return (tenths < 0 ? '快 ' : '慢 ') + (Math.abs(tenths) / 10).toFixed(1) + ' 秒';
}
