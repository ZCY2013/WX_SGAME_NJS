const assert=require('node:assert/strict');
const P=require('./physics');
const input={throttle:1,brake:0,steer:0};
function drive(gear,road,seconds=5,custom=input){const c=P.create();P.shift(c,gear);for(let i=0;i<seconds*60;i++)P.step(c,custom,road,1/60);return c;}
assert.equal(drive(0,{slope:0}).speed,0,'neutral cannot propel the car');
assert.ok(drive(1,{slope:0}).speed>drive(5,{slope:0}).speed,'first gear has greater launch torque');
assert.ok(drive(1,{slope:.2}).speed>3,'low gear climbs a 20% grade');
assert.ok(drive(5,{slope:.2}).speed<0,'high gear cannot climb the same grade');
assert.ok(drive(-1,{slope:0}).z>12,'reverse travels backwards');
assert.ok(drive(1,{slope:0,surface:'mud'}).speed<drive(1,{slope:0,surface:'asphalt'}).speed,'mud increases rolling resistance');
const car=drive(2,{slope:0});
assert.equal(P.shift(car,-1),false,'cannot engage reverse at forward speed');
assert.equal(P.shift(car,NaN),false);
for(let i=0;i<120;i++)P.step(car,{throttle:0,brake:1,steer:0},{slope:0},1/60);
assert.equal(car.speed,0,'service brake stops the vehicle');
assert.equal(P.shift(car,-1),true);
car.handbrake=true;
for(let i=0;i<60;i++)P.step(car,input,{slope:.25},1/60);
assert.equal(Math.abs(car.speed),0,'parking brake holds on a grade');
const low=P.create(),high=P.create();low.speed=high.speed=20;low.gear=1;high.gear=5;
for(let i=0;i<120;i++){P.step(low,{throttle:0,brake:0,steer:0},{slope:-.1},1/60);P.step(high,{throttle:0,brake:0,steer:0},{slope:-.1},1/60);}
assert.ok(low.speed<high.speed-5,'low gear supplies engine braking on descent');
const fwd=drive(1,{slope:0},2,{...input,steer:.5}),rev=drive(-1,{slope:0},2,{...input,steer:.5});
assert.ok(fwd.yaw>0&&rev.yaw<0,'reverse inverts the steering response');
const bay={x:0,z:4},parked={...P.create(),x:0,z:4,yaw:Math.PI,gear:-1,handbrake:true};
assert.equal(P.isParked(parked,bay),true);
for(const change of [{speed:2},{gear:1},{handbrake:false},{yaw:0},{x:4},{z:9}])assert.equal(P.isParked({...parked,...change},bay),false,'parking requires position, heading, reverse gear, stop and handbrake');
console.log('PASS: gearbox, torque, slopes/rollback, reverse, terrain resistance, braking, engine braking, steering and parking conditions.');
