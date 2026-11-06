import {build} from 'esbuild';
import {spawnSync} from 'node:child_process';
import path from 'node:path';
await build({entryPoints:['src/footer.tsx'],bundle:true,format:'iife',target:['es2020'],outfile:'dist/murmuration-footer.js',minify:true,jsx:'automatic',define:{'process.env.NODE_ENV':'"production"'},legalComments:'eof'});
const cli=path.resolve('node_modules/@tailwindcss/cli/dist/index.mjs');
const result=spawnSync(process.execPath,[cli,'-i','src/styles/tailwind.css','-o','dist/tailwind-utilities.css','--minify'],{stdio:'inherit'});
if(result.status!==0)process.exit(result.status||1);
console.log('Built the locally bundled React footer and Tailwind utilities.');
