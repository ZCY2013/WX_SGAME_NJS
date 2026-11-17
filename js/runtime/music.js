let instance;

/**
 * 统一的音效管理器
 */
export default class Music {
  bgmAudio = wx.createInnerAudioContext();
  shootAudio = wx.createInnerAudioContext();
  boomAudio = wx.createInnerAudioContext();

  constructor() {
    if (instance) return instance;

    instance = this;

    this.bgmAudio.loop = true; // 背景音乐循环播放
    this.bgmAudio.autoplay = false;
    this.bgmAudio.volume = 0.35;
    this.bgmAudio.src = 'audio/bgm.mp3';
    this.shootAudio.volume = 0.55;
    this.shootAudio.src = 'audio/bullet.mp3';
    this.boomAudio.volume = 0.25;
    this.boomAudio.src = 'audio/boom.mp3';
  }

  start() {
    this.bgmAudio.play();
  }

  stop() {
    this.bgmAudio.pause();
  }

  playCue() {
    this.shootAudio.currentTime = 0;
    this.shootAudio.play();
  }

  playImpact() {
    this.boomAudio.currentTime = 0;
    this.boomAudio.play();
  }
}
