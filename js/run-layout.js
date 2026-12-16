import { CAR_DISTANCE, FINISH, GATES, RAMPS, STAGES, TUNNELS, WATER_SLOTS, SUB_ROUTE, HAIRPIN } from './track';
import { createFlightRecipe, FLIGHT_MAX_SPEED } from './flight-motion';
import { FEATURES } from './course-events';

export const LANES = [-0.55, 0, 0.55];
export const OBSTACLES_PER_STAGE = 3;
export const OBSTACLE_COUNT = OBSTACLES_PER_STAGE + 2;
export const OBSTACLE_GAP = 650;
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

function safeObstaclePosition(at, flights) {
  return at >= CAR_DISTANCE + 720 && at <= HAIRPIN.start - 240
    && Math.abs(at-FEATURES.truck)>240 && Math.abs(at-FEATURES.rock)>160 && Math.abs(at-FEATURES.log)>160
    && Math.abs(at-SUB_ROUTE.entrance)>150
    && (at < SUB_ROUTE.outlet-150 || at > FEATURES.mine.end+160)
    && (at < FEATURES.ice.start-100 || at > FEATURES.ice.end+100)
    && !flights.some(flight => at >= flight.at - 220 && at <= flight.clearUntil)
    && !GATES.some(gate => at >= gate.at - 510 && at <= gate.at + 320)
    && !TUNNELS.some(([start, end]) => Math.abs(at - start) <= 190 || Math.abs(at - end) <= 190);
}

export function createRunLayout(seed) {
  const random = randomFromSeed(seed);
  const flightRandom = randomFromSeed(seed ^ 0x51F17A);
  const flights = RAMPS.map((at, index) => {
    const recipe = createFlightRecipe(flightRandom);
    // Finish transforming before the next tunnel, jump, or finish.
    const nextTunnel = TUNNELS.find(([start]) => start > at)?.[0] ?? FINISH;
    const boundary = Math.min(nextTunnel, RAMPS[index + 1] ?? FINISH, FINISH);
    const shaftClearance = at < SUB_ROUTE.entrance ? SUB_ROUTE.entrance - at - 160 : Infinity;
    const maxDistance = Math.min(FLIGHT_MAX_SPEED * recipe.duration, boundary - at - 650, shaftClearance);
    return { ...recipe, at, index, speedLimit: maxDistance / recipe.duration,
      clearUntil: at + Math.max(720, maxDistance + 330) };
  });
  const obstacles = [];
  const waterRandom = randomFromSeed(seed ^ 0x72A4D);
  const waters = WATER_SLOTS.filter((slot, index) => index === 0 || waterRandom() < .55);
  for (const stage of STAGES) {
    const count = stage.number === 1 ? OBSTACLES_PER_STAGE : 2;
    const candidates = [];
    const previous = obstacles.length ? obstacles[obstacles.length - 1].at : -Infinity;
    for (let at = stage.start + 160; at <= stage.end - 160; at += 20) {
      if (safeObstaclePosition(at, flights) && at - previous >= OBSTACLE_GAP
        && !waters.some(slot => (at >= slot.start - 85 && at < slot.enter + 90)
          || (at > slot.leave - 90 && at <= slot.end + 85))) candidates.push(at);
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
    if (capacity[0] < count) throw new Error('赛段没有足够的安全障碍位置');
    const types = shuffled(count === 2 ? [false, true] : [false, true, true], random);
    let cursor = 0;
    for (let remaining = count; remaining > 0; remaining--) {
      const choices = [];
      for (let i = cursor; i < candidates.length; i++) {
        if (capacity[next[i]] >= remaining - 1) choices.push(i);
      }
      const selected = choices[Math.floor(random() * choices.length)];
      const at = candidates[selected];
      const lanes = at >= SUB_ROUTE.entrance - 120 && at <= SUB_ROUTE.landing + 100
        ? LANES.filter(lane => lane !== SUB_ROUTE.lane) : LANES;
      obstacles.push({ at, lane: lanes[Math.floor(random() * lanes.length)], big: types.pop() });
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
  return { obstacles, gates, flights, waters };
}
