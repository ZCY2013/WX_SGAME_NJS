import { monsters } from './roster.js';
import { stages, stageStats, assaults } from './stages.js';

import { weapons, mount, tune, MOD_CAP } from './weapons.js';
import { fireWeapon, updateOrbit, updateFields } from './weapon-attacks.js';

export { weapons };
export const W = 400, H = 744, CAR = { x: 200, y: 626 };
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
function shuffle(items) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}
export class Battle {
  constructor(stageIndex=0, initialWeapon='gun') {
    this.stageIndex=stageIndex; this.stage=stages[stageIndex];
    this.assault=assaults[stageIndex]; this.nextAssault=this.assault.every;
    this.roster=monsters.filter(m=>this.stage.groups.includes(m.group));
    this.mode = 'fight'; this.time = 0; this.hp = 100; this.kills = 0; this.level = 1;
    this.xp = 0; this.goal = 4; this.arsenal = [mount(initialWeapon)];
    this.enemies = []; this.effects = []; this.fields = []; this.bolts = []; this.nextSpawn = 2;
    this.deck = []; this.sequence = 0; this.charge = 0; this.overdrive = 0;
    this.poison = 0; this.flash = 0; this.encounters = new Set(); this.signal = '';
    this.spawnNext(100, 230); this.spawnNext(274, 305); this.spawnNext(210, 164);
    this.spawnNext(340, 276); this.spawnNext(157, 382);
  }
  spawnNext(x = 18 + Math.random() * 364, y = 57) {
    if (!this.deck.length) this.deck = shuffle(this.roster.filter(m => m.trait !== 9));
    return this.spawn(this.deck.pop(), x, y);
  }
  flank(count) {
    for(let i=0;i<count;i++) {
      const edge=16+Math.random()*57;
      this.spawnNext(i%2?W-edge:edge, this.assault.y+Math.random()*70);
    }
    this.notice=2;
  }
  spawn(spec, x, y) {
    const stats=stageStats(spec,this.stage);
    const e = { spec, ...stats, maxHp:stats.hp, id: ++this.sequence, x, y, phase: Math.random() * 6,
      shield: spec.trait === 4, clock: 1.7, healClock:3, age: 0, size: spec.trait === 9 ? 68 : 34 + spec.group % 4 * 3,
      chills:{}, slow:0, burnTime:0, burnPower:0, bladeReady:0, hit: 0, submerged: false };
    this.encounters.add(spec.id); this.enemies.push(e); this.latest = spec;
    return e;
  }
  focus(x, y) {
    const hit = this.enemies.find(e => e.hp > 0 && Math.hypot(e.x - x, e.y - y) < e.size * .76);
    if (hit) this.target = hit.id;
  }
  activate() {
    if (this.mode !== 'fight' || this.charge > 0) return;
    this.overdrive = 5; this.charge = 23; this.signal = 'boost';
    this.effects.push({ kind: 'pulse', ...CAR, color: '#72f6da', ttl: .5, max: .5, radius: 97 });
  }
  damage(enemy, amount, kind) {
    if (this.mode !== 'fight' || enemy.hp <= 0) return false;
    enemy.hit = .17;
    if (enemy.shield) { enemy.shield = false; return false; }
    const blastResisted=enemy.spec.group===5 && (kind==='shock' || kind==='beacon');
    if (enemy.submerged || (enemy.spec.group === 2 && kind === 'gun') || blastResisted) amount *= .56;
    enemy.hp -= amount;
    if (enemy.hp > 0) return true;
    this.kills++; this.xp += 1;
    this.effects.push({ kind: 'burst', x: enemy.x, y: enemy.y, ttl: .34, max: .34, radius: 25, color: '#ffd281' });
    if (enemy.spec.trait === 8 && dist(enemy, CAR) < 90) this.hurt(5);
    if (enemy.spec.trait === 9 && this.hp > 0) this.mode = 'won';
    return true;
  }
  hurt(amount) { this.hp = Math.max(0, this.hp - amount); this.flash = .22; if (!this.hp) this.mode = 'lost'; }
  move(enemy, dt) {
    const { spec } = enemy, d = Math.max(1, dist(enemy, CAR));
    enemy.age += dt; enemy.hit = Math.max(0, enemy.hit - dt); enemy.slow = 0;
    for (const key of Object.keys(enemy.chills)) {
      const chill=enemy.chills[key];
      if (chill.until<=this.time) delete enemy.chills[key];
      else enemy.slow=Math.max(enemy.slow,chill.amount);
    }
    if (enemy.burnTime>0) {
      const elapsed=Math.min(enemy.burnTime,dt);
      enemy.burnTime-=elapsed; this.damage(enemy,enemy.burnPower*elapsed,'burn');
      if (enemy.hp<=0 || this.mode!=='fight') return;
    }
    const cycle = enemy.age + enemy.phase;
    enemy.submerged = spec.group === 3 && cycle % 4 < 1.15;
    let speed = enemy.speed * (1-enemy.slow);
    if ((spec.group === 0 && cycle % 3 < .75) || (spec.group === 8 && d < 160) ||
        ((spec.trait === 3 || spec.trait === 9) && cycle % 5 < 1) || (spec.trait === 6 && enemy.hp < enemy.maxHp / 2)) speed *= 1.8;
    if (spec.trait === 7) enemy.hp = Math.min(enemy.maxHp, enemy.hp + dt * 1.7);
    if (this.leaders.some(other => other !== enemy && dist(other, enemy) < 90)) speed *= 1.26;
    enemy.clock -= dt;
    if (spec.group === 7 && (enemy.healClock-=dt) <= 0) {
      for (const ally of this.enemies) if (ally !== enemy && ally.hp > 0 && dist(ally, enemy) < 76) ally.hp = Math.min(ally.maxHp, ally.hp + 3);
      enemy.healClock = 3;
    }
    if (d < 33) {
      if (enemy.clock <= 0) {
        this.hurt(enemy.damage); enemy.clock = 1.45;
        if (spec.group === 9) this.poison = 3;
      }
      return;
    }
    if (spec.group === 6 && d < 170) {
      if (enemy.clock <= 0) { this.bolts.push({ x: enemy.x, y: enemy.y, damage: enemy.damage }); enemy.clock = 2.7; }
      return;
    }
    const weave = [1, 2, 4].includes(spec.group) ? Math.sin(cycle * (spec.group === 2 ? 2 : 3.2)) * speed * .85 : 0;
    enemy.x = Math.max(14, Math.min(W - 14, enemy.x + ((CAR.x - enemy.x) / d * speed + weave) * dt));
    enemy.y += (CAR.y - enemy.y) / d * speed * dt;
  }
  upgrade() {
    this.level++; this.xp -= this.goal; this.goal = Math.min(18, this.goal + 2);
    const newMounts=this.arsenal.length<4 ? Object.keys(weapons)
      .filter(id=>!this.arsenal.some(slot=>slot.id===id)).map(id=>({id})) : [];
    const upgrades=this.arsenal.flatMap(slot=>slot.mods.flatMap((_,mod)=>
      slot.ranks[mod]<MOD_CAP ? [{id:slot.id,mod}] : []));
    shuffle(newMounts); shuffle(upgrades);
    const choices=[];
    if (newMounts.length) choices.push(newMounts.pop());
    if (upgrades.length) choices.push(upgrades.pop());
    if (this.hp<80 && Math.random()<.35) choices.push({id:'repair'});
    const rest=shuffle([...newMounts,...upgrades]);
    while (choices.length<3 && rest.length) {
      const different=rest.findIndex(card=>!choices.some(c=>c.id===card.id));
      choices.push(rest.splice(Math.max(0,different),1)[0]);
    }
    if (!choices.length) choices.push({id:'repair'});
    this.choices=shuffle(choices); this.mode='choose'; this.signal='level';
  }
  pick(index) {
    if (this.mode!=='choose' || !this.choices[index]) return;
    const {id,mod}=this.choices[index];
    if (id==='repair') this.hp=Math.min(100,this.hp+35);
    else if (mod!==undefined) tune(this.arsenal.find(s=>s.id===id),mod);
    else this.arsenal.push(mount(id));
    this.mode = 'fight';
  }
  step(dt) {
    if (this.mode !== 'fight') return;
    this.time += dt; this.charge = Math.max(0, this.charge - dt); this.overdrive = Math.max(0, this.overdrive - dt);
    this.flash = Math.max(0, this.flash - dt);
    this.notice=Math.max(0,(this.notice || 0)-dt);
    if (this.time >= this.stage.duration && !this.boss) {
      const chiefs = this.roster.filter(m => m.trait === 9);
      this.flank(this.assault.count);
      this.boss = this.spawn(chiefs[Math.floor(Math.random() * chiefs.length)], 200, 110);
    } else if (!this.boss && (this.nextSpawn -= dt) <= 0) {
      const [start,end]=this.stage.gap;
      this.spawnNext(); this.nextSpawn=start+(end-start)*Math.min(1,this.time/this.stage.duration);
    }
    if (!this.boss && this.time>=this.nextAssault) {
      this.nextAssault+=this.assault.every; this.flank(this.assault.count);
    }
    updateFields(this,dt);
    if (this.mode!=='fight') return;
    this.leaders = this.enemies.filter(e => e.spec.trait === 5 && e.hp > 0);
    for (const e of this.enemies) { if(e.hp>0) this.move(e, dt); if (this.mode !== 'fight') return; }
    if (this.poison > 0) { this.poison -= dt; this.hurt(dt * .9); }
    this.bolts = this.bolts.filter(b => {
      const d = dist(b, CAR);
      if (d < 22) { this.hurt(b.damage); return false; }
      b.x += (CAR.x - b.x) / d * 170 * dt; b.y += (CAR.y - b.y) / d * 170 * dt;
      return true;
    });
    if (this.mode !== 'fight') return;
    for (const slot of this.arsenal) {
      const weaponDt=dt*(this.overdrive>0?1.9:1);
      if(slot.id==='orbit') {
        updateOrbit(this,slot,CAR,weaponDt);
        if(this.mode!=='fight') break;
        continue;
      }
      slot.clock-=weaponDt;
      if (slot.clock > 0) continue;
      if (slot.reloading) { slot.ammo = slot.mag; slot.reloading = false; }
      const enemies = this.enemies.filter(e => e.hp > 0 && dist(CAR, e) <= slot.range);
      const target = enemies.find(e => e.id === this.target) || enemies.sort((a,b) => dist(CAR,a) - dist(CAR,b))[0];
      if (target) fireWeapon(this,slot,CAR,target);
      if (this.mode !== 'fight') break;
    }
    this.effects = this.effects.filter(e => (e.ttl -= dt) > 0);
    this.enemies = this.enemies.filter(e => e.hp > 0);
    if (this.mode === 'fight' && this.xp >= this.goal) this.upgrade();
  }
}
