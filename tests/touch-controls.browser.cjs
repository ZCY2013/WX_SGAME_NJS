const assert=require('node:assert/strict');
const path=require('node:path'),fs=require('node:fs');
const {chromium}=require('playwright-core');
const {createServer}=require('../tools/serve.cjs');
const P=require('../cloud-games/WX_SGAME_NJS/terrain-drive/physics');
const output=path.resolve(__dirname,'../.preview/touch');fs.mkdirSync(output,{recursive:true});
const browserPath=process.env.GAME_BROWSER||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';

// The automatic transmission must preserve hill torque and reverse/neutral.
for(const [gear,speed,road,expected]of [[1,7,{},2],[3,2,{},2],[5,20,{slope:.2},2],[4,20,{surface:'mud'},2],[-1,4,{},-1],[0,0,{},0]]){
  const car={...P.create(),gear,speed};P.autoShift(car,road,1);assert.equal(car.gear,expected);
}
const car=P.create();P.shift(car,1);
for(let i=0;i<600;i++){if(i%40===0)P.autoShift(car,{},1);P.step(car,{throttle:1,steer:0,brake:0},{},1/60);}
assert(car.gear>=2&&car.speed>8,'automatic drive accelerates and upshifts');
assert.equal(P.shift(car,-1),false,'reverse remains blocked while moving');

(async()=>{
  const server=createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));
  const url='http://127.0.0.1:'+server.address().port;
  const browser=await chromium.launch({executablePath:browserPath,headless:true,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-gpu-sandbox']});
  const errors=[];
  try{
    for(const folder of ['raiden-3d','terrain-drive']){
      const page=await browser.newPage({viewport:{width:844,height:390},hasTouch:true});
      page.on('pageerror',e=>errors.push(e.message));
      await page.addInitScript(()=>{window.requestAnimationFrame=fn=>(window.nextFrame=fn,1);});
      await page.goto(`${url}/cloud-games/WX_SGAME_NJS/${folder}/`);
      const frame=async(count=1)=>page.evaluate(count=>{for(let i=0;i<count;i++){window.now=(window.now||0)+1000/30;nextFrame(now);}},count);
      const state=()=>page.evaluate(()=> (window.raiden||window.terrainDrive).state);
      const point=async(id,dx=0,dy=0)=>page.evaluate(({id,dx,dy})=>{const b=touchControls.bounds(id);if(!b)throw Error('Missing '+id);return {x:b.x+b.width/2+dx,y:b.y+b.height/2+dy};},{id,dx,dy});
      const cdp=await page.context().newCDPSession(page),fingers=new Map();
      const send=type=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:[...fingers].map(([id,p])=>({id,...p,radiusX:3,radiusY:3,force:1}))});
      const press=async(id,control,dx=0,dy=0)=>{fingers.set(id,await point(control,dx,dy));await send('touchStart');};
      const move=async(id,control,dx,dy=0)=>{fingers.set(id,await point(control,dx,dy));await send('touchMove');};
      // End the changed point, not the still-held point; verified against pointerup events.
      const release=async id=>{const p=fingers.get(id);fingers.delete(id);await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[{id,...p}]});};
      const tap=async control=>{await press(90,control);await release(90);await frame(2);};
      await frame(2);await tap('start');
      assert.equal((await state()).mode,'playing');
      assert.equal(await page.evaluate(()=>touchControls.regions.length),folder==='raiden-3d'?3:5,'only essential controls remain during play');
      if(folder==='raiden-3d'){
        assert((await state()).autoFire);await frame(20);assert((await state()).shots>3,'automatic fire needs no keyboard or third finger');
        await press(1,'move-stick',35,-15);const before=(await state()).player;await frame(10);
        assert((await state()).player.x>before.x&& (await state()).player.y>before.y,'analog flight has both axes');
        await tap('missile-touch');assert.equal((await state()).missilesFired,1,'right thumb launches while left thumb steers: '+JSON.stringify(await state()));
        await press(2,'move-stick',-35);await release(2);assert((await state()).stick.x>0,'a second finger cannot steal or release the joystick');
        await release(1);await frame(2);assert.equal((await state()).stick.x,0);
        const shots=(await state()).shots;await frame(8);assert((await state()).shots>shots,'firing remains automatic after releasing the stick');
      }else{
        assert((await state()).automatic);assert.equal((await state()).car.gear,1);
        await press(1,'steering');await move(1,'steering',35);await press(2,'throttle');await frame(15);
        assert((await state()).car.speed>2&& (await state()).input.steer>.4,'two thumbs steer and accelerate');
        await release(1);await frame(15);assert(Math.abs((await state()).input.steer)<.04,'steering returns to center');assert.equal((await state()).input.throttle,1);
        await press(3,'throttle');await release(3);await frame();assert.equal((await state()).input.throttle,1,'secondary touch cannot release the held pedal');
        await tap('reverse');assert((await state()).car.gear>0,'moving reverse is rejected');
        await press(4,'brake');await frame(18);assert.equal((await state()).input.throttle,0,'brake overrides held accelerator');assert.equal((await state()).car.speed,0);
        await release(2);await release(4);assert((await state()).car.handbrake,'braking to a stop holds the car');await tap('reverse');await press(5,'throttle');await frame(12);assert((await state()).car.speed<0,'touch reverse releases auto-hold');await release(5);
        await press(6,'brake');await frame(24);await release(6);assert(Math.abs((await state()).car.speed)<.001);assert((await state()).car.handbrake);
      }
      const gameplay=async()=>{const s=await state();delete s.frames;return JSON.stringify(s);};
      await tap('pause');const frozen=await gameplay();await frame(20);assert.equal(await gameplay(),frozen,'pause freezes gameplay state');
      await tap('settings');await tap('settings-back');await tap('back-menu');assert.equal(await gameplay(),frozen,'returning to the game menu preserves the run');
      await tap('resume');await frame(3);
      const hold=folder==='raiden-3d'?'move-stick':'throttle';await press(10,hold,20);await frame(2);
      fingers.clear();await cdp.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});await frame(2);
      assert.equal(folder==='raiden-3d'?(await state()).stick.x:(await state()).input.throttle,0,'touch cancellation releases the held control');
      await press(11,hold,20);await frame(2);await page.evaluate(()=>window.dispatchEvent(new Event('blur')));fingers.clear();await cdp.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});
      assert.equal((await state()).mode,'paused');await page.evaluate(()=>window.dispatchEvent(new Event('focus')));await frame();await tap('resume');
      assert.equal(folder==='raiden-3d'?(await state()).stick.x:(await state()).input.throttle,0,'background recovery never leaves input held');
      for(const [width,height,safe]of [[568,320,false],[844,390,true],[390,844,true],[1000,600,false]]){
        await page.setViewportSize({width,height});
        await page.evaluate(safe=>{
          wx.getWindowInfo=()=>({windowWidth:innerWidth,windowHeight:innerHeight,pixelRatio:1,safeArea:{left:safe?24:0,right:innerWidth-(safe?24:0),top:safe?12:0,bottom:innerHeight-(safe?24:0)}});
          wx.getMenuButtonBoundingClientRect=()=>safe?{bottom:36}:null;
          window.dispatchEvent(new Event('resize'));
        },safe);await frame(3);
        const regions=await page.evaluate(()=>touchControls.regions);
        for(const r of regions){assert(r.x>=0&&r.y>=0&&r.x+r.width<=width&&r.y+r.height<=height,`${folder} ${width}: ${r.id} fits`);assert(r.width>=44&&r.height>=44,`${r.id} is finger-sized`);}
        for(let i=0;i<regions.length;i++)for(let j=i+1;j<regions.length;j++){
          const a=regions[i],b=regions[j];assert(a.x+a.width<=b.x||b.x+b.width<=a.x||a.y+a.height<=b.y||b.y+b.height<=a.y,`${folder} ${width}: ${a.id} overlaps ${b.id}`);
        }
        await page.screenshot({path:path.join(output,`${folder}-${width}.png`)});
        if(width===844)await page.screenshot({path:path.resolve(__dirname,'../assets/hub',folder==='raiden-3d'?'raiden.png':'terrain.png')});
        await tap('pause');await tap('settings');
        const settings=await page.evaluate(()=>touchControls.regions);
        assert(settings.every(r=>r.x>=0&&r.y>=0&&r.x+r.width<=width&&r.y+r.height<=height),'settings fit safe area');
        await tap('settings-back');await tap('resume');
      }
      if(folder==='terrain-drive'){
        await page.reload();await frame(2);await tap('settings');await tap('transmission');await tap('settings-back');await tap('start');assert.equal((await state()).automatic,false);assert.equal((await state()).car.gear,1);
        await tap('gear-up');assert.equal((await state()).car.gear,2);await tap('gear-down');assert.equal((await state()).car.gear,1);
      }
      assert.equal(await page.evaluate(()=> (window.raiden||window.terrainDrive).engine),'Three.js');
      console.log('PASS '+folder+': touch-only start/play, multi-touch ownership, release/cancel, background, responsive safe-area layout'+(folder==='terrain-drive'?', automatic and manual gears':''));
      await page.close();
    }
    assert.deepEqual(errors,[]);
  }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
