import { clamp, LANE_SCALE, WORLD_SCALE, WATER_SLOTS, SUB_ROUTE } from './track';
import { approachSpeed } from './speed-control';

export const FEATURES = {
  mine: { start:2670, end:3210, rubble:2940, lane:-.55 },
  rock: 3730, wind: { start:4170, end:4540 }, truck:5510,
  log: (WATER_SLOTS[0].enter+WATER_SLOTS[0].leave)/2,
  ice: { start:7250, end:7560 }, jet:(SUB_ROUTE.entrance+SUB_ROUTE.outlet)/2,
};

export function easeIn(value) {
  const t=clamp(value,0,1);
  return t*t*(3-2*t);
}

export function railPose(world) {
  const {start,end,lane}=FEATURES.mine;
  const turnStart=start+70, turnEnd=end-95;
  const t=clamp((world-turnStart)/(turnEnd-turnStart),0,1);
  // Quintic easing matches the level approach with zero slope and curvature.
  const angle=2*Math.PI*t*t*t*(10+t*(-15+6*t));
  const angularSlope=2*Math.PI*30*t*t*(1-t)*(1-t)/((turnEnd-turnStart)*WORLD_SCALE);
  const lateral=-1.35*Math.sin(angle);
  const dx=-1.35*Math.cos(angle)*angularSlope;
  const clearance=1.15*Math.sin(Math.PI*t)**2;
  const dy=2.25*Math.sin(angle)*angularSlope+1.15*Math.PI*Math.sin(2*Math.PI*t)/((turnEnd-turnStart)*WORLD_SCALE);
  return { lane:lane+lateral/LANE_SCALE, height:clearance+2.25*(1-Math.cos(angle)), roll:-angle,
    yaw:-Math.atan(dx), pitch:Math.atan2(dy,Math.hypot(1,dx)), stretch:Math.hypot(1,dx,dy) };
}

export function railForm(world) {
  return easeIn((world-FEATURES.mine.start)/48)*easeIn((FEATURES.mine.end-world)/52);
}

export function railSpeed(world, speed, entryPace, dt) {
  const { start, end } = FEATURES.mine;
  const pull = easeIn((world-start)/70)*easeIn((end-world)/155);
  return approachSpeed(speed,entryPace+(285-entryPace)*pull,190,235,dt);
}

export function iceEdge(world) {
  const {start,end}=FEATURES.ice;
  return 1+.55*Math.cos(2*Math.PI*(world-start)/(end-start));
}

export function iceGrip(world,lane) {
  const {start,end}=FEATURES.ice;
  if(world<=start || world>=end) return 0;
  return easeIn((world-start)/28)*easeIn((end-world)/32)*easeIn((lane*LANE_SCALE-iceEdge(world))/.8);
}

export function gust(world,airborne) {
  return airborne ? easeIn((world-FEATURES.wind.start)/75)*easeIn((FEATURES.wind.end-world)/85) : 0;
}

export function rockPose(time,side) {
  const travel=easeIn((time-.38)/1.05);
  return { x:side*(10.8-7.35*travel),
    y:1.02+5.4*(1-travel*travel)+.55*Math.sin(Math.PI*travel),
    rotation:side*travel*5.2, shadow:.28+.72*travel };
}

export function truckX(time,side) {
  return side*(11-22*easeIn((time-.48)/3.45));
}

export function logPose(time,side) {
  return { x:side*(3.5+.34*Math.sin(time*.83)), angle:.48+Math.sin(time*.91)*.65 };
}

export function newCourseEvents(seed) {
  return { side:seed%2?1:-1, windSide:seed%4<2?-1:1, rockTime:0, truckTime:0,
    hits:new Set(), onRail:false, railBlend:0, railPose:null, windOffset:0, iceVelocity:0, jetUsed:false };
}

// Activate each crossing once on approach. Braking or waiting lets traffic clear.
export function stepCrossings(events,before,world,dt) {
  for(const [at,lead,key] of [[FEATURES.rock,245,'rockTime'],[FEATURES.truck,330,'truckTime']]){
    const start=at-lead;
    if(world<start || before>at+150) continue;
    const fraction=before>=start?1:(world-start)/Math.max(.001,world-before);
    events[key]+=dt*clamp(fraction,0,1);
  }
}

export function crossingHit(events,lane,world,elapsed,boat) {
  const x=lane*LANE_SCALE, side=events.side;
  const rock=rockPose(events.rockTime,side);
  if(Math.abs(world-FEATURES.rock)<22 && rock.y<2.25 && Math.abs(x-rock.x)<1.83)
    return {id:'rock',name:'撞上落石',x:rock.x,heavy:true};
  const truck=truckX(events.truckTime,side);
  if(Math.abs(world-FEATURES.truck)<21 && Math.abs(x-truck)<3.12)
    return {id:'truck',name:'碰到运木车',x:truck,heavy:true};
  if(!events.onRail && Math.abs(world-FEATURES.mine.rubble)<22 && Math.abs(x+2.2)<1.7)
    return {id:'rubble',name:'碰到碎石堆',x:-2.2,heavy:true};
  if(boat>.6 && Math.abs(world-FEATURES.log)<42){
    const log=logPose(elapsed,side), dx=x-log.x, dz=(FEATURES.log-world)*WORLD_SCALE;
    const c=Math.cos(log.angle), s=Math.sin(log.angle);
    const along=clamp(dx*c-dz*s,-1.85,1.85);
    if(Math.abs(dx-along*c)<1.22 && Math.abs(dz+along*s)<1.65)
      return {id:'log',name:'碰到浮木',x:log.x,heavy:false};
  }
  return null;
}
