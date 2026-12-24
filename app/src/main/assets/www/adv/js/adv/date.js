/* Date Night: dress up, dress him up, go on a date. Original dress-up + date sandbox with six endings. */
(function () {
  /* F.her = the one playing (the gift is for them), F.him = the one who sent it. Either can be a man or a woman. */
  var N = S.N, HER = S.P.her, HIS = S.P.his, PM = !!(window.KP && KP.male), DM = !(window.KP && KP.she);
  /* The lines below are written for a woman going out with a man. D() is about the date, Y() is about the one playing. */
  var WS = { he: 'she', him: 'her', his: 'her', himself: 'herself', man: 'woman', boy: 'girl', boys: 'girls', men: 'women', father: 'mother' };
  function D(s) { if (DM || !s) return s; return s.replace(/Steal his\b/g, 'Steal hers').replace(/(^|[^{\w])(himself|him|his|he|man|men|boys|boy|father)\b(?!\})/gi, function (m, a, w) { var x = WS[w.toLowerCase()]; return a + (w.charAt(0) === w.charAt(0).toUpperCase() ? x.charAt(0).toUpperCase() + x.slice(1) : x); }); }
  function Dx(o) { if (typeof o === 'string') return D(o); if (Array.isArray(o)) return o.map(Dx); if (o && typeof o === 'object') { var q = {}; Object.keys(o).forEach(function (k) { q[k] = Dx(o[k]); }); return q; } return o; }
  var saved = (S.load('mfh_adv_date', null) || {}).flags || {};
  var W0 = { hairStyle: 'long', hair: 0x3a2418, top: 0xf4ece0, bottom: 0x3a4a6a, bottomType: 'pants', shoe: 0xf4f4f4, lip: 0xb83a52 };
  var M0 = { male: true, hairStyle: 'short', hair: 0x1a120c, top: 0x8a9aa8, bottom: 0x2a2a34, bottomType: 'pants', shoe: 0x2a2a2a };
  var HER0 = PM ? Object.assign({}, M0, { top: 0xf0e8dc, bottom: 0x3a4a6a, shoe: 0xf4f4f4 }) : W0, HIM0 = DM ? M0 : Object.assign({}, W0, { hairStyle: 'wavy', hair: 0x1a120c, top: 0x8a9aa8, bottom: 0x2a2a34 });
  if (saved.her && !!saved.her.male !== PM) saved = {};
  var E = ADV.create({ id: 'date', bg: 0x3a2448, fog: [0x5a3a5a, 45, 150], camDist: 5, camH: 1.35, pitch: 0.2, speed: 4.6, autoCam: 0.7, lookUp: 0.5, shoulder: 0.25,
    bounds: [-6.4, -27, 6.4, 22].slice(), voices: { 'Belle': 'woman', 'Ruby at Step & Sparkle': 'cute', 'Mira at Glow Salon': 'woman', 'Lulu at Little Luxe': 'cute', "Theo at Gent's Corner": 'man', 'Sal the barber': 'old', 'Mrs. Pemberton': 'old' },
    look: Object.assign({}, HER0, saved.her || {}) });
  if (!E) return;
  var BOUNDS = E.cfg.bounds;
  var T = THREE, P = SM.P, G = SM.G, M = SM.M, F = E.flags, scene = E.scene, pl = E.player;
  if (F.her && !!F.her.male !== PM || F.him && !!F.him.male !== DM) { F.her = F.him = F.pick = F.tags = F.done = null; F.ch = 0; }
  F.her = F.her || Object.assign({}, HER0); F.him = F.him || Object.assign({}, HIM0); F.pick = F.pick || {}; F.tags = F.tags || {}; F.done = F.done || {};

  /* ---------- evening sky & light ---------- */
  scene.add(new T.HemisphereLight(0xffd8e8, 0x3a2a3a, 0.95));
  var sunL = new T.DirectionalLight(0xffc0a0, 0.6); sunL.position.set(-30, 40, -60); scene.add(sunL);
  var sky = new T.Mesh(new T.SphereGeometry(500, 24, 12), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying float h; void main(){ h=normalize(position).y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: 'varying float h; void main(){ vec3 a=vec3(1.0,0.62,0.45), b=vec3(0.85,0.45,0.62), c=vec3(0.18,0.12,0.32); vec3 col=mix(a,b,smoothstep(-0.02,0.15,h)); col=mix(col,c,smoothstep(0.15,0.6,h)); gl_FragColor=vec4(col,1.0); }' }));
  scene.add(sky);
  var sp = []; for (var i = 0; i < 300; i++) { var th = Math.random() * 6.28, ph = 0.5 + Math.random() * 1; sp.push(Math.cos(th) * Math.cos(ph) * 450, Math.sin(ph) * 450, Math.sin(th) * Math.cos(ph) * 450); }
  var sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute(sp, 3)); scene.add(new T.Points(sg, new T.PointsMaterial({ color: 0xffffff, size: 1.6, sizeAttenuation: false, fog: false })));

  /* ---------- the street ---------- */
  var cob = SM.tex(256, 256, function (g) { g.fillStyle = '#8a7a80'; g.fillRect(0, 0, 256, 256); for (var y = 0; y < 16; y++) for (var x = 0; x < 16; x++) { g.fillStyle = 'hsl(' + (330 + Math.random() * 30) + ',12%,' + (44 + Math.random() * 14) + '%)'; g.beginPath(); g.ellipse(x * 16 + 8 + (y % 2) * 8, y * 16 + 8, 7, 6.5, 0, 0, 7); g.fill(); } });
  cob.wrapS = cob.wrapT = T.RepeatWrapping; cob.repeat.set(5, 14);
  var ground = new T.Mesh(new T.PlaneGeometry(40, 120), new T.MeshLambertMaterial({ map: cob })); ground.rotation.x = -Math.PI / 2; ground.position.z = -5; scene.add(ground);
  [-1, 1].forEach(function (s) { P(G.box, 0xd8c8c8, [1.6, 0.12, 60], [s * 6.7, 0.06, -3]); });
  var stripeT = {};
  function stripes(c) { return stripeT[c] || (stripeT[c] = SM.tex(64, 64, function (g) { g.fillStyle = '#fff8f0'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#' + new T.Color(c).getHexString(); for (var k = 0; k < 4; k++) g.fillRect(k * 16, 0, 8, 64); })); }
  var B1 = 'Belle Boutique', G1 = "Gent's Corner", th = "Theo at Gent's Corner", mg = 'Mira at Glow Salon', sb = 'Sal the barber';
  /* shop slots are fixed (saves use the ids); what they sell follows who they are for. kind: w = women's rails, m = men's */
  function shop(id, s, z, c, who, w, m) { var k = (who === 'her' ? PM : DM) ? 'm' : 'w', q = k === 'm' ? m : w; return { id: id, s: s, z: z, c: c, who: who, kind: k, name: q[0], icon: q[1], keeper: q[2], kv: q[3] }; }
  var two = PM === DM, SHOPS = [
    shop('outfit', -1, 12, 0xf4a8c0, 'her', [B1, '👗', 'Belle', 'woman'], [G1, '👔', th, 'man']),
    shop('shoes', 1, 12, 0x9ac8f0, 'her', ['Step & Sparkle', '👠', 'Ruby at Step & Sparkle', 'cute'], ['Step & Stride', '👞', 'Ruby at Step & Sparkle', 'cute']),
    shop('salon', -1, 0, 0xc8b0f0, 'her', ['Glow Salon', '💇', mg, 'woman'], ['Snip & Style', '💈', sb, 'old']),
    shop('acc', 1, 0, 0xf4d488, 'her', ['Little Luxe', '💎', 'Lulu at Little Luxe', 'cute'], ['Little Luxe', '⌚', 'Lulu at Little Luxe', 'cute']),
    shop('gent', -1, -12, 0x98c8a8, 'him', [two ? 'Belle, next door' : B1, '👗', 'Belle', 'woman'], [two ? "Gent's, next door" : G1, '👔', th, 'man']),
    shop('barber', 1, -12, 0xf0a890, 'him', [two ? 'Glow, next door' : 'Glow Salon', '💇', mg, 'woman'], [two ? 'Snip, next door' : 'Snip & Style', '💈', sb, 'old'])
  ];
  SHOPS.forEach(function (sh) {
    var fx = sh.s * 7.5, g = new T.Group(); g.position.set(fx, 0, sh.z); g.rotation.y = sh.s < 0 ? Math.PI / 2 : -Math.PI / 2; scene.add(g);
    E.collider(Math.min(fx, fx + sh.s * 5), 0, sh.z - 4.6, Math.max(fx, fx + sh.s * 5), 7, sh.z + 4.6);
    P(G.box, sh.c, [9.2, 7, 5], [0, 3.5, -2.5], null, g);
    P(G.box, 0xfff4ec, [9.4, 0.4, 5.2], [0, 7.1, -2.5], null, g);
    P(G.box, M(0xfff0d8, { emissive: 0xffd8a0 }), [1.6, 2.4, 0.1], [0, 1.2, 0.02], null, g);
    P(G.box, 0xffffff, [1.9, 0.12, 0.14], [0, 2.46, 0.05], null, g);
    [-2.9, 2.9].forEach(function (x) { P(G.box, M(0xffe8c8, { emissive: 0x8a6a50 }), [2.6, 2, 0.08], [x, 1.6, 0.02], null, g); P(G.box, 0xffffff, [2.8, 0.1, 0.25], [x, 0.55, 0.1], null, g); });
    var aw = P(G.box, new T.MeshLambertMaterial({ map: stripes(sh.c) }), [8.6, 0.08, 1.6], [0, 3.15, 0.7], [0.35, 0, 0], g);
    var sign = new T.Mesh(new T.PlaneGeometry(5, 1.1), new T.MeshBasicMaterial({ map: ADV.textPlane([sh.icon + ' ' + sh.name], { w: 640, h: 140, bg: '#fff8f0', color: '#' + new T.Color(sh.c).multiplyScalar(0.55).getHexString(), size: 64, font: '"Young Serif", serif', weight: 400 }) }));
    sign.position.set(0, 4.3, 0.06); g.add(sign);
    var glow = E.glow(0xffd8a8, 2.4); glow.position.set(0, 1.3, 0.6); g.add(glow);
    // a mannequin in the window wearing something from the shop
    var mq = HUMAN(sh.kind === 'm' ? { male: true, skin: 0xf4f0ec, hairStyle: 'buzz', hair: 0xf4f0ec, top: sh.c, bottom: 0x2a2a34, shadow: false } : { skin: 0xf4f0ec, hairStyle: 'buzz', hair: 0xf4f0ec, dress: sh.c, dressLen: 'long', shadow: false });
    mq.position.set(-2.9, 0.6, -0.5); mq.scale.setScalar(0.8); g.add(mq);
    sh.door = new T.Vector3(sh.s * 6.3, 0, sh.z);
    sh.i = E.interact({ pos: [sh.s * 6.4, 1, sh.z], r: 2.2, label: 'Enter ' + sh.icon, marker: false, when: function () { return F.ch === 1; }, use: function () { enterShop(sh); } });
    sh.badge = E.glow(0x8affa8, 1.2); sh.badge.position.set(sh.s * 6.4, 3.6, sh.z); sh.badge.visible = false; scene.add(sh.badge);
  });
  // lamps, string lights, trees, benches
  for (var z = 18; z >= -24; z -= 6) {
    [-1, 1].forEach(function (s) { P(G.cyl, 0x2a2a30, [0.07, 3.6, 0.07], [s * 5.7, 1.8, z]); var l = E.glow(0xffd8a0, 1.6); l.position.set(s * 5.7, 3.7, z); scene.add(l); P(G.sphLo, M(0xfff0d0, { emissive: 0xffd090 }), 0.18, [s * 5.7, 3.7, z]); });
  }
  var sl = []; for (z = 18; z >= -24; z -= 0.8) { var k = (z % 6 + 6) % 6 / 6; sl.push(Math.sin(z) * 0.0, 4.6 - Math.sin(k * Math.PI) * 0.6, z); }
  for (var x = -5.5; x <= 5.5; x += 0.7) { sl.push(x, 4.4 - Math.cos(x / 5.5 * 1.5) * 0.6, 6); sl.push(x, 4.4 - Math.cos(x / 5.5 * 1.5) * 0.6, -6); sl.push(x, 4.4 - Math.cos(x / 5.5 * 1.5) * 0.6, -18); }
  var slg = new T.BufferGeometry(); slg.setAttribute('position', new T.Float32BufferAttribute(sl, 3));
  var slc = []; for (i = 0; i < sl.length / 3; i++) { var cc = new T.Color([0xffd8a0, 0xff9ac0, 0xa8d8ff, 0xfff0a0][i % 4]); slc.push(cc.r, cc.g, cc.b); } slg.setAttribute('color', new T.Float32BufferAttribute(slc, 3));
  var lights = new T.Points(slg, new T.PointsMaterial({ map: E.sparkTex, vertexColors: true, size: 0.55, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); scene.add(lights);
  E.update(function (dt, t) { lights.material.opacity = 0.75 + Math.sin(t * 2) * 0.2; });
  [[-5.6, 6], [5.6, 6], [-5.6, -6], [5.6, -6], [-5.6, -18], [5.6, -18]].forEach(function (p) { P(G.box, 0x8a6a5a, [0.9, 0.6, 0.9], [p[0], 0.3, p[1]]); P(G.cyl, 0x5a3a2a, [0.08, 1.2, 0.08], [p[0], 1.2, p[1]]); P(G.sph, 0x6aa86a, 0.8, [p[0], 2.1, p[1]]); [0, 1, 2].forEach(function (k2) { P(G.sphLo, [0xff8ab0, 0xfff0a0, 0xffffff][k2], 0.12, [p[0] + Math.cos(k2 * 2) * 0.6, 2.2 + k2 * 0.15, p[1] + Math.sin(k2 * 2) * 0.6]); }); E.collider(p[0] - 0.45, 0, p[1] - 0.45, p[0] + 0.45, 2.4, p[1] + 0.45); });
  // fountain where he waits
  P(G.cyl, 0xe8e0d8, [3.2, 0.6, 3.2], [0, 0.3, -24]); P(G.cyl, M(0x7ac8e8, { emissive: 0x204a5a }), [2.9, 0.1, 2.9], [0, 0.58, -24]); P(G.cyl, 0xe8e0d8, [0.4, 2.2, 0.4], [0, 1.4, -24]); P(G.cyl, 0xe8e0d8, [1.1, 0.2, 1.1], [0, 2.5, -24]);
  E.collider(-3.2, 0, -27.2, 3.2, 0.6, -20.8);
  var wp = new Float32Array(120 * 3), wv = []; for (i = 0; i < 120; i++) { wv.push(new T.Vector3()); wp[i * 3 + 1] = -10; }
  var wgeo = new T.BufferGeometry(); wgeo.setAttribute('position', new T.BufferAttribute(wp, 3));
  scene.add(new T.Points(wgeo, new T.PointsMaterial({ color: 0xd8f0ff, size: 0.12, transparent: true, opacity: 0.8 })));
  var wi = 0; E.update(function (dt) { for (var k2 = 0; k2 < 3; k2++) { var a = Math.random() * 6.28; wp[wi * 3] = 0; wp[wi * 3 + 1] = 2.7; wp[wi * 3 + 2] = -24; wv[wi].set(Math.cos(a) * 1.2, 2.2, Math.sin(a) * 1.2); wi = (wi + 1) % 120; } for (var j = 0; j < 120; j++) { wv[j].y -= 9.8 * dt; wp[j * 3] += wv[j].x * dt; wp[j * 3 + 1] += wv[j].y * dt; wp[j * 3 + 2] += wv[j].z * dt; if (wp[j * 3 + 1] < 0.6) wp[j * 3 + 1] = -10; } wgeo.attributes.position.needsUpdate = true; });
  // Mrs. Pemberton on her bench, judging everyone lovingly
  P(G.box, 0x7a5a3a, [2, 0.1, 0.6], [4.2, 0.5, -20]); P(G.box, 0x7a5a3a, [2, 0.6, 0.1], [4.2, 0.85, -20.3]); E.collider(3.2, 0, -20.4, 5.2, 0.6, -19.7);
  var pem = HUMAN({ skin: 0xe8c0a0, hair: 0xd8d8e0, hairStyle: 'bun', dress: 0x8a5a9a, dressLen: 'long', glasses: 0xc8a050, necklace: 0xf4f0e8, hat: 'clip', hatC: 0xc8a0e8 });
  pem.position.set(4.2, 0.08, -19.8); pem.rotation.y = 0.2; pem.userData.rig.legL.a.rotation.x = pem.userData.rig.legR.a.rotation.x = -1.5; pem.userData.rig.legL.b.rotation.x = pem.userData.rig.legR.b.rotation.x = 1.5; scene.add(pem);
  // other people out for the evening
  var walkers = [];
  [[{ hairStyle: 'bob', hair: 0x8a4a2a, dress: 0x6ab0a0, skin: 0xc89070 }, -4.6, 1.1], [{ male: true, hairStyle: 'curly', hair: 0x1a1a1a, top: 0xe8c050, bottom: 0x3a3a5a, skin: 0x8a5a3a }, 4.6, 0.9], [{ hairStyle: 'pony', hair: 0xe8c880, top: 0xf08080, bottom: 0xf4f4f4, bottomType: 'skirt', skin: 0xf4d0b0 }, -4.8, 1.25]].forEach(function (w, k2) {
    var g = HUMAN(w[0]); g.position.set(w[1], 0.12, 14 - k2 * 12); scene.add(g); walkers.push({ g: g, v: w[2] * (k2 % 2 ? -1 : 1) });
  });
  E.update(function (dt, t) { walkers.forEach(function (w) { w.g.position.z += w.v * dt; if (w.g.position.z < -20 || w.g.position.z > 20) w.v *= -1; w.g.rotation.y = w.v > 0 ? 0 : Math.PI; E.animate(w.g, dt, Math.abs(w.v), false); }); HUMAN.blink(pem, t); });

  /* ---------- him ---------- */
  var him = null;
  function buildHim() { if (him) scene.remove(him); him = HUMAN(F.him); him.position.set(0, 0, -20.4); scene.add(him); }
  function rebuildHer() { var old = pl.g; var g = HUMAN(F.her); g.position.copy(old.position); g.rotation.copy(old.rotation); scene.remove(old); scene.add(g); pl.g = g; }
  buildHim(); rebuildHer();
  E.update(function (dt, t) { if (him && him.visible && !him.userData.posed) { E.animate(him, dt, 0, false); if (F.ch === 1 && Math.hypot(pl.pos.x - him.position.x, pl.pos.z - him.position.z) < 9) him.rotation.y = Math.atan2(pl.pos.x - him.position.x, pl.pos.z - him.position.z); } });

  /* ---------- the catalogue ---------- */
  var PAL = [N.rose, N.pink2, N.deep, N.olive, N.yellow];
  var C = {
    black: 0x1a1a22, white: 0xf6f2ec, champagne: 0xead2b4, red: 0xc0182e, blush: 0xf4b8c4, lilac: 0xc8b0ec, sage: 0x9ab89a, navy: 0x22304e, denim: 0x4a6a9a, cream: 0xf4ead8, wine: 0x6a1428, gold: 0xe0b040, silver: 0xd8dce4, pearl: 0xf8f4ec
  };
  function it(n, e, c, set, tags) { return { n: n, e: e, c: c, set: set, tags: tags || [] }; }
  var OUTFIT_KEYS = ['dress', 'dressLen', 'dressC', 'top', 'sleeve', 'bottom', 'bottomType', 'skirtC', 'jacket', 'jacketIn', 'longSleeve', 'tights', 'belt', 'tie'];
  var CAT = {
    outfit: [
      { tab: 'Dresses', reset: OUTFIT_KEYS, items: [
        it('Satin slip dress', '✨', C.champagne, { dress: C.champagne, dressLen: 'long' }, ['elegant', 'bold']),
        it('Little black dress', '🖤', C.black, { dress: C.black, dressLen: 'short' }, ['elegant', 'bold']),
        it('Red evening gown', '🌹', C.red, { dress: C.red, dressLen: 'long', belt: C.gold }, ['bold', 'elegant']),
        it('Floral sundress', '🌼', C.blush, { dress: C.blush, dressLen: 'short', belt: C.white }, ['cute', 'casual']),
        it('Lilac mini', '💜', C.lilac, { dress: C.lilac, dressLen: 'short' }, ['cute', 'playful']),
        it('In your colour', '💛', PAL[0], { dress: PAL[0], dressLen: 'long' }, ['elegant', 'cute', 'mine']),
        it('Wine velvet midi', '🍷', C.wine, { dress: C.wine, dressLen: 'long' }, ['bold', 'cozy', 'elegant'])
      ] },
      { tab: 'Sets', reset: OUTFIT_KEYS, items: [
        it('White tee + jeans', '👖', C.denim, { top: C.white, bottom: C.denim, bottomType: 'pants' }, ['casual', 'playful']),
        it('Blouse + pleated skirt', '🎀', C.cream, { top: C.cream, bottom: C.navy, bottomType: 'skirt', longSleeve: true }, ['cute', 'cozy']),
        it('Crop top + wide trousers', '🔥', C.black, { top: C.black, bottom: C.cream, bottomType: 'pants' }, ['bold', 'playful']),
        it('Cosy knit + leggings', '🧶', C.cream, { top: 0xe8d0b0, longSleeve: true, bottom: C.black, bottomType: 'pants' }, ['cozy', 'casual']),
        it('Blazer + mini skirt', '💼', C.black, { top: C.white, jacket: C.black, bottom: C.black, bottomType: 'skirt' }, ['bold', 'elegant']),
        it('Denim jacket + sundress', '🌸', C.denim, { dress: C.blush, dressLen: 'short', jacket: C.denim, jacketIn: C.blush }, ['casual', 'cute', 'playful'])
      ] },
      { tab: 'Colour', recolour: true, items: [C.black, C.white, C.red, C.blush, C.lilac, C.sage, C.navy, C.champagne, C.wine, PAL[1], PAL[2], PAL[4]].map(function (c) { return it('', '', c, null, []); }) }
    ],
    shoes: [{ tab: 'Shoes', reset: ['shoe', 'heels', 'boots'], items: [
      it('Black heels', '👠', C.black, { shoe: C.black, heels: true }, ['elegant', 'bold']),
      it('Red heels', '❤️', C.red, { shoe: C.red, heels: true }, ['bold']),
      it('Nude heels', '🤍', 0xd8b090, { shoe: 0xd8b090, heels: true }, ['elegant']),
      it('White sneakers', '👟', C.white, { shoe: C.white }, ['casual', 'playful']),
      it('Ballet flats', '🩰', C.blush, { shoe: C.blush }, ['cute', 'cozy']),
      it('Brown boots', '🥾', 0x6a4028, { shoe: 0x6a4028, boots: true }, ['cozy', 'casual']),
      it('Gold sandals', '✨', C.gold, { shoe: C.gold }, ['elegant', 'cute']),
      it('Black boots', '🖤', C.black, { shoe: C.black, boots: true, heels: true }, ['bold'])
    ] }],
    salon: [
      { tab: 'Style', reset: ['hairStyle'], items: [['long', 'Long & sleek', '💁‍♀️', ['elegant', 'casual']], ['wavy', 'Soft waves', '🌊', ['cute', 'elegant']], ['bob', 'Chic bob', '✂️', ['bold', 'elegant']], ['bun', 'Ballerina bun', '🩰', ['elegant', 'cute']], ['pony', 'High ponytail', '🎀', ['playful', 'casual']], ['braids', 'Two braids', '🌾', ['cute', 'playful']], ['curly', 'Big curls', '🌀', ['bold', 'playful']]].map(function (h) { return it(h[1], h[2], null, { hairStyle: h[0] }, h[3]); }) },
      { tab: 'Colour', reset: ['hair'], items: [0x1a1210, 0x3a2418, 0x6a3a20, 0xa0602a, 0xd8b070, 0x8a2a1a, 0xf4a8c8, 0xb8a0e8, 0xf0f0f0].map(function (c) { return it('', '', c, { hair: c }, []); }) },
      { tab: 'Lips', reset: ['lip'], items: [[0xd08a80, 'Nude'], [0xc85a72, 'Rose'], [0xb8102a, 'Classic red'], [0x7a1a3a, 'Berry'], [0xf08aa8, 'Pink gloss']].map(function (l) { return it(l[1], '💋', l[0], { lip: l[0] }, l[1] === 'Classic red' ? ['bold'] : ['cute']); }) },
      { tab: 'Blush', reset: ['blushC'], items: [[0xff8a9a, 'Pink'], [0xf0a080, 'Peach'], [0xd87090, 'Berry']].map(function (b) { return it(b[1], '🌸', b[0], { blushC: b[0] }, []); }) }
    ],
    acc: [
      { tab: 'Necklace', reset: ['necklace'], items: [it('None', '—', null, {}, []), it('Gold chain', '✨', C.gold, { necklace: C.gold }, ['elegant']), it('Silver', '🤍', C.silver, { necklace: C.silver }, ['elegant', 'casual']), it('Pearls', '🦪', C.pearl, { necklace: C.pearl }, ['elegant', 'cute']), it('Heart pendant', '💗', C.red, { necklace: C.red }, ['cute', 'mine'])] },
      { tab: 'Earrings', reset: ['earrings'], items: [it('None', '—', null, {}, []), it('Gold studs', '✨', C.gold, { earrings: C.gold }, ['elegant']), it('Pearl drops', '🤍', C.pearl, { earrings: C.pearl }, ['elegant', 'cute']), it('Pink gems', '💎', 0xff6aa0, { earrings: 0xff6aa0 }, ['playful', 'bold'])] },
      { tab: 'Bag', reset: ['bag'], items: [it('None', '—', null, {}, []), it('Black clutch', '👛', C.black, { bag: C.black }, ['elegant', 'bold']), it('Pink purse', '👜', C.blush, { bag: C.blush }, ['cute']), it('Tan tote', '🛍️', 0xc89060, { bag: 0xc89060 }, ['casual', 'cozy'])] },
      { tab: 'Hair & hats', reset: ['hat', 'hatC'], items: [it('None', '—', null, {}, []), it('Beret', '🎨', C.wine, { hat: 'beret', hatC: C.wine }, ['cute', 'cozy']), it('Sun hat', '👒', 0xe8d8a8, { hat: 'sunhat' }, ['cute', 'casual']), it('Tiara', '👑', C.gold, { hat: 'tiara' }, ['bold', 'playful']), it('Bow clip', '🎀', C.red, { hat: 'clip', hatC: PAL[1] }, ['cute', 'playful'])] },
      { tab: 'Glasses', reset: ['glasses'], items: [it('None', '—', null, {}, []), it('Gold frames', '👓', C.gold, { glasses: C.gold }, ['cozy', 'cute']), it('Black frames', '🤓', C.black, { glasses: C.black }, ['casual', 'bold'])] }
    ],
    gent: [
      { tab: 'Outfit', reset: OUTFIT_KEYS, items: [
        it('Black suit + tie', '🤵', C.black, { top: C.white, jacket: C.black, jacketIn: C.white, bottom: C.black, tie: C.wine }, ['elegant', 'bold']),
        it('Navy suit', '💙', C.navy, { top: C.white, jacket: C.navy, jacketIn: C.white, bottom: C.navy, tie: PAL[1] }, ['elegant']),
        it('White shirt + black jeans', '🤍', C.white, { top: C.white, longSleeve: true, bottom: C.black }, ['casual', 'elegant']),
        it('Leather jacket', '🏍️', C.black, { top: 0x3a3a3a, jacket: 0x2a1a12, jacketIn: 0x3a3a3a, bottom: C.denim }, ['bold', 'casual']),
        it('Hoodie + jeans', '🧢', 0x8a8a98, { top: 0x8a8a98, longSleeve: true, bottom: C.denim }, ['cozy', 'casual', 'playful']),
        it('Knit sweater', '🧶', 0xc8a070, { top: 0xc8a070, longSleeve: true, bottom: 0x4a3a2a }, ['cozy', 'cute']),
        it('Matching your colour', '💛', PAL[0], { top: PAL[0], longSleeve: true, bottom: C.black }, ['cute', 'mine'])
      ] },
      { tab: 'Colour', recolour: true, items: [C.black, C.white, C.navy, C.wine, C.sage, 0x8a8a98, 0xc8a070, PAL[0], PAL[2]].map(function (c) { return it('', '', c, null, []); }) }
    ],
    barber: [
      { tab: 'Cut', reset: ['hairStyle'], items: [['short', 'Classic short', '✂️', ['elegant', 'casual']], ['quiff', 'Quiff', '💨', ['bold']], ['side', 'Side part', '🎩', ['elegant']], ['curly', 'Curls', '🌀', ['cute', 'playful']], ['buzz', 'Buzz cut', '⚡', ['bold', 'casual']]].map(function (h) { return it(h[1], h[2], null, { hairStyle: h[0] }, h[3]); }) },
      { tab: 'Colour', reset: ['hair'], items: [0x1a120c, 0x3a2418, 0x6a3a20, 0xb08040, 0x888888].map(function (c) { return it('', '', c, { hair: c }, []); }) },
      { tab: 'Beard', reset: ['beard'], items: [it('Clean', '🪒', null, {}, ['elegant', 'cute']), it('Stubble', '🧔', 0x2a1a12, { beard: 0x2a1a12 }, ['bold', 'casual'])] }
    ]
  };
  var MSHOE = [{ tab: 'Shoes', reset: ['shoe', 'heels', 'boots'], items: [it('Black oxfords', '👞', C.black, { shoe: C.black }, ['elegant', 'bold']), it('White sneakers', '👟', C.white, { shoe: C.white }, ['casual', 'playful']), it('Brown brogues', '👞', 0x6a4028, { shoe: 0x6a4028 }, ['elegant', 'cozy']), it('Suede boots', '🥾', 0xa07850, { shoe: 0xa07850, boots: true }, ['cozy', 'casual', 'cute']), it('Black boots', '🖤', C.black, { shoe: C.black, boots: true }, ['bold']), it('Canvas slip-ons', '⛵', C.navy, { shoe: C.navy }, ['cute', 'casual'])] }];
  var MACC = [
    { tab: 'Chain', reset: ['necklace'], items: [it('None', '—', null, {}, []), it('Silver chain', '🤍', C.silver, { necklace: C.silver }, ['casual', 'bold']), it('Gold chain', '✨', C.gold, { necklace: C.gold }, ['elegant', 'bold'])] },
    { tab: 'Hats', reset: ['hat', 'hatC'], items: [it('None', '—', null, {}, []), it('Navy cap', '🧢', C.navy, { hat: 'cap', hatC: C.navy }, ['casual', 'playful']), it('Beret', '🎨', C.wine, { hat: 'beret', hatC: C.wine }, ['cute', 'cozy']), it('Sun hat', '👒', 0xe8d8a8, { hat: 'sunhat' }, ['cute', 'casual'])] },
    { tab: 'Glasses', reset: ['glasses'], items: [it('None', '—', null, {}, []), it('Gold frames', '👓', C.gold, { glasses: C.gold }, ['cozy', 'cute', 'elegant']), it('Black frames', '🤓', C.black, { glasses: C.black }, ['casual', 'bold'])] }
  ];
  var WOUT = CAT.outfit, WSAL = CAT.salon, MOUT = CAT.gent, MSAL = CAT.barber;
  if (PM) { CAT.outfit = MOUT.map(function (c) { return c.tab === 'Outfit' ? Object.assign({}, c, { items: c.items.map(function (x) { return /Matching/.test(x.n) ? Object.assign({}, x, { n: 'In your colour' }) : x; }) }) : c; }); CAT.salon = MSAL; CAT.shoes = MSHOE; CAT.acc = MACC; }
  if (!DM) { CAT.gent = WOUT.map(function (c) { return Object.assign({}, c, { items: c.items.map(function (x) { return x.n === 'In your colour' ? Object.assign({}, x, { n: 'Matching your colour' }) : x; }) }); }); CAT.barber = WSAL; }
  var KEEPER_HI = {
    outfit: "Darling, come in, come in. Spin for me. Right. What are we wearing to make him forget his own name tonight?",
    shoes: "Shoes! The most important decision of the evening. Don't tell Belle I said that.",
    salon: 'Sit, sit. Hair, lips, a little blush. By the time I am done, the street lamps will be jealous.',
    acc: "Accessories are the punctuation of an outfit. Let's make yours an exclamation mark.",
    gent: "Ah. You're dressing him. Brave. Most of them come in here and point at the first grey thing they see.",
    barber: "Sit him down. Forty years I've been cutting hair. Never once made a man look worse. Today will not be the first day."
  };
  var KEEPER_BYE = {
    outfit: ['Oh, he is not ready for you.', 'If he says anything other than wow, I am refunding him.', 'You look like the main character. Because you are.'],
    shoes: ['Those shoes are going places. Specifically, his heart.', 'Perfect. Walk like you own the street. You do, tonight.'],
    salon: ['Gorgeous. I would like it on record that I am a genius and you are a muse.', 'Look at you. Honestly, look at you.'],
    acc: ['Sparkling. Like you were not already.', 'Tiny details, huge impact. Just like you.'],
    gent: ['He cleans up nicely. You have excellent taste. In clothes, and in men.', 'He will not even know what hit him. Well. You did.'],
    barber: ['Handsome lad. Tell him Sal says you are too good for him. Then tell him Sal says good luck.', 'Sharp. Now he matches you. Almost.']
  };

  if (PM) {
    KEEPER_HI.outfit = "Ah, come in. Shoulders back. Right. We want you to look like yourself, on your best day. Let's see what fits."; KEEPER_BYE.outfit = ['Now that is a proper fit. Stand up straight and the rest looks after itself.', 'Sharp. If the evening goes well, I take half the credit.'];
    KEEPER_HI.salon = "Sit down, sit down. Forty years I've been cutting hair. Never once made a man look worse. Today will not be the first day."; KEEPER_BYE.salon = ['Handsome. Tell them Sal did it.', 'There he is. Go on, somebody is waiting for you.']; KEEPER_BYE.shoes = ['Good shoes. Now go and stand next to somebody lovely.', 'Perfect. Walk like you own the street. You do, tonight.'];
  }
  if (!DM) {
    KEEPER_HI.gent = "Oh, you're choosing for her! Brave. Think about what makes her smile, not what's in the window."; KEEPER_BYE.gent = ['She is going to love that. You were paying attention, I can tell.', 'You have excellent taste. In clothes, and in women.'];
    KEEPER_HI.barber = 'Her turn. Hair, lips, a little blush. She only needs a nudge, the rest is already there.'; KEEPER_BYE.barber = ['Gorgeous. Look at her. No, really, look at her.', 'Done. I am a genius, and she made it easy.'];
  }
  KEEPER_HI.outfit = D(KEEPER_HI.outfit); KEEPER_HI.salon = PM ? KEEPER_HI.salon : D(KEEPER_HI.salon); if (!PM) { KEEPER_BYE.outfit = Dx(KEEPER_BYE.outfit); KEEPER_BYE.shoes = Dx(KEEPER_BYE.shoes); }

  /* ---------- the dressing room (a little set of its own) ---------- */
  var ROOM = new T.Vector3(300, 0, 0);
  var room = new T.Group(); room.position.copy(ROOM); scene.add(room);
  var backT = SM.tex(256, 256, function (g) { var gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#fff0f4'); gr.addColorStop(1, '#f0c8d8'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); g.fillStyle = 'rgba(255,255,255,.5)'; for (var k2 = 0; k2 < 40; k2++) { g.beginPath(); g.arc(Math.random() * 256, Math.random() * 256, 2 + Math.random() * 4, 0, 7); g.fill(); } });
  var back = new T.Mesh(new T.CylinderGeometry(5, 5, 6, 32, 1, true, Math.PI * 0.5, Math.PI), new T.MeshBasicMaterial({ map: backT, side: T.BackSide })); back.position.y = 3; room.add(back);
  var roomFloor = P(G.circle, 0xf8e8ee, 5, [0, 0.01, 0], [-Math.PI / 2, 0, 0], room);
  P(G.cyl, 0xffffff, [1.1, 0.2, 1.1], [0, 0.1, 0], null, room); P(G.torus, M(0xffd0e0, { emissive: 0xc08090 }), [1.12, 1.12, 0.3], [0, 0.2, 0], [Math.PI / 2, 0, 0], room);
  E.collider(ROOM.x - 1.1, 0, ROOM.z - 1.1, ROOM.x + 1.1, 0.2, ROOM.z + 1.1, { cam: false });
  var roomL = new T.PointLight(0xffffff, 0.9, 12); roomL.position.set(0, 3, 3); room.add(roomL);
  var sparkleR = []; for (i = 0; i < 12; i++) { var spk = E.glow(0xffffff, 0.3); spk.position.set((Math.random() - 0.5) * 6, 0.5 + Math.random() * 3, -1 - Math.random() * 2); room.add(spk); sparkleR.push(spk); }
  E.update(function (dt, t) { sparkleR.forEach(function (s, k2) { s.material.opacity = 0.3 + Math.sin(t * 2 + k2) * 0.3; }); });

  /* shop sheet UI */
  var css = document.createElement('style'); css.textContent =
    '#shop{position:fixed;z-index:60;left:0;right:0;bottom:0;background:rgba(var(--cream-rgb),.97);border-radius:24px 24px 0 0;box-shadow:0 -10px 30px rgba(0,0,0,.3);padding:12px 12px calc(var(--sab) + 12px);transform:translateY(110%);transition:transform .45s cubic-bezier(.2,.9,.25,1.05);max-height:46vh;display:flex;flex-direction:column}' +
    '#shop.on{transform:none}#shop .hd{display:flex;align-items:center;gap:8px;margin-bottom:8px}#shop .hd b{flex:1;font-family:var(--serif);font-weight:400;font-size:20px;color:var(--deep)}' +
    '#shop .hd button{background:var(--yellow);border-radius:999px;padding:9px 16px;font-weight:800;color:var(--ink)}' +
    '#shop .tabs{display:flex;gap:6px;overflow-x:auto;margin-bottom:8px;scrollbar-width:none}#shop .tabs button{flex:none;padding:7px 12px;border-radius:999px;background:var(--paper2);font-weight:700;font-size:13px;color:var(--ink)}#shop .tabs button.on{background:var(--deep);color:#fff}' +
    '#shop .items{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;overflow-y:auto;padding-bottom:4px}#shop .items button{background:#fff;border-radius:16px;padding:8px 4px;display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11.5px;font-weight:700;color:var(--ink);box-shadow:0 2px 6px rgba(0,0,0,.1);border:2px solid transparent;min-height:74px}' +
    '#shop .items button.on{border-color:var(--rose)}#shop .items i{width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:17px;box-shadow:inset 0 0 0 2px rgba(0,0,0,.08)}' +
    'body.inshop #joy,body.inshop #guideBtn,body.inshop #arrow,body.inshop #act,body.inshop #goal,body.inshop #map,body.inshop #mini-map{display:none!important}' +
    '#stars{position:fixed;z-index:62;left:0;right:0;top:30%;margin:auto;width:max-content;max-width:90%;background:rgba(var(--cream-rgb),.97);border-radius:24px;padding:18px 22px;text-align:center;box-shadow:0 14px 40px rgba(0,0,0,.4);transform:scale(.6);opacity:0;transition:all .45s cubic-bezier(.2,.9,.25,1.3);pointer-events:none}#stars.on{transform:none;opacity:1}#stars .s{font-size:34px;letter-spacing:4px}#stars p{margin:6px 0 0;font-family:var(--hand);font-size:22px;color:var(--deep)}' +
    '#mini .bar{position:relative;height:44px;border-radius:999px;background:#2a2230;overflow:hidden;margin:12px 0}#mini .zone{position:absolute;top:0;bottom:0;background:linear-gradient(90deg,#ff8ab0,#ffd0e0,#ff8ab0)}#mini .mk{position:absolute;top:4px;bottom:4px;width:8px;border-radius:4px;background:#fff;box-shadow:0 0 10px #fff}';
  document.head.appendChild(css);
  var sheet = document.createElement('div'); sheet.id = 'shop'; sheet.innerHTML = '<div class="hd"><b></b><button>Done ✓</button></div><div class="tabs"></div><div class="items"></div>'; document.body.appendChild(sheet);
  var starsEl = document.createElement('div'); starsEl.id = 'stars'; starsEl.innerHTML = '<div class="s"></div><p></p>'; document.body.appendChild(starsEl);
  var curShop = null, curTab = 0, model = null;
  function enterShop(sh) {
    curShop = sh; curTab = 0; E.stopAuto && E.stopAuto();
    E.fade(function () {
      document.body.classList.add('inshop'); E.locked = true; E.cfg.bounds = null;
      back.material.color.set(sh.c).lerp(new T.Color(0xffffff), 0.5); roomFloor.material = M(new T.Color(sh.c).lerp(new T.Color(0xffffff), 0.75).getHex());
      if (sh.who === 'her') { pl.pos.set(ROOM.x, 0.2, ROOM.z); pl.vel.set(0, 0, 0); pl.yaw = 0; model = 'her'; }
      else { pl.pos.set(ROOM.x + 20, 0, ROOM.z); him.position.set(ROOM.x, 0.2, ROOM.z); him.rotation.y = 0; model = 'him'; }
      E.cam.yaw = 0.25; E.cam.pitch = 0.08;
      E.camOverride = function (cam) { var c = E.cam, d = 4.4, tx = ROOM.x, tz = ROOM.z; cam.position.set(tx + Math.sin(c.yaw) * d, 1.35, tz + Math.cos(c.yaw) * d); cam.lookAt(tx, 0.12, tz); };
      drawSheet(); sheet.classList.add('on');
      if (!sh.pushed) sh.pushed = S.pushBack(function () { sh.pushed = null; leaveShop(); });
    }, 450);
    E.wait(0.9, function () { E.toast(sh.keeper + ': ' + KEEPER_HI[sh.id].split('.')[0] + '…', 2600); S.say(KEEPER_HI[sh.id], sh.kv); });
    if (!F.music) { F.music = 1; }
  }
  function drawSheet() {
    var sh = curShop, cats = CAT[sh.id];
    sheet.querySelector('b').textContent = sh.icon + ' ' + sh.name;
    sheet.querySelector('.tabs').innerHTML = cats.map(function (c, k2) { return '<button class="' + (k2 === curTab ? 'on' : '') + '" data-t="' + k2 + '">' + c.tab + '</button>'; }).join('');
    var cat = cats[curTab], look = sh.who === 'her' ? F.her : F.him, pk = F.pick[sh.id + ':' + cat.tab];
    sheet.querySelector('.items').innerHTML = cat.items.map(function (x, k2) {
      var sw = x.c != null ? 'background:#' + new T.Color(x.c).getHexString() : 'background:#f4f0ec';
      return '<button data-k="' + k2 + '" class="' + (pk === k2 ? 'on' : '') + '"><i style="' + sw + '">' + (x.e && x.c == null ? x.e : (x.e && x.e !== '—' ? '<span style="filter:drop-shadow(0 1px 1px #fff)">' + x.e + '</span>' : '')) + '</i>' + (x.n || '&nbsp;') + '</button>';
    }).join('');
    Array.prototype.forEach.call(sheet.querySelectorAll('.tabs button'), function (b) { b.onclick = function () { curTab = +b.dataset.t; S.pop(); drawSheet(); }; });
    Array.prototype.forEach.call(sheet.querySelectorAll('.items button'), function (b) { b.onclick = function () { pickItem(+b.dataset.k); }; });
  }
  function pickItem(k2) {
    var sh = curShop, cat = CAT[sh.id][curTab], x = cat.items[k2], look = sh.who === 'her' ? F.her : F.him;
    if (cat.recolour) {
      if (look.dress != null && look.dress !== true) { look.dress = x.c; if (look.dressC != null) look.dressC = x.c; if (look.jacketIn != null && look.jacket != null) look.jacketIn = x.c; }
      else if (look.jacket != null) look.jacket = x.c; else look.top = x.c;
    } else {
      if (cat.tab === 'Dresses' || cat.tab === 'Sets') { var ot = sh.id + ':' + (cat.tab === 'Sets' ? 'Dresses' : 'Sets'); delete F.tags[ot]; delete F.pick[ot]; }
      (cat.reset || []).forEach(function (key) { delete look[key]; });
      Object.keys(x.set || {}).forEach(function (key) { look[key] = x.set[key]; });
      if (sh.who === 'her' && look.dress == null && look.top == null) look.top = C.white;
      if (sh.who === 'him' && look.top == null) look.top = C.white;
      if (look.bottom == null && look.dress == null) look.bottom = sh.kind === 'm' ? 0x2a2a34 : C.black;
      F.tags[sh.id + ':' + cat.tab] = x.tags;
    }
    F.pick[sh.id + ':' + cat.tab] = k2; F.done[sh.id] = 1; E.save();
    if (sh.who === 'her') { rebuildHer(); pl.g.position.copy(pl.pos); } else { buildHim(); him.position.set(ROOM.x, 0.2, ROOM.z); }
    var g = sh.who === 'her' ? pl.g : him; HUMAN.express(g, 'oh'); setTimeout(function () { HUMAN.express(g, 'smile'); }, 600);
    S.tone(900 + Math.random() * 300, 0.12, 'sine', 0.2); S.vibrate(8); drawSheet();
    var t0 = 0; E.anim(function (dt) { t0 += dt; g.rotation.y = Math.sin(t0 * Math.PI) * 0.6; return t0 < 1; });
  }
  sheet.querySelector('.hd button').onclick = function () { if (curShop && curShop.pushed) { var f = curShop.pushed; curShop.pushed = null; f(); } leaveShop(); };
  function leaveShop() {
    var sh = curShop; if (!sh) return; curShop = null; sheet.classList.remove('on');
    var bye = KEEPER_BYE[sh.id][(Math.random() * KEEPER_BYE[sh.id].length) | 0];
    S.say(bye, sh.kv); E.toast(bye, 2600);
    E.fade(function () {
      document.body.classList.remove('inshop'); E.camOverride = null; E.locked = false; E.cfg.bounds = BOUNDS;
      E.place(sh.s * 4.6, 0, sh.z, sh.s < 0 ? Math.PI / 2 : -Math.PI / 2); E.cam.yaw = sh.s < 0 ? -Math.PI / 2 + 0.3 : Math.PI / 2 - 0.3;
      buildHim(); updateGoal(); badges();
    }, 450);
  }
  function badges() { SHOPS.forEach(function (sh) { sh.badge.visible = !!F.done[sh.id] && F.ch === 1; }); }

  /* ---------- goals: always one clear next step ---------- */
  var REQ = ['outfit', 'shoes', 'salon', 'gent'];
  function nextShop() { var order = ['outfit', 'shoes', 'salon', 'acc', 'gent', 'barber']; for (var k2 = 0; k2 < order.length; k2++) if (!F.done[order[k2]]) return SHOPS.filter(function (s) { return s.id === order[k2]; })[0]; return null; }
  function ready() { return REQ.every(function (r) { return F.done[r]; }); }
  function updateGoal() {
    if (F.ch !== 1) return;
    var left = SHOPS.filter(function (s) { return !F.done[s.id]; }).length;
    if (!ready()) { var n = nextShop(); E.goal('Get ready: ' + n.icon + ' ' + n.name + ' next (' + (6 - left) + '/6 shops)'); }
    else E.goal(left ? 'Ready! Meet {his} at the fountain (or keep shopping)' : 'You look unreal. Meet {his} at the fountain');
  }
  E.target = function () {
    if (F.ch !== 1) return null;
    if (ready() && (!nextShop() || F.goFountain)) return new T.Vector3(0, 0, -19.5);
    var n = nextShop(); return n ? n.door : new T.Vector3(0, 0, -19.5);
  };
  E.interact({ pos: [0, 1, -20.4], r: 2.6, label: 'Meet {his}', when: function () { return F.ch === 1; }, use: function () {
    if (!ready()) { var miss = REQ.filter(function (r) { return !F.done[r]; }).map(function (r) { return SHOPS.filter(function (s) { return s.id === r; })[0].name; }); E.say([{ who: '{his}', text: "You're early! I love that. But you still wanted to visit " + miss.join(' and ') + ". I'll wait. I'm very good at waiting for you." }]); F.goFountain = 0; return; }
    meet();
  } });
  E.interact({ pos: [4.2, 1, -19.2], r: 2, label: 'Chat', marker: false, when: function () { return F.ch === 1; }, use: function () {
    var lines = ["I have sat on this bench for thirty years watching people fall in love. I am very good at it. The watching. And the falling, once.", "Ooh. Come back when you're dressed, dear. I give stars. I am a harsh but fair critic.", 'He keeps fixing his collar and checking the time. Nervous boys are the best ones. Remember that.'];
    E.say([{ who: 'Mrs. Pemberton', text: D(lines[(Math.random() * lines.length) | 0]) }]);
  } });

  /* ---------- the impress rating ---------- */
  var SPOTS = {
    cafe: { n: 'Moonbean Café', e: '☕', want: ['cozy', 'cute', 'casual'] },
    roof: { n: 'Rooftop dinner', e: '🌃', want: ['elegant', 'bold'] },
    fair: { n: 'The carnival', e: '🎡', want: ['playful', 'casual', 'cute'] },
    beach: { n: 'Beach at sunset', e: '🌅', want: ['cute', 'casual', 'elegant'] }
  };
  function score() {
    var want = SPOTS[F.spot].want, s = 1;
    ['outfit:Dresses', 'outfit:Sets', 'outfit:Outfit'].forEach(function (k2) { if (F.tags[k2] && (F.pick[k2] != null) && F.tags[k2].some(function (t) { return want.indexOf(t) >= 0; })) s += 1.2; });
    ['shoes:Shoes', 'salon:Style', 'salon:Cut'].forEach(function (k2) { if (F.tags[k2] && F.tags[k2].some(function (t) { return want.indexOf(t) >= 0; })) s += 0.8; });
    if (['acc:Necklace', 'acc:Earrings', 'acc:Bag', 'acc:Hair & hats', 'acc:Chain', 'acc:Hats', 'acc:Glasses'].some(function (k2) { return F.tags[k2] && F.tags[k2].length; })) s += 0.5;
    if (['gent:Outfit', 'gent:Dresses', 'gent:Sets'].some(function (k2) { return F.tags[k2] && F.pick[k2] != null && F.tags[k2].some(function (t) { return want.indexOf(t) >= 0; }); })) s += 0.8;
    if (Object.keys(F.tags).some(function (k2) { return F.tags[k2].indexOf('mine') >= 0; })) s += 0.4;
    return Math.max(2, Math.min(5, Math.round(s)));
  }
  function meet() {
    F.ch = 2; E.save(); E.goal(''); badges(); E.stopAuto && E.stopAuto();
    var st = score(); F.stars = st; E.save();
    E.locked = true; E.place(0, 0, -19.3, Math.PI); him.rotation.y = 0; E.cam.yaw = 0.9; E.cam.pitch = 0.12;
    var pemLines = { 5: 'Five stars. I have not given five stars since 1987. I am a little emotional.', 4: 'Four stars, and the missing one is only because I never give five. Well. Almost never.', 3: 'Three stars, but honestly, dear? He is not looking at the outfit. Look at his face.', 2: 'Two stars for the outfit. Ten for the way he is looking at you. The math is in your favour.' };
    starsEl.querySelector('.s').textContent = '⭐'.repeat(st) + '🤍'.repeat(5 - st); starsEl.querySelector('p').textContent = 'Mrs. Pemberton rates your look';
    setTimeout(function () { starsEl.classList.add('on'); S.chime(0, st + 2, 0.1); }, 400); setTimeout(function () { starsEl.classList.remove('on'); }, 3200);
    var spot = SPOTS[F.spot];
    var wow = st >= 4 ? ["…Okay. Give me a second. I had a whole speech ready and you just deleted it from my brain.", 'You look like the reason poets drink too much coffee.'] : ["You look so cute I forgot to be nervous. No, wait. Now I'm nervous again.", "I don't know much about fashion, but I know I'd like to look at you for the rest of my life."];
    E.wait(3.4, function () {
      E.say([
        { who: 'Mrs. Pemberton', text: D(pemLines[st]) },
        { who: '{his}', text: wow[0] },
        { who: '{her}', text: 'You clean up nicely yourself. I would know. I picked it.' },
        { who: '{his}', text: wow[1] + ' Shall we? ' + spot.n + ', like you asked.' }
      ], function () { E.fade(function () { startDate(); }, 900); });
    });
  }

  /* ---------- date sets ---------- */
  var SET = { cafe: new T.Vector3(-300, 0, 0), roof: new T.Vector3(-300, 0, 100), fair: new T.Vector3(-300, 0, 200), beach: new T.Vector3(-300, 0, 300) };
  (function buildSets() {
    var c = SET.cafe, g = new T.Group(); g.position.copy(c); scene.add(g);
    P(G.box, 0x8a5a3a, [14, 0.1, 14], [0, 0, 0], null, g); P(G.box, 0xf0d8b8, [14, 6, 0.2], [0, 3, -4], null, g); P(G.box, 0xe8c8a8, [0.2, 6, 14], [-5, 3, 0], null, g);
    P(G.box, M(0x2a3a5a, { emissive: 0x1a2a4a }), [5, 2.6, 0.1], [1.5, 2.2, -3.85], null, g); for (var k2 = 0; k2 < 30; k2++) P(G.sphLo, M(0xffe0a0, { emissive: 0xffc060 }), 0.04, [1.5 + (Math.random() - 0.5) * 4.6, 1.2 + Math.random() * 2, -3.8], null, g);
    P(G.cyl, 0xf4ece0, [0.8, 0.06, 0.8], [0, 0.78, 0], null, g); P(G.cyl, 0x3a2a20, [0.06, 0.78, 0.06], [0, 0.39, 0], null, g);
    [[-0.3, 0.05, 0.12], [0.3, -0.05, -0.1]].forEach(function (p) { P(G.cyl, 0xffffff, [0.08, 0.1, 0.08], [p[0], 0.86, p[2]], null, g); P(G.circle, 0x8a5a3a, 0.065, [p[0], 0.912, p[2]], [-Math.PI / 2, 0, 0], g); });
    var cl = new T.PointLight(0xffc890, 1.2, 10); cl.position.set(0, 3, 1); g.add(cl); var cg = E.glow(0xffd8a0, 1.5); cg.position.set(0, 2.6, 0); g.add(cg); P(G.cone, 0x3a3a3a, [0.35, 0.3, 0.35], [0, 2.9, 0], null, g);
    var bd = new T.Mesh(new T.PlaneGeometry(2.2, 1.4), new T.MeshBasicMaterial({ map: ADV.textPlane(['Moonbean', 'love, but caffeinated'], { w: 512, h: 320, bg: '#2a2a2a', color: '#fff4e0', size: 60 }) })); bd.position.set(-4.85, 2.6, 0); bd.rotation.y = Math.PI / 2; g.add(bd);
    // rooftop
    c = SET.roof; g = new T.Group(); g.position.copy(c); scene.add(g);
    P(G.box, 0x5a5a6a, [16, 0.1, 16], [0, 0, 0], null, g); [[0, -6], [0, 6]].forEach(function (p) { P(G.box, 0x7a7a8a, [16, 1, 0.3], [p[0], 0.5, p[1]], null, g); });
    for (k2 = 0; k2 < 30; k2++) { var bh = 10 + Math.random() * 40, bx = (Math.random() - 0.5) * 140, bz = -30 - Math.random() * 60; P(G.box, M(0x1a1a2a, { emissive: 0x2a2a3a }), [8, bh, 8], [bx, bh / 2 - 20, bz], null, g); for (var w2 = 0; w2 < 8; w2++) P(G.box, M(0xffe0a0, { basic: true }), [0.6, 0.8, 0.1], [bx + (Math.random() - 0.5) * 6, -20 + Math.random() * bh, bz + 4.05], null, g); }
    P(G.cyl, 0xf8f4ec, [0.8, 0.05, 0.8], [0, 0.78, 0], null, g); P(G.cyl, 0x2a2a2a, [0.05, 0.78, 0.05], [0, 0.39, 0], null, g);
    [-0.2, 0.2].forEach(function (x2) { P(G.cyl, 0xfff4e0, [0.03, 0.18, 0.03], [x2, 0.9, 0], null, g); var f2 = E.glow(0xffb060, 0.35); f2.position.set(x2, 1.04, 0); g.add(f2); });
    var rl = new T.PointLight(0xffb070, 1, 8); rl.position.set(0, 1.5, 0); g.add(rl);
    var fl2 = []; for (k2 = -7; k2 <= 7; k2 += 0.5) fl2.push(k2, 2.6 - Math.cos(k2 / 7 * 1.5) * 0.5, -1.5);
    var flg = new T.BufferGeometry(); flg.setAttribute('position', new T.Float32BufferAttribute(fl2, 3)); g.add(new T.Points(flg, new T.PointsMaterial({ map: E.sparkTex, color: 0xffe0a0, size: 0.5, transparent: true, depthWrite: false, blending: T.AdditiveBlending })));
    // carnival
    c = SET.fair; g = new T.Group(); g.position.copy(c); scene.add(g);
    P(G.box, 0x6a5a4a, [40, 0.1, 40], [0, 0, 0], null, g);
    var wheel = new T.Group(); wheel.position.set(0, 9, -14); g.add(wheel); P(G.torus, M(0xffffff, { emissive: 0x806080 }), [7, 7, 0.4], [0, 0, 0], null, wheel);
    for (k2 = 0; k2 < 12; k2++) { var a2 = k2 / 12 * Math.PI * 2; P(G.box, 0xffffff, [0.1, 7, 0.1], [Math.cos(a2) * 3.5, Math.sin(a2) * 3.5, 0], [0, 0, a2 + Math.PI / 2], wheel); var cab = P(G.box, [0xff6a8a, 0x6ac8ff, 0xffd060][k2 % 3], [0.9, 0.8, 0.9], [Math.cos(a2) * 7, Math.sin(a2) * 7 - 0.6, 0], null, wheel); cab.userData.cab = 1; var lg = E.glow([0xff8ab0, 0xa8d8ff, 0xfff0a0][k2 % 3], 1.2); lg.position.set(Math.cos(a2) * 7, Math.sin(a2) * 7, 0.3); wheel.add(lg); }
    [-3, 3].forEach(function (x2) { P(G.box, 0xcccccc, [0.3, 10, 0.3], [x2, 4.5, -14], [0, 0, x2 > 0 ? -0.2 : 0.2], g); });
    E.update(function (dt) { wheel.rotation.z += dt * 0.15; wheel.children.forEach(function (ch) { if (ch.userData.cab) ch.rotation.z = -wheel.rotation.z; }); });
    [[-6, -4, 0xff8ab0], [6, -4, 0x8ac8ff], [-8, 3, 0xffd060]].forEach(function (st2) { P(G.box, 0xfff4ec, [3, 2.2, 2], [st2[0], 1.1, st2[1]], null, g); P(G.box, new T.MeshLambertMaterial({ map: stripes(st2[2]) }), [3.4, 0.1, 2.4], [st2[0], 2.6, st2[1]], [0.2, 0, 0], g); var l3 = E.glow(st2[2], 2); l3.position.set(st2[0], 2.2, st2[1] + 1.2); g.add(l3); });
    var plush = P(G.sph, 0xffb0c8, [0.35, 0.32, 0.3], [6, 2.35, -3.4], null, g); P(G.sph, 0xffb0c8, 0.2, [6, 2.75, -3.35], null, g);
    var cl2 = []; for (k2 = 0; k2 < 120; k2++) cl2.push((Math.random() - 0.5) * 30, 3 + Math.random() * 3, -8 + (Math.random() - 0.5) * 16);
    var clg = new T.BufferGeometry(); clg.setAttribute('position', new T.Float32BufferAttribute(cl2, 3)); g.add(new T.Points(clg, new T.PointsMaterial({ map: E.sparkTex, color: 0xfff0c0, size: 0.6, transparent: true, depthWrite: false, blending: T.AdditiveBlending })));
    // beach
    c = SET.beach; g = new T.Group(); g.position.copy(c); scene.add(g);
    P(G.box, 0xf0d8a8, [80, 0.1, 30], [0, 0, 5], null, g);
    var sea = P(G.box, M(0x5a7ab8, { emissive: 0x3a3a6a }), [300, 0.1, 200], [0, -0.05, -110], null, g);
    var sun = P(G.circle, M(0xffb070, { basic: true }), 12, [0, 5, -150], null, g); var sg2 = E.glow(0xffa060, 60); sg2.position.set(0, 6, -148); g.add(sg2);
    P(G.box, 0xd85a6a, [2.4, 0.04, 1.6], [0, 0.07, 0], null, g); P(G.box, 0xffffff, [2.4, 0.045, 0.2], [0, 0.071, 0.3], null, g);
    var lan = P(G.sph, M(0xfff0c0, { emissive: 0xffc070 }), 0.15, [1.4, 0.2, 0.4], null, g); var lg4 = E.glow(0xffc070, 1.5); lg4.position.set(1.4, 0.3, 0.4); g.add(lg4);
  })();
  var miniEl = null;
  function mini(title, desc, cb) {
    var zoneW = 22, zoneL = 30 + Math.random() * 40, pos = 0, dir = 1, tries = 3, over = false, raf;
    var el = E.panel('<h3>' + title + '</h3><p>' + desc + '</p><div id="mini"><div class="bar"><div class="zone" style="left:' + zoneL + '%;width:' + zoneW + '%"></div><div class="mk"></div></div></div><p id="mtries" style="text-align:center;opacity:.75">3 tries</p><button class="btn" id="mgo" style="width:100%">Now! 💗</button>');
    var mk = el.querySelector('.mk'), last = performance.now();
    function loop(t) { var dt = (t - last) / 1000; last = t; pos += dir * dt * 85; if (pos > 98) { pos = 98; dir = -1; } if (pos < 0) { pos = 0; dir = 1; } mk.style.left = pos + '%'; raf = requestAnimationFrame(loop); }
    raf = requestAnimationFrame(loop);
    el.querySelector('#mgo').onclick = function () {
      if (over) return; var hit = pos + 1 >= zoneL && pos <= zoneL + zoneW; tries--;
      if (hit) { over = true; cancelAnimationFrame(raf); S.chime(2, 5, 0.06); S.vibrate(40); E.closePanel(); cb(true); return; }
      S.tone(160, 0.2, 'triangle', 0.25); el.querySelector('#mtries').textContent = tries + (tries === 1 ? ' try left' : ' tries left');
      if (tries <= 0) { over = true; cancelAnimationFrame(raf); E.closePanel(); cb(false); }
    };
  }

  /* ---------- the dates ---------- */
  var DATES = {
    cafe: {
      intro: [{ who: '{his}', text: "I asked for the corner table. It's the only one where the light makes you look like a painting. I checked. Twice." }, { who: '{her}', text: 'You scouted the lighting?' }, { who: '{his}', text: 'I scouted the lighting.' }],
      c1: { q: 'He slides a menu across the table. "Order for me. I trust you completely, which is honestly terrifying."', o: [['Order him your favourite drink', 'sweet', "Now we match. Every sip is going to taste like you're winning."], ['Order him the weirdest thing on the menu', 'funny', "Lavender-chilli-oat latte. He drinks it. He maintains eye contact. He says it's the best thing he's ever had, and he's lying beautifully."], ['Order nothing. Steal his', 'bold', 'You take his cup without asking. He watches you drink from it like you just signed something important.']] },
      mini: ['Latte art', 'The barista lets you pour the foam. Tap when the marker is in the pink to draw a perfect heart.', "A perfect little heart. He takes a photo of it. Then he takes a photo of you laughing at him taking a photo of it.", 'It looks less like a heart and more like a potato. He names it. He loves it.'],
      c2: { q: 'The café is closing. He walks you to the door and stops, nervous.', o: [['"Same time next week?"', 'sweet', 'He says yes so fast it barely counts as a word.'], ['"You owe me a croissant, by the way."', 'funny', 'He buys you three. "Interest," he says.'], ['Fix his collar and stay close a second longer', 'bold', 'He forgets how to breathe. You can tell. You enjoy it.']] }
    },
    roof: {
      intro: [{ who: '{his}', text: 'I may have bribed a building manager with homemade cookies to get us up here. Worth it.' }, { who: '{her}', text: 'You bake?' }, { who: '{his}', text: 'I do now. For you, I do now.' }],
      c1: { q: 'The whole city is lit up below you. He says: "I wanted to show you the view. But you\'re the view. I know. I heard it too. I\'m keeping it."', o: [['"That was so cheesy. Say another one."', 'funny', '"You\'re the reason the city stays up at night." He is unstoppable now. You have created a monster.'], ['Take his hand on the table', 'sweet', 'He turns his hand over so your fingers fit. Like he was saving the space.'], ['"Dance with me. Right here."', 'bold', 'There is no music. He hums. Badly. It is the best song you have ever heard.']] },
      mini: ['Catch a shooting star', 'A star is crossing the sky. Tap when the marker hits the pink to catch it and make a wish.', "You catch it. He asks what you wished for. You don't tell him. He looks at you like he already knows.", 'It slips away. "That\'s fine," he says. "Mine already came true. You\'re sitting right here."'],
      c2: { q: 'The candles burn low. He says, quietly: "Can I tell you something embarrassing?"', o: [['"Always."', 'sweet', '"I practised this whole night in the mirror. And then you walked in and I forgot every word. I don\'t think I ever needed them."'], ['"Only if it\'s really embarrassing."', 'funny', '"I tripped on the stairs coming up here. Twice. Because I was thinking about you."'], ['"Tell me something true instead."', 'bold', '"True? I\'d choose you in every version of my life. Even the ones where I don\'t know you yet."']] }
    },
    fair: {
      intro: [{ who: '{his}', text: "Ferris wheel, cotton candy, rigged games. I'm going to win you the biggest, ugliest plush in this entire carnival." }, { who: '{her}', text: 'And if you lose?' }, { who: '{his}', text: 'Then I buy it. Professionally. With dignity.' }],
      c1: { q: 'The ring toss man looks at {his}, looks at you, and says: "You should throw. He has the face of a man who misses."', o: [['"I\'ll throw. Watch and learn."', 'bold', 'He watches. He does not learn anything, he is just watching you.'], ['"We throw together, on three."', 'sweet', "Your hands on the same ring. You both miss. You both don't care."], ['"He absolutely has that face."', 'funny', '{his} is betrayed. {his} is delighted. Both at once.']] },
      mini: ['Ring toss', 'Land the ring on the bottle. Tap when the marker is in the pink.', 'The giant pink bear is yours. He carries it all night like a proud father.', 'You miss. He buys the bear anyway, with enormous dignity.'],
      c2: { q: 'At the very top of the Ferris wheel, the whole fair is glowing underneath you.', o: [['Lean your head on his shoulder', 'sweet', 'He goes very still, like you\'re a butterfly that landed on him.'], ['Rock the cabin, just a little', 'funny', 'He grips the bar. "I am NOT scared," he says, terrified, laughing.'], ['"Kiss me before we reach the bottom."', 'bold', 'You reach the bottom a little sooner than either of you would have liked.']] }
    },
    beach: {
      intro: [{ who: '{his}', text: 'Blanket. Lantern. Snacks. A playlist that I made in four hours and will pretend I made in four minutes.' }, { who: '{her}', text: 'Four hours?' }, { who: '{his}', text: 'Four minutes. Obviously.' }],
      c1: { q: 'The sun is sinking into the sea. He kicks off his shoes. "Race you to the water?"', o: [['Race him, and cheat', 'funny', 'You push his shoulder and run. He lets you win, then pretends he didn\'t, badly.'], ['Walk instead, holding his hand', 'sweet', 'The water is cold. His hand is warm. You remember both.'], ['"Loser has to say something embarrassing."', 'bold', 'He loses on purpose. "Every time my phone buzzes, I hope it\'s you."']] },
      mini: ['Skip a stone', 'He bets you can\'t make it skip. Tap when the marker is in the pink.', 'Five skips. He applauds like you just won the Olympics.', 'It sinks immediately. He says it was a "dramatic, artistic choice." It was.'],
      c2: { q: 'The stars come out over the water. He is quiet, then: "Can I keep this one? This night?"', o: [['"You can keep all of them."', 'sweet', 'He writes the date in the sand, then a heart, then your initials inside it, like a teenager. It is perfect.'], ['"Only if you carry me back to the car."', 'funny', 'He does. Halfway. Then you both collapse in the sand laughing.'], ['"Keep me instead."', 'bold', '"Deal," he says, like it\'s the easiest decision of his life. It is.']] }
    }
  };
  DATES = Dx(DATES);
  function startDate() {
    var DD = DATES[F.spot], at = SET[F.spot]; F.ch = 3; E.save(); E.cfg.bounds = null; E.camOverride = null; document.body.classList.add('inshop');
    var sit = F.spot === 'cafe' || F.spot === 'roof';
    pl.pos.set(at.x + 0.75, 0, at.z + 0.45); pl.vel.set(0, 0, 0); pl.yaw = -Math.PI / 2 - 0.4; pl.g.position.copy(pl.pos); pl.g.rotation.y = pl.yaw;
    him.position.set(at.x - 0.75, 0, at.z + 0.45); him.rotation.y = Math.PI / 2 + 0.4;
    E.locked = true;
    E.camOverride = function (cam, dt) { var t = E.time * 0.05; cam.position.set(at.x + Math.sin(t) * 0.8, 2.1, at.z + 5.4); cam.lookAt(at.x, 0.35, at.z); };
    E.music(F.spot === 'fair' ? 'playful' : 'romance');
    F.style = F.style || { sweet: 0, funny: 0, bold: 0 };
    function choice(c, done) {
      E.choose('{her}', c.q, c.o.map(function (o) { return o[0]; }), function (i2) { var o = c.o[i2]; F.style[o[1]]++; E.save(); HUMAN.express(him, o[1] === 'funny' ? 'oh' : 'smile'); E.say([{ text: o[2], v: 'narrator' }], done); });
    }
    E.say(DD.intro, function () {
      choice(DD.c1, function () {
        mini(DD.mini[0], DD.mini[1], function (ok) { F.miniOk = ok ? 1 : 0; if (ok) F.style.sweet += 0.5; E.say([{ text: ok ? DD.mini[2] : DD.mini[3], v: 'narrator' }], function () { choice(DD.c2, ending); }); });
      });
    });
  }
  var ENDINGS = {
    sweet: {
      hi: { t: 'The Perfect Night', s: ['Everything fit: the outfit, the place, the way your hand fit in his on the walk home.', 'He texted you before you were even through your front door: "Home safe? Also: I think about you more than is reasonable."'], l: "I've read about people who walk into a room and change the air in it. I never believed it until you walked in tonight and I forgot every other person existed." },
      lo: { t: 'Soft Launch', s: ['Maybe the outfit didn\'t exactly match the place. He didn\'t notice. He spent the whole night noticing you instead.', 'On the walk home he said: "You could wear a bin bag and I\'d still need a minute to remember how to speak."'], l: "You could show up in anything, anywhere, and I'd still look at you like you hung the moon. You did. Personally. I watched." }
    },
    funny: {
      hi: { t: 'Chaotic & Perfect', s: ['Nothing went to plan and every single thing went right. You laughed so hard the people at the next table started laughing too.', '"Best date of my life," he said, with cotton candy on his collar. "Also the most dangerous."'], l: "Other people want fireworks. I want you, laughing so hard you snort, and then glaring at me for hearing it. That's my favourite sound in the world. Don't fight me on this." },
      lo: { t: 'Beautiful Disaster', s: ['Wrong outfit, wrong shoes, right person. You tripped twice, he tripped three times, and neither of you has ever had more fun.', 'He saved the receipt. He says it\'s "historical evidence".'], l: "If this is what a disaster looks like, I want to live inside it. Ruin every plan I make, as long as you're the one doing it." }
    },
    bold: {
      hi: { t: 'Main Character Energy', s: ['You walked in like you owned the night, and honestly? You did. He didn\'t stand a chance, and he knew it from the first look.', 'By the end of the night he had stopped pretending to be cool. "You have me," he said. "Completely. You know that, right?"'], l: "You don't walk into my life, you take it over, and I let you. Every time. I would hand you the whole world and then ask if you wanted another one." },
      lo: { t: 'No Notes', s: ['The outfit was a bold choice for the place. So was the way you looked at him. Only one of those mattered.', 'He didn\'t say much on the walk home. He didn\'t need to. He just kept holding your hand like he was scared you\'d disappear.'], l: "I'm not scared of much. I'm scared of how much I'd give up just to keep you looking at me the way you did tonight. Turns out, everything. The answer is everything." }
    }
  };
  ENDINGS = Dx(ENDINGS);
  function ending() {
    var st = F.style, style = st.bold > st.sweet && st.bold >= st.funny ? 'bold' : (st.funny > st.sweet ? 'funny' : 'sweet');
    var tier = F.stars >= 4 ? 'hi' : 'lo', en = ENDINGS[style][tier];
    var got = S.load('mfh_date_endings', {}); got[style + tier] = 1; S.save('mfh_date_endings', got);
    var n = Object.keys(got).length;
    E.say([{ who: '{his}', text: 'Hey, {her}? Thank you for tonight. And for dressing me. I have never looked this good. That is entirely your fault.' }], function () {
      E.end({ title: en.t + ' · ending ' + n + ' of 6 found', story: en.s.concat(['Look: ' + '⭐'.repeat(F.stars) + ' · ' + SPOTS[F.spot].e + ' ' + SPOTS[F.spot].n + '. Play again with a different place, outfit or answers to find the other endings.']), line: en.l });
    });
  }

  /* ---------- start ---------- */
  E.intro({ title: 'Date Night', sub: D('dress up, dress him up, fall a little more'), text: [
    'Your phone buzzes. It\'s {his}: "Tonight. 8 pm. Juniper Lane. Wear whatever makes you feel like you. Oh, and… I trust you completely. Pick my outfit too?"',
    'Six little shops. One fountain. ' + (DM ? 'One very nervous boy.' : 'One very nervous girl.'),
    D('Dress up, dress him up,') + ' then go on the date and see how the night ends. There are six different endings.'
  ], begin: 'Get ready' }, function (fresh) {
    E.start(); E.music('playful', 0.06);
    if (fresh) { F.her = Object.assign({}, HER0); F.him = Object.assign({}, HIM0); F.pick = {}; F.tags = {}; F.done = {}; F.style = null; }
    rebuildHer(); buildHim(); badges();
    if (F.ch >= 2) { F.ch = 1; }
    if (!F.ch || !F.spot) {
      F.ch = 1; E.place(0, 0, 18, Math.PI); E.save();
      E.wait(0.6, function () {
        E.choose('{his} 💬', '"One more thing: where do you want to go? I\'ll make it happen."', ['☕ Cosy café', '🌃 Rooftop dinner', '🎡 The carnival', '🌅 Beach at sunset'], function (i2) {
          F.spot = ['cafe', 'roof', 'fair', 'beach'][i2]; E.save();
          var hint = { cafe: 'cosy, cute or casual', roof: 'elegant or bold', fair: 'playful, casual or cute', beach: 'cute, casual or a little elegant' }[F.spot];
          E.say([{ who: '{her}', text: SPOTS[F.spot].n + '. Okay. Something ' + hint + '. And something for ' + D('him') + '. Let\'s go shopping.' }], function () { updateGoal(); E.toast('Tip: 🧭 Guide me walks you to the next shop', 3200); });
        });
      });
    } else { E.place(0, 0, 16, Math.PI); updateGoal(); }
  });
  window.__date = { F: F, SHOPS: SHOPS, enterShop: enterShop, pickItem: pickItem, leaveShop: leaveShop, meet: meet, startDate: startDate, CAT: CAT, score: score, mini: mini, setTab: function (t) { curTab = t; drawSheet(); } };
})();
