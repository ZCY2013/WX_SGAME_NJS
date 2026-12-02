let instance;

const tracks = {
  race: ['audio/bgm.mp3', 0.35],
  cargo: ['audio/driving/cargo-bgm.mp3', 0.36],
  parking: ['audio/driving/parking-bgm.mp3', 0.32],
  arena: ['audio/driving/arena-bgm.mp3', 0.33],
};

const effects = {
  cue: ['audio/bullet.mp3', 0.55],
  impact: ['audio/boom.mp3', 0.25],
  rail: ['audio/rail.wav', 0.42],
  checkpoint: ['audio/driving/checkpoint.wav', 0.52],
  glass: ['audio/driving/glass.wav', 0.54],
  reverse: ['audio/driving/reverse.wav', 0.30],
  bump: ['audio/driving/bump.wav', 0.62, 160],
  boost: ['audio/driving/boost.wav', 0.52],
  terrain: ['audio/driving/terrain.wav', 0.45],
  clear: ['audio/driving/clear.wav', 0.60],
  fail: ['audio/driving/fail.wav', 0.54],
};

export default class Music {
  constructor(base = '') {
    if (instance) return instance;
    this.base = base;
    this.bgmAudio = wx.createInnerAudioContext();
    this.bgmAudio.loop = true;
    this.channels = [];
    this.nextChannel = 0;
    this.lastPlayed = new Map();
    this.playing = false;
    this.bgmAudio.onError?.(() => { this.playing = false; });
    instance = this;
  }

  start(mode = 'race') {
    if (this.mode === mode && this.playing) return;
    if (this.mode !== mode) {
      if (this.mode) this.bgmAudio.stop();
      const [src, volume] = tracks[mode];
      this.bgmAudio.src = this.base + src;
      this.bgmAudio.volume = volume;
      this.mode = mode;
    }
    this.playing = true;
    this.bgmAudio.play();
  }

  stop() {
    if (this.playing) this.bgmAudio.pause();
    this.playing = false;
    for (const { audio } of this.channels) audio.stop();
  }

  play(name) {
    const [src, volume, cooldown = 0] = effects[name];
    const now = Date.now();
    if (cooldown && now - (this.lastPlayed.get(name) ?? -Infinity) < cooldown) return;
    this.lastPlayed.set(name, now);
    let channel = this.channels[this.nextChannel];
    if (channel) {
      channel.audio.stop();
    } else {
      channel = { audio: wx.createInnerAudioContext() };
      this.channels[this.nextChannel] = channel;
    }
    this.nextChannel = (this.nextChannel + 1) % 3;
    if (channel.src !== src) {
      channel.audio.src = this.base + src;
      channel.src = src;
    }
    channel.audio.volume = volume;
    channel.audio.play();
  }

  playCue() { this.play('cue'); }
  playImpact() { this.play('impact'); }
  playRail() { this.play('rail'); }
}
