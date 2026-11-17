const esbuild = require('esbuild');
const fs = require('node:fs');
const path = require('node:path');
require('../cloud-games/WX_SGAME_NJS/tools/build-wechat.cjs');
const cloudRoot = path.join(__dirname, '../cloud-games/WX_SGAME_NJS');
const cloudAudio = path.join(__dirname, '../audio/cloud');
fs.mkdirSync(cloudAudio, { recursive: true });
for (const [folder,kind] of [['raiden-3d','raiden'],['terrain-drive','terrain']]) {
  const dest=path.join(cloudAudio,kind);fs.mkdirSync(dest,{recursive:true});
  for(const file of fs.readdirSync(path.join(cloudRoot,folder,'wechat/audio'))) {
    fs.copyFileSync(path.join(cloudRoot,folder,'wechat/audio',file),path.join(dest,file));
  }
}
esbuild.buildSync({
  stdin: { contents: "import Main from './js/main'; GameGlobal.raceGame = new Main();", resolveDir: path.join(__dirname, '..') },
  outfile: path.join(__dirname, '../web/race.js'), bundle: true, format: 'iife', platform: 'browser', target: 'es2018', minify: true, legalComments: 'eof',
});

esbuild.buildSync({
  entryPoints: [path.join(__dirname, '../js/entry.js')],
  outfile: path.join(__dirname, '../game.js'),
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: 'es2018',
  minify: true,
  legalComments: 'eof',
});
fs.copyFileSync(
  path.join(__dirname, '../node_modules/three/LICENSE'),
  path.join(__dirname, '../THREE-LICENSE.txt')
);
fs.copyFileSync(
  path.join(__dirname, '../node_modules/cannon-es/LICENSE'),
  path.join(__dirname, '../CANNON-LICENSE.txt')
);
fs.copyFileSync(path.join(cloudRoot, 'LICENSE'), path.join(__dirname, '../CLOUD-GAMES-LICENSE.txt'));
console.log('Built three-game hub, browser games and standalone WeChat games with Three.js r162');

// Use a decimal 4 MB budget, which also fits within 4 MiB. Count raw files
// conservatively; the Developer Tools' final upload size can differ.
const projectRoot = path.join(__dirname, '..');
const { packOptions } = JSON.parse(fs.readFileSync(path.join(projectRoot, 'project.config.json'), 'utf8'));
function packageBytes(relative = '') {
  let total = 0;
  for (const entry of fs.readdirSync(path.join(projectRoot, relative), { withFileTypes: true })) {
    const file = relative ? relative + '/' + entry.name : entry.name;
    if (packOptions.ignore.some(rule => rule.value === file && rule.type === (entry.isDirectory() ? 'folder' : 'file'))) continue;
    total += entry.isDirectory() ? packageBytes(file) : fs.statSync(path.join(projectRoot, file)).size;
  }
  return total;
}
const packageSize = packageBytes(), packageLimit = 4_000_000;
console.log(`Configured package: ${packageSize} / ${packageLimit} bytes (${(packageSize / 1e6).toFixed(2)} MB, uncompressed)`);
if (packageSize >= packageLimit) throw new Error('Configured game package must stay below 4 MB. Reduce bundled resources before uploading.');
