import { BOOST_SECONDS, CAR_DISTANCE, FINISH, NITRO_CHARGES, SPEED, SUB_ROUTE, hairpinDistanceScale, hairpinSpeedLimit, clamp } from './track';
import { FEATURES, easeIn, iceGrip, railPose, railSpeed, truckX } from './course-events';
import { JET_LANE, startDive, stepDive } from './submarine-motion';
import { approachSpeed } from './speed-control';
import { sampleFlight, FLIGHT_RAMP_HEIGHT } from './flight-motion';
import { sampleWaterSection } from './water-motion';

export const DRAFT = { near: 28, far: 155, width: .24, seconds: .85, boost: 1.65 };
export const TEAM_COLORS = ['#3489df', '#e9a332'];

export function createRivals(mode) {
  const cruise = mode === 'simple' ? SPEED.simple : SPEED.advanced;
  return TEAM_COLORS.map((_, i) => {
    const pace = cruise * (i === 0 ? .94 : 1);
    const home = i === 0 ? -.49 : .49;
    return { world: CAR_DISTANCE + (i === 0 ? 76 : 145), speed: mode === 'simple' ? pace : 0,
      pace, home, rampPace: i === 0 ? .80 : 1, lane: home, nextRamp: 0, flightTime: 0, flight: null,
      height: 0, pitch: 0, wing: 0, wet: false, boost: 0, nitroCharges: 0,
      attack: i === 1, shaftLine: null, mineLine: null, iceLine: null,
      dive: null, subPose: null, rail: null, iceVelocity: 0 };
  });
}

function drivingLine(rival, game, gate) {
  const world = rival.world;
  let lane = gate ? gate.lane : rival.home;
  const pressure = game.progress + CAR_DISTANCE > world - 120;
  const shaftGap = SUB_ROUTE.entrance - world;
  if (shaftGap < 190 && shaftGap > -40) {
    if (rival.shaftLine === null) {
      const blockedRoad = game.obstacles.some(item => item.at > SUB_ROUTE.entrance && item.at < SUB_ROUTE.outlet);
      rival.shaftLine = rival.attack && (pressure || blockedRoad);
    }
    lane = rival.shaftLine ? SUB_ROUTE.lane : Math.min(lane,0);
  }
  const mine = FEATURES.mine;
  if (world > mine.start-235 && world <= mine.end) {
    if (rival.mineLine === null) rival.mineLine = rival.attack && (pressure || rival.speed < 196);
    lane = rival.mineLine ? mine.lane : Math.max(0,lane);
  }
  if (world > FEATURES.ice.start-200 && world <= FEATURES.ice.end) {
    if (rival.iceLine === null) rival.iceLine = rival.attack && (pressure || rival.lane > -.25);
    lane = rival.iceLine ? .66 : Math.min(lane,0);
  }
  if (Math.abs(world - FEATURES.rock) < 120 || Math.abs(world - FEATURES.log) < 125) lane = -.68 * game.events.side;
  const toTruck = FEATURES.truck-world;
  if (toTruck < 145 && toTruck > -30 && game.events.truckTime > 0) {
    const crossingTime = game.events.truckTime+Math.max(0,toTruck)/Math.max(rival.speed,1);
    lane = truckX(crossingTime,game.events.side)>0 ? -.80 : .80;
  }
  const obstacle = game.obstacles.find(item => item.at > world - 35 && item.at < world + 175);
  if (obstacle && Math.abs(lane - obstacle.lane) < .4) lane = obstacle.lane >= 0 ? -.58 : .58;
  return lane;
}

function moveSubmarine(rival, dt) {
  const pose = stepDive(rival.dive,rival.lane,JET_LANE,dt);
  rival.world = pose.progress;
  rival.speed = pose.speed;
  rival.lane = pose.lane;
  rival.height = pose.height;
  rival.pitch = pose.pitch;
  rival.subPose = pose;
  if (pose.done) rival.dive = rival.subPose = null;
}

function moveMineCart(rival, before, dt) {
  const mine = FEATURES.mine;
  if (rival.rail) {
    rival.speed = railSpeed(before,rival.speed,rival.railPace,dt);
    rival.world += dt*rival.speed/rival.rail.stretch;
  } else if (before < mine.start && rival.world >= mine.start && Math.abs(rival.lane-mine.lane) < .20) {
    rival.railPace = clamp(rival.speed,115,205);
    rival.entryLane = rival.lane;
  } else return;
  const pose = railPose(rival.world);
  rival.lane = rival.entryLane+(pose.lane-rival.entryLane)*easeIn((rival.world-mine.start)/32);
  rival.height = pose.height;
  rival.pitch = pose.pitch;
  rival.rail = rival.world < mine.end ? pose : null;
}

export function stepRival(rival, game, dt) {
  if (rival.world >= FINISH || dt <= 0) return;
  const before = rival.world;
  rival.boost = Math.max(0,rival.boost-dt);
  if (rival.dive) { moveSubmarine(rival,dt); return; }
  if (rival.rail) { moveMineCart(rival,before,dt); return; }
  const gate = game.gates.find(item => item.at >= before && item.at <= before + 145);
  const aim = drivingLine(rival, game, gate);
  const grip = iceGrip(before,rival.lane);
  const roadStep = (aim-rival.lane)*(1-Math.exp(-4*dt));
  rival.iceVelocity += (clamp((aim-rival.lane)*5,-1.4,1.4)-rival.iceVelocity)*(1-Math.exp(-3.5*dt));
  rival.lane = clamp(rival.lane+roadStep*(1-grip)+rival.iceVelocity*dt*grip,-.82,.82);
  const ramp = game.flights[rival.nextRamp];
  const corridor = rival.flight || (ramp && before > ramp.at - 600 ? ramp : null);
  const dryStraight = !corridor && !rival.wet && Math.abs(before-SUB_ROUTE.entrance)>240
    && Math.abs(before-FEATURES.mine.start)>240 && hairpinSpeedLimit(before,false) >= SPEED.advanced;
  if (rival.nitroCharges && rival.boost === 0 && dryStraight) {
    rival.nitroCharges--;
    rival.boost = BOOST_SECONDS/NITRO_CHARGES;
  }
  let pace = rival.boost > 0 ? (game.mode==='simple' ? SPEED.simpleBoost : SPEED.boost) : rival.pace;
  if (rival.wet) pace *= .78;
  if (corridor) pace = Math.min(pace, (corridor.speedLimit - 1) * rival.rampPace);
  pace = Math.min(pace,hairpinSpeedLimit(before,false));
  rival.speed = approachSpeed(rival.speed, pace, 145, 160, dt);
  rival.world = Math.min(FINISH, before + rival.speed*dt*(1+.12*grip)*hairpinDistanceScale(before,rival.lane));
  if (gate && before < gate.at && rival.world >= gate.at && Math.abs(gate.lane-rival.lane)<.3) {
    if (game.mode === 'simple') rival.boost = BOOST_SECONDS;
    else rival.nitroCharges = NITRO_CHARGES;
  }
  const trigger = SUB_ROUTE.entrance-7;
  if (before<trigger && rival.world>=trigger && !rival.flight && Math.abs(rival.lane-SUB_ROUTE.lane)<.20) {
    rival.dive = startDive(trigger,rival.lane,rival.speed);
    rival.boost = 0;
    moveSubmarine(rival,(rival.world-trigger)/rival.speed);
    return;
  }
  rival.height = rival.pitch = rival.wing = 0;
  if (ramp && rival.world >= ramp.at) {
    rival.flight = ramp;
    rival.nextRamp++;
    rival.flightTime = (rival.world - ramp.at) / rival.speed;
  } else if (rival.flight) {
    rival.flightTime += dt;
  } else if (ramp && rival.world > ramp.at - 100) {
    rival.height = FLIGHT_RAMP_HEIGHT * (1 - (ramp.at - rival.world) / 100);
    rival.pitch = Math.atan(FLIGHT_RAMP_HEIGHT / 10);
  }
  if (rival.flight) {
    const pose = sampleFlight(rival.flight, rival.flightTime, rival.speed * .1);
    rival.height = pose.height;
    rival.pitch = pose.pitch;
    rival.wing = pose.deploy;
    if (!pose.airborne) rival.flight = null;
  }
  const water = game.waters.find(slot => rival.world >= slot.start && rival.world < slot.end);
  rival.wet = Boolean(water);
  if (water) {
    const pose = sampleWaterSection(water, rival.world, game.elapsed);
    rival.height = pose.height;
    rival.pitch = pose.pitch;
  }
  moveMineCart(rival,before,dt);
}

// One wake at a time. A side exit pays out once, and only while still in reach.
export function updateDraft(game, world, dt) {
  const draft = game.draft;
  const available = !game.flightPose.airborne && !game.waterPose && !game.dive && !game.events.onRail
    && !game.collisionRecovery && game.brake === null && game.speed >= 95 && game.boost <= 0;
  let next = null;
  if (available) {
    for (const rival of game.rivals) {
      const gap = rival.world - world;
      if (rival.flight || rival.wet || rival.dive || rival.rail || rival.world >= FINISH || gap < DRAFT.near || gap > DRAFT.far) continue;
      const offset = game.lane - rival.lane;
      if (Math.abs(offset) <= DRAFT.width) {
        if (!next || rival.world < next.world) next = rival;
      } else if (rival === draft.target && draft.charge >= DRAFT.seconds && game.motion.lateralSpeed * offset > 0) {
        game.boost = DRAFT.boost;
        game.boostSource = 'draft';
        game.draftBoosts++;
        game.music.playCue();
        next = null;
        break;
      }
    }
  }
  if (draft.target !== next) draft.charge = 0;
  draft.target = next;
  if (next) draft.charge = Math.min(DRAFT.seconds, draft.charge + dt);
}
