/* Safari drive: a jeep circles the savanna while eight animals live their lives. Look around, zoom, take the photo.
   Photos are judged by size in the frame, how centred it is, and whether the animal is doing something. */
window.SAFARI = (function () {
  var WHO = [['lion', 'Lion'], ['elephant', 'Elephant'], ['giraffe', 'Giraffe'], ['zebra', 'Zebra'], ['rhino', 'Rhino'], ['hippo', 'Hippo'], ['cheetah', 'Cheetah'], ['eagle', 'Eagle']], $ = function (i) { return document.getElementById(i); }, V, T, L, O, run = 0, last = 0, all, t, got, yaw, pit, vy, vp, zoom, zt, ang, cur, wet = false, dusk, rmB, st = [], LEN = 150, sT = 0;
  function script(u, cb) { var s = document.createElement('script'); s.src = u; s.onload = function () { cb(); }; s.onerror = function () { cb(1); }; document.head.appendChild(s); }
  function libs(cb) { if (window.ARENAVIEW) return cb(); window.S = window.S || { N: {}, C: {} }; var g2 = !!document.createElement('canvas').getContext('webgl2'), l = (g2 ? ['../lib/three188/three188.min.js', '../adv/js/plus.js'] : ['../lib/three.min.js']).concat(['../adv/js/models.js', '../js/arena/logic.js', '../js/arena/beasts.js', '../js/arena/view.js']), bad = 0; (function nx(e) { if (e) bad = 1; if (!l.length) return cb(bad); script(l.shift(), nx); })(); }
  function start(o) {
    O = o; $('ld').hidden = false; $('ld').classList.remove('go'); $('lt').textContent = 'Filling the water bottles…';
    setTimeout(function () { libs(function (bad) { if (bad || !window.THREE) { $('ld').hidden = true; G.toast('The safari couldn’t start on this phone'); return o.end(null); } try { T = THREE; if (!V) { V = ARENAVIEW($('cv')); bind(); } begin(); } catch (e) { console.error(e); $('ld').hidden = true; G.toast('The safari couldn’t start on this phone'); o.end(null); } }); }, 60);
  }
  function begin() {
    document.body.classList.add('dk'); $('saf').hidden = false; $('pg').hidden = true; got = {}; t = 0; dusk = false; ang = 0; yaw = 0; pit = 0; vy = vp = 0; zoom = zt = 0.12; $('zr').value = 12; cur = null; all = [];
    V.shift = 0; var w = V.build({ place: 'savanna', time: 'day', weather: 'clear' }, { radius: 5, spot: function (i) { var IN = [[-20, 17, 1.5], [-23, 8, 1.3], [8, 15, 1.2], [-15, -10, 1.3], [4, -13, 1.1]]; if (i < 5) return IN[i]; if (i > 27) return null; var a = i * 0.2732 + Math.sin(i * 5) * 0.09, d = 49 + i * 7 % 17; return [Math.cos(a) * d, Math.sin(a) * d, 1.1 + i % 4 * 0.2]; } }); w.scene.fog.near = 40; w.scene.fog.far = 150;
    if (w.grass) { w.grass.material.uniforms.R.value = 26; }
    trees = w.scene.children.filter(function (o) { return o.type === 'Group'; })[0];
    /* a waterhole in the middle and a track around it */
    var pond = new T.Mesh(new T.CircleGeometry(7, 48), new T.MeshLambertMaterial({ color: 0x4f94a4, transparent: true, opacity: 0.94 })); pond.rotation.x = -Math.PI / 2; pond.position.y = 0.05; if (window.PLUS) PLUS.skin(pond.material); w.scene.add(pond);
    var tr = new T.Mesh(new T.RingGeometry(38.4, 41.6, 90), new T.MeshLambertMaterial({ color: 0xb08a54 })); tr.rotation.x = -Math.PI / 2; tr.position.y = 0.03; w.scene.add(tr);
    for (var i = 0; i < 5; i++) { var k = new T.Mesh(new T.SphereGeometry(1, 28, 10), new T.MeshLambertMaterial({ color: 0x7f8aa6 })); var a = i * 1.32 + 0.5; k.scale.set(46 + i * 7, 8 + i % 3 * 4, 30); k.rotation.y = -a + 1.57; k.position.set(Math.cos(a) * 112, 0, Math.sin(a) * 112); w.scene.add(k); }
    /* where each one lives, and how it moves */
    put('hippo', 3.4, 1.2, 1.3, 'bathe'); put('hippo', -2.2, 3.1, 1.1, 'bathe'); put('elephant', 13, 5, 1, 'walk'); put('elephant', 16, 8.6, 0.62, 'walk'); put('elephant', 11, 9, 0.9, 'walk'); put('giraffe', -14, 14, 1, 'browse'); put('giraffe', -18, 10, 0.9, 'browse'); put('lion', -12, -17, 1, 'rest'); put('lion', -9, -19.4, 0.92, 'rest'); put('rhino', 15, -11, 1, 'walk'); for (i = 0; i < 5; i++) put('zebra', 3 + i * 3.1, -23 - (i % 2) * 2, 0.95, 'herd', i); put('cheetah', -27, -6, 1, 'sprint'); put('eagle', 0, 20, 1.2, 'soar');
    V.size(); need(); line('Drag to look around. Press the white button to take a photo.', 5); $('ld').classList.add('go'); setTimeout(function () { $('ld').hidden = true; }, 800);
    rmB = G.pushBack(function () { rmB = null; stop(null); }); run++; last = 0; var me = run; requestAnimationFrame(function f(n) { if (run !== me) return; requestAnimationFrame(f); step(n); }); G.sfx('whoosh');
  }
  function put(id, x, z, sc, how, i) { var h = V.add(BEASTS.get(id), L_(id) * sc), s = { id: id, x: x, z: z, hx: x, hz: z, yaw: Math.random() * 6, vx: 0, vz: 0, state: 'idle', k: 0, how: how, i: i || 0, t: Math.random() * 6, act: 0, h: h, box: null, sc: sc }; var b = new T.Box3().setFromObject(h), q = b.getSize(new T.Vector3()); s.size = [Math.max(q.x, q.z), q.y]; all.push(s); return s; }
  function L_(id) { return ({ elephant: 0.92, giraffe: 0.85, eagle: 1.5 })[id] || 1; }
  function need() { $('need').innerHTML = WHO.map(function (a) { return '<span class="' + (got[a[0]] ? 'g' : '') + '">' + a[1] + (got[a[0]] ? ' ' + '★'.repeat(got[a[0]]) : '') + '</span>'; }).join(''); }
  function line(x, s) { var l = $('sline'); l.textContent = x; l.classList.add('on'); clearTimeout(sT); sT = setTimeout(function () { l.classList.remove('on'); }, (s || 2.4) * 1000); }
  function turn(s, a, dt, k) { var d = Math.atan2(Math.sin(a - s.yaw), Math.cos(a - s.yaw)); s.yaw += d * Math.min(1, dt * (k || 1.4)); }
  function live(s, dt) {
    s.t += dt; var v = 0, a = s.yaw, k; s.act = 0;
    if (s.how === 'walk') { k = (s.t + s.hx) % 17; if (k < 9) { a = Math.atan2(s.hx * 1 + Math.sin(s.t * 0.11) * 9 - s.x, s.hz + Math.cos(s.t * 0.13) * 7 - s.z); v = 0.9; } else { a = Math.atan2(-s.x, -s.z); s.act = k > 11 ? 1 : 0; } }
    else if (s.how === 'herd') { var A = s.t * 0.115 + s.i * 0.1, r = 29 + (s.i % 2) * 2.4, q = Math.sin(t * 0.35) > 0.2 ? 1 : 0.32; s.a = (s.a == null ? -1.2 : s.a) + dt * 0.1 * (q > 0.9 ? 1.6 : 0.4); r = 23.5 + (s.i % 3) * 1.8; var tx = Math.cos(s.a + s.i * 0.15) * r, tz = Math.sin(s.a + s.i * 0.15) * r; a = Math.atan2(tx - s.x, tz - s.z); v = Math.min(7, Math.hypot(tx - s.x, tz - s.z) * 1.6); s.act = v > 2.2 ? 1 : 0; }
    else if (s.how === 'sprint') { k = s.t % 15; if (k < 6) { s.a = (s.a || 2.8) + dt * 0.2; a = Math.atan2(Math.cos(s.a) * 28 - s.x, Math.sin(s.a) * 28 - s.z); v = 8; s.act = 1; } else s.act = 0; }
    else if (s.how === 'soar') { s.a = (s.a || 0) + dt * 0.15; var ex = Math.cos(s.a) * 30, ez = Math.sin(s.a) * 30; a = Math.atan2(ex - s.x, ez - s.z); v = 4.2; s.act = 1; }
    else if (s.how === 'browse') { a = s.hx > -16 ? 2.2 : -0.6; s.act = Math.sin(s.t * 0.4) > 0 ? 1 : 0; }
    else if (s.how === 'rest') { a = 0.9 + s.hx * 0.1; s.act = s.t % 13 > 9.5 ? 1 : 0; }
    else if (s.how === 'bathe') { a = Math.sin(s.t * 0.12) * 2; s.act = s.t % 9 > 6 ? 1 : 0; }
    turn(s, a, dt, v > 4 ? 4 : 1.2); s.vx = Math.sin(s.yaw) * v; s.vz = Math.cos(s.yaw) * v; s.x += s.vx * dt; s.z += s.vz * dt; s.state = v > 5 ? 'charge' : 'idle'; var run = s.state; if (s.how === 'soar') s.state = 'idle';
    V.pose(s.h, s, dt, t + s.hx); var u = s.h.userData.u; s.y = 0;
    if (s.how === 'bathe') { s.h.position.y = -0.62 * s.sc; if (u.jaw && s.act) u.jaw.rotation.x = 0.75; if (u.head && s.act) u.head.rotation.x = -0.45; if (s.act && Math.random() < 0.1) V.puff(s.x, 0.3, s.z, 1, { c: 0xe4f6fa, s: 0.5, up: 2 }); }
    if (s.how === 'browse' && u.head) u.head.rotation.x = s.act ? 0.35 + Math.sin(s.t * 3) * 0.08 : -0.1; if (s.how === 'rest') { if (u.jaw) u.jaw.rotation.x = s.act ? 0.7 : 0.05; if (u.head) u.head.rotation.x = s.act ? -0.45 : 0.1; }
    if (s.id === 'elephant' && s.act && Math.random() < 0.35 * dt * 60 * 0.3) V.puff(s.x + Math.sin(s.yaw) * 2.6, 2.6, s.z + Math.cos(s.yaw) * 2.6, 1, { c: 0xd8b88a, s: 0.9, up: 1.6 }); if (s.how === 'soar') { s.h.position.y = 9 + Math.sin(s.t * 0.5) * 1.5; s.h.userData.b.rotation.z = -0.3; s.y = s.h.position.y + 1.5; }
  }
  function step(n) {
    if (document.hidden) { last = 0; return; } var dt = last ? Math.min(0.05, (n - last) / 1000) : 0.016; last = n; t += dt;
    ang += dt * 0.041; var cx = Math.cos(ang) * 40, cz = Math.sin(ang) * 40; yaw += vy * dt; pit = Math.max(-0.35, Math.min(0.62, pit + vp * dt)); vy *= Math.pow(0.02, dt); vp *= Math.pow(0.02, dt); zoom += (zt - zoom) * Math.min(1, dt * 8);
    all.forEach(function (s) { live(s, dt); });
    if (!dusk && t > LEN * 0.58) { dusk = true; if (window.PLUS) PLUS.look(V.w, 'dusk'); V.w.scene.fog.near = 40; V.w.scene.fog.far = 150; line('The light turns gold. Good time for a photo.', 3.5); }
    /* the camera in the jeep: straight across the savanna at first */
    var face = Math.atan2(-cx, -cz) + yaw, bump = Math.sin(t * 7) * 0.012 + Math.sin(t * 2.3) * 0.02, d = 10, c = V.cam, eye = 2.5; c.a = c.ta = face + Math.PI; c.d = d; var dx = Math.sin(face), dz = Math.cos(face); c.x = cx + dx * d; c.z = cz + dz * d; c.h = (eye + bump) / (0.55 + d / 26); c.y = eye + bump + Math.tan(pit) * d; V.camera.fov = (innerWidth > innerHeight ? 40 : 56) - zoom * 44; V.camera.updateProjectionMatrix();
    if (window.PLUS && V.w.grass) { V.w.grass.material.uniforms.path.value = -9; }
    V.frame(dt); aim(); if (t > LEN) { var k = Object.keys(got).length; stop({ n: k }); }
  }
  var v3 = null, r3 = null, ray = null, trees = null;
  function aim() {
    v3 = v3 || new T.Vector3(); r3 = r3 || new T.Vector3(); var best = null, C = V.camera, seen = [], r = r3.set(1, 0, 0).applyQuaternion(C.quaternion), W = innerWidth, H = innerHeight;
    all.forEach(function (s) { var mid = (s.how === 'bathe' ? 0.3 : 0) + s.size[1] * 0.5 + (s.y || 0); v3.set(s.x, mid, s.z); var ds = v3.distanceTo(C.position), wd = s.size[0]; v3.project(C); if (v3.z > 1 || Math.abs(v3.x) > 1 || Math.abs(v3.y) > 1) return; var ar = Math.max(wd * 0.7, s.size[1]) * 0.5 / (Math.tan(C.fov * Math.PI / 360) * ds); seen.push({ s: s, d: ds, x: v3.x * C.aspect, y: v3.y, r: ar }); var px = Math.max(wd * 0.8, s.size[1]) / (2 * Math.tan(C.fov * Math.PI / 360) * ds), cen = Math.hypot(v3.x, (v3.y - 0.09) * 1.5 * 0.8), big = Math.min(1, px / 0.34), sc = big * 0.62 + (1 - Math.min(1, cen)) * 0.38; if (px < 0.035 || cen > 0.95) return; seen[seen.length - 1].c = { s: s, sc: sc * (got[s.id] ? 0.8 : 1), big: big, cen: cen, d: ds }; });
    /* an animal hidden behind another one doesn't count */
    seen.forEach(function (q) { if (!q.c || best && best.sc >= q.c.sc) return; if (seen.some(function (o) { return o !== q && o.d < q.d - 0.5 && Math.hypot(o.x - q.x, o.y - q.y) < o.r * 0.85 + q.r * 0.15; })) return; best = q.c; });
    cur = best; $('vf').classList.toggle('on', !!best && best.big > 0.55 && best.cen < 0.4); var nm = best && WHO.filter(function (a) { return a[0] === best.s.id; })[0][1]; $('vf').lastChild.textContent = best ? nm + (best.big < 0.4 ? ': zoom in' : best.cen > 0.45 ? ': move to the middle' : best.s.act ? ': now!' : '') : '';
  }
  function photo() {
    if (!V || $('saf').hidden) return; var f = $('fl'); f.classList.remove('go'); void f.offsetWidth; f.classList.add('go'); G.sfx('flip'); G.vib(18);
    if (!cur) return line('Only grass in that one');
    var ry = ray || (ray = new T.Raycaster()); v3.set(cur.s.x, cur.s.size[1] * 0.55 + (cur.s.y || 0), cur.s.z).sub(V.camera.position); ry.set(V.camera.position, v3.normalize()); ry.far = cur.d * 0.9; if (trees && ry.intersectObject(trees, true).length) return line('A tree got in the way');
    var s = cur.s, st = 1 + (cur.big > 0.55 && cur.cen < 0.45 ? 1 : 0) + (cur.big > 0.75 && cur.cen < 0.4 && s.act ? 1 : 0), nm = WHO.filter(function (a) { return a[0] === s.id; })[0][1]; V.frame(0.0001);
    var cv = $('cv'), q = document.createElement('canvas'), a = Math.min(cv.width, cv.height) * 0.84; q.width = q.height = 260; q.getContext('2d').drawImage(cv, (cv.width - a) / 2, cv.height * 0.455 - a / 2, a, a, 0, 0, 260, 260); var im = q.toDataURL('image/jpeg', 0.72);
    $('shot').innerHTML = '<figure><img alt="" src="' + im + '"><figcaption>' + nm + ' ' + '★'.repeat(st) + '</figcaption></figure>'; var nw = !got[s.id]; if (nw || st > got[s.id]) got[s.id] = st; need(); if (!O.album[s.id] || st >= O.album[s.id].s) { O.album[s.id] = { s: st, i: im }; O.save(); }
    G.sfx(st === 3 ? 'win' : nw ? 'good' : 'pop'); if (st < 3) line(cur.big <= 0.55 ? 'Closer next time' : cur.cen > 0.4 ? 'Try to centre it' : 'Lovely. Wait for the moment it does something'); else line('That one belongs on a wall'); if (WHO.every(function (a) { return got[a[0]]; })) setTimeout(function () { if (!$('saf').hidden) stop({ n: 8 }); }, 2400);
  }
  function stop(r) { run++; if (rmB) { rmB(); rmB = null; } $('saf').hidden = true; $('pg').hidden = false; $('shot').innerHTML = ''; document.body.classList.remove('dk'); if (r === null && Object.keys(got).length) r = { n: Object.keys(got).length }; O.end(r); }
  function bind() {
    var el = $('cv'), P = {}, pd = 0; el.addEventListener('pointerdown', function (e) { P[e.pointerId] = [e.clientX, e.clientY]; pd = 0; try { el.setPointerCapture(e.pointerId); } catch (x) { } }); ['pointerup', 'pointercancel'].forEach(function (k) { el.addEventListener(k, function (e) { delete P[e.pointerId]; pd = 0; }); });
    el.addEventListener('pointermove', function (e) { var p = P[e.pointerId]; if (!p) return; var k = Object.keys(P), s = V.camera.fov * Math.PI / 180 / innerHeight * 1.25, dx = e.clientX - p[0], dy = e.clientY - p[1]; p[0] = e.clientX; p[1] = e.clientY; if (k.length > 1) { var a = P[k[0]], b = P[k[1]], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pd) setZ(zt + (d - pd) / 260); pd = d; return; } yaw += dx * s; pit += dy * s; vy = dx * s * 14; vp = dy * s * 10; });
    function setZ(v) { zt = Math.max(0, Math.min(1, v)); $('zr').value = zt * 100; } $('zr').oninput = function () { zt = this.value / 100; }; $('zi').onclick = function () { setZ(zt + 0.2); }; $('zo').onclick = function () { setZ(zt - 0.2); }; $('shut').onclick = photo; el.addEventListener('wheel', function (e) { setZ(zt - e.deltaY / 900); });
  }
  return { WHO: WHO, start: start, _d: function () { return { all: all, cur: cur, got: got, set: function (y, p, z) { yaw = y; pit = p; zt = zoom = z; vy = vp = 0; }, ang: function () { return ang; }, photo: photo, time: function (x) { t = x; } }; } };
})();
