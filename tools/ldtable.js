const fs = require('fs'); const res = {}; for (const f of process.argv.slice(2)) Object.assign(res, JSON.parse(fs.readFileSync(f)));
const T = {}, zero = [];
for (const L in res) { const m = res[L]; if (!m) zero.push(L); T[L] = +Math.max(0.3, Math.min(1.8, (m || 0.35) * 0.85)).toFixed(3); }
fs.writeFileSync('app/src/main/assets/www/js/ldmult.js', 'window.LDMULT=' + JSON.stringify(T) + ';\n');
const v = Object.values(T); console.log('levels', v.length, 'unbeatable-at-min', zero.length, zero.slice(0, 30).join(','), 'mult min', Math.min(...v), 'max', Math.max(...v));
const buckets = {}; for (const L in T) { const b = Math.floor((L - 1) / 100); (buckets[b] = buckets[b] || []).push(T[L]); }
console.log(Object.keys(buckets).map(b => b + ':' + (buckets[b].reduce((a, c) => a + c) / buckets[b].length).toFixed(2)).join(' '));
