/* Kizuna Isles: 3D cel-shaded creature + trainer models (three.js), built from a genome. */
(function () {
  var M = window.KZM = {};
  var T = THREE;
  var grad = null;
  function gradMap() {
    if (grad) return grad;
    var d = new Uint8Array([90, 90, 90, 255, 170, 170, 170, 255, 255, 255, 255, 255]);
    grad = new T.DataTexture(d, 3, 1, T.RGBAFormat); grad.minFilter = grad.magFilter = T.NearestFilter; grad.needsUpdate = true; return grad;
  }
  var mats = {};
  M.toon = function (col, o) {
    o = o || {}; var k = col + (o.e || '') + (o.op || '');
    if (mats[k] && !o.unique) return mats[k];
    var m = new T.MeshToonMaterial({ color: col, gradientMap: gradMap() });
    if (o.e) { m.emissive = new T.Color(o.e); m.emissiveIntensity = o.ei || 0.6; }
    if (o.op) { m.transparent = true; m.opacity = o.op; }
    if (!o.unique) mats[k] = m; return m;
  };
  var inkM = {};
  function ink(col) { col = col || '#1a0f24'; return inkM[col] || (inkM[col] = new T.MeshBasicMaterial({ color: col, side: T.BackSide })); }
  /* a mesh with an inverted-hull outline */
  function part(geo, mat, out, inkCol) {
    var m = new T.Mesh(geo, mat); m.castShadow = true;
    if (out !== 0) { var o = new T.Mesh(geo, ink(inkCol)); o.scale.setScalar(1 + (out || 0.06)); m.add(o); m.userData.ink = o; }
    return m;
  }
  M.part = part;
  var SG = {}; function sph(seg) { seg = seg || 20; return SG[seg] || (SG[seg] = new T.SphereGeometry(1, seg, Math.round(seg * 0.75))); }
  function cone(r, h, s) { return new T.ConeGeometry(r, h, s || 10); }
  function cyl(r1, r2, h) { return new T.CylinderGeometry(r1, r2, h, 12); }

  /* anime eye texture */
  var eyeTex = {};
  function eyeT(col, glow) {
    var k = col + glow; if (eyeTex[k]) return eyeTex[k];
    var c = document.createElement('canvas'); c.width = c.height = 128; var x = c.getContext('2d');
    x.fillStyle = '#fff'; x.beginPath(); x.ellipse(64, 64, 60, 62, 0, 0, 7); x.fill();
    var g = x.createLinearGradient(0, 8, 0, 120); g.addColorStop(0, '#05030a'); g.addColorStop(0.55, glow ? col : '#1a1030'); g.addColorStop(1, glow ? '#ffffff' : col);
    x.fillStyle = g; x.beginPath(); x.ellipse(64, 66, 50, 56, 0, 0, 7); x.fill();
    x.fillStyle = '#05030a'; x.beginPath(); x.ellipse(64, 70, 20, 26, 0, 0, 7); x.fill();
    x.fillStyle = '#fff'; x.beginPath(); x.ellipse(44, 40, 18, 15, -0.4, 0, 7); x.fill(); x.beginPath(); x.arc(84, 92, 8, 0, 7); x.fill();
    x.globalAlpha = 0.6; x.beginPath(); x.arc(56, 98, 4, 0, 7); x.fill();
    x.globalAlpha = 1; x.strokeStyle = '#0a0612'; x.lineWidth = 6; x.beginPath(); x.ellipse(64, 64, 59, 61, 0, 0, 7); x.stroke();
    var t = new T.CanvasTexture(c); return eyeTex[k] = t;
  }
  var EG = new T.CircleGeometry(1, 24);
  function eye(head, r, ang, up, col, glow, sz) {
    var m = new T.Mesh(EG, new T.MeshBasicMaterial({ map: eyeT(col, glow), transparent: true }));
    var d = new T.Vector3(Math.sin(ang) * Math.cos(up), Math.sin(up), Math.cos(ang) * Math.cos(up)).normalize();
    m.position.copy(d.clone().multiplyScalar(r * 1.03)); m.lookAt(d.clone().multiplyScalar(r * 3));
    m.scale.set(sz, sz * 1.15, 1);
    head.add(m); return m;
  }

  /* ---------------- creatures ---------------- */
  M.creature = function (sp) {
    var S = KZ.SP[sp], g = S.g, R = KZ.rng(g.seed + g.stage * 77), st = g.stage;
    var root = new T.Group(), body = new T.Group(); root.add(body);
    var cB = M.toon(g.body), cBelly = M.toon(g.belly), cAcc = M.toon(g.acc, g.glow ? { e: g.acc, ei: 0.55 } : null), cDark = M.toon(KZ.mixc(g.body, '#1a1030', 0.45));
    var f = g.fat, head, headR, eyes = [], parts = { legs: [], wings: [], tail: null };
    function legs(xs, zs, y, r, h) { xs.forEach(function (x, i) { var L = new T.Group(); L.position.set(x, y, zs[i]); var u = part(cyl(r, r * 0.85, h), cB); u.position.y = -h / 2; L.add(u); var p = part(sph(), cDark); p.scale.set(r * 1.3, r * 0.8, r * 1.5); p.position.set(0, -h, r * 0.3); L.add(p); body.add(L); parts.legs.push(L); }); }
    function earsOn(h, r) {
      var type = g.ear; if (!type) return;
      [-1, 1].forEach(function (s) {
        var e;
        if (type === 1) { e = part(cone(r * 0.32, r * 0.9, 8), cB); e.position.set(s * r * 0.55, r * 0.85, 0); e.rotation.z = -s * 0.35; var inn = new T.Mesh(cone(r * 0.18, r * 0.6, 8), cAcc); inn.position.set(0, -0.05, r * 0.1); e.add(inn); }
        else if (type === 2) { e = part(sph(), cB); e.scale.set(r * 0.34, r * 0.34, r * 0.16); e.position.set(s * r * 0.7, r * 0.7, 0); }
        else if (type === 3) { e = part(sph(), cB); e.scale.set(r * 0.2, r * 0.75, r * 0.12); e.position.set(s * r * 0.35, r * 1.3, -r * 0.1); e.rotation.z = -s * 0.18; }
        else { e = part(cone(r * 0.35, r * 0.8, 3), cAcc); e.position.set(s * r * 0.95, r * 0.2, 0); e.rotation.z = -s * 1.3; }
        h.add(e);
      });
    }
    function hornsOn(h, r) {
      var n = g.horn + (st >= 1 && !g.horn ? 1 : 0); if (!n || st === 0 && R() < 0.5) return;
      if (n === 1) { var c = part(cone(r * 0.16, r * 0.7, 8), cAcc); c.position.set(0, r * 1.05, r * 0.25); c.rotation.x = 0.3; h.add(c); }
      else if (n === 2) [-1, 1].forEach(function (s) { var c = part(cone(r * 0.13, r * 0.75, 8), cAcc); c.position.set(s * r * 0.45, r * 0.95, r * 0.1); c.rotation.set(-0.3, 0, -s * 0.45); h.add(c); });
      else for (var i = 0; i < 5; i++) { var a = (i - 2) * 0.38, c2 = part(cone(r * 0.1, r * 0.5, 6), cAcc); c2.position.set(Math.sin(a) * r * 0.7, r * 0.95, -Math.cos(a) * r * 0.1); c2.rotation.z = -a; h.add(c2); }
    }
    function maneOn(h, r) { if (!g.mane && st < 2) return; for (var i = 0; i < 10; i++) { var a = i / 10 * Math.PI * 2, c = part(cone(r * 0.22, r * 0.6, 6), cAcc, 0.05); c.position.set(Math.cos(a) * r * 0.9, Math.sin(a) * r * 0.9, -r * 0.35); c.rotation.z = a - Math.PI / 2; h.add(c); } }
    function tailOn(at, r, dir) {
      var t = g.tail, grp = new T.Group(); grp.position.copy(at); body.add(grp); parts.tail = grp;
      if (t === 0) { var s0 = part(sph(), cB); s0.scale.setScalar(r * 0.3); grp.add(s0); return; }
      if (t === 1) { var c = part(cyl(r * 0.07, r * 0.12, r * 1.1), cB); c.rotation.x = -1.0 * dir; c.position.set(0, r * 0.3, -r * 0.4 * dir); grp.add(c); var tf = part(sph(), cAcc); tf.scale.setScalar(r * 0.24); tf.position.set(0, r * 0.72, -r * 0.82 * dir); grp.add(tf); }
      if (t === 2) { var fl = part(sph(), cB); fl.scale.set(r * 0.42, r * 0.7, r * 0.42); fl.position.set(0, r * 0.55, -r * 0.45 * dir); fl.rotation.x = -0.6 * dir; grp.add(fl); var tip = part(sph(), cAcc); tip.scale.setScalar(r * 0.28); tip.position.set(0, r * 1.05, -r * 0.72 * dir); grp.add(tip); }
      if (t === 3) { var fc = part(cone(r * 0.3, r * 1.0, 8), M.toon(g.acc, { e: g.acc, ei: 0.9 })); fc.position.set(0, r * 0.55, -r * 0.4 * dir); fc.rotation.x = -0.5 * dir; grp.add(fc); }
      if (t === 4) { var lf = part(sph(), cAcc); lf.scale.set(r * 0.08, r * 0.55, r * 0.35); lf.position.set(0, r * 0.5, -r * 0.45 * dir); lf.rotation.x = -0.7 * dir; grp.add(lf); }
    }
    function wingsOn(at, r, big) {
      if (!g.wing) return;
      [-1, 1].forEach(function (s) {
        var W = new T.Group(); W.position.set(at.x + s * r * 0.5, at.y, at.z); body.add(W); parts.wings.push(W);
        for (var i = 0; i < 3; i++) { var fth = part(sph(), i === 2 ? cAcc : cB, 0.04); fth.scale.set(r * (0.75 - i * 0.12) * big, r * 0.1, r * 0.28); fth.position.set(s * r * (0.55 + i * 0.12) * big, -i * r * 0.12, -i * r * 0.1); fth.rotation.z = s * (0.25 + i * 0.12); W.add(fth); }
      });
    }
    function face(h, r, spread, up, sz) {
      eyes.push(eye(h, r, -spread, up, g.eye, g.glow, r * sz), eye(h, r, spread, up, g.eye, g.glow, r * sz));
      var bl = new T.MeshBasicMaterial({ color: '#ff8ab0', transparent: true, opacity: 0.45 });
      [-1, 1].forEach(function (s) { var b = new T.Mesh(EG, bl); var d = new T.Vector3(Math.sin(s * (spread + 0.35)), -0.18, Math.cos(spread + 0.35)).normalize(); b.position.copy(d.clone().multiplyScalar(r * 1.01)); b.lookAt(d.clone().multiplyScalar(r * 3)); b.scale.set(r * 0.16, r * 0.09, 1); h.add(b); });
      var mouth = new T.Mesh(new T.TorusGeometry(r * 0.08, r * 0.018, 6, 12, Math.PI), new T.MeshBasicMaterial({ color: '#2a1020' })); var md = new T.Vector3(0, -0.28, 1).normalize(); mouth.position.copy(md.multiplyScalar(r * 1.0)); mouth.rotation.z = Math.PI; h.add(mouth);
    }
    function spotsOn(mesh) { if (!g.spots) return; for (var i = 0; i < 5; i++) { var s = new T.Mesh(sph(10), cDark); var a = R() * 6.28, b = R() * 1.2 - 0.2; s.position.set(Math.cos(a) * Math.cos(b), Math.sin(b), Math.sin(a) * Math.cos(b)); s.scale.setScalar(0.14 + R() * 0.08); mesh.add(s); } }

    var plan = g.plan;
    if (plan === 'quad') {
      var tor = part(sph(), cB); tor.scale.set(0.55 * f, 0.45 * f, 0.75); tor.position.y = 0.75; body.add(tor); spotsOn(tor);
      var bel = new T.Mesh(sph(), cBelly); bel.scale.set(0.42 * f, 0.32 * f, 0.6); bel.position.set(0, 0.68, 0.05); body.add(bel);
      legs([-0.3, 0.3, -0.3, 0.3], [0.4, 0.4, -0.4, -0.4], 0.6, 0.12, 0.45);
      headR = 0.5; head = new T.Group(); head.position.set(0, 1.25, 0.65); body.add(head);
      var hm = part(sph(), cB); hm.scale.setScalar(headR); head.add(hm);
      var snout = part(sph(), cBelly); snout.scale.set(0.24, 0.17, 0.18); snout.position.set(0, -0.14, 0.42); head.add(snout);
      face(head, headR, 0.42, 0.05, 0.32); earsOn(head, headR); hornsOn(head, headR); maneOn(head, headR);
      tailOn(new T.Vector3(0, 0.85, -0.72), 0.7, 1); wingsOn(new T.Vector3(0, 1.05, -0.1), 0.7, 1);
    } else if (plan === 'biped') {
      var tb = part(sph(), cB); tb.scale.set(0.5 * f, 0.55, 0.45 * f); tb.position.y = 0.75; body.add(tb); spotsOn(tb);
      var bb = new T.Mesh(sph(), cBelly); bb.scale.set(0.38 * f, 0.42, 0.36 * f); bb.position.set(0, 0.7, 0.12); body.add(bb);
      legs([-0.22, 0.22], [0, 0], 0.35, 0.13, 0.3);
      [-1, 1].forEach(function (s) { var a = new T.Group(); a.position.set(s * 0.48 * f, 0.95, 0.05); var am = part(sph(), cB); am.scale.set(0.12, 0.3, 0.12); am.position.y = -0.2; a.add(am); a.rotation.z = s * 0.4; body.add(a); parts.legs.push(a); });
      headR = 0.58; head = new T.Group(); head.position.set(0, 1.62, 0.05); body.add(head);
      var hb = part(sph(), cB); hb.scale.setScalar(headR); head.add(hb);
      face(head, headR, 0.4, -0.02, 0.33); earsOn(head, headR); hornsOn(head, headR); maneOn(head, headR);
      tailOn(new T.Vector3(0, 0.6, -0.4), 0.6, 1); wingsOn(new T.Vector3(0, 1.1, -0.3), 0.6, 1.1);
    } else if (plan === 'serpent') {
      var n = 7, prev = null;
      for (var i = 0; i < n; i++) { var u = i / (n - 1), seg = part(sph(), i % 2 ? cB : cBelly); var r = 0.3 + 0.08 * Math.sin(u * 3); seg.scale.setScalar(r); seg.position.set(Math.sin(u * 5) * 0.35, 0.3 + u * 0.9, -0.9 + u * 0.9); body.add(seg); parts.legs.push(seg); if (i === 3 && st > 0) { var fin = part(cone(0.15, 0.5, 3), cAcc); fin.position.y = r; seg.add(fin); } }
      headR = 0.5; head = new T.Group(); head.position.set(Math.sin(5) * 0.35, 1.55, 0.25); body.add(head);
      var hs = part(sph(), cB); hs.scale.set(headR, headR * 0.9, headR * 1.1); head.add(hs);
      face(head, headR * 1.1, 0.45, 0.08, 0.28); earsOn(head, headR); hornsOn(head, headR); maneOn(head, headR);
      var tt = part(cone(0.18, 0.6, 6), cAcc); tt.position.set(0, 0.2, -1.2); tt.rotation.x = -1.6; body.add(tt);
    } else if (plan === 'bird') {
      var bdy = part(sph(), cB); bdy.scale.set(0.5 * f, 0.5, 0.6); bdy.position.y = 0.95; body.add(bdy); spotsOn(bdy);
      var bel2 = new T.Mesh(sph(), cBelly); bel2.scale.set(0.38 * f, 0.38, 0.42); bel2.position.set(0, 0.88, 0.2); body.add(bel2);
      legs([-0.16, 0.16], [0.05, 0.05], 0.5, 0.05, 0.4);
      headR = 0.42; head = new T.Group(); head.position.set(0, 1.55, 0.3); body.add(head);
      var hbd = part(sph(), cB); hbd.scale.setScalar(headR); head.add(hbd);
      var beak = part(cone(0.1, 0.3, 8), M.toon('#ffb84a')); beak.rotation.x = Math.PI / 2; beak.position.set(0, -0.06, 0.48); head.add(beak);
      face(head, headR, 0.5, 0.1, 0.32); hornsOn(head, headR); maneOn(head, headR);
      g.wing = 1; wingsOn(new T.Vector3(0, 1.05, -0.05), 0.8, 0.9);
      for (var k = -1; k <= 1; k++) { var tf2 = part(sph(), k ? cB : cAcc, 0.04); tf2.scale.set(0.1, 0.06, 0.45); tf2.position.set(k * 0.14, 0.85, -0.75); tf2.rotation.y = k * 0.3; body.add(tf2); }
    } else if (plan === 'fish') {
      var fb = part(sph(), cB); fb.scale.set(0.45 * f, 0.55, 0.8); fb.position.y = 1.0; body.add(fb); spotsOn(fb);
      var fbel = new T.Mesh(sph(), cBelly); fbel.scale.set(0.36 * f, 0.4, 0.7); fbel.position.set(0, 0.92, 0.06); body.add(fbel);
      headR = 0.5; head = new T.Group(); head.position.set(0, 1.08, 0.48); body.add(head);
      face(head, headR, 0.55, 0.12, 0.34); hornsOn(head, headR);
      var tfin = part(cone(0.42, 0.55, 3), cAcc); tfin.rotation.x = Math.PI / 2; tfin.rotation.z = Math.PI / 2; tfin.position.set(0, 1.0, -0.95); body.add(tfin); parts.tail = tfin;
      var dfin = part(cone(0.2, 0.5, 3), cAcc); dfin.position.set(0, 1.6, -0.1); dfin.rotation.x = -0.5; body.add(dfin);
      [-1, 1].forEach(function (s) { var pf = part(sph(), cAcc, 0.04); pf.scale.set(0.3, 0.06, 0.18); pf.position.set(s * 0.5, 0.85, 0.15); pf.rotation.z = s * 0.5; body.add(pf); parts.wings.push(pf); });
      root.userData.float = 1;
    } else if (plan === 'blob') {
      var bl = part(sph(28), cB); bl.scale.set(0.75 * f, 0.68, 0.7 * f); bl.position.y = 0.68; body.add(bl); spotsOn(bl);
      var blb = new T.Mesh(sph(), cBelly); blb.scale.set(0.5 * f, 0.45, 0.4); blb.position.set(0, 0.55, 0.35); body.add(blb);
      headR = 0.72; head = new T.Group(); head.position.set(0, 0.68, 0); body.add(head);
      face(head, Math.max(0.7, 0.75 * f) * 1.0, 0.33, 0.12, 0.28); earsOn(head, 0.6); hornsOn(head, 0.6);
      [-1, 1].forEach(function (s) { var nb = part(sph(), cB); nb.scale.setScalar(0.16); nb.position.set(s * 0.5, 0.15, 0.3); body.add(nb); parts.legs.push(nb); });
      root.userData.squish = 1;
    } else {
      /* insect */
      var ab = part(sph(), cB); ab.scale.set(0.42, 0.38, 0.6); ab.position.set(0, 0.75, -0.55); body.add(ab); spotsOn(ab);
      var th = part(sph(), cDark); th.scale.set(0.32, 0.3, 0.32); th.position.set(0, 0.8, 0.0); body.add(th);
      for (var j = 0; j < 3; j++) [-1, 1].forEach(function (s) { var lg = new T.Group(); lg.position.set(s * 0.25, 0.75, 0.1 - j * 0.18); var l1 = part(cyl(0.035, 0.03, 0.55), cDark, 0.08); l1.position.set(s * 0.18, -0.2, 0); l1.rotation.z = s * 1.0; lg.add(l1); body.add(lg); parts.legs.push(lg); });
      headR = 0.42; head = new T.Group(); head.position.set(0, 1.0, 0.42); body.add(head);
      var hi = part(sph(), cB); hi.scale.setScalar(headR); head.add(hi);
      face(head, headR, 0.5, 0.05, 0.38);
      [-1, 1].forEach(function (s) { var an = part(cyl(0.02, 0.02, 0.6), cDark, 0.1); an.position.set(s * 0.15, 0.55, 0.1); an.rotation.z = -s * 0.4; head.add(an); var bulb = part(sph(), cAcc); bulb.scale.setScalar(0.07); bulb.position.y = 0.3; an.add(bulb); });
      hornsOn(head, headR);
      g.wing = g.wing || st > 0 ? 1 : 0; if (g.wing) [-1, 1].forEach(function (s) { var w = new T.Mesh(sph(), M.toon(KZ.mixc(g.acc, '#ffffff', 0.5), { op: 0.55 })); w.scale.set(0.5, 0.04, 0.25); w.position.set(s * 0.45, 1.05, -0.2); w.rotation.z = s * 0.4; body.add(w); parts.wings.push(w); });
    }
    if (S.legend != null) {
      var halo = new T.Mesh(new T.TorusGeometry(0.75, 0.04, 8, 40), new T.MeshBasicMaterial({ color: g.acc, transparent: true, opacity: 0.8 }));
      halo.position.set(0, 2.15, 0); halo.rotation.x = Math.PI / 2; body.add(halo); parts.halo = halo;
    }
    var sc = g.size; root.scale.setScalar(sc);
    root.userData.h = 2.0 * sc; root.userData.head = head;
    /* animation */
    var blinkT = 1 + Math.random() * 3, ph = Math.random() * 6;
    root.userData.tick = function (t, dt, mode) {
      var sp2 = mode === 'walk' ? 9 : 2.2;
      body.position.y = (root.userData.float ? 0.25 + Math.sin(t * 2 + ph) * 0.12 : Math.abs(Math.sin(t * sp2 + ph)) * (mode === 'walk' ? 0.12 : 0.03));
      if (root.userData.squish) body.scale.set(1 + Math.sin(t * 3 + ph) * 0.04, 1 - Math.sin(t * 3 + ph) * 0.05, 1);
      else body.scale.y = 1 + Math.sin(t * 2.2 + ph) * 0.02;
      if (head) head.rotation.z = Math.sin(t * 1.3 + ph) * 0.06;
      parts.legs.forEach(function (l, i) { l.rotation.x = mode === 'walk' ? Math.sin(t * 9 + i * Math.PI) * 0.6 : Math.sin(t * 2 + i) * 0.05; });
      parts.wings.forEach(function (w, i) { w.rotation.x = Math.sin(t * (mode === 'walk' ? 14 : 4) + ph) * 0.25; w.rotation.y = (i ? 1 : -1) * Math.sin(t * 4 + ph) * 0.2; });
      if (parts.tail) parts.tail.rotation.y = Math.sin(t * 3 + ph) * 0.35;
      if (parts.halo) parts.halo.rotation.z = t;
      blinkT -= dt; var bs = 1; if (blinkT < 0) { bs = 0.1; if (blinkT < -0.12) blinkT = 2 + Math.random() * 3; }
      eyes.forEach(function (e) { e.scale.y = e.scale.x * 1.15 * bs; });
    };
    /* flash white on hit */
    var allM = []; root.traverse(function (o) { if (o.isMesh && o.material && o.material.isMeshToonMaterial) { if (allM.indexOf(o.material) < 0) { o.material = o.material.clone(); allM.push(o.material); } } });
    root.userData.flash = function (k) { allM.forEach(function (m) { if (!m.userData.e0) m.userData.e0 = m.emissive.clone(), m.userData.ei0 = m.emissiveIntensity; if (k > 0) { m.emissive.set('#ffffff'); m.emissiveIntensity = k; } else { m.emissive.copy(m.userData.e0); m.emissiveIntensity = m.userData.ei0; } }); };
    return root;
  };

  /* ---------------- trainer (chibi anime) ---------------- */
  M.trainer = function (o) {
    o = o || {};
    var root = new T.Group(), body = new T.Group(); root.add(body);
    var skin = M.toon(o.skin || '#ffdcc4'), hair = M.toon(o.hair || '#2a2440'), coat = M.toon(o.coat || '#e83a5a'), pants = M.toon(o.pants || '#2a2a3a'), shoe = M.toon('#f4f4f8');
    var torso = part(cyl(0.26, 0.32, 0.55), coat); torso.position.y = 0.78; body.add(torso);
    var collar = part(new T.TorusGeometry(0.2, 0.06, 6, 16), M.toon(o.trim || '#ffffff')); collar.rotation.x = Math.PI / 2; collar.position.y = 1.04; body.add(collar);
    var legsA = [];
    [-1, 1].forEach(function (s) { var L = new T.Group(); L.position.set(s * 0.13, 0.52, 0); var lm = part(cyl(0.1, 0.09, 0.4), pants); lm.position.y = -0.2; L.add(lm); var sh = part(sph(), shoe); sh.scale.set(0.11, 0.08, 0.16); sh.position.set(0, -0.42, 0.04); L.add(sh); body.add(L); legsA.push(L); });
    var arms = [];
    [-1, 1].forEach(function (s) { var A = new T.Group(); A.position.set(s * 0.32, 0.98, 0); var am = part(cyl(0.075, 0.07, 0.42), coat); am.position.y = -0.2; A.add(am); var hd = part(sph(), skin); hd.scale.setScalar(0.08); hd.position.y = -0.44; A.add(hd); A.rotation.z = s * 0.15; body.add(A); arms.push(A); });
    var head = new T.Group(); head.position.y = 1.48; body.add(head);
    var hm = part(sph(), skin); hm.scale.set(0.42, 0.44, 0.4); head.add(hm);
    var eyes = [eye(head, 0.41, -0.32, -0.05, o.eyes || '#5a3aff', false, 0.11), eye(head, 0.41, 0.32, -0.05, o.eyes || '#5a3aff', false, 0.11)];
    eyes.forEach(function (e) { e.scale.set(0.095, 0.13, 1); });
    var cap = part(sph(), hair); cap.scale.set(0.46, 0.4, 0.44); cap.position.set(0, 0.1, -0.04); head.add(cap);
    var r2 = KZ.rng(o.seed || 5);
    for (var i = 0; i < 9; i++) { var a = -1.2 + i * 0.3, sp = part(cone(0.1, 0.36, 6), hair, 0.08); sp.position.set(Math.sin(a) * 0.36, 0.06 - Math.abs(a) * 0.08, Math.cos(a) * 0.3); sp.rotation.set(1.9 + r2() * 0.3, 0, -a * 0.5); head.add(sp); }
    for (i = 0; i < 7; i++) { var b = -1.3 + i * 0.43, sp2 = part(cone(0.12, 0.45, 6), hair, 0.08); sp2.position.set(Math.sin(b) * 0.3, 0.36, Math.cos(b) * 0.1 - 0.18); sp2.rotation.set(-0.5 - r2() * 0.4, 0, -b * 0.6); head.add(sp2); }
    if (o.long) { var bk = part(sph(), hair); bk.scale.set(0.38, 0.55, 0.2); bk.position.set(0, -0.25, -0.25); head.add(bk); }
    if (o.hat) { var h1 = part(cyl(0.48, 0.48, 0.04), M.toon(o.hat)); h1.position.set(0, 0.32, 0.06); h1.rotation.x = -0.15; head.add(h1); var h2 = part(sph(), M.toon(o.hat)); h2.scale.set(0.4, 0.22, 0.4); h2.position.set(0, 0.36, 0); head.add(h2); }
    root.userData.h = 2;
    var blinkT = 2, ph = Math.random() * 6;
    root.userData.tick = function (t, dt, mode) {
      var w = mode === 'walk';
      body.position.y = w ? Math.abs(Math.sin(t * 10)) * 0.06 : Math.sin(t * 2 + ph) * 0.01;
      legsA.forEach(function (L, i) { L.rotation.x = w ? Math.sin(t * 10 + i * Math.PI) * 0.7 : 0; });
      arms.forEach(function (A, i) { A.rotation.x = w ? -Math.sin(t * 10 + i * Math.PI) * 0.6 : Math.sin(t * 1.5 + i) * 0.05; });
      head.rotation.y = w ? 0 : Math.sin(t * 0.7 + ph) * 0.15;
      blinkT -= dt; var bs = 1; if (blinkT < 0) { bs = 0.1; if (blinkT < -0.12) blinkT = 2 + Math.random() * 3; }
      eyes.forEach(function (e) { e.scale.y = 0.13 * bs; });
    };
    return root;
  };

  /* a 3D snapshot of a creature to a dataURL (for menus) */
  var snapR = null, snapS, snapC;
  M.snap = function (sp, size) {
    size = size || 160;
    if (!snapR) { snapR = new T.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true }); snapS = new T.Scene(); snapC = new T.PerspectiveCamera(30, 1, 0.1, 50); snapS.add(new T.HemisphereLight('#ffffff', '#806080', 0.9)); var d = new T.DirectionalLight('#ffffff', 0.8); d.position.set(2, 4, 3); snapS.add(d); }
    snapR.setSize(size, size); var m = M.creature(sp); snapS.add(m); m.rotation.y = 0.5; m.userData.tick(0.4, 0, 'idle');
    var h = m.userData.h; snapC.position.set(0, h * 0.55, h * 2.6); snapC.lookAt(0, h * 0.45, 0);
    snapR.render(snapS, snapC); var u = snapR.domElement.toDataURL(); snapS.remove(m); return u;
  };
})();
