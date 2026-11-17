import { CAR_DISTANCE, FINISH, LANE_SCALE, WORLD_SCALE, roadCenter, clamp } from './track';

export default class CameraRig {
  reset(game) {
    const world = Math.min(game.progress + CAR_DISTANCE, FINISH);
    this.x = roadCenter(world - 35) + game.lane * LANE_SCALE * 0.16;
    this.lookDistance = 18;
    this.lookX = roadCenter(world + this.lookDistance / WORLD_SCALE);
    this.distance = 9.5;
  }

  update(game, dt) {
    const world = Math.min(game.progress + CAR_DISTANCE, FINISH);
    const speedAmount = clamp((game.speed - 165) / 140, 0, 1);
    const follow = 1 - Math.exp(-6 * dt);
    const preview = 1 - Math.exp(-5 * dt);
    const distanceBlend = 1 - Math.exp(-3 * dt);
    this.x += (roadCenter(world - 35) + game.lane * LANE_SCALE * 0.16 - this.x) * follow;
    this.lookDistance += (18 + speedAmount * 3 - this.lookDistance) * distanceBlend;
    this.lookX += (roadCenter(world + this.lookDistance / WORLD_SCALE)
      + game.lane * LANE_SCALE * 0.08 - this.lookX) * preview;
    this.distance += (9.5 + speedAmount * 0.7 - this.distance) * distanceBlend;
  }
}
