const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const smooth = (a, b, v) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const FLIGHT_LANDING_TIME = .85;
export const FLIGHT_MAX_SPEED = 220;
export const FLIGHT_RAMP_HEIGHT = 1.45;

export function createFlightRecipe(random) {
  const pick = items => items[Math.floor(random() * items.length)];
  return {
    wing: pick(['straight', 'swept', 'delta']),
    profile: pick(['glide', 'arc']),
    trail: pick(['cyan', 'gold', 'mint']),
    duration: Math.round((3.8 + random() * 2.2) * 10) / 10,
    height: Math.round((6 + random() * 4) * 10) / 10,
  };
}

function altitude(recipe, u) {
  if (recipe.profile === 'arc') return FLIGHT_RAMP_HEIGHT * (1 - u)
    + (recipe.height - FLIGHT_RAMP_HEIGHT * .5) * Math.sin(Math.PI * u);
  if (u < .28) return FLIGHT_RAMP_HEIGHT + (recipe.height - FLIGHT_RAMP_HEIGHT) * smooth(0, .28, u);
  if (u < .60) return recipe.height + Math.sin((u - .28) / .32 * Math.PI) * .14;
  return recipe.height * (1 - smooth(.60, 1, u));
}

// The approved demo's deploy / gear / landing sequence, independent of rendering.
export function sampleFlight(recipe, elapsed, speed = 18) {
  const state = { module: recipe, height: 0, deploy: 0, retract: 0, pitch: 0, bank: 0, squash: 0,
    impact: 0, airTime: 0, airborne: false, phase: 'drive', label: '小车行驶' };
  if (!recipe || elapsed < 0) return state;
  if (elapsed < recipe.duration) {
    const u = elapsed / recipe.duration, du = .001;
    state.airborne = true;
    state.airTime = elapsed;
    state.height = altitude(recipe, u);
    state.deploy = smooth(.015, .22, u);
    state.retract = smooth(.10, .28, u) * (1 - smooth(.78, .96, u));
    const dy = (altitude(recipe, clamp(u + du)) - altitude(recipe, clamp(u - du))) / (2 * du * recipe.duration);
    state.pitch = clamp(Math.atan2(dy, Math.max(8, speed)), -.27, .36);
    state.bank = Math.sin(u * Math.PI * 2) * .09 * state.deploy;
    state.phase = u < .22 ? 'transform' : u < .78 ? 'flight' : 'descent';
    state.label = u < .22 ? '展翼 · 收轮' : u < .78 ? '飞机滑翔' : '放轮 · 准备着陆';
  } else {
    const landing = elapsed - recipe.duration;
    state.deploy = 1 - smooth(0, .65, landing);
    state.impact = 1 - clamp(landing / FLIGHT_LANDING_TIME);
    state.squash = -.16 * Math.sin(clamp(landing / .5) * Math.PI) * Math.exp(-landing * 3);
    state.pitch = -.035 * Math.sin(landing * 14) * Math.exp(-landing * 5);
    state.airTime = recipe.duration;
    state.phase = landing < .7 ? 'landing' : 'drive';
    state.label = landing < .7 ? '触地 · 收翼' : '变回小车';
  }
  return state;
}
