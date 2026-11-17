export const GATES = [{ at: 1050 }, { at: 3750 }];
export const FINISH = 48000;
export const COURSE_ID = 'endurance-random-v2';
export const STAGE_LENGTH = 6000;
export const STAGES = ['起步热身', '连弯练习', '桥梁穿行', '隧道节奏', '换道挑战', '跳台连线', '综合挑战', '终点冲刺']
  .map((name, index) => ({ name, number: index + 1, start: index * STAGE_LENGTH, end: (index + 1) * STAGE_LENGTH }));
export const SPEED = { simple: 165, simpleBoost: 260, advanced: 225, boost: 320 };
export const CAR_DISTANCE = 100;
export const BOOST_SECONDS = 3;
export const RAMPS = [480, 3100];
export const BRIDGES = [[1380, 1720], [4000, 4320]];
export const TUNNELS = [[2160, 2760], [4580, 5180]];
export const WORLD_SCALE = 0.1;
export const LANE_SCALE = 5.8;
export const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

// Quintic joins keep both heading and curvature continuous. The tunnel
// approaches, bridges and finish remain straight in the same coordinate space.
export const ROAD_POINTS = [
  [-300, -2.8], [320, 4], [TUNNELS[0][0] - 1250, 0],
  [TUNNELS[0][1] + 100, 0], [3095, -1.8],
  [TUNNELS[1][0] - 1250, 0], [STAGE_LENGTH, 0],
];

// Each later stage varies bend direction, tunnel length and obstacle lanes.
// Gates and bridges sit on straight sections; every tunnel has a clear approach.
const tunnelLengths = [700, 850, 600, 900, 750, 850, 700];
for (let index = 1; index < STAGES.length; index++) {
  const base = index * STAGE_LENGTH;
  const side = index % 2 ? -1 : 1;
  const tunnelStart = base + 3400;
  const tunnelEnd = tunnelStart + tunnelLengths[index - 1];
  GATES.push({ at: base + 1350 }, { at: base + 5500 });
  RAMPS.push(base + 450, base + 4650);
  BRIDGES.push([base + 1750, base + 2150]);
  TUNNELS.push([tunnelStart, tunnelEnd]);
  ROAD_POINTS.push([base + 450, side * (2.8 + index % 3 * 0.35)], [base + 1050, 0],
    [tunnelEnd + 100, 0], [base + 4850, -side * 2.8], [base + 5350, 0], [base + STAGE_LENGTH, 0]);
}
ROAD_POINTS.push([FINISH + 700, 0]);

export function stageAt(world) {
  return STAGES[clamp(Math.floor(world / STAGE_LENGTH), 0, STAGES.length - 1)];
}

function roadSegment(world) {
  for (let i = 1; i < ROAD_POINTS.length; i++) {
    if (world <= ROAD_POINTS[i][0]) return [ROAD_POINTS[i - 1], ROAD_POINTS[i]];
  }
  return [ROAD_POINTS[ROAD_POINTS.length - 2], ROAD_POINTS[ROAD_POINTS.length - 1]];
}

export function roadCenter(world) {
  const [[start, from], [end, to]] = roadSegment(world);
  const t = clamp((world - start) / (end - start), 0, 1);
  const blend = t * t * t * (10 + t * (-15 + 6 * t));
  return from + (to - from) * blend;
}

export function roadSlope(world) {
  const [[start, from], [end, to]] = roadSegment(world);
  const t = clamp((world - start) / (end - start), 0, 1);
  return (to - from) * 30 * t * t * (1 - t) * (1 - t) / ((end - start) * WORLD_SCALE);
}

export const roadYaw = world => -Math.atan(roadSlope(world));

export function roadPoint(world, offset = 0) {
  const slope = roadSlope(world);
  const normal = 1 / Math.hypot(1, slope);
  return { x: roadCenter(world) + offset * normal, z: -world * WORLD_SCALE + offset * slope * normal };
}
