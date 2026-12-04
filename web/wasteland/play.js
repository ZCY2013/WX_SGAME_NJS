(() => {
  const canvas=document.getElementById('battle'), ctx=canvas.getContext('2d'), loading=document.getElementById('loading');
  let session, lastSignature, sound;
  function resize() {
    const {width,height}=canvas.getBoundingClientRect(), ratio=Math.min(2,devicePixelRatio||1);
    canvas.width=Math.round(width*ratio); canvas.height=Math.round(height*ratio);
    ctx.setTransform(ratio,0,0,ratio,0,0); session.resize(width,height);
  }
  function report() {
    const g=session.game, latest=g.latest;
    const selecting=session.panel==='levels'||(session.panel==='book'&&session.bookReturn==='levels')||
      (session.panel==='armory'&&session.rackReturn==='levels');
    const story=session.panel==='story'?g.stage.story:null;
    const signature=g.arsenal.map(s=>s.id+s.ranks.join('.')).join('/')+'/'+latest.id+'/'+g.stageIndex+'/'+selecting+'/'+session.initialWeapon+'/'+(story?session.storyPage:'-');
    if(lastSignature===signature)return;
    lastSignature=signature;
    const loadout=document.getElementById('loadout'); loadout.replaceChildren();
    document.getElementById('loadout-title').textContent=selecting?'任务':'武器舱';
    document.getElementById('sighting-title').textContent=selecting||story?'敌情':'最新遭遇';
    document.getElementById('mission').textContent=selecting?'选择一条公路，守住武装车，击破该路段的首领。':story?story.objective:g.stage.name+' · 坚守 '+g.stage.duration+' 秒后迎击首领。';
    canvas.setAttribute('aria-label',story?story.title+'。'+story.radio[session.storyPage].speaker+'。'+story.radio[session.storyPage].lines.join(''):'黄沙旧道战场，点左上角暂停或打开图鉴');
    if(selecting){
      loadout.textContent='起始武器 · '+wasteland.weapons[session.initialWeapon].name;
      document.getElementById('creature-name').textContent='荒原首领';
      document.getElementById('creature-trait').textContent='每个路段有两种候选首领';
      document.getElementById('creature-art').style.backgroundPosition='0% 100%';
      return;
    }
    for(const s of g.arsenal) {
      const el=document.createElement('div'),lv=document.createElement('span'); el.className='mount';
      el.textContent=wasteland.weapons[s.id].name; lv.textContent='Lv.'+s.level; el.append(lv);loadout.append(el);
    }
    if(story){
      const family=wasteland.families[g.stage.groups[0]];
      document.getElementById('creature-name').textContent=family.name;
      document.getElementById('creature-trait').textContent=g.stage.tip;
      document.getElementById('creature-art').style.backgroundPosition=(family.sprite%10*100/9)+'% '+Math.floor(family.sprite/10)*10+'%';
      return;
    }
    document.getElementById('creature-name').textContent=latest.name;
    document.getElementById('creature-trait').textContent=wasteland.families[latest.group].name+' / '+wasteland.traits[latest.trait][0];
    document.getElementById('creature-art').style.backgroundPosition=(latest.sprite%10*100/9)+'% '+Math.floor(latest.sprite/10)*10+'%';
  }
  function frame(t) {
    if(!document.hidden){session.frame(t);report();}
    requestAnimationFrame(frame);
  }
  async function start() {
    try {
      session=await wasteland.createSession({ctx, base:'../../wasteland/',image:()=>new Image(),
        get rotateLandscape(){return matchMedia('(pointer:coarse) and (max-height:600px)').matches;},
        insets:()=>{
          const css=getComputedStyle(canvas);
          return Object.fromEntries(['top','right','bottom','left'].map(edge=>[edge,parseFloat(css.getPropertyValue('--safe-'+edge))||0]));
        },
        home:()=>{location.href='../../index.html';},
        sound:name=>{
          if(!sound)sound=new Audio();
          sound.src='../../wasteland/'+name+'.wav';sound.volume=.22;sound.play().catch(()=>{});
        },silence:()=>sound?.pause()});
      resize();loading.hidden=true;requestAnimationFrame(frame);
      new ResizeObserver(resize).observe(canvas);
    } catch {
      loading.textContent='战场资源加载失败';const retry=document.createElement('button');
      retry.textContent='重新加载';retry.onclick=()=>location.reload();loading.append(retry);
    }
  }
  canvas.addEventListener('pointerdown',event=>{
    if(!session)return;
    const b=canvas.getBoundingClientRect();
    session.touch('TouchStart',{changedTouches:[{x:event.clientX-b.left,y:event.clientY-b.top}]});
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden)session?.hide();else session?.show();});
  start();
})();
