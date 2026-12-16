import { clamp, SUB_ROUTE } from './track';
import { FEATURES } from './course-events';

function smooth(value, from, to) {
  const t = clamp((value-from)/(to-from), 0, 1);
  return t*t*(3-2*t);
}
const pickupDepth = -6.6, gripOffset = 2.25, parkedY = 4.65;
// Seconds after entering the shaft. Cruising ends with zero velocity at dock.
const dock = 7.25, grip = 8.8, lock = 9.45, lifted = 11.9;
const overRoad = 13.55, landed = 14.8, released = 15.35, clear = 16.05;

export function sampleSubmarine(elapsed, entrance, outlet, landing, cruiseStretch=1) {
  // Extend only powered travel. Descent, docking and the hoist retain their timing.
  const cruiseStart=1.25;
  const cruiseEnd=cruiseStart+(dock-cruiseStart)*cruiseStretch;
  const age=elapsed<cruiseStart ? elapsed : elapsed<cruiseEnd
    ? cruiseStart+(elapsed-cruiseStart)/cruiseStretch : dock+(elapsed-cruiseEnd);
  const descent=smooth(age,0,1.5);
  const t=clamp((age-1.25)/(dock-1.25),0,1);
  // Derivative of smoothstep gives the powered speed only. Trolley travel is independent.
  const speed=(outlet-entrance)*6*t*(1-t)/((dock-cruiseStart)*cruiseStretch);
  const transfer=smooth(age,lifted,overRoad);
  const progress=entrance+(outlet-entrance)*t*t*(3-2*t)+(landing-outlet)*transfer;
  const lift=smooth(age,lock,lifted), lower=smooth(age,overRoad,landed);
  const height=pickupDepth*descent+(1.75-pickupDepth)*lift-1.75*lower;
  const form=smooth(age,.22,1.65)*(1-smooth(age,lifted,overRoad));
  const pitch=-.3*Math.sin(descent*Math.PI);
  const close=smooth(age,grip,lock), open=smooth(age,landed,released);
  const jawOpen=1-close+open;
  const gripY=gripOffset+.045;
  const hookY=(parkedY+(pickupDepth+gripY-parkedY)*smooth(age,dock,grip))
    +(1.75-pickupDepth)*lift-1.75*lower+(parkedY-gripY)*smooth(age,released,clear);
  const hatchOpen=smooth(age,dock-1.1,dock)*(1-smooth(age,overRoad,landed));
  const wide=smooth(age,dock-1,dock)*(1-smooth(age,released,clear));
  let label;
  if(age<1.65) label='落入方格洞 · 收轮闭壳';
  else if(age<dock-1) label='潜水航行 · 尾桨推进';
  else if(age<dock) label='对准吊装口 · 减速靠停';
  else if(age<grip) label='已停稳 · 夹爪下降';
  else if(age<lock) label='夹爪合拢 · 锁定艇身';
  else if(age<lifted) label='夹牢 · 吊离水面';
  else if(age<overRoad) label='移向路面 · 展开车轮';
  else if(age<landed) label='下放小车 · 车轮着地';
  else label='已落稳 · 夹爪松开';
  return { speed, progress, transfer, height, form, pitch, jawOpen, hookY, hatchOpen, wide, label,
    phaseAge:age, docked: age >= dock, done: age >= clear };
}

// The inlet current runs from the entry shaft to the visible bubble column.
// Catching it carries the sub around the dock and up through the open hatch.
export const JET_LANE = .22;

export function startDive(world, lane, speed) {
  return { time: 0, start: world, lane, speed, canSteer: true, phaseAge: 0, current: 0, jet: null };
}

function jetExit(jet, time) {
  const { outlet, landing, lane: exitLane } = SUB_ROUTE;
  const sweep = 1.02, rise = .40, launch = .50;
  const u = clamp(time / sweep, 0, 1);
  const nearHatch = outlet - 4;
  const exitPace = 14;
  // A Hermite segment matches entry speed, slows under the opening and
  // joins the vertical lift with a small amount of forward momentum.
  const h = u*u*(3-2*u);
  let world = jet.world + (nearHatch-jet.world)*h
    + sweep*(jet.speed*u*(1-u)*(1-u) - exitPace*u*u*(1-u));
  let speed = (nearHatch-jet.world)*6*u*(1-u)/sweep
    + jet.speed*(1-u)*(1-3*u) + exitPace*u*(3*u-2);
  const v = clamp((time-sweep)/rise,0,1);
  const w = clamp((time-sweep-rise)/launch,0,1);
  const lift = smooth(v,0,1);
  const form = 1-smooth(v,.20,.98);
  const side = jet.lane + (-.24-jet.lane)*smooth(u,0,.34);
  const lane = side+(exitLane-side)*smooth(u,.34,.93);
  const hatchOpen = smooth(u,.58,.90)*(1-smooth(w,.68,1));
  world += exitPace*rise*v;
  // Accelerate away only after the nose and rear axle clear the shaft.
  const launchPace = 2*(landing-nearHatch-exitPace*rise)/launch-exitPace;
  world += launch*(exitPace*w + .5*(launchPace-exitPace)*w*w);
  speed += (launchPace-exitPace)*w;
  return { progress: world, lane, speed, height: pickupDepth*(1-lift),
    pitch: .16*Math.sin(v*Math.PI), form, wide: 0, docked: false, transfer: 0,
    jawOpen: 1, hookY: parkedY, hatchOpen, phaseAge: dock, done: w>=1,
    label: u<1 ? '喷流近线 · 直达出水口' : '借流出水 · 接回赛道' };
}

export function stepDive(dive, lane, targetLane, dt) {
  if (dive.jet) {
    dive.jet.time += dt;
    return jetExit(dive.jet,dive.jet.time);
  }
  const inCurrent = dive.canSteer && dive.phaseAge>=1.65 && Math.abs(lane-JET_LANE)<.14;
  dive.current += ((inCurrent ? 1 : 0)-dive.current)*(1-Math.exp(-6*dt));
  const flowRate = 1 + 2.15*dive.current;
  dive.time += dt*flowRate;
  const coast = .12, rate = 2.55;
  const drift = dive.speed*coast*.5;
  const u = clamp(dive.time/coast,0,1);
  const pose = sampleSubmarine(dive.time*rate,dive.start+drift,SUB_ROUTE.outlet,
    SUB_ROUTE.landing,SUB_ROUTE.cruiseStretch);
  pose.progress -= drift*(1-u)*(1-u);
  pose.speed = (pose.speed*rate + dive.speed*(1-u))*flowRate;
  const age = pose.phaseAge;
  dive.phaseAge = age;
  dive.canSteer = age<5.85;
  if (age>=1.65 && dive.canSteer) {
    pose.lane = lane+(targetLane-lane)*(1-Math.exp(-7*dt));
    dive.returnLane = pose.lane;
    if (Math.abs(pose.progress-FEATURES.jet)<24 && Math.abs(pose.lane-JET_LANE)<.17) {
      dive.jet = { time: 0, lane: pose.lane, world: pose.progress, speed: pose.speed };
      dive.canSteer = false;
      return jetExit(dive.jet,0);
    }
    pose.label = inCurrent ? '顺流加速 · 对准气泡柱' : '向中线拖动 · 对准青色流环';
  } else if (age>=5.85) {
    const blend = smooth(age,5.85,7.25);
    pose.lane = (dive.returnLane ?? SUB_ROUTE.lane)*(1-blend)+SUB_ROUTE.lane*blend;
  } else {
    pose.lane = dive.lane + (SUB_ROUTE.lane-dive.lane)*smooth(dive.time,0,.8);
  }
  return pose;
}
