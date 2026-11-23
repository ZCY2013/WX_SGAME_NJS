const path=require('node:path');
require('esbuild').buildSync({entryPoints:[path.join(__dirname,'../web/flight-demo/main.js')],
  outfile:path.join(__dirname,'../web/flight-demo/demo.js'),bundle:true,format:'iife',platform:'browser',
  target:'es2018',minify:true,legalComments:'eof'});
console.log('Flight demo: http://127.0.0.1:8080/web/flight-demo/');
