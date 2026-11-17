/* Small bicycle model, manual gearbox with an automatic clutch. Shared with Node checks. */
(function(root) {
  'use strict';
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const maxSpeed={ '-1':6.5, 1:8, 2:15, 3:23, 4:32, 5:42 };
  const torque={ '-1':7, 1:9.2, 2:6, 3:3.6, 4:2.3, 5:1.4 };
  function create(){return {x:0,z:12,y:0,yaw:0,speed:0,steer:0,gear:0,rpm:850,health:100,handbrake:false};}
  function shift(car,gear){
    if(!Number.isInteger(gear)||gear < -1||gear > 5)return false;
    if((gear===-1&&car.speed>.6)||(gear>0&&car.speed<-.6))return false;
    car.gear=gear;return true;
  }
  function autoShift(car,road,throttle){
    if(car.gear<=0)return;
    const limit=road.slope>.14||road.surface==='mud'?2:5,speed=Math.abs(car.speed);
    if(car.gear>limit)shift(car,limit);
    else if(car.gear>1&&speed<maxSpeed[car.gear-1]*.55)shift(car,car.gear-1);
    else if(car.gear<limit&&throttle>.2&&speed>maxSpeed[car.gear]*.8)shift(car,car.gear+1);
  }
  function step(car,input,road,dt){
    const throttle=clamp(input.throttle,0,1),brake=clamp(input.brake,0,1);
    car.steer+=(clamp(input.steer,-1,1)-car.steer)*Math.min(dt*7,1);
    const surface=road.surface||'asphalt';
    const grip=surface==='mud'?.48:surface==='gravel'?.7:surface==='grass'?.65:1;
    const resistance=surface==='mud'?1.8:surface==='grass'?.9:surface==='gravel'?.42:.15;
    const direction=Math.sign(car.gear),limit=maxSpeed[car.gear]||1;
    const force=car.gear?direction*torque[car.gear]*throttle*clamp(1-Math.max(0,car.speed*direction)/limit,0,1):0;
    const engineBrake=car.gear&&car.speed*direction>0?(.15+Math.max(0,Math.abs(car.speed)-limit)*.7)*(1-throttle*.85):0;
    const rolling=(resistance+.008*car.speed*car.speed+engineBrake)*dt;
    car.speed=Math.sign(car.speed)*Math.max(0,Math.abs(car.speed)-rolling);
    car.speed+=(force-9.81*(road.slope||0))*dt;
    const stop=(brake*12+(car.handbrake?19:0))*dt;
    car.speed=Math.sign(car.speed)*Math.max(0,Math.abs(car.speed)-stop);
    car.speed=clamp(car.speed,-12,46);
    // ponytail: kinematic tire grip, no suspension/tire solver; upgrade for simulation fidelity.
    car.yaw+=car.speed/2.8*Math.tan(car.steer*.53)*grip/(1+car.speed*car.speed*.003)*dt;
    car.x+=Math.sin(car.yaw)*car.speed*dt;car.z-=Math.cos(car.yaw)*car.speed*dt;
    car.rpm=car.gear?clamp(850+Math.abs(car.speed)/limit*4700+throttle*650,800,6300):850+throttle*4000;
    return car;
  }
  function isParked(car,bay){return Math.abs(car.x-bay.x)<1.5&&Math.abs(car.z-bay.z)<2.4&&Math.cos(car.yaw)<-.93&&Math.abs(car.speed)<.25&&car.gear===-1&&car.handbrake;}
  const api={create,shift,autoShift,step,isParked,maxSpeed};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.DrivePhysics=api;
})(typeof window!=='undefined'?window:globalThis);
