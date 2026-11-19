const assert=require('node:assert/strict'),vm=require('node:vm'),path=require('node:path');
const code=require('esbuild').buildSync({entryPoints:[path.resolve(__dirname,'../web/water-demo/sequence.js')],bundle:true,write:false,format:'cjs',platform:'node'}).outputFiles[0].text;
const moduleValue={exports:{}};vm.runInNewContext(code,{module:moduleValue,exports:moduleValue.exports});
const {compose,sample}=moduleValue.exports;
for(let seed=0;seed<128;seed++)for(const mode of ['water','mixed','chain']){
  const plan=compose(seed,mode,5.5);
  assert.equal(JSON.stringify(plan),JSON.stringify(compose(seed,mode,5.5)));
  for(const m of plan.modules){
    if(m.kind==='water'){
      const approach=sample(plan,m.enter-.01),entry=sample(plan,m.enter+.3),boat=sample(plan,m.enter+1.6);
      const exit=sample(plan,m.leave+.68),car=sample(plan,m.end+.01);
      assert(approach.boat===0&&approach.gear===0,'car remains intact before contact');
      assert(entry.boat>0&&entry.boat<1&&entry.spray>0,'contact starts visible transformation and splash');
      assert(boat.boat===1&&boat.gear===1&&boat.wake===1,'boat has folded wheels and an active wake');
      assert(exit.gear===0&&exit.boat===1,'wheels extend before the hull retracts');
      assert(car.boat===0&&car.gear===0&&car.height===3,'exit restores the car and road height');
      const step = .001;
      for (const boundary of [m.enter, m.leave, m.end]) {
        const before = sample(plan, boundary - step), at = sample(plan, boundary), after = sample(plan, boundary + step);
        for (const key of ['height', 'pitch', 'bank', 'boat', 'gear', 'wake']) {
          assert(Math.abs(after[key] - 2 * at[key] + before[key]) / step < .01,
            key + ' must carry smoothly through the shoreline at ' + boundary);
        }
      }
    }else{assert(sample(plan,m.start+m.duration/2).airborne,'mixed route retains flight');}
  }
  let previous=sample(plan,0);
  for(let t=.02;t<plan.total;t+=.02){const state=sample(plan,t);
    assert(Math.abs(state.height-previous.height)<.3,'water, land and flight joins have no position pop');
    assert(Object.values(state).filter(v=>typeof v==='number').every(Number.isFinite));previous=state;
  }
}
console.log('PASS 384 water/flight combinations: seeded replay, contact order, gear/hull timing, continuous height and safe joins');
