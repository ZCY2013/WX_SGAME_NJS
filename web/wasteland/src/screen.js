import { Battle, W, H, CAR, weapons } from './combat.js';
import { stages, stageStats } from './stages.js';
import { families, monsters, traits } from './roster.js';
import { MOD_CAP, bladePositions } from './weapons.js';

const ink = '#252a26', cream = '#fff1d4', brass = '#ffb04d', mint = '#83e4c3';
const clock = t => [Math.floor(t / 60), Math.floor(t % 60)].map(v => String(v).padStart(2, '0')).join(':');
function box(c, x, y, w, h, fill, edge = null, cut = 4) {
  c.beginPath(); c.moveTo(x+cut,y); c.lineTo(x+w-cut,y); c.lineTo(x+w,y+cut);
  c.lineTo(x+w,y+h-cut); c.lineTo(x+w-cut,y+h); c.lineTo(x+cut,y+h);
  c.lineTo(x,y+h-cut); c.lineTo(x,y+cut); c.closePath();
  c.fillStyle=fill; c.fill();
  if (edge) { c.lineWidth=1.5; c.strokeStyle=edge; c.stroke(); }
}
function label(c, value, x, y, size, color=cream, align='left', bold=true) {
  c.font=(bold?'bold ':'')+size+'px "Microsoft YaHei","PingFang SC",sans-serif';
  c.fillStyle=color; c.textAlign=align; c.textBaseline='middle'; c.fillText(String(value),x,y);
}
function circle(c,x,y,r,color,stroke=false) {
  c.beginPath(); c.arc(x,y,r,0,Math.PI*2);
  if (stroke) { c.strokeStyle=color; c.lineWidth=2; c.stroke(); } else { c.fillStyle=color; c.fill(); }
}
function bar(c,x,y,w,h,fraction,fill) {
  c.fillStyle=ink; c.fillRect(x,y,w,h); c.fillStyle=fill;
  c.fillRect(x+1.5,y+1.5,(w-3)*Math.min(1,Math.max(0,fraction)),h-3);
}
function sprite(c, atlas, index, x, y, size) {
  c.drawImage(atlas,(index%10)*128,Math.floor(index/10)*128,128,128,x-size/2,y-size/2,size,size);
}
function weaponIcon(c,id,x,y,size) {
  const color=weapons[id]?.color || mint;
  c.save(); c.translate(x,y); c.scale(size/44,size/44);
  if (id==='repair') {
    box(c,-16,-12,32,25,'#447562',ink); c.fillStyle=cream; c.fillRect(-3,-8,6,18); c.fillRect(-9,-2,18,6);
  } else if(id==='orbit') {
    circle(c,0,0,14,'#697971',true); circle(c,0,0,5,ink);
    for(let i=0;i<3;i++) {
      c.rotate(2*Math.PI/3);box(c,9,-7,11,12,color,ink,4);
    }
  } else if(id==='frost' || id==='beacon') {
    circle(c,0,0,17,ink);circle(c,0,0,13,'#526260');circle(c,0,0,10,color,true);
    if(id==='frost'){
      for(let i=0;i<3;i++){c.rotate(Math.PI/3);line(c,-8,0,8,0,color,2);}
    } else {circle(c,0,0,3,color);line(c,3,-3,14,-14,color,3);}
  } else {
    c.rotate(.58);
    box(c,-11,-2,22,20,'#526260',ink,3); box(c,-8,8,16,8,color,ink,2);
    if(id==='arc') {
      box(c,-3,-20,6,26,mint,ink,1);
      for(let i=0;i<3;i++) box(c,-7-i,-16+i*6,14+i*2,4,color,ink,1);
    } else if (id==='flame') {
      box(c,-8,-11,16,13,'#a25533',ink,2);box(c,-11,-16,22,7,color,ink,2);
      line(c,-5,-19,-6,-24,color,3);line(c,2,-18,5,-25,'#ffc969',3);
    } else if (id==='scatter') {
      for(const a of [-.42,0,.42]) {c.save();c.rotate(a);box(c,-3,-18,6,19,color,ink,1);c.restore();}
    } else if (id==='heavy') {
      box(c,-9,-23,18,27,'#57635e',ink,3);box(c,-12,-24,24,9,color,ink,2);
      for(let i=0;i<2;i++)line(c,-8,-11+i*5,8,-11+i*5,'#e7b18b',2);
    } else {
      const n=id==='gun'?3:id==='rail'?2:1;
      for(let i=0;i<n;i++) {
        const w=n===1?13:5, left=(i-(n-1)/2)*(w+1)-w/2;
        box(c,left,-19,w,23,'#869895',ink,1); box(c,left-1,-19,w+2,5,color,ink,1);
      }
    }
  }
  c.restore();
}
function line(c,x,y,tx,ty,color,width=1) {
  c.beginPath(); c.moveTo(x,y); c.lineTo(tx,ty); c.strokeStyle=color; c.lineWidth=width; c.stroke();
}

class Session {
  constructor(options, images) {
    this.ctx=options.ctx; this.art=images; this.options=options;
    this.reset();
  }
  reset() { this.initialWeapon=this.initialWeapon || 'gun'; this.start(0,'levels'); }
  start(index, panel='story') {
    this.game=new Battle(index,this.initialWeapon); this.panel=panel; this.storyPage=0;
    this.page=this.game.stage.groups[0]; this.detail=null;
    this.rate=1; this.last=null; this.buttons=[];
  }
  hide() { this.last=null; this.options.silence?.(); }
  show() { this.last=null; }
  resize(w,h) {
    this.rotated=Boolean(this.options.rotateLandscape && w>h);
    const width=this.rotated?h:w, height=this.rotated?w:h;
    const safe=this.options.insets?.() || {};
    const top=this.rotated?0:(safe.top || 0), bottom=this.rotated?0:(safe.bottom || 0);
    this.scale=Math.min(width/W,(height-top-bottom)/H);
    this.left=(width-W*this.scale)/2; this.top=top+(height-top-bottom-H*this.scale)/2;
    this.width=w; this.height=h;
  }
  frame(time) {
    if (!this.panel && this.last!==null) {
      const dt=Math.min(.1,Math.max(0,(time-this.last)/1000))*this.rate;
      // Small steps keep movement and reloads consistent at double speed.
      for(let left=dt;left>1e-6;left-=1/45) this.game.step(Math.min(left,1/45));
    }
    this.last=time;
    if(this.game.signal) { this.options.sound?.(this.game.signal); this.game.signal=''; }
    this.draw();
  }
  touch(type,event) {
    if(type!=='TouchStart') return;
    const p=event.changedTouches?.[0]; if(!p) return;
    const px=p.clientX??p.x, py=p.clientY??p.y;
    const x=((this.rotated?py:px)-this.left)/this.scale;
    const y=((this.rotated?this.width-px:py)-this.top)/this.scale;
    const b=this.buttons.find(b=>x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h);
    if(b) { b.act(); this.last=null; this.draw(); }
    else if (!this.panel && this.game.mode==='fight') this.game.focus(x,y);
  }
  toggleBook() {
    this.detail=null;
    if(this.panel==='book') this.panel=this.bookReturn;
    else { this.bookReturn=this.panel; this.panel='book'; }
    this.last=null; this.draw();
  }
  press(x,y,w,h,act) { this.buttons.push({x,y,w,h,act}); }
  button(x,y,w,h,title,act,accent=false) {
    const c=this.ctx; box(c,x,y,w,h,accent?brass:'#38433d',accent?'#231e18':'#788478');
    label(c,title,x+w/2,y+h/2,14,accent?ink:cream,'center'); this.press(x,y,w,h,act);
  }
  draw() {
    if (!this.width) return;
    const c=this.ctx; this.buttons=[]; c.save();
    c.fillStyle='#1d2826'; c.fillRect(0,0,this.width,this.height);
    if(this.rotated) { c.translate(this.width,0); c.rotate(Math.PI/2); }
    c.translate(this.left,this.top); c.scale(this.scale,this.scale);
    c.beginPath(); c.rect(0,0,W,H); c.clip(); c.drawImage(this.art.road,0,0,W,H);
    c.fillStyle=this.game.stage.tint;c.fillRect(0,0,W,H);
    if(this.panel==='levels') { this.levels(); c.restore(); return; }
    if(this.panel==='armory') { this.armory(); c.restore(); return; }
    if(this.panel==='story') { this.story(); c.restore(); return; }
    this.field(); this.hud();
    if(this.panel || this.game.mode!=='fight') {
      this.buttons=[]; c.fillStyle='#131c19b8'; c.fillRect(0,0,W,H);
      if(this.panel==='book') this.book();
      else if(this.panel==='pause') this.pause();
      else if(this.game.mode==='choose') this.choose();
      else this.end();
    }
    c.restore();
  }
  field() {
    const c=this.ctx,g=this.game;
    for(const f of g.fields) {
      const frost=f.kind==='frost', color=frost?'#a7e8f6':f.slot.color;
      c.save(); c.globalAlpha=frost ? .16 : .12; circle(c,f.x,f.y,f.radius,color);
      c.globalAlpha=.7;circle(c,f.x,f.y,f.radius,color,true);
      if(!frost) {
        circle(c,f.x,f.y,Math.max(3,f.radius*f.wait/f.duration),color,true);
        line(c,f.x-8,f.y,f.x+8,f.y,color,1.8);line(c,f.x,f.y-8,f.x,f.y+8,color,1.8);
      }
      c.restore();
    }
    for(const e of g.enemies) {
      const bob=Math.sin(e.age*8+e.phase)*1.8;
      c.save(); c.translate(e.x,e.y+bob); c.rotate(Math.sin(e.age*4+e.phase)*.045);
      if(e.submerged) c.globalAlpha=.42;
      sprite(c,this.art.sprites,e.spec.sprite,0,0,e.size);
      c.restore();
      if(e.shield||e.slow||g.target===e.id) circle(c,e.x,e.y,e.size*.5,e.shield?'#a3f2f5':e.slow?'#9edcfb':brass,true);
      if(e.burnTime>0) {
        const flicker=Math.sin(g.time*16+e.phase);
        circle(c,e.x-4,e.y-e.size*.29+flicker*2,4,'#f28444');
        circle(c,e.x+3,e.y-e.size*.32-flicker*2,2.6,'#ffdc81');
      }
      if(e.spec.trait!==0) circle(c,e.x+e.size*.33,e.y+e.size*.28,3.2,traits[e.spec.trait][2]);
      if(e.hp<e.maxHp || e.spec.trait===9) bar(c,e.x-e.size*.35,e.y-e.size*.53,e.size*.7,5,e.hp/e.maxHp,e.spec.trait===9?brass:'#ef7860');
    }
    if(g.overdrive>0) circle(c,CAR.x,CAR.y,37+Math.sin(g.time*13)*3,mint,true);
    sprite(c,this.art.sprites,0,CAR.x,CAR.y,83);
    const rotor=g.arsenal.find(s=>s.id==='orbit');
    if(rotor){
      for(const b of bladePositions(rotor,CAR)){
        c.save(); c.beginPath();c.arc(CAR.x,CAR.y,b.radius,b.angle-.55,b.angle);
        c.lineWidth=3;c.strokeStyle='#8bf5dca8';c.stroke();
        c.translate(b.x,b.y);c.rotate(b.angle);box(c,-rotor.blade*.7,-rotor.blade,rotor.blade*1.4,rotor.blade*2,rotor.color,ink,5);
        circle(c,0,0,3.5,ink);c.restore();
      }
    }
    for (const b of g.bolts) { circle(c,b.x,b.y,4,ink); circle(c,b.x,b.y,2.5,'#ff9458'); }
    for(const e of g.effects) {
      c.save(); c.globalAlpha=Math.min(1,e.ttl/e.max*2);
      if(e.kind==='burst'||e.kind==='pulse') {
        const r=e.radius*(1-e.ttl/e.max);
        if(e.kind==='pulse') circle(c,e.x,e.y,Math.max(.5,r),e.color,true);
        else for(let i=0;i<6;i++) circle(c,e.x+Math.cos(i)*r,e.y+Math.sin(i)*r,2.5,e.color);
      } else if(e.kind==='flame') {
        c.translate(e.x,e.y);c.rotate(e.angle);
        for(const [scale,color] of [[1,'#f47b3ac0'],[.68,'#ffbd55df'],[.32,'#fff0a9']]){
          c.beginPath();c.moveTo(0,0);
          for(let i=0;i<=12;i++){
            const a=e.spread*(i/6-1)*scale, r=e.radius*(.63+.37*scale)*(.90+.1*Math.cos(3*i+e.seed));
            c.lineTo(Math.cos(a)*r,Math.sin(a)*r);
          }
          c.closePath();c.fillStyle=color;c.fill();
        }
      } else if(e.kind==='heavy') {
        line(c,e.x,e.y,e.tx,e.ty,'#da8543',8);line(c,e.x,e.y,e.tx,e.ty,'#fff5c9',3);
      } else if (e.kind==='arc') {
        let x=e.x,y=e.y;
        for(let i=1;i<=8;i++){
          const tx=e.x+(e.tx-e.x)*i/8+(i<8?Math.sin(i*27+e.seed)*8:0), ty=e.y+(e.ty-e.y)*i/8;
          line(c,x,y,tx,ty,e.color,2.5); x=tx; y=ty;
        }
      } else {
        const f=e.kind==='gun'||e.kind==='scatter'?1-e.ttl/e.max:0;
        line(c,e.x+(e.tx-e.x)*f,e.y+(e.ty-e.y)*f,e.tx,e.ty,e.color,e.kind==='gun'?1.6:3);
        circle(c,e.tx,e.ty,3,e.color);
      }
      c.restore();
    }
    if(g.flash>.13) {c.fillStyle='#e65e381e';c.fillRect(0,0,W,H);}
  }
  hud() {
    const c=this.ctx,g=this.game;
    box(c,9,9,39,39,ink,'#d2bb94'); c.fillStyle=cream;
    c.fillRect(22,21,4,16);c.fillRect(31,21,4,16);
    this.press(6,6,45,45,()=>{this.panel='pause';});
    box(c,54,9,336,39,'#242b26ed','#c1a57b');
    label(c,g.stage.name,65,27,18); label(c,'Lv.'+g.level,185,28,15,brass);
    label(c,clock(g.time),379,28,21,cream,'right');
    bar(c,14,54,373,8,g.xp/g.goal,brass);
    box(c,12,74,57,74,'#292e28ed','#c4ae8a');
    for(let i=1;i<5;i++){ line(c,12+i*11,77,12+i*11,145,'#465044');line(c,15,78+i*13,65,78+i*13,'#465044'); }
    line(c,40,80,40,140,'#d8b17c',2);
    for(const e of g.enemies) circle(c,17+e.x/W*46,80+e.y/H*59,1.5,'#e49361');
    circle(c,40,131,3,mint);
    this.button(12,154,57,35,'图鉴',()=>this.toggleBook());
    this.button(12,195,57,35,this.rate+'×',()=>{this.rate=this.rate===1?2:1;});
    g.arsenal.forEach((slot,i)=>{
      const x=322,y=75+i*42;
      box(c,x,y,67,37,'#222c29ef','#bbab88'); weaponIcon(c,slot.id,x+15,y+18,26);
      label(c,'Lv.'+slot.level,x+61,y+10,10,mint,'right'); label(c,slot.id==='orbit'?'环绕':slot.ammo+'/'+slot.mag,x+61,y+26,11,cream,'right');
      this.press(x,y,67,37,()=>this.openArmory(slot.id));
    });
    for(let i=g.arsenal.length;i<4;i++) circle(c,374,92+i*42,10,'#343a3066');
    if(g.boss) {
      box(c,98,77,204,34,ink,'#b28656'); label(c,g.boss.spec.name,200,88,13,brass,'center');
      bar(c,107,99,186,7,g.boss.hp/g.boss.maxHp,'#e97957');
    } else if(g.notice>0) {box(c,124,81,152,25,ink,brass);label(c,'两侧敌群逼近',200,94,13,brass,'center');}
    const primary=g.arsenal[0];
    if(primary.reloading) { box(c,165,562,70,24,ink,brass); label(c,primary.id==='heavy'?'蓄能中':'装填中',200,574,13,brass,'center'); }
    box(c,139,675,122,30,ink,'#d5bb89'); label(c,'车体 '+Math.ceil(g.hp)+'%',200,687,13,cream,'center');
    bar(c,145,696,110,6,g.hp/100,g.hp<30?'#ed795d':mint);
    const sx=350,sy=666,ready=g.charge<=0;
    circle(c,sx,sy,33,ink);circle(c,sx,sy,29,ready?'#d18e39':'#515951');circle(c,sx,sy,24,'#303c36');
    c.beginPath(); for(const [i,p] of [[3,-18],[-11,3],[-2,3],[-5,17],[13,-5],[3,-5]].entries()) {
      if(!i)c.moveTo(sx+p[0],sy+p[1]);else c.lineTo(sx+p[0],sy+p[1]);
    } c.closePath();c.fillStyle=ready?brass:'#a3a797';c.fill();
    box(c,323,695,54,21,ink); label(c,g.overdrive>0?'过载中':ready?'过载':Math.ceil(g.charge)+'s',350,706,12,ready?brass:cream,'center');
    this.press(311,626,78,94,()=>g.activate());
  }
  story() {
    const c=this.ctx, {stage,stageIndex}=this.game, story=stage.story;
    const message=story.radio[this.storyPage], last=this.storyPage===story.radio.length-1;
    c.fillStyle='#222a24'; c.fillRect(0,0,W,H);
    c.drawImage(this.art.convoy,0,0,W,W);
    c.fillStyle=stage.accent; c.fillRect(0,W,W,3);
    box(c,18,23,151,29,'#252b25ee','#c4aa7e',3);
    label(c,'第 '+(stageIndex+1)+' 站  /  '+stage.name,30,38,14,cream);
    label(c,story.title,24,448,32);
    label(c,(this.storyPage+1)+' / '+story.radio.length,375,449,14,'#c4c6b2','right');
    circle(c,29,493,4,mint);
    label(c,message.speaker,42,493,15,mint);
    line(c,25,511,375,511,'#566153');
    message.lines.forEach((text,i)=>label(c,text,25,539+i*26,17,cream,'left',false));
    label(c,story.objective,25,630,14,stage.accent);
    this.button(24,661,114,46,'跳过剧情',()=>{this.panel=null;});
    this.button(148,661,228,46,last?'开始守线':'继续收听',()=>{
      if(last) this.panel=null;
      else this.storyPage++;
    },true);
  }
  levels() {
    const c=this.ctx;
    c.fillStyle='#242a2299';c.fillRect(0,0,W,H);
    box(c,16,33,368,115,'#222a25f0','#c3aa7f',8);
    label(c,'黄沙旧道',35,77,34);label(c,'选择路段 · 起始 '+weapons[this.initialWeapon].name,36,120,15,brass);
    sprite(c,this.art.sprites,0,334,92,91);
    stages.forEach((s,i)=>{
      const y=163+i*94;
      box(c,16,y,368,84,'#25302af5',s.accent,6);
      label(c,'0'+(i+1),30,y+22,13,s.accent);
      label(c,s.name,62,y+23,21);label(c,s.duration+' 秒',295,y+23,13,s.accent,'right');
      label(c,s.tip,31,y+59,13,'#d5d4bf');
      sprite(c,this.art.sprites,families[s.groups[1]].sprite,346,y+42,57);
      this.press(16,y,368,84,()=>this.start(i));
    });
    this.button(16,658,94,43,'返回大厅',()=>this.options.home());
    this.button(117,658,117,43,'起始武器',()=>this.openArmory(this.initialWeapon),true);
    this.button(241,658,143,43,'荒原图鉴 · 100',()=>this.toggleBook());
  }
  openArmory(id) {
    this.rackReturn=this.panel; this.panel='armory'; this.rackId=id;
  }
  armory() {
    const c=this.ctx,id=this.rackId, def=weapons[id],prep=this.rackReturn==='levels';
    const slot=prep?null:this.game.arsenal.find(s=>s.id===id);
    c.fillStyle='#18211de8';c.fillRect(0,0,W,H);
    label(c,prep?'选择起始武器':'车载武器',22,49,27);
    label(c,'武器库 · '+Object.keys(weapons).length,377,51,14,brass,'right');
    Object.entries(weapons).forEach(([key,w],i)=>{
      const x=16+i%3*124, y=80+Math.floor(i/3)*65, active=key===id;
      box(c,x,y,120,58,active?'#455349':'#28332d',active?w.color:'#647065');
      weaponIcon(c,key,x+22,y+29,28);
      label(c,w.name,x+76,y+29,13,active?cream:'#d5d7c8','center');
      this.press(x,y,120,58,()=>{this.rackId=key;});
    });
    box(c,16,353,368,267,ink,'#b69b75',8);
    label(c,def.name,32,381,23,def.color);
    label(c,def.note,32,416,15);
    def.mods.forEach((m,i)=>{
      const y=461+i*53;
      line(c,32,y-20,368,y-20,'#4e584c');
      label(c,m.name,32,y,16);label(c,m.note,367,y,13,'#d2d3bf','right');
      if(slot) label(c,slot.ranks[i]+'/'+MOD_CAP,32,y+16,10,mint);
    });
    this.button(16,648,prep?110:368,45,'返回',()=>{this.panel=this.rackReturn;});
    if(prep) this.button(136,648,248,45,'以'+def.name+'开局',()=>{
      this.initialWeapon=id;this.panel='levels';
    },true);
  }
  pause() {
    const c=this.ctx;
    box(c,51,224,298,270,ink,'#cdb286',9);
    label(c,'战斗暂停',200,262,27,cream,'center');
    label(c,'点怪集火 · 点过载加速射击',200,305,14,'#c9ccba','center');
    this.button(81,337,238,39,'继续守线',()=>{this.panel=null;},true);
    this.button(81,386,114,36,'怪物图鉴',()=>this.toggleBook());
    this.button(205,386,114,36,'重试本关',()=>this.start(this.game.stageIndex,null));
    this.button(81,435,114,36,'选择关卡',()=>{this.panel='levels';});
    this.button(205,435,114,36,'返回大厅',()=>this.options.home());
  }
  choose() {
    const c=this.ctx,g=this.game;
    box(c,88,254,224,52,ink,brass,8); label(c,'选择武器',200,280,27,cream,'center');
    g.choices.forEach(({id,mod},i)=>{
      const x=12+i*127, w=122,y=324,slot=g.arsenal.find(s=>s.id===id);
      const item=weapons[id], upgrade=item?.mods[mod];
      box(c,x,y,w,154,'#f5dfb8','#392f24',7);
      box(c,x+5,y+5,w-10,29,ink);
      label(c,id==='repair'?'应急维修':upgrade?.name || item.name,x+w/2,y+20,17,cream,'center');
      weaponIcon(c,id,x+w/2,y+73,53);
      label(c,id==='repair'?'恢复 35% 车体':upgrade?item.name+' '+(slot.ranks[mod]+1)+'/'+MOD_CAP:'装配新武器',x+w/2,y+111,12,'#5e432d','center');
      c.font='bold 11px "Microsoft YaHei","PingFang SC",sans-serif';c.fillStyle='#454c40';
      c.fillText(id==='repair'?'立即生效':upgrade?.note || item.note,x+w/2,y+134,w-10);
      this.press(x,y,w,154,()=>g.pick(i));
    });
  }
  end() {
    const c=this.ctx,g=this.game;
    box(c,37,246,326,228,ink,'#cdb286',8);
    label(c,g.mode==='won'?'公路已打通':'车体已失守',200,281,28,g.mode==='won'?mint:brass,'center');
    if(g.mode==='won') label(c,g.stage.story.reply,200,315,13,cream,'center',false);
    label(c,clock(g.time)+'  ·  击破 '+g.kills+'  ·  等级 '+g.level,200,344,15,'#c9ccba','center');
    const next=g.mode==='won' && g.stageIndex+1<stages.length;
    this.button(68,366,264,40,next?'进入下一关':'重试本关',()=>next?this.start(g.stageIndex+1):this.start(g.stageIndex,null),true);
    this.button(68,418,126,34,'选择关卡',()=>{this.panel='levels';});
    this.button(206,418,126,34,'返回大厅',()=>this.options.home());
  }
  book() {
    const c=this.ctx,g=this.game,f=families[this.page];
    box(c,12,73,376,596,ink,'#c9b28e',9);
    label(c,'荒原图鉴',29,107,24);label(c,'100 种',371,107,14,brass,'right');
    if(this.detail){
      const e=this.detail,t=traits[e.trait];
      sprite(c,this.art.sprites,e.sprite,200,284,157);
      label(c,'#'+String(e.id).padStart(3,'0')+'  '+f.name,200,384,15,mint,'center');
      label(c,e.name,200,420,29,cream,'center');
      label(c,f.behaviour,200,466,16,cream,'center');
      label(c,t[0]+' · '+t[1],200,499,14,t[2],'center');
      const s=stages.find(stage=>stage.groups.includes(e.group)), stats=stageStats(e,s);
      label(c,s.name+' · 耐久 '+stats.hp+' / 移速 '+stats.speed+' / 伤害 '+stats.damage,200,538,13,cream,'center');
      this.button(90,590,220,43,'返回名录',()=>{this.detail=null;});
      return;
    }
    label(c,f.name,29,149,18,mint);label(c,f.behaviour,371,149,12,cream,'right');
    for(let i=0;i<10;i++) {
      const e=monsters[this.page*10+i],y=175+i*41,t=traits[e.trait];
      box(c,25,y,350,37,i%2?'#354037':'#303931');
      sprite(c,this.art.sprites,e.sprite,48,y+18,30);
      label(c,String(e.id).padStart(3,'0'),71,y+18,11,'#bdc0ac');
      label(c,e.name,103,y+18,16,cream);
      label(c,t[0],308,y+18,13,t[2],'right');
      label(c,g.encounters.has(e.id)?'已遇':'›',362,y+18,12,'#d1c7a9','right');
      this.press(25,y,350,37,()=>{this.detail=e;});
    }
    this.button(25,601,63,39,'上页',()=>{this.page=(this.page+9)%10;});
    label(c,(this.page+1)+'/10',119,621,14,cream,'center');
    this.button(149,601,63,39,'下页',()=>{this.page=(this.page+1)%10;});
    this.button(239,601,136,39,'关闭图鉴',()=>this.toggleBook(),true);
  }
}

export async function createSession(options) {
  function image(file) {
    return new Promise((resolve,reject)=>{
      const img=options.image(); img.onload=()=>resolve(img); img.onerror=()=>reject(new Error('无法加载 '+file));
      img.src=options.base+file;
    });
  }
  const [road,sprites,convoy]=await Promise.all([image('road.jpg'),image('sprites.png'),image('last-bus.jpg')]);
  return new Session(options,{road,sprites,convoy});
}
