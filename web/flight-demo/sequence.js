import { createFlightRecipe, sampleFlight, FLIGHT_RAMP_HEIGHT } from '../../js/flight-motion';

export const SPEED = 18;
export const RAMP_HEIGHT = FLIGHT_RAMP_HEIGHT;
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

export function random(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6D2B79F5) >>> 0;
    let v = Math.imul(state ^ state >>> 15, state | 1);
    v ^= v + Math.imul(v ^ v >>> 7, v | 61);
    return ((v ^ v >>> 14) >>> 0) / 4294967296;
  };
}

export function compose(seed, count, custom) {
  const rng = random(seed);
  let launch = 2.6;
  const modules = Array.from({ length: count }, (_, index) => {
    const recipe = custom ? { ...custom } : createFlightRecipe(rng);
    const module = { ...recipe, index, launch, land: launch + recipe.duration, at: launch * SPEED };
    launch = module.land + 2.6;
    return module;
  });
  return { seed, modules, total: modules.at(-1).land + 2.3 };
}

export function sample(plan, time) {
  const t = clamp(time, 0, plan.total);
  const module = plan.modules.find(m => t <= m.land + .8) || plan.modules.at(-1);
  const state = { time: t, module, distance: t * SPEED, height: 0, deploy: 0, retract: 0,
    pitch: 0, bank: 0, squash: 0, impact: 0, airTime: 0, phase: 'approach', label: '加速接近', airborne: false };
  const rampStart = module.launch - 10 / SPEED;
  if (t >= rampStart && t < module.launch) {
    const u = (t - rampStart) / (module.launch - rampStart);
    state.height = RAMP_HEIGHT * u;
    state.pitch = Math.atan2(RAMP_HEIGHT, 10) * smooth(0, .18, u);
    state.squash = -.06 * Math.sin(u * Math.PI);
    state.phase = 'ramp'; state.label = '冲上跳台';
  } else if (t >= module.launch) {
    Object.assign(state, sampleFlight(module, t - module.launch, SPEED));
  }
  return state;
}
