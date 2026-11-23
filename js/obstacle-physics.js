import * as CANNON from 'cannon-es';
import { TUNNELS, WATER_SLOTS, ROAD_POINTS, LANE_SCALE, WORLD_SCALE, SUB_ROUTE, SHAFTS, roadCenter, roadPoint, roadYaw, clamp } from './track';
import { WATER_DEPTH, shoreHeight } from './water-motion';
import { OBSTACLE_COUNT } from './run-layout';

export default class ObstaclePhysics {
  constructor() {
    this.world = new CANNON.World({ gravity: new CANNON.Vec3(0, -9.81, 0), allowSleep: true });
    this.world.broadphase = new CANNON.SAPBroadphase(this.world);
    this.world.broadphase.axisIndex = 2;
    this.world.solver.iterations = 8;
    this.world.defaultContactMaterial.friction = 0.45;
    this.world.defaultContactMaterial.restitution = 0.22;
    const ground = new CANNON.Body({ mass: 0, shape: new CANNON.Plane() });
    ground.position.y = -9;
    this.waterSlabs = [];
    ground.quaternion.setFromEuler(-Math.PI / 2, 0, 0);
    this.world.addBody(ground);
    const terrain = (from, to, x, width) => {
      const body = new CANNON.Body({ mass: 0, shape: new CANNON.Box(
        new CANNON.Vec3(width / 2, .5, (to - from) * WORLD_SCALE / 2)) });
      body.position.set(x, -1.5, -(to + from) * WORLD_SCALE / 2);
      this.world.addBody(body);
    };
    const cavernStart = SUB_ROUTE.entrance-160, cavernEnd = SUB_ROUTE.landing+70;
    terrain(-1500, cavernStart, 0, 900);
    for (const side of [-1,1]) terrain(cavernStart, cavernEnd, side*228, 444);
    let previous = cavernEnd;
    for (const slot of WATER_SLOTS) {
      terrain(previous, slot.start, 0, 900);
      for (const side of [-1, 1]) terrain(slot.start, slot.end, side * 230, 440);
      previous = slot.end;
    }
    terrain(previous, ROAD_POINTS[ROAD_POINTS.length - 1][0] + 1500, 0, 900);
    // Merge straight sections; only bends need short collider slabs.
    for (let index = 1; index < ROAD_POINTS.length; index++) {
      const [start, from] = ROAD_POINTS[index - 1];
      const [end, to] = ROAD_POINTS[index];
      const step = from === to ? end - start : 40;
      const cuts = WATER_SLOTS.flatMap(slot => [slot.start, slot.enter, slot.leave, slot.end,
        ...Array.from({length: 7}, (_, i) => slot.start + (slot.enter - slot.start) * (i+1)/8),
        ...Array.from({length: 7}, (_, i) => slot.leave + (slot.end - slot.leave) * (i+1)/8),
      ]).concat(SHAFTS.flatMap(s => [s.at-s.halfLength,s.at+s.halfLength])).filter(at => at > start && at < end);
      for (let at = start; at < end;) {
        const next = Math.min(at + step, end, ...cuts.filter(cut => cut > at));
        const depth = (next - at) * WORLD_SCALE;
        const startX = roadCenter(at);
        const endX = roadCenter(next);
        const shaft = SHAFTS.find(s => at >= s.at-s.halfLength && next <= s.at+s.halfLength);
        if (shaft) {
          const x = SUB_ROUTE.lane*LANE_SCALE, half = SUB_ROUTE.halfWidth;
          const strips = [[-6.3,x-half],[x+half,6.3]];
          if (shaft.at === SUB_ROUTE.outlet) strips.push([x-half,x+half]);
          for (const [left,right] of strips) {
            const body = new CANNON.Body({mass:0,shape:new CANNON.Box(new CANNON.Vec3((right-left)/2,.15,depth/2))});
            body.position.set((left+right)/2,-.15,-(at+next)*WORLD_SCALE/2);
            this.world.addBody(body);
            if (left === x-half) this.hatch = body;
          }
          at = next;
          continue;
        }
        const slab = new CANNON.Body({
          mass: 0,
          shape: new CANNON.Box(new CANNON.Vec3(6.3, 0.15, Math.hypot(endX - startX, depth) / 2 + 0.04)),
        });
        slab.position.set((startX + endX) / 2, -0.15, -(at + next) * WORLD_SCALE / 2);
        slab.quaternion.setFromEuler(0, -Math.atan2(endX - startX, depth), 0);
        this.world.addBody(slab);
        const slot = WATER_SLOTS.find(slot => at >= slot.start && next <= slot.end);
        if (slot) this.waterSlabs.push({ slab, slot, from: at, to: next, yaw: -Math.atan2(endX - startX, depth) });
        at = next;
      }
    }
    for (const [start, end] of TUNNELS) {
      for (const side of [-1, 1]) {
        const wall = new CANNON.Body({
          mass: 0, shape: new CANNON.Box(new CANNON.Vec3(0.3, 1.6, (end - start) * WORLD_SCALE / 2)),
        });
        wall.position.set(side * 7.1, 1.6, -(start + end) * WORLD_SCALE / 2);
        this.world.addBody(wall);
      }
    }
    this.obstacles = [];
    this.bodies = Array.from({ length: OBSTACLE_COUNT }, () => {
      const body = new CANNON.Body({
        mass: 0,
        linearDamping: 0.16, angularDamping: 0.25,
        sleepSpeedLimit: 0.22, sleepTimeLimit: 1,
      });
      this.world.addBody(body);
      return body;
    });
    // The static shapes were positioned after construction. Sort them at their
    // track coordinates on the first broadphase pass, including the shaft rims.
    for (const body of this.world.bodies) body.aabbNeedsUpdate = true;
  }

  reset(obstacles = this.obstacles, waters = this.waters || []) {
    this.setHatch(0);
    if (obstacles.length !== this.bodies.length) throw new Error('障碍布局与物理对象数量不一致');
    this.obstacles = obstacles;
    this.waters = waters;
    for (const { slab, slot, from, to, yaw } of this.waterSlabs) {
      const depth = waters.some(active => active.start === slot.start) ? WATER_DEPTH : 0;
      const a = shoreHeight(slot, from, depth), b = shoreHeight(slot, to, depth);
      slab.position.y = -.15 + (a + b) / 2;
      slab.quaternion.setFromEuler(Math.atan2(b-a, (to-from)*WORLD_SCALE), yaw, 0, 'YXZ');
      slab.aabbNeedsUpdate = true;
    }
    this.stepRemainder = 0;
    this.bodies.forEach((body, i) => {
      const item = obstacles[i];
      if (body.obstacleKind !== Boolean(item.big)) {
        if (body.shapes.length) body.removeShape(body.shapes[0]);
        body.addShape(item.big ? new CANNON.Box(new CANNON.Vec3(1.2, 0.75, 0.425))
          : new CANNON.Cylinder(0.6, 0.7, 1.3, 12));
        body.obstacleKind = Boolean(item.big);
      }
      body.mass = 0;
      body.type = CANNON.Body.STATIC;
      body.updateMassProperties();
      const point = roadPoint(item.at, item.lane * LANE_SCALE);
      const water = waters.some(slot => item.at >= slot.enter && item.at <= slot.leave);
      body.position.set(point.x, (item.big ? .75 : .65) - (water ? WATER_DEPTH : 0), point.z);
      body.quaternion.setFromEuler(0, roadYaw(item.at), 0);
      body.previousPosition.copy(body.position);
      body.interpolatedPosition.copy(body.position);
      body.previousQuaternion.copy(body.quaternion);
      body.interpolatedQuaternion.copy(body.quaternion);
      body.velocity.setZero();
      body.angularVelocity.setZero();
      body.force.setZero();
      body.torque.setZero();
      body.aabbNeedsUpdate = true;
      body.sleep();
    });
    this.world.broadphase.dirty = true;
  }

  setHatch(open) {
    const x = SUB_ROUTE.lane*LANE_SCALE + open*(2*SUB_ROUTE.halfWidth+.08);
    if (this.hatch.position.x === x) return;
    this.hatch.position.x=x;
    this.hatch.aabbNeedsUpdate=true;
    this.world.broadphase.dirty=true;
  }

  hit(index, carLane, speed) {
    const body = this.bodies[index];
    if (body.mass > 0) return;
    const item = this.obstacles[index];
    const side = item.lane < carLane ? -1 : 1;
    const strength = clamp(speed / 165, 0.5, 1.7);
    body.type = CANNON.Body.DYNAMIC;
    body.mass = item.big ? 12 : 5;
    body.updateMassProperties();
    body.wakeUp();
    body.applyImpulse(
      new CANNON.Vec3(side * body.mass * 3.8 * strength, body.mass * 3.0, -body.mass * 10 * strength),
      new CANNON.Vec3(-side * 0.22, 0.3, 0.3)
    );
    this.world.broadphase.dirty = true;
  }

  update(dt) {
    if (dt > 0 && this.bodies.some(body => body.mass > 0 && body.sleepState !== CANNON.Body.SLEEPING)) {
      // Keep the four-step frame budget deterministic even when rendering a basin
      // is expensive. Cannon's elapsed-time overload may drop steps on a busy frame.
      const step = 1 / 60;
      this.stepRemainder += Math.min(dt, step * 4);
      while (this.stepRemainder + 1e-10 >= step) {
        this.world.step(step);
        this.stepRemainder = Math.max(0, this.stepRemainder - step);
      }
    }
  }
}
