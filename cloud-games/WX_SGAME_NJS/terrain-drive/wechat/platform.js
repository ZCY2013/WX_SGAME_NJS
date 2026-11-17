/* Explicit browser / WeChat Mini Game boundary. No DOM is emulated in WeChat. */
(function(factory){
  if(typeof module==='object'&&module.exports)module.exports=factory(require('./touch-ui.js'),require('./audio.js'));
  else window.GamePlatform=factory(window.GameTouchUI,window.GameAudio);
})(function(paintTouchUI,createSound){
  'use strict';
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  function create(kind,options={}){
    const wx=options.wx,mini=!!wx,host=mini?options.global:window;
    const handlers=new Map(),captures=new Map(),touches=new Map(),values=new Map(),canvases=new Map();
    let regions=[],hidden=false;
    function data(id){if(!values.has(id))values.set(id,{text:'',visible:true,style:{},attrs:{},classes:new Set()});return values.get(id);}
    const element=id=>document.getElementById(id);
    const emit=(id,type,event={})=>{for(const fn of handlers.get(id+':'+type)||[])fn(event);};
    function listen(id,type,fn){const key=id+':'+type;if(!handlers.has(key))handlers.set(key,[]);handlers.get(key).push(fn);}
    const p={
      mini,kind,host,width:0,height:0,pixelRatio:1,insets:{left:0,right:0,top:0,bottom:0},menuBottom:0,
      settingsOpen:false,
      clearRegions(){regions=[];},
      cancelTouches,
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
      present(_context,hud,state){
        if(!mini)return;
        const c=hud||p.canvas('overlay'),ratio=Math.min(p.pixelRatio,2);
        if(c.width!==Math.round(p.width*ratio)||c.height!==Math.round(p.height*ratio)){c.width=Math.round(p.width*ratio);c.height=Math.round(p.height*ratio);}
        const ctx=c.getContext('2d');ctx.setTransform(ratio,0,0,ratio,0,0);
        if(!hud)ctx.clearRect(0,0,p.width,p.height);
        regions=[];paint(ctx,state);p.world.present(c);
      }
    };
    function dimensions(){
      const info=mini?(wx.getWindowInfo?wx.getWindowInfo():wx.getSystemInfoSync()):{windowWidth:innerWidth,windowHeight:innerHeight,pixelRatio:devicePixelRatio||1};
      p.width=info.windowWidth;p.height=info.windowHeight;p.pixelRatio=info.pixelRatio||1;
      const safe=info.safeArea;
      p.insets=safe?{left:clamp(safe.left,0,p.width*.15),right:clamp(p.width-safe.right,0,p.width*.15),top:clamp(safe.top,0,p.height*.15),bottom:clamp(p.height-safe.bottom,0,p.height*.15)}:{left:0,right:0,top:0,bottom:0};
      const menu=mini?wx.getMenuButtonBoundingClientRect?.():null;p.menuBottom=menu?clamp(menu.bottom,0,p.height*.2):0;
    }
    function cancelTouches(){
      for(const [id,t]of touches){const event={pointerId:id,pointerType:'touch',preventDefault(){}};emit(captures.get(id)||t.id,'pointercancel',event);emit('app','pointercancel',event);}
      touches.clear();captures.clear();
    }
    dimensions();
    if(mini){
      listen('settings','click',()=>{p.settingsOpen=true;cancelTouches();});
      listen('settings-back','click',()=>{p.settingsOpen=false;cancelTouches();});
      const measure=event=>{cancelTouches();dimensions();if(event?.size){p.width=event.size.windowWidth;p.height=event.size.windowHeight;}emit('app','resize');};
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
      wx.onHide(()=>{hidden=true;cancelTouches();p.sound.suspend();emit('app','blur');});
      wx.onShow(()=>{hidden=false;dimensions();p.sound.resume();emit('app','resize');});
      p.visible('status',false);p.visible('pause-menu',false);p.visible('resume',true);
    }else{window.addEventListener('resize',dimensions);document.addEventListener('visibilitychange',()=>{hidden=document.hidden;});}
    p.sound=createSound(kind,wx);
    function region(id,x,y,width,height){regions.push({id,x,y,width,height});}
    function paint(c,s){paintTouchUI(p,c,s,region,data);}
    if(mini)p.expose('touchControls',{bounds:id=>p.bounds(id),get regions(){return regions.map(r=>({...r}));}});
    return p;
  }
  return {create};
});
