const assert=require('node:assert/strict');
const {chromium}=require('playwright-core');
const {createServer}=require('../tools/serve.cjs');
const executablePath=process.env.GAME_BROWSER||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
(async()=>{
  const server=createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));
  const url='http://127.0.0.1:'+server.address().port;
  const browser=await chromium.launch({executablePath,headless:true,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-gpu-sandbox']});
  const errors=[];
  try{
    const page=await browser.newPage({viewport:{width:844,height:390}});
    page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push(r.url()+' '+r.status());});
    await page.addInitScript(()=>{
      window.requestAnimationFrame=fn=>(window.nextFrame=fn,1);
      const NativeAudio=window.Audio;window.audioPlayers=[];window.audioEvents=[];
      window.Audio=function(...args){const a=new NativeAudio(...args);audioPlayers.push(a);
        a.addEventListener('play',()=>audioEvents.push(a.src));a.addEventListener('error',()=>audioEvents.push('ERROR: '+a.src));return a;};
      window.Audio.prototype=NativeAudio.prototype;
    });
    const frames=async(count=1)=>page.evaluate(count=>{for(let i=0;i<count;i++){window.frameTime=(window.frameTime||0)+1000/30;nextFrame(frameTime);}},count);
    const point=id=>page.evaluate(id=>{const p=window.gameHub?gameHub.session.platform:null,b=(p?p.bounds(id):touchControls.bounds(id));if(!b)throw Error('Missing '+id);return {x:b.x+b.width/2,y:b.y+b.height/2};},id);
    const tap=async id=>{const p=await point(id);await page.mouse.click(p.x,p.y);await frames(2);};
    const silent=async()=>assert(await page.evaluate(()=>audioPlayers.every(a=>a.paused)),'all real media elements are paused');
    const playing=async()=>page.waitForFunction(()=>audioPlayers.some(a=>a.src.endsWith('/bgm.wav')&&!a.paused&&a.readyState>=2&&Number.isFinite(a.duration)&&a.currentTime>.05),null,{polling:50});
    for(const folder of ['raiden-3d','terrain-drive']){
      await page.goto(`${url}/cloud-games/WX_SGAME_NJS/${folder}/`);await frames(2);
      assert.equal(await page.evaluate(()=>audioPlayers.length),0,'no autoplay on entry');
      const decoded=await page.evaluate(async()=>{
        const context=new AudioContext(),buffer=await context.decodeAudioData(await (await fetch('wechat/audio/bgm.wav')).arrayBuffer());
        const result={duration:buffer.duration,channels:buffer.numberOfChannels};await context.close();return result;
      });assert(decoded.duration>15&&decoded.channels===1,'browser decodes the bundled composition');
      await tap('start');await playing();await frames(20);
      if(folder==='raiden-3d')await tap('missile-touch');
      else{await tap('reverse');await tap('reverse');const pedal=await point('throttle');await page.mouse.move(pedal.x,pedal.y);await page.mouse.down();await frames(30);await page.mouse.up();const brake=await point('brake');await page.mouse.move(brake.x,brake.y);await page.mouse.down();await frames(2);await page.mouse.up();}
      await page.waitForFunction(file=>audioEvents.some(src=>src.endsWith(file)),folder==='raiden-3d'?'/missile.wav':'/gear.wav',{polling:50});
      await page.evaluate(()=>{const a=audioPlayers.find(a=>a.src.endsWith('/bgm.wav'));a.currentTime=a.duration-.08;});
      await page.waitForFunction(()=>audioPlayers.some(a=>a.src.endsWith('/bgm.wav')&&!a.paused&&a.currentTime<1),null,{polling:50});
      await tap('pause');await silent();const time=await page.evaluate(()=>audioPlayers.find(a=>a.src.endsWith('/bgm.wav')).currentTime);
      await frames(10);await silent();await tap('resume');await playing();
      assert(await page.evaluate(time=>audioPlayers.find(a=>a.src.endsWith('/bgm.wav')).currentTime>=time,time),'resume continues the music');
      await tap('pause');await tap('settings');await tap('sound');await silent();await tap('sound');await silent();await tap('settings-back');await tap('resume');await playing();
      await page.evaluate(()=>window.dispatchEvent(new Event('blur')));await silent();
      await page.evaluate(()=>window.dispatchEvent(new Event('focus')));await frames();await silent();
      await tap('resume');await playing();await tap('pause');await tap('back-menu');await tap('start');await playing();
      assert(await page.evaluate(()=>audioPlayers.find(a=>a.src.endsWith('/bgm.wav')).currentTime<.8),'restart rewinds the track');
      await tap('pause');await tap('settings');await tap('sound');await page.reload();await frames(2);await tap('start');await frames(5);await silent();
      await tap('pause');await tap('settings');await tap('sound');await tap('settings-back');await tap('resume');await playing();
      assert(await page.evaluate(()=>!audioEvents.some(e=>e.startsWith('ERROR:'))),'assets load without media decoder errors');
      console.log('PASS '+folder+': real music decoding/playback, event SFX, mute, preference reload, pause/resume/restart and background');
    }
    await page.goto(url+'/web/wechat.html');await frames(3);
    for(const id of ['raiden','terrain','raiden']){
      const b=await page.evaluate(id=>gameHub.buttons.find(b=>b.id===id),id);await page.mouse.click(b.x+b.w/2,b.y+b.h/2);await frames(2);
      const state=await page.evaluate(()=>gameHub.session.state.mode);await tap(state==='ready'?'start':'resume');await playing();await frames(5);
      assert(await page.evaluate(id=>audioPlayers.filter(a=>!a.paused).every(a=>a.src.includes('/audio/cloud/'+id+'/')),id),'only the active game can be heard');
      await tap('pause');await tap('back-menu');await silent();
      const home=await page.evaluate(()=>gameHub.homeButton());await page.mouse.click(home.x+home.w/2,home.y+home.h/2);await frames(3);await silent();
    }
    assert.deepEqual(errors,[]);console.log('PASS hub: per-game audio assets and silent inactive games on repeated switching');
  }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
