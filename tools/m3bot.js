/* Sugarlight fairness bot: plays each level greedily many times with unlimited moves and records
   how many moves it needed. node tools/m3bot.js <from> <to> <runs> [out.json] */
const M3 = require('../app/src/main/assets/www/js/m3core.js');
const [from, to, runs, out] = [+process.argv[2] || 1, +process.argv[3] || 20, +process.argv[4] || 3, process.argv[5]];
function play(L, seed) {
  const S = M3.spec(L); S.moves = 999;
  const B = M3.create(S, seed); let used = 0;
  while (!M3.won(B) && used < 150) {
    const mv = M3.validMoves(B); if (!mv.length) return 999;
    let best = null, bs = -1e9;
    for (const m of mv) { const C = M3.clone(B); M3.move(C, m[0], m[1]); const s = M3.evalBoard(B, C) + Math.random() * 0.01; if (s > bs) { bs = s; best = m; } }
    const r = M3.move(B, best[0], best[1]); if (!r.ok) return 998; used++;
  }
  return M3.won(B) ? used : 999;
}
const res = {}; const t0 = Date.now();
for (let L = from; L <= to; L++) {
  const a = []; for (let i = 0; i < runs; i++) a.push(play(L, L * 1000 + i * 77 + 5));
  a.sort((x, y) => x - y); res[L] = a;
  if (!out) console.log(L, M3.spec(L).goal.t, a.join(' '));
}
if (out) require('fs').writeFileSync(out, JSON.stringify(res));
console.error('done', from, to, ((Date.now() - t0) / 1000).toFixed(1) + 's');
