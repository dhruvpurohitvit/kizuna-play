/* Halloway House: an original haunted story. A bride who never stopped waiting, a hunt in the dark, and a boy behind the glass. */
(function () {
  var HER = S.P.her, HIS = S.P.his;
  var E = ADV.create({ id: 'haunt', bg: 0x040408, fog: [0x040408, 5, 24], camDist: 4.1, camH: 1.45, pitch: 0.28, camMaxY: 3.4, speed: 3.8, lookUp: 0.55, shoulder: 0.3,
    bounds: [-14.6, -16.6, 14.6, 4.6],
    voices: { 'Agnes': 'ghost', 'Agnes Halloway': 'ghost', 'Edmund': 'him' },
    look: { hairStyle: 'wavy', hair: 0x2a1810, top: 0x3a3a48, longSleeve: true, jacket: 0x6a2a34, jacketIn: 0x3a3a48, bottom: 0x1a1a22, shoe: 0x1a1a1a, boots: true, lip: 0x8a2a3a } });
  if (!E) return;
  var T = THREE, P = SM.P, G = SM.G, M = SM.M, F = E.flags, scene = E.scene, pl = E.player;
  var WH = 4; E.cfg.arrive = 1.1;

  /* ---------- light ---------- */
  var hemi = new T.HemisphereLight(0x6a74a0, 0x221820, 0.55); scene.add(hemi);
  var torch = new T.SpotLight(0xfff0d4, 0, 18, 0.5, 0.5, 1.2); scene.add(torch); scene.add(torch.target);
  var near = new T.PointLight(0xb0b8ff, 0.4, 5, 1.6); scene.add(near);
  var flick = 0;
  E.update(function (dt, t) {
    var f = pl.yaw; torch.position.set(pl.pos.x + Math.sin(f) * 0.3, 1.35, pl.pos.z + Math.cos(f) * 0.3);
    torch.target.position.set(pl.pos.x + Math.sin(f) * 6, 0.7, pl.pos.z + Math.cos(f) * 6);
    near.position.set(pl.pos.x, 1.6, pl.pos.z); near.intensity = F.light ? 0.35 : 0.22;
    var on = F.light ? 2.6 : 0; if (flick > 0) { flick -= dt; on *= Math.random() < 0.5 ? 0.04 : 1; }
    torch.intensity = S.lerp(torch.intensity, on, Math.min(1, dt * 22));
  });

  /* ---------- textures ---------- */
  var floorT = SM.tex(256, 256, function (g, w, h) { g.fillStyle = '#2e1e14'; g.fillRect(0, 0, w, h); for (var i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#352216' : '#2a1a10'; g.fillRect(0, i * 32, w, 31); for (var k = 0; k < 3; k++) { g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(Math.random() * w, i * 32, 2, 31); } } });
  floorT.wrapS = floorT.wrapT = T.RepeatWrapping; floorT.repeat.set(8, 6);
  function paper(base, ink) { var t = SM.tex(128, 128, function (g, w, h) { g.fillStyle = base; g.fillRect(0, 0, w, h); g.strokeStyle = ink; g.lineWidth = 2; for (var y = 0; y < 2; y++) for (var x = 0; x < 2; x++) { var cx = x * 64 + 32, cy = y * 64 + 32; g.beginPath(); g.moveTo(cx, cy - 22); g.quadraticCurveTo(cx + 18, cy, cx, cy + 22); g.quadraticCurveTo(cx - 18, cy, cx, cy - 22); g.stroke(); g.beginPath(); g.arc(cx, cy, 5, 0, 7); g.stroke(); } g.fillStyle = 'rgba(0,0,0,.35)'; for (var k = 0; k < 6; k++) g.fillRect(Math.random() * w, 0, 1 + Math.random() * 3, h); }); t.wrapS = t.wrapT = T.RepeatWrapping; return t; }
  var WALLS = { foyer: paper('#3a2a30', '#5a3a44'), parlour: paper('#24323a', '#3a4c54'), study: paper('#2e2a1e', '#4a4430'), nursery: paper('#3a3040', '#5a4a60'), ball: paper('#3a3428', '#6a5a3a') };

  var floor = new T.Mesh(new T.PlaneGeometry(30, 22), new T.MeshLambertMaterial({ map: floorT })); floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, -6); scene.add(floor);
  P(G.box, 0x0c0a0e, [30, 0.1, 22], [0, WH, -6]);

  function wall(x0, z0, x1, z1, tex, gaps) {
    var horiz = z0 === z1, a0 = horiz ? x0 : z0, a1 = horiz ? x1 : z1, segs = [], cur = a0;
    (gaps || []).forEach(function (g) { segs.push([cur, g[0]]); cur = g[1]; }); segs.push([cur, a1]);
    segs.forEach(function (s) {
      var L = s[1] - s[0]; if (L <= 0.01) return; var mid = (s[0] + s[1]) / 2;
      var t = tex.clone(); t.needsUpdate = true; t.repeat.set(L / 2, WH / 2);
      var m = new T.Mesh(new T.BoxGeometry(horiz ? L : 0.25, WH, horiz ? 0.25 : L), new T.MeshLambertMaterial({ map: t }));
      m.position.set(horiz ? mid : x0, WH / 2, horiz ? z0 : mid); scene.add(m);
      P(G.box, 0x1a1210, [horiz ? L : 0.3, 0.25, horiz ? 0.3 : L], [horiz ? mid : x0, 0.12, horiz ? z0 : mid]);
      if (horiz) E.collider(s[0], 0, z0 - 0.15, s[1], WH, z0 + 0.15); else E.collider(x0 - 0.15, 0, s[0], x0 + 0.15, WH, s[1]);
    });
    (gaps || []).forEach(function (g) { var mid = (g[0] + g[1]) / 2, L = g[1] - g[0]; P(G.box, 0x24160e, [horiz ? L + 0.3 : 0.32, WH - 2.6, horiz ? 0.32 : L + 0.3], [horiz ? mid : x0, 2.6 + (WH - 2.6) / 2, horiz ? z0 : mid]); });
  }
  wall(-15, 5, -5, 5, WALLS.study); wall(-5, 5, 5, 5, WALLS.foyer); wall(5, 5, 15, 5, WALLS.parlour);
  wall(5, -5, 15, -5, WALLS.parlour); wall(-5, -5, 5, -5, WALLS.foyer, [[-1.2, 1.2]]); wall(-15, -5, -5, -5, WALLS.study, [[-11.2, -8.8]]);
  wall(15, -5, 15, 5, WALLS.parlour); wall(5, -5, 5, 5, WALLS.parlour, [[-1.2, 1.2]]); wall(-5, -5, -5, 5, WALLS.study, [[-1.2, 1.2]]);
  /* faint warm glow around every doorway, so the way through is visible in the dark */
  var glowM = new T.MeshBasicMaterial({ color: 0xffb060, transparent: true, opacity: 0.6, fog: false });
  function doorGlow(horiz, at, g0, g1) {
    var mid = (g0 + g1) / 2, L = g1 - g0;
    [[g0, 0.07, 2.6, 1.3], [g1, 0.07, 2.6, 1.3], [mid, L, 0.07, 2.6]].forEach(function (b) {
      var m = new T.Mesh(new T.BoxGeometry(horiz ? b[1] : 0.34, b[2], horiz ? 0.34 : b[1]), glowM);
      m.position.set(horiz ? b[0] : at, b[3], horiz ? at : b[0]); scene.add(m);
    });
    var fl = new T.Mesh(new T.PlaneGeometry(horiz ? L : 1.6, horiz ? 1.6 : L), new T.MeshBasicMaterial({ color: 0xffb060, transparent: true, opacity: 0.12, fog: false, depthWrite: false }));
    fl.rotation.x = -Math.PI / 2; fl.position.set(horiz ? mid : at, 0.02, horiz ? at : mid); scene.add(fl);
  }
  doorGlow(false, 5, -1.2, 1.2); doorGlow(false, -5, -1.2, 1.2); doorGlow(true, -5, -11.2, -8.8); doorGlow(true, -5, -1.2, 1.2);
  wall(-15, -15, -15, 5, WALLS.nursery); wall(-15, -15, -5, -15, WALLS.nursery); wall(-5, -17, -5, -5, WALLS.ball);
  wall(-5, -17, 5, -17, WALLS.ball); wall(5, -17, 5, -5, WALLS.ball);

  /* ---------- props ---------- */
  function candle(x, y, z, sz) { P(G.cyl, 0xe8e0c8, [0.05 * (sz || 1), 0.22 * (sz || 1), 0.05 * (sz || 1)], [x, y + 0.11 * (sz || 1), z]); var gl = E.glow(0xffb060, 0.4); gl.position.set(x, y + 0.27 * (sz || 1), z); scene.add(gl); candles.push(gl); return gl; }
  var candles = [];
  function plight(c, x, y, z, i, d) { var l = new T.PointLight(c, i, d || 7, 1.7); l.position.set(x, y, z); l.userData.i = i; scene.add(l); lamps.push(l); return l; }
  var lamps = [];
  E.update(function (dt, t) { candles.forEach(function (c, k) { c.material.opacity = 0.7 + Math.sin(t * 13 + k * 2) * 0.15 + Math.random() * 0.1; }); lamps.forEach(function (l, k) { l.intensity = F.dark ? 0 : l.userData.i * (0.85 + Math.sin(t * 11 + k) * 0.08 + Math.random() * 0.07); }); });
  function textBoard(lines, w, h, o) { return new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: ADV.textPlane(lines, Object.assign({ w: 512, h: Math.round(512 * h / w), bg: '#d8ccb0', color: '#2a1a10', size: 36 }, o || {})), transparent: true })); }

  // FOYER
  P(G.box, 0x2a160e, [2.2, 3.2, 0.15], [0, 1.6, 4.85]); P(G.sph, 0xc8a050, 0.06, [0.7, 1.4, 4.75]);
  P(G.box, 0x5a1a22, [5, 0.02, 7], [0, 0.01, 0]);
  P(G.box, 0x2a1a10, [1.4, 0.08, 0.6], [3, 0.85, -3.8]); P(G.box, 0x1e120a, [1.3, 0.8, 0.5], [3, 0.42, -3.8]); E.collider(2.3, 0, -4.1, 3.7, 0.9, -3.5);
  var phone = P(G.box, M(0x1a1a20, { emissive: 0x2040a0 }), [0.1, 0.02, 0.18], [2.9, 0.9, -3.8]);
  P(G.box, 0x24160e, [0.7, 2.6, 0.45], [-3.9, 1.3, -4.4]); P(G.cyl, 0xe8dcc0, [0.2, 0.02, 0.2], [-3.9, 2.1, -4.15], [Math.PI / 2, 0, 0]); E.collider(-4.3, 0, -4.7, -3.5, 2.6, -4.1);
  var hand = P(G.box, 0x1a1a1a, [0.015, 0.16, 0.01], [-3.9, 2.1, -4.13]);
  // portrait of Agnes
  var portT = SM.tex(256, 320, function (g, w, h) {
    var gr = g.createRadialGradient(128, 120, 10, 128, 140, 200); gr.addColorStop(0, '#5a5048'); gr.addColorStop(1, '#141010'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = '#e8e0d8'; g.beginPath(); g.moveTo(60, 320); g.quadraticCurveTo(128, 190, 196, 320); g.fill();
    g.fillStyle = '#d8ccc0'; g.beginPath(); g.ellipse(128, 130, 42, 54, 0, 0, 7); g.fill();
    g.fillStyle = '#1a1210'; g.beginPath(); g.ellipse(128, 105, 52, 46, 0, Math.PI, 0); g.fill(); g.fillRect(76, 100, 14, 120); g.fillRect(166, 100, 14, 120);
    g.fillStyle = '#000'; [108, 148].forEach(function (x) { g.beginPath(); g.ellipse(x, 128, 9, 6, 0, 0, 7); g.fill(); });
    g.fillStyle = '#7a3a3a'; g.fillRect(118, 160, 20, 3);
    g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.moveTo(70, 70); g.quadraticCurveTo(128, 20, 186, 70); g.lineTo(200, 260); g.lineTo(56, 260); g.fill();
  });
  P(G.box, 0x6a4a20, [1.5, 1.85, 0.08], [-4.86, 2.2, 2.2], [0, Math.PI / 2, 0]);
  var port = new T.Mesh(new T.PlaneGeometry(1.25, 1.6), new T.MeshLambertMaterial({ map: portT })); port.position.set(-4.8, 2.2, 2.2); port.rotation.y = Math.PI / 2; scene.add(port);
  var plaque = textBoard(['Agnes Halloway', '1871 – 1891', 'She waited.'], 0.8, 0.4, { bg: '#8a6a30', color: '#1a1008', size: 52 }); plaque.position.set(-4.8, 1.05, 2.2); plaque.rotation.y = Math.PI / 2; scene.add(plaque);
  // chandelier
  var chand = new T.Group(); chand.position.set(0, 3.3, 0); scene.add(chand); P(G.torus, 0x6a5020, [0.7, 0.7, 0.4], [0, 0, 0], [Math.PI / 2, 0, 0], chand); P(G.cyl, 0x3a2a10, [0.02, 0.8, 0.02], [0, 0.4, 0], null, chand);
  for (var k = 0; k < 6; k++) { var a = k / 6 * Math.PI * 2; P(G.cyl, 0xe8e0c8, [0.04, 0.16, 0.04], [Math.cos(a) * 0.7, 0.1, Math.sin(a) * 0.7], null, chand); var cg = E.glow(0xffb060, 0.35); cg.position.set(Math.cos(a) * 0.7, 0.25, Math.sin(a) * 0.7); chand.add(cg); candles.push(cg); }
  var chandL = plight(0xffb070, 0, 2.9, 0, 0.9, 9);
  // the chained ballroom door
  var doorL = P(G.box, 0x2a1a10, [1.2, 2.6, 0.12], [-0.6, 1.3, -5.02]), doorR = P(G.box, 0x2a1a10, [1.2, 2.6, 0.12], [0.6, 1.3, -5.02]);
  var chains = new T.Group(); scene.add(chains); for (k = 0; k < 9; k++) { P(G.torus, 0x5a5a60, [0.1, 0.1, 0.4], [-1.2 + k * 0.3, 1.3 + Math.sin(k) * 0.08, -4.9], [0, Math.PI / 2 * (k % 2), 0.3], chains); P(G.torus, 0x5a5a60, [0.1, 0.1, 0.4], [-1.2 + k * 0.3, 1.3 - (k - 4) * 0.12, -4.88], [0, Math.PI / 2 * (k % 2), -0.5], chains); }
  P(G.box, 0x3a3a40, [0.25, 0.3, 0.1], [0, 1.3, -4.82], null, chains);
  var doorC = E.collider(-1.2, 0, -5.2, 1.2, WH, -4.8);
  var carve = textBoard(['Bring me what was mine.', 'The ring. The veil. His words.'], 1.6, 0.5, { bg: 'rgba(0,0,0,0)', color: '#c8a8a0', size: 40 }); carve.position.set(0, 2.85, -4.88); scene.add(carve);

  // PARLOUR
  P(G.box, 0x0e0a08, [2.4, 1.0, 1.0], [12.4, 0.75, -3.8]); P(G.box, 0x0e0a08, [2.4, 0.08, 1.2], [12.4, 1.26, -3.7], [-0.25, 0, 0]);
  for (k = 0; k < 18; k++) P(G.box, k % 3 === 1 ? 0x101010 : 0xf0ece0, [0.11, 0.03, 0.3], [11.4 + k * 0.12, 1.1, -3.2]);
  [[11.4, -3.4], [13.4, -3.4], [12.4, -4.2]].forEach(function (p) { P(G.cyl, 0x0e0a08, [0.06, 0.7, 0.06], [p[0], 0.35, p[1]]); });
  E.collider(11.1, 0, -4.4, 13.7, 1.3, -3.1);
  P(G.box, 0x3a2a24, [1.8, 1.4, 0.6], [14.6, 0.7, 0]); P(G.box, 0x0a0606, [1.0, 0.8, 0.3], [14.5, 0.5, 0]); var fireL = plight(0xff6a20, 14, 0.6, 0, 1.2, 7); var fg = E.glow(0xff7a30, 0.9); fg.position.set(14.4, 0.5, 0); scene.add(fg);
  E.collider(14.2, 0, -0.9, 15, 1.4, 0.9);
  P(G.box, 0x5a4020, [1.6, 2.4, 0.06], [10, 2, -4.84]); var mirror = P(G.box, M(0x8a98a8, { emissive: 0x1a2028 }), [1.4, 2.2, 0.02], [10, 2, -4.8]);
  [[8.4, 2.6], [11, 3]].forEach(function (p) { P(G.box, 0x4a1a24, [1, 0.5, 0.9], [p[0], 0.25, p[1]]); P(G.box, 0x4a1a24, [1, 0.9, 0.2], [p[0], 0.7, p[1] + 0.4]); E.collider(p[0] - 0.5, 0, p[1] - 0.45, p[0] + 0.5, 0.9, p[1] + 0.5); });
  P(G.box, 0x1e120a, [1.2, 2.4, 0.6], [6.2, 1.2, 4.4]); E.collider(5.6, 0, 4.1, 6.8, 2.4, 4.7); var wardDoor = P(G.box, 0x24160e, [0.58, 2.2, 0.04], [6.5, 1.2, 4.08]);
  candle(12.4, 1.3, -3.4); plight(0xffb060, 12.4, 1.8, -3, 0.5, 5);

  // STUDY
  P(G.box, 0x2a1a10, [2.2, 0.1, 1.1], [-12, 0.85, 2.2]); P(G.box, 0x1e120a, [2.1, 0.8, 1.0], [-12, 0.42, 2.2]); E.collider(-13.1, 0, 1.6, -10.9, 0.9, 2.8);
  var drawer = P(G.box, 0x3a2416, [0.6, 0.2, 0.05], [-12, 0.6, 1.68]); P(G.sph, 0xc8a050, 0.03, [-12, 0.6, 1.64]);
  candle(-12.7, 0.9, 2.3); plight(0xffb060, -12.5, 1.5, 2, 0.6, 6);
  [-14.7, -8.4].forEach(function (sx) { P(G.box, 0x1e120a, [2, 3, 0.5], [sx + 1, 1.5, -4.6]); for (var r = 0; r < 4; r++) for (var b = 0; b < 8; b++) P(G.box, [0x4a1a1a, 0x1a2a3a, 0x2a3a1a, 0x5a4a2a][(b + r) % 4], [0.18, 0.5, 0.3], [sx + 0.2 + b * 0.22, 0.45 + r * 0.72, -4.5]); });
  E.collider(-14.7, 0, -4.9, -12.7, 3, -4.3); E.collider(-8.4, 0, -4.9, -6.4, 3, -4.3);
  P(G.box, M(0x4a5a8a, { emissive: 0x1a2a50 }), [0.05, 1.8, 1.4], [-14.85, 2, -1]); var mw = new T.SpotLight(0x8aa0e0, 1.2, 10, 0.6, 0.6); mw.position.set(-14.5, 3, -1); mw.target.position.set(-11, 0, -1); scene.add(mw); scene.add(mw.target);

  // NURSERY
  P(G.box, 0xd8d0c8, [1.6, 0.8, 0.9], [-13.5, 0.6, -13.6]); for (k = 0; k < 8; k++) P(G.cyl, 0xd8d0c8, [0.02, 0.6, 0.02], [-14.2 + k * 0.2, 1.2, -13.15]); E.collider(-14.3, 0, -14.1, -12.7, 1.5, -13.1);
  var rock = new T.Group(); rock.position.set(-7, 0, -12.5); scene.add(rock); P(G.box, 0x4a3020, [0.7, 0.08, 0.7], [0, 0.5, 0], null, rock); P(G.box, 0x4a3020, [0.7, 0.9, 0.08], [0, 0.95, -0.34], null, rock); P(G.torus, 0x4a3020, [0.5, 0.5, 0.12], [-0.33, 0.1, 0], [0, Math.PI / 2, 0], rock); P(G.torus, 0x4a3020, [0.5, 0.5, 0.12], [0.33, 0.1, 0], [0, Math.PI / 2, 0], rock);
  E.collider(-7.4, 0, -12.9, -6.6, 1.4, -12.1);
  var dolls = [];
  P(G.box, 0x3a2a20, [3, 0.08, 0.4], [-10, 1.5, -14.75]);
  for (k = 0; k < 5; k++) { var dg = new T.Group(); dg.position.set(-11.2 + k * 0.6, 1.54, -14.72); scene.add(dg); P(G.cone, [0xe8c0c8, 0xc8d8e8, 0xf0e8d0][k % 3], [0.13, 0.3, 0.13], [0, 0.15, 0], null, dg); var hd = new T.Group(); hd.position.y = 0.36; dg.add(hd); P(G.sph, 0xf4e8e0, 0.09, [0, 0, 0], null, hd); P(G.sph, 0x000000, 0.018, [-0.03, 0.01, 0.08], null, hd); P(G.sph, 0x000000, 0.018, [0.03, 0.01, 0.08], null, hd); P(G.hemi, [0x5a3a1a, 0xe0c080, 0x1a1a1a][k % 3], 0.1, [0, 0.01, 0], null, hd); hd.rotation.y = Math.PI; dolls.push(hd); }
  P(G.box, 0x3a2416, [1.1, 0.6, 0.6], [-6, 0.3, -14.4]); var lid = new T.Group(); lid.position.set(-6, 0.6, -14.7); scene.add(lid); P(G.box, 0x4a2c1a, [1.1, 0.08, 0.62], [0, 0, 0.3], null, lid); E.collider(-6.6, 0, -14.75, -5.4, 0.65, -14.1);
  var veilM = P(G.box, M(0xf4f0f0, { emissive: 0x404048, opacity: 0.8 }), [0.8, 0.02, 0.4], [-6, 0.62, -14.4]);
  P(G.box, 0xd8b8c8, [0.3, 0.2, 0.25], [-13.5, 1.08, -13.6]);
  plight(0xc0a0ff, -10, 2.5, -10, 0.45, 9);

  // BALLROOM
  P(G.box, 0x2a2018, [10, 0.02, 12], [0, 0.012, -11]);
  var bigMirror = new T.Group(); bigMirror.position.set(0, 0, -16.75); scene.add(bigMirror);
  P(G.box, 0x8a6a30, [3.2, 3.6, 0.12], [0, 1.9, 0], null, bigMirror); var glass = P(G.box, M(0x6a7888, { emissive: 0x18202a, opacity: 0.55 }), [2.8, 3.2, 0.04], [0, 1.9, 0.08], null, bigMirror);
  var crack = textBoard([' '], 2.8, 3.2, { bg: 'rgba(0,0,0,0)' }); crack.position.set(0, 1.9, 0.11); crack.visible = false; bigMirror.add(crack);
  (function () { var c = document.createElement('canvas'); c.width = 256; c.height = 292; var g = c.getContext('2d'); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 2; for (var i = 0; i < 14; i++) { g.beginPath(); g.moveTo(128, 146); var x = 128, y = 146, a = i / 14 * 6.28; for (var s = 0; s < 6; s++) { x += Math.cos(a + (Math.random() - 0.5)) * 24; y += Math.sin(a + (Math.random() - 0.5)) * 24; g.lineTo(x, y); } g.stroke(); } crack.material.map = new T.CanvasTexture(c); })();
  var trapped = HUMAN(window.KP && KP.she ? { hairStyle: 'wavy', hair: 0x2a1810, top: 0xe8e4dc, longSleeve: true, bottom: 0x1a1a22, shoe: 0x1a1a1a } : { male: true, hairStyle: 'side', hair: 0x1a120c, top: 0xe8e4dc, longSleeve: true, bottom: 0x1a1a22, shoe: 0x1a1a1a });
  trapped.position.set(0, 0.1, -16.85); scene.add(trapped); trapped.traverse(function (o) { if (o.material) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = 0.55; } });
  [-4, 4].forEach(function (x) { [-7, -11, -15].forEach(function (z) { P(G.cyl, 0x2a2018, [0.06, 1.4, 0.06], [x, 0.7, z]); candle(x, 1.4, z, 1.4); }); });
  var balL = plight(0xffb060, 0, 3, -11, 0.7, 14);
  P(G.torus, 0x6a5020, [1.2, 1.2, 0.4], [0, 3.3, -11], [Math.PI / 2, 0, 0]);
  // dust in the air
  var dp = []; for (k = 0; k < 400; k++) dp.push((Math.random() - 0.5) * 30, Math.random() * 4, -6 + (Math.random() - 0.5) * 22);
  var dgeo = new T.BufferGeometry(); dgeo.setAttribute('position', new T.Float32BufferAttribute(dp, 3));
  var dust = new T.Points(dgeo, new T.PointsMaterial({ color: 0xc8c0b0, size: 0.03, transparent: true, opacity: 0.5 })); scene.add(dust);
  E.update(function (dt, t) { dust.rotation.y = Math.sin(t * 0.05) * 0.02; dust.position.y = Math.sin(t * 0.3) * 0.05; });

  /* ---------- Agnes ---------- */
  var ghost = new T.Group(); scene.add(ghost); ghost.visible = false;
  var gm = new T.MeshLambertMaterial({ color: 0xd8dce4, emissive: 0x303848, transparent: true, opacity: 0.88 });
  var dressG = new T.CylinderGeometry(0.22, 0.75, 1.7, 18, 6, true), pos = dressG.attributes.position;
  for (k = 0; k < pos.count; k++) { var y = pos.getY(k); if (y < -0.5) { pos.setY(k, y - Math.random() * 0.35); pos.setX(k, pos.getX(k) * (1 + Math.random() * 0.15)); pos.setZ(k, pos.getZ(k) * (1 + Math.random() * 0.15)); } }
  dressG.computeVertexNormals();
  var gm2 = gm.clone(); gm2.side = T.DoubleSide;
  var dress = new T.Mesh(dressG, gm2); dress.position.y = 0.95; ghost.add(dress);
  P(G.cyl, gm, [0.2, 0.7, 0.15], [0, 2.1, 0], null, ghost);
  var skin = new T.MeshLambertMaterial({ color: 0xb8bcc0, emissive: 0x1a1e24 });
  var neck = P(G.cyl, skin, [0.06, 0.35, 0.06], [0, 2.55, 0], null, ghost);
  var head = new T.Group(); head.position.set(0, 2.82, 0); ghost.add(head);
  P(G.sph, skin, [0.16, 0.22, 0.17], [0, 0, 0], null, head);
  var black = new T.MeshBasicMaterial({ color: 0x000000 });
  [-0.065, 0.065].forEach(function (x) { P(G.sph, black, [0.045, 0.055, 0.03], [x, 0.04, 0.145], null, head); P(G.sph, M(0xffffff, { basic: true }), 0.008, [x, 0.04, 0.17], null, head); P(G.box, black, [0.008, 0.12, 0.005], [x, -0.03, 0.155], [0, 0, x > 0 ? 0.1 : -0.1], head); });
  var mouth = P(G.sph, black, [0.045, 0.1, 0.03], [0, -0.11, 0.14], null, head);
  var hairM = new T.MeshLambertMaterial({ color: 0x050505, side: T.DoubleSide });
  for (k = 0; k < 16; k++) { var ha = (k / 16) * Math.PI * 2, hl = 0.7 + Math.random() * 0.6; var strand = new T.Mesh(new T.PlaneGeometry(0.06, hl), hairM); var front = Math.cos(ha) > 0.55; strand.position.set(Math.sin(ha) * 0.15, 0.1 - hl / 2, Math.cos(ha) * 0.15 + (front ? 0.03 : 0)); strand.rotation.y = ha; if (front && Math.abs(Math.sin(ha)) < 0.2) continue; head.add(strand); }
  P(G.sph, hairM, [0.17, 0.15, 0.17], [0, 0.07, -0.01], null, head);
  var veilG = new T.Mesh(new T.PlaneGeometry(0.7, 1.6), new T.MeshLambertMaterial({ color: 0xf4f4f8, transparent: true, opacity: 0.25, side: T.DoubleSide, depthWrite: false })); veilG.position.set(0, -0.6, -0.2); head.add(veilG);
  var arms = [];
  [-1, 1].forEach(function (s) {
    var sh = new T.Group(); sh.position.set(s * 0.22, 2.38, 0); ghost.add(sh);
    P(G.cyl, gm, [0.045, 0.95, 0.045], [0, -0.47, 0], null, sh);
    var hnd = new T.Group(); hnd.position.y = -0.98; sh.add(hnd);
    for (var f2 = 0; f2 < 4; f2++) P(G.cyl, skin, [0.01, 0.2, 0.01], [(f2 - 1.5) * 0.02, -0.1, 0], [0, 0, (f2 - 1.5) * 0.12], hnd);
    sh.rotation.z = s * 0.08; arms.push(sh);
  });
  var gLight = new T.PointLight(0x8aa0ff, 0, 5, 1.8); gLight.position.y = 2.2; ghost.add(gLight);
  var G0 = { state: 'off', wp: null, cool: 0, still: 0, nextWhisper: 8, hinted: false, glitch: 0 };
  var WPS = [[0, 0], [10, 0], [12, 2], [-10, 0], [-12, -2], [-10, -10], [-7, -13], [3, 2], [-3, -2], [8, -3]];
  function ghostAt(x, z, face) { ghost.position.set(x, 0, z); ghost.visible = true; if (face) ghost.rotation.y = Math.atan2(pl.pos.x - x, pl.pos.z - z); }
  function farWp() { var best = null, bd = -1; WPS.forEach(function (w) { var d = Math.hypot(w[0] - pl.pos.x, w[1] - pl.pos.z); if (d > bd && d < 18) { bd = d; best = w; } }); return best || WPS[0]; }
  function nearWp() { var c = WPS.filter(function (w) { var d = Math.hypot(w[0] - pl.pos.x, w[1] - pl.pos.z); return d > 4 && d < 13; }); return c.length ? c[(Math.random() * c.length) | 0] : WPS[(Math.random() * WPS.length) | 0]; }

  /* ---------- fear: heartbeat, vignette, whispers ---------- */
  var vig = document.createElement('div'); vig.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:5;background:radial-gradient(ellipse at center,transparent 45%,rgba(120,0,10,.85) 100%);opacity:0;transition:opacity .3s';
  document.body.appendChild(vig);
  var beatT = 0;
  var WHISPERS = ['One. Two. Three. He is late.', 'Is that you, my love?', 'Everyone who comes here waits with me.', 'I can hear your heart.', 'Turn around.', 'Why do they always leave?', 'Pretty light. Turn it off for me.'];

  /* ---------- jump scare ---------- */
  var js = document.createElement('div');
  js.style.cssText = 'position:fixed;inset:0;z-index:80;display:none;background:#000;align-items:center;justify-content:center;overflow:hidden';
  var jc = document.createElement('canvas'); jc.width = 512; jc.height = 640; jc.style.cssText = 'width:min(120vw,100vh);height:auto';
  js.appendChild(jc); document.body.appendChild(js);
  (function drawFace() {
    var g = jc.getContext('2d'), w = 512, h = 640;
    g.fillStyle = '#000'; g.fillRect(0, 0, w, h);
    var gr = g.createRadialGradient(256, 300, 40, 256, 320, 260); gr.addColorStop(0, '#d8d8d4'); gr.addColorStop(0.6, '#8a8c8a'); gr.addColorStop(1, '#1a1a1a');
    g.fillStyle = gr; g.beginPath(); g.ellipse(256, 320, 170, 250, 0, 0, 7); g.fill();
    g.strokeStyle = 'rgba(40,50,70,.5)'; g.lineWidth = 2; for (var i = 0; i < 26; i++) { g.beginPath(); var x = 120 + Math.random() * 270, y = 140 + Math.random() * 360; g.moveTo(x, y); for (var s = 0; s < 5; s++) { x += (Math.random() - 0.5) * 40; y += Math.random() * 30; g.lineTo(x, y); } g.stroke(); }
    [176, 336].forEach(function (x) {
      var eg = g.createRadialGradient(x, 270, 4, x, 270, 70); eg.addColorStop(0, '#000'); eg.addColorStop(0.65, '#000'); eg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = eg; g.beginPath(); g.ellipse(x, 270, 72, 82, 0, 0, 7); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(x + 4, 268, 5, 0, 7); g.fill();
      g.strokeStyle = 'rgba(0,0,0,.8)'; g.lineWidth = 6; g.beginPath(); g.moveTo(x, 340); g.quadraticCurveTo(x + 6, 400, x - 4, 470); g.stroke();
    });
    g.fillStyle = '#000'; g.beginPath(); g.moveTo(206, 430); g.quadraticCurveTo(256, 400, 306, 430); g.quadraticCurveTo(330, 540, 256, 620); g.quadraticCurveTo(182, 540, 206, 430); g.fill();
    g.fillStyle = '#c8c4b0'; for (i = 0; i < 7; i++) { g.beginPath(); g.moveTo(214 + i * 13, 432); g.lineTo(220 + i * 13, 452); g.lineTo(226 + i * 13, 432); g.fill(); }
    g.strokeStyle = '#050505'; for (i = 0; i < 70; i++) { g.lineWidth = 2 + Math.random() * 5; g.beginPath(); var sx = Math.random() < 0.5 ? 60 + Math.random() * 110 : 342 + Math.random() * 110, side = sx < 256 ? -1 : 1; g.moveTo(256 + (sx - 256) * 0.3, 60); g.bezierCurveTo(sx, 150, sx + side * 40 * Math.random(), 400, sx + side * 60 * Math.random(), 640); g.stroke(); }
    g.fillStyle = 'rgba(140,0,0,.12)'; g.fillRect(0, 0, w, h);
  })();
  function scream() {
    var c = S.audio(); if (!c || S.paused) return; var t = c.currentTime;
    var out = c.createGain(); out.gain.setValueAtTime(0.0001, t); out.gain.exponentialRampToValueAtTime(0.5, t + 0.03); out.gain.exponentialRampToValueAtTime(0.0001, t + 1.3); out.connect(c.destination);
    var bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1500; bp.Q.value = 1.2; bp.connect(out);
    [520, 790, 1130, 1610].forEach(function (f0, i) { var o = c.createOscillator(), lf = c.createOscillator(), lg = c.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f0 * 1.6, t + 0.6); lf.frequency.value = 18 + i * 3; lg.gain.value = f0 * 0.06; lf.connect(lg); lg.connect(o.frequency); o.connect(bp); o.start(t); lf.start(t); o.stop(t + 1.3); lf.stop(t + 1.3); });
    E.sfx.noise(1.1, 0.35, 'highpass', 2500); S.tone(45, 0.9, 'sawtooth', 0.4);
  }
  function jumpscare(cb) {
    S.hush(); scream(); S.vibrate([80, 40, 160, 40, 220]); js.style.display = 'flex';
    var t0 = performance.now(), dur = 900;
    (function step() { var k2 = (performance.now() - t0) / dur; jc.style.transform = 'scale(' + (0.7 + k2 * 0.9) + ') translate(' + ((Math.random() - 0.5) * 30) + 'px,' + ((Math.random() - 0.5) * 30) + 'px)'; jc.style.filter = Math.random() < 0.2 ? 'invert(1)' : 'none'; if (k2 < 1) requestAnimationFrame(step); else { js.style.display = 'none'; E.flash('#000', 700); cb && cb(); } })();
  }

  /* ---------- ghost brain ---------- */
  E.update(function (dt, t) {
    // body animation always
    if (ghost.visible) {
      ghost.children[0].position.y = 0.95 + Math.sin(t * 2) * 0.04; ghost.position.y = 0.05 + Math.sin(t * 1.6) * 0.06;
      head.rotation.z = Math.sin(t * 0.7) * 0.15 + (Math.random() < 0.01 ? (Math.random() - 0.5) * 1.2 : 0) * 0.6; head.rotation.x = 0.15;
      arms.forEach(function (a, i) { a.rotation.x = (G0.state === 'hunt' ? -1.2 : -0.05) + Math.sin(t * 1.5 + i) * 0.08; });
      mouth.scale.y = G0.state === 'hunt' ? 1.4 + Math.sin(t * 20) * 0.2 : 1; gLight.intensity = 0.8;
    }
    vig.style.opacity = 0;
    if (E.locked || E.done || G0.state === 'off' || G0.state === 'script') return;
    var dx = pl.pos.x - ghost.position.x, dz = pl.pos.z - ghost.position.z, d = Math.hypot(dx, dz), moving = Math.hypot(pl.vel.x, pl.vel.z) > 0.4;
    vig.style.opacity = Math.max(0, Math.min(0.9, (7 - d) / 6));
    if (d < 7) { beatT -= dt; if (beatT <= 0) { E.sfx.heart(); beatT = 0.25 + d * 0.12; S.vibrate(15); } if (d < 5 && F.light && Math.random() < dt * 3) flick = 0.2; }
    G0.cool -= dt;
    if (G0.state === 'wander' || G0.state === 'leave') {
      if (!G0.wp || Math.hypot(G0.wp[0] - ghost.position.x, G0.wp[1] - ghost.position.z) < 0.6) { G0.wp = G0.state === 'leave' ? farWp() : nearWp(); if (G0.state === 'leave' && G0.cool <= 0) G0.state = 'wander'; }
      var wx = G0.wp[0] - ghost.position.x, wz = G0.wp[1] - ghost.position.z, wl = Math.hypot(wx, wz) || 1, sp = G0.state === 'leave' ? 2.2 : 1.1;
      ghost.position.x += wx / wl * sp * dt; ghost.position.z += wz / wl * sp * dt; ghost.rotation.y = Math.atan2(wx, wz);
      if (G0.state === 'wander' && G0.cool <= 0 && d < 8 && (F.light || moving)) { G0.state = 'hunt'; G0.still = 0; E.sfx.whoosh && E.sfx.whoosh(); if (!G0.hinted) { G0.hinted = true; E.toast('She hunts light and movement. Turn off 🔦 and stand still.', 4200); } }
    } else if (G0.state === 'hunt') {
      var hs = 2.5; ghost.position.x += dx / d * hs * dt; ghost.position.z += dz / d * hs * dt; ghost.rotation.y = Math.atan2(dx, dz);
      G0.glitch -= dt; if (G0.glitch <= 0) { G0.glitch = 1.5 + Math.random() * 2; ghost.visible = false; setTimeout(function () { ghost.visible = true; }, 90); }
      if (!F.light && !moving) { G0.still += dt; if (G0.still > 1.4) { G0.state = 'leave'; G0.cool = 6; G0.wp = farWp(); S.say('Where did you go?', 'ghost'); } } else G0.still = Math.max(0, G0.still - dt);
      if (d > 13) { G0.state = 'wander'; }
      if (d < 1.0) caught();
    }
    G0.nextWhisper -= dt;
    if (G0.nextWhisper <= 0 && d < 13) { G0.nextWhisper = 10 + Math.random() * 8; S.say(WHISPERS[(Math.random() * WHISPERS.length) | 0], 'ghost'); E.sfx.whisper(); }
  });
  function caught() {
    G0.state = 'script'; E.locked = true;
    jumpscare(function () {
      E.locked = false; var w = farWp(); ghostAt(w[0], w[1]); G0.state = 'leave'; G0.cool = 7; G0.wp = farWp();
      E.hurt(2);
    });
  }
  E.useHearts(false);
  E.onDown = function () { var c = F.cp || [0, 2]; E.place(c[0], 0, c[1], Math.PI); E.toast('You wake up, shaking. Still here. Still breathing.', 3000); E.wait(3.2, function () { E.toast('Follow the arrow through the glowing doorway, or tap 🧭 Guide me', 4000); }); };
  function checkpoint(x, z) { F.cp = [x, z]; E.save(); }

  /* ---------- light button ---------- */
  function lightBtn() { E.button(1, { icon: F.light ? '🔦' : '🌑', label: F.light ? 'Light off' : 'Light on', down: function () { F.light = !F.light; E.save(); S.tone(F.light ? 1400 : 900, 0.04, 'square', 0.12); lightBtn(); } }); }

  /* ---------- the story ---------- */
  var ME = '{her}';
  function setGoal() {
    var s = F.stage || 0;
    if (s === 0) E.goal('📱 Find {his}\'s phone. It\'s ringing somewhere in the hall');
    else if (s === 1) E.goal('🚪 Look at the chained door');
    else if (s >= 2 && s < 9) { var n = (F.ring ? 1 : 0) + (F.veil ? 1 : 0) + (F.letter ? 1 : 0); E.goal(n < 3 ? 'Find what was hers: ' + (F.ring ? '💍' : '◻️') + (F.veil ? '👰' : '◻️') + (F.letter ? '✉️' : '◻️') + ' (' + n + '/3)' : 'Bring them to the chained door'); }
    else if (s === 9) E.goal('Go into the ballroom');
  }
  function wp(x, z) { var v = new T.Vector3(x, 0, z); v.wp = true; return v; }
  E.target = function () {
    var s = F.stage || 0;
    if (s === 0) return new T.Vector3(2.9, 0, -3.3);
    if (s === 1) return new T.Vector3(0, 0, -3.9);
    if (s >= 2 && s < 9) {
      if (!F.ring) return new T.Vector3(12.3, 0, -2.6);
      if (!F.veil) return (pl.pos.x > -5 ? wp(-6.5, 0) : pl.pos.z > -4 ? wp(-10, -5.5) : pl.pos.z > -13.4 ? wp(-9, -14.2) : new T.Vector3(-6, 0, -13.9));
      if (!F.letter) return pl.pos.z < -12.4 && pl.pos.x > -8.5 ? wp(-9.2, -13.8) : pl.pos.z < -6.2 ? wp(-10, -6.8) : pl.pos.z < -4.5 ? wp(-10, -3) : new T.Vector3(-12, 0, 0.9);
      return pl.pos.x < -5 ? wp(-3.5, 0) : new T.Vector3(0, 0, -3.9);
    }
    if (s === 9) return new T.Vector3(0, 0, -8);
    return null;
  };

  var ring = 0;
  E.update(function (dt, t) {
    if ((F.stage || 0) === 0 && !E.locked) { ring -= dt; if (ring <= 0) { ring = 2.2; S.tone(880, 0.12, 'sine', 0.12); S.tone(1046, 0.12, 'sine', 0.12, 0.15); S.tone(880, 0.12, 'sine', 0.12, 0.3); } phone.material.emissive.setHex(Math.sin(t * 8) > 0 ? 0x3060ff : 0x081040); }
    hand.rotation.z = -t * 0.05;
    if (F.veil && F.stage < 10) rock.rotation.x = Math.sin(t * 1.6) * 0.18;
  });

  // 1. the phone
  E.interact({ pos: [2.9, 1, -3.8], r: 2.3, label: 'Pick up 📱', when: function () { return (F.stage || 0) === 0; }, use: function () {
    phone.visible = false; F.stage = 1; E.save(); checkpoint(0, 2);
    E.say([
      { who: '📱 ' + HIS + ' · 8:02 pm', text: 'Found it! Halloway House. The creepiest, most beautiful house you\'ve ever seen. You\'re going to love it. Setting up your surprise 🖤', v: 'him' },
      { who: '📱 ' + HIS + ' · 8:40 pm', text: 'is someone else here? i thought it was empty. there\'s a woman upstairs in a white dress', v: 'him' },
      { who: '📱 ' + HIS + ' · 8:51 pm', text: 'she keeps counting. one two three. like she\'s waiting for someone', v: 'him' },
      { who: '📱 ' + HIS + ' · 9:13 pm', text: HER + ' don\'t come in', v: 'him' },
      { who: '📱 ' + HIS + ' · 9:14 pm', text: 'i love you. don\'t come in.', v: 'him' },
      { who: ME, text: 'Absolutely not. You don\'t get to leave me a message like that and expect me to wait in the car.' }
    ], function () {
      F.dark = 1; E.sfx.thunder(); flick = 1.2; E.locked = true; G0.state = 'script';
      E.wait(1.4, function () {
        ghostAt(0, -4.4, true); E.sfx.whisper(); S.say('He is mine now.', 'ghost');
        var t0 = 0; E.anim(function (dt) { t0 += dt; if (t0 > 1.1) { var dx = pl.pos.x - ghost.position.x, dz = pl.pos.z - ghost.position.z, d = Math.hypot(dx, dz); ghost.position.x += dx / d * 14 * dt; ghost.position.z += dz / d * 14 * dt; if (d < 1.2) { jumpscare(function () { ghost.visible = false; F.dark = 0; E.save(); after(); }); return false; } } return true; });
      });
    });
    function after() {
      E.say([
        { who: 'Agnes', text: 'He is mine now. He waits with me. Everyone who comes to this house looking for someone… waits with me.', cls: 'ghost' },
        { who: ME, text: 'Okay. Okay. Breathe. ' + HIS + ', if you can hear me, I am not leaving without you. You know how stubborn I am.' },
        { who: ME, text: 'That door to the ballroom is chained. That\'s where she came from.' }
      ], function () { E.locked = false; F.light = 1; lightBtn(); setGoal(); E.music('eerie', 0.07); });
    }
  } });
  // 2. the chained door
  E.interact({ pos: [0, 1.3, -4.6], r: 2, label: 'Look', when: function () { return F.stage === 1 || (F.stage >= 2 && F.stage < 9 && F.ring && F.veil && F.letter); }, use: function () {
    if (F.stage === 1) {
      F.stage = 2; E.save();
      E.say([{ who: ME, text: '"Bring me what was mine. The ring. The veil. His words." Carved into the wood. Recently.' },
        { who: ME, text: 'The portrait in the hall says Agnes Halloway. Twenty years old. "She waited." Waited for what?' },
        { who: ME, text: 'Ring. Veil. His words. Fine. I\'ll find your wedding things, Agnes. And then you give him back.' }],
      function () { setGoal(); G0.state = 'wander'; var w = farWp(); ghostAt(w[0], w[1]); E.toast('Agnes is in the house now. Listen for your heartbeat.', 3500); });
      return;
    }
    F.stage = 9; E.save();
    E.sfx.slam(); E.flash('#fff', 300);
    E.tween(1.4, function (k2) { chains.position.y = -k2 * 1.4; chains.rotation.z = k2 * 0.3; doorL.rotation.y = k2 * 1.6; doorR.rotation.y = -k2 * 1.6; doorL.position.x = -0.6 - k2 * 0.5; doorR.position.x = 0.6 + k2 * 0.5; doorL.position.z = doorR.position.z = -5.02 - k2 * 0.55; }, function () { chains.visible = false; });
    E.uncollide(doorC); G0.state = 'off'; ghost.visible = false;
    E.say([{ who: ME, text: 'The chains just… let go.' }, { who: ME, text: 'She\'s letting me in. That\'s either very good or very, very bad.' }], setGoal);
  } });
  // 3. the ring in the piano
  E.interact({ pos: [12.4, 1.1, -3], r: 2, label: 'Open the piano', when: function () { return F.stage >= 2 && !F.ring; }, use: function () {
    F.ring = 1; E.save(); checkpoint(9, 0); E.give('ring', '💍', 'Agnes\'s ring');
    E.say([{ who: ME, text: 'Something rattling inside the strings… a ring. Gold. There\'s an engraving. "E. to A. Always."' }], function () {
      setGoal();
      E.wait(0.6, function () {
        [0, 1, 2, 3].forEach(function (i) { S.tone([233, 220, 207, 196][i], 1.2, 'triangle', 0.25, i * 0.32); });
        E.wait(1.6, function () {
          var oldS = G0.state; G0.state = 'script'; ghostAt(10, -3.8); ghost.rotation.y = 0;
          E.sfx.whisper(); flick = 1;
          E.say([{ who: ME, text: 'The piano just played itself. Something in the mirror. Don\'t turn around. Don\'t turn around.' }], function () { E.sfx.whoosh && E.sfx.whoosh(); ghost.visible = false; G0.state = oldS === 'off' ? 'wander' : oldS; var w = farWp(); ghostAt(w[0], w[1]); });
        });
      });
    });
  } });
  // wardrobe scare
  E.interact({ pos: [6.2, 1.2, 3.6], r: 1.8, label: 'Open the wardrobe', when: function () { return F.stage >= 2 && !F.ward; }, use: function () {
    F.ward = 1; E.save();
    E.sfx.slam(); E.tween(0.15, function (k2) { wardDoor.rotation.y = -k2 * 1.8; wardDoor.position.x = 6.5 + k2 * 0.25; wardDoor.position.z = 4.08 - k2 * 0.3; });
    E.flash('rgba(255,255,255,.4)', 200); S.vibrate(60);
    E.say([{ who: ME, text: 'Just coats. Old coats. My heart is going to give up before she does.' }, { who: ME, text: 'There\'s a man\'s jacket here, with a note pinned to it. "Edmund\'s. Burn it. — Father."' }]);
  } });
  // 4. the study desk
  E.interact({ pos: [-12, 0.9, 1.2], r: 1.9, label: 'Open the desk', when: function () { return F.stage >= 2 && !F.letter; }, use: function () {
    if (!E.has('key')) {
      if (!F.deskScare) {
        F.deskScare = 1; E.save(); E.sfx.slam(); E.flash('rgba(160,0,0,.35)', 400); S.vibrate([60, 30, 60]);
        E.say([{ who: 'Agnes', text: 'Not. Yours.', cls: 'ghost' }, { who: ME, text: 'Something slammed it shut on my fingers. Locked. There\'s a tiny keyhole shaped like a flower.' }, { who: ME, text: 'A nursery key, maybe. Through that door to the north.' }]);
      } else E.say([{ who: ME, text: 'Still locked. The key has to be in the nursery.' }]);
      return;
    }
    F.letter = 1; E.take('key'); E.save(); checkpoint(-10, 0); E.give('letter', '✉️', 'Edmund\'s letter');
    E.tween(0.4, function (k2) { drawer.position.z = 1.68 - k2 * 0.3; });
    E.say([{ who: ME, text: 'A letter. Never opened. The wax seal is still whole. It\'s addressed to Agnes, in a man\'s handwriting.' },
      { who: ME, text: 'And underneath, in a different hand: "She must never see this. — Father."' },
      { who: ME, text: 'Her father hid it. She never got it.' }], setGoal);
  } });
  // 5. the nursery
  E.interact({ pos: [-6, 0.8, -13.9], r: 1.8, label: 'Open the chest', when: function () { return F.stage >= 2 && !F.veil; }, use: function () {
    F.veil = 1; E.save(); checkpoint(-10, -9); E.give('veil', '👰', 'Agnes\'s veil'); E.give('key', '🗝️', 'Little flower key', true);
    E.tween(0.5, function (k2) { lid.rotation.x = -k2 * 1.6; });
    veilM.visible = false;
    E.say([{ who: ME, text: 'Her veil. Still white after all these years. And wrapped inside it, a little key shaped like a flower.' }], function () {
      setGoal();
      [0, 1, 2, 3, 4, 5].forEach(function (i) { S.tone([1318, 1174, 1046, 987, 880, 784][i], 0.5, 'sine', 0.15, i * 0.35); });
      E.wait(2.2, function () {
        dolls.forEach(function (d) { var y0 = d.rotation.y; E.tween(0.6, function (k2) { d.rotation.y = y0 + k2 * Math.PI; }); }); E.sfx.creak();
        E.wait(1, function () {
          E.say([{ who: ME, text: 'The dolls. The dolls just turned to look at me.' }], function () {
            ghostAt(-10, -5.6, true); G0.state = 'hunt'; G0.cool = 0; E.sfx.whisper(); S.say('Give. It. Back.', 'ghost'); flick = 1.5;
            E.toast('She\'s at the door! Light OFF 🌑 and stand still!', 4000);
          });
        });
      });
    });
  } });
  // little things that make the house talk
  E.interact({ pos: [-4.4, 2, 2.2], r: 2, label: 'Look at the portrait', marker: false, when: function () { return true; }, use: function () {
    E.say([{ who: ME, text: 'Agnes Halloway. 1871 to 1891. "She waited." She looks so young. Her eyes in the painting are… black. Like someone scratched them out.' }]);
  } });
  E.interact({ pos: [-3.9, 1.5, -3.8], r: 1.6, label: 'Look at the clock', marker: false, when: function () { return true; }, use: function () {
    E.say([{ who: ME, text: 'The clock is stopped at three minutes to nine. And yet I can hear it ticking. Slowly. Like it\'s counting.' }]);
  } });

  // 6. the ballroom
  var ballDone = false;
  E.update(function () {
    if (F.stage === 9 && !ballDone && pl.pos.z < -7.2 && !E.locked) { ballDone = true; finale(); }
  });
  function finale() {
    E.locked = true; G0.state = 'off'; E.music('eerie', 0.05);
    E.place(0, 0, -8, Math.PI);
    ghostAt(0, -13.5); ghost.rotation.y = Math.PI;
    E.camOverride = function (cam) { cam.position.set(1.6, 1.8, -5.6); cam.lookAt(0, 1.6, -14); };
    E.say([
      { who: ME, text: HIS + '!' },
      { who: HIS, text: '…' + HER + '? No. No no no. I told you not to come in. Why do you never listen to me?', v: 'him' },
      { who: ME, text: 'Because you\'re mine, and I don\'t leave things that are mine in haunted mirrors.' },
      { text: 'Agnes turns around. Her neck bends the wrong way first.', v: 'narrator', fn: function () { E.tween(1.2, function (k2) { ghost.rotation.y = Math.PI + k2 * Math.PI; head.rotation.y = Math.sin(k2 * Math.PI) * 1.2; }); E.sfx.creak(); } },
      { who: 'Agnes', text: 'You brought them. My ring. My veil. My words. Give them to me, and you may go. Choose wrong… and you will both wait with me forever.', cls: 'ghost' }
    ], choose);
  }
  function choose() {
    E.choose(HER, 'What do you give Agnes?', ['💍 The ring', '👰 The veil', '✉️ Read her the letter'], function (i) {
      if (i === 0) {
        E.say([{ who: 'Agnes', text: 'A RING IS A PROMISE. HE BROKE HIS.', cls: 'ghost' }], function () { jumpscare(function () { E.say([{ who: ME, text: 'Not the ring. She doesn\'t believe in promises any more. She needs the truth.' }], choose); }); });
      } else if (i === 1) endingVeil(); else endingLetter();
    });
  }
  function endingLetter() {
    E.say([
      { who: ME, text: 'I\'m not giving you anything, Agnes. I\'m giving you something back. Your father hid this. You never read it.' },
      { who: 'Edmund', text: '"My Agnes. The river\'s up and the bridge is gone, but I\'ll ride the long way round. Wait for me. I am coming. I have always been coming. I will be there before nine. Yours, until there is no more yours or mine. Edmund."', v: 'him' },
      { who: 'Agnes', text: 'He… was coming?', v: 'whisper' },
      { who: ME, text: 'They found him in the river three days later. Your father told you he ran away. He never ran away from you. He drowned trying to get to you.' },
      { text: 'The black drains out of her eyes. They\'re brown. Warm. Twenty years old.', v: 'narrator', fn: function () { gm.emissive.setHex(0x8a8070); gm.color.setHex(0xffffff); skin.color.setHex(0xf0d8c8); black.color.setHex(0x5a3a20); E.music('dream'); } },
      { who: 'Agnes', text: 'All this time. I thought nobody came. I made everyone wait so somebody would know what it felt like.', v: 'sweet' },
      { who: 'Agnes', text: 'Take him. And never let him wait for you. Never let him think you aren\'t coming.', v: 'sweet' }
    ], function () {
      var t0 = 0; E.anim(function (dt) { t0 += dt; ghost.position.y += dt * 0.6; gm.opacity = gm2.opacity = Math.max(0, 0.88 - t0 * 0.4); ghost.scale.setScalar(1 + t0 * 0.1); if (t0 > 2.4) { ghost.visible = false; return false; } return true; });
      E.wait(2.4, function () { free('He Was Always Coming', ['Agnes Halloway waited a hundred and thirty years for a man who never stopped running to her. Tonight, someone finally told her.', 'The house has been quiet ever since. People say that on the ninth of June, if you stand in the ballroom at nine o\'clock, you can hear two people laughing.'], 'I waited for you in a haunted house for an hour, and I knew you\'d come. That\'s the thing about you. I\'ve never once had to wonder if you\'re coming. You always come. You always choose me.'); });
    });
  }
  function endingVeil() {
    E.say([
      { who: 'Agnes', text: 'The veil. Yes. Put it on. You\'ll be the bride now. You\'ll wait.', cls: 'ghost' },
      { text: 'The veil floats up and drops over your face. The room goes cold and grey. Your feet won\'t move.', v: 'narrator', fn: function () { F.dark = 1; flick = 2; E.flash('#000', 900); } },
      { who: HIS, text: 'No. No, absolutely not. Not her.', v: 'him' },
      { text: 'He punches the glass from the inside. Once. Twice. Again, and again, until his knuckles split.', v: 'narrator', fn: function () { [0, 0.5, 1].forEach(function (d) { setTimeout(function () { E.sfx.hit(); S.vibrate(80); E.flash('rgba(255,255,255,.4)', 200); }, d * 1000); }); setTimeout(function () { crack.visible = true; }, 1100); } },
      { who: HIS, text: 'You want somebody to wait forever? I\'ll do it. But not her. Never her.', v: 'him' },
      { who: 'Agnes', text: '…He would have said that. Edmund. He would have broken the glass too.', v: 'whisper' }
    ], function () {
      F.dark = 0; var t0 = 0; E.anim(function (dt) { t0 += dt; gm.opacity = gm2.opacity = Math.max(0, 0.88 - t0 * 0.5); if (t0 > 2) { ghost.visible = false; return false; } return true; });
      free('Till Death', ['He broke a cursed mirror with his bare hands to get to you. Agnes let you both go, because for one second you reminded her of something she had forgotten: that some people fight to get to you.', 'She\'s still in that house. Still waiting. (There is another ending. Her letter is still unread.)'], 'You think I\'d let anything keep me from you? Ghosts, glass, gravity? Try me. I\'d break the whole world open with my bare hands if you were on the other side.');
    });
  }
  function free(title, story, line) {
    E.sfx.slam(); E.flash('#fff', 900); crack.visible = true;
    glass.visible = false; trapped.traverse(function (o) { if (o.material) o.material.opacity = 1; });
    E.tween(1.2, function (k2) { trapped.position.z = -16.85 + k2 * 6.4; }, function () { trapped.rotation.y = 0; });
    var t1 = 0; E.anim(function (dt) { t1 += dt; E.animate(trapped, dt, t1 < 1.2 ? 4 : 0, false); return t1 < 1.4; });
    E.music('dream');
    E.camOverride = function (cam) { cam.position.set(1.8, 1.7, -6.4); cam.lookAt(-0.2, 1.3, -9.4); };
    E.wait(1.6, function () {
      E.say([
        { who: HIS, text: 'You came in. I told you not to, and you came in anyway.', v: 'him' },
        { who: ME, text: 'Are you complaining?' },
        { who: HIS, text: 'I\'m saying I sat in that glass for an hour, and I wasn\'t scared of her. I was scared you\'d come. And then you did, and it was the bravest, most reckless thing I\'ve ever seen.', v: 'him' },
        { who: HIS, text: 'Nobody else would have walked into this house for me. Only you. I\'m never letting you forget I said that.', v: 'him' }
      ], function () { E.end({ title: title, story: story, line: line }); });
    });
  }

  /* ---------- start ---------- */
  E.intro({ title: 'Halloway House', sub: 'a ghost story · headphones on, lights off', text: [
    '{his} went into the old Halloway house an hour ago to set up a surprise for you. He stopped answering at 9:14.',
    'His car is outside. The front door is open. Somewhere inside, a phone is ringing.',
    'A bride lives in this house. She hunts the light, and anything that moves. If your heart starts pounding: turn the light off and stand completely still.'
  ], begin: 'Go inside' }, function (fresh) {
    E.start();
    E.ambient(E.sfx.loop('lowpass', 1600, 0.03)); E.ambient(E.sfx.drone(49, 0.03));
    if (fresh || !F.stage) { F.stage = 0; F.light = 1; E.place(0, 0, 3.5, Math.PI); E.save(); E.music('eerie', 0.05); }
    else {
      var c = F.cp || [0, 2]; E.place(c[0], 0, c[1], Math.PI); E.music('eerie', 0.07);
      if (F.ring) { E.give('ring', '💍', 'Agnes\'s ring', true); }
      if (F.veil) { E.give('veil', '👰', 'Agnes\'s veil', true); veilM.visible = false; lid.rotation.x = -1.6; if (!F.letter) E.give('key', '🗝️', 'Little flower key', true); }
      if (F.letter) E.give('letter', '✉️', 'Edmund\'s letter', true);
      if (F.stage >= 2 && F.stage < 9) { G0.state = 'wander'; var w = farWp(); ghostAt(w[0], w[1]); G0.cool = 4; }
      if (F.stage >= 9) { E.uncollide(doorC); chains.visible = false; doorL.visible = doorR.visible = false; }
      phone.visible = false;
    }
    lightBtn(); setGoal();
  });
  window.__haunt = { F: F, G0: G0, ghost: ghost, jumpscare: jumpscare, caught: caught };
})();
