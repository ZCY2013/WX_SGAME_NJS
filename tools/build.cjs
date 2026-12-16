const esbuild = require('esbuild');
const fs = require('node:fs');
const path = require('node:path');
require('./build-ski.cjs');
esbuild.buildSync({
  stdin: { contents: "import Main from './js/main'; GameGlobal.raceGame = new Main();", resolveDir: path.join(__dirname, '..') },
  outfile: path.join(__dirname, '../web/race.js'), bundle: true, format: 'iife', platform: 'browser', target: 'es2018', minify: true, charset: 'utf8', legalComments: 'eof',
});

function buildNativeLobby() {
  return esbuild.build({
    entryPoints: [path.join(__dirname, '../js/entry.js')],
    outfile: path.join(__dirname, '../game.js'),
    bundle: true, format: 'iife', platform: 'browser', target: 'es2018',
    minify: true, charset: 'utf8', legalComments: 'eof',
    plugins: [{
      name: 'wechat-three-texture-upload',
      setup(build) {
        build.onLoad({ filter: /[\\/]three\.module\.js$/ }, ({ path: file }) => {
          // WeChat handles image decoding itself. Omit the browser-only unpack
          // setting for both 2D and cube textures, before the native bundle is minified.
          const source = fs.readFileSync(file, 'utf8');
          const call = '_gl.pixelStorei( _gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, unpackConversion );';
          const conversion = /const workingPrimaries = [^;]+;\s+const texturePrimaries = [^;]+;\s+const unpackConversion = [^;]+;/g;
          // Some native game canvases expose the WebGL2 API without a browser constructor.
          const browserCheck = "typeof WebGL2RenderingContext !== 'undefined' && gl.constructor.name === 'WebGL2RenderingContext'";
          if (!source.includes(browserCheck)) throw Error('Review Three.js WebGL2 capability detection');
          const contents = source.replace(browserCheck, "typeof gl.texStorage2D === 'function' && typeof gl.createVertexArray === 'function'")
            .replace(conversion, '').split(call).join('');
          if (/UNPACK_COLORSPACE_CONVERSION_WEBGL|\bunpackConversion\b/.test(contents)) {
            throw new Error('Review the WeChat texture upload adaptation for this Three.js version.');
          }
          return { contents, loader: 'js' };
        });
      },
    }],
  });
}
fs.copyFileSync(
  path.join(__dirname, '../node_modules/three/LICENSE'),
  path.join(__dirname, '../THREE-LICENSE.txt')
);
fs.copyFileSync(
  path.join(__dirname, '../node_modules/cannon-es/LICENSE'),
  path.join(__dirname, '../CANNON-LICENSE.txt')
);

// Use a decimal 4 MB budget, which also fits within 4 MiB. Count raw files
// conservatively; the Developer Tools' final upload size can differ.
const projectRoot = path.join(__dirname, '..');
const { packOptions } = JSON.parse(fs.readFileSync(path.join(projectRoot, 'project.config.json'), 'utf8'));
const subRoots = JSON.parse(fs.readFileSync(path.join(projectRoot, 'game.json'), 'utf8')).subpackages.map(p => p.root);
function packageBytes(relative = '') {
  let total = 0;
  for (const entry of fs.readdirSync(path.join(projectRoot, relative), { withFileTypes: true })) {
    const file = relative ? relative + '/' + entry.name : entry.name;
    if (!relative && subRoots.includes(file)) continue;
    if (packOptions.ignore.some(rule => rule.value === file && rule.type === (entry.isDirectory() ? 'folder' : 'file'))) continue;
    total += entry.isDirectory() ? packageBytes(file) : fs.statSync(path.join(projectRoot, file)).size;
  }
  return total;
}
function checkPackageSizes() {
  const packageSize = packageBytes(), packageLimit = 4_000_000;
  console.log(`Configured package: ${packageSize} / ${packageLimit} bytes (${(packageSize / 1e6).toFixed(2)} MB, uncompressed)`);
  if (packageSize >= packageLimit) throw new Error('Configured game package must stay below 4 MB. Reduce bundled resources before uploading.');
  let totalBytes = packageSize;
  for (const root of subRoots) {
    const size = packageBytes(root);
    totalBytes += size;
    console.log(root, size, 'bytes');
    if (size >= packageLimit) throw new Error(root + ' exceeds the package budget');
  }
  console.log('Main and all subpackages:', totalBytes, 'bytes');
  if (totalBytes >= 30_000_000) throw new Error('Configured game exceeds 30 MB total budget');
}

buildNativeLobby().then(() => require('./build-vehicles.cjs')(projectRoot)).then(checkPackageSizes).catch(error => {
  console.error(error);
  process.exitCode = 1;
});
