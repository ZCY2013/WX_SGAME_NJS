import Main from './main';
import { PIXEL_RATIO } from './render';

GameGlobal.race = { createSession };
function createSession(renderer) {
  const game = new Main({ manual: true, renderer, audioBase: 'race/' });
  const touchMethods = { TouchStart: 'touchStart', TouchMove: 'touchMove', TouchEnd: 'touchEnd', TouchCancel: 'touchEnd' };
  return {
    kind: 'race', game,
    shouldRender(time) {
      if (game.shouldRender()) return true;
      // Keep the race clock anchored to the last tick while the menu is idle.
      game.last = time;
      return false;
    },
    frame(time) { game.loop(time); },
    touch(type, event) { game[touchMethods[type]](event, type === 'TouchCancel'); },
    hide() { game.hidden = true; game.clearControls(); game.music.stop(); },
    show() { game.hidden = false; game.last = 0; if (game.state === 'race') game.music.start(); },
    resize(w, h) {
      renderer.setPixelRatio(PIXEL_RATIO);
      game.resize(w, h);
    },
    get state() { return { mode: game.state, progress: game.progress, elapsed: game.elapsed }; },
  };
}
