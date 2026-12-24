/* Lanternfield rules engine. Pure simulation (no DOM) shared by the game and the fairness bot.
   5 lanes x 9 plots. Keepers plant living lanterns; the Murk walks in from the right. */
(function (root) {
  var LD = {};
  var LANES = 5, COLS = 9;
  LD.LANES = LANES; LD.COLS = COLS;

  /* ---------- defenders ---------- */
  var D = LD.DEF = {
    glowcap: { n: 'Glowcap', cost: 50, cd: 7, hp: 300, unlock: 1, d: 'Makes 25 glow every 10 s.' },
    thorn: { n: 'Thornspitter', cost: 100, cd: 7, hp: 300, unlock: 1, dmg: 20, rate: 1.45, d: 'Spits thorns down its lane.' },
    bramble: { n: 'Bramblewall', cost: 50, cd: 25, hp: 4000, unlock: 3, d: 'A thick wall. Buys you time.' },
    ember: { n: 'Ember Bulb', cost: 150, cd: 35, hp: 9999, unlock: 6, boom: 1800, d: 'Bursts after a moment. Burns everything nearby.' },
    frost: { n: 'Frost Lily', cost: 175, cd: 7, hp: 300, unlock: 9, dmg: 20, rate: 1.45, slow: 1, d: 'Icy shots slow the Murk by half.' },
    spike: { n: 'Root Spike', cost: 100, cd: 7, hp: 9999, unlock: 13, dmg: 20, rate: 1, ground: 1, d: 'Hurts anything walking over it and drags tunnellers up. Can’t be bitten.' },
    twin: { n: 'Twin Thorn', cost: 200, cd: 7, hp: 300, unlock: 17, dmg: 20, rate: 1.45, twin: 1, d: 'Two thorns at a time.' },
    bell: { n: 'Chime Bell', cost: 125, cd: 15, hp: 300, unlock: 22, rate: 10, stun: 1.6, d: 'Rings every 10 s and stuns its whole lane.' },
    orchid: { n: 'Sun Orchid', cost: 125, cd: 12, hp: 300, unlock: 28, d: 'Makes 50 glow every 14 s.' },
    gourd: { n: 'Starburst Gourd', cost: 250, cd: 10, hp: 300, unlock: 35, dmg: 45, rate: 2.8, lob: 1, d: 'Lobs stars that splash 3 lanes. Ignores shields.' },
    warden: { n: 'Willow Warden', cost: 150, cd: 22, hp: 2400, unlock: 42, thorns: 30, d: 'A tough old tree. Biters get scratched.' },
    gust: { n: 'Gust Fern', cost: 150, cd: 18, hp: 300, unlock: 50, rate: 11, push: 1.3, d: 'Blows its lane back every 11 s.' },
    moth: { n: 'Moth Lantern', cost: 225, cd: 9, hp: 300, unlock: 60, dmg: 30, rate: 1.8, homing: 1, d: 'Moths hunt the nearest Murk in 3 lanes. Hit fliers.' },
    lotus: { n: 'Sunbeam Lotus', cost: 325, cd: 12, hp: 300, unlock: 75, dmg: 160, rate: 5.5, beam: 1, d: 'A beam that pierces the whole lane.' }
  };
  LD.ORDER = ['glowcap', 'thorn', 'bramble', 'ember', 'frost', 'spike', 'twin', 'bell', 'orchid', 'gourd', 'warden', 'gust', 'moth', 'lotus'];

  /* ---------- the Murk ---------- */
  var E = LD.ENEMY = {
    shade: { n: 'Shade', hp: 190, spd: 0.21, bite: 60, from: 1, w: 1, d: 'A scrap of night with hungry eyes.' },
    runner: { n: 'Fogrunner', hp: 150, spd: 0.42, bite: 50, from: 5, w: 1.2, d: 'Fast and thin. Gone if you blink.' },
    husk: { n: 'Barnacle Husk', hp: 190, shell: 370, spd: 0.21, bite: 60, from: 8, w: 2.2, d: 'Wears a shell of old barnacles.' },
    shield: { n: 'Doorbearer', hp: 190, guard: 600, spd: 0.19, bite: 60, from: 15, w: 2.8, d: 'Carries a door. Thorns hit the door first.' },
    wisp: { n: 'Wisp Swarm', hp: 60, spd: 0.48, bite: 30, from: 20, w: 0.5, group: 3, d: 'Little sparks of cold. They come in threes.' },
    leaper: { n: 'Leaper', hp: 320, spd: 0.3, bite: 60, from: 26, w: 2.2, leap: 1, d: 'Jumps over the first thing in its way.' },
    moth: { n: 'Murkmoth', hp: 220, spd: 0.27, bite: 50, from: 32, w: 2.2, fly: 1, d: 'Flies over walls and spikes.' },
    brute: { n: 'Gloam Brute', hp: 1500, spd: 0.15, bite: 400, from: 40, w: 8, d: 'Smashes what it reaches.' },
    burrow: { n: 'Mole of Dusk', hp: 300, spd: 0.26, bite: 60, from: 55, w: 2.6, burrow: 1, d: 'Tunnels under your front line and pops up in the middle of your garden. Root Spikes drag it up early.' },
    thief: { n: 'Glow Thief', hp: 260, spd: 0.33, bite: 40, from: 70, w: 2.2, steal: 1, d: 'Steals 25 glow if it bites a Glowcap.' },
    hush: { n: 'The Hush', hp: 6000, spd: 0.07, bite: 600, from: 20, w: 0, boss: 1, d: 'A piece of the dark heart under the fog.' }
  };

  function rng(seed) { var a = seed >>> 0 || 1; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  LD.rng = rng;

  /* ---------- level design ---------- */
  LD.spec = function (L, table) {
    var r = rng(L * 104729 + 7), world = Math.floor((L - 1) / 20), inW = (L - 1) % 20 + 1;
    var kinds = ['day', 'day', 'night', 'day', 'fog', 'night', 'day', 'storm', 'night', 'fog'];
    var type = L < 10 ? 'day' : kinds[world % kinds.length];
    var boss = inW === 20;
    var pool = Object.keys(E).filter(function (k) { return !E[k].boss && E[k].from <= L; });
    var newbie = pool.filter(function (k) { return E[k].from === L; })[0] || null;
    var base = 8 + 24 * (1 - Math.exp(-L / 120)) + L * 0.045;
    var mult = table && table[L] ? table[L] : 1;
    var budget = base * mult * (inW === 1 && L > 20 ? 0.75 : 1);
    var waves = Math.min(4, 1 + Math.floor(L / 12)), dur = 70 + Math.min(110, L * 1.6);
    var lanes = L < 3 ? [2] : (L < 6 ? [1, 2, 3] : [0, 1, 2, 3, 4]);
    var spawns = [], t = 22, spent = 0, i = 0;
    /* a steady trickle, then flagged waves */
    var trickle = budget * 0.5;
    while (spent < trickle) {
      var k = t < 55 ? (r() < 0.8 || L < 6 ? 'shade' : 'runner') : pick(pool, r, L, spent / trickle);
      var e = E[k]; spawns.push({ t: t, k: k, lane: lanes[Math.floor(r() * lanes.length)] }); spent += e.w;
      t += Math.max(2.2, (dur / (trickle / 1.6)) * (0.6 + r() * 0.8));
      if (newbie && i === 2) { spawns.push({ t: t, k: newbie, lane: 2 }); spent += E[newbie].w; }
      i++;
    }
    var waveT = [];
    for (var wv = 0; wv < waves; wv++) {
      var wt = t + 8 + wv * 26; waveT.push(wt);
      var wb = budget * 0.5 / waves * (1 + wv * 0.35) / (1 + (waves - 1) * 0.175), ws = 0;
      while (ws < wb) { var k2 = pick(pool, r, L, 0.6 + 0.4 * wv / waves), e2 = E[k2]; spawns.push({ t: wt + r() * 7, k: k2, lane: lanes[Math.floor(r() * lanes.length)] }); ws += e2.w; }
    }
    if (boss) spawns.push({ t: waveT[waveT.length - 1] - 4, k: 'hush', lane: 2, hpMul: (0.55 + Math.min(world, 30) * 0.06) * mult });
    /* groups */
    var out = [];
    spawns.forEach(function (s) { var e = E[s.k]; for (var g = 0; g < (e.group || 1); g++) out.push({ t: s.t + g * 0.6, k: s.k, lane: s.lane, hpMul: s.hpMul || 1 }); });
    out.sort(function (a, b) { return a.t - b.t; });
    var unlocked = LD.ORDER.filter(function (k) { return D[k].unlock <= L; });
    var start = type === 'night' || type === 'storm' ? 75 : 50;
    if (L > 30) start += 25;
    return { L: L, world: world, inW: inW, type: type, boss: boss, spawns: out, waves: waveT, lanes: lanes, unlocked: unlocked, newDef: LD.ORDER.filter(function (k) { return D[k].unlock === L; })[0] || null, newEnemy: newbie, glow: start, sky: type === 'day' ? 9 : (type === 'fog' ? 13 : (type === 'storm' ? 18 : 0)), fog: type === 'fog' ? 5.5 : 0, mult: mult };
  };
  function pick(pool, r, L, phase) {
    /* heavier enemies later in the level */
    for (var tries = 0; tries < 6; tries++) {
      var k = pool[Math.floor(r() * pool.length)], e = E[k];
      if (e.w > 3 && phase < 0.4) continue;
      if (k === 'brute' && r() > 0.35) continue;
      return k;
    }
    return 'shade';
  }

  /* ---------- state ---------- */
  LD.create = function (S, seed) {
    var g = { S: S, t: 0, glow: S.glow, grid: [], enemies: [], shots: [], motes: [], carts: [1, 1, 1, 1, 1], si: 0, id: 1, r: rng(seed || S.L * 7 + 1), cd: {}, ev: [], over: 0, killed: 0, lost: 0, nextSky: 6, total: S.spawns.length, wave: -1 };
    for (var y = 0; y < LANES; y++) { var row = []; for (var x = 0; x < COLS; x++) row.push(null); g.grid.push(row); }
    S.unlocked.forEach(function (k) { g.cd[k] = k === 'glowcap' || k === 'thorn' ? 0 : D[k].cd * 0.5; });
    return g;
  };
  LD.canPlant = function (g, k, x, y) {
    var d = D[k]; if (!d || g.S.unlocked.indexOf(k) < 0) return 'locked';
    if (g.S.lanes.indexOf(y) < 0) return 'lane';
    if (x < 0 || x >= COLS) return 'out';
    if (g.grid[y][x]) return 'taken';
    if (g.glow < d.cost) return 'glow';
    if (g.cd[k] > 0) return 'wait';
    return '';
  };
  LD.plant = function (g, k, x, y) {
    if (LD.canPlant(g, k, x, y)) return null;
    var d = D[k], p = { id: g.id++, k: k, x: x, y: y, hp: d.hp, max: d.hp, t: 0, fire: d.rate ? 0.6 : 0, make: k === 'glowcap' ? 5 : (k === 'orchid' ? 7 : 0) };
    if (k === 'ember') p.fuse = 1.1;
    g.grid[y][x] = p; g.glow -= d.cost; g.cd[k] = d.cd;
    g.ev.push({ e: 'plant', p: p });
    return p;
  };
  LD.dig = function (g, x, y) { var p = g.grid[y][x]; if (!p) return; g.grid[y][x] = null; g.ev.push({ e: 'gone', p: p }); };
  LD.collect = function (g, id) { for (var i = 0; i < g.motes.length; i++) if (g.motes[i].id === id) { g.glow += g.motes[i].v; g.ev.push({ e: 'collect', m: g.motes[i] }); g.motes.splice(i, 1); return true; } return false; };

  function spawnEnemy(g, s) {
    var e = E[s.k], en = { id: g.id++, k: s.k, lane: s.lane, x: COLS + 0.3 + g.r() * 0.4, hp: e.hp * (s.hpMul || 1), max: e.hp * (s.hpMul || 1), shell: e.shell || 0, guard: e.guard || 0, slow: 0, stun: 0, bite: null, leapt: !e.leap, under: !!e.burrow, fly: !!e.fly };
    g.enemies.push(en); g.ev.push({ e: 'spawn', en: en });
    if (e.boss) g.ev.push({ e: 'boss', en: en });
  }
  function damage(g, en, dmg, opts) {
    opts = opts || {};
    if (en.dead) return;
    if (en.guard > 0 && !opts.lob && !opts.beam) { var a = Math.min(en.guard, dmg); en.guard -= a; dmg -= a; if (en.guard <= 0) g.ev.push({ e: 'guardBreak', en: en }); if (dmg <= 0) return; }
    if (en.shell > 0) { var b = Math.min(en.shell, dmg); en.shell -= b; dmg -= b; if (en.shell <= 0) g.ev.push({ e: 'shellBreak', en: en }); if (dmg <= 0) return; }
    en.hp -= dmg;
    if (opts.slow) en.slow = 4;
    if (en.hp <= 0) { en.dead = 1; g.killed++; g.ev.push({ e: 'die', en: en }); }
  }
  function front(g, lane, fromX, air) {
    var best = null;
    for (var i = 0; i < g.enemies.length; i++) { var en = g.enemies[i]; if (en.dead || en.lane !== lane || en.x < fromX - 0.3 || en.x > COLS + 0.2 || en.under) continue; if (!best || en.x < best.x) best = en; }
    return best;
  }

  /* ---------- tick ---------- */
  LD.step = function (g, dt) {
    if (g.over) return;
    g.t += dt;
    var S = g.S, i, x, y;
    while (g.si < S.spawns.length && S.spawns[g.si].t <= g.t) { spawnEnemy(g, S.spawns[g.si]); g.si++; }
    for (var w = 0; w < S.waves.length; w++) if (g.wave < w && g.t >= S.waves[w] - 4) { g.wave = w; g.ev.push({ e: 'wave', n: w, last: w === S.waves.length - 1 }); }
    for (var k in g.cd) if (g.cd[k] > 0) g.cd[k] = Math.max(0, g.cd[k] - dt);
    /* sky glow */
    if (S.sky) { g.nextSky -= dt; if (g.nextSky <= 0) { g.nextSky = S.sky + g.r() * 3; var m = { id: g.id++, v: 25, x: 0.5 + g.r() * (COLS - 1.5), y: g.r() * (LANES - 1), life: 9, sky: 1 }; g.motes.push(m); g.ev.push({ e: 'mote', m: m }); } }
    for (i = g.motes.length - 1; i >= 0; i--) { g.motes[i].life -= dt; if (g.motes[i].life <= 0) { /* uncollected motes drift into your jar slowly: fair to slow tappers */ g.glow += Math.round(g.motes[i].v * 0.6); g.ev.push({ e: 'collect', m: g.motes[i], auto: 1 }); g.motes.splice(i, 1); } }
    /* defenders */
    for (y = 0; y < LANES; y++) for (x = 0; x < COLS; x++) {
      var p = g.grid[y][x]; if (!p) continue; var d = D[p.k];
      p.t += dt;
      if (p.make) { p.make -= dt; if (p.make <= 0) { p.make = p.k === 'orchid' ? 14 : 10; var v = p.k === 'orchid' ? 50 : 25, mo = { id: g.id++, v: v, x: x, y: y, life: 6, from: p.id }; g.motes.push(mo); g.ev.push({ e: 'mote', m: mo, p: p }); } }
      if (p.k === 'ember') { p.fuse -= dt; if (p.fuse <= 0) { g.enemies.forEach(function (en) { if (!en.dead && Math.abs(en.lane - y) <= 1 && Math.abs(en.x - x) <= 1.6) damage(g, en, d.boom, { beam: 1 }); }); g.ev.push({ e: 'boom', x: x, y: y }); g.grid[y][x] = null; g.ev.push({ e: 'gone', p: p, quiet: 1 }); } continue; }
      if (p.k === 'spike') {
        g.enemies.forEach(function (en) { if (!en.dead && en.under && en.lane === y && Math.abs(en.x - x) < 0.5) { en.under = false; en.x = x + 0.55; g.ev.push({ e: 'surface', en: en }); } });
        p.fire -= dt; if (p.fire <= 0) { var hit = false; g.enemies.forEach(function (en) { if (!en.dead && !en.fly && !en.under && en.lane === y && Math.abs(en.x - x) < 0.6) { damage(g, en, d.dmg, { beam: 1 }); hit = true; } }); p.fire = d.rate; if (hit) g.ev.push({ e: 'spike', p: p }); } continue; }
      if (!d.rate) continue;
      p.fire -= dt; if (p.fire > 0) continue;
      if (p.k === 'bell') { var any = false; g.enemies.forEach(function (en) { if (!en.dead && en.lane === y && en.x > x - 0.5 && en.x < COLS) { en.stun = d.stun; any = true; } }); if (any) { p.fire = d.rate; g.ev.push({ e: 'ring', p: p }); } else p.fire = 0.5; continue; }
      if (p.k === 'gust') { var pushed = false; g.enemies.forEach(function (en) { if (!en.dead && en.lane === y && en.x > x && en.x < COLS && !E[en.k].boss) { en.x = Math.min(COLS + 0.2, en.x + d.push * (en.k === 'brute' ? 0.4 : 1)); en.bite = null; pushed = true; } }); if (pushed) { p.fire = d.rate; g.ev.push({ e: 'gust', p: p }); } else p.fire = 0.5; continue; }
      if (p.k === 'moth') {
        var tg = null; g.enemies.forEach(function (en) { if (!en.dead && !en.under && Math.abs(en.lane - y) <= 1 && en.x > x - 0.3 && en.x < COLS + 0.2 && (!tg || en.x < tg.x)) tg = en; });
        if (tg) { var s = { id: g.id++, k: 'moth', x: x + 0.3, y: y, ty: tg.lane, tgt: tg.id, dmg: d.dmg, spd: 4.5, homing: 1 }; g.shots.push(s); g.ev.push({ e: 'shot', s: s, p: p }); p.fire = d.rate; } else p.fire = 0.3;
        continue;
      }
      var target = front(g, y, x, false);
      if (!target) { p.fire = 0.2; continue; }
      if (d.beam) { g.enemies.forEach(function (en) { if (!en.dead && en.lane === y && en.x > x && en.x < COLS + 0.2 && !en.under) damage(g, en, d.dmg, { beam: 1 }); }); g.ev.push({ e: 'beam', p: p }); p.fire = d.rate; continue; }
      if (d.lob) { var s2 = { id: g.id++, k: 'star', x: x + 0.3, y: y, tx: target.x, ty: target.lane, t: 0, dur: 0.9, dmg: d.dmg, lob: 1 }; g.shots.push(s2); g.ev.push({ e: 'shot', s: s2, p: p }); p.fire = d.rate; continue; }
      var sh = { id: g.id++, k: p.k === 'frost' ? 'ice' : 'thorn', x: x + 0.35, y: y, dmg: d.dmg, spd: 5, slow: !!d.slow };
      g.shots.push(sh); g.ev.push({ e: 'shot', s: sh, p: p });
      if (d.twin) { var sh2 = { id: g.id++, k: 'thorn', x: x + 0.05, y: y, dmg: d.dmg, spd: 5 }; g.shots.push(sh2); g.ev.push({ e: 'shot', s: sh2, p: p }); }
      p.fire = d.rate;
    }
    /* shots */
    for (i = g.shots.length - 1; i >= 0; i--) {
      var s3 = g.shots[i], done = false;
      if (s3.lob) {
        s3.t += dt; if (s3.t >= s3.dur) { g.enemies.forEach(function (en) { if (!en.dead && !en.under && Math.abs(en.lane - s3.ty) <= 1 && Math.abs(en.x - s3.tx) < 0.9) damage(g, en, en.lane === s3.ty ? s3.dmg : s3.dmg * 0.5, { lob: 1 }); }); g.ev.push({ e: 'splash', s: s3 }); done = true; }
      } else if (s3.homing) {
        var tg2 = null; for (var q = 0; q < g.enemies.length; q++) if (g.enemies[q].id === s3.tgt && !g.enemies[q].dead) tg2 = g.enemies[q];
        if (!tg2) { done = true; g.ev.push({ e: 'fizz', s: s3 }); }
        else { var dx = tg2.x - s3.x, dy = tg2.lane - s3.y, dl = Math.sqrt(dx * dx + dy * dy); if (dl < 0.25) { damage(g, tg2, s3.dmg); g.ev.push({ e: 'hit', s: s3, en: tg2 }); done = true; } else { s3.x += dx / dl * s3.spd * dt; s3.y += dy / dl * s3.spd * dt; } }
      } else {
        s3.x += s3.spd * dt;
        var hitE = null; for (var q2 = 0; q2 < g.enemies.length; q2++) { var en2 = g.enemies[q2]; if (en2.dead || en2.under || en2.lane !== s3.y || en2.x > COLS + 0.1) continue; if (Math.abs(en2.x - s3.x) < 0.22 && (!hitE || en2.x < hitE.x)) hitE = en2; }
        if (hitE) { damage(g, hitE, s3.dmg, { slow: s3.slow }); g.ev.push({ e: 'hit', s: s3, en: hitE }); done = true; }
        else if (s3.x > COLS + 0.5) done = true;
      }
      if (done) { g.shots.splice(i, 1); g.ev.push({ e: 'shotGone', s: s3 }); }
    }
    /* the Murk walks */
    for (i = 0; i < g.enemies.length; i++) {
      var en3 = g.enemies[i]; if (en3.dead) continue; var e = E[en3.k];
      if (en3.stun > 0) { en3.stun -= dt; continue; }
      if (en3.slow > 0) en3.slow -= dt;
      var spd = e.spd * (en3.slow > 0 ? 0.5 : 1);
      if (en3.under) { en3.x -= spd * 1.6 * dt; var colR = lastPlantCol(g, en3.lane), popAt = colR < 1 ? 4 : Math.max(1.4, colR - 0.6); if (en3.x <= popAt) { en3.under = false; en3.x = Math.max(0.2, en3.x); g.ev.push({ e: 'surface', en: en3 }); } continue; }
      var cx = Math.round(en3.x - 0.35), tile = cx >= 0 && cx < COLS ? g.grid[en3.lane][cx] : null;
      if (tile && (tile.k === 'spike' || tile.k === 'ember' || en3.fly && (tile.k === 'bramble' || tile.k === 'warden'))) tile = null;
      if (tile && !en3.leapt) { en3.leapt = true; en3.x = cx - 0.45; g.ev.push({ e: 'leap', en: en3, over: tile }); continue; }
      if (tile && Math.abs(en3.x - 0.35 - cx) < 0.5) {
        var bite = e.bite * dt * (e.boss ? 1 : 1);
        tile.hp -= bite; en3.biting = tile.id;
        if (D[tile.k].thorns) damage(g, en3, D[tile.k].thorns * dt);
        if (e.steal && (tile.k === 'glowcap' || tile.k === 'orchid') && !en3.stole) { en3.stole = 1; g.glow = Math.max(0, g.glow - 25); g.ev.push({ e: 'steal', en: en3 }); }
        if (tile.hp <= 0) { g.grid[en3.lane][cx] = null; g.ev.push({ e: 'gone', p: tile, eaten: 1 }); en3.biting = 0; }
        continue;
      }
      en3.biting = 0;
      en3.x -= spd * dt;
      if (e.boss && g.r() < dt * 0.08) { spawnEnemy(g, { k: 'shade', lane: Math.max(0, Math.min(4, en3.lane + (g.r() < .5 ? -1 : 1))) }); }
      if (en3.x < -0.2) {
        if (g.carts[en3.lane]) { g.carts[en3.lane] = 0; g.ev.push({ e: 'cart', lane: en3.lane }); g.enemies.forEach(function (o) { if (!o.dead && o.lane === en3.lane && o.x < COLS) { if (E[o.k].boss) damage(g, o, 2500, { beam: 1 }); else damage(g, o, 99999, { beam: 1 }); } }); }
        else { g.over = -1; g.lost = 1; g.ev.push({ e: 'lose', en: en3 }); return; }
      }
    }
    g.enemies = g.enemies.filter(function (en4) { return !en4.dead; });
    if (g.si >= S.spawns.length && !g.enemies.length) { g.over = 1; g.ev.push({ e: 'win' }); }
  };
  function lastPlantCol(g, lane) { for (var x = COLS - 1; x >= 0; x--) if (g.grid[lane][x] && g.grid[lane][x].k !== 'spike') return x; return -1; }
  function firstPlantCol(g, lane) { for (var x = 0; x < COLS; x++) if (g.grid[lane][x] && g.grid[lane][x].k !== 'spike') return x; return -1; }
  LD.progress = function (g) { return Math.min(1, g.si / Math.max(1, g.total)); };
  LD.stars = function (g) { var carts = g.carts.reduce(function (a, b) { return a + b; }, 0), lanes = g.S.lanes.length, used = lanes - g.S.lanes.filter(function (l) { return g.carts[l]; }).length; return used === 0 ? 3 : (used === 1 ? 2 : 1); };

  /* ---------- a simple keeper (used by the fairness bot and the "suggest" button) ---------- */
  LD.botLoadout = function (S, n) {
    var want = ['glowcap', 'thorn', 'bramble', 'twin', 'frost', 'lotus', 'gourd', 'moth', 'ember', 'orchid', 'warden', 'bell', 'spike', 'gust'];
    if (S.spawns.some(function (s) { return s.k === 'burrow'; })) want.splice(3, 0, 'spike');
    if (S.spawns.some(function (s) { return s.k === 'moth'; })) want.splice(3, 0, 'moth');
    want = want.filter(function (k, i) { return want.indexOf(k) === i; });
    return want.filter(function (k) { return S.unlocked.indexOf(k) >= 0; }).slice(0, n || 7);
  };
  LD.botAct = function (g, load) {
    var S = g.S, lanes = S.lanes, eco = 0, threat = {}, x, y;
    for (y = 0; y < 5; y++) for (x = 0; x < 9; x++) { var p = g.grid[y][x]; if (p && (p.k === 'glowcap' || p.k === 'orchid')) eco += p.k === 'orchid' ? 2 : 1; }
    lanes.forEach(function (l) { threat[l] = 0; });
    g.enemies.forEach(function (en) { if (threat[en.lane] != null) threat[en.lane] += (en.hp + en.shell + en.guard) * (1 + (9 - en.x) / 6); });
    function dps(l) { var s = 0; for (var x2 = 0; x2 < 9; x2++) { var p2 = g.grid[l][x2]; if (!p2) continue; var d = D[p2.k]; if (d.dmg && d.rate && !d.ground) s += d.dmg / d.rate * (d.twin ? 2 : 1) * (d.beam ? 1.5 : 1); } return s; }
    function has(k) { return load.indexOf(k) >= 0; }
    function tryPlant(k, l, xs) { for (var i = 0; i < xs.length; i++) if (!LD.canPlant(g, k, xs[i], l)) { LD.plant(g, k, xs[i], l); return true; } return false; }
    /* urgent: something close with weak defence */
    var worst = null, wv = 0;
    lanes.forEach(function (l) { var need = threat[l] / Math.max(10, dps(l) * 6); if (need > wv) { wv = need; worst = l; } });
    var near = g.enemies.filter(function (en) { return en.x < 3.2 && !en.dead && !en.under; });
    if (near.length && has('ember') && !g.cd.ember && g.glow >= 150) { var en = near[0]; var ex = Math.max(0, Math.min(8, Math.round(en.x))); for (var dx = 0; dx <= 1; dx++) if (!LD.canPlant(g, 'ember', ex + dx, en.lane)) { LD.plant(g, 'ember', ex + dx, en.lane); return; } }
    if (worst != null && wv > 1.1) {
      var heavy = g.enemies.some(function (en) { return en.lane === worst && en.x < 6.5 && (en.hp + en.shell + en.guard) > 500; });
      if (heavy && has('bramble') && g.glow >= 50) { var fx = 3; for (var x3 = 8; x3 >= 0; x3--) if (g.grid[worst][x3]) { fx = x3 + 1; break; } if (fx <= 6 && tryPlant('bramble', worst, [fx, fx + 1])) return; }
      var order = ['lotus', 'twin', 'gourd', 'frost', 'moth', 'thorn'].filter(has);
      for (var o = 0; o < order.length; o++) if (tryPlant(order[o], worst, [1, 2, 3, 4, 0, 5])) return;
      if (g.glow < 100) return;
    }
    if (eco < (S.sky ? 6 : 8) && has('glowcap') && g.glow >= 50) { var l0 = lanes[eco % lanes.length]; if (tryPlant('glowcap', l0, [0, 1])) return; for (var j = 0; j < lanes.length; j++) if (tryPlant('glowcap', lanes[j], [0, 1])) return; }
    if (has('spike') && g.glow >= 150 && S.spawns.some(function (s) { return s.k === 'burrow' && s.t > g.t - 5; })) { for (var j2 = 0; j2 < lanes.length; j2++) { var ln = lanes[j2], hasSp = false; for (var x5 = 0; x5 < 9; x5++) if (g.grid[ln][x5] && g.grid[ln][x5].k === 'spike') hasSp = true; if (!hasSp && tryPlant('spike', ln, [6, 5, 7])) return; } }
    if (g.glow >= 300) {
      var best = null, bv = 1e9; lanes.forEach(function (l) { var v = dps(l) - threat[l] / 400; if (v < bv) { bv = v; best = l; } });
      var order2 = ['lotus', 'twin', 'gourd', 'frost', 'moth', 'thorn'].filter(has);
      for (var o2 = 0; o2 < order2.length; o2++) if (tryPlant(order2[o2], best, [1, 2, 3, 4, 5])) return;
    }
  };
  LD.simulate = function (S, seed, maxT) {
    var g = LD.create(S, seed), load = LD.botLoadout(S, 8), acc = 0;
    while (!g.over && g.t < (maxT || 600)) {
      LD.step(g, 1 / 15); acc += 1 / 15; g.ev.length = 0;
      for (var i = g.motes.length - 1; i >= 0; i--) if (g.motes[i].life < 8.5) LD.collect(g, g.motes[i].id);
      if (acc >= 0.5) { acc = 0; LD.botAct(g, load); }
    }
    return { win: g.over === 1, carts: g.carts.reduce(function (a, b) { return a + b; }, 0), t: g.t };
  };

  if (typeof module !== 'undefined') module.exports = LD; else root.LD = LD;
})(this);
