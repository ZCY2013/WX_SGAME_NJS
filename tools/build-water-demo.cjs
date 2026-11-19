const path=require('node:path');
require('esbuild').buildSync({entryPoints:[path.join(__dirname,'../web/water-demo/main.js')],
  outfile:path.join(__dirname,'../web/water-demo/demo.js'),bundle:true,format:'iife',platform:'browser',
  target:'es2018',minify:true,legalComments:'eof'});
console.log('Boat and gentle wind preview: http://127.0.0.1:8080/web/water-demo/');
