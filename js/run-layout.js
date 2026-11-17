import { CAR_DISTANCE, FINISH, GATES, RAMPS, STAGES, TUNNELS } from './track';

export const LANES = [-0.55, 0, 0.55];
export const OBSTACLES_PER_STAGE = 5;
export const OBSTACLE_COUNT = STAGES.length * OBSTACLES_PER_STAGE;
export const OBSTACLE_GAP = 420;
export const FRUITS = [
  { id: 'watermelon', name: '西瓜', english: 'watermelon' },
  { id: 'apple', name: '苹果', english: 'apple' },
  { id: 'banana', name: '香蕉', english: 'banana' },
  { id: 'grapes', name: '葡萄', english: 'grapes' },
  { id: 'orange', name: '橙子', english: 'orange' },
];

export function newRunSeed(previous) {
  const seed = (Math.floor(Math.random() * 4294967296) ^ Date.now()) >>> 0;
  return seed === previous ? (seed + 1) >>> 0 : seed;
}

function randomFromSeed(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6D2B79F5) >>> 0;
    let value = Math.imul(state ^ state >>> 15, state | 1);
    value ^= value + Math.imul(value ^ value >>> 7, value | 61);
    return ((value ^ value >>> 14) >>> 0) / 4294967296;
  };
}

function shuffled(values, random) {
  const result = values.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function safeObstaclePosition(at) {
  return at >= CAR_DISTANCE + 640 && at <= FINISH - 200
    && !RAMPS.some(ramp => at >= ramp - 160 && at <= ramp + 640)
    && !GATES.some(gate => at >= gate.at - 450 && at <= gate.at + 260)
    && !TUNNELS.some(([start, end]) => Math.abs(at - start) <= 160 || Math.abs(at - end) <= 160);
}

export function createRunLayout(seed) {
  const random = randomFromSeed(seed);
  const obstacles = [];
  for (const stage of STAGES) {
    const candidates = [];
    const previous = obstacles.length ? obstacles[obstacles.length - 1].at : -Infinity;
    for (let at = stage.start + 160; at <= stage.end - 160; at += 20) {
      if (safeObstaclePosition(at) && at - previous >= OBSTACLE_GAP) candidates.push(at);
    }
    // Only choose positions that leave enough room for the remaining objects.
    // This avoids retry limits, invalid fallbacks and randomly impossible layouts.
    let nextIndex = 0;
    const next = candidates.map(at => {
      while (nextIndex < candidates.length && candidates[nextIndex] < at + OBSTACLE_GAP) nextIndex++;
      return nextIndex;
    });
    const capacity = new Array(candidates.length + 1).fill(0);
    for (let i = candidates.length - 1; i >= 0; i--) {
      capacity[i] = Math.max(capacity[i + 1], 1 + capacity[next[i]]);
    }
    if (capacity[0] < OBSTACLES_PER_STAGE) throw new Error('赛段没有足够的安全障碍位置');
    const types = shuffled([false, false, true, true, true], random);
    let cursor = 0;
    for (let remaining = OBSTACLES_PER_STAGE; remaining > 0; remaining--) {
      const choices = [];
      for (let i = cursor; i < candidates.length; i++) {
        if (capacity[next[i]] >= remaining - 1) choices.push(i);
      }
      const selected = choices[Math.floor(random() * choices.length)];
      obstacles.push({ at: candidates[selected], lane: LANES[Math.floor(random() * LANES.length)], big: types.pop() });
      cursor = next[selected];
    }
  }
  let fruitBag = [], laneBag = [], lastFruit = null;
  const gates = GATES.map(gate => {
    if (!fruitBag.length) {
      fruitBag = shuffled(FRUITS, random);
      if (fruitBag[fruitBag.length - 1].id === lastFruit) [fruitBag[0], fruitBag[fruitBag.length - 1]] = [fruitBag[fruitBag.length - 1], fruitBag[0]];
    }
    if (!laneBag.length) laneBag = shuffled([0, 1, 2], random);
    const fruit = fruitBag.pop();
    const target = laneBag.pop();
    const choices = shuffled(FRUITS.filter(candidate => candidate.id !== fruit.id), random).slice(0, 2);
    choices.splice(target, 0, fruit);
    lastFruit = fruit.id;
    return { at: gate.at, lane: LANES[target], fruit, choices };
  });
  return { obstacles, gates };
}
