/* Local music and effects shared by native WeChat and browser hosts. */
(function(factory){
  if(typeof module==='object'&&module.exports)module.exports=factory();
  else window.GameAudio=factory();
})(function(){
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const effects={
    shot:[.1,.24,0],missile:[.65,.45,2],hit:[.12,.25,1],explosion:[.8,.48,3],damage:[.42,.40,3],
    impact:[.42,.45,3],gear:[.16,.30,1],handbrake:[.19,.28,1],start:[.72,.35,2],
    checkpoint:[.8,.40,3],success:[1.3,.43,4],fail:[1.1,.40,4],alert:[.28,.32,2]
  };
  return function createSound(kind,wx){
    const key='game-audio-'+kind;
    let muted=false,unlocked=false,hidden=false,playing=false;
    try{const saved=wx?wx.getStorageSync?.(key):JSON.parse(localStorage.getItem(key)||'null');if(typeof saved?.muted==='boolean')muted=saved.muted;}catch{}
    const voices=[],loops=new Map(),lastEffect=new Map();
    let engine={active:false,rpm:850,throttle:0},skid=0;
    function audio(name,loop){
      let a;
      if(wx){if(!wx.createInnerAudioContext)return null;a=wx.createInnerAudioContext();a.src='audio/'+name+'.wav';a.obeyMuteSwitch=true;}
      else{
        const media=new Audio('wechat/audio/'+name+'.wav');media.preload='auto';
        a={play(){media.play().catch(e=>{if(!['NotAllowedError','AbortError'].includes(e.name))console.warn('音频播放失败',name,e.message);});},pause:()=>media.pause(),stop(){media.pause();media.currentTime=0;}};
        Object.defineProperty(a,'src',{get:()=>media.src,set:value=>{media.src='wechat/'+value;}});
        for(const property of ['volume','loop','playbackRate'])Object.defineProperty(a,property,{get:()=>media[property],set:value=>{media[property]=value;}});
      }
      a.loop=loop;a.onError?.(e=>console.warn('音频加载失败',name,e.errMsg||e.message||e));return a;
    }
    function loop(name,active,volume,rate=1){
      let item=loops.get(name);
      if(!item&&active){const player=audio(name,true);if(!player)return;item={player,active:false};loops.set(name,item);}
      if(!item)return;
      item.player.volume=volume;item.player.playbackRate=rate;
      if(active&&!item.active){item.player.play();item.active=true;}
      else if(!active&&item.active){if(item.player.pause)item.player.pause();else item.player.stop();item.active=false;}
    }
    function sync(){
      const active=playing&&unlocked&&!muted&&!hidden;
      loop('bgm',active,kind==='raiden'?.32:.36);
      loop('engine',active&&engine.active,.055+engine.throttle*.09,clamp(engine.rpm/2300,.6,2));
      loop('brake',active&&skid>.05,skid*.19);
    }
    function stopEffects(){for(const voice of voices){voice.player.stop();voice.until=0;}lastEffect.clear();}
    const sound={
      get muted(){return muted;},
      start(){unlocked=true;hidden=false;playing=true;stopEffects();for(const item of loops.values()){item.player.stop();item.active=false;}sync();sound.effect('start');},
      pause(){playing=false;stopEffects();sync();},
      continue(){unlocked=true;playing=true;sync();},
      finish(won){playing=false;stopEffects();sync();sound.effect(won?'success':'fail');},
      suspend(){hidden=true;stopEffects();sync();},
      resume(){hidden=false;sync();},
      toggle(){
        muted=!muted;unlocked=true;
        try{if(wx)wx.setStorageSync?.(key,{muted});else localStorage.setItem(key,JSON.stringify({muted}));}catch{}
        if(muted)stopEffects();sync();return muted;
      },
      effect(name,scale=1){
        if(muted||hidden||!unlocked||!effects[name])return;
        const now=Date.now()/1000,[duration,volume,priority]=effects[name];
        if(now-(lastEffect.get(name)??-Infinity)<(name==='shot'?.075:.09))return;
        let voice=voices.find(v=>v.until<=now);
        if(!voice&&voices.length<4){const player=audio(name,false);if(!player)return;voice={player,until:0,priority:0};voices.push(voice);}
        if(!voice)voice=voices.filter(v=>v.priority<=priority).sort((a,b)=>a.priority-b.priority||a.until-b.until)[0];
        if(!voice)return;
        voice.player.stop();
        voice.player.src='audio/'+name+'.wav';
        voice.player.volume=clamp(volume*scale,0,1);voice.player.play();
        voice.until=now+duration;voice.priority=priority;lastEffect.set(name,now);
      },
      engine(rpm,throttle,active){engine={rpm,throttle,active};sync();},
      brake(amount){skid=clamp(amount,0,1);sync();}
    };
    return sound;
  };
});
