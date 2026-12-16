export const GATES = [{ at: 1100 }, { at: 4790 }];
// Final right-hand hairpin, parameterized by centre-line distance.
export const HAIRPIN = { start: 11530, radius: 15, end: 11530 + 150 * Math.PI };
export const FINISH = 12360;
export const RACE_SECONDS = 90;
export const CLOCK_RATE = 2;
export const COURSE_ID = 'alpine-hairpin-v4';
export const STAGE_LENGTH = 7200;
export const STAGES = ['起步热身', '终点冲刺']
  .map((name, index) => ({ name, number: index + 1, start: index * STAGE_LENGTH, end: Math.min(FINISH, (index + 1) * STAGE_LENGTH) }));
export const SPEED = { simple: 165, simpleBoost: 260, advanced: 225, boost: 320 };
export const CAR_DISTANCE = 100;
export const BOOST_SECONDS = 3;
export const NITRO_CHARGES = 3;
export const RAMPS = [480, 4040];
export const BRIDGES = [[1240, 1580], [4990, 5310]];
export const TUNNELS = [[2660, 3260], [5720, 6320]];
export const WORLD_SCALE = 0.1;
// Straight recovery route between the first bridge and the tunnel.
export const SUB_ROUTE = { entrance: 1670, outlet: 2200, landing: 2270, lane: .55, halfWidth: 2.1,
  cruiseStretch: 2.52 };
export const SHAFTS = [
  { at: SUB_ROUTE.entrance, halfLength: 21 },
  { at: SUB_ROUTE.outlet, halfLength: 31 },
];
// Straight approaches between existing bridges, flight corridors and tunnels.
export const WATER_SLOTS = STAGES.map(({ start }, index) => {
  const from = start + (index === 0 ? 6380 : 2650);
  return { start: from, enter: from + 155, leave: from + (index === 0 ? 615 : 915),
    end: from + (index === 0 ? 760 : 1090) };
});
export const LANE_SCALE = 5.8;
export const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

// Quintic joins keep both heading and curvature continuous. The tunnel
// approaches, bridges and finish remain straight in the same coordinate space.
export const ROAD_POINTS = [
  [-300, -2.8], [320, 4], [TUNNELS[0][0] - 1250, 0],
  [TUNNELS[0][1] + 100, 0], [3795, -1.8],
  [TUNNELS[1][0] - 1250, 0], [STAGE_LENGTH, 0],
];

RAMPS.push(7840);
GATES.push({ at: 8860 }, { at: 11290 });
BRIDGES.push([9300, 9700]);
ROAD_POINTS.push([7840, -3], [8540, 0]);
ROAD_POINTS.push([HAIRPIN.start, 0], [HAIRPIN.end, 30], [FINISH + 700, 30]);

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
  if (world >= HAIRPIN.start) return HAIRPIN.radius * (1 - Math.cos(hairpinAngle(world)));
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

const hairpinAngle = world => clamp((world - HAIRPIN.start) * WORLD_SCALE / HAIRPIN.radius, 0, Math.PI);
export const roadYaw = world => world >= HAIRPIN.start ? -hairpinAngle(world) : -Math.atan(roadSlope(world));

export function hairpinDistanceScale(world, lane) {
  if (world < HAIRPIN.start || world >= HAIRPIN.end) return 1;
  return HAIRPIN.radius / (HAIRPIN.radius - lane * LANE_SCALE);
}

export function hairpinSpeedLimit(world, drifting) {
  if (world < HAIRPIN.start - 70 || world >= HAIRPIN.end - 55) return Infinity;
  return drifting ? 194 : 164;
}

export function roadPoint(world, offset = 0) {
  if (world >= HAIRPIN.start) {
    const angle = hairpinAngle(world);
    return { x: HAIRPIN.radius - (HAIRPIN.radius - offset) * Math.cos(angle),
      z: -HAIRPIN.start * WORLD_SCALE - (HAIRPIN.radius - offset) * Math.sin(angle)
        + Math.max(0, world - HAIRPIN.end) * WORLD_SCALE };
  }
  const slope = roadSlope(world);
  const normal = 1 / Math.hypot(1, slope);
  return { x: roadCenter(world) + offset * normal, z: -world * WORLD_SCALE + offset * slope * normal };
}
