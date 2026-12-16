const Par = { jobs: {} }, Gates = { enabled: true };
/*__TERRAIN_ENGINE__*/

// WeChat supplies worker. The local WebGL preview runs this same bundle in a browser worker.
const port = typeof worker !== 'undefined' ? worker : {
  onMessage(fn) { self.onmessage = event => fn(event.data); },
  postMessage(data) { self.postMessage(data, data.uploads?.map(u => u.buffer) || []); },
};
const uploads = [];
port.onMessage(msg => {
  try {
    if (msg.type === 'init') {
      Object.assign(Variants.val, msg.variants);
      Course.setSeed(msg.seed);
      Gates.enabled = msg.gates;
      Terrain.setSun(msg.az);
      const H = msg.heights.map(b => new Float32Array(b));
      if (H.some(h => h.length !== Terrain.N * Terrain.N)) throw Error('Incomplete terrain snapshot');
      Par.jobs.terrainSet({ H, cx: msg.cx, cz: msg.cz });
      Terrain.surfaceCache = new Array(16384);
      Terrain.recordStream(uploads);
      port.postMessage({ type: 'ready' });
      return;
    }
    uploads.length = 0;
    if (msg.type === 'align') {
      Terrain.alignStream(msg.x, msg.z);
      port.postMessage({ type: 'ready' });
      return;
    }
    Terrain.update(msg.x, msg.z);
    // Publish complete strips so the main thread can resume directly from any received frame.
    Terrain.flushStrips();
    port.postMessage({ type: 'frame', cx: Terrain.levels.map(l => l.cx), cz: Terrain.levels.map(l => l.cz), uploads });
  } catch (error) {
    port.postMessage({ type: 'failed', message: String(error.message || error) });
  }
});
