// Browser preview of the same WeChat game bundle, with real WebGL and audio.
window.GameGlobal = window;
(() => {
  let screen;
  const hooks = new Map(), fingers = new Map();
  const on = (name, fn) => { if (!hooks.has(name)) hooks.set(name, new Set()); hooks.get(name).add(fn); };
  const emit = (name, event) => { for (const fn of hooks.get(name) || []) fn(event); };
  const dimensions = () => ({ windowWidth: innerWidth, windowHeight: innerHeight, pixelRatio: devicePixelRatio || 1 });
  window.wx = {
    createCanvas() {
      const canvas = document.createElement('canvas');
      if (!screen) { screen = canvas; screen.id = 'game'; document.body.append(canvas); }
      return canvas;
    },
    createImage: () => new Image(),
    createWorker(path) {
      const thread = new Worker(new URL(path, document.baseURI));
      return {
        postMessage: msg => thread.postMessage(msg),
        onMessage: fn => { thread.onmessage = event => fn(event.data); },
        onProcessKilled: fn => { thread.onerror = fn; },
        terminate: () => thread.terminate(),
      };
    },
    base64ToArrayBuffer: value => Uint8Array.from(atob(value), c => c.charCodeAt(0)).buffer,
    createWebAudioContext: () => new AudioContext(),
    loadSubpackage({ name, success, fail }) {
      const script = document.createElement('script');
      script.src = name + '/game.js'; script.onload = success; script.onerror = fail;
      document.head.append(script);
    },
    getWindowInfo: dimensions,
    getSystemInfoSync: dimensions,
    getFileSystemManager: () => ({
      readFile({ filePath, success, fail }) {
        fetch(new URL(filePath, document.baseURI)).then(response => {
          if (!response.ok) throw Error('资源读取失败 ' + response.status);
          return response.arrayBuffer();
        }).then(data => success({ data }), fail);
      },
    }),
    createInnerAudioContext() {
      const audio = new Audio();
      return {
        get src() { return audio.src; }, set src(v) { audio.src = new URL('../' + v, location.href).href; },
        get loop() { return audio.loop; }, set loop(v) { audio.loop = v; },
        get volume() { return audio.volume; }, set volume(v) { audio.volume = v; },
        get playbackRate() { return audio.playbackRate; }, set playbackRate(v) { audio.playbackRate = v; },
        get currentTime() { return audio.currentTime; }, set currentTime(v) { audio.currentTime = v; },
        set autoplay(v) { audio.autoplay = v; },
        play() { audio.play().catch(error => { if (!['NotAllowedError', 'AbortError'].includes(error.name)) console.warn('音频播放失败', error.message); }); },
        pause() { audio.pause(); }, stop() { audio.pause(); audio.currentTime = 0; },
        destroy() { audio.pause(); audio.removeAttribute('src'); audio.load(); },
      };
    },
    getStorageSync: key => { const value = localStorage.getItem(key); return value ? JSON.parse(value) : null; },
    setStorageSync: (key, value) => localStorage.setItem(key, JSON.stringify(value)),
    vibrateShort() {},
    showToast: ({ title }) => console.info(title),
    showModal: ({ content }) => console.error(content),
  };
  for (const name of ['TouchStart', 'TouchMove', 'TouchEnd', 'TouchCancel', 'WindowResize', 'Hide', 'Show']) wx['on' + name] = fn => on(name, fn);
  for (const [eventName, type] of [['pointerdown', 'TouchStart'], ['pointermove', 'TouchMove'], ['pointerup', 'TouchEnd'], ['pointercancel', 'TouchCancel']]) {
    window.addEventListener(eventName, event => {
      if (!screen || (eventName === 'pointerdown' && event.target !== screen)) return;
      if (eventName !== 'pointerdown' && !fingers.has(event.pointerId)) return;
      const finger = { identifier: event.pointerId, clientX: event.clientX, clientY: event.clientY };
      if (eventName === 'pointerdown') screen.setPointerCapture(event.pointerId);
      if (eventName === 'pointerup' || eventName === 'pointercancel') fingers.delete(event.pointerId);
      else fingers.set(event.pointerId, finger);
      emit(type, { changedTouches: [finger], touches: [...fingers.values()] });
    });
  }
  const hide = () => { fingers.clear(); emit('Hide'); };
  document.addEventListener('visibilitychange', () => document.hidden ? hide() : emit('Show'));
  window.addEventListener('blur', hide);
  window.addEventListener('focus', () => emit('Show'));
  window.addEventListener('resize', () => emit('WindowResize', { ...dimensions(), size: dimensions() }));
})();
