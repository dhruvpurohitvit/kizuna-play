/* Shared low-poly models for the gardens and favourite place (three.js r128). */
window.SM = (function () {
  var T = THREE;
  var V = !!window.PLUS; /* current three.js: rounder shapes, better light */
  var G = {
    sph: new T.SphereGeometry(1, V ? 20 : 16, V ? 14 : 12), sphLo: new T.SphereGeometry(1, V ? 13 : 10, V ? 9 : 8), cyl: new T.CylinderGeometry(1, 1, 1, V ? 14 : 10),
    cone: new T.ConeGeometry(1, 1, V ? 18 : 10), box: new T.BoxGeometry(1, 1, 1), torus: new T.TorusGeometry(1, 0.28, 8, 20),
    hemi: new T.SphereGeometry(1, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), circle: new T.CircleGeometry(1, 24), plane: new T.PlaneGeometry(1, 1)
  };
  G.petal = V ? PLUS.petal : null; G.cup = V ? PLUS.cup : null; G.puff = V ? PLUS.puff : G.sphLo;
  var lowSph = new T.SphereGeometry(1, 7, 5), lowCyl = new T.CylinderGeometry(1, 1, 1, 5);
  var mats = {};
  function M(color, o) {
    o = o || {};
    var k = color + '|' + (o.emissive || '') + '|' + (o.opacity || '') + '|' + (o.side || '') + '|' + (o.map ? o.map.uuid : '') + (o.basic ? 'b' : '');
    if (mats[k]) return mats[k];
    var p = { color: color };
    if (o.emissive) { p.emissive = o.emissive; }
    if (o.opacity) { p.transparent = true; p.opacity = o.opacity; p.depthWrite = o.opacity > 0.9; }
    if (o.side) p.side = o.side;
    if (o.map) p.map = o.map;
    var m = o.basic ? new T.MeshBasicMaterial(p) : new T.MeshLambertMaterial(p);
    if (V && !o.basic) PLUS.skin(m);
    mats[k] = m; return m;
  }
  function P(geo, color, s, pos, rot, parent, o) {
    var m = new T.Mesh(geo, typeof color === 'object' && color.isMaterial ? color : M(color, o));
    if (s != null) { if (typeof s === 'number') m.scale.setScalar(s); else m.scale.set(s[0], s[1], s[2]); }
    if (pos) m.position.set(pos[0], pos[1], pos[2]);
    if (rot) m.rotation.set(rot[0], rot[1], rot[2]);
    if (parent) parent.add(m);
    return m;
  }
  function tex(w, h, draw) { var c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); var t = new T.CanvasTexture(c); t.anisotropy = V ? 4 : 2; if (V) t.colorSpace = T.SRGBColorSpace; return t; }
  var TX = {};
  function stripes(name, bg, fg, n, wav) {
    if (TX[name]) return TX[name];
    return TX[name] = tex(256, 128, function (g, w, h) {
      g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg;
      for (var i = 0; i < n; i++) { var x = (i + 0.5) * w / n; g.beginPath(); g.moveTo(x - 4, 0); for (var y = 0; y <= h; y += 8) g.lineTo(x + Math.sin(y * 0.08 + i) * (wav || 6) - 5, y); for (y = h; y >= 0; y -= 8) g.lineTo(x + Math.sin(y * 0.08 + i) * (wav || 6) + 5 + (i % 2) * 3, y); g.fill(); }
    });
  }
  function spots(name, bg, fg) {
    if (TX[name]) return TX[name];
    return TX[name] = tex(256, 256, function (g, w, h) {
      g.fillStyle = fg; g.fillRect(0, 0, w, h); g.fillStyle = bg;
      for (var y = 0; y < 8; y++) for (var x = 0; x < 8; x++) { g.beginPath(); var cx = x * 32 + 16 + (y % 2) * 12, cy = y * 32 + 16; g.moveTo(cx - 13, cy - 10); g.lineTo(cx + 12, cy - 13); g.lineTo(cx + 14, cy + 9); g.lineTo(cx - 9, cy + 13); g.closePath(); g.fill(); }
    });
  }
  function eyes(parent, r, z, y, x, size) {
    var e = size || r * 0.13;
    P(G.sphLo, 0x1a1a1a, e, [x != null ? x : r * 0.42, y || r * 0.2, z], null, parent);
    P(G.sphLo, 0x1a1a1a, e, [-(x != null ? x : r * 0.42), y || r * 0.2, z], null, parent);
    P(G.sphLo, 0xffffff, e * 0.35, [(x != null ? x : r * 0.42) + e * 0.3, (y || r * 0.2) + e * 0.35, z + e * 0.7], null, parent);
    P(G.sphLo, 0xffffff, e * 0.35, [-(x != null ? x : r * 0.42) + e * 0.3, (y || r * 0.2) + e * 0.35, z + e * 0.7], null, parent);
  }

  /* ---------- generic four-legged animal ---------- */
  function quad(o) {
    var g = new T.Group(), legs = [], body = o.bodyMat || o.body;
    var L = o.leg, by = L + o.bh * 0.75;
    var bodyM = P(G.sph, body, [o.bw, o.bh, o.bl], [0, by, 0], null, g);
    for (var i = 0; i < 4; i++) {
      var lx = (i % 2 ? 1 : -1) * o.bw * 0.58, lz = (i < 2 ? 1 : -1) * o.bl * 0.58;
      var pivot = new T.Group(); pivot.position.set(lx, L + o.bh * 0.25, lz); g.add(pivot);
      P(G.cyl, o.legC || (typeof body === 'object' ? 0x777777 : body), [o.lr, L + o.bh * 0.25, o.lr], [0, -(L + o.bh * 0.25) / 2, 0], null, pivot);
      if (o.hoof) P(G.cyl, o.hoof, [o.lr * 1.05, o.lr * 0.8, o.lr * 1.05], [0, -(L + o.bh * 0.25) + o.lr * 0.3, 0], null, pivot);
      if (V) { var ll = L + o.bh * 0.25, lc = o.legC || (typeof body === 'object' ? 0x777777 : body); P(G.sph, body, [o.lr * 1.5, o.bh * 0.62, o.lr * 2.1], [-lx * 0.12, -o.bh * 0.02, 0], null, pivot); P(G.sph, o.hoof || lc, [o.lr * 1.18, o.lr * 0.62, o.lr * 1.5], [0, -ll + o.lr * 0.5, o.lr * 0.35], null, pivot); }
      legs.push(pivot);
    }
    if (V && (o.neckUp || 0) < 1.5) { /* chest and neck join the head to the body */
      var a0 = new T.Vector3(0, by + o.bh * 0.12, o.bl * 0.55), a1 = new T.Vector3(0, by + (o.neckUp || o.bh * 0.5), o.bl * 0.85 + (o.neckOut || 0)), nm = P(G.sph, body, [Math.max(o.hr * 0.72, o.bw * 0.5), a0.distanceTo(a1) * 0.72 + o.hr * 0.3, Math.max(o.hr * 0.72, o.bh * 0.55)], [0, (a0.y + a1.y) / 2, (a0.z + a1.z) / 2], null, g); nm.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), a1.clone().sub(a0).normalize());
    }
    var head = new T.Group(); head.position.set(0, by + (o.neckUp || o.bh * 0.5), o.bl * 0.85 + (o.neckOut || 0)); g.add(head);
    P(G.sph, o.headC || body, [o.hr * (o.hw || 1), o.hr * (o.hh || 1), o.hr * (o.hl || 1)], [0, 0, 0], null, head);
    if (o.snout) P(G.sph, o.snoutC || o.headC || body, [o.snout[0], o.snout[1], o.snout[2]], [0, -o.hr * 0.25, o.hr * (o.hl || 1) * 0.85], null, head);
    if (o.nose !== false) P(G.sphLo, o.noseC || 0x2a1d1a, o.hr * 0.14, [0, -o.hr * 0.1, o.hr * (o.hl || 1) + (o.snout ? o.snout[2] * 0.75 : 0)], null, head);
    eyes(head, o.hr, o.hr * (o.hl || 1) * 0.78, o.hr * 0.25, o.hr * 0.42, o.eye);
    if (o.ears === 'round') { P(G.sph, o.earC || o.headC || body, [o.hr * 0.3, o.hr * 0.3, o.hr * 0.12], [o.hr * 0.6, o.hr * 0.75, -o.hr * 0.1], null, head); P(G.sph, o.earC || o.headC || body, [o.hr * 0.3, o.hr * 0.3, o.hr * 0.12], [-o.hr * 0.6, o.hr * 0.75, -o.hr * 0.1], null, head); }
    if (o.ears === 'pointy') { P(G.cone, o.earC || o.headC || body, [o.hr * 0.28, o.hr * 0.5, o.hr * 0.15], [o.hr * 0.5, o.hr * 0.9, -o.hr * 0.1], [0, 0, -0.3], head); P(G.cone, o.earC || o.headC || body, [o.hr * 0.28, o.hr * 0.5, o.hr * 0.15], [-o.hr * 0.5, o.hr * 0.9, -o.hr * 0.1], [0, 0, 0.3], head); }
    if (o.ears === 'small') { P(G.sphLo, o.earC || o.headC || body, o.hr * 0.18, [o.hr * 0.55, o.hr * 0.7, -o.hr * 0.3], null, head); P(G.sphLo, o.earC || o.headC || body, o.hr * 0.18, [-o.hr * 0.55, o.hr * 0.7, -o.hr * 0.3], null, head); }
    var tail = new T.Group(); tail.position.set(0, by + o.bh * 0.3, -o.bl * 0.95); g.add(tail);
    if (o.tail === 'thin') { P(G.cyl, o.tailC || body, [0.04 * o.bw * 3, o.bl * 0.7, 0.04 * o.bw * 3], [0, -o.bl * 0.3, -o.bl * 0.1], [0.5, 0, 0], tail); }
    if (o.tail === 'puff') P(G.sph, o.tailC || 0xffffff, o.bw * 0.35, [0, 0, 0], null, tail);
    g.userData.legs = legs; g.userData.head = head; g.userData.tail = tail; g.userData.body = bodyM;
    g.userData.h = by + o.bh + o.hr;
    return g;
  }
  function ringTail(parent, len, r, c1, c2, n) {
    for (var i = 0; i < n; i++) P(G.sph, i % 2 ? c2 : c1, [r * (1 - i * 0.06), r * (1 - i * 0.06), len / n * 0.75], [0, i * 0.03 * len, -i * len / n], null, parent);
  }

  var A = {};
  A.capybara = function () {
    var g = quad({ body: 0x9a6a3c, bw: 0.55, bh: 0.5, bl: 0.85, leg: 0.28, lr: 0.11, legC: 0x7d5530, hr: 0.38, hh: 0.85, hl: 1.35, snout: [0.3, 0.27, 0.26], snoutC: 0x8a5c33, ears: 'small', earC: 0x6b4526, tail: null, neckUp: 0.28, eye: 0.045 });
    g.userData.head.rotation.x = 0.12; return g;
  };
  A.raccoon = function () {
    var g = quad({ body: 0x8c8c8f, bw: 0.42, bh: 0.38, bl: 0.6, leg: 0.24, lr: 0.08, legC: 0x2e2e33, hr: 0.34, hl: 1.05, snout: [0.13, 0.11, 0.2], snoutC: 0xf2f0ea, noseC: 0x111111, ears: 'pointy', earC: 0x5a5a60, neckUp: 0.24, eye: 0.06 });
    var h = g.userData.head;
    P(G.sph, 0xf2f0ea, [0.36, 0.12, 0.3], [0, -0.08, 0.06], null, h); // white cheeks
    P(G.sph, 0x1d1d22, [0.33, 0.1, 0.22], [0, 0.07, 0.16], null, h); // the bandit mask
    eyes(h, 0.34, 0.36, 0.08, 0.13, 0.05);
    P(G.sph, 0xf2f0ea, [0.06, 0.03, 0.04], [0.13, 0.17, 0.3], null, h); P(G.sph, 0xf2f0ea, [0.06, 0.03, 0.04], [-0.13, 0.17, 0.3], null, h);
    var t = g.userData.tail; t.rotation.x = -0.5; ringTail(t, 0.85, 0.14, 0x3a3a3f, 0xb0b0b4, 8);
    return g;
  };
  A.elephant = function () {
    var c = 0x9a9a9e, g = quad({ body: c, bw: 1.1, bh: 1.0, bl: 1.5, leg: 1.1, lr: 0.3, hr: 0.75, hl: 1.0, ears: null, neckUp: 0.6, neckOut: 0.15, tail: 'thin', eye: 0.08, nose: false });
    var h = g.userData.head;
    P(G.sph, 0x8d8d92, [0.08, 0.7, 0.6], [0.7, 0.05, -0.15], [0, 0.4, 0], h); P(G.sph, 0x8d8d92, [0.08, 0.7, 0.6], [-0.7, 0.05, -0.15], [0, -0.4, 0], h);
    var tr = new T.Group(); tr.position.set(0, -0.2, 0.62); h.add(tr); var seg = tr;
    for (var i = 0; i < 6; i++) { var s = new T.Group(); s.position.set(0, i ? -0.22 : 0, 0); s.rotation.x = 0.18; seg.add(s); P(G.cyl, c, [0.17 - i * 0.015, 0.26, 0.17 - i * 0.015], [0, -0.1, 0], null, s); seg = s; }
    g.userData.trunk = tr;
    P(G.cone, 0xfffbe8, [0.07, 0.45, 0.07], [0.28, -0.45, 0.55], [2.2, 0, 0], h); P(G.cone, 0xfffbe8, [0.07, 0.45, 0.07], [-0.28, -0.45, 0.55], [2.2, 0, 0], h);
    return g;
  };
  A.giraffe = function () {
    var sp = spots('giraffe', '#e8b04a', '#8a4f1c');
    var mt = M(0xffffff, { map: sp });
    var g = quad({ body: mt, bw: 0.55, bh: 0.6, bl: 0.95, leg: 1.7, lr: 0.1, legC: 0xe8b04a, hoof: 0x4a3020, hr: 0.28, hl: 1.6, headC: 0xe8b04a, neckUp: 2.3, neckOut: 0.5, ears: 'pointy', earC: 0xe8b04a, tail: 'thin', tailC: 0xc89030, eye: 0.05 });
    var neck = P(G.cyl, mt, [0.18, 2.5, 0.18], [0, 1.7 + 0.45 + 1.1, 0.95], [0.38, 0, 0], g);
    var h = g.userData.head;
    P(G.cyl, 0x8a4f1c, [0.04, 0.25, 0.04], [0.1, 0.33, -0.1], null, h); P(G.cyl, 0x8a4f1c, [0.04, 0.25, 0.04], [-0.1, 0.33, -0.1], null, h);
    P(G.sphLo, 0x5a3010, 0.06, [0.1, 0.47, -0.1], null, h); P(G.sphLo, 0x5a3010, 0.06, [-0.1, 0.47, -0.1], null, h);
    g.userData.h = 4.6; return g;
  };
  A.lion = function () {
    var g = quad({ body: 0xd9a352, bw: 0.6, bh: 0.55, bl: 1.0, leg: 0.6, lr: 0.14, hr: 0.38, hl: 1.1, snout: [0.2, 0.15, 0.18], snoutC: 0xf0d090, ears: 'round', tail: 'thin', neckUp: 0.4, eye: 0.06 });
    P(G.sph, 0x9a5a1e, [0.62, 0.62, 0.42], [0, 0.02, -0.12], null, g.userData.head);
    P(G.sph, 0x7a4416, 0.12, [0, -0.62, -0.08], null, g.userData.tail);
    return g;
  };
  A.tiger = function () {
    var mt = M(0xffffff, { map: stripes('tiger', '#ef8a2a', '#1e1410', 10, 5) });
    var g = quad({ body: mt, bw: 0.55, bh: 0.5, bl: 1.05, leg: 0.6, lr: 0.13, legC: 0xef8a2a, hr: 0.36, hl: 1.05, headC: 0xef8a2a, snout: [0.2, 0.14, 0.17], snoutC: 0xfbefe0, ears: 'round', tail: 'thin', tailC: 0xef8a2a, neckUp: 0.35, eye: 0.06 });
    P(G.box, 0x1e1410, [0.05, 0.03, 0.2], [0, 0.32, 0.1], null, g.userData.head);
    return g;
  };
  A.zebra = function () {
    var mt = M(0xffffff, { map: stripes('zebra', '#f6f6f2', '#181818', 12, 4) });
    var g = quad({ body: mt, bw: 0.5, bh: 0.55, bl: 1.0, leg: 0.9, lr: 0.1, legC: 0xeeeeee, hoof: 0x222222, hr: 0.27, hl: 1.8, headC: 0xf0f0ec, ears: 'pointy', neckUp: 0.85, neckOut: 0.2, tail: 'thin', tailC: 0x222222, eye: 0.05 });
    P(G.cyl, mt, [0.2, 1.0, 0.2], [0, 1.55, 0.9], [0.6, 0, 0], g);
    P(G.box, 0x181818, [0.06, 0.2, 0.9], [0, 1.75, 0.85], [0.6, 0, 0], g);
    P(G.sph, 0x222222, [0.16, 0.14, 0.16], [0, -0.05, 0.43], null, g.userData.head);
    return g;
  };
  A.redpanda = function () {
    var g = quad({ body: 0xc4502a, bw: 0.36, bh: 0.32, bl: 0.55, leg: 0.22, lr: 0.08, legC: 0x2b1a14, hr: 0.3, hl: 0.95, snout: [0.12, 0.1, 0.12], snoutC: 0xf5efe5, ears: 'pointy', earC: 0xf5efe5, neckUp: 0.2, eye: 0.05 });
    var h = g.userData.head; P(G.sph, 0xf5efe5, [0.1, 0.07, 0.04], [0.15, 0.13, 0.26], null, h); P(G.sph, 0xf5efe5, [0.1, 0.07, 0.04], [-0.15, 0.13, 0.26], null, h);
    var t = g.userData.tail; t.rotation.x = -0.3; ringTail(t, 0.8, 0.16, 0xc4502a, 0x7a2e16, 8);
    return g;
  };
  A.panda = function () {
    var g = quad({ body: 0xf4f2ec, bw: 0.7, bh: 0.62, bl: 0.85, leg: 0.35, lr: 0.2, legC: 0x1a1a1a, hr: 0.48, hl: 0.95, snout: [0.2, 0.15, 0.15], snoutC: 0xf4f2ec, ears: 'round', earC: 0x1a1a1a, neckUp: 0.4, eye: 0.06 });
    var h = g.userData.head; P(G.sph, 0x1a1a1a, [0.14, 0.18, 0.06], [0.18, 0.08, 0.4], [0, 0, 0.5], h); P(G.sph, 0x1a1a1a, [0.14, 0.18, 0.06], [-0.18, 0.08, 0.4], [0, 0, -0.5], h);
    eyes(h, 0.48, 0.46, 0.1, 0.18, 0.04);
    P(G.cyl, 0x1a1a1a, [0.72, 0.35, 0.7], [0, 0.35 + 0.47, 0.3], [Math.PI / 2, 0, 0], g);
    return g;
  };
  A.koala = function () {
    var g = new T.Group(), c = 0x9c9ca4;
    P(G.sph, c, [0.42, 0.5, 0.38], [0, 0.5, 0], null, g); P(G.sph, 0xe6e6ea, [0.28, 0.36, 0.2], [0, 0.48, 0.22], null, g);
    var h = new T.Group(); h.position.set(0, 1.12, 0.05); g.add(h); P(G.sph, c, [0.38, 0.33, 0.33], null, null, h);
    P(G.sph, 0xc8c8ce, [0.24, 0.24, 0.1], [0.38, 0.12, -0.02], null, h); P(G.sph, 0xc8c8ce, [0.24, 0.24, 0.1], [-0.38, 0.12, -0.02], null, h);
    P(G.sph, 0xf2f2f4, [0.15, 0.15, 0.05], [0.38, 0.12, 0.04], null, h); P(G.sph, 0xf2f2f4, [0.15, 0.15, 0.05], [-0.38, 0.12, 0.04], null, h);
    P(G.sph, 0x222226, [0.1, 0.13, 0.09], [0, -0.04, 0.32], null, h); eyes(h, 0.38, 0.27, 0.07, 0.16, 0.04);
    [[0.32, 0.55], [-0.32, 0.55], [0.22, 0.12], [-0.22, 0.12]].forEach(function (a) { P(G.sph, c, [0.12, 0.2, 0.12], [a[0], a[1], 0.18], null, g); });
    g.userData.head = h; g.userData.h = 1.5; return g;
  };
  A.flamingo = function () {
    var g = new T.Group(), c = 0xff8fb0;
    P(G.sph, c, [0.32, 0.26, 0.48], [0, 1.25, 0], [-0.15, 0, 0], g);
    P(G.cone, 0xff6f96, [0.18, 0.4, 0.1], [0, 1.3, -0.5], [-1.9, 0, 0], g);
    P(G.cyl, 0xe0607f, [0.025, 1.1, 0.025], [0.08, 0.55, 0], null, g); P(G.cyl, 0xe0607f, [0.025, 0.6, 0.025], [-0.08, 0.85, 0.12], [0.7, 0, 0], g);
    var pts = [], i; for (i = 0; i <= 10; i++) { var t = i / 10; pts.push(new T.Vector3(0, 1.35 + t * 0.95, 0.3 + Math.sin(t * Math.PI * 1.3) * 0.25)); }
    var neck = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 16, 0.055, 6), M(c)); g.add(neck);
    var h = new T.Group(); h.position.set(0, 2.32, 0.1); g.add(h); P(G.sph, c, 0.12, null, null, h);
    P(G.cone, 0x222222, [0.05, 0.22, 0.05], [0, -0.07, 0.17], [2.0, 0, 0], h); P(G.cone, 0xfff0e0, [0.055, 0.12, 0.055], [0, -0.01, 0.12], [1.8, 0, 0], h);
    eyes(h, 0.12, 0.09, 0.04, 0.07, 0.022);
    g.userData.head = h; g.userData.h = 2.5; return g;
  };
  A.peacock = function () {
    var g = new T.Group();
    P(G.sph, 0x1f5fbf, [0.25, 0.28, 0.4], [0, 0.65, 0], null, g);
    P(G.cyl, 0x1f5fbf, [0.07, 0.45, 0.07], [0, 1.0, 0.22], [0.3, 0, 0], g);
    var h = new T.Group(); h.position.set(0, 1.25, 0.3); g.add(h); P(G.sph, 0x1f5fbf, 0.11, null, null, h);
    P(G.cone, 0xd8c070, [0.03, 0.12, 0.03], [0, -0.02, 0.13], [1.7, 0, 0], h); eyes(h, 0.11, 0.08, 0.03, 0.06, 0.02);
    for (i = 0; i < 4; i++) P(G.sphLo, 0x2a7ad8, 0.025, [0, 0.13 + i * 0.03, -0.02 + i * 0.01], null, h);
    var fan = new T.Group(); fan.position.set(0, 0.7, -0.3); fan.rotation.x = -0.25; g.add(fan);
    for (var i = 0; i < 17; i++) {
      var a = -1.35 + i / 16 * 2.7; var f = new T.Group(); f.rotation.z = a; fan.add(f);
      P(G.sph, 0x2f8a4a, [0.09, 0.75, 0.02], [0, 0.75, 0], null, f);
      P(G.sphLo, 0x1a3fa8, [0.08, 0.09, 0.03], [0, 1.35, 0.01], null, f); P(G.sphLo, 0xf0c030, [0.04, 0.05, 0.035], [0, 1.35, 0.02], null, f);
    }
    P(G.cyl, 0x8a7a50, [0.025, 0.45, 0.025], [0.08, 0.25, 0], null, g); P(G.cyl, 0x8a7a50, [0.025, 0.45, 0.025], [-0.08, 0.25, 0], null, g);
    g.userData.head = h; g.userData.tail = fan; g.userData.h = 2.1; return g;
  };
  A.hippo = function () {
    var c = 0x8f7a8e, g = quad({ body: c, bw: 0.95, bh: 0.75, bl: 1.4, leg: 0.35, lr: 0.25, hr: 0.6, hw: 1.0, hl: 1.05, snout: [0.55, 0.42, 0.45], snoutC: 0xa88fa5, ears: 'small', neckUp: 0.2, tail: 'thin', eye: 0.07 });
    P(G.sphLo, 0x5a4a5a, 0.06, [0.18, 0.0, 1.2], null, g.userData.head); P(G.sphLo, 0x5a4a5a, 0.06, [-0.18, 0.0, 1.2], null, g.userData.head);
    return g;
  };
  A.rabbit = function () {
    var g = new T.Group(), c = 0xf3ede2;
    P(G.sph, c, [0.3, 0.3, 0.38], [0, 0.3, 0], null, g);
    var h = new T.Group(); h.position.set(0, 0.6, 0.25); g.add(h); P(G.sph, c, [0.22, 0.2, 0.22], null, null, h);
    P(G.sph, c, [0.07, 0.3, 0.04], [0.09, 0.42, -0.05], [-0.15, 0, -0.12], h); P(G.sph, c, [0.07, 0.3, 0.04], [-0.09, 0.42, -0.05], [-0.15, 0, 0.12], h);
    P(G.sph, 0xffb6c8, [0.04, 0.22, 0.02], [0.09, 0.42, -0.02], [-0.15, 0, -0.12], h); P(G.sph, 0xffb6c8, [0.04, 0.22, 0.02], [-0.09, 0.42, -0.02], [-0.15, 0, 0.12], h);
    P(G.sphLo, 0xff8fa8, 0.035, [0, -0.02, 0.21], null, h); eyes(h, 0.2, 0.17, 0.05, 0.1, 0.03);
    P(G.sph, 0xffffff, 0.1, [0, 0.33, -0.38], null, g);
    P(G.sph, c, [0.09, 0.06, 0.18], [0.14, 0.05, 0.1], null, g); P(G.sph, c, [0.09, 0.06, 0.18], [-0.14, 0.05, 0.1], null, g);
    g.userData.head = h; g.userData.h = 1.0; return g;
  };
  A.hedgehog = function () {
    var g = new T.Group();
    P(G.sph, 0x6a4a30, [0.38, 0.3, 0.45], [0, 0.3, 0], null, g);
    for (var i = 0; i < 60; i++) {
      var u = Math.random() * Math.PI * 2, v = Math.random() * 1.2;
      var d = new T.Vector3(Math.sin(v) * Math.cos(u), Math.cos(v), Math.sin(v) * Math.sin(u) - 0.2).normalize();
      if (d.z > 0.55) continue;
      var s = P(G.cone, i % 3 ? 0x4a3220 : 0xd8c8a8, [0.04, 0.24, 0.04], [d.x * 0.36, 0.3 + d.y * 0.28, d.z * 0.42], null, g);
      s.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d);
    }
    var h = new T.Group(); h.position.set(0, 0.24, 0.42); g.add(h); P(G.cone, 0xe0c8a0, [0.16, 0.32, 0.16], [0, 0, 0.05], [Math.PI / 2, 0, 0], h);
    P(G.sphLo, 0x1a1a1a, 0.045, [0, 0, 0.22], null, h); eyes(h, 0.14, 0.02, 0.06, 0.08, 0.025);
    g.userData.head = h; g.userData.h = 0.8; return g;
  };
  A.penguin = function (o) {
    o = o || {};
    var g = new T.Group();
    P(G.sph, 0x1d2228, [0.42, 0.6, 0.38], [0, 0.65, 0], null, g);
    P(G.sph, 0xfaf8f0, [0.32, 0.5, 0.2], [0, 0.6, 0.2], null, g);
    var h = new T.Group(); h.position.set(0, 1.3, 0.02); g.add(h);
    P(G.sph, 0x1d2228, 0.3, null, null, h);
    P(G.sph, 0xfaf8f0, [0.08, 0.06, 0.04], [0.15, 0.08, 0.24], null, h); P(G.sph, 0xfaf8f0, [0.08, 0.06, 0.04], [-0.15, 0.08, 0.24], null, h);
    P(G.cone, 0xff8a2a, [0.07, 0.2, 0.07], [0, -0.04, 0.32], [Math.PI / 2, 0, 0], h);
    eyes(h, 0.3, 0.26, 0.08, 0.13, 0.035);
    P(G.sph, 0xff7a9a, [0.05, 0.03, 0.02], [0.18, -0.04, 0.25], null, h, { opacity: 0.7 }); P(G.sph, 0xff7a9a, [0.05, 0.03, 0.02], [-0.18, -0.04, 0.25], null, h, { opacity: 0.7 });
    var wl = new T.Group(); wl.position.set(0.4, 0.95, 0); g.add(wl); P(G.sph, 0x1d2228, [0.08, 0.38, 0.2], [0.03, -0.3, 0], null, wl);
    var wr = new T.Group(); wr.position.set(-0.4, 0.95, 0); g.add(wr); P(G.sph, 0x1d2228, [0.08, 0.38, 0.2], [-0.03, -0.3, 0], null, wr);
    P(G.sph, 0xff8a2a, [0.12, 0.04, 0.18], [0.15, 0.04, 0.12], null, g); P(G.sph, 0xff8a2a, [0.12, 0.04, 0.18], [-0.15, 0.04, 0.12], null, g);
    if (o.scarf) { P(G.torus, 0x5f6a2c, [0.32, 0.32, 0.5], [0, 1.08, 0], [Math.PI / 2, 0, 0], g); P(G.box, 0x5f6a2c, [0.12, 0.4, 0.05], [0.15, 0.85, 0.3], [0.1, 0, 0.2], g); }
    if (o.sunflower) {
      var f = SM.sunflowerSmall(0.5); f.position.set(-0.5, 0.55, 0.25); f.rotation.set(0.3, 0.4, 0.2); g.add(f); wr.rotation.x = -0.9;
    }
    if (o.bow) { P(G.sph, 0xff6f96, [0.1, 0.07, 0.05], [0.12, 0.3, 0], [0, 0, 0.5], h); P(G.sph, 0xff6f96, [0.1, 0.07, 0.05], [0.28, 0.3, 0], [0, 0, -0.5], h); }
    g.userData.head = h; g.userData.wings = [wl, wr]; g.userData.h = 1.7; return g;
  };

  /* ---------- sea life ---------- */
  var S2 = {};
  S2.fish = function (c1, c2, o) {
    o = o || {};
    var g = new T.Group(), body = new T.Group(); g.add(body);
    var b = P(G.sph, o.map ? M(0xffffff, { map: o.map }) : c1, [o.w || 0.12, o.h || 0.3, o.l || 0.45], null, null, body);
    var tail = new T.Group(); tail.position.set(0, 0, -(o.l || 0.45) * 0.9); body.add(tail);
    P(G.cone, c2 || c1, [0.02, 0.3, (o.h || 0.3) * 0.9], [0, 0, -0.12], [Math.PI / 2, 0, 0], tail).scale.set(0.03, 0.25, o.h || 0.3);
    P(G.cone, c2 || c1, [0.02, 0.3, 0.25], [0, (o.h || 0.3) * 0.8, -0.05], [0, 0, 0], body).scale.set(0.02, 0.22, 0.25);
    eyes(body, o.h || 0.3, (o.l || 0.45) * 0.62, (o.h || 0.3) * 0.25, (o.w || 0.12) * 0.75, 0.04);
    g.userData.tail = tail; g.userData.h = (o.h || 0.3) * 2; return g;
  };
  S2.clownfish = function () { return S2.fish(0xff7a1a, 0xff7a1a, { map: stripes('clown', '#ff7a1a', '#ffffff', 3, 2), w: 0.11, h: 0.17, l: 0.3 }); };
  S2.bluetang = function () { var f = S2.fish(0x2a5ad8, 0xffd23c, { w: 0.08, h: 0.3, l: 0.38 }); return f; };
  S2.angelfish = function () {
    var f = S2.fish(0xffd23c, 0x2a5ad8, { map: stripes('angel', '#f5d23a', '#2a4ab8', 4, 3), w: 0.06, h: 0.45, l: 0.32 });
    P(G.cone, 0xf5d23a, [0.02, 0.5, 0.2], [0, -0.42, -0.05], [Math.PI, 0, 0], f.children[0]).scale.set(0.02, 0.4, 0.2);
    return f;
  };
  S2.puffer = function () {
    var g = new T.Group(), b = new T.Group(); g.add(b);
    P(G.sph, 0xe8d27a, 0.38, null, null, b); P(G.sph, 0xfaf3d8, [0.32, 0.25, 0.32], [0, -0.14, 0.04], null, b);
    for (var i = 0; i < 40; i++) { var d = new T.Vector3().randomDirection ? new T.Vector3().randomDirection() : new T.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize(); var s = P(G.cone, 0xb8a050, [0.025, 0.12, 0.025], [d.x * 0.38, d.y * 0.38, d.z * 0.38], null, b); s.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d); }
    eyes(b, 0.38, 0.32, 0.12, 0.17, 0.06);
    g.userData.puff = b; g.userData.h = 0.8; return g;
  };
  S2.seahorse = function () {
    var g = new T.Group(), c = 0xf5a030, pts = [];
    for (var i = 0; i <= 14; i++) { var t = i / 14; pts.push(new T.Vector3(0, 1.0 - t * 1.2, Math.sin(t * 3.2) * 0.18 - (t > 0.7 ? (t - 0.7) * 1.2 : 0))); }
    var tube = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 30, 0.09, 8), M(c)); g.add(tube);
    var spiral = []; for (i = 0; i < 12; i++) { var a = i / 12 * 5; spiral.push(new T.Vector3(0, -0.25 - Math.sin(a) * 0.08 * (1 - i / 12), -0.35 + Math.cos(a) * 0.1 * (1 - i / 12))); }
    g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.slice(-1).concat(spiral)), 20, 0.045, 6), M(c)));
    var h = new T.Group(); h.position.set(0, 1.05, 0.05); g.add(h); P(G.sph, c, [0.1, 0.12, 0.13], null, null, h);
    P(G.cyl, c, [0.04, 0.25, 0.04], [0, -0.04, 0.18], [Math.PI / 2 + 0.3, 0, 0], h); eyes(h, 0.12, 0.08, 0.04, 0.08, 0.025);
    P(G.sph, 0xffd23c, [0.02, 0.12, 0.08], [0, 0.6, -0.12], null, g);
    g.userData.h = 1.4; return g;
  };
  S2.turtle = function () {
    var g = new T.Group();
    var shell = P(G.hemi, 0x5a7a2a, [0.8, 0.4, 1.0], [0, 0, 0], null, g);
    P(G.circle, 0xc8b070, [0.78, 0.98, 1], [0, 0.0, 0], [Math.PI / 2, 0, 0], g);
    for (var i = 0; i < 7; i++) { var a = i / 7 * Math.PI * 2; P(G.sphLo, 0x4a6620, [0.22, 0.08, 0.22], [Math.cos(a) * 0.45, 0.32, Math.sin(a) * 0.55], null, g); }
    P(G.sphLo, 0x6a8a3a, [0.24, 0.12, 0.3], [0, 0.32, 0], null, g);
    var h = new T.Group(); h.position.set(0, 0.05, 1.1); g.add(h); P(G.sph, 0x9ab060, [0.24, 0.2, 0.3], null, null, h); eyes(h, 0.24, 0.2, 0.06, 0.13, 0.04);
    var fl = [];
    [[0.75, 0.6, 1], [-0.75, 0.6, -1], [0.55, -0.7, 1], [-0.55, -0.7, -1]].forEach(function (a, k) {
      var p = new T.Group(); p.position.set(a[0], 0, a[1]); g.add(p); P(G.sph, 0x9ab060, [k < 2 ? 0.55 : 0.3, 0.06, 0.2], [a[2] * (k < 2 ? 0.45 : 0.25), 0, 0], null, p); fl.push(p);
    });
    g.userData.fl = fl; g.userData.h = 0.8; return g;
  };
  S2.jelly = function () {
    var g = new T.Group();
    P(G.hemi, 0xff9ad8, [0.6, 0.5, 0.6], null, null, g, { opacity: 0.6, emissive: 0x552040 });
    P(G.hemi, 0xffd0f0, [0.35, 0.3, 0.35], [0, 0.02, 0], null, g, { opacity: 0.7, emissive: 0x442038 });
    var ts = [];
    for (var i = 0; i < 8; i++) {
      var a = i / 8 * Math.PI * 2, pts = [];
      for (var k = 0; k <= 8; k++) pts.push(new T.Vector3(Math.cos(a) * 0.4, -k * 0.18, Math.sin(a) * 0.4));
      var tb = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 10, 0.02, 4), M(0xffb0e0, { opacity: 0.7, emissive: 0x442038 })); g.add(tb); ts.push(tb);
    }
    g.userData.ts = ts; g.userData.h = 1.6; return g;
  };
  S2.octopus = function () {
    var g = new T.Group(), c = 0xd8604a;
    P(G.sph, c, [0.5, 0.6, 0.5], [0, 0.75, -0.1], [-0.3, 0, 0], g);
    eyes(g, 0.5, 0.42, 0.55, 0.2, 0.08);
    var arms = [];
    for (var i = 0; i < 8; i++) {
      var a = i / 8 * Math.PI * 2, pts = [];
      for (var k = 0; k <= 8; k++) { var t = k / 8; pts.push(new T.Vector3(Math.cos(a) * (0.3 + t * 0.9), 0.35 - t * 0.3 + Math.sin(t * 3) * 0.12, Math.sin(a) * (0.3 + t * 0.9))); }
      var arm = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 12, 0.07, 6), M(c)); g.add(arm); arms.push(arm);
    }
    g.userData.arms = arms; g.userData.h = 1.4; return g;
  };
  S2.shark = function () {
    var g = new T.Group(), b = new T.Group(); g.add(b);
    P(G.sph, 0x7a8a98, [0.45, 0.5, 1.9], null, null, b); P(G.sph, 0xe8eef2, [0.36, 0.28, 1.6], [0, -0.22, 0.05], null, b);
    P(G.cone, 0x6a7a88, [0.05, 0.7, 0.45], [0, 0.6, 0.1], [-0.3, 0, 0], b).scale.set(0.05, 0.7, 0.45);
    P(G.cone, 0x6a7a88, [0.05, 0.6, 0.35], [0.5, -0.3, 0.4], [0.4, 0, -1.9], b).scale.set(0.05, 0.6, 0.3);
    P(G.cone, 0x6a7a88, [0.05, 0.6, 0.35], [-0.5, -0.3, 0.4], [0.4, 0, 1.9], b).scale.set(0.05, 0.6, 0.3);
    var tail = new T.Group(); tail.position.set(0, 0.05, -1.75); b.add(tail);
    P(G.cone, 0x6a7a88, [0.05, 0.9, 0.35], [0, 0.35, -0.15], [-0.6, 0, 0], tail).scale.set(0.05, 0.8, 0.3);
    P(G.cone, 0x6a7a88, [0.05, 0.5, 0.3], [0, -0.25, -0.1], [-2.5, 0, 0], tail).scale.set(0.05, 0.5, 0.25);
    eyes(b, 0.5, 1.45, 0.12, 0.3, 0.05);
    g.userData.tail = tail; g.userData.h = 1.4; return g;
  };
  S2.whale = function () {
    var g = new T.Group(), b = new T.Group(); g.add(b);
    P(G.sph, 0x4a6a9a, [1.8, 1.5, 6.5], null, null, b); P(G.sph, 0xb8c8d8, [1.4, 0.9, 5.2], [0, -0.75, 0.6], null, b);
    P(G.sph, 0x3f5d8a, [0.25, 1.4, 0.7], [1.7, -0.5, 1.8], [0, 0, -1.1], b); P(G.sph, 0x3f5d8a, [0.25, 1.4, 0.7], [-1.7, -0.5, 1.8], [0, 0, 1.1], b);
    var tail = new T.Group(); tail.position.set(0, 0, -6.2); b.add(tail);
    P(G.sph, 0x3f5d8a, [2.4, 0.15, 0.9], [0, 0, -0.6], null, tail);
    eyes(b, 1.5, 4.2, -0.2, 1.4, 0.15);
    g.userData.tail = tail; g.userData.h = 4; return g;
  };
  S2.dolphin = function () {
    var g = new T.Group(), b = new T.Group(); g.add(b);
    P(G.sph, 0x8aa0b8, [0.35, 0.4, 1.3], null, null, b); P(G.sph, 0xe8f0f6, [0.28, 0.22, 1.1], [0, -0.18, 0.1], null, b);
    P(G.cyl, 0x8aa0b8, [0.08, 0.4, 0.08], [0, -0.05, 1.4], [Math.PI / 2, 0, 0], b);
    P(G.cone, 0x7a90a8, [0.05, 0.45, 0.3], [0, 0.45, -0.1], [-0.5, 0, 0], b).scale.set(0.05, 0.45, 0.3);
    var tail = new T.Group(); tail.position.set(0, 0, -1.25); b.add(tail); P(G.sph, 0x7a90a8, [0.55, 0.05, 0.22], [0, 0, -0.15], null, tail);
    eyes(b, 0.4, 0.95, 0.1, 0.26, 0.04);
    g.userData.tail = tail; g.userData.h = 1; return g;
  };
  S2.manta = function () {
    var g = new T.Group(), b = new T.Group(); g.add(b);
    var shape = new T.Shape(); shape.moveTo(0, 1.0); shape.quadraticCurveTo(1.0, 0.6, 2.2, -0.2); shape.quadraticCurveTo(0.8, -0.3, 0, -0.9); shape.quadraticCurveTo(-0.8, -0.3, -2.2, -0.2); shape.quadraticCurveTo(-1.0, 0.6, 0, 1.0);
    var w = new T.Mesh(new T.ShapeGeometry(shape, 12), M(0x2a3440, { side: T.DoubleSide })); w.rotation.x = -Math.PI / 2; b.add(w);
    var u = new T.Mesh(new T.ShapeGeometry(shape, 12), M(0xe8eef2, { side: T.DoubleSide })); u.rotation.x = -Math.PI / 2; u.position.y = -0.04; u.scale.setScalar(0.85); b.add(u);
    P(G.sph, 0x2a3440, [0.5, 0.18, 0.8], [0, 0, 0], null, b);
    P(G.cyl, 0x2a3440, [0.03, 1.3, 0.03], [0, 0, -1.4], [Math.PI / 2, 0, 0], b);
    P(G.sph, 0x2a3440, [0.1, 0.06, 0.3], [0.3, 0, 1.0], null, b); P(G.sph, 0x2a3440, [0.1, 0.06, 0.3], [-0.3, 0, 1.0], null, b);
    g.userData.wing = w; g.userData.under = u; g.userData.h = 0.6; return g;
  };
  S2.otter = function () {
    var g = new T.Group(), c = 0x7a5232;
    P(G.sph, c, [0.32, 0.25, 0.8], [0, 0, 0], null, g); P(G.sph, 0xd8c0a0, [0.25, 0.1, 0.55], [0, 0.18, 0.05], null, g);
    var h = new T.Group(); h.position.set(0, 0.15, 0.85); g.add(h); P(G.sph, 0xc8a888, [0.27, 0.24, 0.25], null, null, h);
    P(G.sphLo, 0x1a1a1a, 0.05, [0, 0.12, 0.22], null, h); eyes(h, 0.25, 0.15, 0.2, 0.12, 0.035);
    h.rotation.x = -1.0;
    P(G.sph, c, [0.08, 0.08, 0.2], [0.12, 0.25, 0.55], [-0.6, 0, 0], g); P(G.sph, c, [0.08, 0.08, 0.2], [-0.12, 0.25, 0.55], [-0.6, 0, 0], g);
    P(G.sph, 0xc8a878, [0.1, 0.08, 0.1], [0, 0.32, 0.45], null, g); // a little shell on the tummy
    g.userData.h = 0.6; return g;
  };
  S2.crab = function () {
    var g = new T.Group(), c = 0xe04a2a;
    P(G.sph, c, [0.45, 0.2, 0.35], [0, 0.3, 0], null, g);
    for (var i = 0; i < 6; i++) { var s = i < 3 ? 1 : -1, z = (i % 3 - 1) * 0.15; P(G.cyl, c, [0.03, 0.4, 0.03], [s * 0.5, 0.15, z], [0, 0, s * 0.9], g); }
    var cl = [];
    [1, -1].forEach(function (s) { var a = new T.Group(); a.position.set(s * 0.35, 0.35, 0.25); g.add(a); P(G.cyl, c, [0.04, 0.3, 0.04], [s * 0.08, 0, 0.1], [0.9, 0, s * 0.5], a); P(G.sph, c, [0.12, 0.08, 0.14], [s * 0.15, 0.1, 0.25], null, a); cl.push(a); });
    P(G.cyl, c, [0.02, 0.15, 0.02], [0.1, 0.48, 0.2], null, g); P(G.cyl, c, [0.02, 0.15, 0.02], [-0.1, 0.48, 0.2], null, g);
    P(G.sphLo, 0x111111, 0.04, [0.1, 0.56, 0.2], null, g); P(G.sphLo, 0x111111, 0.04, [-0.1, 0.56, 0.2], null, g);
    g.userData.claws = cl; g.userData.h = 0.6; return g;
  };
  S2.seal = function () {
    var g = new T.Group(), c = 0x8a8a90;
    P(G.sph, c, [0.45, 0.4, 1.0], [0, 0.35, 0], [-0.2, 0, 0], g);
    var h = new T.Group(); h.position.set(0, 0.85, 0.75); g.add(h); P(G.sph, c, [0.3, 0.28, 0.32], null, null, h);
    P(G.sph, 0xa8a8b0, [0.15, 0.12, 0.12], [0, -0.06, 0.25], null, h); P(G.sphLo, 0x1a1a1a, 0.05, [0, 0, 0.36], null, h); eyes(h, 0.3, 0.22, 0.08, 0.13, 0.05);
    P(G.sph, c, [0.08, 0.3, 0.15], [0.4, 0.2, 0.3], [0, 0, 0.6], g); P(G.sph, c, [0.08, 0.3, 0.15], [-0.4, 0.2, 0.3], [0, 0, -0.6], g);
    P(G.sph, c, [0.35, 0.05, 0.2], [0, 0.1, -1.0], null, g);
    g.userData.head = h; g.userData.h = 1.2; return g;
  };

  /* ---------- flowers ---------- */
  var F = {};
  function stem(g, h, c) { P(G.cyl, c || 0x4f7a2a, [0.035, h, 0.035], [0, h / 2, 0], null, g); }
  function leaf(g, y, a, s, c) { var l = P(G.sph, c || 0x5f8a2a, [0.25 * s, 0.03, 0.1 * s], [Math.cos(a) * 0.2 * s, y, Math.sin(a) * 0.2 * s], [0, -a, 0.4], g); return l; }
  function ring(g, n, petalS, r, y, color, tilt, off, o) {
    for (var i = 0; i < n; i++) {
      var a = i / n * Math.PI * 2 + (off || 0), p = new T.Group(); p.rotation.y = a; p.position.y = y; g.add(p);
      P(V && petalS[1] <= 0.03 ? G.petal : V && petalS[2] <= 0.06 ? G.cup : G.sph, color, V && petalS[1] <= 0.03 ? [petalS[0] * 1.2, petalS[1] * 0.9, petalS[2] * 1.08] : petalS, [0, 0, r], [tilt || 0, V ? Math.sin(i * 7.3) * 0.07 : 0, 0], p, o);
    }
  }
  function head(g, y, faceUp) { var h = new T.Group(); h.position.y = y; if (faceUp != null) h.rotation.x = Math.abs(faceUp); /* towards whoever is looking */ g.add(h); return h; }
  F.sunflower = function (s) {
    s = s || 1; var g = new T.Group(); stem(g, 2.2 * s); leaf(g, 0.8 * s, 0, 2 * s, 0x6a9a30); leaf(g, 1.3 * s, Math.PI, 2 * s, 0x6a9a30);
    var h = head(g, 2.2 * s, -1.25); h.scale.setScalar(s);
    ring(h, 16, [0.12, 0.03, 0.34], 0.5, 0, 0xf2b400, -0.15, 0.2);
    ring(h, 16, [0.12, 0.03, 0.32], 0.48, 0.02, 0xffd23c, -0.1);
    P(G.cyl, 0x5a3a12, [0.3, 0.08, 0.3], [0, 0.04, 0], null, h); P(G.sph, 0x7a4e18, [0.26, 0.06, 0.26], [0, 0.08, 0], null, h);
    if (V) for (var i = 0; i < 90; i++) { var sr = 0.285 * Math.sqrt(i / 90), sa = i * 2.39996; P(lowSph, i < 26 ? 0x8a9a3a : i % 3 ? 0x4a2c10 : 0xc88a28, [0.017, 0.03, 0.017], [Math.cos(sa) * sr, 0.1 + 0.045 * (1 - sr * sr * 11), Math.sin(sa) * sr], null, h); }
    g.userData.h = 2.6 * s; return g;
  };
  var SM_sunSmall = function (s) {
    var g = new T.Group(); P(G.cyl, 0x4f7a2a, [0.02 * s / 0.5, 0.6 * s / 0.5, 0.02 * s / 0.5], [0, -0.3 * s / 0.5, 0], null, g);
    var h = head(g, 0, Math.PI / 2); h.scale.setScalar(s * 0.7);
    ring(h, 12, [0.12, 0.03, 0.3], 0.42, 0, 0xffd23c, -0.1); P(G.cyl, 0x5a3a12, [0.26, 0.08, 0.26], [0, 0.04, 0], null, h);
    return g;
  };
  F.rose = function (s) {
    s = s || 1; var g = new T.Group(); stem(g, 1.3 * s, 0x3f6a20); leaf(g, 0.6 * s, 0.5, 1.5 * s, 0x3f6a20); leaf(g, 0.9 * s, 3.5, 1.5 * s, 0x3f6a20);
    var h = head(g, 1.35 * s, V ? 0.6 : null); h.scale.setScalar(s * (V ? 1.25 : 1));
    if (V) {
      [[7, 0.17, 0.2, 0.2, 0.13, 0.75, 0], [6, 0.15, 0.2, 0.135, 0.17, 0.42, 0], [5, 0.125, 0.19, 0.09, 0.2, 0.2, 1], [4, 0.1, 0.17, 0.05, 0.22, 0.05, 2], [3, 0.075, 0.15, 0.022, 0.24, -0.1, 3]].forEach(function (R, L) { ring(h, R[0], [R[1], R[2], 0.032], R[3], R[4], [0xd8204a, 0xc81840, 0xb8123a, 0xa00e30][R[6]], R[5], L * 0.7); });
      for (var q = 0; q < 5; q++) { var sp = new T.Group(); sp.rotation.y = q * 1.257; h.add(sp); P(G.petal, 0x4f7a2a, [0.045, 0.02, 0.13], [0, 0, 0.13], [0.5, 0, 0], sp); }
    } else for (var L = 0; L < 4; L++) ring(h, 5, [0.16 - L * 0.025, 0.2 - L * 0.03, 0.05], 0.15 - L * 0.04, 0.12 + L * 0.03, [0xd8204a, 0xc81840, 0xb8123a, 0xa00e30][L], -0.35 + L * 0.15, L * 0.6);
    P(G.sph, 0x9a0c2c, 0.08, [0, 0.2, 0], null, h); P(G.sph, 0x4f7a2a, [0.12, 0.08, 0.12], [0, 0, 0], null, h);
    g.userData.h = 1.7 * s; return g;
  };
  F.orchid = function () {
    var g = new T.Group(); stem(g, 1.4); leaf(g, 0.4, 0, 2.5, 0x4a8a3a);
    var h = head(g, 1.4, -1.2);
    ring(h, 5, [0.1, 0.02, 0.26], 0.22, 0, 0xf5f0c8, 0);
    P(G.sph, 0xe8d860, [0.12, 0.08, 0.14], [0, 0.05, 0.12], null, h); P(G.sph, 0xd8c040, 0.05, [0, 0.08, 0], null, h);
    var pod = P(G.cyl, 0x4a6a20, [0.03, 0.5, 0.03], [0.25, 1.0, 0], [0, 0, 0.5], g);
    g.userData.h = 1.7; return g;
  };
  F.chococosmos = function () {
    var g = new T.Group(); stem(g, 1.3); var h = head(g, 1.3, -1.3);
    ring(h, 8, [0.1, 0.02, 0.22], 0.2, 0, 0x5a1420, -0.1); P(G.sph, 0x2a0a08, [0.1, 0.06, 0.1], [0, 0.03, 0], null, h);
    g.userData.h = 1.6; return g;
  };
  F.jasmine = function () {
    var g = new T.Group(); stem(g, 0.9, 0x3a6a2a);
    for (var k = 0; k < 9; k++) {
      var a = k * 2.4, r = 0.15 + (k % 3) * 0.12, h = head(g, 0.7 + (k % 4) * 0.15, -1.2); h.position.x = Math.cos(a) * r; h.position.z = Math.sin(a) * r; h.scale.setScalar(0.5);
      ring(h, 5, [0.08, 0.02, 0.18], 0.16, 0, 0xffffff, 0, 0, { emissive: 0x333333 }); P(G.sphLo, 0xf8e8a0, 0.04, [0, 0.02, 0], null, h);
    }
    for (k = 0; k < 6; k++) leaf(g, 0.4 + k * 0.08, k * 1.1, 1.2, 0x3a6a2a);
    g.userData.h = 1.2; return g;
  };
  F.lavender = function () {
    var g = new T.Group();
    for (var k = 0; k < 7; k++) {
      var sg = new T.Group(); sg.position.set(Math.cos(k * 2.4) * 0.15, 0, Math.sin(k * 2.4) * 0.15); sg.rotation.z = (k - 3) * 0.06; g.add(sg); stem(sg, 1.1, 0x7a9a6a);
      for (var j = 0; j < 9; j++) P(G.sphLo, j % 2 ? 0x8a6ad8 : 0x9a7ae8, 0.05, [0, 0.8 + j * 0.06, 0], null, sg);
    }
    g.userData.h = 1.5; return g;
  };
  F.tulip = function () {
    var g = new T.Group(); stem(g, 1.1); leaf(g, 0.3, 0.3, 2.4, 0x5a9a3a); var h = head(g, 1.1);
    for (var i = 0; i < 6; i++) { var p = new T.Group(); p.rotation.y = i / 6 * Math.PI * 2; h.add(p); P(V ? G.cup : G.sph, i % 2 ? 0xff4a6a : 0xff5a7a, V ? [0.14, 0.25, 0.035] : [0.13, 0.26, 0.06], [0, V ? 0.2 : 0.18, i % 2 ? 0.1 : 0.075], [V ? -0.28 : -0.15, 0, 0], p); }
    g.userData.h = 1.5; return g;
  };
  F.lotus = function () {
    var g = new T.Group();
    P(G.cyl, 0x2a8a8a, [0.9, 0.02, 0.9], [0, 0.01, 0], null, g, { opacity: 0.85 });
    P(G.circle, 0x4a8a2a, 0.6, [0.5, 0.04, 0.3], [-Math.PI / 2, 0, 0], g);
    var h = head(g, 0.25);
    ring(h, 8, [0.1, V ? 0.03 : 0.06, 0.3], 0.26, V ? 0.06 : 0.02, 0xffb0c8, V ? -0.35 : 0.5); ring(h, 8, [0.09, V ? 0.03 : 0.06, 0.26], 0.17, V ? 0.14 : 0.08, 0xff90b8, V ? -0.75 : 0.9, 0.4); ring(h, 6, [0.07, V ? 0.03 : 0.05, 0.2], 0.09, V ? 0.2 : 0.14, 0xff80a8, V ? -1.1 : 1.2, 0.2);
    P(G.cyl, 0xe8d040, [0.1, 0.06, 0.1], [0, 0.22, 0], null, h);
    g.userData.h = 0.8; return g;
  };
  F.cherry = function () {
    var g = new T.Group();
    P(G.cyl, 0x5a3a2a, [0.14, 2.4, 0.14], [0, 1.2, 0], null, g);
    P(G.cyl, 0x5a3a2a, [0.07, 1.2, 0.07], [0.4, 2.2, 0], [0, 0, -0.7], g); P(G.cyl, 0x5a3a2a, [0.07, 1.2, 0.07], [-0.4, 2.3, 0.1], [0.2, 0, 0.7], g);
    [[0, 3.0, 0, 1.1], [0.9, 2.7, 0.2, 0.8], [-0.9, 2.8, 0, 0.85], [0.2, 2.6, 0.8, 0.75], [-0.2, 2.7, -0.8, 0.8]].forEach(function (b) { P(G.puff, 0xffc1d6, b[3] * (V ? 1.12 : 1), [b[0], b[1], b[2]], [0, b[0] * 3, 0], g); });
    for (var i = 0; i < 30; i++) P(G.sphLo, i % 2 ? 0xffe0ea : 0xff9ab8, 0.12, [(Math.random() - 0.5) * 2.4, 2.4 + Math.random() * 1.2, (Math.random() - 0.5) * 2], null, g);
    g.userData.h = 4; return g;
  };
  F.hibiscus = function () {
    var g = new T.Group(); stem(g, 1.2, 0x3a6a2a); leaf(g, 0.7, 1, 2, 0x2a6a2a); var h = head(g, 1.2, -1.0);
    ring(h, 5, [0.18, 0.03, 0.3], 0.26, 0, 0xd81a3a, -0.25); P(G.sph, 0x8a0a1a, [0.1, 0.03, 0.1], [0, 0.03, 0], null, h);
    P(G.cyl, 0xffe0a0, [0.015, 0.4, 0.015], [0, 0.2, 0], null, h); P(G.sphLo, 0xffd23c, 0.04, [0, 0.4, 0], null, h);
    g.userData.h = 1.5; return g;
  };
  F.marigold = function () {
    var g = new T.Group(); stem(g, 0.9); leaf(g, 0.4, 0, 1.6); var h = head(g, 0.95);
    for (var i = 0; i < 26; i++) { var d = new T.Vector3(Math.random() - 0.5, Math.random() * 0.8, Math.random() - 0.5).normalize(); P(G.sphLo, i % 3 ? 0xff9a1a : 0xffb52a, [0.09, 0.05, 0.09], [d.x * 0.18, d.y * 0.16, d.z * 0.18], [Math.random(), Math.random(), 0], h); }
    P(G.sph, 0xf08a10, 0.16, [0, 0.05, 0], null, h);
    // a little garland
    for (i = 0; i < 12; i++) { var a = i / 12 * Math.PI * 2; P(G.sphLo, i % 2 ? 0xff9a1a : 0xffd23c, 0.06, [Math.cos(a) * 0.6, 0.05, Math.sin(a) * 0.6], null, g); }
    g.userData.h = 1.2; return g;
  };
  F.hydrangea = function () {
    var g = new T.Group(); stem(g, 0.9); leaf(g, 0.5, 0, 2.2, 0x3a7a3a); leaf(g, 0.6, 2.5, 2.2, 0x3a7a3a);
    var h = head(g, 1.05);
    for (var i = 0; i < 40; i++) { var d = new T.Vector3(Math.random() - 0.5, Math.random() - 0.3, Math.random() - 0.5).normalize(); P(G.sphLo, [0x7a8ae8, 0xa07ae8, 0x8aa8f0, 0xc08ae0][i % 4], 0.085, [d.x * 0.32, d.y * 0.28, d.z * 0.32], null, h); }
    g.userData.h = 1.5; return g;
  };
  F.forgetmenot = function () {
    var g = new T.Group();
    for (var k = 0; k < 12; k++) {
      var a = k * 2.4, r = 0.1 + (k % 4) * 0.1, h = head(g, 0.5 + (k % 3) * 0.12, -1.3); h.position.x = Math.cos(a) * r; h.position.z = Math.sin(a) * r; h.scale.setScalar(0.4);
      ring(h, 5, [0.1, 0.02, 0.14], 0.13, 0, k % 4 === 0 ? 0xffa8c8 : 0x6aa8f0, 0); P(G.sphLo, 0xffe060, 0.05, [0, 0.02, 0], null, h);
    }
    stem(g, 0.5, 0x5a8a3a); g.userData.h = 0.9; return g;
  };
  F.peony = function () {
    var g = new T.Group(); stem(g, 1.0); leaf(g, 0.6, 0.6, 2); var h = head(g, 1.1);
    for (var L = 0; L < 4; L++) ring(h, 8, [0.14, 0.14, 0.06], 0.26 - L * 0.06, -0.05 + L * 0.05, [0xffa8c0, 0xff98b8, 0xff88b0, 0xff78a8][L], -0.7 + L * 0.2, L * 0.4);
    P(G.sph, 0xff70a0, 0.13, [0, 0.08, 0], null, h);
    g.userData.h = 1.4; return g;
  };
  F.daisy = function () {
    var g = new T.Group(); stem(g, 0.9); var h = head(g, 0.9, -1.2);
    ring(h, 18, [0.04, 0.01, 0.18], 0.2, 0, 0xffffff, 0); P(G.sph, 0xffd23c, [0.1, 0.05, 0.1], [0, 0.02, 0], null, h);
    g.userData.h = 1.2; return g;
  };
  F.snapdragon = function () {
    var g = new T.Group(); stem(g, 1.3);
    for (var j = 0; j < 9; j++) { var a = j * 2.1; P(G.sph, j % 2 ? 0xff6ab0 : 0xff8ac0, [0.09, 0.1, 0.12], [Math.cos(a) * 0.08, 0.6 + j * 0.09, Math.sin(a) * 0.08], null, g); P(G.sphLo, 0xffe060, 0.03, [Math.cos(a) * 0.15, 0.58 + j * 0.09, Math.sin(a) * 0.15], null, g); }
    g.userData.h = 1.6; return g;
  };
  F.birdofparadise = function () {
    var g = new T.Group(); stem(g, 1.4, 0x3a7a5a); leaf(g, 0.5, 0, 3, 0x3a7a5a); leaf(g, 0.6, 2.6, 3, 0x3a7a5a);
    var h = head(g, 1.4); h.rotation.z = -0.3;
    P(G.cone, 0x3a6a5a, [0.06, 0.7, 0.06], [0.3, 0, 0], [0, 0, -Math.PI / 2], h);
    for (var i = 0; i < 4; i++) P(G.cone, 0xff8a1a, [0.04, 0.5, 0.04], [0.2 + i * 0.05, 0.25, 0], [0, 0, -0.6 + i * 0.25], h);
    P(G.cone, 0x3a5ad8, [0.04, 0.4, 0.04], [0.3, 0.15, 0.05], [0, 0, -0.9], h);
    g.userData.h = 1.9; return g;
  };
  F.moonflower = function () {
    var g = new T.Group(); stem(g, 1.2, 0x3a6a3a); leaf(g, 0.6, 0, 2.3, 0x3a6a3a); leaf(g, 0.9, 3, 2.3, 0x3a6a3a);
    var h = head(g, 1.2, -1.0);
    var trumpet = P(new T.CylinderGeometry(0.35, 0.05, 0.35, 16, 1, true), 0xffffff, null, [0, 0.15, 0], null, h, { emissive: 0x666666, side: T.DoubleSide });
    ring(h, 5, [0.15, 0.02, 0.12], 0.3, 0.32, 0xfffff4, 0, 0, { emissive: 0x777777 });
    g.userData.glow = trumpet; g.userData.h = 1.6; return g;
  };
  /* small instancing-friendly geometry: merged flower with vertex colours */
  function merge(list) {
    var pos = [], nor = [], col = [];
    list.forEach(function (it) {
      var geo = it.geo.index ? it.geo.toNonIndexed() : it.geo.clone(); geo.applyMatrix4(it.m);
      var p = geo.attributes.position.array, n = geo.attributes.normal.array, c = new T.Color(it.c);
      for (var i = 0; i < p.length; i++) { pos.push(p[i]); nor.push(n[i]); }
      for (i = 0; i < p.length / 3; i++) col.push(c.r, c.g, c.b);
    });
    var out = new T.BufferGeometry();
    out.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); out.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); out.setAttribute('color', new T.Float32BufferAttribute(col, 3));
    return out;
  }
  function mx(p, r, s) { var m = new T.Matrix4(); m.compose(new T.Vector3(p[0], p[1], p[2]), new T.Quaternion().setFromEuler(new T.Euler(r[0], r[1], r[2])), new T.Vector3(s[0], s[1], s[2])); return m; }
  function mergedSunflower() {
    var L = [{ geo: lowCyl, m: mx([0, 0.9, 0], [0, 0, 0], [0.04, 1.8, 0.04]), c: 0x4f7a2a }, { geo: lowSph, m: mx([0.15, 0.8, 0], [0, 0, 0.5], [0.25, 0.03, 0.1]), c: 0x6a9a30 }];
    var tilt = new T.Matrix4().makeRotationX(-1.2), base = new T.Matrix4().makeTranslation(0, 1.8, 0);
    for (var i = 0; i < 12; i++) { var a = i / 12 * Math.PI * 2; var m = mx([Math.sin(a) * 0.4, 0, Math.cos(a) * 0.4], [0, a, 0], [0.11, 0.03, 0.28]); L.push({ geo: lowSph, m: base.clone().multiply(tilt).multiply(m), c: i % 2 ? 0xffd23c : 0xf5c020 }); }
    L.push({ geo: lowCyl, m: base.clone().multiply(tilt).multiply(mx([0, 0.04, 0], [0, 0, 0], [0.24, 0.08, 0.24])), c: 0x5a3a12 });
    return merge(L);
  }
  function mergedFlower(petal, center) {
    var L = [{ geo: lowCyl, m: mx([0, 0.3, 0], [0, 0, 0], [0.02, 0.6, 0.02]), c: 0x4f7a2a }];
    for (var i = 0; i < 6; i++) { var a = i / 6 * Math.PI * 2; L.push({ geo: lowSph, m: mx([Math.sin(a) * 0.1, 0.62, Math.cos(a) * 0.1], [0, a, 0], [0.06, 0.02, 0.1]), c: petal }); }
    L.push({ geo: lowSph, m: mx([0, 0.64, 0], [0, 0, 0], [0.05, 0.03, 0.05]), c: center });
    return merge(L);
  }
  function mergedRoseHead() {
    var L = [];
    L.push({ geo: lowSph, m: mx([0, 0, 0], [0, 0, 0], [0.2, 0.17, 0.2]), c: 0xd81a4a });
    for (var i = 0; i < 5; i++) { var a = i / 5 * Math.PI * 2; L.push({ geo: lowSph, m: mx([Math.sin(a) * 0.12, 0.02, Math.cos(a) * 0.12], [0.3, a, 0], [0.12, 0.13, 0.05]), c: 0xc0103c }); }
    L.push({ geo: lowSph, m: mx([0, -0.1, 0], [0, 0, 0], [0.14, 0.06, 0.14]), c: 0x3f7a20 });
    return merge(L);
  }

  function textCanvas(text, o) {
    o = o || {};
    var fs = o.size || 64, font = (o.weight || 800) + ' ' + fs + 'px ' + (o.font || 'Figtree, "Noto Sans Oriya", "Noto Sans Bengali", sans-serif');
    var c = document.createElement('canvas'), g = c.getContext('2d'); g.font = font;
    var w = Math.ceil(g.measureText(text).width) + fs * 0.9, h = Math.ceil(fs * 1.5);
    c.width = w; c.height = h; g = c.getContext('2d'); g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle';
    if (o.bg) { g.fillStyle = o.bg; var r = h / 2; g.beginPath(); g.moveTo(r, 0); g.arcTo(w, 0, w, h, r); g.arcTo(w, h, 0, h, r); g.arcTo(0, h, 0, 0, r); g.arcTo(0, 0, w, 0, r); g.fill(); }
    if (o.stroke) { g.lineWidth = fs * 0.14; g.strokeStyle = o.stroke; g.lineJoin = 'round'; g.strokeText(text, w / 2, h / 2 + fs * 0.04); }
    g.fillStyle = o.color || '#33371a'; g.fillText(text, w / 2, h / 2 + fs * 0.04);
    return c;
  }
  function label(text, o) {
    o = o || {};
    var c = textCanvas(text, { size: 48, bg: o.bg || 'rgba(255,248,220,0.92)', color: o.color || '#33371a', weight: 800 });
    var t = new T.CanvasTexture(c); t.minFilter = T.LinearFilter; if (V) t.colorSpace = T.SRGBColorSpace;
    var s = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, depthWrite: false }));
    var hgt = o.height || 0.42; s.scale.set(hgt * c.width / c.height, hgt, 1); s.renderOrder = 5;
    return s;
  }
  /* a word or letter with some thickness: stacked layers of the same text */
  function thickText(text, o) {
    o = o || {};
    var g = new T.Group(), fs = o.size || 96;
    var front = textCanvas(text, { size: fs, color: o.color || '#ffd23c', stroke: o.stroke || '#5f6a2c', font: o.font, weight: o.weight });
    var back = textCanvas(text, { size: fs, color: o.side || '#c9971a', stroke: o.side || '#c9971a', font: o.font, weight: o.weight });
    var tf = new T.CanvasTexture(front), tb = new T.CanvasTexture(back); tf.anisotropy = tb.anisotropy = 2; if (V) tf.colorSpace = tb.colorSpace = T.SRGBColorSpace;
    var h = o.height || 0.8, w = h * front.width / front.height, geo = new T.PlaneGeometry(w, h);
    var layers = o.layers || 6, depth = o.depth || 0.12;
    var mb = new T.MeshBasicMaterial({ map: tb, transparent: true, alphaTest: 0.3, side: T.DoubleSide });
    for (var i = 1; i < layers; i++) { var m = new T.Mesh(geo, mb); m.position.z = -i * depth / layers; g.add(m); }
    var mf = new T.MeshBasicMaterial({ map: tf, transparent: true, alphaTest: 0.3, side: T.DoubleSide });
    var f = new T.Mesh(geo, mf); g.add(f);
    var bk = new T.Mesh(geo, mf); bk.position.z = -depth; bk.rotation.y = Math.PI; g.add(bk);
    g.userData.w = w; g.userData.h = h;
    return g;
  }

  var SM = { G: G, M: M, P: P, tex: tex, quad: quad, eyes: eyes, A: A, S: S2, F: F, label: label, thickText: thickText, textCanvas: textCanvas,
    mergedSunflower: mergedSunflower, mergedFlower: mergedFlower, mergedRoseHead: mergedRoseHead, merge: merge, mx: mx };
  SM.sunflowerSmall = function (s) { return SM_sunSmall(s); };
  return SM;
})();
