import { createFlightRecipe, sampleFlight } from '../../js/flight-motion';
import { random, clamp, smooth } from '../flight-demo/sequence';
import { waterMotion, shoreHeight } from '../../js/water-motion';
export { clamp, smooth };
export const SPEED = 18, ROAD_HEIGHT = 3;

export function compose(seed, mode = 'mixed', duration = 5.5) {
  const rng = random(seed);
  let start = 2.5;
  const kinds = mode === 'water' ? ['water'] : mode === 'chain' ? ['water', 'water', 'water']
    : ['water', 'flight', rng() > .5 ? 'water' : 'flight'];
  const modules = kinds.map((kind, index) => {
    const recipe = createFlightRecipe(rng);
    const module = { ...recipe, kind, index, start, down: 2.2, duration: kind === 'water' ? duration + (index ? rng() * 1.5 : 0) : recipe.duration };
    module.enter = start + (kind === 'water' ? module.down : 0);
    module.leave = module.enter + module.duration;
    module.end = module.leave + (kind === 'water' ? 2.4 : .85);
    start = module.end + 3;
    return module;
  });
  return { seed, mode, modules, total: modules.at(-1).end + 2 };
}

export function groundHeight(plan, distance) {
  const time = distance / SPEED;
  for (const m of plan.modules) if (m.kind === 'water') {
    if (time >= m.start && time <= m.end) return ROAD_HEIGHT + shoreHeight(m, time, ROAD_HEIGHT);
  }
  return ROAD_HEIGHT;
}

export function sample(plan, time) {
  time = clamp(time, 0, plan.total);
  const m = plan.modules.find(m => time < m.end + 1) || plan.modules.at(-1);
  const distance = time * SPEED, ground = groundHeight(plan, distance);
  const state = { time, distance, module: m, kind: m.kind, height: ground, deploy: 0, retract: 0,
    pitch: 0, bank: 0, squash: 0, impact: 0, airTime: 0, airborne: false,
    boat: 0, gear: 0, spray: 0, wake: 0, phase: 'drive', label: '小车行驶' };
  if (m.kind === 'flight') {
    if (time >= m.start - 10 / SPEED && time < m.start) {
      state.height += 1.45 * (time - m.start + 10 / SPEED) / (10 / SPEED);
      state.pitch = .14; state.phase = 'ramp'; state.label = '冲上跳台';
    } else if (time >= m.start) {
      Object.assign(state, sampleFlight(m, time - m.start, SPEED));
      state.height += ROAD_HEIGHT;
    }
    return state;
  }
  const slope = (groundHeight(plan, distance + .1) - groundHeight(plan, distance - .1)) / .2;
  const water = waterMotion(m, time);
  return { ...state, ...water, pitch: Math.atan(slope) + water.pitch, height: ground + water.height };
}
