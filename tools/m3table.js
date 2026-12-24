/* turn bot results into the moves table the game ships with */
const fs = require('fs'), M3 = require('../app/src/main/assets/www/js/m3core.js');
const res = {}; for (const f of process.argv.slice(2)) Object.assign(res, JSON.parse(fs.readFileSync(f)));
const T = {}; let bad = [];
for (const L in res) {
  const a = res[L], ok = a.filter(x => x < 900);
  if (ok.length < a.length * 0.7) bad.push(L);
  const q = ok.length ? ok[Math.min(ok.length - 1, Math.floor(ok.length * 0.75))] : 40;
  const tier = Math.min(1, L / 600), slack = 1.5 - 0.3 * tier;
  T[L] = Math.max(12, Math.min(40, Math.ceil(q * slack + 2)));
}
fs.writeFileSync('app/src/main/assets/www/js/m3moves.js', 'window.M3MOVES=' + JSON.stringify(T) + ';\n');
console.log('levels', Object.keys(T).length, 'bot-hard levels', bad.length, bad.slice(0, 40).join(','));
const v = Object.values(T); console.log('moves min', Math.min(...v), 'max', Math.max(...v), 'avg', (v.reduce((a, b) => a + b) / v.length).toFixed(1));
