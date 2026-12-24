/* 22,000 little words: a sunflower, a rose, a tulip, a bouquet, their name and a heart that melt into each other. Every speck is a readable word.
   Raw WebGL, instanced quads, one text atlas. Words come from lovewords.js, colours from look.js, camera from deepzoom.js.
   FLOWER.mount(canvas, { cfg, mode, shape, opening, still, onSelect(info), onClose(), onShape(i), onRead(n) }) */
window.FLOWER = (function () {
  var N = 22000, GA = Math.PI * (3 - Math.sqrt(5));
  var NAMES = ['Sunflower', 'Rose', 'Tulip', 'Bouquet', 'Name', 'Heart'], KEYS = ['sun', 'rose', 'tulip', 'bouquet', 'name'];
  var PALC = {};
  function lerp(a, b, t) { return a + (b - a) * t; }
  function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
  function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function rgb(h) { var n = parseInt(h.slice(1), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; }
  /* ---------- seeded random ---------- */
  var seed = 7;
  function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
  function hex(c) { return [((c >> 16) & 255) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255]; }
  function mixc(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  function pack(c) { return Math.round(clamp(c[0], 0, 1) * 255) * 65536 + Math.round(clamp(c[1], 0, 1) * 255) * 256 + Math.round(clamp(c[2], 0, 1) * 255); }
  function norm(v) { var l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }

  /* ---------- geometry ---------- */
  function Builder() {
    this.pos = new Float32Array(N * 3); this.tan = new Float32Array(N * 3); this.nrm = new Float32Array(N * 3);
    this.col = new Float32Array(N); this.size = new Float32Array(N); this.part = new Uint16Array(N); this.parts = []; this.n = 0;
  }
  Builder.prototype.add = function (p, t, nm, c, s, part) {
    var i = this.n++; if (i >= N) return;
    this.pos.set(p, i * 3); this.tan.set(norm(t), i * 3); this.nrm.set(norm(nm), i * 3);
    this.col[i] = pack(c); this.size[i] = s; this.part[i] = part;
  };
  Builder.prototype.partId = function (name) { this.parts.push(name); return this.parts.length - 1; };

  // rotate point about X then translate (for the tilted sunflower head)
  function headXf(p, cx, cy, cz, tilt) {
    var c = Math.cos(tilt), s = Math.sin(tilt);
    return [p[0] + cx, p[1] * c - p[2] * s + cy, p[1] * s + p[2] * c + cz];
  }
  function headDir(d, tilt) { var c = Math.cos(tilt), s = Math.sin(tilt); return [d[0], d[1] * c - d[2] * s, d[1] * s + d[2] * c]; }

  function leafPoints(B, count, base, dirAngle, len, wid, droop, cA, cB, partName, size, serr, yaw) {
    var pid = B.partId(partName);
    var rows = Math.round(Math.sqrt(count * 3.2)), k = 0;
    var dx = Math.cos(dirAngle), dz = Math.sin(dirAngle) * 0.6;
    var cy = Math.cos(yaw || 0), sy = Math.sin(yaw || 0);
    while (k < count) {
      var v = (k + 0.5) / count; // sweep along the leaf
      var u = (rnd() * 2 - 1);
      var wv = wid * Math.pow(Math.sin(Math.PI * Math.min(1, v * 1.05)), 0.75) * (1 - 0.25 * v);
      if (serr) wv *= 1 + 0.08 * Math.sin(v * 46);
      var along = v * len, lat = u * wv;
      var lx = along, ly = -droop * along * along / len + 0.12 * u * u * wid, lz = lat;
      // rotate leaf around Y by its direction and yaw
      var x = lx * dx - lz * Math.sin(dirAngle) * 0.3, z = lz + lx * dz;
      var rx = x * cy - z * sy, rz = x * sy + z * cy;
      var p = [base[0] + rx, base[1] + ly, base[2] + rz];
      var t = [dx * cy, -2 * droop * along / len * 0.6, dx * sy];
      B.add(p, t, [0, 1, 0.3], mixc(cA, cB, v * 0.7 + Math.abs(u) * 0.3), size * (0.8 + 0.4 * rnd()), pid);
      k++;
    }
  }

  function genSunflower() {
    var B = new Builder(); seed = 11;
    var CX = 0, CY = 1.25, CZ = 0, TILT = -0.22;
    // 1. seeds, 9,000 words, golden-angle spiral
    var pSeed = B.partId('the seeds in the middle');
    var NS = 9000, R = 1.0;
    for (var k = 0; k < NS; k++) {
      var r = R * Math.sqrt((k + 0.5) / NS), a = k * GA;
      var dome = 0.16 * (1 - (r / R) * (r / R));
      var p = headXf([r * Math.cos(a), r * Math.sin(a), dome], CX, CY, CZ, TILT);
      var t = headDir([-Math.sin(a), Math.cos(a), 0], TILT);
      var shade = r / R, ring = (k % 13 === 0) ? 0.25 : 0;
      var c = mixc(hex(0xd88a2a), hex(0x8a4a14), shade * 0.8 + ring);
      if (r < 0.18) c = mixc(hex(0x9bb34a), hex(0xc58a2a), r / 0.18);
      B.add(p, t, headDir([0, 0, 1], TILT), c, 0.034 + 0.012 * shade, pSeed);
    }
    // 2. 42 petals in two rings, 200 words each
    for (var pi = 0; pi < 42; pi++) {
      var ring2 = pi >= 21, th = (pi % 21) / 21 * Math.PI * 2 + (ring2 ? Math.PI / 21 : 0);
      var L = (ring2 ? 1.5 : 1.7) * (0.92 + 0.16 * rnd()), Wd = ring2 ? 0.27 : 0.3;
      var pid = B.partId('petal ' + (pi + 1) + ' of 42');
      var rows = 25, cols = 8;
      for (var rw = 0; rw < rows; rw++) for (var cl = 0; cl < cols; cl++) {
        var v = (rw + 0.3 + 0.4 * rnd()) / rows, u = ((cl + 0.5) / cols) * 2 - 1;
        var w = Wd * Math.pow(Math.sin(Math.PI * Math.min(1, v * 0.98 + 0.02)), 0.7) * (1 - 0.15 * v);
        var rad = 0.93 + v * L, lat = u * w;
        var z = -0.18 * v * v + 0.06 * u * u - (ring2 ? 0.07 : 0) + 0.05 * Math.sin(pi * 1.7) * v;
        var ca = Math.cos(th), sa = Math.sin(th);
        var lp = [rad * ca - lat * sa, rad * sa + lat * ca, z];
        var pc = mixc(hex(ring2 ? 0xe89a00 : 0xf2a900), hex(ring2 ? 0xffc928 : 0xffd84a), v);
        B.add(headXf(lp, CX, CY, CZ, TILT), headDir([ca, sa, -0.3 * v], TILT), headDir([0, 0, 1], TILT), pc, 0.05, pid);
      }
    }
    // 3. back of the bloom, 1,800 words on a shallow cup with green bracts
    var pBack = B.partId('the back of the bloom');
    for (k = 0; k < 1800; k++) {
      var f = (k + 0.5) / 1800, phi = Math.acos(1 - f * 0.92), a2 = k * GA;
      var sx = Math.sin(phi) * 1.08, sz = -Math.cos(phi) * 0.5 - 0.04;
      var lp2 = [sx * Math.cos(a2), sx * Math.sin(a2), sz];
      var outer = Math.sin(phi);
      var bc = mixc(hex(0x6f8a24), hex(0xa9c447), outer);
      B.add(headXf(lp2, CX, CY, CZ, TILT), headDir([-Math.sin(a2), Math.cos(a2), 0], TILT), headDir([lp2[0], lp2[1], -1], TILT), bc, 0.05, pBack);
    }
    // 4. stem, 1,500 words
    var pStem = B.partId('the stem');
    var top = headXf([0, 0, -0.5], CX, CY, CZ, TILT);
    for (k = 0; k < 1500; k++) {
      var tt = (k + 0.5) / 1500, ang = k * GA * 3;
      var y = lerp(top[1], -5.6, tt), bend = 0.25 * Math.sin(tt * 2.2), zc = lerp(top[2], -0.2, Math.min(1, tt * 3));
      var rr = 0.12 + 0.03 * tt;
      var pp = [bend + rr * Math.cos(ang), y, zc + rr * Math.sin(ang)];
      B.add(pp, [0, 1, 0], [Math.cos(ang), 0, Math.sin(ang)], mixc(hex(0x8bb23e), hex(0x5d7f26), tt), 0.045, pStem);
    }
    // 5. two leaves, 650 words each
    leafPoints(B, 650, [0.18, -2.4, -0.15], 0.25, 2.0, 0.62, 0.45, hex(0x9cc84a), hex(0x5e8a24), 'the left leaf', 0.05, true, Math.PI);
    leafPoints(B, 650, [0.12, -3.7, -0.15], 0.25, 1.9, 0.6, 0.4, hex(0x9cc84a), hex(0x5e8a24), 'the right leaf', 0.05, true, 0.1);
    return B;
  }

  function genRose() {
    var B = new Builder(); seed = 23;
    var CY = 1.0;
    // 27 layered petals, 16,200 words total, outer petals larger
    var NP = 27, areas = [], tot = 0;
    for (var p = 0; p < NP; p++) { var t = p / (NP - 1); var a = (0.55 + 0.8 * t) * (0.5 + 0.75 * t) * (0.2 + 0.6 * t); areas.push(a); tot += a; }
    var counts = areas.map(function (a) { return Math.floor(a / tot * 16200); });
    var diff = 16200 - counts.reduce(function (x, y) { return x + y; }, 0); counts[NP - 1] += diff;
    for (p = 0; p < NP; p++) {
      var t2 = p / (NP - 1), pid = B.partId('petal ' + (p + 1) + ' of 27');
      var phi0 = p * 2.399963 + 0.4, H = 0.6 + 0.62 * t2, span = 0.6 + 0.75 * t2, r0 = 0.03 + 0.3 * t2;
      var lean = 0.03 + 0.3 * Math.pow(t2, 1.3), flare = 0.02 + 0.5 * Math.pow(t2, 1.8), baseY = 0.28 * (1 - t2) - 0.3;
      var n = counts[p];
      var cIn = mixc(hex(0xa8123e), hex(0xe0335f), t2), cOut = mixc(hex(0xd8284f), hex(0xff7090), t2);
      for (var k = 0; k < n; k++) {
        var v = Math.sqrt((k + 0.5) / n), u = rnd() * 2 - 1;
        var vMax = 1 - 0.2 * u * u; if (v > vMax) v = vMax * (0.9 + 0.1 * rnd());
        var ang = phi0 + u * span * (0.75 + 0.3 * Math.sin(Math.PI * v));
        var bulge = 0.18 * H * Math.sin(Math.PI * v) * (1 - t2 * 0.5);
        var rad = r0 + H * (lean * v + flare * v * v * v) + bulge + 0.05 * u * u * t2;
        var y = CY + baseY + H * v * (1 - 0.35 * flare * v * v);
        var pos = [rad * Math.cos(ang), y, rad * Math.sin(ang)];
        var shadeP = (p % 2 ? 0.82 : 1.0), edge = Math.abs(u), cc = mixc(cIn, cOut, v * 0.7 + 0.15 * rnd());
        cc = mixc(cc, hex(0xffb3c6), Math.pow(edge, 4) * 0.55 + (v > 0.9 ? 0.25 : 0));
        cc = [cc[0] * shadeP * (0.75 + 0.25 * v), cc[1] * shadeP * (0.75 + 0.25 * v), cc[2] * shadeP * (0.75 + 0.25 * v)];
        B.add(pos, [-Math.sin(ang), 0, Math.cos(ang)], [Math.cos(ang), 0.5 + 0.5 * t2, Math.sin(ang)], cc, 0.04 + 0.018 * t2, pid);
      }
    }
    // sepals, 5 x 200
    for (var s = 0; s < 5; s++) {
      var pidS = B.partId('sepal ' + (s + 1) + ' of 5'), sa = s / 5 * Math.PI * 2 + 0.3;
      for (k = 0; k < 200; k++) {
        var vv = (k + 0.5) / 200, uu = rnd() * 2 - 1, wv = 0.14 * Math.sin(Math.PI * Math.min(1, vv + 0.05)) * (1 - vv * 0.6);
        var rr = 0.18 + vv * 0.75, yy = CY - 0.34 - 0.5 * vv * vv, a3 = sa + uu * wv / rr;
        B.add([rr * Math.cos(a3), yy, rr * Math.sin(a3)], [Math.cos(sa), -vv, Math.sin(sa)], [0, 1, 0], mixc(hex(0x5f8a2a), hex(0x8dbb46), vv), 0.042, pidS);
      }
    }
    // stem, 2,000 words
    var pStem = B.partId('the stem');
    for (k = 0; k < 2000; k++) {
      var tt = (k + 0.5) / 2000, an = k * GA * 3, y2 = lerp(CY - 0.2, -5.6, tt), bx = 0.18 * Math.sin(tt * 3.4), r2 = 0.085 + 0.02 * tt;
      var thorn = (k % 157 === 0) ? 0.08 : 0;
      B.add([bx + (r2 + thorn) * Math.cos(an), y2, (r2 + thorn) * Math.sin(an)], [0, 1, 0], [Math.cos(an), 0, Math.sin(an)], mixc(hex(0x6e9a34), hex(0x4c7322), tt), 0.042, pStem);
    }
    // three serrated leaves
    leafPoints(B, 934, [0.15, -1.7, 0.05], 0.3, 1.35, 0.5, 0.3, hex(0x7fb043), hex(0x3f6a1d), 'the first leaf', 0.045, true, 0.2);
    leafPoints(B, 933, [0.0, -2.9, 0], 0.3, 1.45, 0.52, 0.3, hex(0x7fb043), hex(0x3f6a1d), 'the second leaf', 0.045, true, Math.PI - 0.2);
    leafPoints(B, 933, [0.2, -4.1, 0], 0.3, 1.3, 0.48, 0.3, hex(0x7fb043), hex(0x3f6a1d), 'the third leaf', 0.045, true, 0.5);
    return B;
  }

  /* rotate a local point (y = flower axis) by tilt around X, then Z, then yaw around Y, then move to c */
  function xf(p, c, tx, tz, yaw) {
    var x = p[0], y = p[1], z = p[2], cs = Math.cos(tx), sn = Math.sin(tx);
    var y1 = y * cs - z * sn, z1 = y * sn + z * cs; y = y1; z = z1;
    cs = Math.cos(tz); sn = Math.sin(tz);
    var x2 = x * cs - y * sn, y2 = x * sn + y * cs; x = x2; y = y2;
    cs = Math.cos(yaw || 0); sn = Math.sin(yaw || 0);
    var x3 = x * cs + z * sn, z3 = -x * sn + z * cs;
    return c ? [x3 + c[0], y + c[1], z3 + c[2]] : [x3, y, z3];
  }
  function stemLine(B, n, from, to, r, cA, cB, name, size, wob) {
    var pid = B.partId(name);
    for (var k = 0; k < n; k++) {
      var t = (k + 0.5) / n, an = k * GA * 3;
      var c = [lerp(from[0], to[0], t) + (wob || 0) * Math.sin(t * 3.1), lerp(from[1], to[1], t), lerp(from[2], to[2], t)];
      B.add([c[0] + r * Math.cos(an), c[1], c[2] + r * Math.sin(an)], [0, 1, 0], [Math.cos(an), 0, Math.sin(an)], mixc(cA, cB, t), size, pid);
    }
  }
  /* a cup of petals (tulip style): n words over np petals, local axis up */
  function cupHead(B, n, c, sc, tx, tz, yaw, np, colBase, colTip, edge, name, size, open) {
    var per = Math.floor(n / np);
    for (var p = 0; p < np; p++) {
      var inner = p % 2 === 1, pid = B.partId(name + ' ' + (p + 1) + ' of ' + np);
      var phi0 = p / np * Math.PI * 2 + (inner ? 0 : 0.15), span = Math.PI * 2 / np * (inner ? 0.62 : 0.7);
      var cnt = p === np - 1 ? n - per * (np - 1) : per;
      for (var k = 0; k < cnt; k++) {
        var v = Math.sqrt((k + 0.5) / cnt) * 0.98, u = rnd() * 2 - 1;
        var tipNarrow = 1 - Math.pow(v, 3) * 0.75; u *= tipNarrow;
        var ang = phi0 + u * span;
        var rad = sc * ((inner ? 0.28 : 0.33) + (0.5 + (open || 0)) * Math.sin(Math.PI * Math.min(1, v * 0.82 + 0.08)) * (inner ? 0.9 : 1) + (open || 0) * v * v * 0.8);
        var y = sc * (v * 1.75 * (inner ? 0.95 : 1));
        var lp = [rad * Math.cos(ang), y, rad * Math.sin(ang)];
        var col = mixc(colBase, colTip, Math.pow(v, 0.8));
        col = mixc(col, edge, Math.pow(Math.abs(u), 5) * 0.4);
        var sh = inner ? 0.8 : 1; col = [col[0] * sh, col[1] * sh, col[2] * sh];
        B.add(xf(lp, c, tx, tz, yaw), xf([-Math.sin(ang), 0, Math.cos(ang)], null, tx, tz, yaw), xf([Math.cos(ang), 0.25, Math.sin(ang)], null, tx, tz, yaw), col, size, pid);
      }
    }
  }
  /* a spiral rose head (same petal maths as the big rose, scaled) */
  function roseHead(B, n, c, sc, tx, tz, yaw, cA, cB, name, size) {
    var NP = 15, areas = [], tot = 0;
    for (var p = 0; p < NP; p++) { var t = p / (NP - 1); var a = (0.55 + 0.8 * t) * (0.5 + 0.75 * t) * (0.2 + 0.6 * t); areas.push(a); tot += a; }
    var pid = B.partId(name), done = 0;
    for (p = 0; p < NP; p++) {
      var t2 = p / (NP - 1) * 0.72, cnt = p === NP - 1 ? n - done : Math.floor(areas[p] / tot * n); done += cnt;
      var phi0 = p * 2.399963 + 0.4, H = 0.6 + 0.62 * t2, span = 0.6 + 0.75 * t2, r0 = 0.03 + 0.3 * t2;
      var lean = 0.03 + 0.3 * Math.pow(t2, 1.3), flare = 0.02 + 0.5 * Math.pow(t2, 1.8), baseY = 0.28 * (1 - t2) - 0.3;
      for (var k = 0; k < cnt; k++) {
        var v = Math.sqrt((k + 0.5) / cnt), u = rnd() * 2 - 1;
        var vMax = 1 - 0.2 * u * u; if (v > vMax) v = vMax * (0.9 + 0.1 * rnd());
        var ang = phi0 + u * span * (0.75 + 0.3 * Math.sin(Math.PI * v));
        var bulge = 0.18 * H * Math.sin(Math.PI * v) * (1 - t2 * 0.5);
        var rad = r0 + H * (lean * v + flare * v * v * v) + bulge;
        var y = baseY + H * v * (1 - 0.35 * flare * v * v);
        var col = mixc(cA, cB, v * 0.7 + 0.15 * rnd()), shd = (p % 2 ? 0.82 : 1) * (0.75 + 0.25 * v);
        col = [col[0] * shd, col[1] * shd, col[2] * shd];
        B.add(xf([rad * Math.cos(ang) * sc, y * sc, rad * Math.sin(ang) * sc], c, tx, tz, yaw), xf([-Math.sin(ang), 0, Math.cos(ang)], null, tx, tz, yaw), xf([Math.cos(ang), 0.6, Math.sin(ang)], null, tx, tz, yaw), col, size, pid);
      }
    }
  }
  /* a flat daisy or sunflower disc: centre + petals */
  function discHead(B, nCenter, nPetals, c, sc, tx, tz, yaw, np, cCenter1, cCenter2, cPet1, cPet2, name, size, petLen) {
    var pid = B.partId(name + ' (centre)');
    for (var k = 0; k < nCenter; k++) {
      var r = 0.42 * Math.sqrt((k + 0.5) / nCenter), a = k * GA;
      B.add(xf([r * Math.cos(a) * sc, (0.08 * (1 - r / 0.42 * r / 0.42)) * sc, r * Math.sin(a) * sc], c, tx, tz, yaw), xf([-Math.sin(a), 0, Math.cos(a)], null, tx, tz, yaw), xf([0, 1, 0], null, tx, tz, yaw), mixc(cCenter1, cCenter2, r / 0.42), size, pid);
    }
    var per = Math.floor(nPetals / np), pidP = B.partId(name + ' (petals)');
    for (var p = 0; p < np; p++) {
      var th = p / np * Math.PI * 2, cnt = p === np - 1 ? nPetals - per * (np - 1) : per;
      for (k = 0; k < cnt; k++) {
        var v = (k + 0.5) / cnt, u = rnd() * 2 - 1, w = 0.2 * Math.sin(Math.PI * Math.min(1, v + 0.05));
        var rad = 0.4 + v * (petLen || 0.9), lat = u * w, ca = Math.cos(th), sa = Math.sin(th);
        var lp = [(rad * ca - lat * sa) * sc, (-0.12 * v * v) * sc, (rad * sa + lat * ca) * sc];
        B.add(xf(lp, c, tx, tz, yaw), xf([ca, 0, sa], null, tx, tz, yaw), xf([0, 1, 0], null, tx, tz, yaw), mixc(cPet1, cPet2, v), size, pidP);
      }
    }
  }
  function strapLeaf(B, n, base, yaw, len, wid, lean, cA, cB, name, size) {
    var pid = B.partId(name);
    for (var k = 0; k < n; k++) {
      var v = (k + 0.5) / n, u = rnd() * 2 - 1;
      var w = wid * Math.sin(Math.PI * Math.min(1, v * 0.9 + 0.1)) * (1 - v * 0.55);
      var h = len * v, out = lean * v * v * len;
      var lp = [out + u * w * 0.25, h, u * w];
      var curl = 0.18 * u * u * wid;
      lp[0] -= curl;
      B.add(xf(lp, base, 0, 0, yaw), xf([lean * 2 * v, 1, 0], null, 0, 0, yaw), xf([1, 0.2, 0], null, 0, 0, yaw), mixc(cA, cB, v * 0.6 + Math.abs(u) * 0.3), size, pid);
    }
  }

  function genTulip() {
    var B = new Builder(); seed = 41;
    var C = [0, 0.15, 0];
    var base = hex(0xffd84a), mid = PALC.tulip, tip = mixc(PALC.tulip, [1, 1, 1], 0.42), edge = mixc(PALC.tulip, [1, 1, 1], 0.8);
    cupHead(B, 15800, C, 1.25, 0, 0, 0, 6, mixc(base, mid, 0.35), mixc(mid, tip, 0.55), edge, 'petal', 0.05, 0.08);
    // the stamens deep in the cup
    var pidS = B.partId('the heart of the tulip');
    for (var k = 0; k < 900; k++) {
      var r = 0.28 * Math.sqrt((k + 0.5) / 900), a = k * GA;
      B.add([C[0] + r * Math.cos(a), C[1] + 0.25 + 0.5 * (1 - r / 0.28) * (k % 3 ? 0.3 : 1), C[2] + r * Math.sin(a)], [-Math.sin(a), 0, Math.cos(a)], [0, 1, 0], mixc(hex(0x3a2a10), hex(0xffd84a), (k % 5) / 5), 0.04, pidS);
    }
    stemLine(B, 2100, [0, 0.2, 0], [0.15, -5.6, 0], 0.1, hex(0x8bc34a), hex(0x4c7322), 'the stem', 0.045, 0.12);
    strapLeaf(B, 1650, [0.05, -5.4, 0.05], 0.3, 4.2, 0.62, 0.16, hex(0x5d8a2a), hex(0x9cc84a), 'the long leaf', 0.05);
    strapLeaf(B, 1550, [-0.05, -5.5, -0.05], Math.PI + 0.4, 3.6, 0.58, 0.2, hex(0x5d8a2a), hex(0x9cc84a), 'the second leaf', 0.05);
    return B;
  }

  function genBouquet() {
    var B = new Builder(); seed = 57;
    var pink = hex(0xff7aa2), red = hex(0xd8284f), lilac = hex(0xb79ae8), white = hex(0xfff6ee);
    // centre sunflower
    discHead(B, 1500, 2300, [0, 1.55, 0.55], 0.8, 1.15, 0, 0, 18, hex(0x9bb34a), hex(0x6b3a12), hex(0xf2a900), hex(0xffd84a), 'the sunflower', 0.038, 0.95);
    // three roses
    roseHead(B, 2600, [-1.0, 1.25, 0.45], 0.78, 0.75, 0.5, 0.4, hex(0xa8123e), hex(0xff7090), 'the left rose', 0.036);
    roseHead(B, 2600, [1.0, 1.3, 0.4], 0.78, 0.75, -0.5, -0.6, hex(0xc0306a), hex(0xffb3c6), 'the right rose', 0.036);
    roseHead(B, 2400, [0.05, 0.7, 1.0], 0.66, 1.15, 0.05, 1.2, hex(0xd84a7a), hex(0xffd0dc), 'the front rose', 0.034);
    // three tulips standing up behind
    cupHead(B, 1300, [-0.6, 2.25, -0.35], 0.44, 0.15, 0.3, 0, 6, mixc(pink, hex(0xffd84a), 0.3), pink, white, 'a pink tulip petal', 0.034, 0);
    cupHead(B, 1300, [0.65, 2.3, -0.3], 0.44, 0.12, -0.32, 0.5, 6, mixc(lilac, white, 0.2), lilac, white, 'a lilac tulip petal', 0.034, 0);
    cupHead(B, 1200, [0.05, 2.65, -0.6], 0.42, 0.1, 0, 1.0, 6, mixc(red, hex(0xffd84a), 0.25), red, hex(0xffb3c6), 'a red tulip petal', 0.034, 0);
    // baby's breath: tiny white blooms all through
    var pidB = B.partId("the baby's breath");
    for (var k = 0; k < 1100; k++) {
      var cl = k % 30, ca = cl / 30 * Math.PI * 2 + 0.3, cr = 1.35 + 0.35 * Math.sin(cl * 2.3);
      var cc = [Math.cos(ca) * cr * 0.9, 0.8 + 1.3 * ((cl * 7) % 10) / 10, Math.sin(ca) * cr * 0.6 - 0.15];
      var a = rnd() * Math.PI * 2, r = 0.16 * Math.sqrt(rnd());
      B.add([cc[0] + r * Math.cos(a), cc[1] + (rnd() - 0.5) * 0.18, cc[2] + r * Math.sin(a)], [1, 0, 0], [cc[0], 0.4, cc[2] + 1], mixc(white, hex(0xffe4ee), rnd() * 0.5), 0.03, pidB);
    }
    // leaves poking out
    leafPoints(B, 500, [-1.1, 0.45, 0.2], 0.2, 1.1, 0.36, 0.25, hex(0x9cc84a), hex(0x4f7a2a), 'a leaf on the left', 0.036, false, Math.PI - 0.2);
    leafPoints(B, 500, [1.1, 0.5, 0.2], 0.2, 1.1, 0.36, 0.25, hex(0x9cc84a), hex(0x4f7a2a), 'a leaf on the right', 0.036, false, 0.2);
    // wrapping paper cone, with a folded rim
    var pidW = B.partId('the wrapping paper'), wrapA = PALC.paper, wrapB = PALC.pale;
    for (k = 0; k < 2700; k++) {
      var f = (k + 0.5) / 2700, y = lerp(0.55, -2.9, Math.pow(f, 0.85));
      var t = (0.55 - y) / 3.45, rad = lerp(1.45, 0.3, t), an = k * GA;
      if (Math.sin(an) > 0.35 && y > -0.2) continue;
      var pleat = 0.05 * Math.sin(an * 9);
      var cw = mixc(wrapA, wrapB, 0.5 + 0.5 * Math.sin(an * 9)); var shade = 0.82 + 0.18 * Math.cos(an - 1.2);
      B.add([(rad + pleat) * Math.cos(an), y, (rad + pleat) * Math.sin(an) * 0.85], [-Math.sin(an), 0, Math.cos(an)], [Math.cos(an), 0.3, Math.sin(an)], [cw[0] * shade, cw[1] * shade, cw[2] * shade], 0.068, pidW);
    }
    // ribbon and bow
    var pidR = B.partId('the ribbon'), rib = PALC.pink, ribD = PALC.rose;
    var ry = -2.0, rr = lerp(1.45, 0.3, (0.55 - ry) / 3.45) + 0.04;
    for (k = 0; k < 520; k++) { var a2 = k / 520 * Math.PI * 2, yy = ry + ((k % 4) - 1.5) * 0.035; B.add([rr * Math.cos(a2), yy, rr * Math.sin(a2) * 0.85], [-Math.sin(a2), 0, Math.cos(a2)], [Math.cos(a2), 0, Math.sin(a2)], mixc(rib, ribD, 0.3), 0.034, pidR); }
    var bc = [0, ry, rr * 0.85 + 0.05];
    for (k = 0; k < 700; k++) {
      var side = k % 2 ? 1 : -1, tt = (k >> 1) / 350, loopA = tt * Math.PI * 2;
      var lx = side * (0.1 + 0.42 * (1 - Math.cos(loopA)) * 0.5 + 0.1 * Math.sin(loopA)), ly = 0.2 * Math.sin(loopA);
      if (k > 560) { lx = side * (0.05 + 0.18 * tt); ly = -0.2 - 0.9 * tt; }
      B.add([bc[0] + lx, bc[1] + ly, bc[2] + 0.04 * Math.cos(loopA)], [1, 0, 0], [0, 0, 1], mixc(rib, ribD, 0.5 + 0.5 * Math.sin(loopA)), 0.034, pidR);
    }
    // stems peeking out below
    var pidT = B.partId('the stems');
    for (k = 0; k < 22000 - B.n; k++) {
      var s = k % 9, sa = s / 9 * Math.PI * 2, sr = 0.18 * Math.sqrt((s + 1) / 9);
      var tt2 = rnd(), y3 = lerp(-2.8, -5.2, tt2), an2 = rnd() * Math.PI * 2;
      B.add([sr * Math.cos(sa) + 0.035 * Math.cos(an2), y3, sr * Math.sin(sa) + 0.035 * Math.sin(an2)], [0, 1, 0], [Math.cos(an2), 0, Math.sin(an2)], mixc(hex(0x6e9a34), hex(0x4c7322), tt2), 0.036, pidT);
    }
    return B;
  }

  function genScatter() {
    /* a soft 3D heart, sampled inside the classic heart curve */
    var pos = new Float32Array(N * 3); seed = 99; var P = [], i, j;
    for (i = 0; i < 90; i++) { var t = i / 90 * Math.PI * 2; P.push([16 * Math.pow(Math.sin(t), 3) / 16, (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16]); }
    function inside(x, y) { var c = false; for (var a = 0, b = 89; a < 90; b = a++) if ((P[a][1] > y) !== (P[b][1] > y) && x < (P[b][0] - P[a][0]) * (y - P[a][1]) / (P[b][1] - P[a][1]) + P[a][0]) c = !c; return c; }
    for (i = 0; i < N; i++) {
      var x = 0, y = 0; for (j = 0; j < 40; j++) { x = (rnd() * 2 - 1) * 0.93; y = rnd() * 1.85 - 1.08; if (inside(x * 1.12, y) && inside(x * 0.9, y)) break; }
      var r = rnd() < 0.55 ? 1 : Math.sqrt(rnd()), d = (rnd() < 0.5 ? -1 : 1) * r * 0.42 * Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(x) / 1.02, 2.4))) * Math.sqrt(Math.max(0.02, 1 - Math.pow(Math.abs(y + 0.05) / 1.05, 3)));
      pos[i * 3] = x * 2.75; pos[i * 3 + 1] = y * 2.75 - 0.45; pos[i * 3 + 2] = d * 2.75;
    }
    return pos;
  }


  /* their name, written in 3D by the words themselves */
  function genName(text) {
    var B = new Builder(); seed = 77; var pid = B.partId('the name');
    var c = document.createElement('canvas'), g = c.getContext('2d'), fs = 200, F = '600 200px "Dancing Script", "Young Serif", sans-serif';
    g.font = F; var t = text, words = text.split(/\s+/), lines = [t];
    if (g.measureText(t).width > 900 && words.length > 1) { var h = Math.ceil(words.length / 2); lines = [words.slice(0, h).join(' '), words.slice(h).join(' ')]; }
    var w = Math.max.apply(null, lines.map(function (l) { return g.measureText(l).width; })) + 80; c.width = Math.min(2000, Math.ceil(w)); c.height = lines.length * 250 + 70;
    g.font = F; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; var sq = Math.min(1, 2000 / w); g.save(); g.scale(sq, 1);
    lines.forEach(function (l, i) { g.fillText(l, c.width / sq / 2, 160 + i * 240); }); g.restore();
    var d = g.getImageData(0, 0, c.width, c.height).data, on = []; for (var y = 0; y < c.height; y += 2) for (var x = 0; x < c.width; x += 2) if (d[(y * c.width + x) * 4 + 3] > 120) on.push(x, y);
    var n = on.length / 2 || 1, k = 4.9 / c.width, a = PALC.accent, b = PALC.pop;
    var sz = clamp(Math.sqrt(n * 4 * k * k / N) * 2.4, 0.024, 0.07);
    for (var i = 0; i < N; i++) {
      var j = Math.floor(rnd() * n) * 2, px = (on[j] || 0) + rnd() * 2 - c.width / 2, py = c.height / 2 - (on[j + 1] || 0) + rnd() * 2, layer = (rnd() - 0.5), col = mixc(a, b, clamp(px / c.width + 0.5 + (rnd() - 0.5) * 0.3, 0, 1));
      col = mixc(col, [1, 1, 1], rnd() < 0.12 ? 0.6 : 0.08); var sh = 0.72 + 0.28 * (layer + 0.5) * 2;
      B.add([px * k, py * k - 0.7, layer * 0.34], [1, 0, 0], [0, 0, 1], [col[0] * sh, col[1] * sh, col[2] * sh], sz, pid);
    }
    return B;
  }

  var VS = [
    'precision highp float;',
    'attribute vec2 aCorner; attribute vec3 aPosA, aPosB, aPosC, aTanA, aTanB, aCol; attribute vec4 aMisc;',
    'uniform mat4 uView, uProj; uniform vec3 uFrom, uTo; uniform float uP, uZoom, uSel, uFocus, uTime, uPass;',
    'uniform vec3 uC1, uC2; uniform float uBig; uniform vec4 uAsp[16];',
    'varying vec2 vUv; varying vec3 vColor; varying float vAlpha;',
    'vec3 unpack(float c){ return vec3(floor(c/65536.0), mod(floor(c/256.0),256.0), mod(c,256.0))/255.0; }',
    'float aspect(float l){ int i=int(floor(l/4.0+0.01)); float j=mod(l,4.0); vec4 v=uAsp[0];',
    '  for(int k=0;k<16;k++){ if(k==i) v=uAsp[k]; }',
    '  return j<0.5?v.x:(j<1.5?v.y:(j<2.5?v.z:v.w)); }',
    'void main(){',
    '  float lang=aMisc.x, rnd=aMisc.w;',
    '  float st=rnd*0.42; float local=smoothstep(st, st+0.58, uP);',
    '  vec3 w=mix(uFrom,uTo,local);',
    '  vec3 far=vec3(cos(rnd*400.0),sin(rnd*917.0),sin(rnd*400.0))*(3.0+rnd*9.0); vec3 p=aPosA*w.x+aPosB*w.y+mix(aPosC,far,uBig)*w.z;',
    '  float sw=sin(local*3.14159);',
    '  float ra=sw*(rnd-0.5)*2.2; float cs=cos(ra), sn=sin(ra);',
    '  p=vec3(p.x*cs-p.z*sn, p.y, p.x*sn+p.z*cs)+vec3(0.0,sw*0.6*(rnd-0.3),0.0);',
    '  p+=w.z*vec3(sin(uTime*0.6+rnd*40.0), cos(uTime*0.5+rnd*30.0), sin(uTime*0.4+rnd*20.0))*0.06;',
    '  vec3 t=aTanA*w.x+aTanB*w.y+vec3(1.0,0.0,0.0)*w.z;',
    '  float sz=aMisc.y*w.x+aMisc.z*w.y+0.05*w.z; float sway=(1.0-uZoom)*smoothstep(-5.6,2.5,p.y)*0.05; p.x+=sin(uTime*0.9+p.y*0.55)*sway; p.z+=cos(uTime*0.7+p.y*0.5)*sway*0.7;',
    '  vec3 ca=unpack(aCol.x), cb=unpack(aCol.y);',
    '  vec3 cc=mix(uC1, uC2, step(0.5,fract(rnd*7.0)));',
    '  vec3 col=ca*w.x+cb*w.y+cc*w.z;',
    '  vec4 vp=uView*vec4(p,1.0);',
    '  vec2 vt=(uView*vec4(t,0.0)).xy; float ang=atan(vt.y, vt.x+1e-5);',
    '  if(ang>1.5708) ang-=3.14159; if(ang<-1.5708) ang+=3.14159;',
    '  ang*=1.0-uZoom;',
    '  float asp=aspect(lang);',
    '  float isSel=1.0-step(0.5,abs(aCol.z-uSel));',
    '  sz*=mix(1.0,0.42,uZoom)*mix(1.0,1.5,isSel);',
    '  float hs=asp>5.5?5.5/asp:min(1.7,sqrt(max(1.0,3.2/max(asp,0.001)))); float hv=sz*hs; float wv=hv*asp;',
    '  vec2 off=aCorner*vec2(wv,hv)*mix(1.0,0.72,uPass); float c2=cos(ang), s2=sin(ang);',
    '  vp.xy+=vec2(off.x*c2-off.y*s2, off.x*s2+off.y*c2);',
    '  vp.z+=isSel*0.04; vp.z-=uPass*(sz*2.5+0.01)*(1.0-isSel); if(uPass>0.5&&isSel>0.5) vp.z+=1e4;',
    '  float depth=-vp.z;',
    '  float behind=clamp((depth-uFocus)/(uFocus*0.9+0.6),0.0,1.0);',
    '  vAlpha=mix(1.0,0.28,behind)*smoothstep(0.03,0.22,depth);',
    '  vAlpha*=mix(0.92,1.0,isSel);',
    '  float tw=pow(max(0.0,sin(uTime*(0.7+rnd*1.3)+rnd*90.0)),24.0)*(1.0-uZoom); col+=tw*0.45; col*=mix(1.12,1.0,uZoom);',
    '  col=mix(col, vec3(1.0,0.9,0.45), isSel); vAlpha=mix(vAlpha,1.0,isSel);',
    '  if(uSel>=0.0) vAlpha*=mix(0.4,1.0,isSel);',
    '  vColor=col;',
    '  float cx=mod(lang,2.0), cy=floor(lang/2.0+0.01);',
    '  vUv=vec2((cx+(aCorner.x+0.5)*asp*64.0/1024.0)/2.0, (cy+(0.5-aCorner.y))/32.0);',
    '  gl_Position=uProj*vp;',
    '}'
  ].join('\n');
  var FS = [
    'precision mediump float; uniform sampler2D uTex; varying vec2 vUv; varying vec3 vColor; varying float vAlpha;',
    'void main(){ float a=texture2D(uTex,vUv).a*vAlpha; if(a<0.01) discard; gl_FragColor=vec4(vColor*a,a); }'
  ].join('\n');


  function mount(cv, o) {
    var cfg = o.cfg || G.C, X = LW.ctx(cfg), look = window.LOOK, pal = look.P(cfg), API = {}, still = !!o.still, dead = false;
    PALC = { paper: rgb('#fff3e2'), pale: rgb(look.mix(pal.pop, '#ffffff', 0.62)), pink: rgb(pal.pop), rose: rgb(look.mix(pal.pop, '#200010', 0.3)), accent: rgb(pal.accent), pop: rgb(pal.pop), tulip: rgb(pal.pop) };
    var mode = o.mode || LW.modes(X)[0][0], ROWS, NL;
    var gl, ext, prog, dprog, loc = {}, dl = {}, bufs = {}, dbuf, tex, data, colArr, miscArr, slotA = 0, slotB = 1, W = 1, H = 1, dpr = Math.min(window.devicePixelRatio || 1, o.maxDpr || 2), run = false, raf = 0, last = 0, time = 0;
    var aspects = new Float32Array(64), view = new Float32Array(16), proj = new Float32Array(16), fit = 12, FLOWER0 = { sunflower: 0, rose: 1, tulip: 2 }[look.get(cfg).flower]; if (FLOWER0 == null) FLOWER0 = 3;
    var shape = o.shape == null ? FLOWER0 : o.shape, key = shape < 5 ? shape : FLOWER0, morph = { from: [0, 0, 1], to: [1, 0, 0], p: o.opening || still ? 1 : 0, dur: 3 }, sel = -1, shiftV = o.still ? 0 : 0.13, shiftT = 0, big = 0, tour = null, seq = null, idle = 0;
    var cam = { yaw: 0, pitch: 0.12, dist: 12, tx: 0, ty: -0.9, tz: 0 }, VIEWS = [{ p: 0.2, d: 1, y: -0.9 }, { p: 0.55, d: 0.84, y: -0.85 }, { p: 0.28, d: 0.96, y: -0.9 }, { p: 0.3, d: 0.86, y: -0.5 }, { p: 0.02, d: 0.86, y: -0.7 }, { p: 0.15, d: 0.9, y: -0.7 }];
    var MIN = 0.24;

    /* ---- words ---- */
    var FNT = 'Figtree, "Noto Sans Oriya", "Noto Sans Bengali", sans-serif';
    function rows() {
      var P = LW.phrases(X, mode);
      if (P) { ROWS = P.map(function (r) { return { l: r[0], w: r[1], code: r[2], f: '600 44px ' + FNT }; }); }
      else {
        var n = X.nm, U = n.toLocaleUpperCase(), st = [['in handwriting', n, '700 52px Caveat'], ['in fine script', n, '600 50px "Dancing Script"'], ['in classic print', n, '400 44px "Young Serif"'], ['in soft italics', n, 'italic 500 46px "Playfair Display"'], ['in round letters', n, '600 44px Fredoka'], ['in plain letters', n, '600 44px Figtree'], ['in capitals', U, '800 40px Figtree', U !== n], ['in elegant print', n, '500 46px "Playfair Display"'], ['in bold letters', n, '800 44px Figtree']];
        ROWS = st.filter(function (s) { return s.length < 4 || s[3]; }).map(function (s) { return { l: s[0], w: s[1], code: 'en', f: s[2] + ', ' + FNT }; });
      }
      NL = ROWS.length;
    }
    function atlas() {
      var c = document.createElement('canvas'), cw = 1024, ch = 64; c.width = c.height = 2048; var g = c.getContext('2d'); g.fillStyle = '#fff'; g.textBaseline = 'middle';
      ROWS.forEach(function (r, i) {
        var f = r.f; g.font = f; var w = g.measureText(r.w).width + 14; if (w > cw - 8) { f = f.replace(/(\d+)px/, function (m, n) { return Math.floor(n * (cw - 8) / w) + 'px'; }); g.font = f; w = g.measureText(r.w).width + 14; }
        var x = (i % 2) * cw, y = (i >> 1) * ch; g.save(); g.beginPath(); g.rect(x, y, cw, ch); g.clip(); g.fillText(r.w, x + 7, y + ch / 2 + 2); g.restore(); aspects[i] = Math.max(0.6, Math.min(w, cw) / ch);
      });
      return c;
    }
    function putAtlas() {
      var a = atlas(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.ALPHA, gl.ALPHA, gl.UNSIGNED_BYTE, a); gl.generateMipmap(gl.TEXTURE_2D); a.width = a.height = 1;
      gl.useProgram(prog); gl.uniform4fv(loc.uAsp, aspects);
    }
    function langs() { for (var i = 0; i < N; i++) data.lang[i] = (i * 31 + Math.floor(i / 50)) % NL; }

    /* ---- GL ---- */
    function comp(t, s) { var h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h)); return h; }
    function link(v, f, first) { var p = gl.createProgram(); gl.attachShader(p, comp(gl.VERTEX_SHADER, v)); gl.attachShader(p, comp(gl.FRAGMENT_SHADER, f)); gl.bindAttribLocation(p, 0, first); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); return p; }
    function buf(arr, name, size) { var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW); return { b: b, l: gl.getAttribLocation(prog, name), n: size, i: name !== 'aCorner' }; }
    var LIST = [];
    function bind() { LIST.forEach(function (q) { if (q.l < 0) return; gl.bindBuffer(gl.ARRAY_BUFFER, q.b); gl.enableVertexAttribArray(q.l); gl.vertexAttribPointer(q.l, q.n, gl.FLOAT, false, 0, 0); ext.vertexAttribDivisorANGLE(q.l, q.i ? 1 : 0); }); }
    function unbind() { LIST.forEach(function (q) { if (q.l < 0) return; ext.vertexAttribDivisorANGLE(q.l, 0); if (q.l > 0) gl.disableVertexAttribArray(q.l); }); }
    function initGL() {
      gl = cv.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance' }); if (!gl) throw new Error('no webgl');
      ext = gl.getExtension('ANGLE_instanced_arrays'); if (!ext) throw new Error('no instancing');
      prog = link(VS, FS, 'aCorner'); ['uView', 'uProj', 'uFrom', 'uTo', 'uP', 'uZoom', 'uSel', 'uFocus', 'uTime', 'uAsp', 'uTex', 'uPass', 'uC1', 'uC2', 'uBig'].forEach(function (n) { loc[n] = gl.getUniformLocation(prog, n); });
      dprog = link('precision highp float; attribute vec4 aP; uniform mat4 uView,uProj; uniform float uTime,uPx; varying float vA; void main(){ vec3 p=aP.xyz; p.y=mod(p.y+uTime*(0.05+aP.w*0.12)+8.0,16.0)-8.0; p.x+=sin(uTime*0.3+aP.w*50.0)*0.5; vec4 v=uView*vec4(p,1.0); gl_Position=uProj*v; gl_PointSize=clamp(uPx*(0.03+aP.w*0.07)/-v.z,1.0,46.0); vA=(0.10+0.35*aP.w)*(0.6+0.4*sin(uTime*(0.6+aP.w)+aP.w*60.0))*smoothstep(0.3,2.0,-v.z); }',
        'precision mediump float; uniform vec3 uC; varying float vA; void main(){ float d=length(gl_PointCoord-0.5); float a=smoothstep(0.5,0.0,d); a*=a*vA; gl_FragColor=vec4(uC*a,a*0.4); }', 'aP');
      ['uView', 'uProj', 'uTime', 'uPx', 'uC'].forEach(function (n) { dl[n] = gl.getUniformLocation(dprog, n); });
      var du = new Float32Array(260 * 4); seed = 303; for (var i = 0; i < 260; i++) { du[i * 4] = (rnd() - 0.5) * 16; du[i * 4 + 1] = (rnd() - 0.5) * 16; du[i * 4 + 2] = (rnd() - 0.5) * 14; du[i * 4 + 3] = rnd(); }
      dbuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, dbuf); gl.bufferData(gl.ARRAY_BUFFER, du, gl.STATIC_DRAW);
      gl.useProgram(prog); tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      var an = gl.getExtension('EXT_texture_filter_anisotropic'); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(4, gl.getParameter(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
      putAtlas(); gl.uniform1i(loc.uTex, 0); gl.uniform3fv(loc.uC1, PALC.accent); gl.uniform3fv(loc.uC2, PALC.pop);
      var A = data.shapes[slotA], Bq = data.shapes[slotB]; colArr = new Float32Array(N * 3); miscArr = new Float32Array(N * 4);
      for (i = 0; i < N; i++) { colArr[i * 3] = A.col[i]; colArr[i * 3 + 1] = Bq.col[i]; colArr[i * 3 + 2] = i; miscArr[i * 4] = data.lang[i]; miscArr[i * 4 + 1] = A.size[i]; miscArr[i * 4 + 2] = Bq.size[i]; miscArr[i * 4 + 3] = data.rand[i]; }
      LIST = [buf(new Float32Array([-0.5, -0.5, 0.5, -0.5, -0.5, 0.5, 0.5, -0.5, 0.5, 0.5, -0.5, 0.5]), 'aCorner', 2), bufs.posA = buf(A.pos, 'aPosA', 3), bufs.posB = buf(Bq.pos, 'aPosB', 3), buf(data.scatter, 'aPosC', 3), bufs.tanA = buf(A.tan, 'aTanA', 3), bufs.tanB = buf(Bq.tan, 'aTanB', 3), bufs.col = buf(colArr, 'aCol', 3), bufs.misc = buf(miscArr, 'aMisc', 4)];
      gl.depthFunc(gl.LEQUAL); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.clearColor(0, 0, 0, 0);
    }
    function up(b, d) { gl.bindBuffer(gl.ARRAY_BUFFER, b.b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, d); }
    function setSlot(s, idx) { var sh = data.shapes[idx]; if (s) slotB = idx; else slotA = idx; for (var i = 0; i < N; i++) { colArr[i * 3 + s] = sh.col[i]; miscArr[i * 4 + 1 + s] = sh.size[i]; } up(s ? bufs.posB : bufs.posA, sh.pos); up(s ? bufs.tanB : bufs.tanA, sh.tan); up(bufs.col, colArr); up(bufs.misc, miscArr); }

    /* ---- matrices ---- */
    function persp(out, fy, a, n, f, sy) { var q = 1 / Math.tan(fy / 2), nf = 1 / (n - f); out.fill(0); out[0] = q / a; out[5] = q; out[10] = (f + n) * nf; out[11] = -1; out[14] = 2 * f * n * nf; out[9] = sy || 0; }
    function lookAt(out, e, t) {
      var zx = e[0] - t[0], zy = e[1] - t[1], zz = e[2] - t[2], l = Math.hypot(zx, zy, zz); zx /= l; zy /= l; zz /= l; var xx = zz, xz = -zx; l = Math.hypot(xx, xz) || 1; xx /= l; xz /= l; var yx = zy * xz, yy = zz * xx - zx * xz, yz = -zy * xx;
      out[0] = xx; out[1] = yx; out[2] = zx; out[3] = 0; out[4] = 0; out[5] = yy; out[6] = zy; out[7] = 0; out[8] = xz; out[9] = yz; out[10] = zz; out[11] = 0; out[12] = -(xx * e[0] + xz * e[2]); out[13] = -(yx * e[0] + yy * e[1] + yz * e[2]); out[14] = -(zx * e[0] + zy * e[1] + zz * e[2]); out[15] = 1;
    }
    function zoomT() { return clamp((Math.log(fit * 0.7) - Math.log(cam.dist)) / (Math.log(fit * 0.7) - Math.log(0.55)), 0, 1); }
    function posOf(i) { var w = morph.to, r = [0, 0, 0], A = data.shapes[slotA].pos, B = data.shapes[slotB].pos, C = data.scatter; for (var k = 0; k < 3; k++) r[k] = A[i * 3 + k] * w[0] + B[i * 3 + k] * w[1] + C[i * 3 + k] * w[2]; return r; }
    function nrmOf(i) { var w = morph.to; if (w[2] > 0.5) { var p = posOf(i); return norm([p[0], 0.2, p[2] + 2]); } var n = (w[0] > 0.5 ? data.shapes[slotA] : data.shapes[slotB]).nrm; return [n[i * 3], n[i * 3 + 1], n[i * 3 + 2]]; }
    function project(p) { var v = view, x = v[0] * p[0] + v[4] * p[1] + v[8] * p[2] + v[12], y = v[1] * p[0] + v[5] * p[1] + v[9] * p[2] + v[13], z = v[2] * p[0] + v[6] * p[1] + v[10] * p[2] + v[14], w = -z; if (w <= 0.01) return null; return { x: (proj[0] * x / w * 0.5 + 0.5) * W, y: (1 - ((proj[5] * y + proj[9] * z) / w * 0.5 + 0.5)) * H, d: w }; }
    function hs(a) { return a > 5.5 ? 5.5 / a : Math.min(1.7, Math.sqrt(Math.max(1, 3.2 / a))); }
    function pick(sx, sy) {
      if (morph.p < 1) return null; var best = -1, bd = 1e9, near = -1, nd = 1e9, zt = zoomT(), A = data.shapes[slotA], B = data.shapes[slotB], w = morph.to, f = proj[5] * H / 2;
      for (var i = 0; i < N; i++) {
        var q = project(posOf(i)); if (!q) continue; var a = aspects[data.lang[i]], hv = (A.size[i] * w[0] + B.size[i] * w[1] + 0.05 * w[2]) * (1 - 0.58 * zt) * hs(a), hw = hv * a * f / q.d / 2, hh = Math.max(hv * f / q.d / 2, 7), dx = sx - q.x, dy = sy - q.y;
        if (Math.abs(dx) < hw + 4 && Math.abs(dy) < hh + 4 && q.d < bd) { bd = q.d; best = i; } var dd = dx * dx + dy * dy; if (dd < nd) { nd = dd; near = i; }
      }
      if (best < 0 && nd < 784) best = near; return best < 0 ? null : { p: posOf(best), i: best };
    }

    /* ---- reading progress: kept per flower on this phone ---- */
    var bits = KEYS.map(function () { return new Uint8Array(Math.ceil(N / 8)); }), nRead = 0, saveT = 0, SAVED = still ? {} : G.load('flower_read', {});
    KEYS.forEach(function (k, j) { if (SAVED[k]) try { var s = atob(SAVED[k]); for (var i = 0; i < s.length && i < bits[j].length; i++) bits[j][i] = s.charCodeAt(i); } catch (e) { } });
    bits.forEach(function (b) { for (var i = 0; i < b.length; i++) { var v = b[i]; while (v) { nRead += v & 1; v >>= 1; } } });
    function mark(i) { var b = 1 << (i & 7), a = bits[key]; if (a[i >> 3] & b) return; a[i >> 3] |= b; nRead++; if (o.onRead) o.onRead(nRead); clearTimeout(saveT); saveT = setTimeout(function () { var r = {}; KEYS.forEach(function (k, j) { var s = ''; for (var q = 0; q < bits[j].length; q++) s += String.fromCharCode(bits[j][q]); if (nRead) r[k] = btoa(s); }); G.save('flower_read', r); }, 500); }

    function select(i, fast) {
      if (i < 0 || i >= N || morph.p < 1) return; sel = i; mark(i); var p = posOf(i), n = nrmOf(i), sh = morph.to[2] > 0.5 ? null : (morph.to[0] > 0.5 ? data.shapes[slotA] : data.shapes[slotB]);
      Z.flyTo({ yaw: Math.atan2(n[0], n[2]), pitch: clamp(Math.asin(clamp(n[1], -1, 1)), -1.1, 1.1), dist: 0.85, tx: p[0], ty: p[1], tz: p[2] }, fast ? 0.9 : 1.4); shiftT = 1;
      var r = ROWS[data.lang[i]]; if (o.onSelect) o.onSelect({ i: i, n: i + 1, lang: r.l, word: r.w, code: r.code, part: sh ? sh.parts[sh.part[i]] : 'a heart of drifting words', shape: NAMES[shape], msg: LW.message(X, mode, i + 1) });
    }
    function clear(quiet) { if (sel < 0) { return; } sel = -1; shiftT = 0; API.tour(false); if (o.onClose && !quiet) o.onClose(); }
    function home() { var v = VIEWS[shape]; return { dist: fit * v.d, tx: 0, ty: v.y, tz: 0, pitch: v.p }; }
    function whole() { clear(); var h = home(); Z.flyTo({ yaw: Math.round(cam.yaw / (Math.PI * 2)) * Math.PI * 2, pitch: h.pitch, dist: h.dist, tx: 0, ty: h.ty, tz: 0 }, 1.5); }
    function setShape(s, dur, quiet) {
      if (s === shape && morph.p >= 1) return; clear(); var cur = morph.to[2] > 0.5 ? -1 : (morph.to[0] > 0.5 ? slotA : slotB);
      if (s === 5) { if (cur >= 0 && cur !== slotA) setSlot(0, cur); morph.from = cur < 0 ? [0, 0, 1] : [1, 0, 0]; morph.to = [0, 0, 1]; }
      else if (cur < 0) { setSlot(0, s); morph.from = [0, 0, 1]; morph.to = [1, 0, 0]; }
      else { if (cur !== slotA) setSlot(0, cur); setSlot(1, s); morph.from = [1, 0, 0]; morph.to = [0, 1, 0]; }
      morph.p = 0; morph.dur = dur || 2.8; shape = s; if (s < 5) key = s; if (o.onShape) o.onShape(s); if (!quiet) { G.sfx('whoosh'); G.vib(12); } whole();
    }
    function setMode(m) { mode = m; clear(); rows(); langs(); for (var i = 0; i < N; i++) miscArr[i * 4] = data.lang[i]; up(bufs.misc, miscArr); putAtlas(); }

    var Z = DZ(cv, { cam: cam, min: MIN, max: function () { return fit * 1.45; }, home: home, fov: 50, shift: function () { return shiftV; }, pick: pick, start: function () { idle = 0; API.tour(false); if (seq) API.skip(); },
      tap: function (h) { if (seq) return API.skip(); if (h) select(h.i); else clear(); }, change: function () { if (o.onZoom) o.onZoom(zoomT()); } });
    if (still) Z.off = true;

    /* ---- drawing ---- */
    function resize() { var r = cv.getBoundingClientRect(); W = Math.max(1, r.width); H = Math.max(1, r.height); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); var hv = Math.tan(25 * Math.PI / 180), hh = hv * W / H; var old = fit; fit = Math.max(4.6 / hv, 2.9 / hh) * (o.pad || (still ? 1.02 : 1.12)); if (!Z.busy() && sel < 0 && Math.abs(cam.dist / old - VIEWS[shape].d) < 0.02 || !last) { var h = home(); cam.dist = h.dist; cam.pitch = h.pitch; cam.ty = h.ty; } }
    var acc = 0, cnt = 0, cool = 2;
    function draw() {
      lookAt(view, Z.eye(), [cam.tx, cam.ty, cam.tz]); persp(proj, 50 * Math.PI / 180, W / H, 0.02, 80, shiftV > 0.001 ? -shiftV : 0);
      gl.viewport(0, 0, cv.width, cv.height); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.useProgram(dprog); gl.disable(gl.DEPTH_TEST); gl.bindBuffer(gl.ARRAY_BUFFER, dbuf); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0); ext.vertexAttribDivisorANGLE(0, 0);
      gl.uniformMatrix4fv(dl.uView, false, view); gl.uniformMatrix4fv(dl.uProj, false, proj); gl.uniform1f(dl.uTime, time); gl.uniform1f(dl.uPx, cv.height); gl.uniform3fv(dl.uC, PALC.accent); gl.drawArrays(gl.POINTS, 0, 260);
      gl.useProgram(prog); gl.enable(gl.DEPTH_TEST); bind();
      gl.uniformMatrix4fv(loc.uView, false, view); gl.uniformMatrix4fv(loc.uProj, false, proj); gl.uniform3fv(loc.uFrom, morph.from); gl.uniform3fv(loc.uTo, morph.to); gl.uniform1f(loc.uP, ease(morph.p)); gl.uniform1f(loc.uZoom, zoomT()); gl.uniform1f(loc.uSel, sel); gl.uniform1f(loc.uFocus, cam.dist); gl.uniform1f(loc.uTime, time); gl.uniform1f(loc.uBig, big);
      gl.colorMask(false, false, false, false); gl.depthMask(true); gl.uniform1f(loc.uPass, 1); ext.drawArraysInstancedANGLE(gl.TRIANGLES, 0, 6, N);
      gl.colorMask(true, true, true, true); gl.depthMask(false); gl.uniform1f(loc.uPass, 0); ext.drawArraysInstancedANGLE(gl.TRIANGLES, 0, 6, N); unbind();
    }
    function frame(t) {
      if (!run) return; raf = requestAnimationFrame(frame); if (G.paused || document.hidden) { last = 0; return; }
      var raw = last ? (t - last) / 1000 : 0.016, dt = Math.min(raw, 0.05); if (o.fps && last && raw < 1 / o.fps - 0.004) return; last = t; time += dt; idle += dt;
      if (raw < 0.25) { acc += raw; cnt++; if (cool > 0) cool -= raw; else if (cnt >= 45) { if (acc / cnt > 0.027 && dpr > 1) { dpr = Math.max(1, dpr - 0.25); resize(); cool = 1.5; } acc = cnt = 0; } }
      if (morph.p < 1) morph.p = Math.min(1, morph.p + dt / morph.dur);
      if (seq) { seq.t += dt; while (seq && seq.list.length && seq.t >= seq.list[0][0]) { var f = seq.list.shift()[1]; f(); } }
      Z.update(dt); if (!Z.busy() && sel < 0 && (still || idle > 1.5) && Z.isFar() && shape !== 4) cam.yaw += dt * 0.09; else if (shape === 4 && !Z.busy() && sel < 0 && Z.isFar()) cam.yaw += (Math.sin(time * 0.5) * 0.28 - (cam.yaw - Math.round(cam.yaw / 6.28318) * 6.28318)) * Math.min(1, dt * 1.5);
      shiftV = lerp(shiftV, shiftT ? 0.42 : still ? 0 : 0.13, Math.min(1, dt * 5)); draw();
    }
    API.start = function () { if (run || dead || !gl) return; run = true; last = 0; resize(); raf = requestAnimationFrame(frame); };
    API.stop = function () { run = false; cancelAnimationFrame(raf); };
    API.shape = setShape; API.mode = setMode; API.select = select; API.close = function () { clear(true); }; API.whole = whole; API.zoom = Z; API.cam = cam; API.step = function (d) { select(sel < 0 ? 0 : (sel + d + N) % N, true); };
    API.state = function () { return { shape: shape, mode: mode, sel: sel, p: morph.p, zoom: zoomT(), read: nRead, seq: !!seq, x: X, dpr: dpr, fit: fit }; };
    API.screen = function (i) { return project(posOf(i)); };
    API.tour = function (on) { if (on === undefined) on = !tour; if (!on) { if (tour) { clearInterval(tour); tour = null; if (o.onTour) o.onTour(false); } return; } if (tour || morph.p < 1) return; tour = 1; select(sel < 0 ? 0 : sel); tour = setInterval(function () { if (!G.paused && !document.hidden) select((sel + 1) % N, true); }, 3600); if (o.onTour) o.onTour(true); };
    /* the opening: from the dark, into their name, into their flower */
    API.opening = function (done) {
      seq = { t: 0, done: done, list: [[2.6, function () { G.sfx('bell'); }], [6, function () { big = 0; setShape(FLOWER0, 3.4, true); G.sfx('whoosh'); G.vib(20); }], [9.8, function () { var d = seq && seq.done; seq = null; if (d) d(); }]] };
      big = 1; shape = 4; key = 4; setSlot(0, 4); morph.from = [0, 0, 1]; morph.to = [1, 0, 0]; morph.p = 0; morph.dur = 4; var h = home(); cam.dist = h.dist * 0.75; cam.yaw = -1.1; cam.pitch = 0.35; cam.ty = h.ty; Z.flyTo({ dist: h.dist, yaw: 0, pitch: 0.02 }, 4); if (o.onShape) o.onShape(4);
    };
    API.skip = function () { if (!seq) return; var d = seq.done; seq = null; big = 0; if (shape !== FLOWER0) setShape(FLOWER0, 1.6, true); if (d) d(); };
    /* a tall picture of the flower on their colours */
    API.picture = function (w, h) {
      var od = dpr, ow = W, oh = H, c = document.createElement('canvas'); c.width = w; c.height = h; var g = c.getContext('2d'), bg = g.createRadialGradient(w / 2, h * 0.42, 0, w / 2, h * 0.42, h * 0.62); bg.addColorStop(0, look.mix(pal.main, pal.bg, 0.45)); bg.addColorStop(1, pal.bg); g.fillStyle = bg; g.fillRect(0, 0, w, h);
      var s = shiftV, cd = cam.dist, of = fit; cv.width = w; cv.height = h; W = w; H = h; var hv = Math.tan(25 * Math.PI / 180); if (Z.isFar()) cam.dist = Math.max(4.6 / hv, 2.9 / (hv * w / h)) * VIEWS[shape].d * 1.06; shiftV = 0; draw(); g.drawImage(cv, 0, 0); cam.dist = cd; shiftV = s; W = ow; H = oh; fit = of; dpr = od; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); draw(); return c;
    };
    API.destroy = function () { dead = true; API.stop(); removeEventListener('resize', resize); var x = gl && gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); };
    var fonts = document.fonts ? Promise.all(['600 44px Figtree', '800 44px Figtree', '700 52px Caveat', '600 50px "Dancing Script"', '400 44px "Young Serif"', 'italic 500 46px "Playfair Display"', '500 46px "Playfair Display"', '600 44px Fredoka'].map(function (f) { return document.fonts.load(f, X.nm || 'Aa'); }).concat([document.fonts.load('44px "Noto Sans Oriya"', 'ମୁଁ'), document.fonts.load('44px "Noto Sans Bengali"', 'মই')])).catch(function () { }) : Promise.resolve();
    API.ready = fonts.then(function () {
      if (dead) return;
      rows(); var rand = new Float32Array(N); seed = 5; for (var i = 0; i < N; i++) rand[i] = rnd(); data = { lang: new Uint8Array(N), rand: rand, scatter: genScatter() }; langs();
      var gens = [genSunflower, genRose, genTulip, genBouquet, function () { return genName(X.nm || X.call || 'Kizuna'); }]; data.shapes = gens.map(function (f, j) { return !still || j === shape || j === (shape ? 0 : 1) ? f() : null; });
      slotA = shape < 5 ? shape : FLOWER0; slotB = slotA ? 0 : 1; if (shape === 5) morph = { from: [0, 0, 1], to: [0, 0, 1], p: 1, dur: 1 }; initGL(); addEventListener('resize', resize); if (o.onRead) o.onRead(nRead);
      cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); API.stop(); }); cv.addEventListener('webglcontextrestored', function () { try { initGL(); API.start(); } catch (e) { } });
      if (o.opening) API.opening(o.opening); API.start(); return API;
    });
    return API;
  }
  return { mount: mount, N: N, NAMES: NAMES };
})();
