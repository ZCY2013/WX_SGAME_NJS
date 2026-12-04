import { bladePositions } from './weapons.js';

const turn = Math.PI * 2;
const white = '#fff8de';

function stroke(c, x, y, tx, ty, color, width) {
  c.beginPath(); c.moveTo(x,y); c.lineTo(tx,ty);
  c.strokeStyle=color; c.lineWidth=width; c.stroke();
}
function arc(c,x,y,r,a,b,color,width) {
  c.beginPath(); c.arc(x,y,Math.max(.1,r),a,b);
  c.lineWidth=width; c.strokeStyle=color; c.stroke();
}
function disc(c,x,y,r,color) {
  c.beginPath(); c.arc(x,y,Math.max(.1,r),0,turn); c.fillStyle=color; c.fill();
}
function diamond(c,x,y,w,h,color) {
  c.beginPath(); c.moveTo(x-w,y); c.lineTo(x,y-h); c.lineTo(x+w,y); c.lineTo(x,y+h);
  c.closePath(); c.fillStyle=color; c.fill();
}
function sparks(c,x,y,reach,n,color,phase) {
  for(let i=0;i<n;i++){
    const a=turn*i/n+phase, dx=Math.cos(a),dy=Math.sin(a);
    const end=reach*(i%2 ? .75 : 1);
    stroke(c,x+dx*end*.45,y+dy*end*.45,x+dx*end,y+dy*end,color,i%2?1.5:2.6);
  }
}

// The camera follows the vehicle into its post, then settles with the suspension.
export function approachSpeed(time) { return Math.max(0,1-time/2.3); }

export function drawChassis(c,g,car,drawBody) {
  const time=g.time, speed=approachSpeed(time);
  c.save(); c.translate(car.x,car.y);
  for(let i=0;i<10;i++){
    const side=i%2?1:-1, p=(time*1.35+i*.23)%1;
    const x=side*(18+p*14)+Math.sin(i+time*3)*p*3;
    c.globalAlpha=(1-p)*(.08+.53*speed);
    disc(c,x,22+p*(18+30*speed),2+p*(4+5*speed),'#f2c18c');
  }
  c.globalAlpha=1;
  const hit=g.effects.find(e=>e.kind==='heavy') || g.effects.find(e=>e.kind==='gun'||e.kind==='scatter'||e.kind==='shock');
  if(hit){
    const a=Math.atan2(hit.ty-hit.y,hit.tx-hit.x), kick=(hit.kind==='heavy'?6:2.5)*(hit.ttl/hit.max)**2;
    c.translate(-Math.cos(a)*kick,-Math.sin(a)*kick);
  }
  c.translate(Math.sin(time*10)*speed*1.7,Math.sin(time*19)*(.55+1.7*speed));
  c.rotate(Math.sin(time*9)*(.005+.025*speed));
  drawBody();
  if(g.stageIndex===2){
    for(const x of [-17,17]){
      disc(c,x,23,4,'#ff5f4254'); disc(c,x,23,1.9,'#ff9977');
    }
  }
  const heavy=g.arsenal.find(s=>s.id==='heavy');
  if(heavy?.reloading){
    const charge=Math.min(1,Math.max(0,1-heavy.clock/heavy.reload));
    arc(c,0,-19,12,-Math.PI/2,-Math.PI/2+turn*charge,'#ffab67',2.8);
    disc(c,0,-19,2+4*charge,'#fff1ae');
  }
  c.restore();
}

export function drawBlades(c,slot,car) {
  for(const b of bladePositions(slot,car)){
    c.save(); c.translate(car.x,car.y); c.rotate(b.angle);
    arc(c,0,0,b.radius,-.88,0,'#49bfa268',7);
    arc(c,0,0,b.radius,-.46,0,'#b2ffe8',2);
    c.translate(b.radius,0); c.rotate(slot.phase*2);
    for(let i=0;i<3;i++){
      c.rotate(turn/3); c.beginPath(); c.moveTo(-2,3);
      c.quadraticCurveTo(-slot.blade*.8,-slot.blade*.42,2,-slot.blade*1.2);
      c.quadraticCurveTo(0,-slot.blade*.5,5,-1); c.closePath();
      c.fillStyle='#ddfff4'; c.fill(); c.strokeStyle='#267b71'; c.lineWidth=1.6; c.stroke();
    }
    disc(c,0,0,4,'#24534e'); disc(c,0,0,2,slot.color); c.restore();
  }
}

function snowRing(c,r,phase,color) {
  c.beginPath();
  for(let i=0;i<6;i++){
    const a=turn*i/6+phase,x=r*Math.cos(a),y=r*Math.sin(a);
    if(i===0)c.moveTo(x,y); else c.lineTo(x,y);
  }
  c.closePath();c.strokeStyle=color;c.lineWidth=2;c.stroke();
  for(let i=0;i<6;i++){
    const a=turn*i/6+phase;
    diamond(c,r*Math.cos(a),r*Math.sin(a),3,7,'#dbfaff');
  }
}

export function drawField(c,f) {
  const remaining=Math.max(0,f.wait/f.duration), r=f.radius, color=f.slot.color;
  c.save(); c.translate(f.x,f.y);
  if(f.kind==='frost'){
    disc(c,0,0,r,'#82d9ff20');snowRing(c,r,0,'#a4e8ffb0');
  }else if(f.kind==='strike'){
    disc(c,0,0,r,'#f160ac1a');
    for(let i=0;i<4;i++){
      const a=i*turn/4;
      arc(c,0,0,r,a+.12,a+1.38,color,2);
      stroke(c,Math.cos(a)*(r-8),Math.sin(a)*(r-8),Math.cos(a)*(r+3),Math.sin(a)*(r+3),color,3);
    }
    arc(c,0,0,r*remaining,0,turn,'#ffe6f6',1.5);
    diamond(c,0,0,4,8,color);
    if(remaining<.45){
      const altitude=remaining/.45, x=altitude*25,y=-altitude*120;
      stroke(c,x+6,y-28,x,y,'#ffc6e1b0',4);diamond(c,x,y,4,9,white);
    }
  }else{
    arc(c,0,0,r,0,turn,'#ffa97887',2);
    arc(c,0,0,r*remaining,0,turn,color,2);
  }
  c.restore();
}

function impact(c,e,p) {
  const r=e.radius*(1-(1-p)**2), color=e.color;
  switch(e.weapon){
    case 'frost':
      disc(c,0,0,r,'#85dfff25'); arc(c,0,0,r,0,turn,'#a5e7ff88',3);
      snowRing(c,r,Math.PI/6,color);
      snowRing(c,r*.82,Math.PI/6,'#c1f4ff85'); break;
    case 'shock':
      arc(c,0,0,r,0,turn,'#f2915288',8);arc(c,0,0,r,0,turn,'#ffdf96',2);
      arc(c,0,0,r*.62,0,turn,color,3); sparks(c,0,0,r*.95,10,color,.35); break;
    case 'beacon':
      stroke(c,20,-180,0,0,'#fba7d75c',15*(1-p)+1);
      stroke(c,20,-180,0,0,white,4*(1-p)+1);
      disc(c,0,0,r,'#fc88b927'); arc(c,0,0,r,0,turn,color,4);
      sparks(c,0,0,r,12,'#ffd9ef',p*.12);
      diamond(c,0,0,11*(1-p),32*(1-p),white); break;
    case 'heavy':
      disc(c,0,0,r+3,'#ff793a90'); sparks(c,0,0,r*1.6,9,'#ffe5a1',.18);
      diamond(c,0,0,10*(1-p),23*(1-p),white); break;
    default:
      arc(c,0,0,r,0,turn,color,3);
  }
}

function fireCone(c,e,p){
  c.rotate(e.angle);
  for(let i=-2;i<=2;i++){
    c.save(); c.rotate(i*e.spread*.38);
    const length=e.radius*(1-.09*Math.abs(i))*(.93+.07*Math.sin(e.seed+i+p*4));
    const width=length*Math.sin(e.spread)*.40, curl=width*Math.sin(e.seed+i*.8+p*5)*.48;
    c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(length*.45,-width,length*.73,-width*.42+curl);
    c.quadraticCurveTo(length*.87,curl,length,curl*.6);
    c.quadraticCurveTo(length*.84,width+curl,length*.55,width*.5);
    c.quadraticCurveTo(length*.1,width*.35,0,0);c.fillStyle=i%2?'#ffad34dd':'#ff652bd9';c.fill();
    stroke(c,3,0,length*.48,curl*.2,'#fff1a0',3.5);
    diamond(c,length*(.78+p*.18),curl+width*.6,3,1.6,'#ffe4a0');c.restore();
  }
}

function lightning(c,e,len,p){
  const segments=Math.max(3,Math.min(14,Math.ceil(len/19)));
  const step=len/segments,phase=e.seed+Math.floor(p*4)*1.7;
  c.beginPath();c.moveTo(0,0);
  for(let i=1;i<=segments;i++){
    const y=i===segments?0:Math.sin(i*9.7+phase)*Math.min(step*.55,11);
    c.lineTo(i*step,y);
    if(i%4===2){c.lineTo((i+.4)*step,y*2.4+4);c.moveTo(i*step,y);}
  }
  c.strokeStyle='#21bfc5a8';c.lineWidth=7;c.stroke();
  c.strokeStyle='#dafffa';c.lineWidth=2.3;c.stroke();
  sparks(c,len,0,10,5,e.color,phase);
}

function trajectory(c,e,p){
  const dx=e.tx-e.x,dy=e.ty-e.y,len=Math.hypot(dx,dy);
  c.rotate(Math.atan2(dy,dx));
  const head=len*Math.min(1,.24+1.3*p),tail=Math.max(0,head-28);
  switch(e.kind){
    case 'gun':
      stroke(c,tail,0,head,0,'#de8a2d',5);stroke(c,tail+2,0,head,0,white,2);
      if(p<.45)diamond(c,18,0,12,4,'#ffda7d');
      if(p>.42)sparks(c,len,0,10,5,e.color,e.seed);break;
    case 'scatter':
      stroke(c,12,0,head,0,'#febe635e',1.8);
      stroke(c,Math.max(0,head-26),0,head,0,'#ffd378',3.4);
      diamond(c,head,0,6,2.6,'#fffbe0');
      if(p<.5) diamond(c,17,0,12,2.5,'#fff0af');
      break;
    case 'arc': lightning(c,e,len,p);break;
    case 'rail': {
      const gap=e.width*.32;
      for(const sign of [-1,1]) stroke(c,8,gap*sign,len,gap*sign,'#ce91ffb8',2);
      stroke(c,0,0,len,0,'#f7d7ff',3.5);
      for(let x=20+p*28;x<len;x+=36) stroke(c,x,-gap,x+8,gap,'#efd4ffb0',1.2);
      break;
    }
    case 'ice':
      stroke(c,0,0,len,0,'#5795c9a6',7);stroke(c,0,0,len,0,'#dbfbff',2);
      for(let x=20+p*24;x<len;x+=38)diamond(c,x,0,8,3,'#9de8ff');
      for(let i=0;i<3;i++){c.save();c.translate(len,0);c.rotate(i*turn/3+p*.2);diamond(c,5,0,10,3,'#dcfbff');c.restore();}
      break;
    case 'heavy':
      stroke(c,len*p*.6,0,len,0,'#aa533c85',10*(1-p)+1);
      stroke(c,tail,0,head,0,'#fff4bd',5);diamond(c,head,0,13,5,e.color);break;
    case 'shock':
      for(let x=head;x>Math.max(0,head-65);x-=15)arc(c,x,0,6,-1.1,1.1,'#ffd98e',3);
      break;
  }
}

export function drawEffect(c,e) {
  const p=Math.max(0,Math.min(1,1-e.ttl/e.max));
  c.save();c.translate(e.x,e.y);c.globalAlpha=Math.min(1,(1-p)*2);c.lineCap='round';
  switch(e.kind){
    case 'impact': impact(c,e,p);break;
    case 'pulse': arc(c,0,0,e.radius*p,0,turn,e.color,3);break;
    case 'burst': sparks(c,0,0,e.radius*p,6,e.color,.4);break;
    case 'slash':
      c.rotate(e.angle);stroke(c,4,-e.radius,0,e.radius,'#e2fff4',3);
      sparks(c,0,0,4+12*p,4,e.color,.5);break;
    case 'flame': fireCone(c,e,p);break;
    default: trajectory(c,e,p);
  }
  c.restore();
}
