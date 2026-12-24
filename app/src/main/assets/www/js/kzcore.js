/* Kizuna Isles: pure game logic (no DOM). 500 original creatures, 16 types, moves, battles, catching, growth. */
(function (root) {
  var KZ = {};
  function rng(a) { a = a >>> 0 || 1; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  KZ.rng = rng;
  function pick(a, r) { return a[Math.floor(r() * a.length)]; }

  /* ---------------- types ---------------- */
  KZ.TYPES = ['Flame', 'Tide', 'Leaf', 'Volt', 'Frost', 'Stone', 'Gale', 'Venom', 'Spirit', 'Shadow', 'Light', 'Metal', 'Beast', 'Mind', 'Wyrm', 'Fae'];
  KZ.TCOL = ['#ff6a3a', '#3aa8ff', '#4ad06a', '#ffd23a', '#8ae8ff', '#b8956a', '#a8d8ff', '#b05ae0', '#8a7aff', '#4a3a6a', '#fff0a0', '#a8b4c8', '#e8a878', '#ff7ad0', '#6a5aff', '#ffa8e0'];
  KZ.TICON = ['🔥', '🌊', '🍃', '⚡', '❄️', '🪨', '🌪️', '☠️', '👻', '🌑', '✨', '⚙️', '🐾', '🔮', '🐉', '🧚'];
  var STRONG = { Flame: ['Leaf', 'Frost', 'Metal', 'Venom'], Tide: ['Flame', 'Stone', 'Metal'], Leaf: ['Tide', 'Stone', 'Volt'], Volt: ['Tide', 'Gale', 'Metal'], Frost: ['Leaf', 'Gale', 'Wyrm', 'Stone'], Stone: ['Flame', 'Volt', 'Gale', 'Frost'], Gale: ['Leaf', 'Venom', 'Beast'], Venom: ['Leaf', 'Fae', 'Beast'], Spirit: ['Mind', 'Spirit', 'Light'], Shadow: ['Mind', 'Spirit', 'Fae'], Light: ['Shadow', 'Spirit', 'Venom'], Metal: ['Frost', 'Stone', 'Fae'], Beast: ['Mind', 'Leaf'], Mind: ['Venom', 'Beast'], Wyrm: ['Wyrm', 'Volt', 'Gale'], Fae: ['Wyrm', 'Shadow', 'Beast'] };
  var WEAK = { Flame: ['Tide', 'Stone', 'Flame', 'Wyrm'], Tide: ['Leaf', 'Tide', 'Wyrm'], Leaf: ['Flame', 'Gale', 'Venom', 'Leaf', 'Metal'], Volt: ['Leaf', 'Volt', 'Wyrm'], Frost: ['Tide', 'Frost', 'Metal'], Stone: ['Metal'], Gale: ['Volt', 'Stone', 'Metal'], Venom: ['Venom', 'Stone', 'Spirit'], Spirit: ['Shadow'], Shadow: ['Shadow', 'Light'], Light: ['Metal', 'Light'], Metal: ['Flame', 'Tide', 'Metal'], Beast: ['Stone', 'Metal'], Mind: ['Mind', 'Metal'], Wyrm: ['Metal'], Fae: ['Flame', 'Venom', 'Metal'] };
  var IMMUNE = { Beast: ['Spirit'], Spirit: ['Beast'], Volt: [], Stone: [] };
  IMMUNE.Volt = []; KZ.eff = function (at, dt) {
    var a = KZ.TYPES[at], d = KZ.TYPES[dt];
    if (IMMUNE[a] && IMMUNE[a].indexOf(d) >= 0) return 0;
    if (STRONG[a].indexOf(d) >= 0) return 2; if (WEAK[a].indexOf(d) >= 0) return 0.5; return 1;
  };
  KZ.effAll = function (at, types) { return types.reduce(function (m, t) { return m * KZ.eff(at, t); }, 1); };

  /* ---------------- moves: 8 per type ---------------- */
  var MN = [
    ['Ember Nip', 'Cinder Lash', 'Kindle', 'Flare Fang', 'Blaze Wheel', 'Smoke Veil', 'Inferno Drum', 'Sunfall Pyre'],
    ['Bubble Spit', 'Ripple Slap', 'Rain Hymn', 'Tide Fang', 'Whirl Current', 'Mist Veil', 'Torrent Cannon', 'Ocean’s Wrath'],
    ['Leaf Flick', 'Vine Snap', 'Spore Cloud', 'Petal Storm', 'Root Crush', 'Photosynth', 'Thorn Volley', 'Verdant Bloom'],
    ['Static Pop', 'Spark Dash', 'Charge Up', 'Thunder Fang', 'Arc Lance', 'Jolt Wave', 'Storm Rail', 'Heaven’s Bolt'],
    ['Frost Breath', 'Ice Shard', 'Snow Veil', 'Glacier Fang', 'Hail Spiral', 'Freezing Gaze', 'Blizzard Wall', 'Winter’s End'],
    ['Pebble Toss', 'Rock Bash', 'Harden Shell', 'Boulder Roll', 'Quake Stomp', 'Sand Veil', 'Mountain Fall', 'Titan Crush'],
    ['Gust Peck', 'Wing Slice', 'Tailwind', 'Cyclone Dive', 'Sky Cutter', 'Feather Dance', 'Tempest Ring', 'Heaven Gale'],
    ['Toxic Nip', 'Sludge Shot', 'Venom Mist', 'Fang of Rot', 'Acid Rain', 'Corrode', 'Plague Bloom', 'Hydra Bite'],
    ['Wisp Tap', 'Soul Lantern', 'Haunt', 'Phantom Claw', 'Grave Chill', 'Spirit Mend', 'Wraith Choir', 'Yomi Gate'],
    ['Shade Bite', 'Night Slash', 'Dark Pact', 'Umbra Claw', 'Eclipse Fang', 'Smoke Bomb', 'Void Rend', 'Black Moon'],
    ['Glimmer', 'Prism Ray', 'Halo', 'Radiant Fang', 'Sun Lance', 'Dazzle', 'Aurora Burst', 'Dawn Judgment'],
    ['Iron Tap', 'Steel Claw', 'Iron Wall', 'Gear Grind', 'Blade Spin', 'Polish', 'Meteor Hammer', 'Titan Forge'],
    ['Pounce', 'Scratch', 'Howl', 'Body Slam', 'Wild Charge', 'Rest', 'Feral Rush', 'Primal Roar'],
    ['Psy Pulse', 'Mind Spike', 'Focus', 'Dream Lance', 'Psy Storm', 'Lull', 'Astral Crush', 'Thousand Eyes'],
    ['Wyrm Breath', 'Scale Rake', 'Wyrm Dance', 'Drake Fang', 'Coil Strike', 'Ancient Roar', 'Sky Serpent', 'Sovereign Wrath'],
    ['Fairy Wink', 'Moon Petal', 'Charm', 'Starlit Kiss', 'Fae Ring', 'Wish', 'Moonlit Rain', 'Faerie Court']
  ];
  /* status move effects per type: slot 2 and slot 5 */
  var FX2 = ['atk+', 'heal', 'sleep', 'atk+', 'def+', 'def+', 'spd+', 'poison', 'stun', 'atk+', 'heal', 'def+', 'atk+', 'atk+', 'atk+spd+', 'foeatk-'];
  var FX5 = ['foeatk-', 'foeacc-', 'heal', 'stun', 'stun', 'foeacc-', 'foeatk-', 'foedef-', 'heal', 'foeacc-', 'stun', 'spd+', 'heal', 'sleep', 'foeatk-', 'heal'];
  var STYLE = ['orb', 'beam', 'slash', 'burst', 'wave', 'rain'];
  KZ.MOVES = [];
  MN.forEach(function (names, t) {
    var pw = [35, 50, 0, 65, 80, 0, 95, 115], acc = [100, 100, 100, 95, 95, 90, 90, 85];
    names.forEach(function (n, k) {
      var m = { id: KZ.MOVES.length, n: n, t: t, p: pw[k], acc: acc[k], pp: [30, 25, 15, 20, 15, 12, 10, 5][k], tier: k };
      if (!pw[k]) { m.fx = k === 2 ? FX2[t] : FX5[t]; m.acc = /sleep|stun|poison/.test(m.fx) ? 80 : 100; }
      else { m.style = STYLE[(t + k) % STYLE.length]; m.contact = /Fang|Claw|Bite|Slash|Bash|Pounce|Scratch|Slam|Charge|Rush|Nip|Tap|Rake|Strike|Peck|Dive|Roll|Stomp|Crush|Wheel|Dash|Slap|Snap|Lash/.test(n); }
      if (k === 1 && [0, 3, 7].indexOf(t) >= 0) m.ail = ['burn', 0, 0, 'stun', 0, 0, 0, 'poison'][t];
      if (k === 4 && t === 0) m.ail = 'burn';
      if (k === 4 && t === 4) m.ail = 'stun';
      m.ailP = 0.2;
      /* special move kinds for variety */
      if (m.p) {
        if (k === 0 && t % 3 === 0) m.k = 'first';
        if (k === 1 && t % 4 === 1) { m.k = 'multi'; m.p = 22; }
        if (k === 3) m.k = t % 3 === 1 ? 'drain' : (t % 3 === 2 ? 'crit' : 'first');
        if (k === 4 && t % 4 === 3) { m.k = 'multi'; m.p = 30; }
        if (k === 4 && t % 4 === 0) m.k = 'drain';
        if (k === 6) m.k = t % 2 ? 'recoil' : 'crit';
        if (k === 7 && t % 2 === 0) { m.k = 'recoil'; m.p = 125; }
      }
      KZ.MOVES.push(m);
    });
  });
  /* Kizuna Bursts: one per type, unlocked by the bond meter in battle (ids 128..143) */
  var BN = ['Inferno', 'Maelstrom', 'Overgrowth', 'Thunderclap', 'Whiteout', 'Landslide', 'Tempest', 'Plague', 'Requiem', 'Eclipse', 'Radiance', 'Ironfall', 'Stampede', 'Dreamfall', 'Dragon Soul', 'Starshower'];
  BN.forEach(function (n, t) { KZ.MOVES.push({ id: KZ.MOVES.length, n: 'Kizuna ' + n, t: t, p: 140, acc: 100, pp: 1, tier: 8, style: 'burst', k: 'burst' }); });
  KZ.KIND = { first: ['⚡', 'Strikes first'], multi: ['🔁', 'Hits 2–4 times'], drain: ['🩸', 'Heals you by half the damage'], crit: ['🎯', 'High critical chance'], recoil: ['💥', 'Huge power, hurts you a little'], burst: ['💗', 'Bond ultimate'] };
  KZ.move = function (id) { return KZ.MOVES[id]; };
  KZ.tmove = function (t, k) { return t * 8 + k; };

  /* ---------------- species: 500 ---------------- */
  var SYL = [
    ['hi', 'ka', 'en', 'ro', 'ga', 'bu', 'ho'], ['mi', 'na', 'shi', 'zu', 'u', 'se', 'ra'], ['ha', 'ki', 'mo', 'ri', 'no', 'ko', 'ba'], ['ra', 'ri', 'bi', 'ji', 'de', 'pi', 'ka'],
    ['yu', 'ki', 'hyo', 'sa', 'fu', 're', 'shi'], ['i', 'wa', 'go', 'do', 'ta', 'ga', 'mu'], ['ka', 'ze', 'so', 'ra', 'fu', 'hi', 'tsu'], ['do', 'ku', 'ja', 'su', 'me', 'bi', 'ne'],
    ['re', 'yo', 'mi', 'ta', 'ma', 'ko', 'nu'], ['ya', 'mi', 'ku', 'ro', 'ka', 'ge', 'zu'], ['hi', 'ka', 'ri', 'ko', 'sa', 'te', 'ru'], ['te', 'tsu', 'ga', 'ne', 'ko', 'gi', 'ba'],
    ['ku', 'ma', 'to', 'ra', 'po', 'chi', 'wa'], ['yu', 'me', 'sa', 'to', 'ri', 'ne', 'i'], ['ryu', 'ta', 'tsu', 'ga', 'ri', 'o', 'ki'], ['fu', 'wa', 'ri', 'mo', 'chi', 'ne', 'ha']
  ];
  var SUF = [['chi', 'ko', 'pi', 'mo', 'bo', 'ru', 'pu', 'ton'], ['ra', 'zan', 'ga', 'mon', 'rin', 'ren', 'jin', 'maru'], ['oh', 'zaru', 'gami', 'ryuu', 'kaiser', 'hime', 'tengu', 'dono']];
  var PLANS = ['quad', 'biped', 'serpent', 'bird', 'fish', 'blob', 'insect', 'quad', 'biped'];
  var PLAN_BY_TYPE = [['quad', 'biped', 'serpent'], ['fish', 'serpent', 'blob', 'quad'], ['quad', 'insect', 'blob', 'biped'], ['quad', 'bird', 'blob'], ['quad', 'bird', 'biped'], ['quad', 'biped', 'blob'], ['bird', 'bird', 'insect'], ['serpent', 'insect', 'blob'], ['blob', 'serpent', 'bird'], ['quad', 'biped', 'bird'], ['bird', 'blob', 'quad'], ['biped', 'insect', 'quad'], ['quad', 'quad', 'biped'], ['biped', 'blob', 'bird'], ['serpent', 'quad', 'bird'], ['biped', 'insect', 'blob']];
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function mixc(a, b, t) { var x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16); var r = [16, 8, 0].map(function (s) { var p = x >> s & 255, q = y >> s & 255; return Math.round(p + (q - p) * t); }); return '#' + r.map(function (v) { return (v < 16 ? '0' : '') + v.toString(16); }).join(''); }
  KZ.mixc = mixc;
  KZ.SP = []; KZ.LINES = [];
  (function gen() {
    var r = rng(4242), used = {}, id = 0;
    /* 15 guardians are fixed and legendary, made last; lines fill the rest */
    var lines = [];
    var n = 0, li = 0;
    while (n < 485) {
      var t1 = li % 16, rr = r(), stages = rr < 0.55 ? 3 : (rr < 0.88 ? 2 : 1);
      if (n + stages > 485) stages = 485 - n;
      var t2 = r() < 0.42 ? Math.floor(r() * 16) : -1; if (t2 === t1) t2 = -1;
      lines.push({ t1: t1, t2: t2, stages: stages, seed: Math.floor(r() * 1e9) }); n += stages; li++;
    }
    lines.forEach(function (L, lIdx) {
      var lr = rng(L.seed), plan = pick(PLAN_BY_TYPE[L.t1], lr), root;
      for (var tries = 0; tries < 30; tries++) { root = pick(SYL[L.t1], lr) + pick(SYL[L.t2 >= 0 ? L.t2 : L.t1], lr); if (!used[root]) break; root += pick(SYL[(L.t1 + 3) % 16], lr); if (!used[root]) break; }
      used[root] = 1;
      var col = KZ.TCOL[L.t1], col2 = L.t2 >= 0 ? KZ.TCOL[L.t2] : mixc(col, '#ffffff', 0.55);
      var base = mixc(col, pick(['#ffffff', '#ffe8d0', '#2a2040', '#c8a080'], lr), 0.25 + lr() * 0.3);
      var genome = { plan: plan, body: base, belly: mixc(col2, '#ffffff', 0.4), acc: col2, eye: pick(['#2a1a3a', '#1a3a6a', '#6a1a1a', '#1a5a3a'], lr), ear: Math.floor(lr() * 5), tail: Math.floor(lr() * 5), horn: Math.floor(lr() * 4), wing: plan === 'bird' || lr() < 0.15 ? 1 : 0, spots: lr() < 0.4, mane: lr() < 0.3, glow: [0, 3, 8, 10, 13, 15].indexOf(L.t1) >= 0, fat: 0.85 + lr() * 0.35, seed: L.seed };
      var stat = { quad: [0, 1, 0, 1], biped: [0, 1, 1, -1], serpent: [1, 1, -1, 0], bird: [-1, 0, -1, 2], fish: [1, -1, 0, 1], blob: [2, -1, 1, -1], insect: [-1, 1, 1, 0] }[plan];
      var lineIds = [];
      for (var s = 0; s < L.stages; s++) {
        var total = (L.stages === 1 ? 470 : [290, 405, 525][s]) + Math.floor(lr() * 30);
        var w = [1, 1, 1, 1].map(function (v, k) { return 1 + stat[k] * 0.18 + (lr() - 0.5) * 0.25; }), sum = w.reduce(function (a, b) { return a + b; }, 0);
        var bs = w.map(function (v) { return Math.round(v / sum * total / 1.35); });
        bs[0] = Math.round(bs[0] * 1.35);
        var name = cap(root + SUF[L.stages === 1 ? 2 : (s === 1 && L.stages === 2 ? 2 : s)][Math.floor(lr() * 8)]);
        while (used['n' + name]) name = name + pick(['a', 'o', 'n'], lr);
        used['n' + name] = 1;
        var sp = { id: KZ.SP.length, n: name, t: L.t2 >= 0 ? [L.t1, L.t2] : [L.t1], b: { hp: bs[0], atk: bs[1], def: bs[2], spd: bs[3] }, line: lIdx, stage: s, stages: L.stages, g: Object.assign({}, genome, { size: [0.7, 1.0, 1.35][L.stages === 1 ? 1 : s] * (L.stages === 2 && s === 1 ? 1.25 : 1), stage: s }), evo: null, xp: [60, 140, 220][s] + (L.stages === 1 ? 80 : 0), rate: [190, 90, 45][L.stages === 1 ? 2 : s] };
        if (s > 0) KZ.SP[sp.id - 1].evo = { to: sp.id, lv: s === 1 ? 14 + Math.floor(lr() * 10) : 32 + Math.floor(lr() * 10) };
        KZ.SP.push(sp); lineIds.push(sp.id);
      }
      KZ.LINES.push(lineIds);
    });
    /* guardians */
    var GN = ['Sakuramori', 'Kazanoh', 'Watatsume', 'Raikazeon', 'Yukihime', 'Iwagane', 'Fujikaze', 'Numahebi', 'Tsukiyomori', 'Kagegarasu', 'Amahikari', 'Kanetengu', 'Ookamigami', 'Yumekane', 'Ryujinmaru'];
    var GT = [[2, 15], [0, 5], [1, 14], [3, 6], [4, 8], [5, 11], [6, 10], [7, 9], [8, 13], [9, 6], [10, 0], [11, 5], [12, 15], [13, 10], [14, 1]];
    var GP = ['quad', 'quad', 'serpent', 'bird', 'biped', 'quad', 'bird', 'serpent', 'biped', 'bird', 'bird', 'biped', 'quad', 'biped', 'serpent'];
    GN.forEach(function (n, i) {
      var t = GT[i], col = KZ.TCOL[t[0]];
      KZ.SP.push({ id: KZ.SP.length, n: n, t: t, b: { hp: 125, atk: 108, def: 98, spd: 96 }, line: -1, stage: 2, stages: 1, legend: i, g: { plan: GP[i], body: mixc(col, '#ffffff', 0.15), belly: mixc(KZ.TCOL[t[1]], '#ffffff', 0.3), acc: KZ.TCOL[t[1]], eye: '#ffe27a', ear: i % 5, tail: (i + 2) % 5, horn: 1 + i % 3, wing: GP[i] === 'bird' ? 1 : 0, spots: false, mane: true, glow: true, fat: 1, size: 1.7, stage: 2, seed: 900 + i }, evo: null, xp: 340, rate: 3 });
    });
  })();
  KZ.N = KZ.SP.length;

  /* learnset: own type moves by level, plus Beast basics, plus secondary type */
  KZ.learnset = function (sp) {
    var S = KZ.SP[sp], t1 = S.t[0], t2 = S.t[1], L = [[1, KZ.tmove(12, 0)], [1, KZ.tmove(t1, 0)], [5, KZ.tmove(t1, 2)], [9, KZ.tmove(t1, 1)], [16, KZ.tmove(t1, 3)], [22, t2 != null ? KZ.tmove(t2, 1) : KZ.tmove(12, 2)], [27, KZ.tmove(t1, 5)], [31, KZ.tmove(t1, 4)], [38, t2 != null ? KZ.tmove(t2, 4) : KZ.tmove(12, 4)], [44, KZ.tmove(t1, 6)], [55, KZ.tmove(t1, 7)]];
    if (S.legend != null) L = L.map(function (x) { return [Math.max(1, x[0] - 20), x[1]]; });
    return L;
  };

  /* ---------------- monsters ---------------- */
  KZ.stat = function (b, lv, k) { return k === 'hp' ? Math.floor(2 * b * lv / 100) + lv + 10 : Math.floor(2 * b * lv / 100) + 5; };
  KZ.xpFor = function (lv) { return Math.floor(lv * lv * lv * 0.8); };
  KZ.make = function (sp, lv, r) {
    r = r || Math.random;
    var m = { sp: sp, lv: lv, xp: KZ.xpFor(lv), status: null, bond: 0, uid: Math.floor(r() * 1e9) };
    KZ.recalc(m); m.hp = m.maxhp;
    var known = KZ.learnset(sp).filter(function (x) { return x[0] <= lv; }).map(function (x) { return x[1]; });
    known = known.filter(function (v, i) { return known.indexOf(v) === i; }).slice(-4);
    m.moves = known.map(function (id) { return { id: id, pp: KZ.MOVES[id].pp }; });
    return m;
  };
  KZ.recalc = function (m) {
    var b = KZ.SP[m.sp].b, old = m.maxhp;
    m.maxhp = KZ.stat(b.hp, m.lv, 'hp'); m.atk = KZ.stat(b.atk, m.lv); m.def = KZ.stat(b.def, m.lv); m.spd = KZ.stat(b.spd, m.lv);
    if (old && m.hp != null) m.hp = Math.min(m.maxhp, m.hp + (m.maxhp - old));
  };
  KZ.heal = function (m) { m.hp = m.maxhp; m.status = null; m.moves.forEach(function (x) { x.pp = KZ.MOVES[x.id].pp; }); };

  /* ---------------- battle ---------------- */
  /* B = { kind:'wild'|'trainer'|'boss', p:[party], e:[party], pi, ei, buffs:{p:{atk,def,spd,acc}, e:{...}}, over, r } */
  KZ.battle = function (party, foes, kind, seed) {
    var B = { kind: kind, p: party, e: foes, pi: party.findIndex(function (m) { return m.hp > 0; }), ei: 0, over: null, r: rng(seed || Date.now()), turn: 0, part: {} };
    B.bf = { p: KZ.nobuff(), e: KZ.nobuff() };
    B.part[B.pi] = 1;
    return B;
  };
  KZ.nobuff = function () { return { atk: 0, def: 0, spd: 0, acc: 0 }; };
  function mult(st) { return st >= 0 ? (2 + st) / 2 : 2 / (2 - st); }
  KZ.damage = function (a, d, mv, bfa, bfd, r, boss) {
    var S = KZ.SP[a.sp], D = KZ.SP[d.sp];
    var eff = KZ.effAll(mv.t, D.t), stab = S.t.indexOf(mv.t) >= 0 ? 1.5 : 1, crit = r() < (mv.k === 'crit' ? 0.3 : 0.0625) ? 1.5 : 1;
    var atk = a.atk * mult(bfa.atk) * (a.status === 'burn' ? 0.6 : 1), def = d.def * mult(bfd.def);
    var base = ((2 * a.lv / 5 + 2) * mv.p * atk / def) / 50 + 2;
    var dmg = Math.floor(base * stab * eff * crit * (0.85 + r() * 0.15) * (boss || 1));
    return { dmg: eff === 0 ? 0 : Math.max(1, dmg), eff: eff, crit: crit > 1 };
  };
  KZ.cur = function (B, side) { return side === 'p' ? B.p[B.pi] : B.e[B.ei]; };
  KZ.aiMove = function (B) {
    var me = B.e[B.ei], foe = B.p[B.pi], best = null, bs = -1, r = B.r;
    me.moves.forEach(function (m, i) {
      if (m.pp <= 0) return; var mv = KZ.MOVES[m.id], s;
      if (mv.p) { s = mv.p * KZ.effAll(mv.t, KZ.SP[foe.sp].t) * (KZ.SP[me.sp].t.indexOf(mv.t) >= 0 ? 1.5 : 1) * mv.acc / 100; }
      else { s = mv.fx === 'heal' ? (me.hp < me.maxhp * 0.4 ? 140 : 0) : (/sleep|stun|poison/.test(mv.fx) ? (foe.status ? 0 : 55) : (B.turn < 2 ? 50 : 10)); }
      s *= 0.75 + r() * 0.5;
      if (s > bs) { bs = s; best = i; }
    });
    return best == null ? -1 : best;
  };
  /* act: {k:'move', i} | {k:'swap', i} | {k:'item', item:'potion'|'charm', tier} | {k:'run'}  -> returns events */
  KZ.turn = function (B, act) {
    var ev = [], r = B.r; B.turn++;
    var pm = B.p[B.pi], em = B.e[B.ei];
    var eAct = { k: 'move', i: KZ.aiMove(B) };
    function speed(side) { var m = KZ.cur(B, side); return m.spd * mult(B.bf[side].spd) * (m.status === 'stun' ? 0.5 : 1); }
    if (act.k === 'run') {
      if (B.kind !== 'wild') { ev.push({ t: 'msg', s: 'There’s no running from this fight!' }); }
      else if (r() < 0.55 + (pm.spd - em.spd) / 200) { ev.push({ t: 'run' }); B.over = 'run'; return ev; }
      else ev.push({ t: 'msg', s: 'Couldn’t get away!' });
    } else if (act.k === 'swap') {
      B.pi = act.i; B.bf.p = KZ.nobuff(); B.part[B.pi] = 1; ev.push({ t: 'swap', side: 'p', i: act.i });
    } else if (act.k === 'item') {
      if (act.item === 'potion') { var tgt = B.p[act.i != null ? act.i : B.pi], h = Math.min(tgt.maxhp - tgt.hp, act.amt || 40); tgt.hp += h; ev.push({ t: 'heal', side: 'p', n: h, item: 1 }); }
      if (act.item === 'cure') { B.p[B.pi].status = null; ev.push({ t: 'msg', s: 'Status cured!' }); }
      if (act.item === 'charm') {
        if (B.kind !== 'wild') { ev.push({ t: 'msg', s: 'Guardians and trainers’ creatures can’t be charmed!' }); }
        else {
          var S = KZ.SP[em.sp], hpf = em.hp / em.maxhp, st = em.status === 'sleep' || em.status === 'stun' ? 2 : (em.status ? 1.5 : 1);
          var a = (1 - hpf * 2 / 3) * S.rate * (act.tier || 1) * st / 255, shakes = 0;
          var p1 = Math.pow(Math.min(1, a), 0.25);
          for (var s = 0; s < 3; s++) { if (r() < p1) shakes++; else break; }
          var ok = shakes === 3; ev.push({ t: 'charm', shakes: shakes, ok: ok, tier: act.tier });
          if (ok) { B.over = 'caught'; return ev; }
        }
      }
    }
    var pri = function (side, i) { var mm = side === 'p' ? (i === -2 ? null : (i >= 0 ? KZ.MOVES[B.p[B.pi].moves[i].id] : null)) : (i >= 0 ? KZ.MOVES[B.e[B.ei].moves[i].id] : null); return mm && mm.k === 'first' ? 1 : 0; };
    var pp1 = act.k === 'move' ? pri('p', act.i) : 0, pe1 = pri('e', eAct.i);
    var order = act.k === 'move' ? (pp1 !== pe1 ? (pp1 > pe1 ? ['p', 'e'] : ['e', 'p']) : (speed('p') >= speed('e') ? ['p', 'e'] : ['e', 'p'])) : ['e'];
    B.kz = B.kz || { p: 0 };
    for (var o = 0; o < order.length; o++) {
      var side = order[o], foe = side === 'p' ? 'e' : 'p', A = KZ.cur(B, side), D = KZ.cur(B, foe);
      if (A.hp <= 0 || D.hp <= 0) continue;
      var mi = side === 'p' ? act.i : eAct.i;
      if (side === 'p' && act.k !== 'move') continue;
      if (A.status === 'sleep') { if (r() < 0.34) { A.status = null; ev.push({ t: 'msg', side: side, s: KZ.SP[A.sp].n + ' woke up!' }); } else { ev.push({ t: 'msg', side: side, s: KZ.SP[A.sp].n + ' is fast asleep.', st: 'sleep' }); continue; } }
      if (A.status === 'stun' && r() < 0.25) { ev.push({ t: 'msg', side: side, s: KZ.SP[A.sp].n + ' is stunned and can’t move!', st: 'stun' }); continue; }
      var mv = mi >= 0 ? KZ.MOVES[A.moves[mi].id] : (mi === -2 && side === 'p' ? KZ.MOVES[128 + KZ.SP[A.sp].t[0]] : { n: 'Struggle', t: 12, p: 40, acc: 100, style: 'burst', contact: 1 });
      if (mi >= 0) A.moves[mi].pp--;
      if (mi === -2 && side === 'p') { B.kz.p = 0; B.kz.used = 1; ev.push({ t: 'burst', n: mv.n }); }
      var acc = mv.acc * mult(B.bf[side].acc);
      if (r() * 100 > acc) { ev.push({ t: 'move', side: side, mv: mv.id, n: mv.n, miss: 1 }); continue; }
      if (mv.p) {
        var dr = KZ.damage(A, D, mv, B.bf[side], B.bf[foe], r, B.kind === 'boss' && side === 'e' ? 1.1 : 1), hits = 1;
        if (mv.k === 'multi') { hits = 2 + Math.floor(r() * 3); for (var hk = 1; hk < hits; hk++) dr.dmg += KZ.damage(A, D, mv, B.bf[side], B.bf[foe], r, 1).dmg; if (dr.eff === 0) dr.dmg = 0; }
        D.hp = Math.max(0, D.hp - dr.dmg);
        var e = { t: 'move', side: side, mv: mv.id, n: mv.n, dmg: dr.dmg, eff: dr.eff, crit: dr.crit, hp: D.hp, hits: hits };
        if (mv.k === 'drain' && dr.dmg > 0) { var dh = Math.min(A.maxhp - A.hp, Math.ceil(dr.dmg / 2)); A.hp += dh; e.drain = dh; }
        if (mv.k === 'recoil' && dr.dmg > 0) { var rc = Math.max(1, Math.floor(dr.dmg / 4)); A.hp = Math.max(1, A.hp - rc); e.recoil = rc; }
        if (side === 'p') { var was = B.kz.p; B.kz.p = Math.min(100, B.kz.p + dr.dmg / D.maxhp * 60 + 6); if (was < 100 && B.kz.p >= 100 && !B.kz.used) e.kzfull = 1; }
        else { var was2 = B.kz.p; B.kz.p = Math.min(100, B.kz.p + dr.dmg / Math.max(1, D.maxhp) * 40); if (was2 < 100 && B.kz.p >= 100 && !B.kz.used) e.kzfull = 1; }
        if (mv.ail && !D.status && D.hp > 0 && r() < mv.ailP && KZ.SP[D.sp].t.indexOf(mv.t) < 0) { D.status = mv.ail; e.ail = mv.ail; }
        ev.push(e);
        if (D.hp <= 0) { ev.push({ t: 'faint', side: foe }); break; }
      } else {
        var e2 = { t: 'move', side: side, mv: mv.id, n: mv.n, fx: mv.fx };
        var fx = mv.fx;
        if (fx === 'heal') { var hh = Math.min(A.maxhp - A.hp, Math.floor(A.maxhp * 0.45)); A.hp += hh; e2.heal = hh; }
        else if (/^(sleep|stun|poison)$/.test(fx)) { if (D.status) e2.fail = 1; else { D.status = fx; e2.ail = fx; } }
        else if (fx.indexOf('foe') === 0) { var k = fx.slice(3, -1); B.bf[foe][k] = Math.max(-4, B.bf[foe][k] - 1); e2.debuff = k; }
        else { fx.split('+').filter(Boolean).forEach(function (k) { B.bf[side][k] = Math.min(4, B.bf[side][k] + 1); }); e2.buff = fx; }
        ev.push(e2);
      }
    }
    /* guardians awaken a second phase at half health */
    var gm = B.e[B.ei];
    if (B.kind === 'boss' && !B.phase2 && gm.hp > 0 && gm.hp < gm.maxhp * 0.5) { B.phase2 = 1; var hb = Math.floor(gm.maxhp * 0.2); gm.hp = Math.min(gm.maxhp, gm.hp + hb); gm.status = null; B.bf.e.atk = Math.min(4, B.bf.e.atk + 1); B.bf.e.def = Math.min(4, B.bf.e.def + 1); ev.push({ t: 'phase2', heal: hb, hp: gm.hp }); }
    /* end of turn: burn and poison */
    ['p', 'e'].forEach(function (side) { var m = KZ.cur(B, side); if (m.hp > 0 && (m.status === 'burn' || m.status === 'poison')) { var d = Math.max(1, Math.floor(m.maxhp / (m.status === 'poison' ? 8 : 12))); m.hp = Math.max(0, m.hp - d); ev.push({ t: 'dot', side: side, st: m.status, dmg: d, hp: m.hp }); if (m.hp <= 0) ev.push({ t: 'faint', side: side }); } });
    KZ.settle(B, ev);
    return ev;
  };
  /* after faints: xp, next foe, win/lose */
  KZ.settle = function (B, ev) {
    var em = B.e[B.ei];
    if (em.hp <= 0 && !em._done) {
      em._done = 1;
      var S = KZ.SP[em.sp], gain = Math.floor(S.xp * em.lv / 6 * 1.4 * (B.kind === 'wild' ? 1 : 1.5)), parts = Object.keys(B.part).map(Number).filter(function (i) { return B.p[i].hp > 0; });
      B.p.forEach(function (m, i) { if (m.hp <= 0) return; var on = parts.indexOf(i) >= 0; KZ.giveXp(m, Math.floor(gain * (on ? 1 : 0.5)), ev, i); if (on) m.bond = Math.min(255, (m.bond || 0) + 3); });
      var nx = B.e.findIndex(function (m) { return m.hp > 0; });
      if (nx < 0) { B.over = 'win'; ev.push({ t: 'win' }); return; }
      B.ei = nx; B.bf.e = KZ.nobuff(); B.part = {}; B.part[B.pi] = 1; ev.push({ t: 'swap', side: 'e', i: nx });
    }
    if (B.p[B.pi].hp <= 0) {
      if (!B.p.some(function (m) { return m.hp > 0; })) { B.over = 'lose'; ev.push({ t: 'lose' }); return; }
      ev.push({ t: 'needswap' });
    }
  };
  KZ.giveXp = function (m, n, ev, idx) {
    m.xp += n; ev && ev.push({ t: 'xp', i: idx, n: n });
    while (m.lv < 100 && m.xp >= KZ.xpFor(m.lv + 1)) {
      m.lv++; KZ.recalc(m); ev && ev.push({ t: 'level', i: idx, lv: m.lv });
      KZ.learnset(m.sp).forEach(function (x) { if (x[0] === m.lv && !m.moves.some(function (k) { return k.id === x[1]; })) { if (m.moves.length < 4) { m.moves.push({ id: x[1], pp: KZ.MOVES[x[1]].pp }); ev && ev.push({ t: 'learn', i: idx, mv: x[1] }); } else ev && ev.push({ t: 'learnq', i: idx, mv: x[1] }); } });
      var e = KZ.SP[m.sp].evo; if (e && m.lv >= e.lv) ev && ev.push({ t: 'evolve', i: idx, to: e.to });
    }
  };
  KZ.evolve = function (m) { var e = KZ.SP[m.sp].evo; if (!e) return; m.sp = e.to; KZ.recalc(m); };

  /* ---------------- world data: 15 islands ---------------- */
  KZ.ISLES = [
    { n: 'Hanami Isle', theme: 'sakura', lv: [2, 6], types: [2, 15, 12, 6], g: 0, sky: ['#ffd6e8', '#8ac8ff'], ground: '#8ad86a', tree: 'sakura' },
    { n: 'Kazan Isle', theme: 'volcano', lv: [7, 12], types: [0, 5, 12, 9], g: 1, sky: ['#ff8a5a', '#3a1a3a'], ground: '#6a5050', tree: 'ash' },
    { n: 'Umi Isle', theme: 'coast', lv: [11, 16], types: [1, 14, 6, 15], g: 2, sky: ['#a8e8ff', '#3a8aff'], ground: '#e8d8a0', tree: 'palm' },
    { n: 'Raiden Isle', theme: 'storm', lv: [15, 20], types: [3, 6, 11, 12], g: 3, sky: ['#6a7aa8', '#2a2a4a'], ground: '#7a8a7a', tree: 'pine' },
    { n: 'Yuki Isle', theme: 'snow', lv: [19, 24], types: [4, 8, 1, 15], g: 4, sky: ['#e8f4ff', '#9ab8e8'], ground: '#f4f8ff', tree: 'snowpine' },
    { n: 'Iwa Isle', theme: 'canyon', lv: [23, 28], types: [5, 11, 12, 0], g: 5, sky: ['#ffd8a0', '#c87a4a'], ground: '#c8a070', tree: 'dead' },
    { n: 'Sora Isle', theme: 'sky', lv: [27, 32], types: [6, 10, 15, 3], g: 6, sky: ['#ffffff', '#6ab8ff'], ground: '#b8f0a0', tree: 'cloud' },
    { n: 'Numa Isle', theme: 'swamp', lv: [31, 36], types: [7, 9, 2, 1], g: 7, sky: ['#8aa870', '#3a4a3a'], ground: '#5a6a40', tree: 'willow' },
    { n: 'Rei Isle', theme: 'shrine', lv: [35, 40], types: [8, 13, 9, 10], g: 8, sky: ['#3a2a6a', '#0a0a2a'], ground: '#4a5a6a', tree: 'maple' },
    { n: 'Kage Isle', theme: 'shadow', lv: [39, 44], types: [9, 8, 7, 6], g: 9, sky: ['#4a1a3a', '#0a0410'], ground: '#3a3040', tree: 'dead' },
    { n: 'Hikari Isle', theme: 'gold', lv: [43, 48], types: [10, 0, 15, 13], g: 10, sky: ['#fff0b0', '#ffb05a'], ground: '#f0e0a0', tree: 'ginkgo' },
    { n: 'Tetsu Isle', theme: 'forge', lv: [47, 52], types: [11, 5, 3, 0], g: 11, sky: ['#c8c0b8', '#5a5a6a'], ground: '#8a8a90', tree: 'pine' },
    { n: 'Kemono Isle', theme: 'wild', lv: [51, 56], types: [12, 2, 15, 5], g: 12, sky: ['#d8ffb0', '#5ab86a'], ground: '#6ab84a', tree: 'jungle' },
    { n: 'Yume Isle', theme: 'dream', lv: [55, 60], types: [13, 15, 8, 10], g: 13, sky: ['#ffc8f0', '#7a6aff'], ground: '#d8b8ff', tree: 'crystal' },
    { n: 'Ryugu Isle', theme: 'dragon', lv: [60, 68], types: [14, 1, 0, 4], g: 14, sky: ['#3a6aa8', '#0a1a3a'], ground: '#4a7a8a', tree: 'coral' }
  ];
  /* which species appear wild on each island: lines whose first type is one of the island's types, base stages early, evolved later */
  KZ.habitat = function (isle) {
    var I = KZ.ISLES[isle], out = [];
    KZ.LINES.forEach(function (ids, li) {
      var S = KZ.SP[ids[0]]; if (I.types.indexOf(S.t[0]) < 0) return;
      if ((li * 7 + isle * 3) % 3 === 0 && I.types.indexOf(S.t[0]) > 1) return;
      ids.forEach(function (id) { var sp = KZ.SP[id], minLv = sp.stage === 0 ? 0 : (KZ.SP[id - 1].evo.lv); if (minLv <= I.lv[1]) out.push(id); });
    });
    return out;
  };
  KZ.wild = function (isle, r) {
    var I = KZ.ISLES[isle], H = KZ.habitat(isle), sp = H[Math.floor(r() * H.length)], lv = I.lv[0] + Math.floor(r() * (I.lv[1] - I.lv[0] + 1));
    var S = KZ.SP[sp]; if (S.stage > 0) { var need = KZ.SP[sp - 1].evo.lv; if (lv < need) lv = Math.min(I.lv[1] + 2, need); }
    return KZ.make(sp, lv, r);
  };
  KZ.guardian = function (isle) { var sp = 485 + isle, I = KZ.ISLES[isle]; var g = KZ.make(sp, I.lv[1] - (isle === 0 ? 1 : 2)); g.boss = 1; return g; };
  KZ.STARTERS = function () {
    /* the first three-stage Leaf, Flame and Tide lines */
    return [2, 0, 1].map(function (t) { for (var i = 0; i < KZ.LINES.length; i++) { var L = KZ.LINES[i]; if (L.length === 3 && KZ.SP[L[0]].t[0] === t && KZ.SP[L[0]].t.length === 1) return L[0]; } return KZ.LINES[t][0]; });
  };

  if (typeof module !== 'undefined') module.exports = KZ; else root.KZ = KZ;
})(this);
