/* Stylised people for every 3D scene: faces with expressions, hair styles, outfits that can be swapped.
   HUMAN(o) returns a THREE.Group with userData.rig { hips, torso, head, armL, armR, legL, legR, cape, face }. */
window.HUMAN = (function () {
  var T = THREE, P = SM.P, G = SM.G, M = SM.M;
  var GEO = {};
  function geo(k, make) { return GEO[k] || (GEO[k] = make()); }
  var cyl = function (rt, rb, h, n) { return geo('c' + rt + '_' + rb + '_' + h + '_' + (n || 14), function () { return new T.CylinderGeometry(rt, rb, h, n || 14); }); };
  var smile = geo('smile', function () { return new T.TorusGeometry(0.026, 0.0055, 5, 12, Math.PI); });
  var oMouth = geo('omouth', function () { return new T.TorusGeometry(0.018, 0.007, 5, 12); });
  var ring = geo('ring', function () { return new T.TorusGeometry(1, 0.12, 6, 24); });

  function shade(c, k) { var x = new T.Color(c); x.multiplyScalar(k); return x.getHex(); }

  function H(o) {
    o = o || {};
    var g = new T.Group(), rig = {}, male = !!o.male;
    var skin = o.skin != null ? o.skin : 0xf0c2a0, hair = o.hair != null ? o.hair : 0x3a2418;
    var top = o.top != null ? o.top : S.N.rose, bottom = o.bottom != null ? o.bottom : 0x3a3a4c, shoe = o.shoe != null ? o.shoe : 0x3a2a2a;
    var hips = new T.Group(); hips.position.y = 0.92; g.add(hips); rig.hips = hips;
    var torso = new T.Group(); hips.add(torso); rig.torso = torso;
    var dress = o.dress, bt = o.bottomType || (dress ? 'none' : 'pants');

    /* torso */
    if (dress) {
      P(cyl(male ? 0.19 : 0.165, 0.14, 0.42), dress === true ? top : dress, null, [0, 0.33, 0], null, torso);
      var dlen = o.dressLen || 'short', dc = o.dressC != null ? o.dressC : (dress === true ? top : dress);
      if (dlen === 'long') P(cyl(0.15, 0.36, 0.95), dc, null, [0, -0.33, 0], null, torso);
      else P(cyl(0.15, 0.31, 0.46), dc, null, [0, -0.08, 0], null, torso);
    } else {
      P(cyl(male ? 0.2 : 0.165, male ? 0.16 : 0.14, 0.44), top, null, [0, 0.33, 0], null, torso);
      P(G.sph, bottom, [male ? 0.17 : 0.165, 0.11, 0.13], [0, 0.07, 0], null, torso);
      if (bt === 'skirt') P(cyl(0.16, 0.28, 0.36, 16), o.skirtC != null ? o.skirtC : bottom, null, [0, -0.06, 0], null, torso);
    }
    if (false) { P(G.sphLo, dress && dress !== true ? dress : top, [0.075, 0.07, 0.06], [0.07, 0.42, 0.09], null, torso); P(G.sphLo, dress && dress !== true ? dress : top, [0.075, 0.07, 0.06], [-0.07, 0.42, 0.09], null, torso); }
    P(G.sphLo, dress && dress !== true ? dress : top, [male ? 0.25 : 0.2, 0.08, 0.13], [0, 0.53, 0], null, torso);
    if (o.belt != null) P(cyl(male ? 0.165 : 0.145, male ? 0.165 : 0.145, 0.04), o.belt, null, [0, 0.13, 0], null, torso);
    if (o.tie != null) { P(G.box, o.tie, [0.05, 0.28, 0.02], [0, 0.38, 0.165], [0.08, 0, 0], torso); P(G.box, 0xf4f4f4, [0.14, 0.06, 0.04], [0, 0.53, 0.12], null, torso); }
    if (o.jacket != null) { P(cyl(male ? 0.215 : 0.18, male ? 0.18 : 0.16, 0.46, 14), o.jacket, null, [0, 0.32, -0.015], null, torso); P(G.box, o.jacketIn != null ? o.jacketIn : top, [male ? 0.12 : 0.1, 0.42, 0.04], [0, 0.32, male ? 0.185 : 0.16], null, torso); }
    if (o.necklace != null) { var nk = P(ring, o.necklace, [0.075, 0.075, 0.075], [0, 0.59, 0.025], [Math.PI / 2 - 0.35, 0, 0], torso, { emissive: shade(o.necklace, 0.25) }); P(G.sphLo, o.necklace, 0.02, [0, 0.52, 0.1], null, torso, { emissive: shade(o.necklace, 0.3) }); }
    if (o.bag != null) { P(G.box, o.bag, [0.18, 0.15, 0.07], [0.24, 0.02, 0.05], [0, 0, 0.1], torso); P(G.box, shade(o.bag, 0.7), [0.02, 0.5, 0.02], [0.12, 0.32, 0.04], [0, 0, 0.55], torso); }
    if (o.cape != null) { var capeG = new T.Group(); capeG.position.set(0, 0.6, -0.13); torso.add(capeG); P(new T.PlaneGeometry(0.5, 0.95, 1, 4), o.cape, null, [0, -0.47, 0], null, capeG, { side: T.DoubleSide }); rig.cape = capeG; }
    P(cyl(0.05, 0.055, 0.12), skin, null, [0, 0.64, 0], null, torso);

    /* head and face */
    var head = new T.Group(); head.position.y = 0.8; torso.add(head); rig.head = head;
    P(G.sph, skin, [male ? 0.155 : 0.148, 0.178, 0.158], [0, 0, 0], null, head);
    P(G.sphLo, skin, [0.11, 0.07, 0.1], [0, -0.09, 0.04], null, head);
    P(G.sphLo, skin, [0.028, 0.045, 0.02], [0.152, -0.01, 0], null, head); P(G.sphLo, skin, [0.028, 0.045, 0.02], [-0.152, -0.01, 0], null, head);
    var eyeW = M(0xffffff), iris = M(o.eyes != null ? o.eyes : 0x4a2a1a), shine = M(0xffffff, { emissive: 0xffffff });
    var face = new T.Group(); head.add(face); rig.face = face;
    [1, -1].forEach(function (s) {
      P(G.sphLo, eyeW, [0.03, male ? 0.022 : 0.026, 0.01], [s * 0.058, 0.012, 0.149], null, face);
      P(G.sphLo, iris, [0.016, 0.018, 0.006], [s * 0.058, 0.011, 0.155], null, face);
      P(G.sphLo, shine, 0.005, [s * 0.058 + 0.006, 0.018, 0.16], null, face);
      if (!male) P(G.box, 0x1a1210, [0.05, 0.007, 0.01], [s * 0.06, 0.035, 0.15], [0, 0, s * -0.18], face);
      P(G.box, shade(hair, 0.8), [0.055, male ? 0.014 : 0.01, 0.012], [s * 0.06, 0.066, 0.148], [0, 0, s * (male ? -0.05 : -0.14)], face);
      if (!male || o.blush) P(G.sphLo, o.blushC != null ? o.blushC : 0xff8a9a, [0.03, 0.016, 0.01], [s * 0.09, -0.045, 0.135], null, face, { opacity: 0.55 });
    });
    P(G.sphLo, shade(skin, 0.92), [0.017, 0.03, 0.022], [0, -0.025, 0.158], null, face);
    var mouth = P(smile, o.lip != null ? o.lip : (male ? 0x8a4a44 : 0xb83a52), null, [0, -0.072, 0.15], [Math.PI, 0, 0], face); rig.mouth = mouth;
    var mo = P(oMouth, 0x5a1a20, null, [0, -0.08, 0.145], null, face); mo.visible = false; rig.mouthO = mo;

    /* hair */
    var hs = o.hairStyle || (male ? 'short' : 'long'), hc = hair;
    var cap = function (sx, sy, sz, y, z, tilt) { return P(G.hemi, hc, [sx, sy, sz], [0, y || 0.015, z || -0.01], [tilt != null ? tilt : -0.18, 0, 0], head); };
    if (hs === 'buzz') cap(0.158, 0.16, 0.165, 0.01, 0, -0.1);
    else if (hs === 'short' || hs === 'quiff' || hs === 'side') { cap(0.165, 0.17, 0.172); P(G.sphLo, hc, [0.15, 0.1, 0.12], [0, 0.02, -0.07], null, head); if (hs === 'quiff') P(G.sph, hc, [0.12, 0.07, 0.09], [0.02, 0.16, 0.07], [0.4, 0, 0], head); if (hs === 'side') P(G.sph, hc, [0.14, 0.05, 0.1], [0.04, 0.15, 0.06], [0.25, 0, -0.3], head); }
    else if (hs === 'curly') { cap(0.17, 0.17, 0.172); for (var i = 0; i < 14; i++) { var a = i / 14 * Math.PI * 2; P(G.sphLo, hc, 0.05 + (i % 3) * 0.008, [Math.cos(a) * 0.15, 0.08 + Math.sin(i * 1.7) * 0.05, Math.sin(a) * 0.14 - 0.02], null, head); } if (!male) P(G.sphLo, hc, [0.17, 0.2, 0.1], [0, -0.1, -0.1], null, head); }
    else {
      cap(0.168, 0.175, 0.175);
      P(G.sph, hc, [0.15, 0.05, 0.06], [0.02, 0.115, 0.115], [0.75, 0, -0.15], head);
      if (hs === 'long' || hs === 'wavy') { P(G.sph, hc, [0.165, 0.3, 0.085], [0, -0.14, -0.105], [0.12, 0, 0], head); P(G.sph, hc, [0.055, 0.21, 0.07], [0.145, -0.1, 0.01], null, head); P(G.sph, hc, [0.055, 0.21, 0.07], [-0.145, -0.1, 0.01], null, head); if (hs === 'wavy') for (i = 0; i < 5; i++) P(G.sphLo, hc, 0.06, [(i - 2) * 0.06, -0.38, -0.1], null, head); }
      else if (hs === 'bob') { P(G.sph, hc, [0.18, 0.15, 0.17], [0, -0.04, -0.02], null, head); P(G.box, hc, [0.3, 0.04, 0.06], [0, 0.1, 0.13], [0.3, 0, 0], head); }
      else if (hs === 'bun') { P(G.sph, hc, 0.085, [0, 0.17, -0.1], null, head); P(ring, shade(hc, 1.4), [0.06, 0.06, 0.06], [0, 0.14, -0.08], [1.0, 0, 0], head); }
      else if (hs === 'pony') { var pt = new T.Group(); pt.position.set(0, 0.08, -0.15); head.add(pt); P(G.sph, hc, [0.06, 0.22, 0.06], [0, -0.16, -0.04], [0.25, 0, 0], pt); P(G.sphLo, o.scrunchie != null ? o.scrunchie : S.N.pink2, 0.035, [0, 0, 0], null, pt); rig.pony = pt; }
      else if (hs === 'braids') { [1, -1].forEach(function (s) { for (var k = 0; k < 5; k++) P(G.sphLo, hc, 0.045, [s * 0.13, -0.08 - k * 0.07, 0.02], null, head); P(G.sphLo, S.N.pink2, 0.025, [s * 0.13, -0.42, 0.02], null, head); }); }
    }
    if (o.hat === 'beret') P(G.sph, o.hatC != null ? o.hatC : 0x8a1a2a, [0.19, 0.06, 0.19], [0.03, 0.17, -0.01], [0.15, 0, -0.2], head);
    else if (o.hat === 'cap') { P(G.hemi, o.hatC != null ? o.hatC : 0x2a3a6a, [0.172, 0.13, 0.175], [0, 0.04, 0], null, head); P(G.box, o.hatC != null ? o.hatC : 0x2a3a6a, [0.2, 0.015, 0.12], [0, 0.05, 0.19], null, head); }
    else if (o.hat === 'sunhat') { P(G.cyl, o.hatC != null ? o.hatC : 0xe8d8a8, [0.34, 0.015, 0.34], [0, 0.1, 0], null, head); P(G.hemi, o.hatC != null ? o.hatC : 0xe8d8a8, [0.17, 0.12, 0.17], [0, 0.1, 0], null, head); P(G.cyl, S.N.pink2, [0.172, 0.03, 0.172], [0, 0.12, 0], null, head); }
    else if (o.hat === 'tiara') { for (i = 0; i < 5; i++) P(G.cone, 0xf0d070, [0.015, 0.05 + (i === 2 ? 0.04 : 0), 0.015], [(i - 2) * 0.04, 0.18 + (i === 2 ? 0.02 : 0), 0.06], null, head, { emissive: 0x605020 }); }
    else if (o.hat === 'clip') P(G.sphLo, o.hatC != null ? o.hatC : S.N.pink2, [0.04, 0.025, 0.02], [0.12, 0.1, 0.09], null, head, { emissive: 0x401020 });
    if (o.glasses != null) { [1, -1].forEach(function (s) { P(ring, o.glasses, [0.04, 0.04, 0.04], [s * 0.058, 0.012, 0.165], null, head); }); P(G.box, o.glasses, [0.04, 0.008, 0.008], [0, 0.015, 0.168], null, head); }
    if (o.earrings != null) { [1, -1].forEach(function (s) { P(G.sphLo, o.earrings, 0.016, [s * 0.155, -0.065, 0.01], null, head, { emissive: shade(o.earrings, 0.4) }); }); }
    if (o.mask != null) { [P(G.cyl, o.mask, [0.165, 0.06, 0.168], [0, 0.015, 0.003], null, head)].forEach(function (m) { m.userData.mask = 1; }); }
    if (o.hood != null) P(G.hemi, o.hood, [0.2, 0.21, 0.2], [0, 0.0, -0.02], [-0.3, 0, 0], head);
    if (o.beard != null) P(G.sphLo, o.beard, [0.12, 0.08, 0.1], [0, -0.12, 0.07], null, head);

    /* limbs */
    var longSleeve = o.longSleeve || o.jacket != null, sleeve = o.jacket != null ? o.jacket : (o.sleeve != null ? o.sleeve : (dress && dress !== true ? dress : top));
    function limb(x, y, len, r, c1, c2, parent, foot, isArm) {
      var a = new T.Group(); a.position.set(x, y, 0); parent.add(a);
      P(cyl(r, r * 0.88, len, 10), c1, null, [0, -len / 2, 0], null, a);
      P(G.sphLo, c1, r * 1.05, [0, 0, 0], null, a);
      var b = new T.Group(); b.position.y = -len; a.add(b);
      P(cyl(r * 0.88, r * 0.72, len, 10), c2, null, [0, -len / 2, 0], null, b);
      if (foot != null) { P(G.box, foot, [0.1, 0.07, 0.22], [0, -len - 0.02, 0.05], null, b); if (o.heels) P(G.cyl, foot, [0.02, 0.07, 0.02], [0, -len - 0.04, -0.04], null, b); }
      else { var hd = P(G.sphLo, o.glove != null ? o.glove : skin, [r * 1.05, r * 1.4, r * 0.8], [0, -len - 0.03, 0], null, b); if (isArm && o.nails) P(G.sphLo, o.nails, r * 0.5, [0, -len - 0.08, 0.02], null, b); }
      return { a: a, b: b };
    }
    var armUp = sleeve, armLow = longSleeve ? sleeve : skin;
    rig.armL = limb(male ? 0.25 : 0.215, 0.53, 0.26, male ? 0.052 : 0.044, armUp, armLow, torso, null, true); rig.armR = limb(male ? -0.25 : -0.215, 0.53, 0.26, male ? 0.052 : 0.044, armUp, armLow, torso, null, true);
    rig.armL.a.rotation.z = 0.1; rig.armR.a.rotation.z = -0.1;
    var up = bt === 'pants' || bt === 'long' ? bottom : (bt === 'shorts' ? bottom : skin), low = bt === 'pants' || bt === 'long' ? bottom : skin;
    if (o.tights != null) { up = bt === 'pants' ? up : o.tights; low = bt === 'pants' ? low : o.tights; }
    rig.legL = limb(0.09, 0, 0.44, male ? 0.075 : 0.068, up, low, hips, shoe); rig.legR = limb(-0.09, 0, 0.44, male ? 0.075 : 0.068, up, low, hips, shoe);
    if (o.boots) { [rig.legL, rig.legR].forEach(function (L) { P(cyl(0.062, 0.058, 0.3, 10), shoe, null, [0, -0.3, 0], null, L.b); }); }

    /* soft shadow so they sit on the ground */
    if (o.shadow !== false) { var sh = new T.Mesh(geo('shadow', function () { return new T.CircleGeometry(0.42, 20); }), shadowMat()); sh.rotation.x = -Math.PI / 2; sh.position.y = 0.015; sh.renderOrder = -1; g.add(sh); rig.shadow = sh; }

    g.userData.rig = rig; g.userData.phase = 0; g.userData.look = o;
    return g;
  }
  var sMat = null;
  function shadowMat() { if (sMat) return sMat; var t = SM.tex(64, 64, function (g) { var r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(0,0,0,.45)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); }); sMat = new T.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }); return sMat; }

  /* expressions: 'smile' | 'oh' | 'sad' | 'blink' */
  H.express = function (g, e) {
    var r = g.userData.rig; if (!r || !r.mouth) return;
    r.mouth.visible = e !== 'oh'; r.mouthO.visible = e === 'oh';
    r.mouth.rotation.x = e === 'sad' ? 0 : Math.PI; r.mouth.position.y = e === 'sad' ? -0.095 : -0.075;
  };
  H.blink = function (g, t) { var r = g.userData.rig; if (!r || !r.face) return; var b = (t % 3.7) < 0.12; r.face.children.forEach(function (m) { if (m.geometry === G.sphLo && m.position.y > 0 && m.position.y < 0.03 && m.position.z > 0.13) if (m.userData.sy0 == null) m.userData.sy0 = m.scale.y; m.scale.y = b ? m.userData.sy0 * 0.1 : m.userData.sy0; }); };
  return H;
})();
