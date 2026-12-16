const fs = require('node:fs');
const path = require('node:path');
const esbuild = require('esbuild');
const root = path.resolve(__dirname, '..');
const upstream = path.join(root, 'web/cold-smoke');
const src = path.join(upstream, 'src');
const read = file => fs.readFileSync(file, 'utf8');

// Ship the upstream simulation, terrain, skier and WebGL renderer. The native
// session owns the display loop, menus and input. Use the procedural skier.
const files = fs.readdirSync(src).filter(name =>
  /^\d.*\.js$/.test(name) && (parseInt(name) < 19 || name === '90_render.js' || name === '99_main.js') &&
  !['08k_tripo.js', '18_sound.js', '18b_music.js'].includes(name)
).sort();
const engine = files.map(name => {
  let code = read(path.join(src, name));
  if (name === '99_main.js') {
    const end = code.indexOf('// ---- test API');
    if (end < 0) throw Error('Cold Smoke bootstrap changed: verify native entry');
    code = code.slice(0, end);
  }
  // The WebGL shaders accept expressions. Constant reversal is an optimisation
  // for simple literals on this backend. WeChat forbids runtime JS evaluation.
  if (name === '01_gfx.js') code = code.replace("Function('return (' + x + ')')()", 'Number(x)');
  if (name === '16_vista.js' || name === '16c_tianji_depth.js')
    code = code.replace(/'assets\//g, "'ski-scenery/").replace(/img\.natural(Width|Height)/g, (_, s) => 'img.' + s.toLowerCase());
  return code.replace(/\/\*native\{\*\/[\s\S]*?\/\*\}native\*\//g, '')
    .replace(/\/\*web\{\*\/[\s\S]*?\/\*\}web\*\//g, '');
}).join('\n');
if (/\b(?:Function|eval)\s*\(/.test(engine)) throw Error('Dynamic JavaScript in native ski engine');
const host = path.join(upstream, 'wechat');
// Only the marked CPU terrain code is needed in the worker, not the meshes or shaders.
const terrain = read(path.join(src, '04_terrain.js'));
const cpuSections = [...terrain.matchAll(/\/\*terrain-worker\{\*\/([\s\S]*?)\/\*\}terrain-worker\*\//g)];
if (cpuSections.length !== 3) throw Error('Check terrain worker sections before packaging');
const workerEngine = ['00_util.js', '00b_variants.js', '03_course.js'].map(name => read(path.join(src, name)))
  .concat(cpuSections.map(match => match[1])).join('\n');
const workerSource = read(path.join(host, 'terrain-worker.js')).replace('/*__TERRAIN_ENGINE__*/', () => workerEngine);
esbuild.buildSync({
  stdin: { contents: workerSource, resolveDir: host }, outfile: path.join(root, 'workers/ski-terrain.js'),
  bundle: true, format: 'iife', target: 'es2018', minify: true, charset: 'utf8',
});
const source = read(path.join(host, 'session.js')).replace('/*__ENGINE__*/', () => engine);
esbuild.buildSync({
  stdin: { contents: source, resolveDir: host, sourcefile: 'cold-smoke-native.js' },
  outfile: path.join(root, 'ski/game.js'), bundle: true, format: 'iife',
  target: 'es2018', minify: true, charset: 'utf8',
});
fs.copyFileSync(path.join(upstream, 'LICENSE'), path.join(root, 'ski/LICENSE.txt'));
const scenery = path.join(root, 'ski-scenery');
fs.mkdirSync(scenery, { recursive: true });
fs.writeFileSync(path.join(scenery, 'game.js'), '// Cold Smoke optional mountain scenery.\n');
for (const name of ['tianji_vista.jpg', 'tianji_depth.jpg', 'redrock_vista.jpg'])
  fs.copyFileSync(path.join(upstream, 'data', name), path.join(scenery, name));
