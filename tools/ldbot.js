/* Lanternfield fairness: for each level find the strongest wave multiplier the bot still beats
   (3 seeds, all must win), then ship 85% of it. node tools/ldbot.js from to out.json */
const LD = require('../app/src/main/assets/www/js/ldcore.js');
const [from, to, out] = [+process.argv[2], +process.argv[3], process.argv[4]];
const res = {};
function ok(L, m) { const T = {}; T[L] = m; const S = LD.spec(L, T); for (const sd of [1, 2, 3]) if (!LD.simulate(S, sd).win) return false; return true; }
for (let L = from; L <= to; L++) {
  let lo = 0.25, hi = 3.0;
  if (!ok(L, lo)) { res[L] = 0; continue; }
  for (let i = 0; i < 7; i++) { const mid = (lo + hi) / 2; if (ok(L, mid)) lo = mid; else hi = mid; }
  res[L] = +lo.toFixed(3);
}
require('fs').writeFileSync(out, JSON.stringify(res));
console.error('done', from, to);
