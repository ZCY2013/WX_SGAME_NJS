const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const createSound=require('../cloud-games/WX_SGAME_NJS/shared/audio');
const root=path.resolve(__dirname,'..');
const tracks=[],store={};
const wx={getStorageSync:key=>store[key],setStorageSync:(key,value)=>{store[key]=value;},createInnerAudioContext(){
  const player={src:'',loop:false,volume:1,playbackRate:1,active:false,plays:0,stops:0,pauses:0,
    play(){this.active=true;this.plays++;},stop(){this.active=false;this.stops++;},pause(){this.active=false;this.pauses++;}};
  tracks.push(player);return player;
}};
const sound=createSound('terrain',wx);
sound.resume();sound.engine(1800,.5,true);assert.equal(tracks.length,0,'no autoplay before starting');
sound.start();const bgm=tracks.find(t=>t.src.endsWith('/bgm.wav')),engine=tracks.find(t=>t.src.endsWith('/engine.wav'));
assert(bgm.active&&bgm.loop&&engine.active,'start plays music and engine');
for(let i=0;i<500;i++)sound.engine(2500,.6,true);
assert.equal(bgm.plays,1,'frame updates never restart music');assert.equal(engine.plays,1);
sound.brake(.8);assert(tracks.find(t=>t.src.endsWith('/brake.wav')).active);
sound.effect('gear');sound.effect('impact');assert(tracks.some(t=>t.src.endsWith('/impact.wav')&&t.active));
sound.toggle();assert(tracks.every(t=>!t.active),'mute immediately silences all loops and effects');
assert(createSound('terrain',wx).muted,'mute is saved for this game');assert(!createSound('raiden',wx).muted,'other game has independent preference');
sound.toggle();assert(bgm.active);sound.pause();assert(tracks.every(t=>!t.active));
const stopCount=bgm.stops;sound.continue();assert(bgm.active);assert.equal(bgm.stops,stopCount,'resume preserves music position');
sound.suspend();sound.pause();sound.resume();assert(tracks.every(t=>!t.active),'return from background waits for explicit Continue');
sound.continue();sound.finish(true);assert(!bgm.active&&!engine.active);assert(tracks.some(t=>t.src.endsWith('/success.wav')&&t.active));
sound.suspend();assert(tracks.every(t=>!t.active),'leaving the result also silences the jingle');
sound.start();assert(bgm.active);assert(bgm.stops>stopCount,'restart rewinds the music');
for(let i=0;i<1000;i++)for(const name of ['shot','missile','hit','explosion','damage','gear','checkpoint'])sound.effect(name);
assert(tracks.length<=7,'audio contexts remain bounded under repeated effects');
for(const [folder,kind]of [['raiden-3d','raiden'],['terrain-drive','terrain']]){
  const base=path.join(root,'cloud-games/WX_SGAME_NJS',folder,'wechat/audio');
  for(const file of fs.readdirSync(base)){
    const data=fs.readFileSync(path.join(base,file));
    assert.equal(data.toString('ascii',0,4),'RIFF');assert.equal(data.length,data.readUInt32LE(4)+8);
    assert.equal(data.readUInt32LE(24),file==='bgm.wav'?16000:22050,'music saves space while effects retain their sample rate');
    assert.equal(data.readUInt16LE(34),16,'retain 16-bit PCM');
    let square=0,peak=0;for(let i=44;i<data.length;i+=2){const value=data.readInt16LE(i)/32768;peak=Math.max(peak,Math.abs(value));square+=value*value;}
    assert(peak<.9&&Math.sqrt(square/((data.length-44)/2))>.005,file+' has audible signal and headroom');
    assert.deepEqual(data,fs.readFileSync(path.join(root,'audio/cloud',kind,file)),'hub copy matches standalone asset');
    if(file==='bgm.wav'){
      const seconds=(data.length-44)/data.readUInt32LE(28);assert(seconds>15&&seconds<21);
      const seam=Math.abs(data.readInt16LE(44)-data.readInt16LE(data.length-2))/32768;assert(seam<.025,'loop boundary is smooth');
      console.log(`${kind}: ${seconds.toFixed(2)}s original music, peak=${peak.toFixed(2)}, seam=${seam.toFixed(4)}`);
    }
  }
}
assert.notDeepEqual(fs.readFileSync(path.join(root,'audio/cloud/raiden/bgm.wav')),fs.readFileSync(path.join(root,'audio/cloud/terrain/bgm.wav')));
console.log('PASS music/effects: distinct local tracks, signal/headroom, bounded voices, mute persistence, pause/resume/restart, background isolation');
