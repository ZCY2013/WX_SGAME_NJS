import { HAIRPIN } from './track';

export function newDrift() {
  return { outside: false, active: false, committed: false, charge: 0, tier: 0, released: 0 };
}

export function cancelDrift(drift) {
  drift.outside = drift.active = false;
  drift.charge = drift.tier = 0;
}

export function stepDrift(game, world, dt) {
  const drift = game.drift;
  if (world < HAIRPIN.start - 240 || world > HAIRPIN.end + 75 || game.collisionRecovery
      || game.brake !== null || game.speed < 85) {
    cancelDrift(drift);
    return;
  }
  const turn = (world - HAIRPIN.start) / (HAIRPIN.end - HAIRPIN.start);
  if (turn <= .19 && game.lane < -.3) drift.outside = true;
  if (!drift.committed && drift.outside && turn >= -.04 && turn <= .43 && game.steer && game.targetLane >= .25) {
    drift.committed = drift.active = true;
  }
  if (!drift.active) return;
  if (!game.steer || game.targetLane < .08) {
    cancelDrift(drift);
    return;
  }
  if (game.lane >= .18) drift.charge += dt;
  drift.tier = drift.charge >= .74 && turn >= .72 ? 2 : drift.charge >= .34 && turn >= .45 ? 1 : 0;
}

export function releaseDrift(game) {
  const drift = game.drift;
  if (drift.active && drift.tier && game.state === 'race' && game.brake === null && !game.collisionRecovery) {
    drift.released = drift.tier;
    const reward = drift.tier === 2 ? 2 : 1.2;
    if (game.boost < reward) {
      game.boost = reward;
      game.boostSource = 'drift';
    }
    game.music.playCue();
  }
  cancelDrift(drift);
}

export function driftHint(drift, world) {
  if (world < HAIRPIN.start - 350 || world > HAIRPIN.end + 75) return null;
  if (drift.active) {
    if (drift.tier === 2) return '金色火花 · 现在松手强力冲刺';
    if (drift.tier === 1) return '蓝色火花 · 松手冲刺或继续蓄力';
    return '保持右侧弯心 · 等待火花';
  }
  if (drift.released) return drift.released === 2 ? '完美漂移 · 出弯冲刺' : '漂移成功 · 出弯冲刺';
  if (drift.outside && !drift.committed) return '向右拖进弯心 · 按住方向';
  if (world < HAIRPIN.start + 80) return '前方右发卡弯 · 靠左入弯';
  return '右发卡弯 · 沿路缘回转';
}
