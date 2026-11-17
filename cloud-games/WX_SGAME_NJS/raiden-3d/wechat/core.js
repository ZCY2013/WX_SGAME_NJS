/* Three.js world + Canvas instruments. Offline bundled renderer. */
(function(factory){
  if(typeof module==='object'&&module.exports)module.exports=factory;
  else factory(window.GamePlatform.create('raiden',window.wx?{wx:window.wx,global:window,raf:requestAnimationFrame}:{}),window.GameRenderer);
})(function(platform,Renderer){
  'use strict';
  const world = platform.canvas('world'), hud = platform.canvas('hud'), ctx = hud.getContext('2d');
  const view = new Renderer.ThreeWorld(world, { renderer: platform.renderer, fov: 58.66, near: .5, far: 6500, fog: [120, 2500] });
  platform.world = view;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const rand = (a, b) => a + Math.random() * (b - a);
  const mix = (a, b, t) => a + (b - a) * t;
  const wrap=(value,span)=>((value%span)+span)%span;
  const flightSpeed=85;
  const C = { mint: '#9bf5d8', dim: '#69aaad', red: '#ff625e', yellow: '#f3ca78' };
  let width, height, dpr, aspect, focal, last = 0, mode = 'ready', time = 0;
  let player, enemies = [], shots = [], hostile = [], particles = [], missiles = [];
  let score = 0, wave = 1, kills = 0, spawnTimer = 0, waveTimer = 0, gunTimer = 0, missileTimer = 0, damageFlash = 0, shake = 0;
  let firing = false, touchFiring = false, muted = platform.sound.muted, toast = '', toastTime = 0;
  let autoFire=platform.mini,stickId=null,fireId=null;
  const stick={x:0,y:0};
  function releaseControls(){stickId=fireId=null;stick.x=stick.y=0;firing=touchFiring=false;keys.clear();}
  const keys = new Set(), aim = { x: 0, y: 0 }, camera = { x: 0, y: 18, roll: 0 };
  const stats = { frames: 0, shots: 0, hits: 0, missilesFired: 0 };
  let vertices = [];
  function tri(a, b, c, color) { for (const p of [a,b,c]) vertices.push(...p,...color); }
  function quad(a,b,c,d,color) { tri(a,b,c,color); tri(a,c,d,color); }
  function resize() {
    width = platform.width; height = platform.height; dpr = Math.min(platform.pixelRatio || 1, 2); aspect = width / height;
    view.resize(width,height,dpr);
    hud.width=Math.round(width*dpr);hud.height=Math.round(height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);focal=height*.89;
  }
  platform.on('resize', resize); resize();
  // Deterministic scenery prevents islands from changing shape as the camera moves.
  const islands = Array.from({length: 28}, (_,i) => ({x:(i%2?1:-1)*(180+(i*127)%750),z:-140-i*185,r:70+(i*31)%135,h:25+(i*23)%110}));
  function scenery() {
    const sky = [
      [-10000,-4000,-5900,.69,.75,.72], [10000,-4000,-5900,.69,.75,.72], [10000,7000,-5900,.09,.23,.36],
      [-10000,-4000,-5900,.69,.75,.72], [10000,7000,-5900,.09,.23,.36], [-10000,7000,-5900,.09,.23,.36]
    ];
    for (const v of sky) vertices.push(...v);
    for(let i=0;i<32;i++) { const a=i/32*Math.PI*2,b=(i+1)/32*Math.PI*2;
      tri([2300,1700,-5800],[2300+Math.cos(a)*165,1700+Math.sin(a)*165,-5800],[2300+Math.cos(b)*165,1700+Math.sin(b)*165,-5800],[1,.88,.61]);
    }
    quad([-6000,-55,100], [6000,-55,100], [6000,-55,-6000], [-6000,-55,-6000], [.055,.22,.29]);
    for (let z = 0; z < 2500; z += 90) {
      const zz = -wrap(z-time*flightSpeed,2500);
      for (let x = -1800; x < 1800; x += 160) {
        const xx = x + Math.sin(z*.03)*35;
        quad([xx,-54.8,zz],[xx+randWave(z,x),-54.8,zz],[xx+randWave(z,x),-54.8,zz-1.1],[xx,-54.8,zz-1.1],[.12,.34,.4]);
      }
    }
    for (const island of islands) {
      const z = -wrap(-island.z-time*flightSpeed,5000)-100, n = 9;
      for (let j=0;j<n;j++) {
        const a = j/n*Math.PI*2, b = (j+1)/n*Math.PI*2;
        const p = [island.x+Math.cos(a)*island.r,-53,z+Math.sin(a)*island.r];
        const q = [island.x+Math.cos(b)*island.r,-53,z+Math.sin(b)*island.r];
        tri(p,q,[island.x-15,island.h-55,z-12],j<4?[.23,.34,.29]:[.12,.24,.24]);
        tri(p,q,[island.x,-54,z], [.36,.41,.34]);
      }
    }
    // Pale cloud facets at the horizon.
    for(let i=0;i<18;i++) {
      const x=(i-9)*290, z=-2500-(i%3)*650, y=180+(i%4)*55;
      tri([x-230,y,z],[x+280,y,z],[x+30,y+110,z],[.63,.74,.77]);
    }
  }
  function randWave(z,x) { return 20 + (Math.sin(z+x)*.5+.5)*65; }
  function jet(e) {
    const size = e.heavy ? 5.5 : 3;
    const p=(x,y,z)=>{const r=e.bank||0;return [e.x+(x*Math.cos(r)-y*Math.sin(r))*size,e.y+(x*Math.sin(r)+y*Math.cos(r))*size,e.z+z*size];};
    const dark=[.18,.25,.29], top=[.4,.47,.48], edge=[.29,.36,.39];
    tri(p(0,1.1,8),p(-1.5,0,-6),p(1.5,0,-6),top);
    tri(p(0,-1,8),p(1.5,0,-6),p(-1.5,0,-6),dark);
    tri(p(-1,0,3),p(-11,-.3,-4),p(-1,0,-2),edge);
    tri(p(1,0,3),p(1,0,-2),p(11,-.3,-4),top);
    tri(p(0,0,-3),p(0,4,-6),p(0,0,-7),top);
    tri(p(-.6,1,2),p(.6,1,2),p(0,2,0),[.22,.62,.68]);
    const glow=.8+Math.sin(time*40)*.2;
    quad(p(-1.5,-.6,-6.1),p(-.2,-.6,-6.1),p(-.2,.6,-6.1),p(-1.5,.6,-6.1),[1,.42*glow,.09]);
    quad(p(.2,-.6,-6.1),p(1.5,-.6,-6.1),p(1.5,.6,-6.1),p(.2,.6,-6.1),[1,.42*glow,.09]);
    tri(p(-1,0,-6),p(1,0,-6),p(0,0,-11-randWave(e.z,1)*.06),[1,.65,.21]);
  }
  function streak(s,color,size=.35) {
    const dz = s.vz>0 ? -5 : 9;
    quad([s.x-size,s.y,s.z],[s.x+size,s.y,s.z],[s.x+size*.3,s.y,s.z+dz],[s.x-size*.3,s.y,s.z+dz],color);
    quad([s.x,s.y-size,s.z],[s.x,s.y+size,s.z],[s.x,s.y+size*.3,s.z+dz],[s.x,s.y-size*.3,s.z+dz],color);
  }
  function renderWorld() {
    vertices=[]; scenery(); enemies.forEach(jet);
    shots.forEach(s=>streak(s,[.28,1,.85])); hostile.forEach(s=>streak(s,[1,.25,.12],.5));
    missiles.forEach(s=>streak(s,[1,.84,.4],.8));
    for (const p of particles) {
      const r=p.life*p.size;
      tri([p.x-r,p.y-r,p.z],[p.x+r,p.y-r,p.z],[p.x,p.y+r,p.z],[1,clamp(p.life*.65,.15,.8),.08]);
    }
    view.setDynamic(vertices);
    view.render(camera, null, camera.roll);
  }
  function project(x,y,z) {
    const dx=x-camera.x, dy=y-camera.y, c=Math.cos(camera.roll), s=Math.sin(camera.roll);
    return {x:width/2+(c*dx+s*dy)*focal/-z,y:height/2-(-s*dx+c*dy)*focal/-z};
  }
  function text(str,x,y,size=11,color=C.mint,align='left') {
    ctx.fillStyle=color;ctx.font=`${size}px "SFMono-Regular",Consolas,monospace`;ctx.textAlign=align;ctx.fillText(str,x,y);
  }
  function line(points,color=C.mint,lw=1) {
    ctx.strokeStyle=color;ctx.lineWidth=lw;ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.stroke();
  }
  function panel(x,y,w,h) {
    ctx.fillStyle='#071b25d9';ctx.fillRect(x,y,w,h);ctx.strokeStyle='#47778066';ctx.lineWidth=1;ctx.strokeRect(x+.5,y+.5,w,h);
    line([[x,y+12],[x,y],[x+12,y]],'#82cab5',2);
  }
  function drawHUD() {
    ctx.clearRect(0,0,width,height);
    if(platform.mini){drawTouchHUD();return;}
    const small=width<700, cx=width/2, cy=height/2;
    // Canopy rim: layered structure leaves the combat area unobstructed.
    const canopy=ctx.createLinearGradient(0,0,0,height);canopy.addColorStop(0,'#122630');canopy.addColorStop(.5,'#091a23');canopy.addColorStop(1,'#20323b');
    for(const side of [-1,1]) {
      const outer=side<0?0:width, inner=cx+side*width*.25;
      ctx.beginPath();ctx.moveTo(outer,0);ctx.lineTo(inner,0);ctx.bezierCurveTo(cx+side*width*.38,height*.13,cx+side*width*.43,height*.39,outer,height*.82);ctx.closePath();ctx.fillStyle=canopy;ctx.fill();
      ctx.beginPath();ctx.moveTo(inner,0);ctx.bezierCurveTo(cx+side*width*.38,height*.13,cx+side*width*.43,height*.39,outer,height*.82);ctx.strokeStyle='#79929766';ctx.lineWidth=2;ctx.stroke();
      for(let i=1;i<5;i++){ctx.fillStyle='#a3b8b455';ctx.beginPath();ctx.arc(outer-side*width*.018*i,height*(.69-i*.11),2,0,7);ctx.fill();}
    }
    // Glass reflections and lens glow.
    const sun=ctx.createRadialGradient(width*.82,height*.16,1,width*.82,height*.16,width*.35);sun.addColorStop(0,'#ffe8b028');sun.addColorStop(1,'#ffe8b000');ctx.fillStyle=sun;ctx.fillRect(0,0,width,height*.75);
    const margin=small?24:65, top=small?85:106;
    text('SHIELD',margin,top,9,C.dim);text(String(Math.ceil(player.shield)).padStart(3,'0')+'%',margin+125,top,14,C.mint,'right');
    for(let i=0;i<10;i++){ctx.fillStyle=i<player.shield/10?(player.shield<30?C.red:C.mint):'#79999a33';ctx.fillRect(margin+i*13,top+10,10,5);}
    text('SCORE '+String(score).padStart(7,'0'),margin,top+41,11,'#d5eceb');
    text('WAVE / '+String(wave).padStart(2,'0'),width-margin,top,14,C.mint,'right');
    text('HOSTILES '+String(enemies.length).padStart(2,'0'),width-margin,top+23,9,C.dim,'right');
    // Heading tape.
    const tapeY=small?70:74;
    for(let i=-3;i<=3;i++){const x=cx+i*48;line([[x,tapeY+5],[x,tapeY+10]],'#7fdfc28a');text(String((90+i*15+Math.round(player.x*.2)+360)%360).padStart(3,'0'),x,tapeY-4,9,C.dim,'center');}
    line([[cx-5,tapeY+13],[cx,tapeY+19],[cx+5,tapeY+13]],C.mint);
    // Pitch ladder, velocity and altitude tapes.
    if(!small){for(let i=-2;i<=2;i++){const y=cy+i*42+camera.y*.15;const gap=i===0?45:25;line([[cx-75,y],[cx-gap,y]],'#8be6c66b');line([[cx+gap,y],[cx+75,y]],'#8be6c66b');text(String(-i*10),cx+85,y+3,9,'#8be6c68c');}
      for(const side of [-1,1]){const x=cx+side*width*.25;line([[x,cy-65],[x,cy+80]],'#84d6c27a');for(let i=0;i<6;i++){const y=cy-62+i*26;line([[x,y],[x+side*7,y]],'#84d6c27a');text(String(side<0?820-i*30:3500-i*100),x+side*16,y+3,9,C.dim,side<0?'right':'left');}text(side<0?'SPD / KTS':'ALT / M',x,cy-90,9,C.dim,'center');text(side<0?'720':String(Math.round(3200+player.y*10)),x,cy+109,15,C.mint,'center');}}
    // Target indicators are projected from the actual 3D enemy positions.
    let locked=null, best=Infinity;
    const ret={x:cx+aim.x*focal,y:cy-aim.y*focal};
    for(const e of enemies){if(e.z>-8)continue;const p=project(e.x,e.y,e.z);if(p.x<20||p.x>width-20||p.y<80||p.y>height*.78)continue;
      const dist=Math.hypot(p.x-ret.x,p.y-ret.y);if(dist<best){best=dist;locked=e;}
      const r=clamp(950/-e.z,9,23)*(e.heavy?1.6:1);
      const color=dist<65?C.red:'#f7b39799';
      line([[p.x-r+5,p.y-r],[p.x-r,p.y-r],[p.x-r,p.y-r+5]],color);line([[p.x+r-5,p.y-r],[p.x+r,p.y-r],[p.x+r,p.y-r+5]],color);
      line([[p.x-r,p.y+r-5],[p.x-r,p.y+r],[p.x-r+5,p.y+r]],color);line([[p.x+r,p.y+r-5],[p.x+r,p.y+r],[p.x+r-5,p.y+r]],color);
      text(Math.round(-e.z)+' m',p.x,p.y+r+15,9,color,'center');
    }
    if(locked&&best<65){const p=project(locked.x,locked.y,locked.z),r=28;line([[p.x,p.y-r],[p.x+r,p.y],[p.x,p.y+r],[p.x-r,p.y],[p.x,p.y-r]],C.red,1.3);text('LOCK / E',p.x,p.y-r-12,9,C.red,'center');}
    ctx.strokeStyle=C.mint;ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(ret.x,ret.y,12,0,7);ctx.stroke();line([[ret.x-22,ret.y],[ret.x-7,ret.y]],C.mint);line([[ret.x+7,ret.y],[ret.x+22,ret.y]],C.mint);line([[ret.x,ret.y-22],[ret.x,ret.y-7]],C.mint);ctx.fillStyle='#e3fff1';ctx.fillRect(ret.x-1,ret.y-1,2,2);
    // Dashboard, center console, radar and weapon screens.
    const dash=height*.79;
    ctx.beginPath();ctx.moveTo(0,height*.86);ctx.lineTo(width*.18,dash+18);ctx.lineTo(width*.39,dash);ctx.lineTo(width*.43,dash-18);ctx.lineTo(width*.57,dash-18);ctx.lineTo(width*.61,dash);ctx.lineTo(width*.82,dash+18);ctx.lineTo(width,height*.86);ctx.lineTo(width,height);ctx.lineTo(0,height);ctx.closePath();
    const metal=ctx.createLinearGradient(0,dash,0,height);metal.addColorStop(0,'#34434b');metal.addColorStop(.045,'#14232c');metal.addColorStop(.45,'#0b1922');metal.addColorStop(1,'#061119');ctx.fillStyle=metal;ctx.fill();ctx.strokeStyle='#57707b';ctx.lineWidth=2;ctx.stroke();
    line([[width*.24,dash+15],[width*.39,dash+6],[width*.43,dash-11],[width*.57,dash-11],[width*.61,dash+6],[width*.76,dash+15]],'#d3c29866',2);
    const radius=clamp(height*.091,37,82), rx=width*(small?.22:.25), ry=dash+(height-dash)*.52;
    radar(rx,ry,radius);
    const weaponW=small?115:Math.min(200,width*.18), wx=width*(small?.62:.65), wy=dash+Math.min(26,Math.max(8,(height-dash-76)/2));
    panel(wx,wy,weaponW,Math.max(65,height*.12));
    text('PULSE CANNON',wx+12,wy+16,8,C.dim);text('∞',wx+weaponW-12,wy+20,22,C.mint,'right');
    line([[wx+10,wy+29],[wx+weaponW-10,wy+29]],'#577b7e66');
    text('MISSILES',wx+12,wy+46,8,C.dim);text(String(player.missiles).padStart(2,'0'),wx+weaponW-12,wy+52,20,player.missiles?C.mint:C.red,'right');
    text('E / SEEK & DESTROY',wx+12,wy+65,7,C.dim);
    if(!small){const sw=width*.15,sx=cx-sw/2;panel(sx,wy-4,sw,height*.13);text('FALCON / FLIGHT VECTOR',cx,wy+12,8,C.dim,'center');
      for(let j=0;j<5;j++){const y=wy+28+j*10;line([[sx+12,y],[sx+sw-12,y]],'#8fc2c529');}line([[cx-40,wy+50],[cx-14,wy+50],[cx-7,wy+58],[cx,wy+40],[cx+7,wy+58],[cx+14,wy+50],[cx+40,wy+50]],C.mint);text('ENG 01   98%  /  ENG 02   98%',cx,wy+79,7,C.dim,'center');
      for(const x of [width*.075,width*.9]){for(let j=0;j<3;j++){panel(x,wy+5+j*18,34,10);ctx.fillStyle=j===1?'#d7ae67':'#74d9bf';ctx.fillRect(x+3,wy+8+j*18,20+j*3,4);}}
    }
    if(hostile.some(s=>s.z>-160&&Math.hypot(s.x-player.x,s.y-player.y)<20)&&mode==='playing') {const blink=Math.sin(time*12)>.1;if(blink){text('△  MISSILE / INCOMING',cx,cy-110,12,C.red,'center');line([[cx-110,cy-129],[cx+110,cy-129]],C.red);}}
    if(toastTime>0){text(toast,cx,height*.2,small?12:16,C.yellow,'center');text('TACTICAL COMMAND / FALCON 01',cx,height*.2+20,8,C.dim,'center');}
    if(damageFlash>0){ctx.fillStyle=`rgba(255,55,32,${damageFlash*.24})`;ctx.fillRect(0,0,width,height);}
    const vignette=ctx.createRadialGradient(cx,cy,height*.25,cx,cy,width*.7);vignette.addColorStop(0,'#0000');vignette.addColorStop(1,'#00121a77');ctx.fillStyle=vignette;ctx.fillRect(0,0,width,height);
    // Small instrument label stays readable above the footer.
    text('RDR / ACTIVE',rx-radius,Math.min(height-7,ry+radius+14),7,C.dim);
  }
  function drawTouchHUD(){
    const ret={x:width/2+aim.x*focal,y:height/2-aim.y*focal};
    for(const enemy of enemies){
      if(enemy.z>-8)continue;
      const p=project(enemy.x,enemy.y,enemy.z);
      if(p.x<24||p.x>width-24||p.y<90||p.y>height-125)continue;
      const locked=Math.hypot(p.x-ret.x,p.y-ret.y)<50,r=clamp(950/-enemy.z,12,25);
      const color=locked?C.red:C.yellow;
      line([[p.x-r,p.y-r+8],[p.x-r,p.y-r],[p.x-r+8,p.y-r]],color,2);
      line([[p.x+r-8,p.y+r],[p.x+r,p.y+r],[p.x+r,p.y+r-8]],color,2);
      text(locked?'已锁定':Math.round(-enemy.z)+'米',p.x,p.y-r-10,12,color,'center');
    }
    ctx.strokeStyle=C.mint;ctx.lineWidth=2;ctx.beginPath();ctx.arc(ret.x,ret.y,13,0,Math.PI*2);ctx.stroke();
    line([[ret.x-23,ret.y],[ret.x-8,ret.y]],C.mint,2);line([[ret.x+8,ret.y],[ret.x+23,ret.y]],C.mint,2);
    if(toastTime>0)text(toast.replace(/^[A-Z0-9 /]+\/ /,''),width/2,height*.32,13,C.yellow,'center');
    if(damageFlash>0){ctx.fillStyle=`rgba(255,55,32,${damageFlash*.24})`;ctx.fillRect(0,0,width,height);}
  }
  function radar(x,y,r) {
    ctx.save();ctx.translate(x,y);ctx.fillStyle='#061d24';ctx.beginPath();ctx.arc(0,0,r+7,0,7);ctx.fill();
    ctx.strokeStyle='#70d4bc80';ctx.lineWidth=1;
    for(const f of [.33,.66,1]){ctx.beginPath();ctx.arc(0,0,r*f,0,7);ctx.stroke();}
    line([[-r,0],[r,0]],'#81d6c32e');line([[0,-r],[0,r]],'#81d6c32e');
    const a=time*1.3;ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,r,a-.65,a);ctx.closePath();ctx.fillStyle='#81efd426';ctx.fill();line([[0,0],[Math.cos(a)*r,Math.sin(a)*r]],'#a1ffe199');
    for(const e of enemies){const bx=clamp((e.x-player.x)/170,-1,1)*r*.8,by=clamp(e.z/850,-1,1)*r*.85;ctx.fillStyle=e.heavy?C.yellow:C.red;ctx.shadowColor=ctx.fillStyle;ctx.shadowBlur=7;ctx.beginPath();ctx.arc(bx,by,e.heavy?3.5:2.5,0,7);ctx.fill();ctx.shadowBlur=0;}
    line([[-5,8],[0,-3],[5,8],[0,5],[-5,8]],C.mint,1.4);text('N',0,-r-8,8,C.dim,'center');ctx.restore();
  }
  function announce(message,duration=3){toast=message;toastTime=duration;}
  function reset() {
    releaseControls();
    player={x:0,y:18,shield:100,missiles:6};score=0;wave=1;kills=0;
    enemies=[];shots=[];hostile=[];particles=[];missiles=[];
    spawnTimer=0;waveTimer=0;gunTimer=0;missileTimer=0;damageFlash=0;shake=0;
    aim.x=aim.y=0;camera.x=0;camera.y=18;camera.roll=0;
    stats.shots=stats.hits=stats.missilesFired=0;
  }
  function spawn(demo=false, heavy=false) {
    const i=enemies.length;
    enemies.push({x:rand(-105,105),y:rand(-5,75),z:demo?-220-i*90:rand(-650,-400),phase:rand(0,7),speed:demo?0:rand(23,36)+wave*3,hp:heavy?12:3,heavy,bank:0,fire:rand(2.5,5)});
  }
  function start() {
    platform.settingsOpen=false;
    reset();mode='playing';platform.visible('menu',false);platform.visible('status',false);
    platform.text('flight-status','MISSION ACTIVE');platform.text('pause','Ⅱ');platform.attribute('pause','aria-label','暂停');
    for(let i=0;i<4;i++)spawn();announce('WAVE 01 / 海岛拦截');
    platform.sound.start();
  }
  function pause() {
    if(mode!=='playing'&&mode!=='paused')return;
    platform.cancelTouches();releaseControls();
    if(mode==='playing') {mode='paused';firing=false;touchFiring=false;keys.clear();platform.text('status-label','FLIGHT SYSTEM / STANDBY');platform.text('status-title','任务暂停');platform.text('status-detail','空域已冻结，等待你的指令。');platform.visible('resume',true);platform.visible('status',true);platform.text('pause','▶');platform.attribute('pause','aria-label','继续');platform.text('flight-status','MISSION PAUSED');}
    else{mode='playing';platform.settingsOpen=false;platform.visible('menu',false);platform.visible('status',false);platform.text('pause','Ⅱ');platform.attribute('pause','aria-label','暂停');platform.text('flight-status','MISSION ACTIVE');}
    if(mode==='playing')platform.sound.continue();else platform.sound.pause();
  }
  function showMenu(){
    if(mode==='playing')pause();
    platform.cancelTouches();releaseControls();platform.settingsOpen=false;platform.sound.pause();
    platform.visible('status',false);platform.visible('menu',true);
  }
  function back(){
    if(platform.settingsOpen)platform.settingsOpen=false;
    else if(mode==='playing')pause();
    else if(!platform.isVisible('menu'))showMenu();
    else return true;
    return false;
  }
  function end() {
    platform.cancelTouches();releaseControls();
    mode='over';firing=false;touchFiring=false;keys.clear();platform.text('status-label','MISSION REPORT / SIGNAL LOST');platform.text('status-title','任务结束');platform.text('status-detail',`最终得分  ${String(score).padStart(7,'0')}\n击落 ${kills} 架敌机 · 抵达第 ${wave} 波`); platform.visible('resume',false);platform.text('restart','重新出击 →');platform.visible('status',true);platform.text('flight-status','SIGNAL LOST');platform.sound.finish(false);
  }
  function explosion(e,large=false) {
    for(let i=0;i<(large?45:8);i++)particles.push({x:e.x,y:e.y,z:e.z,vx:rand(-20,20),vy:rand(-20,20),vz:rand(-15,15),life:large?rand(.6,1.3):.25,size:large?rand(1,4):1});
  }
  function damage(amount) {
    if(mode!=='playing')return;player.shield=Math.max(0,player.shield-amount);damageFlash=1;shake=.8;platform.sound.effect('damage');if(player.shield<=0)end();
  }
  function hit(e,amount) {
    if(!enemies.includes(e))return;e.hp-=amount;stats.hits++;explosion(e);
    if(e.hp<=0){explosion(e,true);enemies.splice(enemies.indexOf(e),1);score+=e.heavy?1500:250;kills++;platform.sound.effect('explosion');}
    else platform.sound.effect('hit');
  }
  function shoot() {
    for(const side of [-1,1]) {
      const x=player.x+side*2.7,y=player.y-2.8,z=-5,targetZ=-260;
      // Both barrels converge on the actual projected aiming ray.
      const tx=player.x+aim.x*-targetZ,ty=player.y+aim.y*-targetZ;
      shots.push({x,y,z,vx:(tx-x)/.48,vy:(ty-y)/.48,vz:-530,life:2});
    }
    stats.shots++;platform.sound.effect('shot');
  }
  function launchMissile() {
    if(mode!=='playing'||missileTimer>0)return;
    if(!player.missiles){announce('导弹已耗尽 / 等待下一波补给',1.5);platform.sound.effect('alert');return;}
    let target=null,best=Infinity;
    for(const e of enemies){const p=project(e.x,e.y,e.z);const d=Math.hypot(p.x-width/2-aim.x*focal,p.y-height/2+aim.y*focal);if(d<best&&e.z<-12){target=e;best=d;}}
    if(!target){announce('NO TARGET / 未发现可锁定目标',1.5);platform.sound.effect('alert');return;}
    player.missiles--;missileTimer=.8;stats.missilesFired++;missiles.push({x:player.x+3,y:player.y-3,z:-7,target,vz:-200,life:5});platform.sound.effect('missile');announce('MISSILE AWAY / 导弹已发射',1.2);
  }
  function update(dt) {
    time+=dt;toastTime-=dt;damageFlash=Math.max(0,damageFlash-dt*2);shake=Math.max(0,shake-dt*3);
    if(mode==='playing') {
      const dx=platform.mini?stick.x:(keys.has('d')||keys.has('arrowright')?1:0)-(keys.has('a')||keys.has('arrowleft')?1:0);
      const dy=platform.mini?stick.y:(keys.has('w')||keys.has('arrowup')?1:0)-(keys.has('s')||keys.has('arrowdown')?1:0);
      player.x=clamp(player.x+dx*42*dt,-130,130);player.y=clamp(player.y+dy*32*dt,-20,100);
      camera.roll=mix(camera.roll,-dx*.065,Math.min(dt*5,1));
      camera.x=mix(camera.x,player.x,Math.min(dt*10,1))+Math.sin(time*53)*shake*.15;
      camera.y=mix(camera.y,player.y,Math.min(dt*10,1))+Math.cos(time*61)*shake*.15;
      if(platform.mini){
        let target=null,best=.5;
        for(const enemy of enemies){if(enemy.z>=-20)continue;const p=project(enemy.x,enemy.y,enemy.z),distance=Math.hypot(p.x-width/2,p.y-height/2)/focal;if(distance<best){best=distance;target=enemy;}}
        const blend=1-Math.exp(-8*dt);
        aim.x=mix(aim.x,target?clamp((target.x-player.x)/-target.z,-.65,.65):0,blend);
        aim.y=mix(aim.y,target?clamp((target.y-player.y)/-target.z,-.4,.45):0,blend);
      }
      gunTimer-=dt;missileTimer-=dt;
      if((autoFire||firing||touchFiring||keys.has(' '))&&gunTimer<=0){shoot();gunTimer=.105;}
      spawnTimer-=dt;if(spawnTimer<=0&&enemies.length<4+Math.min(wave,5)){spawn();spawnTimer=Math.max(1.7,4-wave*.2);}
      waveTimer+=dt;if(waveTimer>28){wave++;waveTimer=0;player.missiles=Math.min(8,player.missiles+3);player.shield=Math.min(100,player.shield+15);announce(`WAVE ${String(wave).padStart(2,'0')} / ${wave%3===0?'重型战机接近':'敌方增援抵达'} · 护盾与导弹已补给`);spawn(false,wave%3===0);platform.sound.effect('checkpoint');}
      for(const e of [...enemies]) {
        e.z+=e.speed*dt;e.x+=Math.sin(time*.7+e.phase)*dt*9;e.bank=Math.sin(time*.7+e.phase)*.18;e.fire-=dt;
        if(e.fire<=0&&e.z<-45){const speed=110+wave*4, dz=-e.z, t=dz/speed;hostile.push({x:e.x,y:e.y,z:e.z,vx:(player.x-e.x)/t,vy:(player.y-e.y)/t,vz:speed,life:10});e.fire=rand(2.4,5);}
        if(e.z>5){enemies.splice(enemies.indexOf(e),1);damage(e.heavy?20:8);}
      }
      for(const s of shots){const oldZ=s.z;s.x+=s.vx*dt;s.y+=s.vy*dt;s.z+=s.vz*dt;s.life-=dt;
        for(const e of enemies){if(e.z<=oldZ+7&&e.z>=s.z-7){const t=clamp((e.z-oldZ)/(s.z-oldZ),0,1), x=s.x-s.vx*dt*(1-t),y=s.y-s.vy*dt*(1-t),size=e.heavy?19:10;if(Math.abs(x-e.x)<size&&Math.abs(y-e.y)<size*.65){hit(e,1);s.life=0;break;}}}}
      shots=shots.filter(s=>s.life>0&&s.z>-1500);
      for(const s of hostile){s.x+=s.vx*dt;s.y+=s.vy*dt;s.z+=s.vz*dt;s.life-=dt;if(s.z>=-3){if(Math.hypot(s.x-player.x,s.y-player.y)<7)damage(6);s.life=0;}}
      hostile=hostile.filter(s=>s.life>0);
      for(const m of missiles){m.life-=dt;const e=m.target;if(!enemies.includes(e)){m.life=0;continue;}const dx=e.x-m.x,dy=e.y-m.y,dz=e.z-m.z,dist=Math.hypot(dx,dy,dz),step=260*dt;if(dist<step+8){hit(e,8);m.life=0;}else{m.x+=dx/dist*step;m.y+=dy/dist*step;m.z+=dz/dist*step;}}
      missiles=missiles.filter(s=>s.life>0);
    }
    for(const p of particles){p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.life-=dt;}particles=particles.filter(p=>p.life>0);
  }
  function frame(now) {
    const dt=Math.min((now-last)/1000||0,.04);last=now;stats.frames++;
    if(mode!=='paused'&&mode!=='over')update(dt);
    platform.sound.engine(2600+Math.abs(stick.y)*600,.45,mode==='playing');
    renderWorld();drawHUD();platform.present(null,hud,{muted,missiles:player.missiles,shield:player.shield,score,wave,autoFire,stick,canResume:mode==='paused'});platform.raf(frame);
  }
  function pointerAim(e){if(mode!=='playing'||platform.mini)return;aim.x=clamp((e.clientX-width/2)/focal,-.65,.65);aim.y=clamp((height/2-e.clientY)/focal,-.4,.45);}
  platform.control('world','pointermove',pointerAim);
  platform.control('world','pointerdown',e=>{if(mode==='playing'){platform.capture('world',e.pointerId);pointerAim(e);if(e.pointerType==='mouse')firing=true;} });
  platform.on('pointerup',e=>{if(e.pointerType==='mouse')firing=false;});
  platform.on('pointercancel',e=>{if(e.pointerType==='mouse')firing=false;});
  platform.control('world','contextmenu',e=>e.preventDefault());
  platform.style('world','touchAction','none');
  if(platform.mini)platform.control('back-menu','click',showMenu);
  platform.control('fire-touch','pointerdown',e=>{if(mode!=='playing'||fireId!==null)return;e.preventDefault();fireId=e.pointerId;platform.capture('fire-touch',e.pointerId);touchFiring=true;});
  for(const type of ['pointerup','pointercancel','lostpointercapture'])platform.control('fire-touch',type,e=>{if(e.pointerId===fireId){fireId=null;touchFiring=false;}});
  function moveStick(e){const r=platform.bounds('move-stick');if(!r)return;const x=(e.clientX-r.left-r.width/2)/(r.width*.4),y=(r.top+r.height/2-e.clientY)/(r.height*.4),length=Math.hypot(x,y);stick.x=length<.12?0:x/Math.max(1,length);stick.y=length<.12?0:y/Math.max(1,length);if(!platform.mini)for(const [key,on]of [['a',stick.x<-.2],['d',stick.x>.2],['w',stick.y>.2],['s',stick.y<-.2]])on?keys.add(key):keys.delete(key);}
  platform.control('move-stick','pointerdown',e=>{if(mode!=='playing'||stickId!==null)return;e.preventDefault();stickId=e.pointerId;platform.capture('move-stick',e.pointerId);moveStick(e);});
  platform.control('move-stick','pointermove',e=>{if(e.pointerId===stickId&&platform.hasCapture('move-stick',e.pointerId))moveStick(e);});
  for(const type of ['pointerup','pointercancel','lostpointercapture'])platform.control('move-stick',type,e=>{if(e.pointerId===stickId){stickId=null;stick.x=stick.y=0;for(const key of ['w','a','s','d'])keys.delete(key);}});
  platform.control('missile-touch','click',launchMissile);
  platform.control('start','click',start);platform.control('restart','click',start);platform.control('resume','click',pause);platform.control('pause','click',pause);
  function toggleSound(){muted=platform.sound.toggle();platform.text('sound',muted?'声音 OFF':'声音 ON');platform.attribute('sound','aria-pressed',!muted);platform.attribute('sound','aria-label',muted?'开启声音':'关闭声音');}
  async function fullscreen(){try{await platform.fullscreen();}catch{announce('当前环境不支持全屏',2);}}
  platform.control('sound','click',toggleSound);platform.control('fullscreen','click',fullscreen);
  platform.on('keydown',e=>{
    const k=e.key.toLowerCase();if([' ','arrowup','arrowdown','arrowleft','arrowright'].includes(k))e.preventDefault();
    if(e.repeat)return;
    if(k==='p'||k==='escape')pause();if(k==='e')launchMissile();if(k==='m')toggleSound();if(k==='f')fullscreen();if(k==='r'&&mode==='over')start();
    keys.add(k);
  });
  platform.on('keyup',e=>keys.delete(e.key.toLowerCase()));
  platform.on('blur',()=>{keys.clear();firing=false;touchFiring=false;if(mode==='playing')pause();});
  platform.on('visibilitychange',()=>{if(platform.hidden&&mode==='playing')pause();});
  // Read-only telemetry makes browser smoke checks use the same state as the instruments.
  platform.expose('raiden',{engine:'Three.js',revision:Renderer.revision,back,get state(){return {mode,score,wave,kills,autoFire,stick:{...stick},shield:player.shield,missiles:player.missiles,player:{x:player.x,y:player.y},enemies:enemies.map(e=>({x:e.x,y:e.y,z:e.z,hp:e.hp})),hostile:hostile.length,...stats};}});
  platform.text('sound',muted?'声音 OFF':'声音 ON');platform.attribute('sound','aria-pressed',!muted);
  reset();for(let i=0;i<5;i++)spawn(true);platform.raf(frame);
});
