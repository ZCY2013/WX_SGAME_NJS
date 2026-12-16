// From the repository root: node web/slide-demo/build.cjs
const fs = require('node:fs')
const path = require('node:path')
const { buildSync } = require('esbuild')
const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8')
const script = buildSync({
  entryPoints: [path.join(__dirname, 'story.js')],
  bundle: true, write: false, minify: true, target: 'es2019', legalComments: 'inline'
}).outputFiles[0].text
const html = read('page.html').replace('<!-- scene -->', () =>
  '<script>/*\n' + read('../../THREE-LICENSE.txt') + '\n*/\n' + script + '</script>')
fs.writeFileSync(path.join(__dirname, 'index.html'), html)
