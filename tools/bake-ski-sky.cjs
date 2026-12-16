// Regenerate the two static RGBA fields used by the native sky, using the original shaders.
const fs = require('node:fs');
const path = require('node:path');
const { gzipSync, gunzipSync } = require('node:zlib');
const assert = require('node:assert/strict');
const { chromium } = require('playwright-core');
const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, 'web/cold-smoke/src', name), 'utf8');
async function main() {
  const browser = await chromium.launch({
    executablePath: process.env.GAME_BROWSER || path.join(process.env['ProgramFiles(x86)'], 'Microsoft/Edge/Application/msedge.exe'),
    args: ['--enable-gpu', '--use-angle=d3d11', '--ignore-gpu-blocklist'],
  });
  try {
    const page = await browser.newPage();
    page.on('pageerror', error => console.error(error.message));
    const noise = read('04_terrain.js').split('Par.jobs.')[0];
    function bake() {
      const gfx = createGL(document.createElement('canvas')), gl = gfx.gl;
      makeNoiseTextures(gfx); Nebula.init(gfx, 512); Nebula.bake();
      return [Nebula.texA, Nebula.texB].map(tex => {
        const target = gfx.target({ color: tex });
        gl.bindFramebuffer(gl.FRAMEBUFFER, target.fb);
        const bytes = new Uint8Array(tex.w * tex.h * 4);
        gl.readPixels(0, 0, tex.w, tex.h, gl.RGBA, gl.UNSIGNED_BYTE, bytes);
        if (gl.getError() !== gl.NO_ERROR || !bytes.some(Boolean)) throw Error('Sky readback failed');
        let binary = '';
        for (let i = 0; i < bytes.length; i += 8192) binary += String.fromCharCode(...bytes.subarray(i, i + 8192));
        return { width: tex.w, base64: btoa(binary) };
      });
    }
    await page.addScriptTag({ content: [read('00_util.js'), read('01_gfx.js'), read('02_shaderlib.js'), noise, read('12_nebula.js'), 'window.bakeSky = ' + bake.toString()].join('\n') });
    const fields = await page.evaluate(() => window.bakeSky());
    const encoded = [];
    for (const field of fields) {
      const rgba = Buffer.from(field.base64, 'base64'), pixels = rgba.length / 4;
      const delta = Buffer.alloc(rgba.length);
      for (let i = 0; i < pixels; i++) for (let channel = 0; channel < 4; channel++) {
        const j = i * 4 + channel;
        delta[channel * pixels + i] = rgba[j] - (i % field.width ? rgba[j - 4] : 0);
      }
      encoded.push(delta);
    }
    const data = Buffer.concat(encoded), gzip = gzipSync(data, { level: 9, memLevel: 7 });
    assert(gunzipSync(gzip).equals(data));
    fs.writeFileSync(path.join(root, 'ski/sky-fields.bin'), gzip);
    console.log(data.length, 'RGBA bytes packed into', gzip.length, 'bytes');
  } finally { await browser.close(); }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
