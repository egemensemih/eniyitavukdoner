// Yıldız eşiklerini ölçüp src/hedef.json dosyasına yazar
import { build } from 'esbuild'; import fs from 'fs';
await build({ entryPoints: ['src/modes.js'], bundle: true, format: 'esm', outfile: '/tmp/m/modes.mjs', logLevel: 'error' }); const M = await import('/tmp/m/modes.mjs?' + Date.now());
const t = Date.now(), v = M.LEVELS.map(r => M.measure(r, 5)); fs.writeFileSync('src/hedef.json', JSON.stringify(v)); M.LEVELS.forEach((r, i) => console.log(String(i + 1).padStart(2), M.KUSAK[r.kusak].ad.padEnd(8), r.ad.padEnd(22), r.k.padEnd(6), v[i], M.stars3(r.k, v[i]).join('/')));
console.log('süre', Date.now() - t); console.log('dayan', M.measure(M.ENDLESS.seed ? M.ENDLESS : { ...M.ENDLESS, seed: 5 }, 5)); for (let d = 1; d < 13; d++) { const r = M.daily('2027-01-' + String(d).padStart(2, '0')), a = Date.now(), n = M.measure(r, 1); console.log(r.gun, r.k, r.etki.map(i => M.ETKI[i].ad).join(' + '), n, Date.now() - a + 'ms'); }
