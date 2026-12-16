import { SPEED, CAR_DISTANCE, hairpinSpeedLimit } from './track';

// Integrate a capped exponential approach: continuous speed, bounded acceleration,
// and a soft finish. The result is independent of 30/60/120 Hz update frequency.
export function approachSpeed(speed, target, up, down, dt) {
  const difference = target - speed;
  const rate = difference >= 0 ? up : down;
  const response = 4.6, threshold = rate / response;
  const linearTime = Math.min(dt, Math.max(0, Math.abs(difference) - threshold) / rate);
  const remaining = (Math.abs(difference) - rate * linearTime) * Math.exp(-response * (dt - linearTime));
  return remaining < .01 ? target : target - Math.sign(difference) * remaining;
}

export function advanceSpeed(game, dt) {
  if (game.mode === 'advanced' && game.brake !== null) {
    game.boost = 0;
    return Math.max(0, game.speed - 300 * dt);
  }
  const boosted = game.boost > 0;
  let target = game.mode === 'simple' ? (boosted ? SPEED.simpleBoost : SPEED.simple)
    : boosted ? SPEED.boost : game.gas !== null ? SPEED.advanced : 0;
  if (game.waterPose) target *= 1 - .24 * game.waterPose.boat;
  let deceleration = game.mode === 'advanced' && !boosted && game.gas === null ? 48 : 150;
  const world = game.progress + CAR_DISTANCE;
  if (!game.drift?.released) target = Math.min(target, hairpinSpeedLimit(world, game.drift?.active));
  const flight = game.flightPose.airborne ? game.flight.recipe
    : game.flights.find((recipe, index) => !game.rampsUsed[index] && recipe.at >= world && recipe.at - world < 600);
  if (flight) {
    // Prepare the speed on the approach instead of clamping it at takeoff.
    target = Math.min(target, Math.max(0, flight.speedLimit - 1));
    if (game.speed > flight.speedLimit) deceleration = 160;
  }
  if (game.collisionRecovery) {
    const recovery = game.collisionRecovery;
    const restored = 1 - recovery.time / recovery.duration;
    target = Math.min(target, recovery.initialSpeed + (SPEED.simple - recovery.initialSpeed) * restored * restored);
  }
  return approachSpeed(game.speed, target, 150, deceleration, dt);
}
