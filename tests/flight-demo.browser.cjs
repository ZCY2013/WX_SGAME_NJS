const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const {chromium}=require('playwright-core'),{createServer}=require('../tools/serve.cjs');
const output=path.resolve(__dirname,'../.preview/flight-demo');fs.mkdirSync(output,{recursive:true});
(async()=>{
 const server=createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-gpu-sandbox']});
 const errors=[];
 try{
  const page=await browser.newPage({viewport:{width:1440,height:1030},deviceScaleFactor:1});
  page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push(`${r.status()} ${r.url()}`);});
  await page.goto(`http://127.0.0.1:${server.address().port}/web/flight-demo/`);await page.waitForFunction(()=>window.flightDemo);
  for(const [name,phase]of [['car','approach'],['takeoff','transform'],['plane','flight'],['landing','landing'],['reverted','drive']]){
   await page.evaluate(phase=>{const m=flightDemo.plan.modules[0];flightDemo.seek(phase==='approach'?.4:phase==='transform'?m.launch+m.duration*.13:phase==='flight'?m.launch+m.duration*.5:phase==='landing'?m.land+.25:m.land+.75);},phase);
   assert.equal(await page.evaluate(()=>flightDemo.state.phase),phase);
   assert.equal(await page.evaluate(()=>flightDemo.renderer.getContext().getError()),0);
   await page.screenshot({path:path.join(output,name+'.png'),fullPage:true});
  }
  await page.click('[data-count="3"]');assert.equal(await page.evaluate(()=>flightDemo.plan.modules.length),3);
  await page.click('#random');const randomized=await page.evaluate(()=>JSON.stringify(flightDemo.plan));
  await page.click('#replay');assert.equal(await page.evaluate(()=>JSON.stringify(flightDemo.plan)),randomized,'replay does not reroll');
  await page.click('#random');assert.notEqual(await page.evaluate(()=>JSON.stringify(flightDemo.plan)),randomized);
  await page.click('#slow');assert.equal(await page.evaluate(()=>flightDemo.state.rate),.5);
  await page.selectOption('#wing','delta');await page.selectOption('#profile','arc');await page.selectOption('#trail','gold');
  await page.locator('#duration').fill('6.2');await page.locator('#height').fill('12');
  assert(await page.evaluate(()=>flightDemo.plan.modules.every(m=>m.wing==='delta'&&m.profile==='arc'&&m.trail==='gold'&&m.duration===6.2&&m.height===12)));
  await page.evaluate(()=>flightDemo.seek(flightDemo.plan.modules[1].launch+3.1));
  await page.click('[data-view="side"]');await page.screenshot({path:path.join(output,'combination.png'),fullPage:true});
  const time=await page.evaluate(()=>flightDemo.state.time);await page.waitForTimeout(120);assert.equal(await page.evaluate(()=>flightDemo.state.time),time,'scrub pauses playback');
  await page.click('#play');await page.waitForFunction(time=>flightDemo.state.time>time+.04,time);
  await page.evaluate(()=>flightDemo.seek(flightDemo.plan.modules[0].launch+3.1));
  await page.setViewportSize({width:390,height:844});await page.waitForTimeout(150);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'phone has no horizontal overflow');
  await page.screenshot({path:path.join(output,'mobile.png'),fullPage:true});
  const memories=[];
  for(let i=0;i<12;i++){await page.evaluate(i=>flightDemo.reseed(i,3),i);memories.push(await page.evaluate(()=>({...flightDemo.renderer.info.memory})));}
  assert(memories.at(-1).geometries<=memories[0].geometries+2,'randomizing releases prior course geometry');
  assert.deepEqual(errors,[]);console.log('PASS real Three.js demo: all transformation phases, combinations, seed/replay, controls, mobile layout, GL and geometry cleanup');
  console.log('Screenshots: '+output);
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
