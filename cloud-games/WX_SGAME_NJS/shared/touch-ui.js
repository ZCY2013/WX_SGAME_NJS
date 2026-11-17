/* One touch-first control layout for WeChat and its browser preview. */
(function(factory){
  if(typeof module==='object'&&module.exports)module.exports=factory();
  else window.GameTouchUI=factory();
})(function(){
  return function paint(p,c,s,region,data){
    const driving=p.kind==='terrain',w=p.width,h=p.height;
    const inset=p.insets, left=inset.left+12, right=w-inset.right-12;
    const top=Math.max(inset.top+10,p.menuBottom+8),bottom=h-inset.bottom-12;
    const portrait=h>w, narrow=right-left<600;
    const accent=driving?'#E6C083':'#9BF5D8',ink='#102820',white='#F2F6ED';
    const text=(value,x,y,size=14,color=white,align='left')=>{
      c.font=`600 ${size}px "Microsoft YaHei", "PingFang SC", sans-serif`;
      c.textAlign=align;c.textBaseline='middle';c.fillStyle=color;c.fillText(String(value),x,y);
    };
    function box(x,y,bw,bh,fill='rgba(10,30,28,.88)',r=12){
      r=Math.min(r,bw/2,bh/2);c.beginPath();c.moveTo(x+r,y);
      c.arcTo(x+bw,y,x+bw,y+bh,r);c.arcTo(x+bw,y+bh,x,y+bh,r);
      c.arcTo(x,y+bh,x,y,r);c.arcTo(x,y,x+bw,y,r);c.closePath();c.fillStyle=fill;c.fill();
    }
    function button(id,label,x,y,bw=48,bh=48,selected=false,detail){
      region(id,x,y,bw,bh);box(x,y,bw,bh,selected?accent:'rgba(14,40,34,.94)');
      c.strokeStyle=accent+'88';c.lineWidth=1;c.stroke();
      text(label,x+bw/2,y+bh/2-(detail?9:0),bh>60?18:13,selected?ink:accent,'center');
      if(detail)text(detail,x+bw/2,y+bh/2+16,11,selected?ink:white,'center');
    }
    function wrap(value,x,y,bw,size=14){
      let line='';c.font=`600 ${size}px "Microsoft YaHei", "PingFang SC", sans-serif`;
      for(const char of value){
        if(char==='\n'||c.measureText(line+char).width>bw){text(line,x,y,size);y+=24;line=char==='\n'?'':char;}
        else line+=char;
      }
      text(line,x,y,size);return y+24;
    }
    const initial=p.isVisible(driving?'intro':'menu');
    const modal=initial||p.isVisible(driving?'pause-menu':'status');
    let x=left;
    if(!modal){
      button('pause','菜单',x,top);x+=64;
      if(driving){
        const tx=portrait?left:x;
        const ty=portrait?top+68:top+14;
        box(tx-6,ty-14,Math.min(portrait?right-left:260,right-tx-(portrait?0:100)),52,'rgba(10,30,28,.75)',10);
        text(p.text('stage-title'),tx,ty,narrow?13:16,accent);
        text(`${p.text('timer')}  车况 ${p.text('condition')}  ${p.text('gate-distance')}`,tx,ty+25,11);
        const gear=s.car.gear<0?'R':s.car.gear===0?'N':`${s.automatic?'D':'M'}${s.car.gear}`;
        box(right-(portrait||narrow?94:150),top,portrait||narrow?94:150,48,'rgba(10,30,28,.75)',10);
        if(!portrait&&!narrow)text(`${p.text('speed')} km/h   ${gear}`,right,top+24,20,accent,'right');
        else text(`${p.text('speed')} km/h`,right,top+23,18,accent,'right');
      }else{
        const tx=portrait?left:x,ty=portrait?top+68:top+14;
        box(tx-6,ty-14,Math.min(180,right-tx),52,'rgba(6,25,34,.75)',10);
        text(`护盾 ${Math.ceil(s.shield)}%`,tx,ty,14,s.shield<30?'#FF9788':accent);
        text(`第 ${s.wave} 波 · 得分 ${s.score}`,tx,ty+24,12);
      }
    }
    if(!modal&&driving){
      const steeringSize=portrait?124:Math.min(128,Math.max(104,h*.34));
      const sx=left,sy=bottom-steeringSize,cx=sx+steeringSize/2,cy=sy+steeringSize/2;
      region('steering',sx,sy,steeringSize,steeringSize);
      box(sx,sy,steeringSize,steeringSize,'rgba(10,30,28,.62)',steeringSize/2);
      c.save();c.translate(cx,cy);c.rotate(s.car.steer*1.4);c.strokeStyle=accent;c.lineWidth=6;
      c.beginPath();c.arc(0,0,steeringSize*.37,0,Math.PI*2);c.stroke();
      c.beginPath();c.moveTo(-steeringSize*.35,0);c.lineTo(steeringSize*.35,0);c.moveTo(0,0);c.lineTo(0,steeringSize*.35);c.stroke();c.restore();
      if(!portrait)text('左右滑动',cx,sy-13,12,white,'center');
      const ph=portrait?120:Math.min(128,Math.max(104,h*.34)),pw=64,gap=10;
      for(const [id,label,px,amount]of [['brake','刹车',right-pw*2-gap,s.brake],['throttle','油门',right-pw,s.throttle]]){
        button(id,label,px,bottom-ph,pw,ph,amount>.05,'按住');
        if(amount>.05){c.fillStyle=ink+'55';c.fillRect(px+8,bottom-8,pw-16,-Math.max(3,(ph-16)*amount));}
      }
      const gy=bottom-ph-56;
      button('reverse',s.car.gear<0?'切前进 D':'切倒车 R',right-138,gy,138,48,s.car.gear<0);
      if(!s.automatic){
        button('gear-down','减挡',right-138,gy-56,64);button('gear-up','加挡',right-64,gy-56,64);
        button('handbrake','手刹',portrait?left:right-220,gy,64,48,s.car.handbrake);
      }else if(s.car.handbrake)text('已驻车 · 踩油门起步',left+steeringSize/2,sy-14,11,accent,'center');
      if(data('message').classes.has('visible')){
        const bw=Math.min(right-left,420),my=top+(portrait?112:72);
        box((w-bw)/2,my,bw,44);text(p.text('message'),w/2,my+22,narrow?11:13,accent,'center');
      }
    }
    if(!modal&&!driving){
      const size=128,cx=left+size/2,cy=bottom-size/2;
      region('move-stick',left,bottom-size,size,size);
      box(left,bottom-size,size,size,'rgba(6,30,34,.64)',size/2);
      c.strokeStyle=accent+'88';c.lineWidth=2;c.stroke();
      c.beginPath();c.arc(cx+(s.stick?.x||0)*38,cy-(s.stick?.y||0)*38,23,0,Math.PI*2);c.fillStyle=accent;c.fill();
      text('滑动机动',cx,bottom-size-14,12,white,'center');
      button('missile-touch','导弹',right-96,bottom-92,96,92,s.missiles>0,`${s.missiles} 枚 · 点击发射`);
    }
    if(modal){
      c.fillStyle='rgba(4,19,19,.82)';c.fillRect(0,0,w,h);
      // Recreate only modal controls; gameplay cannot be touched through this panel.
      p.clearRegions();
      const pw=Math.min(440,right-left),ph=Math.min(344,bottom-top),px=(w-pw)/2,py=top+(bottom-top-ph)/2;
      box(px,py,pw,ph,'#102820',20);
      const title=p.settingsOpen?'游戏设置':initial?(driving?'山地驾驶试炼':'雷电 · 零号空域'):p.text(driving?'result-title':'status-title');
      text(title,w/2,py+30,pw<340?21:24,accent,'center');
      const description=p.settingsOpen?(driving?'自动挡会自动换挡和驻车。\n手动挡保留加减挡与手刹操作。':'机炮自动瞄准射击，专心机动与发射导弹。'):initial?(s.canResume?'本局进度已保留，随时可以继续。':driving?'左手转向，右手油门、刹车。\n停稳可切倒车；自动挡刹停后自动驻车。':'左手摇杆机动，右手点击导弹。\n机炮自动瞄准射击。'):p.text(driving?'result-detail':'status-detail');
      wrap(description,px+20,py+66,pw-40,ph<280?12:14);
      const by=py+ph-60;
      if(p.settingsOpen){
        button('sound',s.muted?'声音：关':'声音：开',px+20,by-(driving?112:56),pw-40,48,!s.muted);
        if(driving)button('transmission',s.automatic?'自动挡 · 点击切手动':'手动挡 · 点击切自动',px+20,by-56,pw-40,48,s.automatic);
        button('settings-back','返回',px+20,by,pw-40,48);
      }else if(initial){
        if(s.canResume)button('resume','继续游戏',px+20,by-112,pw-40,48,true);
        button('settings','设置',px+20,by-56,pw-40,48);
        button('start',s.canResume?'重新开始':driving?'出发':'开始任务',px+20,by,pw-40,48,!s.canResume);
      }else{
        const paused=p.isVisible('resume');
        button(paused?'resume':'restart',paused?'继续游戏':'重新开始',px+20,by-112,pw-40,48,true);
        if(driving&&paused){button('recover','返回路标',px+20,by-56,(pw-48)/2,48);button('settings','设置',px+28+(pw-48)/2,by-56,(pw-48)/2,48);}
        else button('settings','设置',px+20,by-56,pw-40,48);
        button('back-menu','返回游戏首页',px+20,by,pw-40,48);
      }
      if(p.hasHome&&initial&&!p.settingsOpen)button('home','大厅',left,top);
    }
  };
});
