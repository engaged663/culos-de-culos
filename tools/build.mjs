import { build } from 'esbuild'; import fs from 'node:fs';
const o = 'dist'; fs.mkdirSync(o + '/fonts', { recursive: true });
await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'esm', target: 'es2022', outfile: o + '/main.js', legalComments: 'none' });
fs.copyFileSync('src/index.html', o + '/index.html'); fs.copyFileSync('src/main.css', o + '/main.css'); fs.writeFileSync(o + '/.nojekyll', '');
fs.copyFileSync('node_modules/@fontsource/lilita-one/files/lilita-one-latin-400-normal.woff2', o + '/fonts/lilita.woff2'); fs.copyFileSync('node_modules/@fontsource-variable/nunito/files/nunito-latin-wght-normal.woff2', o + '/fonts/nunito.woff2');
const v = Date.now().toString(36); fs.writeFileSync(o + '/index.html', fs.readFileSync(o + '/index.html', 'utf8').replace('main.css"', `main.css?${v}"`).replace('main.js"', `main.js?${v}"`)); fs.writeFileSync(o + '/sw.js', fs.readFileSync('src/sw.js', 'utf8').replace('__V__', v).replace('__FILES__', JSON.stringify(['./', `main.css?${v}`, `main.js?${v}`, 'fonts/lilita.woff2', 'fonts/nunito.woff2']))); console.log('listo', (fs.statSync(o + '/main.js').size / 1024 | 0) + ' KB');
