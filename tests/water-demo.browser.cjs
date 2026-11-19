const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const {chromium}=require('playwright-core'),{createServer}=require('../tools/serve.cjs');
const output=path.resolve(__dirname,'../.preview/water-demo');fs.mkdirSync(output,{recursive:true});
(async()=>{
 const server=createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;
 try{
  browser=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-gpu-sandbox']});
  const page=await browser.newPage({viewport:{width:1440,height:1030},deviceScaleFactor:1}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push(`${r.status()} ${r.url()}`);});
  await page.goto(`http://127.0.0.1:${server.address().port}/web/water-demo/`);await page.waitForFunction(()=>window.waterDemo);
  for(const phase of ['drive','downhill','water-transform','sailing','exit','car','flight']){
   await page.evaluate(phase=>{const m=waterDemo.plan.modules[0],f=waterDemo.plan.modules[1];
    waterDemo.seek(phase==='drive'?.5:phase==='downhill'?m.start+1:phase==='water-transform'?m.enter+.45:phase==='sailing'?m.enter+2.8:phase==='exit'?m.leave+.8:phase==='car'?m.end+.2:f.start+f.duration*.5);
   },phase);
   assert.equal(await page.evaluate(()=>waterDemo.renderer.getContext().getError()),0);
   if(phase==='sailing')assert(await page.evaluate(()=>waterDemo.vehicle.hull.visible&&waterDemo.state.boat===1&&waterDemo.state.gear===1));
   if(phase==='car')assert(await page.evaluate(()=>!waterDemo.vehicle.hull.visible&&waterDemo.state.gear===0));
   await page.screenshot({path:path.join(output,phase+'.png'),fullPage:true});
  }
  await page.selectOption('#mode','chain');assert(await page.evaluate(()=>waterDemo.plan.modules.every(m=>m.kind==='water')));
  await page.click('#random');const combination=await page.evaluate(()=>JSON.stringify(waterDemo.plan));
  await page.click('#replay');assert.equal(await page.evaluate(()=>JSON.stringify(waterDemo.plan)),combination);
  await page.click('#random');assert.notEqual(await page.evaluate(()=>JSON.stringify(waterDemo.plan)),combination);
  await page.evaluate(()=>waterDemo.seek(waterDemo.plan.modules[0].enter+2.5));
  await page.click('[data-view="side"]');await page.screenshot({path:path.join(output,'boat-side.png'),fullPage:true});
  const paused=await page.evaluate(()=>waterDemo.state.time);await page.waitForTimeout(100);assert.equal(await page.evaluate(()=>waterDemo.state.time),paused);
  await page.locator('#speed').fill('280');await page.check('#boost');
  const windStats=()=>page.evaluate(()=>{const c=document.getElementById('wind'),p=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let center=0,edges=0;for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(p[(y*c.width+x)*4+3]){if(x>c.width*.3&&x<c.width*.7)center++;else edges++;}return{center,edges};});
  let wind=await windStats();assert(wind.edges>0&&wind.center===0,'gentle wind leaves the central view clear');
  await page.screenshot({path:path.join(output,'gentle-wind.png'),fullPage:true});
  await page.uncheck('#wind-on');assert.equal((await windStats()).edges,0);await page.check('#wind-on');
  await page.locator('#speed').fill('60');assert.equal((await windStats()).edges,0,'wind disappears at low speed');
  await page.locator('#speed').fill('180');await page.uncheck('#boost');
  await page.setViewportSize({width:390,height:844});await page.waitForTimeout(100);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'mobile layout has no horizontal overflow');
  await page.screenshot({path:path.join(output,'mobile.png'),fullPage:true});
  const memory=[];for(let i=0;i<8;i++){await page.evaluate(i=>waterDemo.reseed(i,'mixed'),i);memory.push(await page.evaluate(()=>waterDemo.renderer.info.memory.geometries));}
  assert(memory.at(-1)<memory[0]+200,'old course geometry is released');assert.deepEqual(errors,[]);
  console.log('PASS boat and wind preview: transform/restore, mixed routes, seed/replay, wind center exclusion, low-speed fade, mobile layout and GL');console.log('Screenshots: '+output);
 }finally{if(browser)await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
