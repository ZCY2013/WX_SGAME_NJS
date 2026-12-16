import { CAR_DISTANCE, FINISH, HAIRPIN, LANE_SCALE, WORLD_SCALE, roadCenter, roadPoint, roadYaw, clamp } from './track';

export default class CameraRig {
  reset(game) {
    const world = Math.min(game.progress + CAR_DISTANCE, FINISH);
    this.x = roadCenter(world - 35) + game.lane * LANE_SCALE * 0.16;
    this.lookDistance = 18;
    this.lookX = roadCenter(world + this.lookDistance / WORLD_SCALE);
    this.distance = 9.5;
    this.elevation = game.waterPose?.height ?? game.flightPose?.height ?? 0;
    this.airBlend = 0;
    this.followTurn(world, game.lane);
  }

  update(game, dt) {
    const world = Math.min(game.progress + CAR_DISTANCE, FINISH);
    const speedAmount = clamp((game.speed - 165) / 140, 0, 1);
    const follow = 1 - Math.exp(-6 * dt);
    const preview = 1 - Math.exp(-5 * dt);
    const distanceBlend = 1 - Math.exp(-3 * dt);
    // Follow the lift with a level horizon and keep the camera below the tunnel arch.
    const elevation=game.events?.railPose ? game.events.railPose.height*.45
      : game.waterPose?.height ?? game.flightPose?.height ?? 0;
    this.elevation += (elevation - this.elevation) * (1 - Math.exp(-9 * dt));
    this.airBlend += ((game.flightPose?.deploy || 0) - this.airBlend) * follow;
    this.x += (roadCenter(world - 35) + game.lane * LANE_SCALE * 0.16 - this.x) * follow;
    this.lookDistance += (18 + speedAmount * 3 - this.lookDistance) * distanceBlend;
    this.lookX += (roadCenter(world + this.lookDistance / WORLD_SCALE)
      + game.lane * LANE_SCALE * 0.08 - this.lookX) * preview;
    this.distance += (9.5 + speedAmount * 0.7 + this.airBlend * 3 - this.distance) * distanceBlend;
    this.followTurn(world, game.lane);
  }

  followTurn(world, lane) {
    this.z = -world * WORLD_SCALE + this.distance;
    this.lookZ = -world * WORLD_SCALE - this.lookDistance;
    if (world < HAIRPIN.start - 210) return;
    const centre = roadPoint(world, lane * LANE_SCALE * .16);
    const yaw = roadYaw(world - 12);
    const look = roadPoint(world + this.lookDistance / WORLD_SCALE, lane * LANE_SCALE * .08);
    this.x = centre.x + Math.sin(yaw) * this.distance;
    this.z = centre.z + Math.cos(yaw) * this.distance;
    this.lookX = look.x;
    this.lookZ = look.z;
  }
}
