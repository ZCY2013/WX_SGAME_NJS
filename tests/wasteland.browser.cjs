const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright-core');
const { createServer } = require('../tools/serve.cjs');

async function run() {
  const root = path.resolve(__dirname, '..'), shots = path.join(root, '.preview/wasteland');
  fs.mkdirSync(shots, { recursive: true });
  const server = createServer();
  await new Promise((resolve,reject) => server.once('error',reject).listen(0,'127.0.0.1',resolve));
  const base = 'http://127.0.0.1:' + server.address().port;
  let browser;
  try {
    browser = await chromium.launch({executablePath:process.env.GAME_BROWSER || path.join(process.env['ProgramFiles(x86)'],'Microsoft/Edge/Application/msedge.exe'),headless:true,
      args:['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-gpu-sandbox']});
    const page = await browser.newPage({viewport:{width:1250,height:860}});
    const issues=[], hits=[];
    page.on('pageerror',e=>issues.push(e.message));page.on('request',r=>hits.push(r.url()));
    await page.goto(base);
    assert(!hits.some(url=>url.includes('/wasteland/')));
    await page.getByRole('link',{name:'开始玩黄沙旧道'}).click();
    await page.waitForSelector('#loading[hidden]',{state:'attached'});
    await page.screenshot({path:path.join(shots,'levels.png')});
    async function tap(x,y) {
      const b=await page.locator('#battle').boundingBox();
      const scale=Math.min(b.width/400,b.height/744);
      await page.mouse.click(b.x+(b.width-400*scale)/2+x*scale,b.y+(b.height-744*scale)/2+y*scale);
    }
    await tap(270,677);await tap(187,620);await tap(150,192);await tap(204,606);await tap(300,620);
    assert.match(await page.locator('#mission').textContent(),/选择/);
    await tap(173,680);await tap(318,176);
    await page.screenshot({path:path.join(shots,'weapon-rack.png')});
    await tap(252,670);
    await page.waitForFunction(()=>document.querySelector('#loadout').textContent.includes('回旋环刃'));
    for(let i=0;i<5;i++){
      await tap(180,206+i*94);
      await page.waitForFunction(()=>document.querySelector('#mission').textContent.startsWith('守住'));
      if(i===0){
        await page.waitForFunction(()=>document.querySelector('#battle').getAttribute('aria-label').includes('最后一副'));
        await tap(240,684);
        await page.waitForFunction(()=>document.querySelector('#battle').getAttribute('aria-label').includes('自行车铃'));
        await tap(240,684);
      }else await tap(78,684);
      await page.waitForFunction(duration=>document.querySelector('#mission').textContent.includes(' '+duration+' 秒'),60+i*15);
      assert.match(await page.locator('#loadout').textContent(),/回旋环刃/);
      await tap(351,93);await tap(182,665);
      if(i===4) await page.screenshot({path:path.join(shots,'battle.png')});
      await tap(29,27);await tap(136,449);
    }
    await page.goto(base+'/web/wasteland/bestiary.html');
    assert.equal(await page.locator('.record').count(),100);
    assert.equal(new Set(await page.locator('.record strong').allTextContents()).size,100);
    await page.locator('select').selectOption('9');assert.equal(await page.locator('.record:visible').count(),10);
    await page.goto(pathToFileURL(path.join(root,'web/wasteland/index.html')).href);
    await page.waitForSelector('#loading[hidden]',{state:'attached'});
    await page.setViewportSize({width:390,height:844});
    assert.deepEqual(await page.locator('#battle').boundingBox(),{x:0,y:0,width:390,height:844});
    await tap(195,205);
    await page.waitForFunction(()=>document.querySelector('#battle').getAttribute('aria-label').includes('三声车铃'));
    await page.locator('#battle').screenshot({path:path.join(shots,'story.png')});
    await tap(78,684);
    await page.waitForFunction(()=>document.querySelector('#mission').textContent.includes('60 秒'));
    await page.screenshot({path:path.join(shots,'portrait.png')});

    const phone=await browser.newPage({viewport:{width:667,height:375},hasTouch:true,isMobile:true,deviceScaleFactor:2});
    await phone.goto(base+'/web/wasteland/index.html');
    await phone.waitForSelector('#loading[hidden]',{state:'attached'});
    assert.deepEqual(await phone.locator('#battle').boundingBox(),{x:0,y:0,width:667,height:375});
    const phoneScale=667/744;
    await phone.touchscreen.tap(667-205*phoneScale,375/2);
    await phone.waitForFunction(()=>document.querySelector('#battle').getAttribute('aria-label').includes('三声车铃'));
    await phone.touchscreen.tap(667-684*phoneScale,(375-400*phoneScale)/2+78*phoneScale);
    await phone.waitForFunction(()=>document.querySelector('#mission').textContent.includes('60 秒'));
    await phone.close();

    const mini=await browser.newPage({viewport:{width:844,height:390},deviceScaleFactor:3,hasTouch:true});
    const requested=[];mini.on('request',r=>requested.push(r.url()));mini.on('pageerror',e=>issues.push(e.message));
    await mini.goto(base+'/web/wechat.html');
    await mini.waitForFunction(()=>window.gameHub?.buttons.some(b=>b.id==='wasteland'));
    assert(!requested.some(u=>u.includes('/wasteland/')));
    // Model a device whose getter and safe rectangle still describe the landscape lobby.
    await mini.evaluate(()=>{
      const current=wx.getWindowInfo;
      wx.getWindowInfo=()=>({...current(),windowWidth:844,windowHeight:390,
        safeArea:{left:44,right:800,top:0,bottom:369}});
      wx.getMenuButtonBoundingClientRect=()=>({right:801,bottom:42});
      wx.setDeviceOrientation=({complete})=>{window.completeRotation=complete;};
    });
    const b=await mini.evaluate(()=>gameHub.buttons.find(b=>b.id==='wasteland'));
    await mini.mouse.click(b.x+b.w/2,b.y+b.h/2);
    await mini.waitForFunction(()=>gameHub.session?.panel==='levels');
    assert(requested.some(u=>u.endsWith('/wasteland/game.js')));
    assert(requested.some(u=>u.endsWith('/wasteland/sprites.png')));
    assert(requested.some(u=>u.endsWith('/wasteland/last-bus.jpg')));
    assert.equal(await mini.evaluate(()=>gameHub.session.rotated),true);
    await mini.setViewportSize({width:390,height:844});
    await mini.waitForFunction(()=>gameHub.height===844);
    await mini.evaluate(()=>window.completeRotation());
    const layout=await mini.evaluate(()=>{
      const s=gameHub.session, r=gameHub.world.renderer, gl=r.getContext();
      return {width:s.width,height:s.height,rotated:s.rotated,playWidth:s.scale*400,
        overlay:[gameHub.overlay.width,gameHub.overlay.height],viewport:Array.from(gl.getParameter(gl.VIEWPORT)),
        buffer:[gl.drawingBufferWidth,gl.drawingBufferHeight]};
    });
    assert.deepEqual(layout,{width:390,height:844,rotated:false,playWidth:390,overlay:[780,1688],
      viewport:[0,0,1170,2532],buffer:[1170,2532]});
    // The getter catches up on window size first, then on the safe area.
    await mini.evaluate(()=>{
      wx.getWindowInfo=()=>({windowWidth:390,windowHeight:844,pixelRatio:3,safeArea:{left:44,right:800,top:0,bottom:369}});
      gameHub.resize();
    });
    assert.equal(await mini.evaluate(()=>gameHub.session.scale*400),390);
    await mini.evaluate(()=>{
      wx.getWindowInfo=()=>({windowWidth:innerWidth,windowHeight:innerHeight,pixelRatio:3,safeArea:{left:0,right:390,top:47,bottom:810}});
      wx.getMenuButtonBoundingClientRect=()=>({right:382,bottom:82});
      gameHub.resize();
    });
    await mini.touchscreen.tap(195,300);
    await mini.waitForFunction(()=>gameHub.session.panel==='story');
    await mini.touchscreen.tap(79,750);
    await mini.waitForFunction(()=>!gameHub.session.panel);
    await mini.screenshot({path:path.join(shots,'phone-portrait.png')});
    await mini.evaluate(()=>{gameHub.session.reset();gameHub.session.draw();});
    const results=await mini.evaluate(()=>{
      const s=gameHub.session, results=[];
      function press(x,y) {
        const px=s.left+x*s.scale,py=s.top+y*s.scale;
        gameHub.touch('TouchStart',{changedTouches:[{x:s.rotated?s.width-py:px,y:s.rotated?px:py,identifier:1}]});
      }
      for(let i=0;i<5;i++){
        press(180,205+i*94);
        const g=s.game, species=new Set(), chiefs=new Set(), allowed=g.stage.groups;
        if(s.panel!=='story'||s.storyPage!==0)throw Error('missing stage opening');
        press(30,30);press(g.enemies[0].x,g.enemies[0].y);
        s.frame(1000);s.frame(2000);
        if(s.panel!=='story'||g.time!==0||g.target||g.enemies.some(e=>e.age!==0))throw Error('combat advanced during story');
        const ctx=s.ctx;ctx.save();ctx.font='17px "Microsoft YaHei","PingFang SC",sans-serif';
        if(g.stage.story.radio.some(m=>m.lines.some(line=>ctx.measureText(line).width>350)))throw Error('dialogue exceeds panel width');
        ctx.restore();
        press(245,684);
        if(s.storyPage!==1||s.panel!=='story')throw Error('radio did not advance');
        press(245,684);
        s.frame(5000);
        if(s.panel||g.time!==0)throw Error('opening time counted in combat');
        for(let j=0;j<40;j++)species.add(g.spawnNext().spec.id);
        if([...species].some(id=>!allowed.includes(Math.floor((id-1)/10))))throw Error('foreign enemy');
        // Exercise the actual update loop, choice buttons, pause, defeat and restart.
        press(30,30);press(265,402);
        const battle=s.game;
        if(s.panel||battle===g||battle.stageIndex!==i)throw Error('pause retry replayed story');
        press(350,667);const active=battle.overdrive===5;
        for(let f=0;f<2100 && battle.mode==='fight';f++)battle.step(1/45);
        s.draw();const level=battle.level;
        if(battle.mode!=='choose')throw Error('missing upgrade');
        const before=battle.time;battle.step(1);if(before!==battle.time)throw Error('selection ran clock');
        const selected=battle.choices.findIndex(card=>card.mod!==undefined);
        const mod=battle.choices[selected].mod;
        press(70+127*selected,380);
        if(battle.arsenal[0].ranks[mod]!==1)throw Error('upgrade card did not tune mounted weapon');
        battle.time=battle.stage.duration; battle.step(1/45);chiefs.add(battle.boss.spec.id);
        battle.damage(battle.boss,1e6,'rail');if(battle.mode!=='won')throw Error('boss victory');
        s.draw();
        press(180,385);
        if(i<4){
          if(s.game.stageIndex!==i+1||s.panel!=='story'||s.storyPage!==0)throw Error('next stage opening');
          press(78,684);
        }
        if(s.panel||s.game.mode!=='fight')throw Error('battle did not start');
        s.game.hurt(100);s.draw();press(180,385);
        if(s.panel||s.game.hp!==100)throw Error('defeat retry replayed story');
        press(30,30);press(140,450);
        results.push({count:species.size,boss:[...chiefs][0],active,level,panel:s.panel});
      }
      return results;
    });
    assert(results.every(r=>r.count===18 && r.boss%10===0 && r.active && r.level===2 && r.panel==='levels'));
    await mini.evaluate(()=>gameHub.home());await mini.waitForFunction(()=>gameHub.activeId===null);
    await mini.setViewportSize({width:844,height:390});
    await mini.waitForFunction(()=>gameHub.width===844 && gameHub.height===390);
    assert.deepEqual(issues,[]);
    console.log('PASS lobby lazy loading, standalone file, desktop/mobile UI, five radio openings, frozen combat during dialogue, skip, catalog of 100, stage pools, upgrades, overload, boss victory, next level and direct retry');
  } finally {if(browser)await browser.close();server.close();}
}
run().catch(err=>{console.error(err);process.exitCode=1;});
