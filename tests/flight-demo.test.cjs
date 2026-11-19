const assert=require('node:assert/strict'),path=require('node:path'),vm=require('node:vm');
const code=require('esbuild').buildSync({entryPoints:[path.resolve(__dirname,'../web/flight-demo/sequence.js')],bundle:true,write:false,format:'cjs',platform:'node'}).outputFiles[0].text;
const moduleCopy={exports:{}};vm.runInNewContext(code,{module:moduleCopy,exports:moduleCopy.exports});
const {compose,sample}=moduleCopy.exports;
assert.equal(JSON.stringify(compose(17,3)),JSON.stringify(compose(17,3)),'a seed replays the identical combination');
assert.notEqual(JSON.stringify(compose(17,3)),JSON.stringify(compose(18,3)));
for(let seed=0;seed<60;seed++)for(const count of [1,2,3]){
  const plan=compose(seed,count);assert.equal(plan.modules.length,count);
  for(const [index,m] of plan.modules.entries()){
    if(index)assert(m.launch-plan.modules[index-1].land>=2.59,'clear road between full landing and next ramp');
    const flight=sample(plan,m.launch+m.duration*.5);assert(flight.airborne&&flight.deploy===1&&flight.retract===1);
    assert(flight.height>5&&flight.airTime>1.15,'higher jumps and longer hang time than the original');
    const before=sample(plan,m.land-.001);assert(before.deploy===1&&before.retract===0,'wings stay open through descent; wheels extend before landing');
    assert(sample(plan,m.land+.3).deploy>0,'wings fold after touchdown');
    const after=sample(plan,m.land+.7);assert.equal(after.deploy,0);assert.equal(after.height,0);assert.equal(after.retract,0);
    for(const edge of [m.launch,m.land])assert(Math.abs(sample(plan,edge-.001).height-sample(plan,edge+.001).height)<.02,'no teleport at takeoff or landing');
  }
}
console.log('PASS 180 seeded combinations: stable replay, longer flight, deploy/retract order, landing continuity and safe jump spacing');
