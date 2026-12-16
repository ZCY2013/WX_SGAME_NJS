const fs = require('node:fs');
const path = require('node:path');
const esbuild = require('esbuild');

// Resolve the same classes and canvases the main package has already created.
// Addons (e.g. RoundedBoxGeometry) still resolve normally and live in the game.
const sharedGraphics = {
  name: 'wechat-shared-graphics',
  setup(build) {
    build.onResolve({ filter: /^(three|\.\/render)$/ }, ({ path: name }) => ({
      path: name === 'three' ? 'three' : 'render', namespace: 'lobby',
    }));
    build.onLoad({ filter: /.*/, namespace: 'lobby' }, ({ path: name }) => ({
      contents: 'module.exports = GameGlobal.vehiclePlatform.' + name,
    }));
  },
};

module.exports = async function buildVehiclePackages(root, modes = ['race', 'cargo', 'parking', 'arena']) {
  const common = ['reverse', 'bump', 'checkpoint', 'clear', 'fail'];
  const effects = { cargo: [...common, 'glass'], parking: common, arena: [...common, 'boost', 'terrain'] };
  for (const mode of modes) {
    const entry = mode === 'race' ? { entryPoints: [path.join(root, 'js/race-session.js')] } : {
      stdin: {
        contents: `import DrivingSession from './js/driving-session';
          import { ${mode}Game } from './js/driving-world';
          GameGlobal.${mode} = { createSession(renderer) { return new DrivingSession('${mode}', ${mode}Game, renderer); } };`,
        resolveDir: root, sourcefile: mode + '-entry.js',
      },
    };
    await esbuild.build({
      ...entry, outfile: path.join(root, mode, 'game.js'), plugins: [sharedGraphics],
      bundle: true, format: 'iife', target: 'es2018', minify: true, charset: 'utf8', legalComments: 'eof',
    });
    const audio = mode === 'race' ? 'audio' : 'audio/driving';
    const files = mode === 'race' ? ['bgm.mp3', 'bullet.mp3', 'boom.mp3', 'rail.wav']
      : [mode + '-bgm.mp3', ...effects[mode].map(name => name + '.wav')];
    fs.mkdirSync(path.join(root, mode, audio), { recursive: true });
    for (const file of files) fs.copyFileSync(path.join(root, audio, file), path.join(root, mode, audio, file));
  }
};
