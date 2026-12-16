import { clamp, LANE_SCALE, CAR_DISTANCE } from './track';
import { iceGrip, gust } from './course-events';

function spring() {
  return { position: 0, velocity: 0 };
}

function stepSpring(state, target, stiffness, damping, dt) {
  state.velocity += ((target - state.position) * stiffness - state.velocity * damping) * dt;
  state.position += state.velocity * dt;
}

export default class VehicleMotion {
  constructor() {
    this.reset(0);
  }

  reset(speed) {
    this.roll = spring();
    this.pitch = spring();
    this.heave = spring();
    this.steerYaw = 0;
    this.previousSpeed = speed;
    this.lateralSpeed = 0;
  }

  update(game, dt) {
    if (dt <= 0) return;
    const beforeLane = game.lane;
    let aim=game.targetLane;
    const world=game.progress+CAR_DISTANCE;
    const grip=game.events ? iceGrip(world,game.lane) : 0;
    if(game.events){
      const events=game.events;
      const push=gust(world,game.flightPose.airborne)*events.windSide*.42;
      events.windOffset+=(push-events.windOffset)*(1-Math.exp(-3*dt));
      aim=clamp(aim+events.windOffset,-.82,.82);
      if(grip>0){
        // Low traction preserves lateral velocity after the player eases the steering.
        const requested=clamp((aim-game.lane)*5,-1.4,1.4);
        events.iceVelocity+=(requested-events.iceVelocity)*(1-Math.exp(-3.5*dt));
      }else events.iceVelocity=clamp(this.lateralSpeed/LANE_SCALE,-1.4,1.4);
    }
    const sliding = game.drift?.active;
    if (sliding) aim = clamp(aim - .07, -.82, .82);
    const normalStep=(aim-game.lane)*(1-Math.exp(-(sliding ? 6.5 : 18)*dt));
    game.lane=clamp(game.lane+normalStep*(1-grip)+(game.events?.iceVelocity || 0)*dt*grip,-.82,.82);
    this.lateralSpeed = (game.lane - beforeLane) * LANE_SCALE / dt;
    const acceleration = (game.speed - this.previousSpeed) * 0.1 / dt;
    this.previousSpeed = game.speed;
    const rollTarget = clamp(this.lateralSpeed * 0.025, -0.13, 0.13);
    const pitchTarget = clamp(acceleration * 0.007, -0.10, 0.075);
    const yawTarget = clamp(-Math.atan2(this.lateralSpeed, Math.max(8, game.speed * 0.1)), -0.20, 0.20)
      - (sliding ? .30 : 0);
    this.steerYaw += (yawTarget - this.steerYaw) * (1 - Math.exp(-14 * dt));
    // Substeps keep the springs stable across both 30 and 60 fps.
    const steps = Math.ceil(dt / (1 / 120));
    const step = dt / steps;
    for (let i = 0; i < steps; i++) {
      stepSpring(this.roll, rollTarget, 145, 15, step);
      stepSpring(this.pitch, pitchTarget, 135, 13, step);
      stepSpring(this.heave, 0, 190, 11, step);
    }
    this.heave.position = clamp(this.heave.position, -0.17, 0.14);
  }

  land() {
    this.heave.velocity -= 1.9;
    this.pitch.velocity -= 0.38;
  }

  impact(side, speed) {
    const strength = clamp(speed / 225, 0.35, 1.3);
    this.roll.velocity += side * 1.5 * strength;
    this.pitch.velocity -= 0.9 * strength;
    this.heave.velocity -= 0.9 * strength;
  }
}
