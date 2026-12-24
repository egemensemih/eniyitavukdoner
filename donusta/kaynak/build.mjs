import { build } from 'esbuild'; import fs from 'fs'; import { execFileSync } from 'child_process'; import crypto from 'crypto';
const D = 'dist'; fs.mkdirSync(D + '/f', { recursive: true });
await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'iife', target: ['es2020', 'safari15'], outfile: D + '/oyun.js', legalComments: 'none' });
const v = crypto.createHash('md5').update(fs.readFileSync(D + '/oyun.js')).update(fs.readFileSync('src/stil.css')).digest('hex').slice(0, 8);
fs.writeFileSync(D + '/index.html', fs.readFileSync('src/index.html', 'utf8').replaceAll('__V__', v)); fs.copyFileSync('src/stil.css', D + '/stil.css');
for (const w of [600, 800, 900]) if (!fs.existsSync(`${D}/f/${w}.woff2`)) fs.copyFileSync(`fonts/${w}.woff2`, `${D}/f/${w}.woff2`);
fs.cpSync('stk', D + '/m', { recursive: true });
fs.writeFileSync(D + '/manifest.json', JSON.stringify({ name: 'Dön Usta', short_name: 'Dön Usta', lang: 'tr', start_url: './', display: 'fullscreen', background_color: '#2742c4', theme_color: '#bfe6fb', icons: [{ src: 'ikon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'ikon-1024.png', sizes: '1024x1024', type: 'image/png' }] }));
console.log(v, (fs.statSync(D + '/oyun.js').size / 1024 | 0) + ' KB');
