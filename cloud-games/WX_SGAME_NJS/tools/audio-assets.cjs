// Original, deterministic compositions and effects. No downloaded samples.
const RATE=22050,MUSIC_RATE=16000,TAU=Math.PI*2;
const hz=midi=>440*2**((midi-69)/12);
function noise(seed=71){return()=>{seed=(seed*16807)%2147483647;return seed/2147483647*2-1;};}
function wave(seconds,fn,loop=false){
  const samples=new Float32Array(Math.round(seconds*RATE));
  for(let i=0;i<samples.length;i++)samples[i]=fn(i/RATE,i,samples.length);
  if(!loop)for(let i=0;i<samples.length;i++)samples[i]*=Math.min(1,i/(RATE*.004),(samples.length-1-i)/(RATE*.012));
  return samples;
}
function encode(samples,peak=.78,rate=RATE){
  let max=0;for(const value of samples)max=Math.max(max,Math.abs(value));
  const gain=max?peak/max:0,out=Buffer.alloc(44+samples.length*2);
  out.write('RIFF');out.writeUInt32LE(out.length-8,4);out.write('WAVEfmt ',8);out.writeUInt32LE(16,16);
  out.writeUInt16LE(1,20);out.writeUInt16LE(1,22);out.writeUInt32LE(rate,24);out.writeUInt32LE(rate*2,28);
  out.writeUInt16LE(2,32);out.writeUInt16LE(16,34);out.write('data',36);out.writeUInt32LE(samples.length*2,40);
  for(let i=0;i<samples.length;i++)out.writeInt16LE(Math.round(samples[i]*gain*32767),44+i*2);
  return out;
}
function music(kind){
  // Music uses less bandwidth; keep short effects at 22.05 kHz for their transients.
  const rate=MUSIC_RATE;
  const air=kind==='raiden',beat=60/(air?124:100),bars=8;
  const samples=new Float32Array(Math.round(bars*4*beat*rate));
  const random=noise(air?129:367);
  const mix=(start,seconds,fn)=>{
    const offset=Math.round(start*rate),count=Math.round(seconds*rate);
    for(let i=0;i<count;i++)samples[(offset+i)%samples.length]+=fn(i/rate,i/count)*Math.min(1,i/(rate*.002),(count-1-i)/(rate*.008));
  };
  function note(start,duration,midi,volume,instrument){
    const f=hz(midi);
    const synth=(t,u)=>{
      const phase=TAU*f*t;
      let v,envelope;
      if(instrument==='pad'){
        v=Math.sin(phase)*.7+Math.sin(phase*2)*.12+Math.sin(phase*.998)*.18;
        envelope=Math.min(1,t/.12,(duration-t)/.18)*.65;
      }else if(instrument==='bass'){
        v=Math.sin(phase)+.22*Math.sin(phase*2)+.08*Math.sin(phase*3);
        envelope=Math.min(1,t/.009,(duration-t)/.04)*Math.exp(-u*2);
      }else{
        v=Math.sin(phase)+.32*Math.sin(phase*2)*Math.exp(-t*8)+.13*Math.sin(phase*3)*Math.exp(-t*12);
        envelope=Math.min(1,t/.006,(duration-t)/.06)*Math.exp(-u*(air?2:3.4));
      }
      return v*envelope*volume;
    };
    mix(start,duration,synth);
    if(instrument==='lead')mix(start+beat*.75,duration,(t,u)=>synth(t,u)*.19);
  }
  const chords=air?[[57,60,64],[53,57,60],[48,52,55],[55,59,62]]:[[48,52,55],[55,59,62],[57,60,64],[53,57,60]];
  const melody=air?[
    [76,-1,79,81,84,81,79,76],[77,81,84,-1,81,79,77,76],
    [76,79,84,86,84,79,76,-1],[74,79,83,86,83,79,74,71],
    [81,-1,84,88,86,84,81,79],[81,84,89,-1,88,84,81,77],
    [79,84,88,86,84,79,76,79],[83,86,79,-1,74,76,79,-1]
  ]:[
    [72,-1,76,79,76,-1,74,72],[71,-1,74,79,81,79,74,-1],
    [72,76,81,-1,79,76,72,-1],[69,-1,72,77,76,72,69,-1],
    [76,79,84,-1,79,76,74,72],[74,79,83,-1,81,79,74,-1],
    [76,81,84,81,79,-1,76,72],[77,76,72,-1,69,72,74,-1]
  ];
  for(let bar=0;bar<bars;bar++){
    const time=bar*4*beat,chord=chords[bar%4];
    for(const n of chord)note(time,beat*4.3,n+12,.055,'pad');
    for(let b=0;b<8;b++){
      const t=time+b*beat/2;
      note(t,beat*.42,chord[0]-12+(b===6?12:0),air?.17:.105,'bass');
      if(melody[bar][b]>=0)note(t,beat*(air?.6:.85),melody[bar][b],air?.12:.13,'lead');
      if(!air&&b%2===1)note(t,beat*.3,chord[(b>>1)%3]+12,.045,'lead');
      mix(t,.07,(s,u)=>random()*Math.exp(-u*6)*(air?.025:.013));
    }
    for(const b of [0,2])mix(time+b*beat,.24,(t,u)=>Math.sin(TAU*(49*t+7*(1-Math.exp(-t*28))))*Math.exp(-u*7)*(air?.32:.15));
    for(const b of [1,3])mix(time+b*beat,.14,(t,u)=>(random()*.65+Math.sin(TAU*180*t)*.25)*Math.exp(-u*6)*(air?.14:.045));
  }
  return encode(samples,.68,rate);
}
function assets(kind){
  const random=noise(41),out={};
  const effect=(name,length,fn,loop=false)=>{out[name+'.wav']=encode(wave(length,fn,loop));};
  out['bgm.wav']=music(kind);
  effect('shot',.10,(t)=>Math.sin(TAU*(880*t-2800*t*t))*Math.exp(-t*45)+random()*.14*Math.exp(-t*65));
  effect('missile',.65,(t)=>random()*.65*Math.sin(Math.PI*t/.65)*Math.exp(-t*1.6)+Math.sin(TAU*(280*t+180*t*t))*.2*Math.exp(-t*4));
  effect('hit',.12,(t)=>random()*Math.exp(-t*40)+Math.sin(TAU*190*t)*.35*Math.exp(-t*32));
  effect('explosion',.8,(t)=>(random()*.55+Math.sin(TAU*(65*t-18*t*t))*.7)*Math.exp(-t*5));
  effect('damage',.42,(t)=>Math.sin(TAU*([390,260,180][Math.min(2,Math.floor(t/.14))])*t)*Math.exp(-t*4)+random()*.16*Math.exp(-t*14));
  effect('impact',.42,(t)=>(random()*.5+Math.sin(TAU*85*t)*.6)*Math.exp(-t*12));
  effect('gear',.16,(t)=>random()*Math.exp(-t*55)*.7+Math.sin(TAU*([180,320][Math.min(1,Math.floor(t/.07))])*t)*Math.exp(-t*22)*.25);
  effect('handbrake',.19,(t)=>random()*(Math.exp(-t*45)+.5*Math.exp(-Math.max(0,t-.07)*60)*(t>.07?1:0)));
  effect('brake',1,(t)=>Math.sin(TAU*740*t+2*Math.sin(TAU*7*t))*.3+Math.sin(TAU*1120*t)*.1+Math.sin(TAU*1471*t)*.08+Math.sin(TAU*823*t)*.09+Math.sin(TAU*1967*t)*.08,true);
  effect('engine',1,(t)=>kind==='raiden'?
    Math.sin(TAU*72*t)*.38+Math.sin(TAU*144*t)*.15+Math.sin(TAU*216*t)*.08:
    (Math.sin(TAU*55*t)*.42+Math.sin(TAU*110*t)*.25+Math.sin(TAU*165*t)*.12)*(1+.15*Math.sin(TAU*11*t)),true);
  for(const [name,notes,duration]of [['start',[60,64,67,72],.72],['checkpoint',[72,76,79,84],.8],['success',[60,64,67,72,76,79],1.3],['fail',[67,63,60,55],1.1],['alert',[76,71],.28]]){
    effect(name,duration,(t)=>{const slice=duration/notes.length,n=Math.min(notes.length-1,Math.floor(t/slice)),local=t-n*slice;return (Math.sin(TAU*hz(notes[n])*local)+.22*Math.sin(TAU*hz(notes[n])*2*local))*Math.sin(Math.PI*local/slice)*.7;});
  }
  return out;
}
module.exports={assets,RATE};
