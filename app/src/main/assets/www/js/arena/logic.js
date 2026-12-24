/* Animal arena rules, with no drawing in them, so a fight can also be simulated thousands of times.
   Nobody gets hurt: "power" wears down nerve, and an animal that has had enough bows out and walks away. */
(function (root) {
  var L = {};
  L.PLACES = [['savanna', 'Savanna', '🌾'], ['jungle', 'Jungle', '🌴'], ['snow', 'Snowfield', '❄️'], ['river', 'Riverbank', '🏞️'], ['mountain', 'Rocky pass', '⛰️'], ['desert', 'Desert', '🏜️']];
  L.WEATHER = [['clear', 'Clear', '☀️'], ['rain', 'Rain', '🌧️'], ['storm', 'Storm', '⛈️'], ['fog', 'Fog', '🌫️'], ['heat', 'Heatwave', '🔥']];
  L.TIMES = [['day', 'Day', '☀️'], ['dusk', 'Sunset', '🌇'], ['night', 'Night', '🌙']];
  /* mass kg, sp speed, pw power, ar thick skin, st stamina, tm temper, ag agility, nt night sight, cold/heat tolerance, home: how it moves in [savanna, jungle, snow, river, mountain, desert] */
  function a(id, n, em, mass, sp, pw, ar, st, tm, ag, nt, cold, heat, home, r, sc, line) { return { id: id, n: n, em: em, mass: mass, sp: sp, pw: pw, ar: ar, st: st, tm: tm, ag: ag, nt: nt, cold: cold, heat: heat, home: home, r: r, sc: sc, line: line }; }
  L.ANIMALS = [
    a('lion', 'Lion', '🦁', 190, 7.6, 8.2, 1.1, 5, 0.8, 6, 0.9, 0.4, 0.8, [1.1, 0.95, 0.78, 0.88, 0.94, 0.95], 1.1, 1, 'Short, explosive bursts. Tires early.'),
    a('tiger', 'Tiger', '🐯', 220, 7.6, 8.6, 1.08, 5.4, 0.75, 6.6, 1, 0.8, 0.6, [0.96, 1.12, 1, 1.08, 0.98, 0.84], 1.1, 1, 'Loves water, darkness and thick cover.'),
    a('bear', 'Brown bear', '🐻', 400, 6.6, 8.8, 1.35, 6.4, 0.6, 4.2, 0.6, 1, 0.4, [0.94, 0.98, 1.08, 1.08, 1.06, 0.75], 1.25, 1, 'Thick fur, strong arms, never in a hurry.'),
    a('elephant', 'Elephant', '🐘', 5000, 5, 9.6, 1.7, 7, 0.4, 1.6, 0.4, 0.3, 0.8, [1.06, 0.95, 0.7, 1, 0.76, 0.92], 2.1, 0.92, 'The heaviest animal on land. Turns slowly.'),
    a('rhino', 'Rhino', '🦏', 2200, 6.8, 9.8, 1.7, 5, 0.9, 1.8, 0.3, 0.25, 0.85, [1.1, 0.82, 0.68, 0.92, 0.74, 0.98], 1.7, 1, 'A freight train with poor eyesight.'),
    a('hippo', 'Hippo', '🦛', 1800, 5.4, 9.4, 1.5, 4.6, 0.95, 2, 0.7, 0.25, 0.5, [0.94, 0.9, 0.62, 1.22, 0.66, 0.68], 1.7, 1, 'Short temper. King of any riverbank.'),
    a('croc', 'Crocodile', '🐊', 420, 5, 10, 1.55, 5.4, 0.7, 4.6, 0.95, 0.1, 0.8, [0.76, 0.92, 0.5, 1.3, 0.62, 0.72], 1.35, 1, 'Waits. Waits more. Then one huge snap.'),
    a('gorilla', 'Gorilla', '🦍', 170, 6, 7.8, 1.2, 5.6, 0.45, 5.8, 0.4, 0.4, 0.6, [0.92, 1.16, 0.78, 0.86, 1.06, 0.76], 1.05, 1, 'Clever, strong, prefers to scare you off.'),
    a('wolf', 'Wolf', '🐺', 45, 7.8, 5.8, 0.95, 9.4, 0.6, 7.4, 0.9, 1, 0.5, [1, 1.02, 1.16, 0.95, 1.08, 0.84], 0.8, 1, 'Never stops running. Wins the long ones.'),
    a('cheetah', 'Cheetah', '🐆', 55, 10, 5.4, 0.85, 3, 0.5, 8.6, 0.5, 0.2, 0.9, [1.14, 0.8, 0.7, 0.82, 0.82, 1.04], 0.85, 1, 'The fastest legs on Earth, for ten seconds.'),
    a('bull', 'Bull', '🐂', 900, 6.6, 8.6, 1.35, 5.6, 0.95, 2.4, 0.3, 0.7, 0.6, [1.08, 0.86, 0.84, 0.9, 0.86, 0.9], 1.35, 1, 'Head down, straight ahead.'),
    a('giraffe', 'Giraffe', '🦒', 1100, 7, 7.6, 1.1, 5.6, 0.25, 4, 0.5, 0.2, 0.9, [1.12, 0.78, 0.62, 0.78, 0.66, 0.96], 1.3, 0.85, 'One kick can end the argument.'),
    a('zebra', 'Zebra', '🦓', 330, 8.2, 6.4, 1.05, 7, 0.4, 6, 0.6, 0.3, 0.85, [1.12, 0.88, 0.76, 0.88, 0.86, 0.98], 1.05, 1, 'Stripes make every charge hard to judge.'),
    a('panda', 'Giant panda', '🐼', 110, 4.6, 6.8, 1.25, 4.4, 0.2, 4, 0.5, 0.9, 0.3, [0.86, 1.14, 1.04, 0.92, 1.06, 0.66], 1.05, 1, 'Would rather be eating. Bites like a bear.'),
    a('eagle', 'Eagle', '🦅', 6, 9.6, 4.6, 0.8, 6.4, 0.7, 9.6, 0.25, 0.8, 0.7, [1.06, 0.84, 1, 1.02, 1.2, 1.04], 0.7, 1.5, 'Attacks from the sky. Hates storms.'),
    a('penguin', 'Penguin', '🐧', 30, 4, 3.4, 1.05, 7.4, 0.4, 5, 0.6, 1, 0.1, [0.72, 0.7, 1.32, 1.24, 0.8, 0.55], 0.65, 1, 'Nobody expects the belly slide.'),
    a('capybara', 'Capybara', '🦫', 55, 5.6, 3.8, 1.05, 7, 0.05, 5, 0.6, 0.4, 0.6, [0.96, 1.08, 0.72, 1.26, 0.8, 0.76], 0.85, 1, 'So calm that others forget why they were angry.'),
    a('raccoon', 'Raccoon', '🦝', 9, 6, 3.6, 0.9, 6.6, 0.5, 8.4, 1, 0.8, 0.5, [0.96, 1.12, 0.94, 1.06, 1.06, 0.8], 0.6, 1, 'Quick hands and a plan.'),
    a('redpanda', 'Red panda', '🦊', 5, 6.2, 3, 0.9, 6.4, 0.3, 9, 0.9, 0.95, 0.3, [0.86, 1.16, 1.1, 0.88, 1.18, 0.66], 0.55, 1, 'Stands up tall to look frightening. Sort of works.'),
    a('rabbit', 'Rabbit', '🐰', 2, 8.8, 2, 0.75, 7.6, 0.1, 10, 0.8, 0.7, 0.5, [1.1, 0.94, 0.96, 0.84, 0.98, 0.9], 0.45, 1, 'Impossible to catch. Barely scratches back.'),
    a('hedgehog', 'Hedgehog', '🦔', 1, 3.4, 2, 2.4, 6.6, 0.1, 4, 0.95, 0.5, 0.5, [0.96, 1.06, 0.76, 0.76, 0.94, 0.94], 0.4, 1, 'Curls up. Now it is your problem.')
  ];
  L.by = {}; L.ANIMALS.forEach(function (x) { L.by[x.id] = x; });
  /* clever finds, not magic potions: each one changes one thing */
  L.FINDS = [
    ['mud', 'Mud coat', '🟤', 'Better grip in rain and on riverbanks, and harder to hold. Dries and cracks in the heat.'],
    ['echo', 'Echo shell', '🐚', 'Your sound comes from the wrong side. The first four charges against you miss.'],
    ['night', 'Night eyes', '👁️', 'A strip of owl feathers. Darkness and fog stop mattering.'],
    ['thistle', 'Thistle ring', '🌵', 'Big, heavy chargers slow down before they reach you.'],
    ['shade', 'Cool leaves', '🍃', 'Keeps you fresh in heat, so you tire more slowly.'],
    ['burst', 'Cheetah’s burst', '⚡', 'A borrowed instinct: your charges are much faster, but cost more breath.'],
    ['memory', 'Elephant’s memory', '🧠', 'A borrowed instinct: every move you see once, you dodge better the next time.'],
    ['curl', 'Hedgehog’s curl', '🌀', 'A borrowed instinct: brace, and part of the push goes back to the other animal.']
  ];
  var PI = L.PLACES.map(function (p) { return p[0]; });
  /* turn an animal plus today's conditions into fighting numbers; "why" records what mattered */
  L.fit = function (id, env, find, foe) {
    var s = L.by[id] || id, w = [], f = { spec: s, id: s.id, sp: s.sp, pw: s.pw, ar: s.ar, hp: 74 + 7 * Math.log(s.mass + 1) / Math.LN10, st: 40 + s.st * 11, ag: s.ag, tm: s.tm, eye: 1, tire: 1, find: find || null, echo: find === 'echo' ? 4 : 0, r: s.r };
    if (s.mass > 700) f.tire = 1.28; f.big = s.mass; f.hpMax = f.hp; f.stMax = f.st; var h = s.home[PI.indexOf(env.place)]; f.sp *= h; f.ag *= h; f.pw *= h; f.hp *= Math.pow(h, 0.5);
    if (h >= 1.08) w.push([h - 1, s.n + ' is at home in this place']); if (h <= 0.82) w.push([h - 1, s.n + ' struggles on this ground']);
    var see = env.time === 'night' ? s.nt : env.time === 'dusk' ? 0.6 + s.nt * 0.4 : 1; if (env.weather === 'fog') see *= 0.55 + s.nt * 0.3; if (find === 'night') { if (see < 0.95) w.push([0.12, s.n + '’s night eyes cut through the dark']); see = 1; }
    f.eye = 0.55 + see * 0.45; if (f.eye < 0.84) w.push([f.eye - 1, s.n + ' could hardly see']); else if (env.time === 'night' && s.nt >= 0.9 && find !== 'night') w.push([0.1, s.n + ' sees well at night']);
    if (env.weather === 'rain' || env.weather === 'storm') { var slip = s.mass > 700 ? 0.88 : 0.95; if (find === 'mud') { slip = 1.06; w.push([0.14, 'The mud coat gave ' + s.n + ' grip in the rain']); } else if (slip < 0.9) w.push([-0.12, s.n + ' slid on the wet ground']); f.sp *= slip; }
    else if (find === 'mud' && env.place === 'river') { f.sp *= 1.08; f.ar *= 1.12; w.push([0.12, 'The mud coat helped on the riverbank']); } else if (find === 'mud' && (env.weather === 'heat' || env.place === 'desert')) { f.sp *= 0.93; w.push([-0.08, 'The mud dried and cracked on ' + s.n]); } else if (find === 'mud') f.ar *= 1.08;
    if (env.weather === 'storm') { if (id === 'eagle') { f.sp *= 0.72; f.ag *= 0.7; w.push([-0.3, 'The storm kept the eagle low']); } if (s.tm < 0.35) { f.hp *= 0.9; w.push([-0.08, 'Thunder rattled ' + s.n]); } }
    var hot = env.weather === 'heat' || env.place === 'desert' && env.time !== 'night', cold = env.place === 'snow'; if (hot) { var k = 1.75 - s.heat * 0.85; if (find === 'shade') { k = Math.min(k, 0.95); w.push([0.12, 'Cool leaves kept ' + s.n + ' fresh']); } else if (k > 1.3) w.push([-(k - 1) * 0.5, s.n + ' overheated']); f.tire *= k; } else if (find === 'shade') f.tire *= 0.9;
    if (cold) { var c = 1.6 - s.cold * 0.7; if (c > 1.3) w.push([-(c - 1) * 0.5, 'The cold slowed ' + s.n]); f.tire *= c; f.sp *= 0.86 + s.cold * 0.14; }
    if (find === 'burst') { f.burst = 1; f.pw *= 1.1; w.push([0.08, s.n + ' borrowed a cheetah’s burst']); } if (find === 'memory') f.mem = {}; if (find === 'curl' || id === 'hedgehog') f.curl = 1;
    if (find === 'thistle') { f.thistle = 1; if (foe && L.by[foe].mass > 700) w.push([0.12, 'Thistles slowed the heavy charges']); }
    if (find === 'echo') w.push([0.1, 'The echo shell sent early charges the wrong way']); if (find === 'memory') w.push([0.08, s.n + ' remembered every move']);
    if (id === 'zebra') f.ag *= 1.08; f.why = w; return f;
  };
  function rng(seed) { var s = (seed || 1) % 2147483647; if (s <= 0) s += 2147483646; return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }
  function cl(x, a, b) { return x < a ? a : x > b ? b : x; }
  L.R = 10;
  L.start = function (A, B, env, seed) {
    var S = { env: env, t: 0, R: rng(seed || (Math.random() * 1e9 | 0) + 1), over: null, ev: [], f: [L.fit(A.id, env, A.find, B.id), L.fit(B.id, env, B.find, A.id)] };
    S.f.forEach(function (f, i) { f.i = i; f.x = i ? 5.5 : -5.5; f.z = 0; f.yaw = i ? -Math.PI / 2 : Math.PI / 2; f.vx = f.vz = 0; f.state = 'size'; f.k = 0; f.len = 1.2 + S.R() * 0.6; f.cool = 0; f.dir = S.R() < 0.5 ? 1 : -1; f.hits = 0; f.form = 0.84 + S.R() * 0.32; f.open = 0; f.dodged = 0; }); return S;
  };
  function set(f, st, len) { f.state = st; f.k = 0; f.len = len; f.done = 0; }
  function push(S, type, f, x) { S.ev.push({ t: S.t, type: type, i: f.i, x: x }); }
  function land(S, a, b, base, kind) {
    var seen = b.mem ? b.mem[kind] || 0 : 0, p = cl(0.12 + (b.ag - a.ag * 0.45) * 0.055 + seen * 0.12 + (1 - a.eye) * 0.45 - (b.state === 'stagger' || b.open > 0 ? 0.5 : 0) - (b.st < b.stMax * 0.2 ? 0.12 : 0) + cl(Math.log(a.big / b.big) * 0.04, -0.08, 0.24), 0.03, 0.82);
    if (b.mem) b.mem[kind] = Math.min(3, seen + 1);
    if (kind === 'charge' && b.echo > 0) { b.echo--; p = 1; }
    if (S.R() < p) { set(b, 'dodge', 0.5); b.dodged++; b.st -= 1.1 * b.tire; var s = S.R() < 0.5 ? 1 : -1; b.vx = Math.cos(b.yaw) * s * (3.5 + b.ag * 0.45); b.vz = -Math.sin(b.yaw) * s * (3.5 + b.ag * 0.45); a.open = 0.8; a.st -= 3.5 * a.tire; push(S, 'dodge', b, kind); return false; }
    var ratio = Math.pow(a.spec.mass / b.spec.mass, 0.13), dmg = base * a.pw * cl(ratio, 0.5, 1.75) * (0.62 + S.R() * 0.76) * 1.5 * a.form / Math.pow(b.ar, 0.75) * (b.open > 0 ? 1.45 : 1) * (0.72 + 0.28 * a.st / a.stMax);
    if (b.curl && b.state !== 'charge' && S.R() < (b.id === 'hedgehog' ? 0.38 : 0.55)) { a.hp -= dmg * 0.55 + 4; dmg *= 0.45; push(S, 'curl', b); a.open = 0.6; }
    b.hp -= dmg; a.hits++; var kb = cl(ratio * dmg * 0.4, 0.6, 8); b.vx = Math.sin(a.yaw) * kb; b.vz = Math.cos(a.yaw) * kb; if (dmg > 5 || kb > 3) set(b, 'stagger', cl(0.35 + dmg * 0.03, 0.35, 1.1)); push(S, 'hit', b, { d: dmg, kind: kind, big: dmg > 13 }); return true;
  }
  L.step = function (S, dt) {
    if (S.over) { S.over.t += dt; S.t += dt; return; } S.t += dt;
    S.f.forEach(function (f) {
      var o = S.f[1 - f.i], dx = o.x - f.x, dz = o.z - f.z, d = Math.hypot(dx, dz) || 0.01, near = f.r + o.r, ty = Math.atan2(dx, dz), turn = (2.2 + f.ag * 0.5) * dt; f.k += dt; f.cool -= dt; f.open = Math.max(0, f.open - dt);
      function face(m) { var q = ty - f.yaw; while (q > Math.PI) q -= 2 * Math.PI; while (q < -Math.PI) q += 2 * Math.PI; f.yaw += cl(q, -turn * (m || 1), turn * (m || 1)); }
      function go(sp, y) { f.vx = Math.sin(y) * sp; f.vz = Math.cos(y) * sp; }
      if (f.state === 'size') { face(); go(0, 0); if (f.k > f.len) set(f, 'idle', 0); }
      else if (f.state === 'idle' || f.state === 'circle') {
        face(); f.st = Math.min(f.stMax, f.st + dt * 1.6 / f.tire); var gap = near + 2.2; go(f.sp * 0.32, ty + f.dir * (Math.PI / 2 - cl((d - gap) * 0.35, -0.9, 1.1)));
        if (f.state === 'idle') set(f, 'circle', (1.5 - f.tm) * (0.45 + S.R() * 0.9) + (f.id === 'croc' ? 0.8 : 0));
        else if (f.k > f.len) { if (S.R() < 0.3) f.dir *= -1; if (d < near + 0.75 && f.st > 4) { set(f, 'wind', 0.26 + 0.35 / f.ag * 2); f.move = 'strike'; } else if (f.st > 12) { set(f, 'wind', 0.42); f.move = d > near + 1.4 && S.R() < 0.35 + f.tm * 0.5 ? 'charge' : 'lunge'; push(S, 'ready', f, f.move); } else set(f, 'rest', 1.6); }
      }
      else if (f.state === 'rest') { face(0.5); go(f.sp * 0.2, ty + Math.PI); f.st += dt * 9 / f.tire; if (f.k > f.len) set(f, 'idle', 0); }
      else if (f.state === 'wind') { face(1.4); go(f.move === 'charge' ? f.sp * 0.12 : 0, ty + Math.PI); if (f.k > f.len) { var mv = f.move; set(f, mv, mv === 'charge' ? 1.5 : mv === 'lunge' ? 0.62 : 0.4); f.st -= (mv === 'charge' ? 9 * (f.burst ? 1.5 : 1) : mv === 'lunge' ? 5 : 3) * f.tire; } }
      else if (f.state === 'charge' || f.state === 'lunge') {
        var sp = f.sp * (f.state === 'charge' ? 1.45 * (f.burst ? 1.4 : 1) : 1.15); if (o.thistle && f.spec.mass > 300 && d < 5) { sp *= 0.62; f.st -= dt * 9; } if (!f.done) face(0.35); go(sp * Math.min(1, f.k * 4), f.yaw);
        if (!f.done && d < near + 0.35) { f.done = 1; land(S, f, o, f.state === 'charge' ? 1.55 * (0.6 + sp / 18) : 1.05, f.state); f.k = Math.max(f.k, f.len - 0.28); } if (f.k > f.len) { set(f, 'idle', 0); }
      }
      else if (f.state === 'strike') { go(0, 0); if (!f.done && f.k > 0.14) { f.done = 1; if (d < near + 1.2) land(S, f, o, 0.92, 'strike'); } if (f.k > f.len) set(f, 'idle', 0); }
      else if (f.state === 'dodge' || f.state === 'stagger') { f.vx *= Math.pow(0.02, dt); f.vz *= Math.pow(0.02, dt); if (f.k > f.len) set(f, f.state === 'dodge' && d < near + 1.6 && S.R() < 0.5 ? 'strike' : 'idle', 0.4); }
      f.x += f.vx * dt; f.z += f.vz * dt; var rr = Math.hypot(f.x, f.z); if (rr > L.R) { f.x *= L.R / rr; f.z *= L.R / rr; }
    });
    var a = S.f[0], b = S.f[1], ex = b.x - a.x, ez = b.z - a.z, e = Math.hypot(ex, ez) || 0.01, m = (a.r + b.r) * 0.92; if (e < m) { var q = (m - e) / e, ma = b.spec.mass / (a.spec.mass + b.spec.mass); a.x -= ex * q * ma; a.z -= ez * q * ma; b.x += ex * q * (1 - ma); b.z += ez * q * (1 - ma); }
    var lose = a.hp <= 0 || b.hp <= 0 ? (a.hp <= b.hp ? a : b) : S.t > 60 ? (a.hp / a.hpMax < b.hp / b.hpMax ? a : b) : a.st <= -14 ? a : b.st <= -14 ? b : null;
    if (lose) { S.over = { win: 1 - lose.i, how: lose.hp <= 0 ? 'nerve' : S.t > 60 ? 'time' : 'breath', t: 0 }; push(S, 'over', lose); }
  };
  L.quick = function (A, B, env, seed) { var S = L.start(A, B, env, seed), n = 0; while (!S.over && n++ < 1300) L.step(S, 1 / 20); return S; };
  L.odds = function (A, B, env, n) { var w = 0; for (var i = 0; i < n; i++) if (L.quick(A, B, env, i * 7919 + 13).over.win === 0) w++; return w / n; };
  L.reasons = function (S) { var w = S.over.win, l = S.f[w].why.filter(function (x) { return x[0] > 0; }).concat(S.f[1 - w].why.filter(function (x) { return x[0] < 0; })); l.sort(function (a, b) { return Math.abs(b[0]) - Math.abs(a[0]); }); var out = l.slice(0, 3).map(function (x) { return x[1]; }), a = S.f[w], b = S.f[1 - w];
    if (a.spec.mass > b.spec.mass * 2.5) out.push(a.spec.n + ' was far heavier'); else if (a.spec.mass < b.spec.mass * 0.6) out.push(a.spec.n + ' was lighter, but dodged ' + a.dodged + (a.dodged === 1 ? ' attack' : ' attacks')); if (S.over.how === 'breath') out.unshift(b.spec.n + ' ran out of breath'); if (!out.length) out.push('A close one. It could go the other way next time'); return out.slice(0, 4); };
  if (typeof module !== 'undefined') module.exports = L; root.ARENA = L;
})(typeof window === 'undefined' ? globalThis : window);
