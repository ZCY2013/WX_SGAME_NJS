/* Explicit browser / WeChat Mini Game boundary. No DOM is emulated in WeChat. */
(function(factory){
  if(typeof module==='object'&&module.exports)module.exports=factory();
  else window.GamePlatform=factory();
})(function(){
  'use strict';
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  function create(kind,options={}){
    const wx=options.wx,mini=!!wx,host=mini?options.global:window;
    const handlers=new Map(),captures=new Map(),touches=new Map(),values=new Map(),canvases=new Map();
    let regions=[],compositor,hidden=false;
    function data(id){if(!values.has(id))values.set(id,{text:'',visible:true,style:{},attrs:{},classes:new Set()});return values.get(id);}
    const element=id=>document.getElementById(id);
    const emit=(id,type,event={})=>{for(const fn of handlers.get(id+':'+type)||[])fn(event);};
    function listen(id,type,fn){const key=id+':'+type;if(!handlers.has(key))handlers.set(key,[]);handlers.get(key).push(fn);}
    const p={
      mini,kind,host,width:0,height:0,pixelRatio:1,
      get hidden(){return hidden;},
      canvas(id){if(!mini)return element(id);if(!canvases.has(id))canvases.set(id,wx.createCanvas());return canvases.get(id);},
      text(id,text){if(text===undefined)return mini?data(id).text:element(id).textContent;if(mini)data(id).text=String(text);else element(id).textContent=text;},
      visible(id,visible){if(mini)data(id).visible=visible;else element(id).classList.toggle('hidden',!visible);},
      isVisible(id){return mini?data(id).visible:!element(id).classList.contains('hidden');},
      style(id,key,value){if(mini)data(id).style[key]=value;else element(id).style[key]=value;},
      attribute(id,key,value){if(mini)data(id).attrs[key]=String(value);else element(id).setAttribute(key,String(value));},
      toggle(id,name,on){if(mini){const c=data(id).classes;on?c.add(name):c.delete(name);}else element(id).classList.toggle(name,on);},
      pedal(id,value){p.toggle(id,'active',value>.05);if(!mini)element(id).querySelector('i').style.height=value*100+'%';},
      progress(stage){if(mini)return;document.querySelectorAll('.stage-track i').forEach((e,i)=>e.classList.toggle('active',i<=stage));},
      selectGear(gear){if(mini)return;document.querySelectorAll('[data-gear]').forEach(b=>b.classList.toggle('selected',+b.dataset.gear===gear));},
      on(type,fn){if(mini)listen('app',type,fn);else(type==='visibilitychange'?document:window).addEventListener(type,fn);},
      control(id,type,fn){if(mini)listen(id,type,fn);else element(id).addEventListener(type,fn);},
      bounds(id){if(!mini)return element(id).getBoundingClientRect();const r=regions.find(r=>r.id===id);return r?{...r,bottom:r.y+r.height,left:r.x,top:r.y}:null;},
      capture(id,pointerId){if(mini)captures.set(pointerId,id);else element(id).setPointerCapture(pointerId);},
      hasCapture(id,pointerId){return mini?captures.get(pointerId)===id:element(id).hasPointerCapture(pointerId);},
      click(id){if(mini)emit(id,'click');else element(id).click();},
      expose(name,value){Object.defineProperty(host,name,{value,writable:false,configurable:true});},
      raf(fn){return mini?(options.raf||requestAnimationFrame)(fn):window.requestAnimationFrame(fn);},
      async fullscreen(){if(mini){wx.showToast?.({title:'小游戏已全屏显示',icon:'none'});return;}if(document.fullscreenElement)await document.exitFullscreen();else await element(kind==='raiden'?'game':'app').requestFullscreen();},
      error(message){if(mini)wx.showModal?.({title:'无法启动游戏',content:message,showCancel:false});else{p.text('error',message);p.visible('error',true);}},
      present(gl,hud,state){
        if(!mini)return;
        const c=hud||p.canvas('overlay'),ratio=Math.min(p.pixelRatio,2);
        if(c.width!==Math.round(p.width*ratio)||c.height!==Math.round(p.height*ratio)){c.width=Math.round(p.width*ratio);c.height=Math.round(p.height*ratio);}
        const ctx=c.getContext('2d');ctx.setTransform(ratio,0,0,ratio,0,0);
        if(!hud)ctx.clearRect(0,0,p.width,p.height);
        regions=[];paint(ctx,state);compositor ||= createCompositor(gl);compositor(c);
      }
    };
    function dimensions(){const info=mini?(wx.getWindowInfo?wx.getWindowInfo():wx.getSystemInfoSync()):{windowWidth:innerWidth,windowHeight:innerHeight,pixelRatio:devicePixelRatio||1};p.width=info.windowWidth;p.height=info.windowHeight;p.pixelRatio=info.pixelRatio||1;}
    dimensions();
    if(mini){
      const measure=event=>{if(event?.size){p.width=event.size.windowWidth;p.height=event.size.windowHeight;}else dimensions();emit('app','resize');};
      wx.onWindowResize?.(measure);
      const hit=(x,y)=>{for(let i=regions.length-1;i>=0;i--){const r=regions[i];if(x>=r.x&&x<=r.x+r.width&&y>=r.y&&y<=r.y+r.height)return r.id;}return p.isVisible(kind==='raiden'?'menu':'intro')||p.isVisible(kind==='raiden'?'status':'pause-menu')?'modal':kind==='raiden'?'world':'scene';};
      function touch(type,event){for(const t of event.changedTouches||[]){const id=t.identifier,x=t.clientX??t.x,y=t.clientY??t.y;let record=touches.get(id);
        if(type==='pointerdown'){record={id:hit(x,y),x,y,moved:false};touches.set(id,record);}if(!record)continue;
        if(Math.hypot(x-record.x,y-record.y)>12)record.moved=true;
        const target=captures.get(id)||record.id,e={clientX:x,clientY:y,pointerId:id,pointerType:'touch',preventDefault(){}};
        emit(target,type,e);emit('app',type,e);
        if(type==='pointerup'||type==='pointercancel'){if(type==='pointerup'&&!record.moved&&record.id===hit(x,y))emit(record.id,'click',e);captures.delete(id);touches.delete(id);}
      }}
      wx.onTouchStart(e=>touch('pointerdown',e));wx.onTouchMove(e=>touch('pointermove',e));wx.onTouchEnd(e=>touch('pointerup',e));wx.onTouchCancel(e=>touch('pointercancel',e));
      wx.onHide(()=>{hidden=true;for(const [id,t]of touches){emit(captures.get(id)||t.id,'pointercancel',{pointerId:id,preventDefault(){}});}touches.clear();captures.clear();p.sound.suspend();emit('app','blur');});
      wx.onShow(()=>{hidden=false;dimensions();p.sound.resume();emit('app','resize');});
      p.visible('status',false);p.visible('pause-menu',false);p.visible('resume',true);
    }else{window.addEventListener('resize',dimensions);document.addEventListener('visibilitychange',()=>{hidden=document.hidden;});}
    p.sound=createSound(wx);
    function region(id,x,y,width,height){regions.push({id,x,y,width,height});}
    function paint(c,s){
      const w=p.width,h=p.height,driving=kind==='terrain',accent=driving?'#e6c083':'#9bf5d8';
      const font=(text,x,y,size=12,color='#e9eedf',align='left')=>{c.font=`${size}px sans-serif`;c.fillStyle=color;c.textAlign=align;c.fillText(String(text),x,y);};
      const panel=(x,y,width,height)=>{c.fillStyle=driving?'rgba(16,40,31,.92)':'rgba(6,25,34,.92)';c.fillRect(x,y,width,height);c.strokeStyle=accent+'66';c.lineWidth=1;c.strokeRect(x+.5,y+.5,width,height);};
      const button=(id,label,x,y,width,height,selected=false)=>{region(id,x,y,width,height);c.fillStyle=selected?accent:'rgba(20,43,34,.92)';c.fillRect(x,y,width,height);c.strokeStyle=accent+'99';c.lineWidth=1;c.strokeRect(x+.5,y+.5,width,height);font(label,x+width/2,y+height/2+4,12,selected?'#152d24':accent,'center');};
      const wrap=(text,x,y,maxWidth,size=12,color='#b9cbb5')=>{let line='',row=0;c.font=`${size}px sans-serif`;for(const char of text){if(char==='\n'||c.measureText(line+char).width>maxWidth){font(line,x,y+row*20,size,color);line=char==='\n'?'':char;row++;}else line+=char;}font(line,x,y+row*20,size,color);return y+(row+1)*20;};
      font(driving?'TERRAIN / 驭境':'RAIDEN / 零号空域',22,27,15,accent);
      const modal=p.isVisible(driving?'intro':'menu')||p.isVisible(driving?'pause-menu':'status');
      if(!modal){button('pause','暂停',22,40,58,30);button('sound',s.muted?'声音 OFF':'声音 ON',86,40,80,30);}
      if(driving&&!modal){
        panel(22,82,Math.min(284,w*.38),98);font(p.text('stage-title'),34,105,15,accent);wrap(p.text('stage-hint'),34,127,Math.min(260,w*.35),10);font(`${p.text('timer')}    车况 ${p.text('condition')}    ${p.text('surface')}`,34,168,10);
        const mw=Math.min(140,w*.2),mx=w-mw-20;panel(mx,76,mw,130);c.drawImage(p.canvas('map'),mx+5,88,mw-10,95);font('下一路标 '+p.text('gate-distance'),mx+mw/2,197,10,accent,'center');
        const radius=Math.min(56,h*.15),cx=radius+25,cy=h-radius-24,wy=cy-radius;
        region('steering',cx-radius-8,wy-8,2*radius+16,2*radius+16);
        c.save();c.translate(cx,cy);c.rotate(s.car.steer*2.35);c.strokeStyle='#829b8d';c.lineWidth=10;c.beginPath();c.arc(0,0,radius,0,Math.PI*2);c.stroke();c.strokeStyle='#435d4b';c.lineWidth=8;c.beginPath();c.moveTo(-radius,0);c.lineTo(0,0);c.lineTo(radius,0);c.moveTo(0,0);c.lineTo(0,radius);c.stroke();c.fillStyle='#243e31';c.beginPath();c.arc(0,0,18,0,7);c.fill();c.strokeStyle=accent;c.lineWidth=4;c.beginPath();c.moveTo(0,-radius-4);c.lineTo(0,-radius+8);c.stroke();c.restore();font('方向盘 · 拖动',cx,h-8,10,accent,'center');
        const pedalWidth=52,pedalX=w-132,by=h-146;
        for(const [id,label,x,amount]of [['brake','刹车',pedalX,s.brake],['throttle','油门',pedalX+64,s.throttle]]){
          region(id,x,by,pedalWidth,124);panel(x,by,pedalWidth,124);c.fillStyle=id==='brake'?'#e8916155':'#e6c08355';c.fillRect(x,by+124-amount*124,pedalWidth,amount*124);font(label,x+pedalWidth/2,by+90,15,accent,'center');for(let i=0;i<5;i++){c.fillStyle='#d2d8b63d';c.fillRect(x+12,by+13+i*7,pedalWidth-24,2);}
        }
        const gx=w-294,gy=h-144,bw=33;
        [-1,0,1,2,3,4,5].forEach((g,i)=>button('gear-'+g,g===-1?'R':g===0?'N':g,gx+(i%4)*(bw+4),gy+Math.floor(i/4)*36,bw,31,g===s.car.gear));
        button('handbrake',s.car.handbrake?'手刹已拉起':'手刹',gx,gy+77,144,31,s.car.handbrake);button('recover','返回路标',gx,gy+113,144,25);
        const ix=cx+radius+22,iw=Math.max(120,Math.min(180,gx-ix-16));panel(ix,h-108,iw,92);font(p.text('speed'),ix+12,h-56,35);font('km/h',ix+73,h-57,10);font(p.text('gear'),ix+iw-18,h-56,29,accent,'right');font('挡位',ix+iw-18,h-87,9,accent,'right');c.fillStyle='#e6c08355';c.fillRect(ix+12,h-43,iw-24,4);c.fillStyle=accent;c.fillRect(ix+12,h-43,(iw-24)*s.car.rpm/6500,4);font(p.text('slope'),ix+12,h-24,10);font(s.car.handbrake?'驻车':'RPM '+Math.round(s.car.rpm),ix+iw-12,h-24,9,accent,'right');
        if(data('message').classes.has('visible')){panel(w/2-170,h*.23,340,30);font(p.text('message'),w/2,h*.23+20,11,accent,'center');}
      }
      if(!driving&&!modal){
        const r=40,cx=65,cy=h*.62;region('move-stick',cx-r,cy-r,r*2,r*2);c.fillStyle='#09252b99';c.strokeStyle=accent+'88';c.lineWidth=2;c.beginPath();c.arc(cx,cy,r,0,7);c.fill();c.stroke();font('机动',cx,cy+4,13,accent,'center');
        button('fire-touch','按住开火',w-124,h*.59,104,65);button('missile-touch','导弹 '+s.missiles,w-124,h*.59-47,104,38);
      }
      if(modal){
        // Only modal buttons receive touches while a menu covers gameplay controls.
        regions=[];c.fillStyle='rgba(4,19,19,.87)';c.fillRect(0,0,w,h);
        const initial=p.isVisible(driving?'intro':'menu'),pw=Math.min(440,w-44),x=(w-pw)/2,y=Math.max(30,(h-282)/2);
        panel(x,y,pw,282);font(initial?(driving?'驭境 · 山地驾驶试炼':'零号空域 · 第一视角空战'):p.text(driving?'result-title':'status-title'),w/2,y+40,24,accent,'center');
        const description=initial?(driving?'六段路况：营地、盘山、窄桥、碎石、泥地、倒车入库。\n先挂 1 挡，再踩油门。左侧拖方向盘，右侧控制踏板。':'左侧摇杆机动，拖动舱外画面瞄准。\n右侧按住开火，点击导弹自动锁定敌机。'):p.text(driving?'result-detail':'status-detail');
        wrap(description,x+24,y+77,pw-48,12);
        if(initial)button('start',driving?'开始驾驶':'启动任务',x+24,y+188,pw-48,44,true);
        else{if(p.isVisible('resume'))button('resume','继续',x+24,y+175,pw-48,38,true);button('restart','重新开始',x+24,y+222,pw-48,36);}
        font('本地运行 · 横屏 · 多点触控',w/2,y+262,10,'#a5c0b0','center');
      }
    }
    return p;
  }
  function createSound(wx){
    let muted=true,context,engine,engineGain,nativeEngine,nativePlaying=false,hidden=false,index=0;
    const pool=[];
    function activate(){if(wx)return;if(!context){const Audio=window.AudioContext||window.webkitAudioContext;if(Audio)context=new Audio();}if(context?.state==='suspended')context.resume();}
    return {
      toggle(){muted=!muted;hidden=false;activate();if(muted&&nativeEngine){nativeEngine.stop();nativePlaying=false;}return muted;},
      resume(){hidden=false;activate();},
      suspend(){hidden=true;if(context)context.suspend();if(nativeEngine){nativeEngine.stop();nativePlaying=false;}for(const a of pool)a.stop();},
      beep(freq=250,duration=.08,type='sawtooth',volume=.03){
        if(muted||hidden)return;
        if(wx){if(!wx.createInnerAudioContext)return;const slot=index++%4;let a=pool[slot];if(!a){a=wx.createInnerAudioContext();pool[slot]=a;}a.stop();a.src=freq>300?'audio/shot.wav':freq<150?'audio/impact.wav':'audio/alert.wav';a.volume=clamp(volume*5,.03,.6);a.play();return;}
        activate();if(!context)return;const o=context.createOscillator(),g=context.createGain();o.type=type;o.frequency.setValueAtTime(freq,context.currentTime);o.frequency.exponentialRampToValueAtTime(freq*.3,context.currentTime+duration);g.gain.setValueAtTime(volume,context.currentTime);g.gain.exponentialRampToValueAtTime(.001,context.currentTime+duration);o.connect(g);g.connect(context.destination);o.start();o.stop(context.currentTime+duration);
      },
      engine(rpm,throttle,playing){
        const active=playing&&!muted&&!hidden;
        if(wx){if(!wx.createInnerAudioContext)return;if(active&&!nativeEngine){nativeEngine=wx.createInnerAudioContext();nativeEngine.src='audio/engine.wav';nativeEngine.loop=true;}if(nativeEngine){nativeEngine.volume=.08+throttle*.12;nativeEngine.playbackRate=clamp(rpm/2600,.5,2);if(active&&!nativePlaying){nativeEngine.play();nativePlaying=true;}else if(!active&&nativePlaying){nativeEngine.stop();nativePlaying=false;}}return;}
        if(!context)return;if(!engine){engine=context.createOscillator();engineGain=context.createGain();const f=context.createBiquadFilter();f.type='lowpass';f.frequency.value=260;engine.type='sawtooth';engineGain.gain.value=0;engine.connect(f);f.connect(engineGain);engineGain.connect(context.destination);engine.start();}engineGain.gain.setTargetAtTime(active?.018+throttle*.022:0,context.currentTime,.12);engine.frequency.setTargetAtTime(28+rpm/45,context.currentTime,.08);
      }
    };
  }
  function createCompositor(gl){
    function shader(type,source){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;}
    const previousProgram=gl.getParameter(gl.CURRENT_PROGRAM),previousBuffer=gl.getParameter(gl.ARRAY_BUFFER_BINDING);
    const program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 uv;void main(){uv=(p+1.)*.5;gl_Position=vec4(p,0.,1.);}'));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,'precision mediump float;varying vec2 uv;uniform sampler2D image;void main(){gl_FragColor=texture2D(image,uv);}'));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
    const position=gl.getAttribLocation(program,'p'),buffer=gl.createBuffer(),texture=gl.createTexture();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);gl.useProgram(previousProgram);gl.bindBuffer(gl.ARRAY_BUFFER,previousBuffer);
    return canvas=>{
      const oldProgram=gl.getParameter(gl.CURRENT_PROGRAM),oldBuffer=gl.getParameter(gl.ARRAY_BUFFER_BINDING);
      gl.useProgram(program);gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
      gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texture);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,canvas);
      gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.enableVertexAttribArray(position);gl.vertexAttribPointer(position,2,gl.FLOAT,false,0,0);gl.drawArrays(gl.TRIANGLES,0,6);gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.useProgram(oldProgram);gl.bindBuffer(gl.ARRAY_BUFFER,oldBuffer);
    };
  }
  return {create};
});
