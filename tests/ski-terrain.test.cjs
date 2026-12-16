const assert = require('node:assert/strict');

// Run the packaged worker with a synchronous WeChat message port.
let receive, response;
global.worker = {
  onMessage(fn) { receive = fn; },
  postMessage(msg) { response = structuredClone(msg); },
};
require('../workers/ski-terrain.js');
delete global.worker;
function request(message) {
  response = null;
  receive(structuredClone(message));
  assert(response && response.type !== 'failed', response?.message);
  return response;
}

for (const seed of [261111, 261126, 261127]) {
  const init = {
    type: 'init', seed, gates: true, az: 0.24, variants: {},
    cx: Array(8).fill(0), cz: Array(8).fill(-24),
    heights: Array.from({ length: 8 }, () => new Float32Array(256 * 256).buffer),
  };
  function recover(type) {
    assert.equal(request(init).type, 'ready');
    // The last step completed on the worker while the display was catching up.
    request({ type: 'step', x: 0, z: -1 });
    const end = request({ type, x: 14.4, z: -51.6 });
    if (type === 'align') assert.deepEqual(end, { type: 'ready' });
    const next = request({ type: 'step', x: 15.4, z: -52.6 });
    assert(next.uploads.length);
    return next;
  }
  // The next visible strip must be byte-identical even though the worker
  // skipped generating the intermediate GPU uploads.
  assert.deepEqual(recover('align'), recover('step'));
}
console.log('PASS terrain worker resumes with identical texture updates on all three mountains');
