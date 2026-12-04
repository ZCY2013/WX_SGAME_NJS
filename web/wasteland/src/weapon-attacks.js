import { bladePositions } from './weapons.js';

const distance = (a, b) => Math.hypot(a.x-b.x, a.y-b.y);

function trace(battle, slot, from, to, kind=slot.id, life=.16) {
  battle.effects.push({kind, x:from.x, y:from.y, tx:to.x, ty:to.y, color:slot.color,
    seed:(to.phase || 0)+battle.time*7, width:slot.width, ttl:life, max:life});
}

function ring(battle, slot, center, radius) {
  const life=slot.id==='beacon' || slot.id==='frost' ? .55 : .35;
  battle.effects.push({kind:'impact', weapon:slot.id, x:center.x, y:center.y, radius, color:slot.color, ttl:life, max:life});
}

function blast(battle, slot, center, radius, power, core=0) {
  ring(battle, slot, center, radius);
  for (const e of battle.enemies) {
    const d=distance(e,center);
    if (d <= radius) battle.damage(e, power + (d < radius*.4 ? core : 0), slot.id);
  }
}

function chill(battle, slot, enemy) {
  enemy.chills[slot.id] = {until:battle.time+slot.slowTime, amount:slot.slowRatio};
}

function mark(battle, kind, slot, point, radius, wait, power=0) {
  battle.fields.push({kind, slot, x:point.x, y:point.y, radius, wait, duration:wait, power});
}

export function updateFields(battle, dt) {
  battle.fields=battle.fields.filter(field=>{
    field.wait-=dt;
    if (battle.mode!=='fight') return false;
    if (field.kind==='frost') {
      for (const e of battle.enemies) {
        if (e.hp>0 && !e.shield && distance(e,field)<=field.radius) chill(battle,field.slot,e);
      }
    } else if (field.wait<=0) blast(battle,field.slot,field,field.radius,field.power);
    return field.wait>0;
  });
}

export function updateOrbit(battle, slot, origin, dt) {
  slot.phase+=dt*slot.spin;
  const blades=bladePositions(slot, origin);
  for (const e of battle.enemies) {
    if (e.hp<=0 || e.bladeReady>battle.time) continue;
    if (blades.some(b=>distance(b,e) <= slot.blade+e.size*.35)) {
      e.bladeReady=battle.time+.24;
      battle.damage(e,slot.damage,'orbit');
      battle.effects.push({kind:'slash',x:e.x,y:e.y,angle:Math.atan2(e.y-origin.y,e.x-origin.x),
        color:slot.color,radius:slot.blade,ttl:.20,max:.20});
    }
  }
}

function shootScatter(battle, slot, origin, angle) {
  for (let i=0;i<slot.pellets;i++) {
    const a=angle+slot.angle*(2*i/(slot.pellets-1)-1), dx=Math.cos(a), dy=Math.sin(a);
    let hit=null, reach=slot.range;
    for (const e of battle.enemies) {
      if(e.hp<=0) continue;
      const x=e.x-origin.x, y=e.y-origin.y, along=x*dx+y*dy;
      if(along<0 || distance(origin,e)>slot.range || Math.abs(x*dy-y*dx)>e.size*.38) continue;
      if(along<=reach) {hit=e;reach=along;}
    }
    if(hit) battle.damage(hit,slot.damage+(distance(hit,origin)<=75?slot.close:0),slot.id);
    trace(battle,slot,origin,{x:origin.x+dx*reach,y:origin.y+dy*reach},'scatter',.13);
  }
}

function chain(battle, slot, origin, target) {
  const seen=new Set();
  let from=origin, enemy=target;
  while(enemy) {
    seen.add(enemy); trace(battle,slot,from,enemy); battle.damage(enemy,slot.damage,slot.id);
    from=enemy;
    if(seen.size>slot.jumps) break;
    enemy=battle.enemies.filter(e=>e.hp>0 && !seen.has(e) && distance(from,e)<=slot.leap)
      .sort((a,b)=>distance(from,a)-distance(from,b))[0];
  }
  if(slot.tail) blast(battle,slot,from,47,slot.tail);
}

function pierce(battle, slot, origin, angle) {
  const dx=Math.cos(angle),dy=Math.sin(angle);
  const contacts=[];
  for(const e of battle.enemies) {
    const x=e.x-origin.x, y=e.y-origin.y, along=x*dx+y*dy;
    if(e.hp>0 && along>=0 && distance(e,origin)<=slot.range && Math.abs(x*dy-y*dx)<=slot.width)
      contacts.push({e,along});
  }
  contacts.sort((a,b)=>a.along-b.along).forEach(({e},i)=>{
    battle.damage(e,slot.damage+i*slot.pierce+(e.spec.trait===9?slot.bossBonus:0),slot.id);
  });
  trace(battle,slot,origin,{x:origin.x+dx*slot.range,y:origin.y+dy*slot.range});
}

export function fireWeapon(battle, slot, origin, target) {
  const angle=Math.atan2(target.y-origin.y,target.x-origin.x);
  switch(slot.id) {
    case 'orbit': return;
    case 'arc': chain(battle,slot,origin,target); break;
    case 'scatter': shootScatter(battle,slot,origin,angle); break;
    case 'rail': pierce(battle,slot,origin,angle); break;
    case 'shock':
      trace(battle,slot,origin,target);
      blast(battle,slot,target,slot.radius,slot.damage,slot.core);
      if(slot.echo) mark(battle,'echo',slot,target,slot.radius,.35,slot.echo);
      break;
    case 'ice': {
      const neighbors=battle.enemies.filter(e=>e!==target && e.hp>0 && distance(e,target)<110 && distance(e,origin)<=slot.range);
      neighbors.sort((a,b)=>distance(a,target)-distance(b,target));
      for (const e of [target,...neighbors.slice(0,slot.split)]) {
        trace(battle,slot,origin,e);
        if(battle.damage(e,slot.damage,slot.id)) chill(battle,slot,e);
      }
      break;
    }
    case 'frost':
      ring(battle,slot,origin,slot.range);
      for (const e of battle.enemies) if (distance(origin,e)<=slot.range) {
        const chilled=Object.values(e.chills).some(s=>s.until>battle.time);
        if(battle.damage(e,slot.damage+(chilled?slot.shatter:0),slot.id)) chill(battle,slot,e);
      }
      if(slot.linger) mark(battle,'frost',slot,origin,slot.range,slot.linger);
      break;
    case 'flame': {
      const dx=Math.cos(angle),dy=Math.sin(angle), threshold=Math.cos(slot.angle);
      for(const e of battle.enemies) {
        const d=distance(e,origin);
        if(d<=slot.range && ((e.x-origin.x)*dx+(e.y-origin.y)*dy)>=d*threshold && battle.damage(e,slot.damage,slot.id)) {
          e.burnTime=1.4; e.burnPower=slot.burn;
        }
      }
      battle.effects.push({kind:'flame',x:origin.x,y:origin.y,angle,spread:slot.angle,radius:slot.range,
        color:slot.color,seed:battle.time*10,ttl:.18,max:.18});
      break;
    }
    case 'beacon':
      mark(battle,'strike',slot,target,slot.radius,slot.warning,slot.damage);
      for(let i=0;i<slot.satellites;i++) {
        const a=angle+i*2.4;
        const p={x:target.x+Math.cos(a)*slot.radius*.55,y:target.y+Math.sin(a)*slot.radius*.55};
        mark(battle,'strike',slot,p,46,slot.warning+.17*(i+1),16);
      }
      break;
    case 'heavy':
      trace(battle,slot,origin,target,'heavy',.28);
      battle.damage(target,slot.damage+(target.hp>target.maxHp/2?slot.opening:0),slot.id);
      ring(battle,slot,target,26);
      break;
    case 'gun':
      trace(battle,slot,origin,target);
      battle.damage(target,slot.damage+(target.id===battle.target?slot.focusBonus:0),slot.id);
      break;
  }
  slot.ammo--;
  slot.reloading=slot.ammo===0;
  slot.clock=slot.reloading?slot.reload:slot.delay;
}
