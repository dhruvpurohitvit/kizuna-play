/* "Right now": learns on this phone what you tend to open at this time of day, and offers one thing with the reason.
   A small softmax model with one weight per clue. It trains on every open. It also scores itself against the plain
   "most played" list on your own history, and stays silent unless it is doing better. Nothing leaves the phone. */
window.NOW = (function () {
  var F = 5, START = [0.75, 0.9, 0.35, 0.45, 0.4], MIN = 14;
  function bucket(t) { var h = new Date(t).getHours(); return h < 5 ? 3 : h < 12 ? 0 : h < 17 ? 1 : h < 22 ? 2 : 3; }
  function wknd(t) { var d = new Date(t).getDay(); return d === 0 || d === 6 ? 1 : 0; }
  function fresh() { return { w: START.slice(), g: {}, last: '', lt: 0, n: 0, hit: 0, base: 0, log: [] }; }
  /* clues for one game: how often lately, at this hour, on this kind of day, after the last game, how recently */
  function feat(m, id, t) {
    var x = m.g[id]; if (!x) return null; var b = bucket(t), w = wknd(t), age = Math.max(0, (t - x.t) / 864e5), dec = Math.pow(0.5, age / 21), tot = 0, tb = 0, tw = 0, k; for (k in m.g) { tot += m.g[k].c; tb += m.g[k].h[b]; tw += m.g[k].k[w]; }
    var p = (x.c * dec + 0.3) / (tot + 1), ph = (x.h[b] + 0.5 * x.c / (tot || 1)) / (tb + 0.5), pw = (x.k[w] + 0.5 * x.c / (tot || 1)) / (tw + 0.5), pr = x.c / (tot || 1);
    var L = m.last && t - m.lt < 36e5 * 3 && x.a[m.last] || 0, sum = 0; if (m.last) for (k in m.g) sum += m.g[k].a[m.last] || 0;
    return [Math.log(p), Math.log((ph + 0.02) / (pr + 0.02)), Math.log((pw + 0.02) / (pr + 0.02)), sum > 2 && t - m.lt < 36e5 * 3 ? Math.log(((L + 0.5 * pr) / (sum + 0.5) + 0.02) / (pr + 0.02)) : 0, id === m.last && t - m.lt < 36e5 ? -1 : Math.exp(-age / 4)];
  }
  function rank(m, t, ok) { var out = [], z = 0, mx = -1e9; Object.keys(m.g).forEach(function (id) { if (ok && !ok(id)) return; var f = feat(m, id, t), s = 0; for (var i = 0; i < F; i++) s += f[i] * m.w[i]; mx = Math.max(mx, s); out.push({ id: id, f: f, s: s }); }); out.forEach(function (o) { o.p = Math.exp(o.s - mx); z += o.p; }); out.forEach(function (o) { o.p /= z; }); return out.sort(function (a, b) { return b.p - a.p; }); }
  function top(m) { var b = null, k; for (k in m.g) if (!b || m.g[k].c > m.g[b].c) b = k; return b; }
  /* one open: first test yourself, then learn from it, then count it */
  function learn(m, id, t) {
    if (Object.keys(m.g).length > 1 && m.g[id] && m.n >= 6) { var R = rank(m, t), d = 0.97; m.hit = m.hit * d + (R[0].id === id ? 1 : 0); m.base = m.base * d + (top(m) === id ? 1 : 0); m.tn = (m.tn || 0) * d + 1; var lr = 0.06 / (1 + m.n / 400); for (var i = 0; i < F; i++) { var e = 0; R.forEach(function (o) { e += o.p * o.f[i]; }); var me = R.filter(function (o) { return o.id === id; })[0]; m.w[i] = Math.max(0, Math.min(2.5, m.w[i] + lr * Math.max(-3, Math.min(3, me.f[i] - e)) - 0.0015 * (m.w[i] - START[i]))); } }
    var x = m.g[id] = m.g[id] || { c: 0, h: [0, 0, 0, 0], k: [0, 0], a: {}, t: t, d: 0, dn: 0 }; for (var j = 0; j < 4; j++) x.h[j] *= 0.985; x.c = x.c * Math.pow(0.5, Math.max(0, t - x.t) / 864e5 / 45) + 1; x.h[bucket(t)]++; x.k[wknd(t)]++; if (m.last && m.last !== id && t - m.lt < 36e5 * 3) x.a[m.last] = (x.a[m.last] || 0) + 1; x.t = t; m.last = id; m.lt = t; m.n++; return m;
  }
  /* how long the last visit took, measured when Home opens again */
  function back(m, t) { if (!m.last || m.seen === m.lt) return m; var d = (t - m.lt) / 6e4, x = m.g[m.last]; m.seen = m.lt; if (x && d > 0.5 && d < 90) { x.d = x.dn ? x.d * 0.8 + d * 0.2 : d; x.dn++; } return m; }
  function better(m) { return m.n >= MIN && (m.tn || 0) > 5 && m.hit > m.base; }
  var DAY = ['in the morning', 'in the afternoon', 'in the evening', 'late at night'];
  function pick(m, t, ok) {
    if (!better(m)) return null; var R = rank(m, t, ok).filter(function (o) { return !(o.id === m.last && t - m.lt < 20 * 6e4); }), o = R[0]; if (!o || o.p < 0.16) return null; var x = m.g[o.id], c = o.f.map(function (v, i) { return i ? v * m.w[i] : 0; }), b = c.indexOf(Math.max.apply(0, c)), why = b === 1 && c[1] > 0.12 ? 'You often open this ' + DAY[bucket(t)] : b === 2 && c[2] > 0.12 ? 'You often open this ' + (wknd(t) ? 'at the weekend' : 'on weekdays') : b === 3 && c[3] > 0.12 ? 'You often open this next' : 'You’ve been enjoying this lately';
    return { id: o.id, why: why, mins: x.dn > 1 ? Math.max(1, Math.round(x.d)) : 0 };
  }
  var N = { fresh: fresh, learn: learn, back: back, pick: pick, rank: rank, better: better, top: top };
  if (window.G && G.load) { N.get = function () { return G.load('now', null) || fresh(); }; N.off = function (v) { if (v != null) G.save('now_off', v ? 1 : 0); return !!G.load('now_off', 0); }; N.open = function (id) { if (!N.off()) G.save('now', learn(N.get(), id, Date.now())); }; N.home = function () { var m = back(N.get(), Date.now()); G.save('now', m); return m; }; N.forget = function () { G.save('now', fresh()); }; }
  return N;
})();
if (typeof module !== 'undefined') module.exports = window.NOW;
