/* The Red Thread: an original myth RPG. Inspired by the Old Man under the Moon, the Jade Rabbit,
   the magpie bridge of Qixi and the trials and riddles of Greek myth, but its own story. */
(function () {
  var N = S.N;
  var E = ADV.create({ id: 'myth', bg: 0x0e1430, fog: [0x1a2448, 45, 200], camDist: 5.2, camH: 1.4, pitch: 0.3, speed: 4.8, autoCam: 0.8, far: 900,
    groundY: function (x, z) { return groundY(x, z); },
    look: { top: 0xf4ece0, sleeve: 0xf4ece0, bottom: N.rose, dress: true, dressC: N.rose, belt: 0xc8202e, hair: 0x2a1810, shoe: 0x6a2a2a } });
  if (!E) return;
  var T = THREE, P = SM.P, G = SM.G, M = SM.M, F = E.flags, scene = E.scene, pl = E.player;
  var me = '{her}', TUZI = 'Tuzi, the jade rabbit', ELDER = 'The Moon Elder', GUARD = 'The Guardian', VOICE = 'A voice, down the thread';
  E.voices = E.voices || {}; E.voices[TUZI] = 'cute'; E.voices[ELDER] = 'old'; E.voices[GUARD] = 'villain'; E.voices[VOICE] = 'him'; E.voices['The Forgetting'] = 'ghost';
  var rnd = (function (a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; })(7717);
  E.useHearts(true);

  /* ---------- sky, moon, clouds ---------- */
  scene.add(new T.HemisphereLight(0xb8c8ff, 0x3a2448, 0.85));
  var moonL = new T.DirectionalLight(0xfff0d8, 0.75); moonL.position.set(-60, 80, -120); scene.add(moonL);
  var sky = new T.Mesh(new T.SphereGeometry(800, 24, 12), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying float h; void main(){ h=normalize(position).y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: 'varying float h; void main(){ vec3 a=vec3(0.04,0.06,0.17), b=vec3(0.16,0.13,0.32), c=vec3(0.42,0.3,0.5); vec3 col=mix(c,b,smoothstep(-0.1,0.12,h)); col=mix(col,a,smoothstep(0.12,0.7,h)); gl_FragColor=vec4(col,1.0); }' }));
  scene.add(sky);
  var sp = []; for (var i = 0; i < 900; i++) { var th = rnd() * 6.28, ph = 0.05 + rnd() * 1.45; sp.push(Math.cos(th) * Math.cos(ph) * 700, Math.sin(ph) * 700, Math.sin(th) * Math.cos(ph) * 700); }
  var sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute(sp, 3)); scene.add(new T.Points(sg, new T.PointsMaterial({ color: 0xffffff, size: 2, sizeAttenuation: false, fog: false })));
  var moonT = SM.tex(256, 256, function (g) { var r = g.createRadialGradient(110, 100, 20, 128, 128, 128); r.addColorStop(0, '#fffaf0'); r.addColorStop(1, '#e8dcc0'); g.fillStyle = r; g.beginPath(); g.arc(128, 128, 126, 0, 7); g.fill(); g.fillStyle = 'rgba(160,150,130,.25)'; [[90, 90, 22], [160, 120, 30], [120, 180, 18], [180, 70, 12], [70, 150, 14]].forEach(function (c) { g.beginPath(); g.arc(c[0], c[1], c[2], 0, 7); g.fill(); }); });
  var moon = new T.Mesh(new T.CircleGeometry(70, 48), new T.MeshBasicMaterial({ map: moonT, fog: false, transparent: true })); moon.position.set(-150, 120, -420); moon.lookAt(0, 0, 0); scene.add(moon);
  var mg = E.glow(0xfff0d0, 360); mg.position.copy(moon.position); mg.material.opacity = 0.35; mg.material.fog = false; scene.add(mg);
  var cloudT = SM.tex(256, 256, function (g) { g.fillStyle = '#5a4a7a'; g.fillRect(0, 0, 256, 256); for (var i = 0; i < 160; i++) { var x = rnd() * 256, y = rnd() * 256, r = 10 + rnd() * 30; var gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(230,210,240,.5)'); gr.addColorStop(1, 'rgba(230,210,240,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); } });
  cloudT.wrapS = cloudT.wrapT = T.RepeatWrapping; cloudT.repeat.set(14, 14);
  var clouds = new T.Mesh(new T.PlaneGeometry(2000, 2000), new T.MeshLambertMaterial({ map: cloudT, emissive: 0x2a2040 })); clouds.rotation.x = -Math.PI / 2; clouds.position.y = -16; scene.add(clouds);
  E.update(function (dt) { cloudT.offset.x += dt * 0.004; cloudT.offset.y += dt * 0.002; });

  /* ---------- islands ---------- */
  var ISL = [], STONES = [];
  function island(x, z, r, top, side, list) {
    var g = new T.Group(); g.position.set(x, 0, z); scene.add(g);
    P(new T.CylinderGeometry(r, r * 0.94, 1.2, 40), top, null, [0, -0.6, 0], null, g);
    P(new T.CylinderGeometry(r * 0.94, r * 0.4, r * 0.5, 14), side, null, [0, -1.2 - r * 0.25, 0], null, g);
    P(new T.ConeGeometry(r * 0.4, r * 0.7, 10), side, null, [0, -1.2 - r * 0.5 - r * 0.35, 0], [Math.PI, 0, 0], g);
    var o = { x: x, z: z, r: r, g: g, on: true }; (list || ISL).push(o); return o;
  }
  var bridges = [];
  function groundY(x, z) {
    for (var i = 0; i < ISL.length; i++) { var o = ISL[i]; if (o.on && (x - o.x) * (x - o.x) + (z - o.z) * (z - o.z) < o.r * o.r) return 0; }
    for (i = 0; i < STONES.length; i++) { o = STONES[i]; if ((x - o.x) * (x - o.x) + (z - o.z) * (z - o.z) < o.r * o.r) return o.y; }
    return -1000;
  }
  function bridge(x0, z0, x1, z1, on) {
    var len = Math.hypot(x1 - x0, z1 - z0), cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, alongX = Math.abs(x1 - x0) > Math.abs(z1 - z0);
    var g = new T.Group(); scene.add(g);
    for (var k = 0; k < len; k += 0.7) { var px = alongX ? Math.min(x0, x1) + k : cx, pz = alongX ? cz : Math.min(z0, z1) + k; P(G.box, k % 1.4 < 0.7 ? 0x8a5a34 : 0x7a4e2c, alongX ? [0.62, 0.18, 2.4] : [2.4, 0.18, 0.62], [px + (alongX ? 0.3 : 0), -0.09, pz + (alongX ? 0 : 0.3)], null, g); }
    for (k = 0; k <= len; k += 3) { [-1.3, 1.3].forEach(function (s2) { var px = alongX ? Math.min(x0, x1) + k : cx + s2, pz = alongX ? cz + s2 : Math.min(z0, z1) + k; P(G.cyl, 0xc8202e, [0.07, 1.1, 0.07], [px, 0.45, pz], null, g); P(G.sphLo, 0xffd060, 0.12, [px, 1.05, pz], null, g, { emissive: 0x805010 }); }); }
    [-1.3, 1.3].forEach(function (s2) { P(G.box, 0xc8202e, alongX ? [len, 0.05, 0.05] : [0.05, 0.05, len], [alongX ? cx : cx + s2, 0.9, alongX ? cz + s2 : cz], null, g); });
    var cols = [E.collider(alongX ? Math.min(x0, x1) : cx - 1.2, -0.4, alongX ? cz - 1.2 : Math.min(z0, z1), alongX ? Math.max(x0, x1) : cx + 1.2, 0, alongX ? cz + 1.2 : Math.max(z0, z1), { cam: false }),
      E.collider(alongX ? Math.min(x0, x1) : cx - 1.45, 0, alongX ? cz - 1.45 : Math.min(z0, z1), alongX ? Math.max(x0, x1) : cx - 1.25, 1.0, alongX ? cz - 1.25 : Math.max(z0, z1), { cam: false }),
      E.collider(alongX ? Math.min(x0, x1) : cx + 1.25, 0, alongX ? cz + 1.25 : Math.min(z0, z1), alongX ? Math.max(x0, x1) : cx + 1.45, 1.0, alongX ? cz + 1.45 : Math.max(z0, z1), { cam: false })];
    var b = { g: g, cols: cols, set: function (v, anim) { g.visible = v; cols.forEach(function (c) { c.on = v; }); if (v && anim) { g.scale.set(alongX ? 0.01 : 1, 1, alongX ? 1 : 0.01); E.tween(1.6, function (k) { if (alongX) g.scale.x = k; else g.scale.z = k; }); g.position.set(alongX ? x0 * 0 : 0, 0, 0); } } };
    if (alongX) { g.position.set(0, 0, 0); } b.set(!!on); bridges.push(b); return b;
  }
  var HUB = island(0, 0, 15, 0x9ccfa8, 0x6a5a7a), WEST = island(-50, 0, 14, 0xd8b8a0, 0x6a4a5a), EAST = island(50, 0, 16, 0xece6da, 0x7a7088), FIN = island(0, -110, 14, 0xc8d8f0, 0x5a5a8a);
  var bW = bridge(-36.2, 0, -14.6, 0, true), bE = bridge(14.6, 0, 34.2, 0, false);
  // grass tufts & flowers on the hub, petals drifting from the osmanthus tree
  for (i = 0; i < 60; i++) { var a = rnd() * 6.28, rr = 3 + rnd() * 11; P(G.cone, 0x6aa878, [0.12, 0.35, 0.12], [Math.cos(a) * rr, 0.17, Math.sin(a) * rr]); }
  var FL = S.FLOWERS[S.P.flower] || S.FLOWERS.rose, FLC = parseInt(FL.petal.slice(1), 16), FCC = parseInt(FL.center.slice(1), 16);
  var fgeo = SM.mergedFlower(FLC, FCC), fl = new T.InstancedMesh(fgeo, new T.MeshLambertMaterial({ vertexColors: true }), 120), m4 = new T.Matrix4(), q = new T.Quaternion();
  for (i = 0; i < 120; i++) { var isl = [HUB, WEST, EAST, FIN][i % 4]; a = rnd() * 6.28; rr = 2 + rnd() * (isl.r - 3); var s0 = 1.2 + rnd() * 0.8; m4.compose(new T.Vector3(isl.x + Math.cos(a) * rr, 0, isl.z + Math.sin(a) * rr), q, new T.Vector3(s0, s0, s0)); fl.setMatrixAt(i, m4); }
  scene.add(fl);

  /* ---------- the hub: osmanthus tree, pavilion, elder, rabbit ---------- */
  P(G.cyl, 0x5a3a2a, [0.6, 6, 0.6], [-5, 3, -5]); E.collider(-5.6, 0, -5.6, -4.4, 6, -4.4);
  [[0, 6.5, 0, 2.6], [1.8, 6, 0.8, 2], [-1.6, 6.2, -0.6, 2.1], [0.4, 7.8, -0.5, 1.8], [-0.5, 5.6, 1.6, 1.7]].forEach(function (c) { P(G.sph, 0x4a7a4a, c[3], [-5 + c[0], c[1], -5 + c[2]]); });
  var gp = []; for (i = 0; i < 200; i++) { var v3 = new T.Vector3(rnd() - 0.5, rnd() - 0.3, rnd() - 0.5).normalize().multiplyScalar(2.2 + rnd() * 1.2); gp.push(-5 + v3.x, 6.6 + v3.y, -5 + v3.z); }
  var gg = new T.BufferGeometry(); gg.setAttribute('position', new T.Float32BufferAttribute(gp, 3)); scene.add(new T.Points(gg, new T.PointsMaterial({ color: 0xffc848, size: 0.22 })));
  function pavilion(x, z, s, rot) {
    var g = new T.Group(); g.position.set(x, 0, z); g.rotation.y = rot || 0; g.scale.setScalar(s || 1); scene.add(g);
    P(G.box, 0xd8ccb8, [5.4, 0.4, 5.4], [0, 0.2, 0], null, g);
    [[-2.1, -2.1], [2.1, -2.1], [-2.1, 2.1], [2.1, 2.1]].forEach(function (p) { P(G.cyl, 0xc8202e, [0.2, 3.2, 0.2], [p[0], 2, p[1]], null, g); });
    P(G.box, 0xc8202e, [5, 0.3, 5], [0, 3.6, 0], null, g); P(G.box, 0xe8b040, [5.1, 0.08, 5.1], [0, 3.42, 0], null, g);
    P(new T.ConeGeometry(4.6, 2, 4), 0x2a5a58, null, [0, 4.7, 0], [0, Math.PI / 4, 0], g);
    [[-3.1, -3.1], [3.1, -3.1], [-3.1, 3.1], [3.1, 3.1]].forEach(function (p) { P(G.cone, 0x2a5a58, [0.2, 0.7, 0.2], [p[0], 3.95, p[1]], [p[1] > 0 ? 0.9 : -0.9, 0, p[0] > 0 ? -0.9 : 0.9], g); });
    P(G.sphLo, 0xe8b040, 0.3, [0, 5.8, 0], null, g);
    var lan = P(G.sph, 0xff4040, [0.35, 0.45, 0.35], [0, 3.0, 0], null, g, { emissive: 0xa02010 }); var lg = E.glow(0xff8a50, 2.4); lg.position.set(0, 3.0, 0); g.add(lg);
    return g;
  }
  pavilion(5, -6, 1, 0.3);
  [[2.9, -3.9], [7.1, -8.1], [2.9, -8.1], [7.1, -3.9]].forEach(function () {});
  E.collider(2.5, 0, -8.5, 7.5, 0.4, -3.5, { cam: false });
  var elder = E.human({ top: 0xb02030, sleeve: 0xb02030, dress: true, dressC: 0x9a1828, belt: 0xe8b040, hair: 0xeeeeee, longHair: false, skin: 0xe8b898 });
  P(G.cone, 0xf4f4f4, [0.12, 0.42, 0.08], [0, -0.3, 0.1], [Math.PI + 0.15, 0, 0], elder.userData.rig.head); P(G.sph, 0xf4f4f4, 0.1, [0, 0.2, -0.05], null, elder.userData.rig.head);
  elder.position.set(5, 0.4, -5.2); elder.rotation.y = 0.3; scene.add(elder);
  var book = P(G.box, 0xe8d8b0, [0.3, 0.04, 0.22], [0, 0.0, 0.1], null, elder.userData.rig.armR.b); book.position.y = -0.3;
  var tuzi = SM.A.rabbit(); tuzi.scale.setScalar(0.9); tuzi.position.set(-1.5, 0, 3); scene.add(tuzi);
  var mortar = new T.Group(); mortar.position.set(-3, 0, 1.6); scene.add(mortar); P(G.cyl, 0x9a8a7a, [0.35, 0.4, 0.35], [0, 0.2, 0], null, mortar); var pestle = P(G.cyl, 0xc8b8a0, [0.06, 0.6, 0.06], [0, 0.6, 0], null, mortar);
  // the rabbit follows her around, hopping
  var tz = { follow: false, ph: 0 };
  E.update(function (dt, t) {
    if (!tz.follow) { pestle.position.y = 0.55 + Math.abs(Math.sin(t * 3)) * 0.25; tuzi.rotation.y = Math.atan2(-1.5 - tuzi.position.x, 1.6 - tuzi.position.z); return; }
    var side = new T.Vector3(Math.cos(pl.yaw) * 1.3 - Math.sin(pl.yaw) * 1.1, 0, -Math.sin(pl.yaw) * 1.3 - Math.cos(pl.yaw) * 1.1);
    var want = pl.pos.clone().add(side), d = want.clone().sub(tuzi.position); d.y = 0; var dist = d.length();
    if (dist > 12) { tuzi.position.copy(want); return; }
    if (dist > 0.3) { var stp = Math.min(dist, dt * Math.max(3, dist * 2.5)); tuzi.position.addScaledVector(d.normalize(), stp); tz.ph += dt * 12; tuzi.rotation.y = Math.atan2(d.x, d.z); }
    var gy = groundY(tuzi.position.x, tuzi.position.z); if (gy < -100) gy = pl.pos.y;
    tuzi.position.y = gy + (dist > 0.3 ? Math.abs(Math.sin(tz.ph)) * 0.35 : 0);
  });

  /* ---------- the red thread: from her little finger toward wherever she needs to go ---------- */
  var NT = 120, beads = new T.InstancedMesh(new T.SphereGeometry(0.04, 5, 4), new T.MeshBasicMaterial({ color: 0xe0203a }), NT); beads.frustumCulled = false; scene.add(beads);
  var hand = new T.Vector3(), tgt = null;
  function threadTarget() {
    if (F.ch === 1) return elder.position;
    if (F.ch === 2) { var k = LAN.filter(function (L) { return !L.lit; })[0]; return k ? k.pos : WEST.g.position; }
    if (F.ch === 3) return GUARD_POS;
    if (F.ch === 4) { var mp = MAG.filter(function (m) { return !m.called; })[0]; return mp ? mp.pos : new T.Vector3(0, 0, -95); }
    return new T.Vector3(0, 1, -110);
  }
  E.target = function () { if (E.done) return null; var t = threadTarget(); if (!t) return null; if (F.ch === 4 || (F.ch === 5 && pl.pos.z > -88)) { var mp = F.ch === 4 ? t : new T.Vector3(0, 0, -95); return mp; } return t; };
  E.update(function (dt, t) {
    var r = pl.g.userData.rig; r.armL.b.updateWorldMatrix(true, false); hand.set(0, -0.3, 0).applyMatrix4(r.armL.b.matrixWorld);
    var tg = threadTarget(); if (!tg || E.done) { beads.visible = false; return; } beads.visible = true;
    var to = tg.clone(); to.y = (tg.y || 0) + 1; var dir = to.clone().sub(hand), len = dir.length(), maxL = Math.min(len, 26); dir.normalize();
    for (var i = 0; i < NT; i++) {
      var k = i / (NT - 1), d = k * maxL, sag = Math.sin(k * Math.PI) * Math.min(1.6, maxL * 0.08);
      var p = hand.clone().addScaledVector(dir, d); p.y -= sag; p.x += Math.sin(t * 2 + k * 9) * 0.06 * k; p.z += Math.cos(t * 1.7 + k * 7) * 0.06 * k;
      var s = k > 0.85 && len > maxL ? (1 - k) / 0.15 : 1; m4.makeScale(s, s, s); m4.setPosition(p); beads.setMatrixAt(i, m4);
    }
    beads.instanceMatrix.needsUpdate = true;
  });

  /* ---------- combat: the moon lantern vs wisps of the Forgetting ---------- */
  var lantern = new T.Group(); pl.g.userData.rig.armR.b.add(lantern); lantern.position.set(0, -0.36, 0.04); lantern.visible = false;
  P(G.cyl, 0xe8b040, [0.01, 0.12, 0.01], [0, 0.06, 0], null, lantern); var lanB = P(G.sph, 0xfff0d0, [0.12, 0.15, 0.12], [0, -0.08, 0], null, lantern, { emissive: 0xc0a070 }); var lanG = E.glow(0xfff0c0, 1.2); lanG.position.y = -0.08; lantern.add(lanG);
  var wisps = [], wispTex = SM.tex(64, 64, function (g) { var r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(40,30,60,1)'); r.addColorStop(0.35, 'rgba(120,100,170,.9)'); r.addColorStop(1, 'rgba(160,140,200,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
  function spawnWisp(x, z, big) {
    var g = new T.Group(); g.position.set(x, 1.2, z); scene.add(g);
    var s = new T.Sprite(new T.SpriteMaterial({ map: wispTex, transparent: true, depthWrite: false })); s.scale.setScalar(big ? 5 : 1.5); g.add(s);
    var eM = new T.MeshBasicMaterial({ color: 0xe8e0ff }); P(G.sphLo, eM, big ? 0.16 : 0.06, [big ? 0.4 : 0.14, big ? 0.3 : 0.08, 0.3], null, g); P(G.sphLo, eM, big ? 0.16 : 0.06, [big ? -0.4 : -0.14, big ? 0.3 : 0.08, 0.3], null, g);
    var w = { g: g, s: s, hp: big ? 10 : 2, big: !!big, vel: new T.Vector3(), cool: 0, ph: rnd() * 6, home: new T.Vector3(x, 1.2, z), spawnT: big ? 5 : 0 };
    if (big) { g.position.y = 2.6; w.home.y = 2.6; }
    wisps.push(w); return w;
  }
  function killWisp(w) {
    w.dead = true; var t0 = 0, g = w.g; S.note(w.big ? 0 : 6 + ((rnd() * 4) | 0), 0.5, 0.35);
    E.anim(function (dt) { t0 += dt; g.scale.setScalar(1 + t0 * 3); w.s.material.opacity = Math.max(0, 1 - t0 * 2.5); if (t0 > 0.4) { scene.remove(g); return false; } return true; });
    wisps.splice(wisps.indexOf(w), 1);
    if (w.onDie) w.onDie();
  }
  var tmpV = new T.Vector3();
  E.update(function (dt, t) {
    if (!E.started) return;
    for (var i = wisps.length - 1; i >= 0; i--) {
      var w = wisps[i]; if (w.dead) continue;
      var chest = tmpV.copy(pl.pos); chest.y += 1.1;
      var d = chest.clone().sub(w.g.position), dist = d.length();
      w.cool -= dt; w.ph += dt;
      if (!E.locked && dist < (w.big ? 30 : 13) && pl.pos.y > -5) {
        d.normalize(); var sp2 = w.big ? 1.6 : 2.5; w.vel.lerp(d.multiplyScalar(sp2), Math.min(1, dt * 2));
        if (dist < (w.big ? 2.4 : 0.95) && w.cool <= 0) { E.hurt(1); w.cool = 1.2; w.vel.multiplyScalar(-3); }
      } else { var back = w.home.clone().sub(w.g.position); w.vel.lerp(back.multiplyScalar(0.5), Math.min(1, dt)); }
      w.g.position.addScaledVector(w.vel, dt); w.g.position.y += Math.sin(w.ph * 3) * dt * 0.4;
      w.s.material.rotation += dt * (w.big ? 0.6 : 2); w.g.lookAt(pl.pos.x, w.g.position.y, pl.pos.z);
      if (w.big && w.onTick) w.onTick(dt);
    }
    lanG.material.opacity = 0.6 + Math.sin(t * 5) * 0.15;
  });
  var strikeCD = 0;
  E.update(function (dt) { strikeCD -= dt; });
  function strike() {
    if (E.locked || strikeCD > 0 || !F.lantern) return; strikeCD = 0.42;
    var near = null, nd = 1e9; wisps.forEach(function (w) { var dd = w.g.position.distanceTo(pl.pos); if (dd < nd) { nd = dd; near = w; } });
    if (near && nd < 5) { pl.yaw = Math.atan2(near.g.position.x - pl.pos.x, near.g.position.z - pl.pos.z); }
    pl.pose = 'strike'; pl.g.userData.strikeK = 0; E.tween(0.28, function (k) { pl.g.userData.strikeK = k; }, function () { pl.pose = null; });
    E.sfx.whoosh(); lanG.scale.setScalar(4); E.tween(0.3, function (k) { lanG.scale.setScalar(4 - k * 2.8); });
    var fx = Math.sin(pl.yaw), fz = Math.cos(pl.yaw);
    wisps.slice().forEach(function (w) {
      var dx = w.g.position.x - pl.pos.x, dz = w.g.position.z - pl.pos.z, dy = w.g.position.y - (pl.pos.y + 1.1), dd = Math.hypot(dx, dz);
      var reach = w.big ? 4.2 : 2.9;
      if (dd < reach && Math.abs(dy) < (w.big ? 3.5 : 2) && (dd < 1.4 || (dx * fx + dz * fz) / dd > 0.1)) {
        w.hp--; E.sfx.hit(); S.vibrate(25); w.vel.set(dx / (dd || 1) * 7, 1, dz / (dd || 1) * 7); w.s.material.color.set(0xffffff); setTimeout(function () { w.s.material.color.set(0xffffff); }, 100);
        w.s.scale.multiplyScalar(0.8); setTimeout(function () { w.s.scale.multiplyScalar(1.25); }, 120);
        if (w.hp <= 0) killWisp(w);
      }
    });
  }
  E.button(1, { icon: '🏮', label: 'Strike', down: strike });
  E.button(2, { icon: '⤴️', label: 'Jump', down: function () { E.jump(7.4); } });

  /* ---------- falling, peaches, checkpoints ---------- */
  var CP = { hub: [0, 0, 6, Math.PI], west: [-38, 0, 0, -Math.PI / 2], east: [36, 0, 0, Math.PI / 2], river: [0, 0, -12, Math.PI], final: [0, 0, -98, Math.PI] };
  function respawn() { var c = CP[F.cp || 'hub']; E.place(c[0], c[1], c[2], c[3]); pl.hp = Math.max(pl.hp, 1); }
  var lastSafe = new T.Vector3(0, 0, 6), safeT = 0;
  E.update(function (dt) {
    if (!E.started) return;
    if (pl.onGround && pl.pos.y > -1) { safeT += dt; if (safeT > 0.5) { lastSafe.copy(pl.pos); safeT = 0; } }
    if (pl.pos.y < -14 && !E.locked) { E.locked = true; E.fade(function () { pl.pos.copy(lastSafe); pl.vel.set(0, 0, 0); E.locked = false; E.hurt(1); }, 400); }
  });
  E.onDown = function () { pl.hp = pl.maxHp; respawn(); E.toast('Up you get. The thread is still there.'); };
  F.pe = F.pe || [];
  [[6, 8], [-46, -8], [-54, 8], [42, 9], [58, -8], [0, -40], [6, -104]].forEach(function (p, i) {
    if (F.pe.indexOf(i) >= 0) return;
    var g = new T.Group(); g.position.set(p[0], 0.35, p[1]); scene.add(g); P(G.sph, 0xffb0a0, [0.28, 0.3, 0.28], [0, 0, 0], null, g, { emissive: 0x402018 }); P(G.sphLo, 0x5aa050, [0.12, 0.04, 0.2], [0.1, 0.25, 0], [0, 0, 0.5], g);
    E.interact({ pos: [p[0], 0.5, p[1]], r: 1.4, label: 'Peach', marker: false, once: true, use: function () { scene.remove(g); F.pe.push(i); E.save(); E.heal(2); S.chime(4, 3, 0.05); E.toast('🍑 A peach of the moon garden. Two hearts back.'); } });
  });

  /* ---------- chapter 2: the Isle of Lanterns (courage) ---------- */
  function gate(x, z, rot) {
    var g = new T.Group(); g.position.set(x, 0, z); g.rotation.y = rot; scene.add(g);
    [-2, 2].forEach(function (s2) { P(G.cyl, 0xc8202e, [0.25, 4.2, 0.25], [s2, 2.1, 0], null, g); E.collider(x - 0.3 + (rot ? 0 : s2), 0, z - 0.3 + (rot ? s2 : 0), x + 0.3 + (rot ? 0 : s2), 4, z + 0.3 + (rot ? s2 : 0)); });
    P(G.box, 0x1a3a3a, [6, 0.4, 0.8], [0, 4.4, 0], null, g); P(G.box, 0xc8202e, [5, 0.3, 0.4], [0, 3.6, 0], null, g); P(G.box, 0xe8b040, [1.2, 0.6, 0.1], [0, 4.0, 0.22], null, g);
    P(G.cone, 0x1a3a3a, [0.25, 0.6, 0.25], [3.1, 4.7, 0], [0, 0, -0.9], g); P(G.cone, 0x1a3a3a, [0.25, 0.6, 0.25], [-3.1, 4.7, 0], [0, 0, 0.9], g);
  }
  gate(-37.5, 0, Math.PI / 2); gate(37.5, 0, Math.PI / 2);
  pavilion(-55, 0, 0.8, 0); E.collider(-57.2, 0, -2.2, -52.8, 0.32, 2.2, { cam: false });
  var KNOT_GEO = new T.TorusKnotGeometry(0.6, 0.16, 80, 8, 2, 3), knotM = new T.MeshLambertMaterial({ color: 0xe0203a, emissive: 0x601018 });
  function knot(x, y, z) { var k = new T.Mesh(KNOT_GEO, knotM); k.position.set(x, y, z); scene.add(k); var gl = E.glow(0xff4060, 3); gl.position.copy(k.position); gl.material.opacity = 0.5; scene.add(gl); k.userData.gl = gl; return k; }
  var K1 = knot(-55, 2.4, 0), K2, K3;
  E.update(function (dt, t) { [K1, K2, K3].forEach(function (k) { if (k && k.visible) { k.rotation.y += dt; k.rotation.x = Math.sin(t) * 0.3; k.position.y = k.userData.y0 + Math.sin(t * 1.5) * 0.15; } }); });
  K1.userData.y0 = 2.4;
  function untie(k, cb) {
    S.chime(0, 8, 0.09); E.flash('rgba(255,80,110,.35)', 900);
    var p0 = k.position.clone(); E.tween(2, function (e) { k.scale.set(1 + e * 3, Math.max(0.01, 1 - e), 1 + e * 3); k.rotation.y += 0.2; k.userData.gl.material.opacity = 0.5 * (1 - e); }, function () { k.visible = false; k.userData.gl.visible = false; if (cb) cb(); });
  }
  var LAN = [];
  F.lit = F.lit || [];
  for (i = 0; i < 5; i++) {
    a = i / 5 * Math.PI * 2 + 0.3; var lx = -50 + Math.cos(a) * 9, lz = Math.sin(a) * 9;
    var lg2 = new T.Group(); lg2.position.set(lx, 0, lz); scene.add(lg2);
    P(G.cyl, 0x3a2a2a, [0.1, 2.4, 0.1], [0, 1.2, 0], null, lg2); P(G.box, 0x3a2a2a, [0.7, 0.08, 0.08], [0.3, 2.35, 0], null, lg2);
    var bulb = P(G.sph, 0x6a3a3a, [0.32, 0.4, 0.32], [0.6, 1.9, 0], null, lg2); var glo = E.glow(0xff8a40, 3); glo.position.set(0.6, 1.9, 0); glo.visible = false; lg2.add(glo);
    E.collider(lx - 0.2, 0, lz - 0.2, lx + 0.2, 2.4, lz + 0.2, { cam: false });
    (function (L, idx) {
      L.i = E.interact({ pos: L.pos, r: 2, label: 'Light it', when: function () { return F.ch === 2 && !L.lit && F.lantern; }, use: function () { lightLantern(idx); } });
    })({ pos: new T.Vector3(lx, 1, lz), bulb: bulb, glo: glo, lit: false }, i);
    LAN.push({ pos: new T.Vector3(lx, 1, lz), bulb: bulb, glo: glo, lit: false });
  }
  // keep the objects in LAN in sync with the interact closures
  E.inter.slice(-5).forEach(function (o, idx) { o.when = function () { return F.ch === 2 && !LAN[idx].lit && F.lantern; }; });
  function setLit(idx) { var L = LAN[idx]; L.lit = true; L.bulb.material = M(0xff5a3a, { emissive: 0xd04020 }); L.glo.visible = true; }
  var lanLines = ['One lantern. The dark backs off a little, like it is embarrassed.', 'Two. Tuzi says the wisps hate light. Tuzi is very proud of knowing this.', 'Three. The thread on your finger feels warmer.', 'Four. One more.', ''];
  function lightLantern(idx) {
    setLit(idx); F.lit.push(idx); E.save(); S.chime(2, 4, 0.07);
    var n = F.lit.length;
    if (n < 5) {
      E.toast(lanLines[n - 1], 2600);
      var c = LAN[idx].pos; for (var k = 0; k < (n >= 3 ? 3 : 2); k++) { var aa = rnd() * 6.28; spawnWisp(c.x + Math.cos(aa) * 6, c.z + Math.sin(aa) * 6); }
      E.goal('Light the lanterns (' + n + '/5)');
    } else {
      E.goal('');
      E.wait(0.8, function () {
        wisps.slice().forEach(killWisp);
        untie(K1, function () {
          E.say([
            { who: TUZI, text: 'The knot of Courage! It just… let go. Like it was waiting for you to be brave first.' },
            { who: VOICE, cls: 'warm', text: '{her}? I don\'t know if you can hear this. I keep tugging on this thread at night, just to check you\'re still on the other end.' },
            { who: TUZI, text: "Did the thread just… talk? Threads don't talk. I have been on this moon for two thousand years and no thread has ever talked." },
            { who: TUZI, text: 'East next. The Marble Isle. The bridge is building itself. Show-off.' }
          ], function () { F.ch = 3; F.cp = 'hub'; E.save(); bE.set(true, true); E.goal('Cross to the Marble Isle'); });
        });
      });
    }
  }

  /* ---------- chapter 3: the Marble Isle (trust): a hedge maze and a guardian ---------- */
  for (i = 0; i < 14; i++) { a = i / 14 * Math.PI * 2; var cx = 50 + Math.cos(a) * 14.4, cz = Math.sin(a) * 14.4; if (Math.abs(cz) < 3 && cx < 50) continue; P(G.cyl, 0xf4f0e8, [0.35, 3.6, 0.35], [cx, 1.8, cz]); P(G.box, 0xf4f0e8, [0.9, 0.25, 0.9], [cx, 3.65, cz]); P(G.box, 0xe8e0d4, [0.9, 0.2, 0.9], [cx, 0.1, cz]); }
  var MC = 7, CS = 2.7, MX = 50 - MC * CS / 2, MZ = -MC * CS / 2;
  (function maze() {
    var walls = {}, vis = {}, st = [[3, 3]];
    function key(a2, b2) { return a2 < b2 ? a2 + '|' + b2 : b2 + '|' + a2; }
    function id(c, r) { return c + ',' + r; }
    for (var c = 0; c < MC; c++) for (var r = 0; r < MC; r++) { if (c + 1 < MC) walls[key(id(c, r), id(c + 1, r))] = 1; if (r + 1 < MC) walls[key(id(c, r), id(c, r + 1))] = 1; }
    vis[id(3, 3)] = 1;
    while (st.length) {
      var cur = st[st.length - 1], nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(function (d) { return [cur[0] + d[0], cur[1] + d[1]]; }).filter(function (n) { return n[0] >= 0 && n[1] >= 0 && n[0] < MC && n[1] < MC && !vis[id(n[0], n[1])]; });
      if (!nb.length) { st.pop(); continue; }
      var nx = nb[(rnd() * nb.length) | 0]; delete walls[key(id(cur[0], cur[1]), id(nx[0], nx[1]))]; vis[id(nx[0], nx[1])] = 1; st.push(nx);
    }
    for (c = 2; c <= 4; c++) for (r = 2; r <= 4; r++) { delete walls[key(id(c, r), id(c + 1, r))]; delete walls[key(id(c, r), id(c, r + 1))]; }
    for (c = 2; c < 4; c++) { delete walls[key(id(c, 4), id(c + 1, 4))]; }
    var hedge = 0x3a7a4a;
    function wall(x0, z0, x1, z1) { var w = Math.max(0.45, Math.abs(x1 - x0) + 0.45), d = Math.max(0.45, Math.abs(z1 - z0) + 0.45); E.box((x0 + x1) / 2, 0, (z0 + z1) / 2, w, 2.0, d, hedge, { cam: false }); }
    Object.keys(walls).forEach(function (k) {
      var ab = k.split('|').map(function (s2) { return s2.split(',').map(Number); }), A = ab[0], B = ab[1];
      if (A[0] !== B[0]) { var x = MX + Math.max(A[0], B[0]) * CS; wall(x, MZ + A[1] * CS, x, MZ + (A[1] + 1) * CS); }
      else { var z = MZ + Math.max(A[1], B[1]) * CS; wall(MX + A[0] * CS, z, MX + (A[0] + 1) * CS, z); }
    });
    // outer walls with an entrance on the west side, facing the bridge
    for (c = 0; c < MC; c++) { wall(MX + c * CS, MZ, MX + (c + 1) * CS, MZ); wall(MX + c * CS, MZ + MC * CS, MX + (c + 1) * CS, MZ + MC * CS); }
    for (r = 0; r < MC; r++) { if (r !== 3) wall(MX, MZ + r * CS, MX, MZ + (r + 1) * CS); wall(MX + MC * CS, MZ + r * CS, MX + MC * CS, MZ + (r + 1) * CS); }
  })();
  var GUARD_POS = new T.Vector3(50, 0, 0);
  var plinth = E.box(50, 0, -1.2, 2.2, 0.6, 3.2, 0xe8e0d4);
  var lion = SM.A.lion(); lion.scale.setScalar(1.25); lion.position.set(50, 0.6, -1.4); lion.rotation.y = -Math.PI / 2; scene.add(lion);
  var stone = M(0xc8c0b0); lion.traverse(function (o) { if (o.isMesh && o.material && o.material.color && o.material.color.getHex() !== 0x1a1a1a && o.geometry !== G.sphLo) o.material = stone; });
  [-1, 1].forEach(function (s2) { var w = P(G.box, 0xd8d0c0, [0.08, 0.9, 1.4], [s2 * 0.65, 1.55, -0.2], [0, 0, s2 * -0.5], lion); w.position.multiplyScalar(1); });
  K2 = knot(50, 3.6, -1.4); K2.userData.y0 = 3.6;
  var riddles = [
    { q: 'I am given away, and yet you keep me. The more of me you give, the more of me you have. What am I?', o: ['Gold', 'Love', 'Time'], a: 1 },
    { q: 'No one has ever seen me, yet two people can stand on me. Lean on me and I grow stronger. Break me and I take years to mend. What am I?', o: ['A bridge', 'A promise', 'Trust'], a: 2 },
    { q: 'Two people stand on either side of a river of stars. One says, "I will wait." The other says, "I will come." Which of them is braver?', o: ['The one who waits', 'The one who comes', 'Both. That is the whole point.'], a: 2 }
  ];
  F.rid = F.rid || 0;
  E.interact({ pos: [48.2, 1, -1.4], r: 2.6, label: 'Speak', when: function () { return F.ch === 3; }, use: guardian });
  function guardian() {
    if (!F.metGuard) { F.metGuard = 1; E.save(); E.say([
      { who: GUARD, text: "Halt, small mortal. I am half a lion-dog of the east and half a sphinx of the west. I have never decided which. It's a sensitive subject." },
      { who: GUARD, text: 'Three riddles. Answer with your heart, not your head. Heads are terrible at riddles about love.' }
    ], ask); return; }
    ask();
  }
  function ask() {
    if (F.rid >= 3) return;
    var R = riddles[F.rid];
    E.choose(GUARD, R.q, R.o, function (i2) {
      if (i2 === R.a) {
        F.rid++; E.save(); S.chime(3, 3, 0.07);
        if (F.rid < 3) E.say([{ who: GUARD, text: ['Correct. Annoyingly correct.', 'Correct. You are better at this than the last hero. He cried.'][F.rid - 1] }], ask);
        else E.say([{ who: GUARD, text: 'Both. Yes. Love is one person brave enough to wait and one person brave enough to come. Go on, then. Your knot is loose.' }], function () {
          untie(K2, function () {
            E.say([
              { who: VOICE, cls: 'warm', text: "I'm not good at saying things out loud. So I'll just keep holding on to my end. Okay? I'm not letting go." },
              { who: TUZI, text: "It talked again. I'm going to need to sit down. I am sitting down. I'm a rabbit, I'm always sitting down." },
              { who: TUZI, text: 'Last knot is on the River of Stars. North. Bring your jumping legs.' }
            ], function () { F.ch = 4; F.cp = 'river'; E.save(); openRiver(); E.goal('Cross the River of Stars'); });
          });
        });
      } else { E.sfx.thud(); E.say([{ who: GUARD, text: 'No. You answered with your head. Again. With the other thing.' }], ask); }
    });
  }
  E.update(function (dt) { if (F.ch === 3 && !F.mazeW && pl.pos.x > 40) { F.mazeW = 1; [[44, 5], [56, -6], [53, 6], [45, -5]].forEach(function (p) { spawnWisp(p[0], p[1]); }); } });

  /* ---------- chapter 4: the River of Stars (patience): stepping stones, magpies ---------- */
  var mist = E.collider(-15, 0, -16, 15, 8, -14.2, { cam: false });
  var mistS = []; for (i = 0; i < 9; i++) { var ms = E.glow(0xb8a8e0, 9); ms.material.blending = T.NormalBlending; ms.material.opacity = 0.35; ms.position.set(-12 + i * 3, 2, -15); scene.add(ms); mistS.push(ms); }
  var SP = [[2, -19.5], [-1.5, -24.5], [2.5, -29.5], [-1, -34.5], [2.5, -39.5], [-1.5, -44.5], [1.5, -49.5], [-2, -54.5], [1.5, -59.5], [-1.5, -64.5], [2, -69.5], [-1, -74.5], [1.5, -79.5], [0, -85]];
  SP.forEach(function (p, k) {
    var y = Math.sin(k * 1.3) * 0.6, r = k === SP.length - 1 ? 3 : 1.9;
    var g = new T.Group(); g.position.set(p[0], y, p[1]); scene.add(g);
    P(new T.CylinderGeometry(r, r * 0.8, 0.6, 16), 0x9aa8d0, null, [0, -0.3, 0], null, g); P(new T.ConeGeometry(r * 0.8, r * 1.4, 8), 0x5a5a8a, null, [0, -0.6 - r * 0.7, 0], [Math.PI, 0, 0], g);
    STONES.push({ x: p[0], z: p[1], r: r, y: y, g: g });
  });
  var river = []; for (i = 0; i < 700; i++) { river.push((rnd() - 0.5) * 30 + Math.sin(i) * 3, -6 - rnd() * 4, -16 - rnd() * 80); }
  var rg = new T.BufferGeometry(); rg.setAttribute('position', new T.Float32BufferAttribute(river, 3));
  var riverP = new T.Points(rg, new T.PointsMaterial({ map: E.sparkTex, color: 0xd8e0ff, size: 0.6, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); scene.add(riverP);
  E.update(function (dt, t) { riverP.material.opacity = 0.7 + Math.sin(t * 2) * 0.2; });
  function openRiver() { mist.on = false; mistS.forEach(function (m) { E.tween(1.5, function (k) { m.material.opacity = 0.35 * (1 - k); }, function () { m.visible = false; }); }); }
  var MAG = [];
  F.mag = F.mag || [];
  [1, 3, 5, 6, 8, 10, 12].forEach(function (si, k) {
    var s2 = STONES[si], g = new T.Group(); g.position.set(s2.x + 0.6, s2.y, s2.z); scene.add(g);
    P(G.sph, 0x1a1a24, [0.2, 0.2, 0.3], [0, 0.32, 0], null, g); P(G.sph, 0xf4f4f4, [0.16, 0.12, 0.2], [0, 0.26, 0.04], null, g); P(G.sph, 0x1a1a24, 0.13, [0, 0.52, 0.2], null, g);
    P(G.cone, 0x2a2a2a, [0.04, 0.12, 0.04], [0, 0.52, 0.36], [Math.PI / 2, 0, 0], g); P(G.box, 0x1a2a5a, [0.12, 0.04, 0.5], [0, 0.36, -0.38], [-0.3, 0, 0], g);
    var wl = P(G.sph, 0x2a3a7a, [0.06, 0.14, 0.22], [0.19, 0.34, 0], null, g), wr = P(G.sph, 0x2a3a7a, [0.06, 0.14, 0.22], [-0.19, 0.34, 0], null, g);
    var Mg = { g: g, pos: new T.Vector3(s2.x + 0.6, s2.y, s2.z), called: F.mag.indexOf(k) >= 0, wl: wl, wr: wr, k: k };
    MAG.push(Mg);
    E.interact({ pos: Mg.pos.clone().setY(s2.y + 0.6), r: 1.8, label: 'Call it', when: function () { return F.ch === 4 && !Mg.called; }, use: function () { callMagpie(Mg); } });
  });
  var bridgeY = 0, BZ0 = -88, BZ1 = -96.2;
  var magBridge = new T.Group(); scene.add(magBridge); magBridge.visible = false;
  P(G.box, M(0xd8e0ff, { emissive: 0x405080, opacity: 0.6 }), [2.2, 0.15, 8.6], [0, -0.08, (BZ0 + BZ1) / 2], null, magBridge);
  var bridgeCol = E.collider(-1.1, -0.4, BZ1 - 0.2, 1.1, 0, BZ0 + 0.2, { cam: false }); bridgeCol.on = false;
  function birdSlot(k) { return new T.Vector3(k % 2 ? 1.3 : -1.3, 0.2, BZ0 - 0.6 - (k / 6) * 7); }
  var magLines = ['A magpie hops onto your hand, looks at the thread, and flies off toward the gap. One.', 'Two. They chatter about you. Only nice things. Tuzi translated.', 'Three. Tuzi says magpies only build bridges for people who are worth crossing for.', 'Four.', 'Five. They are holding hands. Wings. Holding wings.', 'Six. One more.', ''];
  function callMagpie(Mg) {
    Mg.called = true; F.mag.push(Mg.k); E.save(); S.tone(1200, 0.1, 'sine', 0.25); S.tone(1500, 0.1, 'sine', 0.25, 0.12);
    var from = Mg.g.position.clone(), to = birdSlot(F.mag.length - 1), n = F.mag.length;
    E.tween(2.2, function (k) { Mg.g.position.lerpVectors(from, to, k); Mg.g.position.y += Math.sin(k * Math.PI) * 4; Mg.wl.rotation.z = Math.sin(k * 40) * 0.8; Mg.wr.rotation.z = -Math.sin(k * 40) * 0.8; Mg.g.rotation.y = Math.atan2(to.x - from.x, to.z - from.z); }, function () { Mg.g.rotation.y = 0; });
    if (n < 7) { E.toast(magLines[n - 1], 3000); E.goal('Call the magpies (' + n + '/7)'); }
    else E.wait(2.4, buildBridge);
  }
  function buildBridge() {
    magBridge.visible = true; bridgeCol.on = true; S.chime(0, 8, 0.1); E.flash('rgba(200,220,255,.4)', 900);
    E.say([
      { who: TUZI, text: 'Once a year, the magpies make a bridge so two people who love each other can meet in the middle. Tonight they did it early. For you.' },
      { who: VOICE, cls: 'warm', text: "Take your time, {her}. I'm not going anywhere. I never was." }
    ], function () { F.ch = 5; F.cp = 'river'; E.save(); E.goal('Cross the magpie bridge'); });
  }
  E.update(function (dt, t) { if (magBridge.visible) MAG.forEach(function (Mg, k) { Mg.wl.rotation.z = 0.4 + Math.sin(t * 6 + k) * 0.3; Mg.wr.rotation.z = -0.4 - Math.sin(t * 6 + k) * 0.3; }); });

  /* ---------- chapter 5: the last isle, the Forgetting, and who is holding the other end ---------- */
  var moonGate = P(G.torus, 0xc8202e, [4.2, 4.2, 1.2], [0, 4.2, -112]); P(G.box, 0xd8ccb8, [10, 0.4, 2], [0, 0.2, -112]);
  K3 = knot(0, 3.6, -108); K3.userData.y0 = 3.6;
  var him = E.human({ top: 0x2a3a5a, sleeve: 0x2a3a5a, bottom: 0x22222a, hair: 0x1a120c, longHair: false, belt: 0xc8202e }); him.position.set(0, 0, -112); him.visible = false; scene.add(him);
  var boss = null;
  E.update(function () {
    if (F.ch === 5 && !F.bossDone && !boss && pl.pos.z < -99 && !E.locked) {
      E.locked = true; F.cp = 'final'; E.save();
      E.say([{ who: 'The Forgetting', text: 'Turn back, little thread-holder. No one is at the end of it. No one ever waits. They all forget, sooner or later.' }, { who: TUZI, text: 'Oh, rude. Hit it with the lantern, {her}. Hit it a lot.' }], function () {
        boss = spawnWisp(0, -106, true); boss.spawnT = 4; E.goal('Light up the Forgetting');
        boss.onTick = function (dt) { boss.spawnT -= dt; if (boss.spawnT <= 0 && wisps.length < 5) { boss.spawnT = 6; spawnWisp(boss.g.position.x + 3, boss.g.position.z + 2); spawnWisp(boss.g.position.x - 3, boss.g.position.z + 2); } if (boss.g.position.distanceTo(new T.Vector3(0, 2.6, -108)) > 9) boss.g.position.lerp(new T.Vector3(0, 2.6, -108), dt); };
        boss.onDie = function () { boss = null; F.bossDone = 1; E.save(); wisps.slice().forEach(killWisp); finale(); };
      });
    }
  });
  function finale() {
    E.goal(''); E.locked = true;
    E.flash('rgba(255,255,255,.8)', 1500); S.chime(0, 10, 0.1);
    E.wait(1.2, function () {
      untie(K3, function () {
        him.visible = true; him.position.set(0, 0, -108.6); him.rotation.y = 0;
        var wrap = new T.Group(); him.userData.rig.armL.b.add(wrap); wrap.position.y = -0.24; for (var k = 0; k < 6; k++) P(G.torus, 0xe0203a, [0.07, 0.07, 0.12], [0, -k * 0.012, 0], [Math.PI / 2, 0, 0], wrap);
        E.place(0, 0, -104.5, Math.PI); E.cam.yaw = 0.9; E.cam.pitch = 0.12;
        E.say([
          { who: me, text: "It's you. You're the one on the other end." },
          { who: '{his}', text: 'Hi. Yeah. Sorry about the tangles.' },
          { who: me, text: 'You were tugging the thread.' },
          { who: '{his}', text: "Every night. Not to pull you closer. Just to check you were still there. And every time I felt you tug back without even knowing it, I'd tie another knot so it couldn't slip." },
          { who: ELDER, text: '(from somewhere far above) Most threads are tied once, at birth, and left alone. His was re-tied every single night. That is why it was such a mess. Every knot in it was his.' },
          { who: TUZI, text: 'Two thousand years. I have never seen a thread that tangled. It is the most romantic mess on the entire moon.' },
          { who: '{his}', text: "I didn't know how else to say it. So I just kept tying knots." }
        ], function () {
          E.choose(me, 'The thread between you is short now. Just a few steps of red.', ['Tie the last knot yourself', 'Tell him he is ridiculous', 'Just walk over'], function (c) {
            var line = ['You take his hand and tie one small, neat knot. Yours.', '“You are ridiculous,” you tell him. He agrees. He is grinning.', 'You close the last few steps. The thread has nowhere left to tangle.'][c];
            E.tween(1.5, function (k) { pl.pos.z = -104.5 - k * 3.1; pl.g.position.copy(pl.pos); });
            E.say([{ text: line }, { who: '{his}', text: 'There you are.' }], function () {
              E.end({ delay: 600, title: 'The Red Thread',
                story: ['The magpies flew home. The Forgetting drifted off as a thousand small lights, every one a memory it had stolen and finally gave back.', 'Tuzi went back to pounding moon medicine and telling anyone who would listen that he personally arranged the whole thing.', 'And somewhere, very far below, on an ordinary night, you woke up with a faint red mark on your little finger and the feeling that someone, somewhere, had just checked you were still there.'],
                line: 'Gods wrote half the love stories in the world, {her}, and nearly every one of them ends in tragedy. Ours doesn\'t get to. I\'d argue with the moon itself if I had to, and with you on my side, I\'d win.' });
            });
          });
        });
      });
    });
  }

  /* ---------- chapter 1: the hub ---------- */
  E.interact({ pos: [5, 1, -4.4], r: 2.4, label: 'Speak', when: function () { return F.ch === 1; }, use: function () {
    E.say([
      { who: ELDER, text: 'Ah. The one with the tangled thread. Come, come. Mind the rabbit. He bites when he is bored.' },
      { who: TUZI, text: 'I do not.' },
      { who: ELDER, text: 'Every person is born with a red thread tied to their little finger. It runs to the one they are meant to find. It can stretch, it can tangle. It cannot break.' },
      { who: ELDER, text: 'Yours is knotted in three places: Courage, Trust and Patience. Untie them, and you can follow it to the end.' },
      { who: ELDER, text: 'Take this moon lantern. Wisps of the Forgetting drift between the isles. They feed on people who believe nobody is waiting for them. They hate light.' },
      { fn: function () { F.lantern = 1; lantern.visible = true; E.give('lantern', '🏮', 'Moon lantern'); } },
      { who: TUZI, text: "I'm coming with you. Not because I care. Because it is very boring here. Also I care a little." }
    ], function () { F.ch = 2; F.cp = 'hub'; E.save(); tz.follow = true; E.goal('Cross the west bridge to the Isle of Lanterns'); });
  } });
  E.update(function () { if (F.ch === 2 && F.cp === 'hub' && pl.pos.x < -36) { F.cp = 'west'; E.save(); E.goal('Light the lanterns (' + F.lit.length + '/5)'); if (!F.w1) { F.w1 = 1; spawnWisp(-46, 5); spawnWisp(-46, -5); E.say([{ who: TUZI, text: 'Wisps! The grey floaty ones. Strike them with the lantern. Two hits each. Go, go!' }]); } } });
  E.update(function () { if (F.ch === 3 && pl.pos.x > 34 && F.cp !== 'east') { F.cp = 'east'; E.save(); E.goal('Find the guardian at the heart of the maze'); } });

  /* ---------- start / continue ---------- */
  function restore() {
    if (F.lantern) { lantern.visible = true; tz.follow = true; }
    F.lit.forEach(setLit);
    if (F.ch >= 3) { K1.visible = K1.userData.gl.visible = false; bE.set(true); }
    if (F.ch >= 4) { K2.visible = K2.userData.gl.visible = false; openRiver(); }
    MAG.forEach(function (Mg, k) { if (Mg.called) { Mg.g.position.copy(birdSlot(F.mag.indexOf(Mg.k))); } });
    if (F.ch >= 5) { magBridge.visible = true; bridgeCol.on = true; }
  }
  E.intro({ title: 'The Red Thread', sub: 'a myth, with you in it', text: [
    'You fall asleep on an ordinary night and wake up somewhere that is not ordinary at all: islands drifting above a sea of clouds, and a moon so close you could touch it.',
    'There is a red thread tied around your little finger, {her}. It leads somewhere you cannot see.',
    'They say the Old Man under the Moon ties a red thread between two people before they are even born. The thread can stretch. It can tangle. It can never, ever break.',
    'Tonight, something called the Forgetting is trying to cut yours. Untangle it, and follow it to whoever is holding the other end.'
  ], begin: 'Follow the thread' }, function () {
    F.pe = F.pe || []; F.lit = F.lit || []; F.rid = F.rid || 0; F.mag = F.mag || [];
    F.ch = F.ch || 1; restore(); E.start(); respawn(); E.music('dream', 0.07);
    var goals = { 1: 'Speak to the Moon Elder under the pavilion', 2: 'Light the lanterns (' + F.lit.length + '/5)', 3: 'Find the guardian at the heart of the maze', 4: 'Call the magpies (' + F.mag.length + '/7)', 5: 'Cross the magpie bridge' };
    E.goal(goals[F.ch] || '');
    if (F.ch === 2 && F.cp === 'west') { for (var k = 0; k < 2; k++) spawnWisp(-46 + k * 2, 5 - k * 10); }
    if (F.ch === 1 && !F.woke) {
      F.woke = 1; E.save();
      E.wait(0.8, function () { E.say([
        { who: TUZI, text: 'Oh good, you are awake. You were snoring. Very elegantly, but snoring.' },
        { who: me, text: 'Is that a talking rabbit?' },
        { who: TUZI, text: 'Is that a talking human? Rude. The old man under the pavilion wants you. Follow the red thread on your finger, it always knows.' }
      ]); });
    }
  });
  window.__myth = { F: F, LAN: LAN, MAG: MAG, wisps: wisps, spawnWisp: spawnWisp, lightLantern: lightLantern, ask: ask, callMagpie: callMagpie, buildBridge: buildBridge, finale: finale, strike: strike, guardian: guardian, killWisp: killWisp, boss: function () { return boss; } };
})();
