import { clamp } from './track';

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
