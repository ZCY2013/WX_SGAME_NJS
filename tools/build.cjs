const esbuild = require('esbuild');
const fs = require('node:fs');
const path = require('node:path');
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
console.log('Built 小小赛车手 for browser and WeChat');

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
