/* Her favourite place: a meadow of her flower, her two animals, and her name. three.js r128. */
function kpFav() {
  var T = THREE, P = SM.P, G = SM.G, M = SM.M;
  var MW = WORDS.MEADOW, tt = function (x) { return S.t(x); };
  var PETALS = MW.petals.map(tt), RACCOONS = MW.hidden.map(tt), ORANGES = MW.gifts.map(tt), PEBBLES = MW.pebbles.map(tt);
  var LETTERS = WORDS.nameLetters().slice(0, 7).map(function (L) { return [L, '', MW.letters[L] || 'Simply wonderful.']; });
  var FL = S.FLOWERS[S.P.flower] || S.FLOWERS.sunflower, FKEY = S.FLOWERS[S.P.flower] ? S.P.flower : 'sunflower';
  var PET = parseInt(FL.petal.slice(1), 16), CEN = parseInt(FL.center.slice(1), 16);
  function animalFn(k, dflt) { var a = S.ANIMALS[k]; return (a && a.kind === 'A' && SM.A[k] && k !== 'penguin') ? k : dflt; }
  var AN1 = animalFn(S.P.animals[0], 'raccoon'), AN2 = animalFn(S.P.animals[1], AN1 === 'capybara' ? 'rabbit' : 'capybara');
  if (AN2 === AN1) AN2 = AN1 === 'capybara' ? 'rabbit' : 'capybara';

  var cv = document.getElementById('cv'), renderer;
  try { renderer = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); }
  catch (e) { document.getElementById('err').style.display = 'flex'; return; }
  var fps = S.makeFps(function (d) { renderer.setPixelRatio(d); resize(); }, 1.5, 0.85);
  renderer.setPixelRatio(fps.dpr);
  var scene = new T.Scene(), camera = new T.PerspectiveCamera(55, 1, 0.1, 400), W = 1, H = 1;
  function resize() { W = window.innerWidth; H = window.innerHeight; renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix(); }

  var st = S.found().meadow || {};
  st.petals = st.petals || 0; st.raccoons = st.raccoons || [0, 0, 0, 0, 0]; st.oranges = st.oranges || 0; st.pebbles = st.pebbles || 0;
  function save() { S.saveFound({ meadow: st }); }

  /* ---------- world ---------- */
  var sky = new T.Mesh(new T.SphereGeometry(300, 24, 12), new T.ShaderMaterial({
    side: T.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying float h; void main(){ h=normalize(position).y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: 'varying float h; void main(){ vec3 a=vec3(1.0,0.93,0.66), b=vec3(0.98,0.84,0.42), c=vec3(0.62,0.78,0.86); vec3 col=mix(b,a,smoothstep(-0.02,0.12,h)); col=mix(col,c,smoothstep(0.25,0.8,h)); gl_FragColor=vec4(col,1.0); }'
  }));
  scene.add(sky);
  scene.fog = new T.Fog(0xeed98a, 30, 120);
  scene.add(new T.HemisphereLight(0xfff3c8, 0x5f6a2c, 1.0));
  var sun = new T.DirectionalLight(0xffe7a0, 0.75); sun.position.set(-12, 18, 14); scene.add(sun);
  var gt = SM.tex(256, 256, function (g, w, h) { g.fillStyle = '#8f9a3a'; g.fillRect(0, 0, w, h); for (var i = 0; i < 3000; i++) { g.fillStyle = Math.random() < 0.55 ? 'rgba(' + S.RGB.olive + ',.5)' : 'rgba(' + S.RGB.yellow + ',.3)'; g.fillRect(Math.random() * w, Math.random() * h, 2, 3 + Math.random() * 5); } });
  gt.wrapS = gt.wrapT = T.RepeatWrapping; gt.repeat.set(30, 30);
  var ground = new T.Mesh(new T.CircleGeometry(160, 48), new T.MeshLambertMaterial({ color: 0xffffff, map: gt })); ground.rotation.x = -Math.PI / 2; scene.add(ground);

  var pick = [], anims = [];
  /* giant sunflower with 14 pluckable petals */
  var giant = new T.Group(); scene.add(giant);
  P(G.cyl, 0x4f7a2a, [0.28, 7, 0.28], [0, 3.5, 0], null, giant);
  [[2.2, 0], [3.6, Math.PI]].forEach(function (l, i) { P(G.sph, 0x6a9a30, [1.5, 0.08, 0.55], [Math.cos(l[1]) * 1.2, l[0], 0], [0, 0, (i ? -1 : 1) * 0.35], giant); });
  var head = new T.Group(); head.position.set(0, 7.2, 0.2); head.rotation.x = 0.12; giant.add(head);
  for (var i = 0; i < 20; i++) { var bk = new T.Group(); bk.rotation.z = i / 20 * Math.PI * 2 + 0.16; bk.position.z = -0.12; head.add(bk); P(G.sph, S.mix ? parseInt(S.mix(FL.petal, '#000000', 0.18).slice(1), 16) : PET, [0.38, 1.2, 0.08], [0, 2.0, 0], null, bk); }
  var petals = [];
  for (i = 0; i < 14; i++) {
    var pg = new T.Group(); pg.rotation.z = i / 14 * Math.PI * 2; head.add(pg);
    var pm = P(G.sph, PET, [0.5, 1.45, 0.12], [0, 2.15, 0.04], null, pg, {});
    pm.material = pm.material.clone(); pm.userData.petal = i; pick.push(pm); petals.push({ g: pg, m: pm, gone: false });
  }
  P(G.cyl, CEN, [1.35, 0.3, 1.35], [0, 0, 0.1], [Math.PI / 2, 0, 0], head);
  var seedsTex = SM.tex(256, 256, function (g) { g.fillStyle = '#6b4316'; g.fillRect(0, 0, 256, 256); var GA = Math.PI * (3 - Math.sqrt(5)); for (var k = 0; k < 900; k++) { var r = 124 * Math.sqrt(k / 900), a = k * GA; g.fillStyle = k % 3 ? '#4a2c0c' : '#8a5a1c'; g.beginPath(); g.arc(128 + Math.cos(a) * r, 128 + Math.sin(a) * r, 2 + r / 60, 0, 7); g.fill(); } });
  P(G.circle, M(0xffffff, { map: seedsTex }), 1.32, [0, 0, 0.26], null, head);
  var heart = new T.Shape(); heart.moveTo(0, -0.45); heart.bezierCurveTo(-0.9, 0.05, -0.45, 0.75, 0, 0.3); heart.bezierCurveTo(0.45, 0.75, 0.9, 0.05, 0, -0.45);
  var hm = new T.Mesh(new T.ExtrudeGeometry(heart, { depth: 0.12, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 2 }), M(0xff5c8a)); hm.position.z = 0.27; head.add(hm);
  giant.userData.tag = 'sunflower';
  var restoreN = st.petals; for (i = 0; i < restoreN; i++) { petals[i].gone = true; petals[i].g.visible = false; }

  /* 330 small sunflowers */
  var sgeo = FKEY === 'sunflower' ? SM.mergedSunflower() : SM.mergedFlower(PET, CEN), field = new T.InstancedMesh(sgeo, new T.MeshLambertMaterial({ vertexColors: true }), 330), m4 = new T.Matrix4();
  var keep = [[0, 0, 4.5], [-8, 5, 5.5], [7, 6, 4.5], [5, -4, 3], [-5, -7, 3], [11, -2, 3], [-12, -3, 3], [2, 11, 3], [0, 14, 6]];
  for (i = 0; i < 330; i++) {
    var x, z, ok, tries = 0;
    do { var a = Math.random() * Math.PI * 2, r = 4 + Math.sqrt(Math.random()) * 42; x = Math.cos(a) * r; z = Math.sin(a) * r * 0.9; ok = keep.every(function (k) { return Math.hypot(x - k[0], z - k[1]) > k[2]; }); } while (!ok && ++tries < 30);
    var s = (FKEY === 'sunflower' ? 0.9 : 2.2) + Math.random() * 0.8; m4.compose(new T.Vector3(x, 0, z), new T.Quaternion().setFromEuler(new T.Euler(0, Math.atan2(-x, -z + 30) * 0 + Math.PI + (Math.random() - 0.5) * 0.8, 0)), new T.Vector3(s, s, s)); field.setMatrixAt(i, m4);
  }
  scene.add(field);
  // drifting golden petals
  var PN = 160, pgeo = new T.BufferGeometry(), pp = new Float32Array(PN * 3);
  for (i = 0; i < PN; i++) { pp[i * 3] = (Math.random() - 0.5) * 40; pp[i * 3 + 1] = Math.random() * 12; pp[i * 3 + 2] = (Math.random() - 0.5) * 40; }
  pgeo.setAttribute('position', new T.BufferAttribute(pp, 3));
  var ptex = SM.tex(32, 32, function (g) { g.fillStyle = S.C.yellow; g.beginPath(); g.ellipse(16, 16, 8, 14, 0.5, 0, 7); g.fill(); });
  scene.add(new T.Points(pgeo, new T.PointsMaterial({ size: 0.28, map: ptex, transparent: true, alphaTest: 0.2, depthWrite: false })));
  anims.push(function (dt, t) { for (var i = 0; i < PN; i++) { pp[i * 3 + 1] -= dt * (0.35 + (i % 4) * 0.1); pp[i * 3] += Math.sin(t * 0.6 + i) * dt * 0.4; if (pp[i * 3 + 1] < 0) pp[i * 3 + 1] = 12; } pgeo.attributes.position.needsUpdate = true; });

  /* hot spring with two capybaras */
  var spring = new T.Group(); spring.position.set(-8, 0, 5); scene.add(spring);
  P(G.cyl, 0x6fc8c8, [3.2, 0.1, 2.6], [0, 0.08, 0], null, spring, { emissive: 0x0a3030 });
  for (i = 0; i < 22; i++) { var ra = i / 22 * Math.PI * 2; P(G.sphLo, i % 2 ? 0x9a948a : 0x86806f, [0.55, 0.38, 0.5], [Math.cos(ra) * 3.3, 0.2, Math.sin(ra) * 2.75], [0, ra, 0], spring); }
  var capA = SM.A[AN2](), capB = SM.A[AN2]();
  capA.position.set(-0.7, -0.55, 0); capA.rotation.y = 0.5; capB.position.set(1.0, -0.6, 0.3); capB.rotation.y = -0.6; capB.scale.setScalar(0.9);
  if ((capA.userData.h || 1) > 1.8) { capA.scale.setScalar(0.6); capB.scale.setScalar(0.55); }
  spring.add(capA); spring.add(capB); capA.userData.tag = 'capy'; capB.userData.tag = 'capy'; pick.push(capA, capB);
  var orangeStack = new T.Group(); (capA.userData.head || capA).add(orangeStack); orangeStack.position.set(0, 0.32, 0.05);
  function addOrange(k, animate) {
    var o = P(G.sph, 0xff9a1a, 0.17, [0, k * 0.3 + 0.12, 0], null, orangeStack);
    P(G.sphLo, 0x4f7a2a, [0.05, 0.03, 0.08], [0, 0.17, 0], null, o);
    if (animate) { o.position.y += 3; var tt = 0, y1 = k * 0.3 + 0.12; anims.push(function (dt) { tt += dt; o.position.y = Math.max(y1, y1 + 3 - tt * tt * 12); if (o.position.y <= y1) { o.position.y = y1; return false; } return true; }); }
  }
  for (i = 0; i < st.oranges; i++) addOrange(i, false);
  // steam
  var SN = 40, sgeo2 = new T.BufferGeometry(), sp = new Float32Array(SN * 3);
  for (i = 0; i < SN; i++) { sp[i * 3] = (Math.random() - 0.5) * 5; sp[i * 3 + 1] = Math.random() * 3; sp[i * 3 + 2] = (Math.random() - 0.5) * 4; }
  sgeo2.setAttribute('position', new T.BufferAttribute(sp, 3));
  var dot = SM.tex(64, 64, function (g) { var r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,.8)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
  var steam = new T.Points(sgeo2, new T.PointsMaterial({ size: 1.6, map: dot, transparent: true, opacity: 0.45, depthWrite: false })); spring.add(steam);
  anims.push(function (dt, t) { for (var i = 0; i < SN; i++) { sp[i * 3 + 1] += dt * 0.5; if (sp[i * 3 + 1] > 3) sp[i * 3 + 1] = 0; } sgeo2.attributes.position.needsUpdate = true; capA.position.y = -0.55 + Math.sin(t * 0.8) * 0.03; capB.position.y = -0.6 + Math.sin(t * 0.8 + 1) * 0.03; });
  var yuzu = SM.label(S.ANIMALS[AN2].name + ' spring', { height: 0.4 }); yuzu.position.set(-8, 3.0, 5); scene.add(yuzu);

  /* five raccoons causing trouble */
  var heartTex = SM.tex(64, 64, function (g) { g.translate(32, 34); g.fillStyle = S.C.pink2; g.beginPath(); g.moveTo(0, 18); g.bezierCurveTo(-36, -6, -18, -36, 0, -16); g.bezierCurveTo(18, -36, 36, -6, 0, 18); g.fill(); g.strokeStyle = S.C.cream; g.lineWidth = 4; g.stroke(); });
  var rPos = [[5, -4, -0.6], [11, -2, -1.4], [-5, -7, 0.5], [-12, -3, 1.2], [2, 11, 2.9]];
  var raccoons = rPos.map(function (p, k) {
    var r = SM.A[AN1](); r.position.set(p[0], 0, p[1]); r.rotation.y = p[2] + Math.PI; r.scale.setScalar((r.userData.h || 1) > 1.8 ? 1.0 : 1.7); r.userData.tag = 'raccoon'; r.userData.k = k;
    if (k === 0) { var hh = new T.Shape(); hh.moveTo(0, -0.2); hh.bezierCurveTo(-0.4, 0.02, -0.2, 0.34, 0, 0.14); hh.bezierCurveTo(0.2, 0.34, 0.4, 0.02, 0, -0.2); var hm2 = new T.Mesh(new T.ExtrudeGeometry(hh, { depth: 0.08, bevelEnabled: false }), M(0xff5c8a)); hm2.position.set(0, 0.55, 0.75); r.add(hm2); }
    if (k === 1) P(G.box, 0x5f6a2c, [0.5, 0.35, 0.3], [0, 0.85, -0.15], [0.2, 0, 0], r); // the hoodie
    if (k === 2) { var sl = P(new T.CylinderGeometry(0.4, 0.4, 0.06, 3, 1, false, 0, Math.PI / 3), 0xf2c24a, null, [0, 0.5, 0.55], [Math.PI / 2, 0, 0], r); P(G.sphLo, 0xd8402a, 0.05, [0.08, 0.53, 0.75], null, r); }
    if (k === 3) { P(G.cyl, 0xfff8dc, [0.18, 0.06, 0.18], [0, 0.55, 0.6], [Math.PI / 2, 0, 0], r); P(G.box, 0x33371a, [0.02, 0.12, 0.02], [0, 0.59, 0.64], null, r); }
    if (k === 4) { var bag = P(G.sph, 0x8a6a3a, [0.3, 0.3, 0.3], [0.35, 0.6, -0.4], null, r); }
    scene.add(r); pick.push(r);
    var mk = new T.Sprite(new T.SpriteMaterial({ map: heartTex, transparent: true, depthWrite: false })); mk.scale.setScalar(0.9); mk.position.set(p[0], 2.6, p[1]); mk.visible = !st.raccoons[k]; scene.add(mk); r.userData.mk = mk;
    return r;
  });
  /* three penguins: one with a sunflower, one with an olive scarf */
  var pengs = [SM.A.penguin({ sunflower: true }), SM.A.penguin({ scarf: true }), SM.A.penguin({ bow: true })];
  var penPos = [[6.2, 6.4, 0.55], [7.5, 5.5, 0.2], [8.7, 6.6, -0.15]];
  pengs.forEach(function (p, k) { p.position.set(penPos[k][0], 0, penPos[k][1]); p.rotation.y = penPos[k][2]; p.scale.setScalar(1.2); p.userData.tag = 'penguin'; scene.add(p); pick.push(p); });
  var pile = new T.Group(); pile.position.set(6.4, 0, 8.2); scene.add(pile);
  var PEB = [[0, 0.12, 0], [0.32, 0.12, 0.1], [-0.3, 0.12, 0.12], [0.05, 0.12, 0.35], [0.05, 0.36, 0.12]];
  function addPebble(k) { P(G.sphLo, [0x9a9a92, 0xb8b4a8, 0x8a867a, 0xc8c4b8, 0xe8e4dc][k], [0.22, 0.14, 0.18], PEB[k], [0, k, 0], pile); }
  for (i = 0; i < st.pebbles; i++) addPebble(i);
  var shore = P(G.cyl, 0xe8dca8, [3.4, 0.05, 2.4], [7.2, 0.03, 6.6], null, scene);

  /* floating 3D letters of their name */
  var letters = LETTERS.map(function (L, k) {
    var g = SM.thickText(L[0], { height: 1.6, size: 140, font: '"Young Serif", serif', weight: 400, color: S.C.yellow, stroke: S.C.olive, side: '#b88a10', layers: 8, depth: 0.32 });
    var mid = (LETTERS.length - 1) / 2, a = (k - mid) * 0.38; g.position.set(Math.sin(a) * 6.5, 11.5 - Math.abs(k - mid) * 0.5, Math.cos(a) * 6.5 - 6.5 + 1.5); g.rotation.y = a;
    g.userData.letter = L; g.userData.ph = k; g.userData.baseY = g.position.y; g.userData.baseR = a; scene.add(g); pick.push(g); return g;
  });

  /* ---------- camera: orbit ---------- */
  var cam = { yaw: 0.25, pitch: 0.22, dist: 21, t: new T.Vector3(0, 5, 0) }, fly = null;
  var VIEWS = {
    sunflower: { t: [0, 7.2, 0.2], yaw: 0, pitch: 0.06, dist: 9.5 },
    raccoons: { t: [0, 1, 1], yaw: 0.35, pitch: 0.62, dist: 27 },
    capy: { t: [-8, 0.6, 5], yaw: -0.5, pitch: 0.42, dist: 8 },
    penguin: { t: [7.4, 1.2, 6.6], yaw: 0.3, pitch: 0.3, dist: 7.5 },
    home: { t: [0, 5, 0], yaw: 0.25, pitch: 0.22, dist: 21 }
  };
  function flyTo(v) {
    var dy = v.yaw - cam.yaw; while (dy > Math.PI) dy -= 2 * Math.PI; while (dy < -Math.PI) dy += 2 * Math.PI;
    fly = { k: 0, from: { yaw: cam.yaw, pitch: cam.pitch, dist: cam.dist, t: cam.t.clone() }, to: { yaw: cam.yaw + dy, pitch: v.pitch, dist: v.dist, t: new T.Vector3().fromArray(v.t) } };
  }
  function camApply() {
    var cp = Math.cos(cam.pitch);
    camera.position.set(cam.t.x + cam.dist * cp * Math.sin(cam.yaw), cam.t.y + cam.dist * Math.sin(cam.pitch), cam.t.z + cam.dist * cp * Math.cos(cam.yaw));
    if (camera.position.y < 0.6) camera.position.y = 0.6;
    camera.lookAt(cam.t);
  }

  /* ---------- UI ---------- */
  var chips = { sunflower: document.querySelector('[data-c=sunflower]'), raccoons: document.querySelector('[data-c=raccoons]'), capy: document.querySelector('[data-c=capy]'), penguin: document.querySelector('[data-c=penguin]') };
  function rCount() { return st.raccoons.reduce(function (a, b) { return a + (b ? 1 : 0); }, 0); }
  function updChips() {
    var c = [[st.petals, 14], [rCount(), 5], [st.oranges, 5], [st.pebbles, 5]];
    ['sunflower', 'raccoons', 'capy', 'penguin'].forEach(function (k, i) {
      chips[k].querySelector('b').textContent = c[i][0] + '/' + c[i][1];
      chips[k].classList.toggle('done', c[i][0] >= c[i][1]);
    });
    document.getElementById('noteBtn').style.display = st.noteSeen ? '' : 'none';
  }
  Object.keys(chips).forEach(function (k) { chips[k].addEventListener('click', function () { S.vibrate(8); S.pop(); closeMsg(); flyTo(VIEWS[k]); hintFor(k); }); });
  function plural(k) { var n = S.ANIMALS[k].name.toLowerCase(); return /s$/.test(n) ? n : n + 's'; }
  function hintFor(k) {
    var hint = { sunflower: 'Tap a petal to pick it.', raccoons: 'Find the five ' + plural(AN1) + ' in the field.', capy: 'Tap the ' + S.ANIMALS[AN2].name.toLowerCase() + ' to give it an orange.', penguin: 'Tap a penguin to bring a pebble.' }[k];
    var h = document.getElementById('hint'); h.textContent = hint; h.classList.remove('fade'); void h.offsetWidth; h.classList.add('fade');
  }
  var msg = document.getElementById('msg'), msgUnback = null;
  function showMsg(title, text) {
    document.getElementById('mTitle').textContent = title; document.getElementById('mText').textContent = text;
    msg.classList.add('open'); S.say(text, 'him');
    if (!msgUnback) msgUnback = S.pushBack(function () { msgUnback = null; msg.classList.remove('open'); });
  }
  function closeMsg() { if (msgUnback) { var f = msgUnback; msgUnback = null; f(); msg.classList.remove('open'); } }
  document.getElementById('mClose').addEventListener('click', closeMsg);
  var note = document.getElementById('note'), noteUnback = null;
  function openNote() {
    closeMsg(); note.classList.add('open'); note.querySelector('.paper').scrollTop = 0;
    if (!noteUnback) noteUnback = S.pushBack(function () { noteUnback = null; note.classList.remove('open'); S.hush(); });
    S.chime(0, 8, 0.09); S.vibrate(80);
    setTimeout(function () { S.say(note.querySelector('.paper').innerText.replace(/Keep exploring|Close|✕/g, ''), 'him'); }, 900);
  }
  note.querySelector('button').addEventListener('click', function () { if (noteUnback) window.kpBack(); });
  document.getElementById('noteBtn').addEventListener('click', openNote);
  function checkDone() {
    updChips();
    if (st.petals >= 14 && rCount() >= 5 && st.oranges >= 5 && st.pebbles >= 5 && !st.noteSeen) {
      st.noteSeen = true; save(); updChips();
      setTimeout(openNote, 2200);
    }
  }

  /* ---------- interactions ---------- */
  function pluck() {
    if (st.petals >= 14) { showMsg(FL.name, 'All fourteen petals picked. Every single one was true.'); return; }
    var k = st.petals, p = petals[k]; st.petals++; save();
    p.gone = true; var t0 = 0, wpos = new T.Vector3(); p.m.getWorldPosition(wpos);
    var obj = p.g; head.remove(obj); scene.add(obj); obj.position.copy(wpos); obj.rotation.set(0, 0, 0); p.m.position.set(0, 0, 0);
    var v = new T.Vector3((Math.random() - 0.5) * 3, 3, 2 + Math.random());
    anims.push(function (dt) { t0 += dt; obj.position.addScaledVector(v, dt); v.y -= dt * 2.5; obj.rotation.x += dt * 3; obj.rotation.z += dt * 2; obj.scale.setScalar(Math.max(0.01, 1 - t0 / 2)); if (t0 > 2) { scene.remove(obj); return false; } return true; });
    showMsg('Petal ' + (k + 1) + ' of 14', PETALS[k]); S.note(k % 10, 0.35, 0.3); S.vibrate(15);
    checkDone();
  }
  function raccoonTap(r) {
    var k = r.userData.k, t0 = 0;
    anims.push(function (dt) { t0 += dt; r.position.y = Math.max(0, Math.sin(t0 * Math.PI * 2.2) * 0.6); r.rotation.y += dt * 6 * (t0 < 0.45 ? 1 : 0); if (t0 > 0.45) { r.position.y = 0; return false; } return true; });
    var isNew = !st.raccoons[k]; st.raccoons[k] = 1; save(); r.userData.mk.visible = false;
    showMsg(S.ANIMALS[AN1].name + ' ' + (k + 1) + ' of 5', RACCOONS[k]); S.chime(isNew ? 2 : 4, 3, 0.06); S.vibrate(15);
    checkDone();
  }
  function capyTap() {
    if (st.oranges >= 5) { showMsg(S.ANIMALS[AN2].name, 'Five oranges. Not one has fallen. Peak calm.'); return; }
    var k = st.oranges; addOrange(k, true); st.oranges++; save();
    setTimeout(function () { S.tone(500 + k * 80, 0.15, 'sine', 0.3); }, 350);
    showMsg('Orange ' + (k + 1) + ' of 5', ORANGES[k]); S.vibrate(15);
    checkDone();
  }
  function penguinTap(p) {
    if (st.pebbles >= 5) { showMsg('Penguins', 'The pebble home is finished. Room for both of us.'); return; }
    var k = st.pebbles; st.pebbles++; save();
    var t0 = 0; anims.push(function (dt) { t0 += dt; p.rotation.z = Math.sin(t0 * 14) * 0.15; if (t0 > 0.7) { p.rotation.z = 0; return false; } return true; });
    setTimeout(function () { addPebble(k); S.tone(300, 0.1, 'triangle', 0.3); }, 400);
    showMsg('Pebble ' + (k + 1) + ' of 5', PEBBLES[k]); S.vibrate(15);
    checkDone();
  }
  function letterTap(g) {
    var L = g.userData.letter; g.userData.spin = 1;
    showMsg(L[0] + ' is for…', L[2]); S.chime(4, 3, 0.07);
  }

  var raycaster = new T.Raycaster(), ndc = new T.Vector2();
  function tag(o) { while (o) { if (o.userData.petal != null || o.userData.tag || o.userData.letter) return o; o = o.parent; } return null; }
  function tap(x, y) {
    ndc.set(x / W * 2 - 1, -(y / H) * 2 + 1); raycaster.setFromCamera(ndc, camera);
    var hits = raycaster.intersectObjects(pick, true);
    for (var i = 0; i < hits.length; i++) {
      var o = tag(hits[i].object); if (!o) continue;
      if (o.userData.petal != null) { if (!petals[o.userData.petal].gone) { pluck(); return; } continue; }
      if (o.userData.letter) { letterTap(o); return; }
      if (o.userData.tag === 'raccoon') { raccoonTap(o); return; }
      if (o.userData.tag === 'capy') { capyTap(); return; }
      if (o.userData.tag === 'penguin') { penguinTap(o); return; }
    }
    // the giant flower head counts as a petal tap too
    var hh = raycaster.intersectObject(head, true); if (hh.length) { pluck(); return; }
    closeMsg();
    var gp = raycaster.ray.intersectPlane(new T.Plane(new T.Vector3(0, 1, 0), 0), new T.Vector3()); if (gp && gp.length() < 60) bloomAt(gp);
  }
  /* tap the grass: a flower pops up, a butterfly takes off, the meadow plays a note */
  var PENT = [523, 587, 659, 784, 880, 1046, 1175, 1318], noteI = 0, bloomN = 0;
  var bfCols = [S.C.pink2 || '#ff8ab0', S.C.yellow || '#ffd23c', '#ffffff', '#b8a0ff', '#8ad0ff'];
  function bloomAt(p) {
    S.tone(PENT[(noteI = (noteI + 1 + (Math.random() * 3 | 0)) % PENT.length)], 0.4, 'sine', 0.22); S.vibrate(6);
    var f = new T.Group(); f.position.copy(p); scene.add(f);
    P(G.cyl, 0x4f7a2a, [0.03, 0.5, 0.03], [0, 0.25, 0], null, f);
    var c = new T.Color(bfCols[bloomN++ % bfCols.length]).getHex();
    for (var i = 0; i < 6; i++) { var pg = new T.Group(); pg.rotation.y = i / 6 * Math.PI * 2; pg.position.y = 0.52; f.add(pg); P(G.sph, c, [0.07, 0.02, 0.14], [0, 0, 0.12], [-0.3, 0, 0], pg); }
    P(G.sph, 0xffd23c, 0.06, [0, 0.54, 0], null, f);
    f.scale.setScalar(0.01); var t0 = 0; anims.push(function (dt) { t0 += dt; f.scale.setScalar(Math.min(1, S.ease(Math.min(1, t0 / 0.6))) * 1.6); return t0 < 0.7; });
    var bf = new T.Group(); bf.position.set(p.x, 0.6, p.z); scene.add(bf); var wings = [];
    [-1, 1].forEach(function (s2) { var wg = new T.Group(); bf.add(wg); P(G.sph, c, [0.16, 0.01, 0.12], [s2 * 0.15, 0, 0], null, wg); wings.push(wg); });
    P(G.cyl, 0x2a2a2a, [0.02, 0.16, 0.02], [0, 0, 0], [Math.PI / 2, 0, 0], bf);
    var vx = (Math.random() - 0.5) * 1.2, vz = (Math.random() - 0.5) * 1.2, t1 = 0;
    anims.push(function (dt) { t1 += dt; bf.position.x += vx * dt + Math.sin(t1 * 3) * dt * 0.6; bf.position.z += vz * dt; bf.position.y += dt * (0.6 + Math.sin(t1 * 4) * 0.5); wings[0].rotation.z = Math.sin(t1 * 26) * 0.9; wings[1].rotation.z = -Math.sin(t1 * 26) * 0.9; bf.rotation.y = Math.atan2(vx, vz); if (t1 > 9) { scene.remove(bf); return false; } return true; });
    if (bloomN === 1) showMsg('🦋', 'Every tap plants a flower and lets a butterfly go. Play the whole meadow like a piano.');
  }
  ['x', 'y', 'z'].forEach(function (a) { Object.defineProperty(cam, 't' + a, { get: function () { return cam.t[a]; }, set: function (v) { cam.t[a] = v; } }); });
  var idle = 9, Zm = DZ(cv, { cam: cam, min: 1.4, max: 40, fov: camera.fov, pitchLim: [0.02, 1.3], home: function () { var h = VIEWS.home; return { tx: h.t[0], ty: h.t[1], tz: h.t[2], dist: h.dist, pitch: h.pitch }; }, start: function () { fly = null; idle = 0; }, change: function () { idle = 0; }, bound: function (c) { c.t.y = Math.max(0.3, c.t.y); },
    pick: function (x, y) { ndc.set(x / W * 2 - 1, -(y / H) * 2 + 1); raycaster.setFromCamera(ndc, camera); var h = raycaster.intersectObjects(pick, true)[0] || raycaster.intersectObject(head, true)[0]; if (h) return { p: h.point.toArray() }; var g = raycaster.ray.intersectPlane(new T.Plane(new T.Vector3(0, 1, 0), 0), new T.Vector3()); return g && g.length() < 60 ? { p: g.toArray() } : null; },
    tap: function (h, x, y) { tap(x, y); } });

  /* ---------- loop ---------- */
  var last = 0, time = 0;
  function frame(tm) {
    requestAnimationFrame(frame);
    if (S.paused) { last = 0; return; }
    var dt = last ? Math.min((tm - last) / 1000, 0.05) : 0.016; last = tm; time += dt; fps.tick(dt);
    if (fly) { fly.k = Math.min(1, fly.k + dt / 1.3); var e = S.ease(fly.k); cam.yaw = S.lerp(fly.from.yaw, fly.to.yaw, e); cam.pitch = S.lerp(fly.from.pitch, fly.to.pitch, e); cam.dist = S.lerp(fly.from.dist, fly.to.dist, e); cam.t.lerpVectors(fly.from.t, fly.to.t, e); if (fly.k >= 1) fly = null; }
    else { Zm.update(dt); idle += dt; if (idle > 4 && !Zm.busy() && cam.dist > 6 && !msg.classList.contains('open')) cam.yaw += dt * 0.03; }
    camApply();
    head.rotation.z = Math.sin(time * 0.4) * 0.06;
    letters.forEach(function (g) { g.position.y = g.userData.baseY + Math.sin(time * 1.1 + g.userData.ph) * 0.25; if (g.userData.spin > 0) { g.userData.spin = Math.max(0, g.userData.spin - dt * 1.2); g.rotation.y = g.userData.baseR + S.ease(1 - g.userData.spin) * Math.PI * 2; } });
    raccoons.forEach(function (r, k) { r.userData.mk.position.y = 2.7 + Math.sin(time * 2.4 + k) * 0.2; if (r.userData.head) r.userData.head.rotation.y = Math.sin(time * 0.9 + k * 2) * 0.4; if (r.userData.tail) r.userData.tail.rotation.y = Math.sin(time * 2.5 + k) * 0.35; });
    pengs.forEach(function (p, k) { p.userData.wings[0].rotation.z = 0.15 + Math.sin(time * 2 + k) * 0.12; p.userData.wings[1].rotation.z = -0.15 - Math.sin(time * 2 + k) * 0.12; });
    anims = anims.filter(function (f) { return f(dt, time) !== false; });
    renderer.render(scene, camera);
  }
  window.addEventListener('resize', resize);
  S.homeButton().addEventListener('click', function () { if (!window.kpBack()) S.goHome(); });
  (function () {
    var c = document.querySelector('[data-c=sunflower] .e'); if (c) c.textContent = FL.emoji;
    var r = document.querySelector('[data-c=raccoons]'); if (r) { r.querySelector('.e').textContent = S.ANIMALS[AN1].emoji; r.childNodes[1].nodeValue = plural(AN1).replace(/^./, function (m) { return m.toUpperCase(); }); }
    var paras = MW.note.map(function (x) { return '<p>' + S.te(x) + '</p>'; }).join('');
    var art = document.querySelector('#note .letter');
    art.innerHTML = '<p class="l-hi">' + S.esc(S.P.nick || S.P.her) + ',</p>' + paras + '<p class="end-line">' + S.esc(WORDS.ending()) + '</p><p class="l-sign">Love, ' + S.esc(S.P.his) + '</p>';
    document.querySelector('#note .seal').textContent = FL.emoji;
    document.querySelector('.title h1').textContent = S.P.her + "'s favourite place";
    document.querySelector('.title p').textContent = 'all ' + FL.name.toLowerCase() + 's and soft things';
  })();
  resize(); updChips();
  (document.fonts ? document.fonts.load('400 72px "Young Serif"') : Promise.resolve()).catch(function () {}).then(function () { requestAnimationFrame(frame); hintFor('sunflower'); });
  window.__fav = { tap: tap, st: st, pluck: pluck, raccoonTap: raccoonTap, raccoons: raccoons, capyTap: capyTap, penguinTap: penguinTap, pengs: pengs, flyTo: flyTo, VIEWS: VIEWS, openNote: openNote, letterTap: letterTap, letters: letters };
}
