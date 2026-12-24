/* Sugarlight rules engine: pure logic (no DOM) so the same code runs the game and the test bot.
   Board cells: null = no cell. Cell {t: tile|null, frost: 0..2, crate: 0..2}. Tile {id, k: 0..5 colour | -1 seed, sp: ''|'h'|'v'|'b'|'p', lock: 0|1}.
   Every move returns a list of steps the renderer plays back. */
(function (root) {
  var M3 = {};
  var COLORS = 6;

  function rng(seed) { var a = seed >>> 0 || 1; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  M3.rng = rng;

  /* ---------------- level design ---------------- */
  var GOALS = ['score', 'collect', 'frost', 'seed', 'crate'];
  M3.spec = function (L, movesTable) {
    var r = rng(L * 7919 + 13), w = 7, h = 7;
    if (L > 8) { w = 8; h = 8; } if (L > 40) { w = 9; h = 9; }
    if (L > 40 && L % 7 === 3) { w = 8; h = 9; }
    var colors = L < 4 ? 4 : (L < 60 ? 5 : (L % 9 === 0 ? 5 : 6));
    /* goal by teaching order, then a rotating mix */
    var g;
    if (L <= 3) g = 'score'; else if (L <= 7) g = 'collect'; else if (L <= 13) g = L % 2 ? 'frost' : 'collect';
    else if (L <= 18) g = L % 2 ? 'crate' : 'frost'; else if (L <= 26) g = ['seed', 'frost', 'crate', 'collect'][L % 4];
    else g = GOALS[Math.floor(r() * GOALS.length)];
    var tier = Math.min(1, L / 600), breather = (L % 10 === 1 && L > 10);
    /* shape: per-column top/bottom trims, mirrored so the board stays pretty */
    var top = [], bot = [], shape = L < 10 ? 0 : Math.floor(r() * 6);
    for (var x = 0; x < w; x++) {
      var m = Math.min(x, w - 1 - x), t = 0, b = 0;
      if (shape === 1) t = m === 0 ? 2 : (m === 1 ? 1 : 0);
      if (shape === 2) { t = m === 0 ? 1 : 0; b = m === 0 ? 1 : 0; }
      if (shape === 3) b = m === 0 ? 2 : (m === 1 ? 1 : 0);
      if (shape === 4) t = (x === Math.floor(w / 2)) ? 2 : 0;
      if (shape === 5) { t = m === 0 ? 1 : 0; b = (x === Math.floor(w / 2)) ? 1 : 0; }
      top.push(t); bot.push(b);
    }
    var S = { L: L, w: w, h: h, top: top, bot: bot, colors: colors, goal: { t: g }, frost: [], crates: [], locks: [], seeds: 0 };
    function cellOk(x, y) { return y >= top[x] && y < h - bot[x]; }
    var cells = []; for (var yy = 0; yy < h; yy++) for (var xx = 0; xx < w; xx++) if (cellOk(xx, yy)) cells.push([xx, yy]);
    var dens = breather ? 0.25 : 0.35 + tier * 0.45;
    if (g === 'frost') {
      /* a symmetric patch of frost, thicker later */
      var fy0 = h - 2 - Math.floor(tier * 1.2 + r() * 0.6), fy1 = h - 1;
      cells.forEach(function (c) { if (c[1] >= fy0 && c[1] <= fy1 && r() < 0.36 + tier * 0.1) S.frost.push([c[0], c[1], (L > 120 && r() < tier * 0.2) ? 2 : 1]); });
      if (S.frost.length < 4) S.frost.push([Math.floor(w / 2), h - 1, 1], [Math.floor(w / 2) - 1, h - 1, 1]);
      S.frost = mirror(S.frost, w);
      S.goal.n = S.frost.length;
    }
    if (g === 'crate' || (L > 30 && r() < 0.35 + tier * 0.3 && g !== 'seed')) {
      var n = Math.round((g === 'crate' ? 3 : 2) + tier * 4 * (breather ? 0.4 : 1)), rows = Math.max(2, Math.floor(h / 3));
      for (var i = 0; i < n * 3 && S.crates.length < n; i++) {
        var c = cells[Math.floor(r() * cells.length)];
        if (c[1] < h - rows - 1 || c[1] > h - 1) continue;
        if (S.crates.some(function (q) { return q[0] === c[0] && q[1] === c[1]; })) continue;
        S.crates.push([c[0], c[1], (L > 80 && r() < tier * 0.4) ? 2 : 1]);
      }
      S.crates = mirror(S.crates, w);
      if (g === 'crate') S.goal.n = S.crates.length;
    }
    if (L > 30 && g !== 'seed' && r() < 0.3 + tier * 0.3) {
      var nl = 2 + Math.floor(tier * 8);
      for (var j = 0; j < nl; j++) { var c2 = cells[Math.floor(r() * cells.length)]; if (!S.crates.some(function (q) { return q[0] === c2[0] && q[1] === c2[1]; })) S.locks.push([c2[0], c2[1]]); }
      S.locks = mirror(S.locks, w);
    }
    if (g === 'collect') {
      var k1 = Math.floor(r() * colors), k2 = (k1 + 1 + Math.floor(r() * (colors - 1))) % colors, two = L > 12 && r() < 0.6;
      var base = Math.round(12 + tier * 12 + (two ? 0 : 6));
      S.goal.k = two ? [[k1, base], [k2, Math.round(base * 0.8)]] : [[k1, base + 6]];
    }
    if (g === 'seed') { S.goal.n = 2 + (L > 600 ? 1 : 0); S.seeds = S.goal.n; }
    if (g === 'score') S.goal.n = Math.round((12000 + tier * 8000) / 500) * 500;
    /* moves: the table comes from the test bot (see tools); fallback is a generous estimate */
    var est = { score: 18, collect: 20, frost: 22, seed: 22, crate: 22 }[g] + Math.round(tier * 8);
    S.moves = movesTable && movesTable[L] ? movesTable[L] : est;
    if (breather) S.moves += 4;
    return S;
  };
  function mirror(list, w) {
    var out = [], seen = {};
    list.forEach(function (p) { [p, [w - 1 - p[0], p[1], p[2]]].forEach(function (q) { var k = q[0] + ',' + q[1]; if (!seen[k]) { seen[k] = 1; out.push(q.slice()); } }); });
    return out;
  }

  /* ---------------- board ---------------- */
  M3.create = function (S, seed) {
    var B = { w: S.w, h: S.h, S: S, r: rng(seed || (S.L * 31 + 7)), id: 1, colors: S.colors, cells: [], score: 0, moves: S.moves, seedsLeft: S.seeds || 0, seedsOut: 0, collected: {}, frostLeft: 0, crateLeft: 0 };
    for (var y = 0; y < S.h; y++) { var row = []; for (var x = 0; x < S.w; x++) row.push(y >= S.top[x] && y < S.h - S.bot[x] ? { t: null, frost: 0, crate: 0 } : null); B.cells.push(row); }
    S.frost.forEach(function (f) { var c = B.cells[f[1]][f[0]]; if (c) c.frost = f[2]; });
    S.crates.forEach(function (f) { var c = B.cells[f[1]][f[0]]; if (c) { c.crate = f[2]; c.frost = 0; } });
    for (y = 0; y < S.h; y++) for (x = 0; x < S.w; x++) { var c = B.cells[y][x]; if (c && !c.crate) c.t = newTile(B, pickNoMatch(B, x, y)); }
    S.locks.forEach(function (f) { var c = B.cells[f[1]][f[0]]; if (c && c.t) c.t.lock = 1; });
    /* place the first seeds in the top row */
    for (var i = 0; i < Math.min(2, B.seedsLeft); i++) {
      var xs = []; for (x = 0; x < S.w; x++) { var c0 = topCell(B, x); if (c0 >= 0 && B.cells[c0][x].t && !B.cells[c0][x].t.lock) xs.push(x); }
      if (xs.length) { var sx = xs[Math.floor(B.r() * xs.length)], sy = Math.min(S.h - 3, topCell(B, sx) + 2); if (B.cells[sy][sx] && B.cells[sy][sx].t && !B.cells[sy][sx].t.lock) { B.cells[sy][sx].t = { id: B.id++, k: -1, sp: '' }; B.seedsLeft--; } }
    }
    count(B);
    if (!hasMove(B)) shuffleTiles(B);
    return B;
  };
  function newTile(B, k) { return { id: B.id++, k: k, sp: '', lock: 0 }; }
  function topCell(B, x) { for (var y = 0; y < B.h; y++) if (B.cells[y][x]) return y; return -1; }
  function kAt(B, x, y) { if (x < 0 || y < 0 || x >= B.w || y >= B.h) return -9; var c = B.cells[y][x]; return c && c.t ? c.t.k : -9; }
  function pickNoMatch(B, x, y) {
    for (var tries = 0; tries < 30; tries++) {
      var k = Math.floor(B.r() * B.colors);
      if (kAt(B, x - 1, y) === k && kAt(B, x - 2, y) === k) continue;
      if (kAt(B, x, y - 1) === k && kAt(B, x, y - 2) === k) continue;
      return k;
    }
    return Math.floor(B.r() * B.colors);
  }
  function count(B) {
    B.frostLeft = 0; B.crateLeft = 0;
    for (var y = 0; y < B.h; y++) for (var x = 0; x < B.w; x++) { var c = B.cells[y][x]; if (c) { B.frostLeft += c.frost; if (c.crate) B.crateLeft++; } }
  }
  M3.clone = function (B) {
    var C = { w: B.w, h: B.h, S: B.S, r: rng(Math.floor(B.r() * 1e9)), id: B.id, colors: B.colors, score: B.score, moves: B.moves, seedsLeft: B.seedsLeft, seedsOut: B.seedsOut, collected: Object.assign({}, B.collected), frostLeft: B.frostLeft, crateLeft: B.crateLeft, cells: [] };
    for (var y = 0; y < B.h; y++) C.cells.push(B.cells[y].map(function (c) { return c ? { t: c.t ? { id: c.t.id, k: c.t.k, sp: c.t.sp, lock: c.t.lock } : null, frost: c.frost, crate: c.crate } : null; }));
    return C;
  };

  /* ---------------- goals ---------------- */
  M3.progress = function (B) {
    var g = B.S.goal, items = [];
    if (g.t === 'score') items.push({ ic: 'score', have: B.score, need: g.n });
    if (g.t === 'collect') g.k.forEach(function (p) { items.push({ ic: 'k' + p[0], have: Math.min(p[1], B.collected[p[0]] || 0), need: p[1] }); });
    if (g.t === 'frost') items.push({ ic: 'frost', have: g.nTotal != null ? 0 : 0, left: B.frostLeft, need: 0 });
    if (g.t === 'seed') items.push({ ic: 'seed', have: B.seedsOut, need: g.n });
    if (g.t === 'crate') items.push({ ic: 'crate', left: B.crateLeft, need: 0 });
    return items;
  };
  M3.won = function (B) {
    var g = B.S.goal;
    if (g.t === 'score') return B.score >= g.n;
    if (g.t === 'collect') return g.k.every(function (p) { return (B.collected[p[0]] || 0) >= p[1]; });
    if (g.t === 'frost') return B.frostLeft <= 0;
    if (g.t === 'seed') return B.seedsOut >= g.n;
    if (g.t === 'crate') return B.crateLeft <= 0;
  };
  M3.starsFor = function (B) {
    /* stars: winning = 1, then by moves left + score */
    var left = B.moves, tot = B.S.moves;
    if (!M3.won(B)) return 0;
    var f = left / tot + Math.min(0.3, B.score / (B.S.goal.t === 'score' ? B.S.goal.n * 4 : 40000));
    return f >= 0.33 ? 3 : (f >= 0.14 ? 2 : 1);
  };

  /* ---------------- moves ---------------- */
  function movable(B, x, y) { var c = B.cells[y] && B.cells[y][x]; return !!(c && c.t && !c.t.lock); }
  function adj(a, b) { return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) === 1; }
  function swapRaw(B, a, b) { var ca = B.cells[a[1]][a[0]], cb = B.cells[b[1]][b[0]], t = ca.t; ca.t = cb.t; cb.t = t; }

  M3.validMoves = function (B) {
    var out = [];
    for (var y = 0; y < B.h; y++) for (var x = 0; x < B.w; x++) {
      [[1, 0], [0, 1]].forEach(function (d) {
        var a = [x, y], b = [x + d[0], y + d[1]];
        if (b[0] >= B.w || b[1] >= B.h || !movable(B, a[0], a[1]) || !movable(B, b[0], b[1])) return;
        if (isGood(B, a, b)) out.push([a, b]);
      });
    }
    return out;
  };
  function isGood(B, a, b) {
    var ta = B.cells[a[1]][a[0]].t, tb = B.cells[b[1]][b[0]].t;
    if ((ta.sp && tb.sp) || ta.sp === 'p' || tb.sp === 'p') return !(ta.k < 0 && tb.sp !== 'p' && ta.sp !== 'p') || true;
    swapRaw(B, a, b); var ok = lineAt(B, a[0], a[1]) || lineAt(B, b[0], b[1]); swapRaw(B, a, b); return ok;
  }
  function lineAt(B, x, y) {
    var k = kAt(B, x, y); if (k < 0) return false;
    var n = 1, i; for (i = x - 1; kAt(B, i, y) === k; i--) n++; for (i = x + 1; kAt(B, i, y) === k; i++) n++; if (n >= 3) return true;
    n = 1; for (i = y - 1; kAt(B, x, i) === k; i--) n++; for (i = y + 1; kAt(B, x, i) === k; i++) n++; return n >= 3;
  }
  function hasMove(B) { return M3.validMoves(B).length > 0; }
  M3.hasMove = hasMove;

  /* play a swap; returns steps. Steps: swap, clear, fall, shuffle */
  M3.move = function (B, a, b) {
    var steps = [];
    if (!adj(a, b) || !movable(B, a[0], a[1]) || !movable(B, b[0], b[1])) return { ok: false, steps: [{ t: 'swap', a: a, b: b, ok: false }] };
    var ta = B.cells[a[1]][a[0]].t, tb = B.cells[b[1]][b[0]].t;
    var special = (ta.sp && tb.sp) || ta.sp === 'p' || tb.sp === 'p';
    if (special && (ta.k < 0 || tb.k < 0) && !(ta.sp === 'p' || tb.sp === 'p')) special = false;
    swapRaw(B, a, b);
    if (!special && !lineAt(B, a[0], a[1]) && !lineAt(B, b[0], b[1])) { swapRaw(B, a, b); return { ok: false, steps: [{ t: 'swap', a: a, b: b, ok: false }] }; }
    steps.push({ t: 'swap', a: a, b: b, ok: true });
    B.moves--;
    var combo = 0;
    if (special) {
      /* tiles now sit swapped: ta at b, tb at a */
      var hit = {}, fx = [];
      comboHits(B, ta, tb, b, a, hit, fx);
      combo++;
      steps.push(clearStep(B, hit, [], fx, combo, true));
      resolveFall(B, steps);
    }
    cascade(B, steps, [a, b], combo);
    if (!hasMove(B)) { shuffleTiles(B); steps.push({ t: 'shuffle', tiles: allTiles(B) }); }
    return { ok: true, steps: steps };
  };

  /* after an outside change (the hammer): drop, cascade, reshuffle if stuck */
  M3.settle = function (B) { var steps = []; resolveFall(B, steps); cascade(B, steps, null, 0); if (!hasMove(B)) { shuffleTiles(B); steps.push({ t: 'shuffle', tiles: allTiles(B) }); } return steps; };
  function allTiles(B) { var o = []; for (var y = 0; y < B.h; y++) for (var x = 0; x < B.w; x++) { var c = B.cells[y][x]; if (c && c.t) o.push({ id: c.t.id, k: c.t.k, sp: c.t.sp, x: x, y: y }); } return o; }
  M3.allTiles = allTiles;

  function key(x, y) { return x + ',' + y; }
  function addHit(B, hit, x, y) { if (x < 0 || y < 0 || x >= B.w || y >= B.h || !B.cells[y][x]) return; hit[key(x, y)] = [x, y]; }
  function mostColor(B) { var n = {}, best = 0, bk = 0; for (var y = 0; y < B.h; y++) for (var x = 0; x < B.w; x++) { var c = B.cells[y][x]; if (c && c.t && c.t.k >= 0) { n[c.t.k] = (n[c.t.k] || 0) + 1; if (n[c.t.k] > best) { best = n[c.t.k]; bk = c.t.k; } } } return bk; }

  function comboHits(B, ta, tb, pa, pb, hit, fx) {
    var s1 = ta.sp, s2 = tb.sp, x = pa[0], y = pa[1];
    if (s1 === 'p' && s2 === 'p') { for (var yy = 0; yy < B.h; yy++) for (var xx = 0; xx < B.w; xx++) addHit(B, hit, xx, yy); fx.push({ k: 'pp', x: x, y: y }); return; }
    if (s1 === 'p' || s2 === 'p') {
      var other = s1 === 'p' ? tb : ta, pp = s1 === 'p' ? pa : pb;
      addHit(B, hit, pp[0], pp[1]);
      var col = other.k >= 0 ? other.k : mostColor(B);
      for (var y2 = 0; y2 < B.h; y2++) for (var x2 = 0; x2 < B.w; x2++) {
        var c = B.cells[y2][x2]; if (!c || !c.t || c.t.k !== col) continue;
        if (other.sp && other.sp !== 'p') c.t.sp = other.sp === 'b' ? 'b' : (B.r() < 0.5 ? 'h' : 'v');
        addHit(B, hit, x2, y2);
      }
      fx.push({ k: 'p', x: pp[0], y: pp[1], col: col });
      return;
    }
    var lines = (s1 === 'h' || s1 === 'v') + (s2 === 'h' || s2 === 'v'), bombs = (s1 === 'b') + (s2 === 'b');
    ta.sp = ''; tb.sp = '';
    addHit(B, hit, pa[0], pa[1]); addHit(B, hit, pb[0], pb[1]);
    if (lines === 2) { lineHit(B, hit, x, y, 'h'); lineHit(B, hit, x, y, 'v'); fx.push({ k: 'h', x: x, y: y }, { k: 'v', x: x, y: y }); }
    else if (lines === 1 && bombs === 1) { for (var d = -1; d <= 1; d++) { lineHit(B, hit, x + d, y, 'v'); lineHit(B, hit, x, y + d, 'h'); } fx.push({ k: 'hb', x: x, y: y }); }
    else if (bombs === 2) { for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++) addHit(B, hit, x + dx, y + dy); fx.push({ k: 'bb', x: x, y: y }); }
  }
  function lineHit(B, hit, x, y, dir) {
    if (dir === 'h') { if (y < 0 || y >= B.h) return; for (var i = 0; i < B.w; i++) addHit(B, hit, i, y); }
    else { if (x < 0 || x >= B.w) return; for (var j = 0; j < B.h; j++) addHit(B, hit, x, j); }
  }

  /* find all runs; group them; decide specials */
  function findGroups(B) {
    var runs = [];
    for (var y = 0; y < B.h; y++) for (var x = 0; x < B.w;) {
      var k = kAt(B, x, y), n = 1; if (k < 0) { x++; continue; }
      while (kAt(B, x + n, y) === k) n++;
      if (n >= 3) { var cs = []; for (var i = 0; i < n; i++) cs.push([x + i, y]); runs.push({ k: k, cells: cs, dir: 'h' }); }
      x += n;
    }
    for (x = 0; x < B.w; x++) for (y = 0; y < B.h;) {
      var k2 = kAt(B, x, y), m = 1; if (k2 < 0) { y++; continue; }
      while (kAt(B, x, y + m) === k2) m++;
      if (m >= 3) { var cs2 = []; for (var j = 0; j < m; j++) cs2.push([x, y + j]); runs.push({ k: k2, cells: cs2, dir: 'v' }); }
      y += m;
    }
    /* merge runs sharing a cell */
    var groups = [];
    runs.forEach(function (r) {
      var g = null;
      for (var q = 0; q < groups.length; q++) if (groups[q].k === r.k && groups[q].cells.some(function (c) { return r.cells.some(function (d) { return d[0] === c[0] && d[1] === c[1]; }); })) { g = groups[q]; break; }
      if (!g) { g = { k: r.k, cells: [], runs: [] }; groups.push(g); }
      g.runs.push(r); r.cells.forEach(function (c) { if (!g.cells.some(function (d) { return d[0] === c[0] && d[1] === c[1]; })) g.cells.push(c); });
    });
    groups.forEach(function (g) {
      var longest = 0, dir = 'h'; g.runs.forEach(function (r) { if (r.cells.length > longest) { longest = r.cells.length; dir = r.dir; } });
      if (longest >= 5) g.make = 'p';
      else if (g.runs.length >= 2 && g.runs.some(function (r) { return r.dir === 'h'; }) && g.runs.some(function (r) { return r.dir === 'v'; })) g.make = 'b';
      else if (longest === 4) g.make = dir === 'h' ? 'v' : 'h';
    });
    return groups;
  }

  function cascade(B, steps, focus, combo) {
    for (var guard = 0; guard < 60; guard++) {
      var groups = findGroups(B);
      if (!groups.length) break;
      combo++;
      var hit = {}, made = [], fx = [];
      groups.forEach(function (g) {
        g.cells.forEach(function (c) { addHit(B, hit, c[0], c[1]); });
        if (g.make) {
          var at = null;
          if (focus) for (var i = 0; i < focus.length && !at; i++) if (g.cells.some(function (c) { return c[0] === focus[i][0] && c[1] === focus[i][1]; })) at = focus[i];
          if (!at) at = g.cells[Math.floor(g.cells.length / 2)];
          made.push({ x: at[0], y: at[1], k: g.k, sp: g.make });
        }
      });
      steps.push(clearStep(B, hit, made, fx, combo, false));
      resolveFall(B, steps);
      focus = null;
    }
  }

  /* clear the hit cells (with chain reactions of specials), place new specials, damage frost/crates */
  function clearStep(B, hit, made, fx, combo, fromCombo) {
    var removed = [], frost = [], crate = [], locks = [], score = 0, queue = Object.keys(hit).map(function (k) { return hit[k]; }), done = {};
    var keepAt = {}; made.forEach(function (m) { keepAt[key(m.x, m.y)] = m; });
    var nearCrate = {};
    while (queue.length) {
      var p = queue.shift(), kk = key(p[0], p[1]); if (done[kk]) continue; done[kk] = 1;
      if (p[0] < 0 || p[1] < 0 || p[0] >= B.w || p[1] >= B.h) continue;
      var c = B.cells[p[1]][p[0]]; if (!c) continue;
      if (c.crate) { c.crate--; crate.push([p[0], p[1], c.crate]); if (!c.crate) B.crateLeft--; continue; }
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { nearCrate[key(p[0] + d[0], p[1] + d[1])] = [p[0] + d[0], p[1] + d[1]]; });
      if (c.frost) { c.frost--; B.frostLeft--; frost.push([p[0], p[1], c.frost]); }
      var t = c.t; if (!t) continue;
      if (t.k < 0) continue; /* seeds are never destroyed */
      if (t.lock) { t.lock = 0; locks.push([p[0], p[1], t.id]); if (!fromCombo) { /* the lock breaks; the sweet goes with it */ } }
      if (t.sp && !keepAt[kk]) {
        var sp = t.sp; t.sp = '';
        fx.push({ k: sp, x: p[0], y: p[1], col: t.k });
        if (sp === 'h' || sp === 'v') { var tmp = {}; lineHit(B, tmp, p[0], p[1], sp); for (var q in tmp) queue.push(tmp[q]); }
        if (sp === 'b') for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) queue.push([p[0] + dx, p[1] + dy]);
        if (sp === 'b') { queue.push([p[0] + 2, p[1]], [p[0] - 2, p[1]], [p[0], p[1] + 2], [p[0], p[1] - 2]); }
        if (sp === 'p') { var col = mostColor(B); for (var y = 0; y < B.h; y++) for (var x = 0; x < B.w; x++) { var cc = B.cells[y][x]; if (cc && cc.t && cc.t.k === col) queue.push([x, y]); } }
      }
      B.collected[t.k] = (B.collected[t.k] || 0) + 1;
      score += 60;
      removed.push({ id: t.id, k: t.k, x: p[0], y: p[1] });
      c.t = null;
    }
    /* matches next to crates chip them too */
    for (var nk in nearCrate) {
      var np = nearCrate[nk]; if (done[nk]) continue;
      var nc = np[1] >= 0 && np[1] < B.h && np[0] >= 0 && np[0] < B.w ? B.cells[np[1]][np[0]] : null;
      if (nc && nc.crate) { nc.crate--; crate.push([np[0], np[1], nc.crate]); if (!nc.crate) B.crateLeft--; done[nk] = 1; }
    }
    var placed = [];
    made.forEach(function (m) {
      var c = B.cells[m.y][m.x]; if (!c || c.crate) return;
      var t = { id: B.id++, k: m.k, sp: m.sp, lock: 0 }; c.t = t; placed.push({ id: t.id, k: t.k, sp: t.sp, x: m.x, y: m.y });
      B.collected[m.k] = Math.max(0, (B.collected[m.k] || 0) - 1);
      score += 120;
    });
    score = Math.round(score * (1 + (combo - 1) * 0.5));
    B.score += score;
    return { t: 'clear', removed: removed, made: placed, fx: fx, frost: frost, crate: crate, locks: locks, score: score, combo: combo };
  }

  /* gravity: straight down, then diagonal slides around crates, then spawn at column tops */
  function resolveFall(B, steps) {
    var moves = {}, spawn = [], out = [];
    function mv(t, x, y) { moves[t.id] = { id: t.id, x: x, y: y }; }
    for (var pass = 0; pass < 40; pass++) {
      var changed = false;
      for (var x = 0; x < B.w; x++) {
        for (var y = B.h - 1; y >= 0; y--) {
          var c = B.cells[y][x]; if (!c || c.crate || c.t) continue;
          /* pull the nearest tile above in this column, stopping at crates */
          for (var yy = y - 1; yy >= 0; yy--) {
            var u = B.cells[yy][x]; if (!u) continue; if (u.crate) break;
            if (u.t) { if (u.t.lock) break; c.t = u.t; u.t = null; mv(c.t, x, y); changed = true; break; }
          }
        }
        /* spawn into empty cells at the top of the column (above any crate) */
        var ty = topCell(B, x);
        if (ty >= 0) {
          var emptyTop = 0; for (var y3 = ty; y3 < B.h; y3++) { var cc = B.cells[y3][x]; if (!cc) continue; if (cc.crate || cc.t) break; emptyTop++; }
          for (var e = emptyTop - 1; e >= 0; e--) {
            var k = Math.floor(B.r() * B.colors), t;
            var wantSeed = B.seedsLeft > 0 && countSeeds(B) < 2 && B.r() < 0.5;
            t = wantSeed ? { id: B.id++, k: -1, sp: '', lock: 0 } : { id: B.id++, k: k, sp: '', lock: 0 };
            if (wantSeed) B.seedsLeft--;
            B.cells[ty + e][x].t = t; spawn.push({ id: t.id, k: t.k, sp: '', x: x, y: ty + e, from: emptyTop }); changed = true;
          }
        }
      }
      /* diagonal slides into holes that are blocked from above */
      for (var y2 = B.h - 1; y2 > 0; y2--) for (var x2 = 0; x2 < B.w; x2++) {
        var c2 = B.cells[y2][x2]; if (!c2 || c2.crate || c2.t) continue;
        if (canFillFromAbove(B, x2, y2)) continue;
        var cand = [[x2 - 1, y2 - 1], [x2 + 1, y2 - 1]];
        for (var q = 0; q < 2; q++) {
          var px = cand[q][0], py = cand[q][1]; if (px < 0 || px >= B.w) continue;
          var pc = B.cells[py][px]; if (!pc || !pc.t || pc.t.lock) continue;
          c2.t = pc.t; pc.t = null; mv(c2.t, x2, y2); changed = true; break;
        }
      }
      if (!changed) break;
    }
    /* seeds that reached the bottom of their column leave the board */
    for (var x4 = 0; x4 < B.w; x4++) {
      for (var y4 = B.h - 1; y4 >= 0; y4--) { var c4 = B.cells[y4][x4]; if (!c4) continue; if (c4.t && c4.t.k === -1) { out.push({ id: c4.t.id, x: x4, y: y4 }); c4.t = null; B.seedsOut++; } break; }
    }
    var ms = Object.keys(moves).map(function (k) { return moves[k]; });
    var spawnIds = {}; spawn.forEach(function (s) { spawnIds[s.id] = s; });
    ms = ms.filter(function (m) { if (spawnIds[m.id]) { spawnIds[m.id].x = m.x; spawnIds[m.id].y = m.y; return false; } return true; });
    if (ms.length || spawn.length) steps.push({ t: 'fall', moves: ms, spawn: spawn });
    if (out.length) { steps.push({ t: 'seedOut', out: out }); resolveFall(B, steps); }
  }
  function canFillFromAbove(B, x, y) {
    for (var yy = y - 1; yy >= 0; yy--) { var u = B.cells[yy][x]; if (!u) continue; if (u.crate || (u.t && u.t.lock)) return false; if (u.t) return true; }
    return topCell(B, x) <= y;
  }
  function countSeeds(B) { var n = 0; for (var y = 0; y < B.h; y++) for (var x = 0; x < B.w; x++) { var c = B.cells[y][x]; if (c && c.t && c.t.k === -1) n++; } return n; }

  function shuffleTiles(B) {
    for (var tries = 0; tries < 50; tries++) {
      var pool = [], spots = [];
      for (var y = 0; y < B.h; y++) for (var x = 0; x < B.w; x++) { var c = B.cells[y][x]; if (c && c.t && !c.t.lock && c.t.k >= 0) { pool.push(c.t); spots.push([x, y]); } }
      for (var i = pool.length - 1; i > 0; i--) { var j = Math.floor(B.r() * (i + 1)), t = pool[i]; pool[i] = pool[j]; pool[j] = t; }
      spots.forEach(function (s, i) { B.cells[s[1]][s[0]].t = pool[i]; });
      if (!findGroups(B).length && hasMove(B)) return;
    }
    /* still stuck: recolour */
    for (var y2 = 0; y2 < B.h; y2++) for (var x2 = 0; x2 < B.w; x2++) { var c2 = B.cells[y2][x2]; if (c2 && c2.t && c2.t.k >= 0 && !c2.t.lock) c2.t.k = pickNoMatch(B, x2, y2); }
  }

  /* a short hint: the move that scores most right now (used only when the player asks or is stuck) */
  M3.hint = function (B) {
    var mv = M3.validMoves(B), best = null, bs = -1;
    mv.forEach(function (m) { var C = M3.clone(B); var r = M3.move(C, m[0], m[1]); var s = evalBoard(B, C); if (s > bs) { bs = s; best = m; } });
    return best;
  };
  function evalBoard(B, C) {
    var g = B.S.goal, s = (C.score - B.score) * 0.01;
    if (g.t === 'collect') g.k.forEach(function (p) { s += Math.max(0, Math.min(p[1], C.collected[p[0]] || 0) - Math.min(p[1], B.collected[p[0]] || 0)) * 3; });
    if (g.t === 'frost') s += (B.frostLeft - C.frostLeft) * 6;
    if (g.t === 'crate') s += (B.crateLeft - C.crateLeft) * 6;
    if (g.t === 'seed') { s += (C.seedsOut - B.seedsOut) * 40; s += seedDepth(C) - seedDepth(B); }
    return s;
  }
  function seedDepth(B) { var d = 0; for (var y = 0; y < B.h; y++) for (var x = 0; x < B.w; x++) { var c = B.cells[y][x]; if (c && c.t && c.t.k === -1) d += y; } return d * 2; }
  M3.evalBoard = evalBoard;

  if (typeof module !== 'undefined') module.exports = M3; else root.M3 = M3;
})(this);
