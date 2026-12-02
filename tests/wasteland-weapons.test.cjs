const assert = require('node:assert/strict');
const esbuild = require('esbuild');
const mod = {exports:{}};
const code = esbuild.buildSync({entryPoints:['web/wasteland/src/combat.js'], bundle:true, format:'cjs', write:false}).outputFiles[0].text;
new Function('module','exports',code)(mod,mod.exports);
const {Battle, CAR, weapons} = mod.exports;

function range(id) {
  const b = new Battle(0,id);
  b.enemies=[]; b.nextSpawn=Infinity; b.nextAssault=Infinity;
  return b;
}
function dummy(b,x,y) {
  const e=b.spawn(b.roster[0],CAR.x+x,CAR.y+y);
  e.hp=e.maxHp=2000; e.speed=0; e.clock=999;
  return e;
}
function advance(b, seconds) {
  for(let t=0;t<seconds-1e-6;t+=1/60) b.step(Math.min(1/60,seconds-t));
}
function pick(b,id,mod) {
  for(let attempt=0;attempt<200;attempt++){
    b.xp=b.goal; b.upgrade();
    const index=b.choices.findIndex(c=>c.id===id && c.mod===mod);
    if(index>=0){b.pick(index);return;}
  }
  assert.fail('unreachable card '+id+' / '+mod);
}
assert.equal(Object.keys(weapons).length,11);
assert.equal(new Set(Object.values(weapons).flatMap(w=>w.mods.map(m=>m.name))).size,33);
for(const [id,w] of Object.entries(weapons)){
  assert.equal(w.mods.length,3);
  for(const [i,m] of w.mods.entries()){
    const b=range(id), slot=b.arsenal[0];
    for(let rank=1;rank<=3;rank++){
      const before=slot[m.stat];
      pick(b,id,i);
      assert.equal(slot[m.stat],m.multiply?before*m.amount:before+m.amount);
      assert.equal(slot.ranks[i],rank);
    }
    for(let n=0;n<8;n++){b.upgrade();assert(!b.choices.some(c=>c.id===id&&c.mod===i));}
    assert.equal(range(id).arsenal[0].ranks[i],0);
  }
}
{
  const b=range('gun');
  for(const id of ['ice','arc','frost'])pick(b,id,undefined);
  for(let n=0;n<50;n++){b.upgrade();assert.equal(b.choices.length,3);assert(b.choices.every(c=>c.mod!==undefined));}
}
{
  const b=range('orbit'), near=dummy(b,78,0), far=dummy(b,0,-220);
  advance(b,1/60);assert(near.hp<2000);assert.equal(far.hp,2000);
  const phase=b.arsenal[0].phase;b.mode='choose';advance(b,.5);assert.equal(b.arsenal[0].phase,phase);
}
{
  const b=range('scatter'), near=dummy(b,0,-42), flank=dummy(b,60,-20), far=dummy(b,0,-159);
  advance(b,1/60);assert(near.hp<=2000-2*weapons.scatter.damage);assert.equal(flank.hp,2000);assert.equal(far.hp,2000);
  assert.equal(b.effects.filter(e=>e.kind==='scatter').length,5);
}
{
  const b=range('frost'), a=dummy(b,3,-145), z=dummy(b,110,30), far=dummy(b,0,-225);
  pick(b,'frost',1);advance(b,.10);
  assert(a.slow>0&&z.slow>0);assert.equal(far.slow,0);assert.equal(far.hp,2000);
  far.y=CAR.y-120;advance(b,.15);assert(far.slow>0);
}
{
  const b=range('flame'), group=dummy(b,6,-98), target=dummy(b,0,-104), side=dummy(b,105,0), back=dummy(b,0,80);
  b.focus(target.x,target.y);advance(b,1/60);
  assert(group.hp<2000&&target.burnTime>0);assert.equal(side.hp,2000);assert.equal(back.hp,2000);
  target.y=CAR.y-310;const hit=target.hp;advance(b,.5);assert(target.hp<hit);
}
{
  const b=range('arc'), enemies=[-100,-185,-280,-371].map(y=>dummy(b,0,y));
  advance(b,1/60);assert.equal(enemies.filter(e=>e.hp<2000).length,3);
  pick(b,'arc',0);b.arsenal[0].clock=0;advance(b,1/60);assert(enemies[3].hp<2000);
}
{
  const b=range('heavy'), t=dummy(b,0,-250);advance(b,1/60);assert.equal(t.hp,1904);
  advance(b,4.6);assert.equal(t.hp,1904);advance(b,.3);assert.equal(t.hp,1808);
}
{
  const b=range('beacon'), a=dummy(b,0,-240), side=dummy(b,90,-240), far=dummy(b,0,-370);
  advance(b,.2);assert.equal(a.hp,2000);assert.equal(b.fields.length,1);
  b.mode='choose';advance(b,2);assert.equal(a.hp,2000);
  b.mode='fight';advance(b,.62);assert(a.hp<2000&&side.hp<2000);assert.equal(far.hp,2000);
}
{
  const b=range('rail'), a=dummy(b,0,-100), z=dummy(b,0,-220), side=dummy(b,31,-190);
  pick(b,'rail',1);advance(b,1/60);assert(z.hp<a.hp);assert.equal(side.hp,2000);
}
{
  const b=range('shock'), t=dummy(b,0,-200);pick(b,'shock',1);
  advance(b,1/60);const hp=t.hp;advance(b,.4);assert.equal(hp-t.hp,8);
}
{
  const b=range('ice'), t=dummy(b,0,-140), side=dummy(b,40,-160);
  pick(b,'ice',2);advance(b,.05);assert(t.slow>0&&side.slow>0);
}
{
  const b=range('gun'), t=dummy(b,0,-240);pick(b,'gun',2);b.focus(t.x,t.y);
  advance(b,1/60);assert.equal(2000-t.hp,17);
}
console.log('PASS 11 weapon patterns, 33 reachable ranked upgrades, four mounts, hit geometry, status duration, recharge and delayed damage');
