// Exercise the real generated CommonJS entry with wx-shaped host APIs and real GPU canvases.
// This is a contract check, not a substitute for WeChat Developer Tools / device testing.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require('playwright');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',headless:true,args:['--no-sandbox','--enable-unsafe-swiftshader']});
  try{
    for(const folder of ['raiden-3d','terrain-drive']){
      const dir=path.resolve(__dirname,'..',folder,'wechat'),sources={},assets=fs.readdirSync(path.join(dir,'audio')).map(x=>'audio/'+x);
      for(const name of fs.readdirSync(dir).filter(x=>x.endsWith('.js')))sources['./'+name]=fs.readFileSync(path.join(dir,name),'utf8');
      for(const asset of assets){const b=fs.readFileSync(path.join(dir,asset));assert.equal(b.toString('ascii',0,4),'RIFF');assert.equal(b.toString('ascii',8,12),'WAVE');assert.equal(b.readUInt32LE(4)+8,b.length);}
      const page=await browser.newPage({viewport:{width:1000,height:600}}),errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      await page.setContent('<style>body{margin:0;background:#000}canvas{width:100vw;height:100vh;display:block}</style>');
      await page.evaluate(({sources,assets})=>{
        const callbacks={},cache={},host={},canvases=[],audio=[];let next,now=0,platform,width=1000,height=600;
        const raf=fn=>(next=fn,1);
        const wx={
          getWindowInfo:()=>({windowWidth:width,windowHeight:height,pixelRatio:1.5}),
          createCanvas(){const c=document.createElement('canvas');if(!canvases.length)document.body.appendChild(c);canvases.push(c);return c;},
          onTouchStart(fn){callbacks.start=fn;},onTouchMove(fn){callbacks.move=fn;},onTouchEnd(fn){callbacks.end=fn;},onTouchCancel(fn){callbacks.cancel=fn;},onHide(fn){callbacks.hide=fn;},onShow(fn){callbacks.show=fn;},onWindowResize(fn){callbacks.resize=fn;},
          createInnerAudioContext(){const a={src:'',loop:false,volume:1,playbackRate:1,plays:0,stops:0,play(){if(!assets.includes(this.src))throw Error('Missing audio '+this.src);this.plays++;},stop(){this.stops++;}};audio.push(a);return a;},
          showToast(){},showModal({content}){throw Error(content);}
        };
        function load(name){if(cache[name])return cache[name].exports;const module={exports:{}};cache[name]=module;if(!sources[name])throw Error('Unexpected module '+name);
          // Both browser globals are undefined for every bundled module.
          new Function('module','exports','require','wx','GameGlobal','requestAnimationFrame','window','document',sources[name])(module,module.exports,load,wx,host,raf,undefined,undefined);
          if(name==='./platform.js'){const original=module.exports.create;module.exports.create=(...args)=>(platform=original(...args));}
          return module.exports;
        }
        load('./game.js');
        const point=(id,dx=0,dy=0)=>{const b=platform.bounds(id);if(!b)throw Error('No touch region '+id);return {x:b.x+b.width/2+dx,y:b.y+b.height/2+dy};};
        window.miniCheck={host,canvases,audio,get platform(){return platform;},
          advance(count=1){for(let i=0;i<count;i++){now+=1000/30;next(now);}},
          touch(type,id,pointerId=1,dx=0,dy=0){const pt=point(id,dx,dy);callbacks[type]({changedTouches:[{identifier:pointerId,clientX:pt.x,clientY:pt.y}],touches:[]});},
          tap(id){this.touch('start',id);this.touch('end',id);this.advance();},
          hide(){callbacks.hide();},show(){callbacks.show();this.advance();},
          resize(w,h){width=w;height=h;callbacks.resize({size:{windowWidth:w,windowHeight:h}});this.advance();},
          state(){return host.raiden?host.raiden.state:host.terrainDrive.state;},
          glError(){return canvases[0].getContext('webgl').getError();}
        };miniCheck.advance();
      },{sources,assets});
      const state=()=>page.evaluate(()=>miniCheck.state());
      assert.equal((await state()).mode,'ready');
      await page.evaluate(()=>miniCheck.tap('start'));assert.equal((await state()).mode,'playing');
      if(folder==='raiden-3d'){
        await page.evaluate(()=>{miniCheck.touch('start','move-stick',10,30,0);miniCheck.touch('start','fire-touch',11);miniCheck.advance(25);});
        let s=await state();assert(s.player.x>20);assert(s.shots>3);
        await page.evaluate(()=>{miniCheck.touch('end','move-stick',10,30,0);miniCheck.advance(10);});
        const more=await state();assert(more.shots>s.shots,'releasing joystick does not release another finger holding fire');
        await page.evaluate(()=>{miniCheck.touch('end','fire-touch',11);miniCheck.tap('missile-touch');miniCheck.advance(130);});
        s=await state();assert.equal(s.missiles,5);assert(s.kills>0,'native guided missile hits');
        const shots=s.shots;await page.evaluate(()=>miniCheck.advance(10));assert.equal((await state()).shots,shots,'fire releases');
      }else{
        await page.evaluate(()=>{miniCheck.tap('gear-1');miniCheck.touch('start','steering',10);miniCheck.touch('move','steering',10,42);miniCheck.touch('start','throttle',11,0,-40);miniCheck.advance(20);});
        let s=await state();assert(s.car.speed>2);assert(s.car.steer>.5);assert(s.car.yaw>.1);
        await page.evaluate(()=>{miniCheck.touch('end','steering',10,42);miniCheck.advance(5);});assert((await state()).input.throttle>.7);
        await page.evaluate(()=>{miniCheck.touch('end','throttle',11,0,-40);miniCheck.touch('start','brake',12,0,-40);miniCheck.advance(35);miniCheck.touch('end','brake',12,0,-40);miniCheck.tap('gear--1');miniCheck.touch('start','throttle',13,0,-40);miniCheck.advance(15);});
        s=await state();assert.equal(s.car.gear,-1);assert(s.car.speed<0);
        await page.evaluate(()=>{miniCheck.touch('end','throttle',13,0,-40);miniCheck.tap('handbrake');miniCheck.advance(30);});assert(Math.abs((await state()).car.speed)<.01);
      }
      await page.evaluate(()=>miniCheck.tap('sound'));await page.evaluate(()=>miniCheck.advance(2));
      if(folder==='raiden-3d')await page.evaluate(()=>{miniCheck.touch('start','fire-touch',20);miniCheck.advance(8);});
      assert(await page.evaluate(()=>miniCheck.audio.some(a=>a.plays>0)),'native local audio plays');
      await page.evaluate(()=>{miniCheck.hide();miniCheck.advance(3);});assert.equal((await state()).mode,'paused');
      await page.evaluate(()=>miniCheck.show());assert.equal((await state()).mode,'paused','show waits for explicit resume');
      await page.evaluate(()=>miniCheck.tap('resume'));assert.equal((await state()).mode,'playing');
      if(folder==='raiden-3d'){const n=(await state()).shots;await page.evaluate(()=>miniCheck.advance(6));assert.equal((await state()).shots,n,'hide cancels held fire');}
      else assert.equal((await state()).input.throttle,0);
      await page.setViewportSize({width:844,height:390});await page.evaluate(()=>{miniCheck.resize(844,390);miniCheck.advance(5);});assert.equal(await page.evaluate(()=>miniCheck.canvases[0].width),1266);
      assert.equal(await page.evaluate(()=>miniCheck.glError()),0,'real WebGL overlay composition has no GL errors');
      await page.screenshot({path:path.resolve('/workspace/.environment',folder+'-wechat.png')});
      await page.evaluate(()=>{miniCheck.tap('pause');miniCheck.tap('restart');});assert.equal((await state()).mode,'playing');
      assert.deepEqual(errors,[]);await page.close();console.log('PASS '+folder+': generated entry without window/document, real WebGL + Canvas UI, native touch, local audio, hide/show, resize, pause/restart.');
    }
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
