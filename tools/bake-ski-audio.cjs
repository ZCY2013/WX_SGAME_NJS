// Rebuild the WeChat sound assets from the original Cold Smoke synthesizer.
// The packaged game only plays these files. Edge is needed for this tool.
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright-core');
const root = path.resolve(__dirname, '..');
const rate = 22050;

async function bake() {
  const browser = await chromium.launch({ executablePath: process.env.GAME_BROWSER ||
    path.join(process.env['ProgramFiles(x86)'], 'Microsoft/Edge/Application/msedge.exe') });
  try {
    const page = await browser.newPage();
    for (const name of ['00_util.js', '18_sound.js', '18b_music.js'])
      await page.addScriptTag({ path: path.join(root, 'web/cold-smoke/src', name) });
    for (const name of ['glide', 'land']) {
      const base64 = await page.evaluate(async ({ name, rate }) => {
        const loop = name === 'glide', length = (loop ? 18 : 1) * rate;
        const off = new OfflineAudioContext(2, length, rate);
        const rig = Sound.build(off, { music: loop, solo: loop ? undefined : 'fx' });
        rig.fade(0.7, 0, 0.005);
        if (loop) {
          for (let i = 0; i < 18 * 30; i++) {
            const t = i / 30, lean = Math.sin(t * 0.8) * 0.22;
            rig.update({ run: true, contact: true, speed: 16, wind: 16, lat: lean, lean,
              load: 1, skid: 0.08, powder: 0.4, I: 0.1, tuck: 0, forest: 0.3,
              ridge: 0.25, slope: 0.32, sun: 0.35, kind: 'bowl' }, t + 0.01);
          }
        } else rig.land(4, 0.02);
        const audio = await off.startRendering(), left = audio.getChannelData(0), right = audio.getChannelData(1);
        const mono = i => (left[i] + right[i]) / 2;
        const overlap = loop ? rate : 0, pcm = new Uint8Array((length - overlap) * 2);
        const view = new DataView(pcm.buffer);
        let peak = 0;
        for (let i = 0; i < length - overlap; i++) {
          const j = i + overlap, mix = Math.max(0, j - (length - overlap)) / (overlap || 1);
          const s = mix ? mono(j) * (1 - mix) + mono(j - length + overlap) * mix : mono(j);
          peak = Math.max(peak, Math.abs(s));
          view.setInt16(i * 2, Math.round(Math.max(-1, Math.min(1, s)) * 32767), true);
        }
        if (!(peak > 0.005)) throw Error('Empty render: ' + name);
        let binary = '';
        for (let i = 0; i < pcm.length; i += 8192) binary += String.fromCharCode(...pcm.subarray(i, i + 8192));
        return btoa(binary);
      }, { name, rate });
      const samples = Buffer.from(base64, 'base64'), header = Buffer.alloc(44);
      header.write('RIFF'); header.writeUInt32LE(samples.length + 36, 4); header.write('WAVEfmt ', 8);
      header.writeUInt32LE(16, 16); header.writeUInt16LE(1, 20); header.writeUInt16LE(1, 22);
      header.writeUInt32LE(rate, 24); header.writeUInt32LE(rate * 2, 28);
      header.writeUInt16LE(2, 32); header.writeUInt16LE(16, 34); header.write('data', 36);
      header.writeUInt32LE(samples.length, 40);
      fs.writeFileSync(path.join(root, 'ski', name + '.wav'), Buffer.concat([header, samples]));
    }
  } finally { await browser.close(); }
}
bake().catch(error => { console.error(error); process.exitCode = 1; });
