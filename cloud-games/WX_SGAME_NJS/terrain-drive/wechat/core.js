(function(factory){
  if(typeof module==='object'&&module.exports)module.exports=factory;
  else factory(window.GamePlatform.create('terrain',window.wx?{wx:window.wx,global:window,raf:requestAnimationFrame}:{}),window.DrivePhysics,window.GameRenderer);
})(function(platform,P,Renderer){
  'use strict';
  const canvas=platform.canvas('scene'),map=platform.canvas('map'),mctx=map.getContext('2d');map.width=360;map.height=280;
  const view=new Renderer.ThreeWorld(canvas,{renderer:platform.renderer,fov:52,near:.2,far:1000,background:[.72,.76,.64],fog:[90,650]});
  platform.world=view;
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t;
  const car=P.create(),keys=new Set(),pointer={throttle:0,brake:0,steer:null};
  let mode='ready',elapsed=0,stage=0,distance=0,last=0,clock=0,cooldown=0,messageTime=0,collisions=0,recoveries=0;
  let throttle=0,brake=0,grade=0,carPitch=0,carRoll=0,muted=platform.sound.muted,finishedTime=0;
  let automatic=platform.mini,shiftTimer=0;
  const owners={throttle:null,brake:null,steering:null};
  let width=platform.width,height=platform.height,vertices=[];
  const camera={x:0,y:8,z:26},target={x:0,y:1,z:5};
  const stages=[
    ['起步 · 锥桶通道','1 挡起步，轻踩油门，在锥桶间找准车身位置。'],
    ['低挡 · 盘山爬坡','陡坡提前降至 1–2 挡。高挡牵引力不足，松刹车会溜坡。'],
    ['稳舵 · 峡谷窄桥','收油降速，保持车身居中。窄桥外没有路，谨慎修正方向。'],
    ['控速 · 碎石下坡','碎石抓地力较低。用低挡与刹车控制速度，避免急打方向。'],
    ['牵引 · 林间泥地','泥地阻力大，使用 1–2 挡保持动力，绕开岩石与木桩。'],
    ['收尾 · 倒车入库','驶到营地尽头，停车挂 R 挡，倒入金色车位并拉起手刹。']
  ];
  // Each point is [x, elevation, z]. Catmull–Rom creates continuous switchbacks.
  const controls=[[0,0,12],[0,0,-65],[25,3,-117],[80,16,-155],[112,30,-133],[92,37,-85],[142,40,-45],[205,40,-45],[270,40,-45],[313,24,-105],[295,7,-180],[233,0,-222],[165,0,-233],[90,0,-230],[28,0,-205],[-28,0,-140],[-48,0,-77],[-23,0,-29],[0,0,-5],[0,0,22]];
  const route=[];
  function zone(i){return i<2?0:i<6?1:i<8?2:i<11?3:i<14?4:5;}
  function cat(a,b,c,d,t){return .5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t);}
  let length=0;
  for(let i=0;i<controls.length-1;i++)for(let j=0;j<20;j++){
    const a=controls[Math.max(0,i-1)],b=controls[i],c=controls[i+1],d=controls[Math.min(controls.length-1,i+2)],t=j/20;
    const p={x:cat(a[0],b[0],c[0],d[0],t),y:Math.max(0,cat(a[1],b[1],c[1],d[1],t)),z:cat(a[2],b[2],c[2],d[2],t),zone:zone(i),s:length};
    const prev=route[route.length-1];if(prev)length+=Math.hypot(p.x-prev.x,p.y-prev.y,p.z-prev.z);p.s=length;route.push(p);
  }
  route.forEach((p,i)=>{const a=route[Math.max(0,i-1)],b=route[Math.min(route.length-1,i+1)];p.yaw=Math.atan2(b.x-a.x,-(b.z-a.z));p.slope=(b.y-a.y)/Math.max(.01,Math.hypot(b.x-a.x,b.z-a.z));p.width=p.zone===2?5.8:p.zone===4?11:10;});
  const gates=[0,1,2,3,4].map(z=>{let i=route.length-1;while(i>=0&&route[i].zone!==z)i--;return i-3;});
  const parking={x:0,z:4,width:5.2,length:8.5};
  function nearest(x,z){
    let best=Infinity,index=0,t=0;
    for(let i=0;i<route.length-1;i++){
      const a=route[i],b=route[i+1],dx=b.x-a.x,dz=b.z-a.z;
      const f=clamp(((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz),0,1),d=(x-a.x-dx*f)**2+(z-a.z-dz*f)**2;
      if(d<best){best=d;index=i;t=f;}
    }
    const a=route[index],b=route[index+1];
    return {...a,x:mix(a.x,b.x,t),y:mix(a.y,b.y,t),z:mix(a.z,b.z,t),s:mix(a.s,b.s,t),distance:Math.sqrt(best),index};
  }
  function ground(x,z){const r=nearest(x,z);if(x>174&&x<279&&z>-68&&z<-22)return 10;return Math.max(-.15,r.y*Math.exp(-r.distance*r.distance/2600)-.35);}
  function tri(a,b,c,color,lit=true){
    let light=1;
    if(lit){const u=b.map((v,i)=>v-a[i]),v=c.map((q,i)=>q-a[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],len=Math.hypot(...n)||1;light=.58+.42*Math.abs((n[0]*.38+n[1]*.86+n[2]*.3)/len);}
    for(const p of [a,b,c])vertices.push(...p,...color.map(v=>v*light));
  }
  function quad(a,b,c,d,color,lit=true){tri(a,b,c,color,lit);tri(a,c,d,color,lit);}
  function box(x,y,z,w,h,d,color,yaw=0){
    const p=(a,b,c)=>[x+a*Math.cos(yaw)-c*Math.sin(yaw),y+b,z+a*Math.sin(yaw)+c*Math.cos(yaw)];
    const a=p(-w/2,0,-d/2),b=p(w/2,0,-d/2),c=p(w/2,0,d/2),e=p(-w/2,0,d/2),A=p(-w/2,h,-d/2),B=p(w/2,h,-d/2),C=p(w/2,h,d/2),E=p(-w/2,h,d/2);
    quad(a,b,B,A,color);quad(b,c,C,B,color);quad(c,e,E,C,color);quad(e,a,A,E,color);quad(A,B,C,E,color);
  }
  function cylinder(x,y,z,r,h,color,n=9){for(let i=0;i<n;i++){const a=i/n*Math.PI*2,b=(i+1)/n*Math.PI*2,p=[x+Math.cos(a)*r,y,z+Math.sin(a)*r],q=[x+Math.cos(b)*r,y,z+Math.sin(b)*r];quad(p,q,[q[0],y+h,q[2]],[p[0],y+h,p[2]],color);tri([x,y+h,z],[p[0],y+h,p[2]],[q[0],y+h,q[2]],color);}}
  const obstacles=[];
  let seed=817;function random(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646;}
  function buildWorld(){
    // Shared vertices on a coarse terrain grid; road elevation shapes the hillside.
    const grid=[];for(let x=-140;x<=410;x+=10){const row=[];for(let z=-310;z<=130;z+=10)row.push([x,ground(x,z),z]);grid.push(row);}
    for(let i=0;i<grid.length-1;i++)for(let j=0;j<grid[0].length-1;j++){
      const shade=random()*.035;quad(grid[i][j],grid[i+1][j],grid[i+1][j+1],grid[i][j+1],[.38+shade,.45+shade,.28+shade]);
    }
    // Canyon river beneath the raised bridge.
    quad([174,10.1,-68],[279,10.1,-68],[279,10.1,-22],[174,10.1,-22],[.27,.55,.55],false);
    for(let i=0;i<25;i++){const z=-66+i*1.7;quad([177,10.15,z],[275,10.15,z],[275,10.15,z+.16],[177,10.15,z+.16],[.48,.67,.61],false);}
    // Route, center marks, shoulder lines and bridge construction.
    for(let i=0;i<route.length-1;i++){
      const a=route[i],b=route[i+1],offset=(p,side,w)=>[p.x+Math.cos(p.yaw)*side*w,p.y+.09,p.z+Math.sin(p.yaw)*side*w];
      const color=a.zone===4?[.36,.29,.18]:a.zone===3?[.48,.47,.37]:[.27,.3,.27];
      quad(offset(a,-1,a.width/2),offset(a,1,a.width/2),offset(b,1,b.width/2),offset(b,-1,b.width/2),color);
      if(i%4<2&&a.zone!==4){quad(offset(a,-1,.075),offset(a,1,.075),offset(b,1,.075),offset(b,-1,.075),[.81,.69,.42],false);}
      if(a.zone!==4)for(const side of [-1,1]){quad(offset(a,side,a.width/2-.2),offset(a,side,a.width/2-.07),offset(b,side,b.width/2-.07),offset(b,side,b.width/2-.2),[.74,.75,.61],false);}
      if(a.zone===2){
        box(a.x,a.y-.5,a.z,a.width,.45,Math.hypot(b.x-a.x,b.z-a.z)+.5,[.43,.47,.39],a.yaw);
        for(const side of [-1,1]){const p=offset(a,side,a.width/2+.1);box(p[0],a.y+.2,p[2],.2,1.05,Math.hypot(b.x-a.x,b.z-a.z)+.3,[.63,.65,.51],a.yaw);}
        if(i%12===0)for(const side of [-1,1]){const p=offset(a,side,1.8);box(p[0],10,p[2],1.1,a.y-10,1.5,[.42,.44,.36]);}
      }else if(a.zone===1&&i%5===0){const p=offset(a,-1,a.width/2+.8);box(p[0],a.y,p[2],.4,.9,1.2,[.75,.74,.61],a.yaw);}
      if(i%12===0&&a.zone!==2){for(const side of [-1,1]){const p=offset(a,side,a.width/2+1);box(p[0],a.y,p[2],.12,1.2,.12,[.73,.76,.61]);box(p[0],a.y+.85,p[2],.16,.23,.16,[.89,.67,.28]);}}
    }
    // Depot and final reverse-parking bay.
    quad([-23,.06,-14],[24,.06,-14],[24,.06,33],[-23,.06,33],[.37,.4,.34]);
    obstacles.push({x:21,z:13,y:0,w:15,d:24,type:'building'});box(21,0,13,15,8,24,[.45,.51,.4]);box(21,8,13,16,.5,25,[.25,.32,.27]);
    box(13.4,.05,10,.15,5,8,[.16,.23,.2]);box(13.25,.1,10,.18,4.8,7.7,[.1,.17,.15]);
    for(let z=2;z<25;z+=5)box(13.2,.5,z,.2,1.7,2,[.66,.65,.49]);
    for(let i=0;i<3;i++){obstacles.push({x:-17,z:6+i*6,y:0,w:5,d:4,type:'crate'});box(-17,0,6+i*6,5,2.7,4,[.56,.33,.2]);box(-17,2.7,6+i*6,5.2,.12,4.2,[.69,.46,.24]);}
    const px=parking.x,pz=parking.z,pw=parking.width,pl=parking.length;
    for(const x of [px-pw/2,px+pw/2])quad([x-.07,.1,pz-pl/2],[x+.07,.1,pz-pl/2],[x+.07,.1,pz+pl/2],[x-.07,.1,pz+pl/2],[.92,.76,.4],false);
    quad([px-pw/2,.1,pz-pl/2],[px+pw/2,.1,pz-pl/2],[px+pw/2,.1,pz-pl/2+.15],[px-pw/2,.1,pz-pl/2+.15],[.92,.76,.4],false);
    // Slalom cones and roadside hazards; all share the physical collision list.
    for(let i=0;i<6;i++){
      const z=-22-i*7,r=nearest(0,z),x=r.x+(i%2?1:-1)*2.8;
      cylinder(x,0,z,.42,.12,[.23,.28,.23],4);cylinder(x,.12,z,.24,.55,[.92,.43,.16],5);cylinder(x,.45,z,.18,.13,[.94,.89,.68],5);
      obstacles.push({x,z,y:0,r:.45,type:'cone'});
    }
    for(let i=0;i<440;i++){
      const x=-115+random()*490,z=-285+random()*390,r=nearest(x,z);if(r.distance<r.width/2+5||Math.hypot(x,z-9)<37||(x>171&&x<282&&z>-72&&z<-18))continue;
      const y=ground(x,z),h=4+random()*8;
      if(random()<.76){box(x,y,z,.35,h*.42,.35,[.29,.24,.16]);for(let j=0;j<3;j++){const base=y+h*(.22+j*.19),radius=h*(.32-j*.055);for(let k=0;k<7;k++){const a=k/7*Math.PI*2,b=(k+1)/7*Math.PI*2;tri([x+Math.cos(a)*radius,base,z+Math.sin(a)*radius],[x+Math.cos(b)*radius,base,z+Math.sin(b)*radius],[x,base+h*.52,z],[.19+j*.025,.32+j*.025,.2]);}}obstacles.push({x,z,y,r:.65,type:'tree'});}
      else{box(x,y,z,2+random()*2,1.1+random()*2,2,[.44,.45,.34],random()*3);obstacles.push({x,z,y,r:1.7,type:'rock'});}
    }
    for(const index of [233,240,252]){const p=route[index],x=p.x+Math.cos(p.yaw)*3.7,z=p.z+Math.sin(p.yaw)*3.7;box(x,p.y,z,1.5,1.1,2.8,[.37,.31,.21],p.yaw);obstacles.push({x,z,y:p.y,r:1.4,type:'log'});}
    view.setStatic(vertices);vertices=[];
  }
  function resize(){width=platform.width;height=platform.height;view.resize(width,height,Math.min(platform.pixelRatio||1,1.75));}
  function vehicle(){
    const start=vertices.length;
    // Local model faces -Z, with a raised cabin, roof rack, spare tire and four steered wheels.
    box(0,.52,0,2.15,.65,4.4,[.17,.38,.32]);box(0,1.12,-.12,1.92,.92,2.65,[.2,.43,.35]);
    box(0,1.38,-1.47,1.72,.53,.04,[.3,.48,.46]);box(0,1.4,1.23,1.65,.48,.04,[.23,.34,.32]);
    for(const side of [-1,1]){box(side*.975,1.37,-.15,.04,.55,2.12,[.29,.43,.39]);box(side*.99,1.34,-.3,.07,.62,.1,[.15,.3,.24]);box(side*1.13,1.3,-1.03,.3,.2,.33,[.16,.27,.23]);box(side*1.04,.59,0,.18,.12,3.4,[.14,.2,.17]);}
    box(0,2.04,-.1,2,.12,2.9,[.14,.25,.2]);
    for(const x of [-.82,.82])box(x,2.17,-.1,.07,.13,2.5,[.48,.52,.39]);for(const z of [-1.2,0,1.05])box(0,2.17,z,1.65,.07,.07,[.48,.52,.39]);
    box(0,2.23,.25,1.2,.33,1.1,[.52,.45,.27]);box(0,.5,2.24,2.3,.22,.18,[.15,.21,.18]);box(0,.55,-2.24,2.3,.22,.2,[.15,.21,.18]);
    for(const side of [-1,1]){
      box(side*.77,.94,-2.22,.48,.22,.04,[.98,.87,.55]);box(side*.79,.98,2.22,.35,.19,.04,brake>.05||car.handbrake?[1,.2,.12]:[.54,.2,.13]);
      for(const z of [-1.35,1.35]){const wx=side*1.12,steer=z<0?car.steer*.48:0;
        box(wx,.17,z,.38,.79,.83,[.095,.12,.105],steer);box(wx+side*.2,.34,z,.035,.43,.43,[.54,.56,.44],steer);
      }
    }
    box(0,1.1,2.27,.85,.85,.35,[.12,.16,.13]);box(0,1.28,2.48,.47,.47,.03,[.5,.53,.42]);
    for(let i=start;i<vertices.length;i+=6){let [x,y,z]=vertices.slice(i,i+3);y-=.5;
      const yy=y*Math.cos(carPitch)-z*Math.sin(carPitch),zz=y*Math.sin(carPitch)+z*Math.cos(carPitch);
      const xx=x*Math.cos(carRoll)-yy*Math.sin(carRoll),yyy=x*Math.sin(carRoll)+yy*Math.cos(carRoll);
      // Local yaw is the inverse of the generic static box rotation.
      vertices[i]=car.x+xx*Math.cos(car.yaw)-zz*Math.sin(car.yaw);vertices[i+1]=car.y+.5+yyy;vertices[i+2]=car.z+xx*Math.sin(car.yaw)+zz*Math.cos(car.yaw);
    }
    const r=nearest(car.x,car.z),y=car.y+.035;
    if(r.distance<r.width/2+2)quad([car.x-1.45,y,car.z-2.3],[car.x+1.45,y,car.z-2.3],[car.x+1.45,y,car.z+2.3],[car.x-1.45,y,car.z+2.3],[.17,.22,.16]);
  }
  function gate(){
    if(stage<5){const p=route[gates[stage]],yaw=p.yaw;
      for(const side of [-1,1])box(p.x+Math.cos(p.yaw)*side*(p.width/2+.3),p.y,p.z+Math.sin(p.yaw)*side*(p.width/2+.3),.22,4,.22,[.94,.72,.32]);
      box(p.x,p.y+3.9,p.z,p.width+1,.25,.25,[.94,.72,.32],yaw);
      const ahead=route[Math.max(0,gates[stage]-8)];box(ahead.x,ahead.y+.13,ahead.z,.55,.04,1.8,[.95,.75,.35],-ahead.yaw);
    }else{const y=.17+Math.sin(clock*3)*.03;for(const x of [-2.6,2.6])box(x,y,4,.1,.05,8.5,[.98,.79,.38]);}
  }
  function render(){
    vertices=[];gate();vehicle();view.setDynamic(vertices);view.render(camera,target);
  }
  function announce(message,seconds=3){platform.text('message',message);platform.toggle('message','visible',true);messageTime=seconds;}
  function setGear(gear){if(mode!=='playing')return;const previous=car.gear;if(!P.shift(car,gear)){platform.sound.effect('alert');announce('请先刹停，再切换前进 / 倒车挡',2);return;}if(previous!==car.gear)platform.sound.effect('gear');if(gear===0&&throttle>.1)announce('空挡不传递动力，挂入 1 挡起步',2);updateUI();}
  function reset(){Object.assign(car,P.create());elapsed=0;stage=0;distance=0;collisions=0;recoveries=0;finishedTime=0;cooldown=0;pointer.throttle=pointer.brake=0;pointer.steer=null;keys.clear();camera.x=0;camera.y=8;camera.z=26;target.x=0;target.y=1;target.z=5;}
  function start(){platform.settingsOpen=false;platform.cancelTouches();reset();clearInputs();shiftTimer=0;if(automatic||platform.mini)P.shift(car,1);mode='playing';platform.sound.start();platform.visible('intro',false);platform.visible('pause-menu',false);platform.visible('resume',true);platform.text('pause','Ⅱ');announce(platform.mini?'已挂前进挡 · 左手转向，右手按住油门':'点击前进 1 挡，再按住油门。',4);updateUI();}
  function clearInputs(){keys.clear();pointer.throttle=pointer.brake=0;pointer.steer=null;throttle=brake=0;for(const id of Object.keys(owners))owners[id]=null;platform.cancelTouches();}
  function pause(){if(mode==='playing'){mode='paused';platform.sound.pause();clearInputs();platform.visible('pause-menu',true);platform.text('result-label','TAKE A BREATH');platform.text('result-title','稍作停留');platform.text('result-detail','旅途还在继续。准备好后，再次出发。');platform.visible('resume',true);platform.text('pause','▶');}else if(mode==='paused'){mode='playing';platform.settingsOpen=false;platform.sound.continue();platform.visible('intro',false);platform.visible('pause-menu',false);platform.text('pause','Ⅱ');}}
  function showMenu(){if(mode==='playing')pause();clearInputs();platform.settingsOpen=false;platform.sound.pause();platform.visible('pause-menu',false);platform.visible('intro',true);}
  function back(){if(platform.settingsOpen)platform.settingsOpen=false;else if(mode==='playing')pause();else if(!platform.isVisible('intro'))showMenu();else return true;return false;}
  function finish(){mode='finished';platform.sound.finish(true);finishedTime=elapsed;clearInputs();const rating=Math.max(0,Math.round(car.health*10+1500-elapsed*2-recoveries*150));platform.text('result-label','EXPEDITION COMPLETE');platform.text('result-title','从容抵达');platform.text('result-detail',`六段路况全部完成\n用时 ${formatTime(elapsed)} · 车况 ${Math.ceil(car.health)}%\n驾驶评分 ${rating} · 返回路标 ${recoveries} 次`);platform.visible('resume',false);platform.visible('pause-menu',true);}
  function recover(){if(mode==='paused')pause();if(mode!=='playing')return;const p=stage===0?route[0]:route[gates[stage-1]+2];car.x=p.x;car.z=p.z;car.y=p.y;car.yaw=p.yaw;car.speed=0;car.gear=automatic?1:0;car.steer=0;car.handbrake=false;car.health=Math.min(100,car.health+15);recoveries++;elapsed+=10;clearInputs();camera.x=car.x-Math.sin(car.yaw)*13;camera.z=car.z+Math.cos(car.yaw)*13;camera.y=car.y+8;announce('已返回路标 · 用时 +10 秒',3);platform.sound.effect('checkpoint');}
  function fail(){mode='failed';platform.sound.finish(false);clearInputs();platform.text('result-label','VEHICLE NEEDS RECOVERY');platform.text('result-title','车辆受损');platform.text('result-detail','车况已耗尽。降低速度，留意路肩与障碍，再来一次。');platform.visible('resume',false);platform.visible('pause-menu',true);}
  function tick(dt){
    if(mode!=='paused')clock+=dt;
    if(messageTime>0){messageTime-=dt;if(messageTime<=0)platform.toggle('message','visible',false);}
    if(mode==='playing'){
      elapsed+=dt;cooldown=Math.max(0,cooldown-dt);
      throttle=Math.max(pointer.throttle,keys.has('w')||keys.has('arrowup')?1:0);brake=Math.max(pointer.brake,keys.has('s')||keys.has('arrowdown')?1:0);
      if(brake>0)throttle=0;
      if(platform.mini&&automatic){
        if(throttle>0)car.handbrake=false;
        else if(brake>0&&Math.abs(car.speed)<.12){
          if(!car.handbrake)platform.sound.effect('handbrake');
          car.handbrake=true;
        }
      }
      const steering=pointer.steer??((keys.has('d')||keys.has('arrowright')?1:0)-(keys.has('a')||keys.has('arrowleft')?1:0));
      const road=nearest(car.x,car.z),offRoad=road.distance>road.width/2+.8;
      const surface=offRoad?'grass':road.zone===4?'mud':road.zone===3?'gravel':'asphalt';
      grade=offRoad?road.slope*Math.cos(car.yaw-road.yaw)*.7:road.slope*Math.cos(car.yaw-road.yaw);
      shiftTimer-=dt;
      if(automatic&&shiftTimer<=0){const previous=car.gear;P.autoShift(car,{surface,slope:grade},throttle);if(car.gear!==previous)platform.sound.effect('gear');shiftTimer=.65;}
      const old={x:car.x,z:car.z,speed:car.speed};
      P.step(car,{throttle,brake,steer:steering},{surface,slope:grade},dt);
      const next=nearest(car.x,car.z),onDeck=next.zone===2&&next.distance<next.width/2+.7;
      const newY=onDeck||next.distance<next.width/2+.6?next.y:ground(car.x,car.z);
      if(car.y-newY>5&&road.zone===2){if(cooldown<=0){car.health=Math.max(0,car.health-25);collisions++;cooldown=1;platform.sound.effect('impact');}car.speed=0;car.x=road.x;car.z=road.z;car.y=road.y;announce('已拦停！修正方向，或在暂停中返回路标。',3);}
      else car.y=mix(car.y,newY,Math.min(dt*15,1));
      const obstacle=obstacles.find(o=>Math.abs(o.y-car.y)<3&&(o.w?Math.abs(o.x-car.x)<o.w/2+1.05&&Math.abs(o.z-car.z)<o.d/2+1.05:Math.hypot(o.x-car.x,o.z-car.z)<o.r+1.05));
      if(obstacle){car.x=old.x;car.z=old.z;car.speed=-old.speed*.12;if(cooldown<=0&&Math.abs(old.speed)>.6){const loss=obstacle.type==='cone'?2:clamp(Math.abs(old.speed)*1.8,4,25);car.health=Math.max(0,car.health-loss);collisions++;cooldown=.8;platform.sound.effect('impact',clamp(Math.abs(old.speed)/7,.35,1));announce(obstacle.type==='cone'?'碰到锥桶 · 慢一点，留出转向空间':'发生碰撞 · 先刹车，再倒车调整',2);}}
      distance+=Math.hypot(car.x-old.x,car.z-old.z);
      if(stage<5){const p=route[gates[stage]];if(Math.hypot(car.x-p.x,car.z-p.z)<9&&Math.abs(car.y-p.y)<5){stage++;platform.sound.effect('checkpoint');announce('路标已通过 / '+stages[stage][0],3);}}
      if(stage===5&&P.isParked(car,parking))finish();
      if(car.health<=0)fail();
      if(Math.abs(car.x)>430||car.x< -145||car.z>140||car.z< -320){car.speed=0;announce('已到边界，请在暂停中返回路标',1);car.x=clamp(car.x,-144,429);car.z=clamp(car.z,-319,139);}
      carPitch=mix(carPitch,Math.atan(grade),Math.min(dt*6,1));carRoll=mix(carRoll,-car.steer*Math.abs(car.speed)*.005,Math.min(dt*5,1));
      if(throttle>.2&&car.gear===0&&Math.floor(elapsed)%8===0&&messageTime<=0)announce('当前为空挡 N · 点击前进挡再起步',2);
      if(throttle>.7&&car.gear>=3&&grade>.12&&Math.abs(car.speed)<3&&messageTime<=0)announce('牵引力不足：降到 1–2 挡再爬坡',3);
    }
    if(mode!=='paused'){
      const follow=13+Math.abs(car.speed)*.12,fx=Math.sin(car.yaw),fz=-Math.cos(car.yaw);
      const ease=1-Math.exp(-dt*4);camera.x=mix(camera.x,car.x-fx*follow,ease);camera.z=mix(camera.z,car.z-fz*follow,ease);camera.y=mix(camera.y,car.y+7.5,ease);
      // Prevent the chase camera from clipping the hillside on the switchbacks.
      camera.y=Math.max(camera.y,ground(camera.x,camera.z)+2.5);target.x=mix(target.x,car.x+fx*5,ease);target.y=mix(target.y,car.y+1.1,ease);target.z=mix(target.z,car.z+fz*5,ease);
    }
    platform.sound.engine(car.rpm,throttle,mode==='playing');
    platform.sound.brake(mode==='playing'&&(brake>.1||car.handbrake)&&Math.abs(car.speed)>1?Math.min(1,Math.abs(car.speed)/8):0);
  }
  function formatTime(t){return `${String(Math.floor(t/60)).padStart(2,'0')}:${String(Math.floor(t%60)).padStart(2,'0')}`;}
  function drawMap(){
    const w=map.width,h=map.height;mctx.clearRect(0,0,w,h);const xy=p=>[35+(p.x+55)/390*(w-70),24+(p.z+240)/280*(h-48)];
    mctx.strokeStyle='#b2c29d18';mctx.lineWidth=1;for(let x=20;x<w;x+=35){mctx.beginPath();mctx.moveTo(x,0);mctx.lineTo(x,h);mctx.stroke();}for(let y=10;y<h;y+=35){mctx.beginPath();mctx.moveTo(0,y);mctx.lineTo(w,y);mctx.stroke();}
    mctx.beginPath();route.forEach((p,i)=>i?mctx.lineTo(...xy(p)):mctx.moveTo(...xy(p)));mctx.strokeStyle='#bac7a64d';mctx.lineWidth=5;mctx.lineCap='round';mctx.stroke();
    mctx.beginPath();route.slice(0,stage?gates[Math.min(stage-1,4)]+1:1).forEach((p,i)=>i?mctx.lineTo(...xy(p)):mctx.moveTo(...xy(p)));mctx.strokeStyle='#dfbf78';mctx.lineWidth=4;mctx.stroke();
    if(stage<5){const [x,y]=xy(route[gates[stage]]);mctx.strokeStyle='#f2d292';mctx.lineWidth=2;mctx.strokeRect(x-5,y-5,10,10);}else{const [x,y]=xy(parking);mctx.strokeStyle='#f2d292';mctx.strokeRect(x-5,y-5,10,10);}
    const [x,y]=xy(car);mctx.save();mctx.translate(x,y);mctx.rotate(car.yaw);mctx.beginPath();mctx.moveTo(0,-8);mctx.lineTo(5,5);mctx.lineTo(0,2);mctx.lineTo(-5,5);mctx.closePath();mctx.fillStyle='#fbe0a4';mctx.fill();mctx.restore();
  }
  function updateUI(){
    platform.text('speed',String(Math.round(Math.abs(car.speed)*3.6)));platform.text('gear',car.gear===-1?'R':car.gear===0?'N':String(car.gear));platform.style('rpm-fill','width',clamp(car.rpm/6500*100,0,100)+'%');
    platform.text('stage-count',`0${stage+1} / 06`);platform.text('stage-title',stages[stage][0]);platform.text('stage-hint',stages[stage][1]);platform.progress(stage);
    platform.text('condition',Math.ceil(car.health)+'%');platform.style('condition','color',car.health<35?'#ef9b73':'');platform.text('timer',formatTime(elapsed));platform.text('distance',Math.round(distance)+' M');platform.text('elevation',Math.round(car.y));
    const r=nearest(car.x,car.z);platform.text('surface',r.distance>r.width/2+.8?'草地 / 低抓地':r.zone===4?'泥地 / 高阻力':r.zone===3?'碎石 / 低抓地':r.zone===2?'窄桥 / 慎行':'柏油路面');platform.text('weather',r.zone===4?'林地 / 湿滑':'晴 / 干燥');
    platform.text('slope','坡度 '+Math.round(grade*100)+'%');platform.text('drive-status',car.handbrake?'Ⓟ 手刹已拉起':car.gear===0?'空挡 / 不传递动力':car.rpm>5500?'建议升挡 ↑':car.gear>=3&&grade>.12?'建议降挡 ↓':'手动挡 / 自动离合');
    platform.style('wheel','transform',`rotate(${car.steer*135}deg)`);platform.attribute('steering','aria-valuenow',String(Math.round(car.steer*100)));platform.text('steer-angle',Math.round(car.steer*135)+'°');
    for(const name of ['throttle','brake']){const v=name==='throttle'?throttle:brake;platform.pedal(name,v);}
    platform.attribute('handbrake','aria-pressed',String(car.handbrake));platform.selectGear(car.gear);
    const g=stage<5?route[gates[stage]]:parking;platform.text('gate-distance',Math.round(Math.hypot(car.x-g.x,car.z-g.z))+' M');drawMap();
  }
  function frame(now){const dt=Math.min((now-last)/1000||0,.04);last=now;tick(dt);render();updateUI();platform.present(null,null,{car,throttle,brake,muted,automatic,canResume:mode==='paused'});platform.raf(frame);}
  function toggleHandbrake(){if(mode==='playing'){car.handbrake=!car.handbrake;platform.sound.effect('handbrake');updateUI();}}
  function toggleSound(){muted=platform.sound.toggle();platform.text('sound',muted?'声音 OFF':'声音 ON');platform.attribute('sound','aria-pressed',!muted);}
  platform.control('start','click',start);platform.control('resume','click',pause);platform.control('pause','click',pause);platform.control('restart','click',start);platform.control('recover','click',recover);platform.control('handbrake','click',toggleHandbrake);platform.control('sound','click',toggleSound);
  for(let g=-1;g<=5;g++)platform.control('gear-'+g,'click',()=>setGear(g));
  if(platform.mini){
    platform.control('back-menu','click',showMenu);
    platform.control('reverse','click',()=>setGear(car.gear<0?1:-1));
    platform.control('transmission','click',()=>{if(mode!=='playing'){automatic=!automatic;clearInputs();}});
    platform.control('gear-down','click',()=>setGear(clamp(car.gear-1,0,5)));
    platform.control('gear-up','click',()=>setGear(clamp(car.gear+1,1,5)));
  }
  platform.control('fullscreen','click',async()=>{try{await platform.fullscreen();}catch{announce('当前环境不支持全屏',2);}});
  for(const name of ['throttle','brake']){
    const pressure=e=>{const r=platform.bounds(name);pointer[name]=platform.mini?1:clamp(.35+(r.bottom-e.clientY)/r.height*.8,.35,1);};
    platform.control(name,'pointerdown',e=>{if(mode!=='playing'||owners[name]!==null)return;e.preventDefault();owners[name]=e.pointerId;platform.capture(name,e.pointerId);pressure(e);});
    platform.control(name,'pointermove',e=>{if(e.pointerId===owners[name]&&platform.hasCapture(name,e.pointerId))pressure(e);});
    for(const event of ['pointerup','pointercancel','lostpointercapture'])platform.control(name,event,e=>{if(e.pointerId===owners[name]){owners[name]=null;pointer[name]=0;}});
  }
  let wheelStart=0,wheelValue=0;
  platform.control('steering','pointerdown',e=>{if(mode!=='playing'||owners.steering!==null)return;e.preventDefault();owners.steering=e.pointerId;platform.capture('steering',e.pointerId);wheelStart=e.clientX;wheelValue=car.steer;pointer.steer=wheelValue;});
  platform.control('steering','pointermove',e=>{if(e.pointerId===owners.steering&&platform.hasCapture('steering',e.pointerId))pointer.steer=clamp(wheelValue+(e.clientX-wheelStart)/Math.min(65,platform.bounds('steering').width*.42),-1,1);});
  for(const event of ['pointerup','pointercancel','lostpointercapture'])platform.control('steering',event,e=>{if(e.pointerId===owners.steering){owners.steering=null;pointer.steer=null;}});
  platform.on('keydown',e=>{const k=e.key.toLowerCase();if([' ','arrowleft','arrowright','arrowup','arrowdown'].includes(k))e.preventDefault();if(e.repeat)return;
    keys.add(k);if(k==='p'||k==='escape')pause();if(k==='c')recover();if(k==='m')toggleSound();if(k==='f')platform.click('fullscreen');if(k===' ')toggleHandbrake();
    if(/^[1-5]$/.test(k))setGear(+k);if(k==='n')setGear(0);if(k==='r')setGear(-1);if(k==='q')setGear(clamp(car.gear-1,-1,5));if(k==='e')setGear(clamp(car.gear+1,-1,5));
  });
  platform.on('keyup',e=>keys.delete(e.key.toLowerCase()));platform.on('blur',()=>{clearInputs();if(mode==='playing')pause();});platform.on('visibilitychange',()=>{if(platform.hidden&&mode==='playing')pause();});
  platform.on('resize',resize);
  platform.expose('terrainDrive',{engine:'Three.js',revision:Renderer.revision,back,get route(){return route.map(p=>({...p}));},get state(){return {mode,automatic,stage,elapsed,finishedTime,distance,collisions,recoveries,car:{...car},input:{throttle,brake,steer:car.steer},surface:platform.text('surface'),grade,nextGate:stage<5?{...route[gates[stage]]}:{...parking}};}});
  platform.text('sound',muted?'声音 OFF':'声音 ON');platform.attribute('sound','aria-pressed',!muted);
  buildWorld();resize();updateUI();platform.raf(frame);
});
