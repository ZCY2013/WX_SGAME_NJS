const clamp = value => Math.max(0, Math.min(1, value));
// Level position, slope and curvature at both ends of a shoreline ramp.
function ease(from, to, value) {
  const u = clamp((value - from) / (to - from));
  return u * u * u * (10 + u * (-15 + 6 * u));
}

export function shoreHeight(m, time, depth) {
  return depth * (-ease(m.start, m.enter, time) + ease(m.leave, m.end, time));
}

export function waterMotion(m, time, clock = time) {
  const state = { boat: 0, gear: 0, spray: 0, wake: 0, height: 0, pitch: 0, bank: 0,
    phase: 'drive', label: '小车行驶' };
  if (time >= m.start && time < m.enter) {
    state.phase = 'downhill'; state.label = '顺坡下行 · 接近水面';
  } else if (time >= m.enter && time < m.leave) {
    const wet = time - m.enter;
    state.boat = ease(0, 1.5, wet);
    state.gear = ease(.12, 1.12, wet);
    const contact = ease(0, .32, wet) * (1 - ease(.32, 1.2, wet));
    state.pitch -= .065 * contact;
    state.spray = ease(0, .26, wet) * (1 - ease(.26, 1.3, wet));
    state.wake = ease(.04, .95, wet);
    state.phase = wet < 1.5 ? 'water-transform' : 'sailing';
    state.label = wet < 1.5 ? '触水收轮 · 展开船底' : '机械快艇 · 乘风滑行';
  } else if (time >= m.leave && time < m.end) {
    const exit = time - m.leave;
    state.gear = 1 - ease(0, .65, exit);
    state.boat = 1 - ease(.7, 2.15, exit);
    state.wake = 1 - ease(0, 1.2, exit);
    state.phase = 'exit'; state.label = exit < .7 ? '缓坡出水 · 放下车轮' : '车轮接地 · 收壳还原';
  }
  // Keep the same wave phase across the shore while the wheels take the load.
  const afloat = ease(m.enter, m.enter + 1.2, time) * (1 - ease(m.leave, m.leave + .75, time));
  state.height += (.055 + .035 * Math.sin(clock * 2.7)) * afloat;
  state.pitch += .016 * Math.sin(clock * 2.1) * afloat;
  state.bank = .019 * Math.sin(clock * 1.7) * afloat;
  return state;
}

export const WATER_DEPTH = 2.8;
export const WATER_LEVEL = -WATER_DEPTH + .35;

export function sampleWaterSection(slot, world, clock) {
  // Parameterize each bank by distance so braking cannot strand a boat on land.
  const exitLength = slot.end - slot.leave;
  const enter = slot.enter / 160, leave = slot.leave / 160;
  const t = world < slot.leave ? world / 160 : leave + (world - slot.leave) / exitLength * 2.4;
  const pose = waterMotion({ start: slot.start / 160, enter, leave, end: leave + 2.4 }, t, clock);
  const surface = shoreHeight(slot, world, WATER_DEPTH);
  pose.height += surface;
  pose.pitch += Math.atan((shoreHeight(slot, world + 1, WATER_DEPTH) - shoreHeight(slot, world - 1, WATER_DEPTH)) / .2);
  return { ...pose, surface, slot };
}
