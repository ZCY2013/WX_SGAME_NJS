const assert=require('node:assert/strict');
const {chromium}=require('playwright-core');
const executablePath=process.env.GAME_BROWSER||process.env.CHROMIUM_PATH||(process.platform==='win32'?'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe':'/usr/bin/chromium');
(async()=>{
  const browser=await chromium.launch({executablePath,headless:true,args:['--no-sandbox','--enable-unsafe-swiftshader']});
  try{
    const page=await browser.newPage({viewport:{width:1000,height:700}}),errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.addInitScript(()=>{let callback,now=0;window.requestAnimationFrame=fn=>{callback=fn;return 1;};window.advanceFrames=n=>{for(let i=0;i<n;i++){now+=40;callback(now);}};});
    await page.goto(process.argv.find(a=>a.startsWith('http://')||a.startsWith('https://'))||'http://127.0.0.1:8081');
    const advance=n=>page.evaluate(n=>advanceFrames(n),n),state=()=>page.evaluate(()=>terrainDrive.state);
    await advance(1);assert.equal((await state()).mode,'ready');await page.click('#start');
    await page.keyboard.down('w');await advance(25);assert.equal((await state()).car.speed,0,'neutral has no propulsion');
    await page.keyboard.press('1');await advance(25);assert.ok((await state()).car.speed>4);await page.keyboard.up('w');
    await page.keyboard.press('r');assert.equal((await state()).car.gear,1,'moving reverse shift rejected');
    await page.keyboard.down('s');await advance(30);await page.keyboard.up('s');assert.equal(Math.abs((await state()).car.speed),0);
    await page.click('[data-gear="-1"]');await page.keyboard.down('w');await advance(20);await page.keyboard.up('w');assert.ok((await state()).car.speed<0,'reverse moves backwards');
    await page.keyboard.press(' ');await advance(25);assert.ok((await state()).car.handbrake);assert.equal(Math.abs((await state()).car.speed),0);
    await page.keyboard.press('p');const paused=await state();await advance(50);assert.deepEqual((await state()).car,paused.car);await page.click('#resume');
    await page.click('#recover');assert.equal((await state()).car.gear,0);assert.equal((await state()).recoveries,1);
    await page.keyboard.press('1');await page.keyboard.down('w');await page.keyboard.down('d');await advance(20);await page.keyboard.up('w');await page.keyboard.up('d');assert.ok((await state()).car.yaw>.1,'steering changes heading');
    await page.click('#pause');await page.click('#restart');await advance(1);
    // Exercise the draggable analog wheel and pedal through actual pointer capture.
    const wheel=await page.locator('#steering').boundingBox();await page.mouse.move(wheel.x+wheel.width/2,wheel.y+wheel.height/2);await page.mouse.down();await page.mouse.move(wheel.x+wheel.width/2+50,wheel.y+wheel.height/2);await advance(10);assert.ok((await state()).car.steer>.5);await page.mouse.up();await advance(20);assert.ok(Math.abs((await state()).car.steer)<.02);
    await page.click('[data-gear="1"]');const pedal=await page.locator('#throttle').boundingBox();await page.mouse.move(pedal.x+pedal.width/2,pedal.y+20);await page.mouse.down();await advance(20);assert.ok((await state()).input.throttle>.7);assert.ok((await state()).car.speed>2);await page.mouse.up();await advance(1);assert.equal((await state()).input.throttle,0);
    console.log('PASS: WebGL, neutral, gears, throttle, brake, reverse interlock, handbrake, steering, analog wheel/pedal, pause, recovery and restart.');
    await page.setViewportSize({width:390,height:844});await advance(1);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),390);assert.ok(await page.locator('#throttle').isVisible());assert.ok(await page.locator('#steering').isVisible());
    await page.setViewportSize({width:960,height:640});await page.click('#pause');await page.click('#restart');
    if(process.argv.includes('--route')){
      // A route-following driver uses only the same key events as a human player.
      await page.evaluate(()=>{
        window.testDriver={cursor:0,phase:'drive',held:new Set()};
        window.driveBatch=count=>{
          const d=window.testDriver,route=terrainDrive.route;
          const key=(k,on)=>{if(on&&!d.held.has(k)){dispatchEvent(new KeyboardEvent('keydown',{key:k}));d.held.add(k);}if(!on&&d.held.has(k)){dispatchEvent(new KeyboardEvent('keyup',{key:k}));d.held.delete(k);}};
          const tap=k=>{key(k,true);key(k,false);};
          for(let frame=0;frame<count;frame++){
            const s=terrainDrive.state,c=s.car;if(s.mode!=='playing')break;
            let desired=0,targetSpeed=5.7;
            if(d.phase==='drive'){
              let best=Infinity;for(let i=Math.max(0,d.cursor-4);i<Math.min(route.length,d.cursor+24);i++){const p=route[i],dist=Math.hypot(p.x-c.x,p.z-c.z);if(dist<best){best=dist;d.cursor=i;}}
              let i=d.cursor;while(i<route.length-1&&route[i].s-route[d.cursor].s<7+Math.abs(c.speed)*.55)i++;
              const p=route[i];desired=Math.atan2(p.x-c.x,-(p.z-c.z));targetSpeed=p.zone===2?3.5:p.zone===3?4.2:p.zone===4?4.5:5.7;
              const gear=p.zone===1||p.zone===2||p.zone===3||p.zone===4?1:2;if(c.gear!==gear)tap(String(gear));
              if(d.cursor>=route.length-5){d.phase='stop';targetSpeed=0;}
            }
            if(d.phase==='stop'){targetSpeed=0;desired=c.yaw;if(Math.abs(c.speed)<.1){tap('r');d.phase='reverse';}}
            if(d.phase==='reverse'){
              desired=Math.atan2(-c.x,-(4-c.z))+Math.PI;targetSpeed=1.6;
              if(Math.abs(c.z-4)<1.5&&Math.abs(c.x)<1.5){targetSpeed=0;if(Math.abs(c.speed)<.1){tap(' ');d.phase='parked';}}
            }
            if(d.phase==='parked'){key('w',false);key('s',true);key('a',false);key('d',false);advanceFrames(1);continue;}
            const error=Math.atan2(Math.sin(desired-c.yaw),Math.cos(desired-c.yaw))*(d.phase==='reverse'?-1:1);
            key('d',error>.065);key('a',error<-.065);key('w',Math.abs(c.speed)<targetSpeed-.15);key('s',Math.abs(c.speed)>targetSpeed+.2||targetSpeed===0);
            advanceFrames(1);
          }
          return {...terrainDrive.state,driver:{cursor:d.cursor,phase:d.phase}};
        };
      });
      let result;
      for(let i=0;i<32;i++){result=await page.evaluate(()=>driveBatch(250));console.log(`route ${i}: stage ${result.stage+1}, cursor ${result.driver.cursor}, ${result.mode}, condition ${Math.round(result.car.health)}`);if(result.mode!=='playing')break;}
      assert.equal(result.mode,'finished','entire route and reverse parking');
      assert.equal(result.stage,5);
      console.log('PASS: actual key-driven traversal of all environments and reverse-parking finish.');
    }
    assert.deepEqual(errors,[]);console.log('PASS: responsive viewport and no browser errors.');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
