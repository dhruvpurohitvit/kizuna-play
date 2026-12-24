/* Famous monuments, built in code as toon 3D models (three.js r128). Each one is also sampled into
   petals for the Petal Museum. Heights are about 10 units. */
(function () {
  var T = window.THREE, MON = window.MONUMENTS = {};
  var mats = {};
  function M(c, o) { var k = c + (o ? JSON.stringify(o) : ''); if (!mats[k]) mats[k] = new T.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.75, metalness: 0.05, flatShading: true }, o || {})); return mats[k]; }
  function add(g, geo, c, x, y, z, o) { var m = new T.Mesh(geo, M(c, o)); m.position.set(x || 0, y || 0, z || 0); m.castShadow = m.receiveShadow = true; g.add(m); return m; }
  function box(g, w, h, d, x, y, z, c) { return add(g, new T.BoxGeometry(w, h, d), c, x, y + h / 2, z); }
  function cyl(g, rt, rb, h, x, y, z, c, s) { return add(g, new T.CylinderGeometry(rt, rb, h, s || 16), c, x, y + h / 2, z); }
  function sph(g, r, x, y, z, c, sx, sy) { var m = add(g, new T.SphereGeometry(r, 18, 12), c, x, y, z); if (sx) m.scale.set(sx, sy || sx, sx); return m; }
  function cone(g, r, h, x, y, z, c, s, rot) { var m = add(g, new T.ConeGeometry(r, h, s || 16), c, x, y + h / 2, z); if (rot) m.rotation.y = rot; return m; }
  function beam(g, a, b, t, c) { var d = new T.Vector3().subVectors(b, a), L = d.length(), m = add(g, new T.BoxGeometry(t, L, t), c); m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); return m; }
  function V(x, y, z) { return new T.Vector3(x, y, z); }

  var B = {};
  B.eiffel = function (g) {
    var c = 0x8a6448, lv = [[2.4, 0], [1.05, 3.2], [0.5, 6.6], [0.14, 10]];
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (s) {
      for (var i = 0; i < 3; i++) beam(g, V(s[0] * lv[i][0], lv[i][1], s[1] * lv[i][0]), V(s[0] * lv[i + 1][0], lv[i + 1][1], s[1] * lv[i + 1][0]), 0.22 - i * 0.05, c);
    });
    for (var i = 0; i < 3; i++) { var a = lv[i], b = lv[i + 1];
      [[1, 0], [0, 1], [-1, 0], [0, -1]].forEach(function (f) { var px = f[1] !== 0, sg = f[0] || f[1];
        var p1 = px ? V(-a[0], a[1], sg * a[0]) : V(sg * a[0], a[1], -a[0]), p2 = px ? V(b[0], b[1], sg * b[0]) : V(sg * b[0], b[1], b[0]);
        var p3 = px ? V(a[0], a[1], sg * a[0]) : V(sg * a[0], a[1], a[0]), p4 = px ? V(-b[0], b[1], sg * b[0]) : V(sg * b[0], b[1], -b[0]);
        beam(g, p1, p2, 0.07, c); beam(g, p3, p4, 0.07, c); }); }
    box(g, 2.6, 0.28, 2.6, 0, 3.05, 0, 0x6e4e36); box(g, 1.2, 0.22, 1.2, 0, 6.5, 0, 0x6e4e36);
    for (var k = 0; k < 4; k++) { var arc = add(g, new T.TorusGeometry(1.5, 0.12, 6, 16, Math.PI), c); arc.position.set(k < 2 ? 0 : (k === 2 ? 2.2 : -2.2), 0.3, k < 2 ? (k ? 2.2 : -2.2) : 0); if (k >= 2) arc.rotation.y = Math.PI / 2; }
    cyl(g, 0.05, 0.12, 1.6, 0, 10, 0, 0x6e4e36, 8); sph(g, 0.12, 0, 11.6, 0, 0xffd27a);
  };
  B.taj = function (g) {
    var w = 0xf4efe6, s = 0xe6dccb;
    box(g, 11, 0.6, 11, 0, 0, 0, 0xd8c9ae); box(g, 5.2, 3.2, 5.2, 0, 0.6, 0, w);
    [[0, 2.61], [0, -2.61], [2.61, 0], [-2.61, 0]].forEach(function (p) { var b = box(g, p[0] ? 0.12 : 1.8, 2.4, p[0] ? 1.8 : 0.12, p[0], 0.7, p[1], 0x7a6a5a); });
    cyl(g, 1.5, 1.6, 0.9, 0, 3.8, 0, s); sph(g, 1.75, 0, 5.6, 0, w, 1, 1.12); cone(g, 0.5, 1.2, 0, 7.0, 0, w); cyl(g, 0.03, 0.05, 0.8, 0, 8.1, 0, 0xd9b45a, 6);
    [[1.8, 1.8], [-1.8, 1.8], [1.8, -1.8], [-1.8, -1.8]].forEach(function (p) { cyl(g, 0.45, 0.45, 0.6, p[0], 3.8, p[1], s); sph(g, 0.5, p[0], 4.6, p[1], w, 1, 1.1); });
    [[4.8, 4.8], [-4.8, 4.8], [4.8, -4.8], [-4.8, -4.8]].forEach(function (p) { cyl(g, 0.28, 0.36, 6.2, p[0], 0.6, p[1], w, 10); for (var k = 1; k < 4; k++) cyl(g, 0.42, 0.42, 0.12, p[0], 0.6 + k * 1.55, p[1], s, 10); sph(g, 0.34, p[0], 7.0, p[1], w); });
  };
  B.giza = function (g) {
    var sd = 0xdcb87e; box(g, 16, 0.2, 12, 0, 0, 0, 0xe8cf98);
    cone(g, 4.4, 6.4, -2.6, 0.2, -1, sd, 4, Math.PI / 4); cone(g, 3.8, 5.6, 3.6, 0.2, 1.8, 0xd2ad72, 4, Math.PI / 4); cone(g, 1.9, 2.8, 6.6, 0.2, -2.8, sd, 4, Math.PI / 4);
    box(g, 1.8, 0.8, 0.8, -1, 0.2, 4.4, 0xc9a46a); box(g, 0.6, 0.8, 0.7, -0.2, 0.9, 4.4, 0xc9a46a);
  };
  B.colosseum = function (g) {
    var st = 0xc9a07a, dk = 0x4a3a2e;
    add(g, new T.CylinderGeometry(4.6, 4.8, 4.2, 40, 1, true, 0, Math.PI * 1.55), st, 0, 2.1, 0).material.side = T.DoubleSide;
    add(g, new T.CylinderGeometry(4.65, 4.85, 2.6, 40, 1, true, Math.PI * 1.55, Math.PI * 0.45), st, 0, 1.3, 0);
    add(g, new T.CylinderGeometry(3.6, 3.4, 2.4, 36, 1, true), 0xb48c66, 0, 1.2, 0).material.side = T.DoubleSide;
    for (var tier = 0; tier < 3; tier++) for (var i = 0; i < 28; i++) { var a = i / 28 * Math.PI * 2; if (a > Math.PI * 1.55 && tier > 0) continue;
      var m = add(g, new T.BoxGeometry(0.42, 0.85, 0.1), dk, Math.sin(a) * 4.82, 0.7 + tier * 1.3, Math.cos(a) * 4.82); m.rotation.y = a; }
    add(g, new T.CircleGeometry(3.4, 30), 0xd8bf96, 0, 0.05, 0).rotation.x = -Math.PI / 2;
  };
  B.bigben = function (g) {
    var st = 0xcbab72, gd = 0xe2c26a;
    box(g, 1.8, 7.2, 1.8, 0, 0, 0, st); box(g, 2.1, 1.9, 2.1, 0, 7.2, 0, 0xd8bb80);
    [[0, 1.06, 0], [0, -1.06, Math.PI], [1.06, 0, Math.PI / 2], [-1.06, 0, -Math.PI / 2]].forEach(function (p) { var f = add(g, new T.CylinderGeometry(0.72, 0.72, 0.06, 24), 0xfaf4e2, p[0], 8.15, p[1]); f.rotation.x = Math.PI / 2; f.rotation.z = p[2]; if (p[0]) f.rotation.set(0, 0, Math.PI / 2); var h = add(g, new T.BoxGeometry(0.06, 0.5, 0.04), 0x222222, p[0] * 1.04, 8.3, p[1] * 1.04); });
    box(g, 1.7, 0.9, 1.7, 0, 9.1, 0, st); cone(g, 1.35, 2.6, 0, 10, 0, 0x3e5a4a, 4, Math.PI / 4); cyl(g, 0.03, 0.06, 0.8, 0, 12.6, 0, gd, 6);
    box(g, 6, 2.4, 2.2, 3.6, 0, 0, 0xc7a46c); for (var i = 0; i < 6; i++) cone(g, 0.16, 0.7, 1.3 + i * 0.9, 2.4, 0, gd, 4);
  };
  B.pisa = function (g) {
    var t = new T.Group(), w = 0xf1ebde; g.add(t); t.rotation.z = -0.07;
    for (var k = 0; k < 7; k++) { var y = k * 1.25; cyl(t, 1.25, 1.3, 1.1, 0, y, 0, w, 24); cyl(t, 1.42, 1.42, 0.14, 0, y + 1.1, 0, 0xe2d9c6, 24);
      for (var i = 0; i < 14; i++) { var a = i / 14 * Math.PI * 2; cyl(t, 0.06, 0.06, 1.0, Math.sin(a) * 1.38, y + 0.1, Math.cos(a) * 1.38, 0xfaf6ee, 6); } }
    cyl(t, 0.95, 1.0, 1.1, 0, 8.75, 0, w, 20); cyl(t, 1.05, 1.05, 0.12, 0, 9.85, 0, 0xe2d9c6, 20);
    box(g, 7, 0.2, 7, 0, 0, 0, 0x8fbf7a);
  };
  B.liberty = function (g) {
    var cp = 0x6fb3a2, st = 0xbdb19c;
    box(g, 4, 1, 4, 0, 0, 0, st); box(g, 2.6, 2.6, 2.6, 0, 1, 0, 0xc9bea9); box(g, 3, 0.3, 3, 0, 3.6, 0, st);
    cone(g, 1.1, 4.2, 0, 3.9, 0, cp, 12); cyl(g, 0.45, 0.6, 1.4, 0, 7.4, 0, cp, 12); sph(g, 0.45, 0, 9.2, 0, cp);
    for (var i = 0; i < 7; i++) { var a = -1.2 + i * 0.4, sp = add(g, new T.ConeGeometry(0.07, 0.6, 5), cp, Math.sin(a) * 0.5, 9.55, Math.cos(a) * 0.5 - 0.05); sp.rotation.set(Math.cos(a) * 0.5, 0, -Math.sin(a) * 0.5); }
    beam(g, V(0.45, 8.3, 0), V(0.9, 10.6, 0), 0.26, cp); cyl(g, 0.12, 0.2, 0.55, 0.92, 10.55, 0, cp, 8); var fl = cone(g, 0.2, 0.55, 0.92, 11.05, 0, 0xffc04a, 8); fl.material = new T.MeshStandardMaterial({ color: 0xffc04a, emissive: 0xff9a20, emissiveIntensity: 0.9 });
    var tb = box(g, 0.5, 0.9, 0.15, -0.65, 7.0, 0.3, cp); tb.rotation.z = 0.3;
  };
  B.opera = function (g) {
    var w = 0xf6f3ec; box(g, 9, 1, 5, 0, 0, 0, 0xc9a98a);
    [[-2.8, 2.8, 1.0], [-1.0, 3.6, 1.2], [1.0, 3.0, 1.0], [2.8, 2.2, 0.8]].forEach(function (s, i) {
      var m = add(g, new T.SphereGeometry(1.6, 20, 10, 0, Math.PI, 0, Math.PI / 2), w, s[0], 1, -0.6 + (i % 2) * 0.8); m.scale.set(s[2], s[1] / 1.6, 1.4); m.rotation.y = Math.PI / 2 + 0.25;
      var m2 = m.clone(); m2.position.z += 1.4; m2.scale.multiplyScalar(0.8); g.add(m2); });
    add(g, new T.PlaneGeometry(18, 12), 0x3a7fb0, 0, 0.02, 3).rotation.x = -Math.PI / 2;
  };
  B.wall = function (g) {
    var st = 0xa99476, pts = [];
    function hy(x, z) { var q = 1 - (x * x) / 100 - (z * z) / 30; return q > 0 ? -0.4 + 3.2 * Math.sqrt(q) : -0.4; }
    add(g, new T.SphereGeometry(10, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2), 0x7aa868, 0, -0.4, 0).scale.set(1, 0.32, 0.55);
    for (var i = 0; i <= 28; i++) { var t = i / 28, x = -8 + t * 16, z = Math.sin(t * 6) * 1.6; pts.push(V(x, hy(x, z), z)); }
    for (var j = 0; j < pts.length - 1; j++) { var a = pts[j], b = pts[j + 1], m = beam(g, V(a.x, a.y + 0.45, a.z), V(b.x, b.y + 0.45, b.z), 0.01, st); m.geometry = new T.BoxGeometry(0.9, a.distanceTo(b) + 0.06, 0.9);
      box(g, 0.22, 0.3, 0.22, (a.x + b.x) / 2, (a.y + b.y) / 2 + 0.85, (a.z + b.z) / 2 + 0.34, 0x9a8668);
      if (j % 7 === 3) { box(g, 1.4, 1.7, 1.4, a.x, a.y, a.z, 0x9e8a6c); cone(g, 1.0, 0.5, a.x, a.y + 1.7, a.z, 0x6a4a3a, 4, Math.PI / 4); } }
  };
  B.pagoda = function (g) {
    var rd = 0xc0392b, rf = 0x3a2c2c;
    box(g, 6, 0.6, 6, 0, 0, 0, 0xb9a98c);
    for (var k = 0; k < 5; k++) { var s = 3.2 - k * 0.42, y = 0.6 + k * 1.6; box(g, s, 1.1, s, 0, y, 0, k % 2 ? 0xd0452f : rd);
      var r = cone(g, s * 0.98, 0.7, 0, y + 1.05, 0, rf, 4, Math.PI / 4); r.scale.set(1, 1, 1); }
    cyl(g, 0.06, 0.1, 2.4, 0, 8.6, 0, 0xc9a050, 6); for (var i = 0; i < 6; i++) cyl(g, 0.2, 0.2, 0.06, 0, 8.9 + i * 0.3, 0, 0xc9a050, 10);
  };
  B.goldengate = function (g) {
    var rd = 0xc4462e;
    add(g, new T.PlaneGeometry(26, 10), 0x3a7fb0, 0, -0.5, 0).rotation.x = -Math.PI / 2;
    box(g, 24, 0.35, 1.4, 0, 2.2, 0, rd);
    [-5.5, 5.5].forEach(function (x) { [-0.55, 0.55].forEach(function (z) { box(g, 0.45, 9, 0.45, x, -0.5, z, rd); }); [3.8, 5.6, 7.4, 8.4].forEach(function (y) { box(g, 0.4, 0.4, 1.5, x, y, 0, rd); }); });
    [-0.6, 0.6].forEach(function (z) { var P = []; for (var i = 0; i <= 40; i++) { var x = -12 + i * 0.6, y; if (Math.abs(x) <= 5.5) y = 2.8 + Math.pow(x / 5.5, 2) * 5.6; else y = 8.4 - (Math.abs(x) - 5.5) / 6.5 * 5.6; P.push(V(x, y, z)); }
      add(g, new T.TubeGeometry(new T.CatmullRomCurve3(P), 60, 0.07, 5), rd);
      P.forEach(function (p, i) { if (i % 2 === 0 && p.y > 2.6) beam(g, V(p.x, 2.4, z), p, 0.03, rd); }); });
  };
  B.indiagate = function (g) {
    var sd = 0xcfa06c, dk = 0x6a4a30;
    box(g, 9, 0.5, 4, 0, 0, 0, 0xd9c3a0);
    box(g, 1.8, 6, 2.4, -2.3, 0.5, 0, sd); box(g, 1.8, 6, 2.4, 2.3, 0.5, 0, sd); box(g, 6.4, 2, 2.6, 0, 6.5, 0, sd);
    var arc = add(g, new T.CylinderGeometry(1.4, 1.4, 2.62, 20, 1, false, Math.PI / 2, Math.PI), 0x3a2a1e, 0, 6.5, 0); arc.rotation.x = Math.PI / 2;
    box(g, 3.2, 0.45, 0.06, 0, 7.5, 1.31, dk); box(g, 6.8, 0.35, 2.9, 0, 8.5, 0, 0xc29262);
    sph(g, 1.1, 0, 8.85, 0, sd, 1, 0.45);
  };

  MON.LIST = [
    { id: 'eiffel', n: 'Eiffel Tower', city: 'Paris', country: 'France', lat: 48.86, lon: 2.29, fact: 'It grows about 15 cm taller in summer, because the iron expands in the heat.', sky: 'dusk' },
    { id: 'taj', n: 'Taj Mahal', city: 'Agra', country: 'India', lat: 27.17, lon: 78.04, fact: 'It took about 22 years and 20,000 workers to build.', sky: 'dawn' },
    { id: 'giza', n: 'Pyramids of Giza', city: 'Giza', country: 'Egypt', lat: 29.98, lon: 31.13, fact: 'The Great Pyramid was the tallest building on Earth for almost 4,000 years.', sky: 'day' },
    { id: 'colosseum', n: 'Colosseum', city: 'Rome', country: 'Italy', lat: 41.89, lon: 12.49, fact: 'It could hold around 50,000 people, and had a retractable sun awning.', sky: 'dusk' },
    { id: 'bigben', n: 'Big Ben & the Elizabeth Tower', city: 'London', country: 'UK', lat: 51.5, lon: -0.12, fact: '“Big Ben” is really the name of the great bell inside, not the tower.', sky: 'night' },
    { id: 'pisa', n: 'Leaning Tower of Pisa', city: 'Pisa', country: 'Italy', lat: 43.72, lon: 10.4, fact: 'It started leaning while it was still being built, in the 1170s.', sky: 'day' },
    { id: 'liberty', n: 'Statue of Liberty', city: 'New York', country: 'USA', lat: 40.69, lon: -74.04, fact: 'She was a gift from France in 1886, and her green colour is copper that aged.', sky: 'dawn' },
    { id: 'opera', n: 'Sydney Opera House', city: 'Sydney', country: 'Australia', lat: -33.86, lon: 151.21, fact: 'Its roof is covered with more than a million tiles.', sky: 'day' },
    { id: 'wall', n: 'The Great Wall', city: 'Beijing', country: 'China', lat: 40.43, lon: 116.57, fact: 'All its branches together run for more than 21,000 km.', sky: 'dawn' },
    { id: 'pagoda', n: 'Yasaka Pagoda', city: 'Kyoto', country: 'Japan', lat: 34.99, lon: 135.78, fact: 'Kyoto has around 1,600 Buddhist temples.', sky: 'dusk' },
    { id: 'goldengate', n: 'Golden Gate Bridge', city: 'San Francisco', country: 'USA', lat: 37.82, lon: -122.48, fact: 'Its colour is called International Orange, chosen so it shows through the fog.', sky: 'day' },
    { id: 'indiagate', n: 'India Gate', city: 'New Delhi', country: 'India', lat: 28.61, lon: 77.23, fact: 'It honours more than 70,000 Indian soldiers, and over 13,000 names are carved into its stone.', sky: 'night' }
  ];
  MON.build = function (id) { var g = new T.Group(); B[id](g); return g; };

  /* sample a monument's surfaces into points (area-weighted), with the surface colour */
  MON.sample = function (id, N) {
    var g = MON.build(id); g.updateMatrixWorld(true);
    var tris = [], tot = 0, a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3();
    g.traverse(function (m) {
      if (!m.isMesh) return; var geo = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry, p = geo.attributes.position, col = m.material.color;
      for (var i = 0; i < p.count; i += 3) {
        a.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld); b.fromBufferAttribute(p, i + 1).applyMatrix4(m.matrixWorld); c.fromBufferAttribute(p, i + 2).applyMatrix4(m.matrixWorld);
        var ar = new T.Vector3().subVectors(b, a).cross(new T.Vector3().subVectors(c, a)).length() / 2; if (ar < 1e-5) continue;
        tot += ar; tris.push([a.clone(), b.clone(), c.clone(), tot, col]);
      }
    });
    var pos = new Float32Array(N * 3), colr = new Float32Array(N * 3);
    for (var k = 0; k < N; k++) {
      var r = Math.random() * tot, lo = 0, hi = tris.length - 1; while (lo < hi) { var mid = (lo + hi) >> 1; if (tris[mid][3] < r) lo = mid + 1; else hi = mid; }
      var t = tris[lo], u = Math.random(), v = Math.random(); if (u + v > 1) { u = 1 - u; v = 1 - v; }
      pos[k * 3] = t[0].x + (t[1].x - t[0].x) * u + (t[2].x - t[0].x) * v; pos[k * 3 + 1] = t[0].y + (t[1].y - t[0].y) * u + (t[2].y - t[0].y) * v; pos[k * 3 + 2] = t[0].z + (t[1].z - t[0].z) * u + (t[2].z - t[0].z) * v;
      colr[k * 3] = t[4].r; colr[k * 3 + 1] = t[4].g; colr[k * 3 + 2] = t[4].b;
    }
    return { pos: pos, col: colr };
  };
})();
