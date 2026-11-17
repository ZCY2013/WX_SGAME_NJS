import * as CANNON from 'cannon-es';
import { TUNNELS, ROAD_POINTS, LANE_SCALE, WORLD_SCALE, roadCenter, roadPoint, roadYaw, clamp } from './track';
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
    ground.position.y = -1;
    ground.quaternion.setFromEuler(-Math.PI / 2, 0, 0);
    this.world.addBody(ground);
    // Merge straight sections; only bends need short collider slabs.
    for (let index = 1; index < ROAD_POINTS.length; index++) {
      const [start, from] = ROAD_POINTS[index - 1];
      const [end, to] = ROAD_POINTS[index];
      const step = from === to ? end - start : 40;
      for (let at = start; at < end; at += step) {
        const next = Math.min(at + step, end);
        const depth = (next - at) * WORLD_SCALE;
        const startX = roadCenter(at);
        const endX = roadCenter(next);
        const slab = new CANNON.Body({
          mass: 0,
          shape: new CANNON.Box(new CANNON.Vec3(6.3, 0.15, Math.hypot(endX - startX, depth) / 2 + 0.04)),
        });
        slab.position.set((startX + endX) / 2, -0.15, -(at + next) * WORLD_SCALE / 2);
        slab.quaternion.setFromEuler(0, -Math.atan2(endX - startX, depth), 0);
        this.world.addBody(slab);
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
  }

  reset(obstacles = this.obstacles) {
    if (obstacles.length !== this.bodies.length) throw new Error('障碍布局与物理对象数量不一致');
    this.obstacles = obstacles;
    this.world.accumulator = 0;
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
      body.position.set(point.x, item.big ? 0.75 : 0.65, point.z);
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
      this.world.step(1 / 60, dt, 4);
    }
  }
}
