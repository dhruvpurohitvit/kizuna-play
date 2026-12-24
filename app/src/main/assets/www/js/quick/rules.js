/* The rules of the five puzzle games. The games and the level maker (tools/gen_quick.js) use this same file,
   so a level the solver finished is a level a player can finish. */
(function (root) {
  var R = {};
  /* ---- pins: every room has one way out, closed by a pin ---- */
  R.pins = {
    /* L = { c: columns, r: rows, x: contents per room ('' | G W L B H P), e: exits per room ('d' | 'l' | 'r' | '') } */
    next: function (L, i) { var e = L.e[i]; return e === 'd' ? i + L.c : e === 'l' ? i - 1 : e === 'r' ? i + 1 : -1; },
    start: function (L) { return { x: L.x.map(function (s) { return s === 'H' || s === 'P' ? '' : s; }), open: {}, got: 0, lost: 0 }; },
    /* returns the path the contents take and what happened */
    pull: function (L, s, i) {
      var ev = { from: i, path: [i], react: [], win: false, fail: null }; s.open[i] = 1; var what = s.x[i], at = i, seen = {}; s.x[i] = '';
      while (s.open[at] && R.pins.next(L, at) >= 0 && !seen[at]) { seen[at] = 1; at = R.pins.next(L, at); ev.path.push(at); }
      ev.what = what; ev.to = at; if (!what) return ev; var t = L.x[at]; if (t === 'P') { ev.react.push('pit'); if (what.indexOf('G') >= 0) { ev.fail = 'gold'; s.lost = 1; } return ev; }
      if (t === 'H') { if (what.indexOf('L') >= 0) ev.fail = 'lava'; else if (what.indexOf('B') >= 0) ev.fail = 'beast'; else if (what.indexOf('G') >= 0) { s.got += what.split('G').length - 1; ev.react.push('gold'); } }
      else { var a = (s.x[at] + what).split(''), has = function (c) { return a.indexOf(c) >= 0; }, rm = function (c) { a.splice(a.indexOf(c), 1); }; while (has('W') && has('L')) { rm('W'); rm('L'); a.push('S'); ev.react.push('steam'); } if (has('L') && has('B')) { while (has('B')) rm('B'); ev.react.push('beast'); } if (has('L') && has('G')) { ev.react.push('melt'); ev.fail = 'gold'; } s.x[at] = a.sort().join(''); }
      if (ev.fail) s.lost = 1; else if (s.got >= R.pins.gold(L)) ev.win = true; return ev;
    },
    gold: function (L) { return L.x.join('').split('G').length - 1; },
    pinsOf: function (L) { return L.e.map(function (e, i) { return e ? i : -1; }).filter(function (i) { return i >= 0; }); },
    copy: function (s) { return { x: s.x.slice(), open: Object.assign({}, s.open), got: s.got, lost: s.lost }; },
    /* chance that random pulls win, and one winning order */
    solve: function (L) { var memo = {}, P = R.pins.pinsOf(L); function go(s) { var k = s.x.join(',') + '|' + Object.keys(s.open).join('') + '|' + s.got; if (memo[k]) return memo[k]; var n = 0, w = 0, best = null; P.forEach(function (i) { if (s.open[i]) return; n++; var c = R.pins.copy(s), e = R.pins.pull(L, c, i); if (e.fail) return; if (e.win) { w += 1; if (!best || best.length > 1) best = [i]; return; } var q = go(c); w += q.p; if (q.path && (!best || best.length > q.path.length + 1)) best = [i].concat(q.path); }); return memo[k] = { p: n ? w / n : 0, path: best }; } return go(R.pins.start(L)); }
  };
  /* ---- tower: beat smaller numbers and take them ---- */
  R.tower = {
    step: function (n, f) { return f[0] === 'e' ? (n > f[1] ? n + f[1] : -1) : f[0] === 'x' ? n * f[1] : f[0] === '+' ? n + f[1] : (n - f[1] > 0 ? n - f[1] : -1); },
    /* more is always at least as good, so the best way through each tower is the best way through them all */
    best: function (n, t) { var full = (1 << t.length) - 1, m = {}; m[0] = [n, []]; for (var s = 0; s < full; s++) { if (!m[s]) continue; for (var i = 0; i < t.length; i++) if (!(s & 1 << i)) { var v = R.tower.step(m[s][0], t[i]), k = s | 1 << i; if (v > 0 && (!m[k] || m[k][0] < v)) m[k] = [v, m[s][1].concat(i)]; } } return m[full] || null; },
    solve: function (L) { var n = L.n, P = []; for (var i = 0; i < L.t.length; i++) { var b = R.tower.best(n, L.t[i]); if (!b) return null; n = b[0]; P.push(b[1]); } return { n: n, path: P }; }
  };
  /* ---- crowd: gates left and right, squads in the way, a gate-keeper at the end ---- */
  R.crowd = {
    op: function (n, o) { return Math.max(0, Math.floor(o[0] === '+' ? n + o[1] : o[0] === 'x' ? n * o[1] : o[0] === '-' ? n - o[1] : n / o[1])); },
    solve: function (L) { var S = [[L.n, []]]; L.r.forEach(function (r) { var q = []; S.forEach(function (s) { if (r[0] === 'g') [0, 1].forEach(function (k) { var v = R.crowd.op(s[0], r[1 + k]); if (v > 0) q.push([v, s[1].concat(k)]); }); else if (s[0] > r[1]) q.push([s[0] - r[1], s[1].concat(-1)]); }); q.sort(function (a, b) { return b[0] - a[0]; }); S = q.slice(0, 400); }); return S.length ? { n: S[0][0], path: S[0][1], worst: S[S.length - 1][0] } : null; }
  };
  /* ---- car park: slide along your own line; the red car leaves on the right ---- */
  R.park = {
    N: 6,
    grid: function (L, p) { var g = new Int8Array(36).fill(-1); L.forEach(function (c, i) { for (var k = 0; k < c[2]; k++) g[c[3] ? (p[i] + k) * 6 + c[0] : c[1] * 6 + p[i] + k] = i; }); return g; },
    start: function (L) { return L.map(function (c) { return c[3] ? c[1] : c[0]; }); },
    range: function (L, p, i) { var g = R.park.grid(L, p), c = L[i], a = p[i], b = p[i], f = function (q) { return c[3] ? g[q * 6 + c[0]] : g[c[1] * 6 + q]; }; while (a > 0 && f(a - 1) < 0) a--; while (b + c[2] < 6 && f(b + c[2]) < 0) b++; return [a, b]; },
    won: function (L, p) { return p[0] + L[0][2] === 6; },
    solve: function (L, from) { var s = from || R.park.start(L), k0 = s.join(''), prev = {}, Q = [s], i = 0; prev[k0] = null; while (i < Q.length) { s = Q[i++]; if (R.park.won(L, s)) { var P = [], k = s.join(''); while (prev[k]) { P.unshift(prev[k][1]); k = prev[k][0]; } return P; } for (var c = 0; c < L.length; c++) { var r = R.park.range(L, s, c); for (var q = r[0]; q <= r[1]; q++) if (q !== s[c]) { var n = s.slice(); n[c] = q; var nk = n.join(''); if (!(nk in prev)) { prev[nk] = [s.join(''), [c, q]]; Q.push(n); } } } if (Q.length > 60000) return null; } return null; }
  };
  /* ---- bolts: a plank falls when its last bolt is out; a bolt needs a hole you can reach ---- */
  R.bolts = {
    /* L = { h: [[x,y]…] holes, p: [[hole, hole, …]…] planks (each lies along its first and last hole), s: [hole…] bolts } */
    covers: function (L, k, h) { var p = L.p[k]; if (p.indexOf(h) >= 0) return false; var a = L.h[p[0]], b = L.h[p[p.length - 1]], q = L.h[h], dx = b[0] - a[0], dy = b[1] - a[1], u = Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / (dx * dx + dy * dy))); return Math.hypot(a[0] + dx * u - q[0], a[1] + dy * u - q[1]) < 0.62; },
    start: function (L) { return { s: L.s.slice().sort(function (a, b) { return a - b; }), p: L.p.map(function () { return 1; }) }; },
    free: function (L, st, h) { if (st.s.indexOf(h) >= 0) return false; for (var k = 0; k < L.p.length; k++) if (st.p[k] && R.bolts.covers(L, k, h)) return false; return true; },
    move: function (L, st, a, b) { var s = st.s.filter(function (x) { return x !== a; }), fell = []; s.push(b); s.sort(function (x, y) { return x - y; }); var p = st.p.map(function (v, k) { if (!v) return 0; var on = L.p[k].some(function (h) { return s.indexOf(h) >= 0; }); if (!on) fell.push(k); return on ? 1 : 0; }); return { s: s, p: p, fell: fell }; },
    won: function (st) { return !st.p.some(function (v) { return v; }); },
    solve: function (L, from) { var s = from || R.bolts.start(L), key = function (q) { return q.s.join(',') + '|' + q.p.join(''); }, prev = {}, Q = [s], i = 0; prev[key(s)] = null; while (i < Q.length) { s = Q[i++]; if (R.bolts.won(s)) { var P = [], k = key(s); while (prev[k]) { P.unshift(prev[k][1]); k = prev[k][0]; } return P; } for (var h = 0; h < L.h.length; h++) { if (!R.bolts.free(L, s, h)) continue; for (var j = 0; j < s.s.length; j++) { var n = R.bolts.move(L, s, s.s[j], h), nk = key(n); if (!(nk in prev)) { prev[nk] = [key(s), [s.s[j], h]]; Q.push(n); } } } if (Q.length > 40000) return null; } return null; }
  };
  root.RULES = R; if (typeof module !== 'undefined') module.exports = R;
})(typeof window !== 'undefined' ? window : globalThis);
