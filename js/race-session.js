import Main from './main';
import { PIXEL_RATIO } from './render';

GameGlobal.race = { createSession };
function createSession(renderer) {
  const game = new Main({ manual: true, renderer, audioBase: 'race/' });
  const touchMethods = { TouchStart: 'touchStart', TouchMove: 'touchMove', TouchEnd: 'touchEnd', TouchCancel: 'touchEnd' };
  return {
    kind: 'race', game,
    frame(time) { game.loop(time); },
    touch(type, event) { game[touchMethods[type]](event); },
    hide() { game.hidden = true; game.steer = game.gas = game.brake = null; game.music.stop(); },
    show() { game.hidden = false; game.last = 0; if (game.state === 'race') game.music.start(); },
    resize(w, h) {
      renderer.setPixelRatio(PIXEL_RATIO);
      game.scene.resize(w, h);
      game.steer = game.gas = game.brake = null;
    },
    get state() { return { mode: game.state, progress: game.progress, elapsed: game.elapsed }; },
  };
}
