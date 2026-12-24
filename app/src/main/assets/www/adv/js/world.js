/* Her world: garden, aquarium and zoo. three.js r128. */
function kpWorld() {
  var T = THREE, P = SM.P, G = SM.G, M = SM.M, V = window.PLUS || null, HOME = WW.personal, LX = LW.ctx(G0().C);
  function G0() { return window.G; }
  /* Her favourite flower and animals go first in their worlds. */
  function tint(build, map) { return function () { var g = build(); g.traverse(function (o) { if (o.isMesh && o.material && o.material.color) { var h = o.material.color.getHex(); if (map[h] != null) { o.material = o.material.clone(); o.material.color.setHex(map[h]); } } }); return g; }; }
  function favFirst(list) {
    var fav = [S.FLOWERS[S.P.flower].name.toLowerCase()].concat(S.P.animals.map(function (a) { return S.ANIMALS[a].name.toLowerCase(); }));
    var alias = { 'bunny': 'rabbit', 'panda': 'giant panda' };
    fav = fav.map(function (f) { return alias[f] || f; });
    function rank(a) { var i = fav.indexOf(a[1].toLowerCase()); return i < 0 ? 99 : i; }
    var out = [];
    ['g', 'a', 'z'].forEach(function (w) {
      var part = list.filter(function (a) { return a[0] === w; });
      part = part.map(function (a, i) { return [a, i]; }).sort(function (x, y) { return (rank(x[0]) - rank(y[0])) || (x[1] - y[1]); }).map(function (x) { return x[0]; });
      out = out.concat(part);
    });
    return out;
  }
  var PAIR = HOME ? S.t('{her} and {his}') : 'Penguin pair';
  var ITEMS = favFirst([
    // garden: sunflower first
    ['g', 'Sunflower', 'Young sunflowers turn through the day to follow the sun.', 'I turn toward you like that. You\'re our sun.', function () { return SM.F.sunflower(1.2); }],
    ['g', 'Rose', 'Its petals are edible, and rosewater is made from them.', 'Soft, strong and full of thorns for anyone who messes with us. Very you.', function () { return SM.F.rose(1.3); }],
    ['g', 'Vanilla orchid', "Real vanilla comes from this orchid's pods.", 'The best things take time and patience. You taught me that.', SM.F.orchid],
    ['g', 'Chocolate cosmos', 'It really does smell like chocolate.', 'Still not as sweet as you on a good day.', SM.F.chococosmos],
    ['g', 'Jasmine', 'Its scent grows strongest after dark.', 'Like your kindness: quiet all day, and then suddenly the whole house knows.', SM.F.jasmine],
    ['g', 'Lavender', 'People have used its scent to relax for centuries.', 'Your voice does it faster. It always has.', SM.F.lavender],
    ['g', 'Tulip', "Tulips keep growing even after they're cut.", 'Like you. Nothing ever stops you.', SM.F.tulip],
    ['g', 'Lotus', 'It rises out of muddy water perfectly clean.', 'You come through hard days still kind, just like this.', SM.F.lotus],
    ['g', 'Cherry blossom', 'The trees bloom for only a week or two.', "Good days with you go by just as fast. I try to notice every one.", SM.F.cherry],
    ['g', 'Hibiscus', 'Most blooms last just a day, and they make a ruby red tea.', 'One day with you beats a year of anything else.', SM.F.hibiscus],
    ['g', 'Marigold', 'The flower of Indian festivals, strung into garlands.', "Any day you're in feels like a festival.", SM.F.marigold],
    ['g', 'Hydrangea', "On many kinds, the soil's acidity changes the colour.", 'You change the colour of my whole day.', SM.F.hydrangea],
    ['g', 'Forget-me-not', 'The buds often open pink, then turn blue.', 'As if I could ever forget a single thing you taught me.', SM.F.forgetmenot],
    ['g', 'Peony', 'A peony plant can live for a hundred years.', 'Good. I need at least that long with you.', SM.F.peony],
    ['g', 'Daisy', 'It closes at night and opens again in the morning.', 'Our house used to wake up the moment you did.', SM.F.daisy],
    ['g', 'Snapdragon', 'Squeeze the sides and it opens its mouth like a dragon.', 'Sweet, with a little bite. Very you.', SM.F.snapdragon],
    ['g', 'Bird of paradise', 'It looks just like a bright bird about to fly.', 'You always made me feel like I could fly.', SM.F.birdofparadise],
    ['g', 'Poppy', 'Poppy seeds can sleep in the soil for decades, waiting for their moment.', "Some things in you only bloom when it matters most. I've seen it.", tint(SM.F.tulip, { 0xff4a6a: 0xe8301a, 0xff5a7a: 0xf04a20 })],
    ['g', 'Gerbera', 'Gerbera daisies turn their faces toward the sun, like sunflowers do.', 'Turns out I am a gerbera. I always look for you first.', tint(SM.F.daisy, { 0xffffff: 0xff7a40 })],
    ['g', 'Camellia', 'Tea, green or black, comes from the leaves of a camellia.', "You're my comfort drink. Calm, warm, and always there.", tint(function () { return SM.F.rose(1); }, { 0xd8204a: 0xf8c0cc, 0xc81840: 0xf4a8b8, 0xb8123a: 0xf090a8, 0xa00e30: 0xe87898, 0x9a0c2c: 0xe06a8a })],
    ['g', 'Anemone', 'In Greek myth, anemones grew wherever Aphrodite\'s tears fell.', 'Even the old myths agree: love makes things grow.', tint(SM.F.hibiscus, { 0xd81a3a: 0x7a4ac8, 0x8a0a1a: 0x1a1030 })],
    ['g', 'Yellow rose', 'Yellow roses were once rare, bred from wild roses of the Middle East.', 'Rare, bright, and the best thing in any garden. Sounds like someone I know.', tint(function () { return SM.F.rose(1); }, { 0xd8204a: 0xffd84a, 0xc81840: 0xffc83a, 0xb8123a: 0xf8b82a, 0xa00e30: 0xf0a820, 0x9a0c2c: 0xe89a10 })],
    ['g', 'Moonflower', 'It opens at dusk and glows white in moonlight.', 'The moon has competition whenever you smile.', SM.F.moonflower],
    // aquarium
    ['a', 'Clownfish', 'They live safely among stinging anemone tentacles.', "You're my safe place too.", SM.S.clownfish],
    ['a', 'Blue tang', 'It hides a tiny sharp spine beside its tail.', 'Gentle, and not to be messed with. Hi, {nick}.', SM.S.bluetang],
    ['a', 'Angelfish', 'French angelfish are often seen travelling in pairs.', "That's how I want to do life: side by side with you.", SM.S.angelfish],
    ['a', 'Pufferfish', 'It gulps water to blow itself up like a balloon.', "Exactly my chest when someone asks who my {rel} is.", SM.S.puffer],
    ['a', 'Seahorse', 'Pairs greet each other with a dance, and dads carry the babies.', 'Save me a dance at the next family wedding.', SM.S.seahorse],
    ['a', 'Sea turtle', 'Females often return to the beach area where they hatched.', "I'd find my way back to you from any ocean.", SM.S.turtle],
    ['a', 'Jellyfish', 'It has no brain and no heart.', 'Lucky for me, you have enough brain and heart for the whole family.', SM.S.jelly],
    ['a', 'Octopus', 'It has three hearts.', 'If I had three, you would still have all of them.', SM.S.octopus],
    ['a', 'Shark', 'Sharks have been around longer than trees.', "You've been holding me together for what feels like that long.", SM.S.shark],
    ['a', 'Blue whale', 'The largest animal known to have ever lived.', 'My thank-you to you is still bigger.', SM.S.whale],
    ['a', 'Dolphin', 'Bottlenose dolphins have signature whistles, a bit like names.', 'Mine would just be "{nick}" on repeat.', SM.S.dolphin],
    ['a', 'Manta ray', 'It has the largest brain of any fish.', "And you're still the smartest one I know.", SM.S.manta],
    ['a', 'Sea otter', "Otters sometimes hold hands so they don't drift apart.", "Give me your hand. I'm not letting go.", SM.S.otter],
    ['a', 'Crab', 'Most crabs walk sideways.', 'However sideways life gets, I know where home is.', SM.S.crab],
    ['a', 'Penguin', 'Gentoo males offer a pebble to the one they choose.', 'If I had one pebble, you know whose it would be.', function () { return SM.A.penguin(); }],
    ['a', PAIR, 'Two penguins who are always standing together.', "One of them is you. The other is very lucky to have you.", null],
    ['a', 'Seal', 'Seals can nap underwater between breaths.', "You deserve that many naps. Take them.", SM.S.seal],
    // zoo: capybara first, raccoon next to it
    ['z', 'Capybara', 'Famously calm, and happy to sit with other animals.', "Everything feels calm when you're around.", SM.A.capybara],
    ['z', 'Raccoon', 'Its front paws are incredibly sensitive.', 'You can find anything. Keys, socks, the truth. Every time.', SM.A.raccoon],
    ['z', 'Elephant', 'They can remember friends for many years.', 'I remember every little thing you ever did for me.', SM.A.elephant],
    ['z', 'Giraffe', "It's the tallest animal on land.", "From up there, you'd still be the best view.", SM.A.giraffe],
    ['z', 'Lion', "A lion's roar can carry about 8 kilometres.", "That's how loudly I'd tell people you're my {rel}.", SM.A.lion],
    ['z', 'Tiger', 'No two tigers have the same stripes.', 'There is only one you, and I got lucky.', SM.A.tiger],
    ['z', 'Zebra', "Every zebra's pattern is different.", "In any crowd, I'd spot you first.", SM.A.zebra],
    ['z', 'Red panda', 'It wraps its fluffy tail around itself to keep warm.', "I'm volunteering to be your blanket.", SM.A.redpanda],
    ['z', 'Giant panda', 'It spends around half the day eating.', "You, me and snacks. That's the dream.", SM.A.panda],
    ['z', 'Koala', 'Its fingerprints look remarkably like ours.', 'Yours are all over who I am.', SM.A.koala],
    ['z', 'Flamingo', 'It turns pink because of what it eats.', 'I\'m proud because of you.', SM.A.flamingo],
    ['z', 'Peacock', "Its blue comes from how the feathers bend light, not blue pigment.", 'You shine without even trying.', SM.A.peacock],
    ['z', 'Hippo', 'Its skin makes a reddish fluid that works like sunscreen.', 'You glow without any help at all.', SM.A.hippo],
    ['z', 'Rabbit', "Happy rabbits leap and twist in the air. It's called a binky.", "That's me when your name lights up my phone.", SM.A.rabbit],
    ['z', 'Hedgehog', "It's covered in thousands of spines and curls up when scared.", 'Even on your prickly days, I want the hug.', SM.A.hedgehog]
  ]).map(function (a, i) { return { id: i, w: a[0], name: a[1], fact: a[2], comp: S.t(WW.line(a[1], a[3], a[1] === PAIR)), build: a[4] }; });
  var TOTAL = ITEMS.length; // 50
  var LETTERS = !HOME ? [] : WORDS.nameLetters().map(function (c) { return [c, S.t(WORDS.MEADOW.letters[c] || 'Lovely, lovely you.')]; });
  var WORD_LANGS = ['English', 'Hindi', 'Marathi', 'Gujarati', 'Punjabi', 'Bengali', 'Tamil', 'Telugu', 'Spanish', 'French', 'Italian', 'German', 'Portuguese', 'Japanese', 'Korean', 'Chinese', 'Arabic', 'Russian'];

  /* ---------- renderer ---------- */
  var cv = document.getElementById('cv');
  var renderer;
  try { renderer = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); }
  catch (e) { document.getElementById('err').style.display = 'flex'; return; }
  if (V) { V.setup(renderer); V.worlds = null; }
  var fps = S.makeFps(function (d) { renderer.setPixelRatio(d); resize(); if (V) V.slower(); }, 1.5, 0.85);
  renderer.setPixelRatio(fps.dpr);
  var camera = new T.PerspectiveCamera(62, 1, V ? 0.06 : 0.1, 400);
  var W = 1, H = 1;
  function resize() { W = window.innerWidth; H = window.innerHeight; renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix(); applyShift(); }

  /* ---------- state ---------- */
  var book = S.load('kp_book', null) || {}; book.found = book.found || [];
  var worlds = {}, cur = null, night = false, raycaster = new T.Raycaster();
  var cardItem = null, cardUnback = null, flight = null, shift = 0, shiftT = 0;
  var tmpV = new T.Vector3(), tmpV2 = new T.Vector3();

  /* ---------- shared bits ---------- */
  var heartTex = SM.tex(64, 64, function (g) { g.translate(32, 34); g.fillStyle = S.C.pink2; g.beginPath(); g.moveTo(0, 14); g.bezierCurveTo(-34, -8, -16, -34, 0, -16); g.bezierCurveTo(16, -34, 34, -8, 0, 14); g.fill(); });
  var dotTex = SM.tex(64, 64, function (g) { var r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.35, 'rgba(255,255,255,.6)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
  var petalTex = SM.tex(32, 32, function (g) { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(16, 16, 9, 14, 0.5, 0, 7); g.fill(); });
  var hearts = [];
  function burstHearts(pos, n, world) {
    var tx = HOME ? heartTex : petalTex, cl = [0xffd36a, 0xff9ab8, 0xffffff, 0xb8e07a];
    for (var i = 0; i < (n || 12); i++) {
      var s = new T.Sprite(new T.SpriteMaterial({ map: tx, color: HOME ? 0xffffff : cl[i % 4], transparent: true, depthWrite: false }));
      s.position.copy(pos); s.scale.setScalar(0.35 + Math.random() * 0.3);
      s.userData.v = new T.Vector3((Math.random() - 0.5) * 3, 2 + Math.random() * 3, (Math.random() - 0.5) * 3); s.userData.t = 0;
      (world || worlds[cur]).scene.add(s); hearts.push(s);
    }
  }
  function updHearts(dt) {
    hearts = hearts.filter(function (s) {
      s.userData.t += dt; s.position.addScaledVector(s.userData.v, dt); s.userData.v.y -= dt * 1.5;
      s.material.opacity = Math.max(0, 1 - s.userData.t / 1.6);
      if (s.userData.t > 1.6) { s.parent && s.parent.remove(s); s.material.dispose(); return false; }
      return true;
    });
  }
  function skyDome(top, bottom) {
    var mat = new T.ShaderMaterial({
      uniforms: { top: { value: new T.Color(top) }, bottom: { value: new T.Color(bottom) } }, side: T.BackSide, depthWrite: false, fog: false,
      vertexShader: 'varying float h; void main(){ h=normalize(position).y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
      fragmentShader: 'uniform vec3 top; uniform vec3 bottom; varying float h; void main(){ gl_FragColor=vec4(mix(bottom,top,smoothstep(-0.05,0.5,h)),1.0); }'
    });
    var m = new T.Mesh(new T.SphereGeometry(300, 24, 12), mat); m.renderOrder = -10; return m;
  }
  function groundTex(c1, c2) {
    var t = SM.tex(256, 256, function (g, w, h) {
      g.fillStyle = c1; g.fillRect(0, 0, w, h);
      for (var i = 0; i < 2600; i++) { g.fillStyle = Math.random() < 0.5 ? c2 : 'rgba(255,255,220,.08)'; g.fillRect(Math.random() * w, Math.random() * h, 2, 3 + Math.random() * 4); }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(V ? 26 : 40, V ? 26 : 40); return t;
  }

  /* gravel path with small pebbles */
  function pathMat(c, rx, ry) {
    var t = SM.tex(256, 256, function (g, w, h) { g.fillStyle = c; g.fillRect(0, 0, w, h); for (var i = 0; i < 900; i++) { var x = Math.random() * w, y = Math.random() * h, r = 1.5 + Math.random() * 4.5; g.fillStyle = 'rgba(70,50,20,.28)'; g.beginPath(); g.ellipse(x, y + 1.4, r, r * 0.8, 0, 0, 7); g.fill(); g.fillStyle = ['#e6d9b4', '#d3c193', '#bfa978', '#efe6cc', '#b9a988'][i % 5]; g.beginPath(); g.ellipse(x, y, r, r * 0.8, 0, 0, 7); g.fill(); } });
    t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx / 1.3, ry / 1.3); return new T.MeshLambertMaterial({ map: t });
  }
  /* 3D "I love you" words you can grab, throw, and tap */
  function addWords(world, center, radius, y0) {
    var PH = LW.phrases(LX, LW.modes(LX)[0][0]); if (!PH) return;
    var langs = WORD_LANGS.map(function (n) { return PH.filter(function (l) { return l[0] === n; })[0]; }).filter(Boolean);
    langs.forEach(function (L, i) {
      var g = SM.thickText(L[1], { height: 0.55, size: 72, color: S.C.cream, stroke: S.C.rose, side: S.C.rose, layers: 5, depth: 0.1 });
      var a = i / langs.length * Math.PI * 2;
      var home = new T.Vector3(center.x + Math.cos(a) * radius, y0 + (i % 3) * 0.9, center.z + Math.sin(a) * radius);
      g.position.copy(home); g.lookAt(center.x, home.y, center.z); g.rotateY(Math.PI);
      g.userData.word = { lang: L, home: home.clone(), vel: new T.Vector3(), spin: 0, baseRot: g.rotation.y, phase: Math.random() * 6, held: false };
      world.scene.add(g); world.words.push(g); world.pick.push(g);
    });
  }
  function addLetters(world, center, y) {
    LETTERS.forEach(function (L, i) {
      var g = SM.thickText(L[0], { height: 1.4, size: 140, font: '"Young Serif", serif', weight: 400, color: S.C.yellow, stroke: S.C.olive, side: '#b88a10', layers: 8, depth: 0.3 });
      g.position.set(center.x + (i - (LETTERS.length - 1) / 2) * 1.6, y, center.z); g.userData.letter = L; g.userData.phase = i;
      world.scene.add(g); world.letters.push(g); world.pick.push(g);
    });
  }
  function addItem(world, item, obj, pos, ry, labelY) {
    if (V && item.w === 'a') V.fuseEach(obj);
    obj.position.copy(pos); if (ry != null) obj.rotation.y = ry;
    obj.userData.item = item; item.obj = obj; world.scene.add(obj); world.pick.push(obj);
    if (labelY !== false && item.w === 'g') {
      var lb = SM.label(item.name, { height: 0.36 }); lb.position.set(pos.x, pos.y + (obj.userData.h || 1.5) + 0.45, pos.z); world.scene.add(lb); item.label = lb;
    }
    return obj;
  }

  /* ---------- GARDEN ---------- */
  function buildGarden() {
    var w = { name: 'garden', scene: new T.Scene(), pick: [], words: [], letters: [], anim: [], cam: { pos: new T.Vector3(0, 1.7, 8), yaw: 0, pitch: -0.05 }, bounds: { x: 40, z1: 20, z0: -95 }, ground: null, swim: false };
    var sc = w.scene;
    w.sky = V ? V.sky() : skyDome(0x9fd3ef, 0xfff3c4); sc.add(w.sky);
    sc.fog = new T.Fog(0xf3ecc4, 30, 140);
    w.hemi = new T.HemisphereLight(0xfff6d8, 0x5f6a2c, 0.95); sc.add(w.hemi);
    w.sun = new T.DirectionalLight(0xfff0c8, 0.75); w.sun.position.set(10, 20, 8); sc.add(w.sun);
    var ground = new T.Mesh(new T.PlaneGeometry(220, 220), new T.MeshLambertMaterial({ color: 0xffffff, map: V ? groundTex('#56702a', 'rgba(40,62,20,.5)') : groundTex('#7d8f3a', 'rgba(' + S.RGB.olive + ',.35)') }));
    ground.rotation.x = -Math.PI / 2; sc.add(ground); w.ground = ground;
    var path = new T.Mesh(new T.PlaneGeometry(2.6, 90), V ? pathMat('#cdbb8c', 3, 90) : M(0xe8d9a8)); path.rotation.x = -Math.PI / 2; path.position.set(0, 0.01, -38); sc.add(path);
    for (var i = 0; i < 45; i++) P(G.cyl, 0xd8c890, [0.45 + Math.random() * 0.2, 0.02, 0.35], [(Math.random() - 0.5) * 1.6, 0.02, 6 - i * 2], [0, Math.random(), 0], sc);
    var beds = [];
    // featured flowers on both sides of the path, sunflower first
    ITEMS.filter(function (it) { return it.w === 'g'; }).forEach(function (it, k) {
      var side = k % 2 ? 1 : -1, z = -2 - k * 2.6, obj = it.build();
      obj.scale.multiplyScalar(1.35); obj.userData.h = (obj.userData.h || 1.5) * 1.35;
      if (V) V.fuse(obj);
      addItem(w, it, obj, new T.Vector3(side * 2.9, 0, z), side > 0 ? -0.6 : 0.6); if (V) beds.push([side * 2.9, z, 0.78]);
      P(G.cyl, 0x6a4a2a, [0.9, 0.12, 0.9], [side * 2.9, 0.06, z], null, sc); // little bed
      if (it.name === 'Moonflower') w.moon = obj;
    });
    // fillers: instanced little flowers and sunflowers
    var cols = [0xff6f96, 0xffd23c, 0xffffff, 0xb49cff, 0xff9a3c, 0xff4d6d];
    var fgeo = SM.mergedFlower(0xffffff, 0xffd23c), fmat = new T.MeshLambertMaterial({ vertexColors: true });
    var NFL = V ? [260, 480, 760][V.level] : 360, inst = new T.InstancedMesh(fgeo, V ? V.skin(fmat, { wind: 1 }) : fmat, NFL), m4 = new T.Matrix4(), col = new T.Color();
    for (i = 0; i < NFL; i++) {
      var x, z; do { x = (Math.random() - 0.5) * (V && i % 3 ? 26 : 70); z = 14 - Math.random() * 100; } while (Math.abs(x) < 4.3 || (z < -62 && Math.abs(x) < 16));
      var s = 0.8 + Math.random() * 0.9; m4.compose(new T.Vector3(x, 0, z), new T.Quaternion().setFromEuler(new T.Euler(0, Math.random() * 6, 0)), new T.Vector3(s, s, s));
      inst.setMatrixAt(i, m4); inst.setColorAt(i, col.setHex(cols[i % cols.length]));
    }
    sc.add(inst);
    var sgeo = SM.mergedSunflower(), sun = new T.InstancedMesh(sgeo, V ? V.skin(new T.MeshLambertMaterial({ vertexColors: true }), { wind: 1 }) : new T.MeshLambertMaterial({ vertexColors: true }), 60);
    for (i = 0; i < 60; i++) {
      do { x = (Math.random() - 0.5) * 60; z = 10 - Math.random() * 70; } while (Math.abs(x) < 5);
      s = 0.9 + Math.random() * 0.6; m4.compose(new T.Vector3(x, 0, z), new T.Quaternion().setFromEuler(new T.Euler(0, Math.PI + (Math.random() - 0.5), 0)), new T.Vector3(s, s, s)); sun.setMatrixAt(i, m4);
    }
    sc.add(sun);
    // round olive trees around the edge
    for (i = 0; i < 26; i++) {
      var a = i / 26 * Math.PI * 2, r = 42 + Math.random() * 8, tx = Math.cos(a) * r * 0.8, tz = -38 + Math.sin(a) * r * 1.3;
      P(G.cyl, 0x6a4a2a, [0.3, 3, 0.3], [tx, 1.5, tz], null, sc); P(G.puff, i % 3 ? 0x6f7f2e : 0x86983a, 2.4 + Math.random(), [tx, 4.2, tz], null, sc);
    }
    // their name in roses on a hill
    var hill = new T.Mesh(new T.SphereGeometry(16, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), M(0x8a9a40)); hill.scale.y = 0.42; hill.position.set(0, 0, -80); sc.add(hill);
    var HER = (KP.named ? S.P.her : 'Kizuna').toUpperCase().slice(0, 10), pts = letterPoints(HER, 4), rgeo = SM.mergedRoseHead(), roses = new T.InstancedMesh(rgeo, new T.MeshLambertMaterial({ vertexColors: true }), pts.length);
    pts.forEach(function (p, k) {
      var px = (p[0] - 0.5) * 24, py = 1 - p[1];
      var hz = -64.8 - py * 7.5;
      var dx = px / 16, dz = (hz + 80) / 16, hh = 6.72 * Math.sqrt(Math.max(0, 1 - dx * dx - dz * dz));
      m4.compose(new T.Vector3(px, hh + 0.15, hz), new T.Quaternion(), new T.Vector3(1.5, 1.5, 1.5)); roses.setMatrixAt(k, m4);
    });
    sc.add(roses);
    var hl = SM.label(HER + ", written in roses", { height: 0.5 }); hl.position.set(0, 8.6, -70); sc.add(hl);
    // drifting petals
    var N = 220, pg = new T.BufferGeometry(), pp = new Float32Array(N * 3), pc = new Float32Array(N * 3);
    for (i = 0; i < N; i++) { pp[i * 3] = (Math.random() - 0.5) * 50; pp[i * 3 + 1] = Math.random() * 10; pp[i * 3 + 2] = 10 - Math.random() * 80; col.setHex(i % 2 ? 0xffb6c8 : 0xffe680); pc.set([col.r, col.g, col.b], i * 3); }
    pg.setAttribute('position', new T.BufferAttribute(pp, 3)); pg.setAttribute('color', new T.BufferAttribute(pc, 3));
    var petals = new T.Points(pg, new T.PointsMaterial({ size: 0.22, map: petalTex, vertexColors: true, transparent: true, depthWrite: false, alphaTest: 0.1 }));
    sc.add(petals);
    w.anim.push(function (dt, t) {
      for (var i = 0; i < N; i++) { pp[i * 3 + 1] -= dt * (0.4 + (i % 5) * 0.08); pp[i * 3] += Math.sin(t * 0.7 + i) * dt * 0.5; if (pp[i * 3 + 1] < 0) pp[i * 3 + 1] = 10; }
      pg.attributes.position.needsUpdate = true;
    });
    // fireflies (night only)
    var FN = 140, fg = new T.BufferGeometry(), fpos = new Float32Array(FN * 3), fseed = [];
    for (i = 0; i < FN; i++) { fseed.push([(Math.random() - 0.5) * 40, 0.4 + Math.random() * 3, 8 - Math.random() * 75, Math.random() * 6]); }
    fg.setAttribute('position', new T.BufferAttribute(fpos, 3));
    w.fire = new T.Points(fg, new T.PointsMaterial({ size: 0.35, map: dotTex, color: 0xe8ff7a, transparent: true, depthWrite: false, blending: T.AdditiveBlending }));
    w.fire.visible = false; sc.add(w.fire);
    w.anim.push(function (dt, t) {
      if (!w.fire.visible) return;
      for (var i = 0; i < FN; i++) { var f = fseed[i]; fpos[i * 3] = f[0] + Math.sin(t * 0.5 + f[3]) * 1.5; fpos[i * 3 + 1] = f[1] + Math.sin(t * 0.9 + f[3] * 2) * 0.4; fpos[i * 3 + 2] = f[2] + Math.cos(t * 0.4 + f[3]) * 1.5; }
      fg.attributes.position.needsUpdate = true;
      w.fire.material.opacity = 0.7 + Math.sin(t * 3) * 0.3;
    });
    // stars
    var sg = new T.BufferGeometry(), sp = new Float32Array(400 * 3);
    for (i = 0; i < 400; i++) { var v = new T.Vector3(Math.random() - 0.5, Math.random() * 0.8 + 0.1, Math.random() - 0.5).normalize().multiplyScalar(250); sp.set([v.x, v.y, v.z], i * 3); }
    sg.setAttribute('position', new T.BufferAttribute(sp, 3));
    w.stars = new T.Points(sg, new T.PointsMaterial({ size: 1.6, color: 0xffffff, fog: false, sizeAttenuation: false })); w.stars.visible = false; sc.add(w.stars);
    // gentle sway for featured flowers
    w.anim.push(function (dt, t) { ITEMS.forEach(function (it) { if (it.w === 'g' && it.obj) it.obj.rotation.z = Math.sin(t * 1.2 + it.id) * 0.03; }); });
    addWords(w, new T.Vector3(0, 0, V ? 4 : 8), V ? 12 : 7, V ? 4.4 : 3.6);
    addLetters(w, new T.Vector3(0, 0, -6), 5.2);
    if (V) dress(w, { count: V.grassCount(), holes: beds, path: 1.42, zEnd: -62, tall: 0.4 });
    w.onGroundTap = function (p) { plantFlower(w, p); if (HK) HK.on('plant'); };
    return w;
  }
  function letterPoints(text, step) {
    var c = document.createElement('canvas'), g = c.getContext('2d'); c.width = 300; c.height = 80;
    var fs = 60; g.font = '400 60px "Young Serif", Georgia, serif';
    var mw = g.measureText(text).width; if (mw > 280) { fs = Math.floor(60 * 280 / mw); g.font = '400 ' + fs + 'px "Young Serif", Georgia, serif'; }
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#000'; g.fillText(text, 150, 44);
    var d = g.getImageData(0, 0, 300, 80).data, out = [];
    for (var y = 0; y < 80; y += step) for (var x = 0; x < 300; x += step) if (d[(y * 300 + x) * 4 + 3] > 128) out.push([x / 300, y / 80]);
    return out;
  }
  function plantFlower(w, p) {
    var cols = [0xff6f96, 0xffd23c, 0xffffff, 0xb49cff, 0xff9a3c];
    var f = Math.random() < 0.35 ? SM.F.sunflower(0.55) : SM.F.daisy();
    if (f.children.length > 2 && Math.random() < 0.5) f.traverse(function (o) { if (o.isMesh && o.material.color && o.material.color.getHex() === 0xffffff) o.material = M(cols[(Math.random() * cols.length) | 0]); });
    f.position.copy(p); f.position.y = 0; f.scale.setScalar(0.01); f.rotation.y = Math.random() * 6; w.scene.add(f);
    var t0 = 0; w.anim.push(function grow(dt) { t0 += dt; var k = Math.min(1, t0 / 0.8); f.scale.setScalar(Math.max(0.01, S.ease(k) * (1 + 0.15 * Math.sin(k * Math.PI)))); return k < 1; });
    S.chime(3, 2, 0.06); S.vibrate(10);
    if (!w.planted) { w.planted = 1; S.toast('A flower for you 🌼'); }
  }

  /* new graphics: join the still pieces, add grass, shadows and light */
  function dress(w, grass) {
    var still = w.scene.children.filter(function (o) { return o.isMesh && !o.isInstancedMesh && o !== w.ground && !o.userData.item; }); V.fuse(w.scene, still);
    w.pick.forEach(function (o) { if (o.userData.item) V.shadows(o); }); w.scene.traverse(function (o) { if (o.isMesh && o.material && o.material.isMeshLambertMaterial) { V.skin(o.material); o.receiveShadow = true; } });
    V.shadows(w.scene, true); w.ground.castShadow = false; w.scene.children.forEach(function (o) { if (o.isInstancedMesh) { o.castShadow = false; o.receiveShadow = true; if (!w.swim) o.frustumCulled = false; } });
    V.sun(w.sun); w.scene.add(w.sun.target);
    if (grass) { w.grass = V.grass(grass); w.scene.add(w.grass); w.dir = new T.Vector3(0.5, 0.8, 0.3); }
    else { w.dir = new T.Vector3(0.15, 1, 0.1).normalize(); w.sun.intensity = 2.5; w.hemi.intensity = 1.5; w.hemi.color.set(0x9fe6f2); w.hemi.groundColor.set(0x3a6a5a); w.rim = [0x9ff0ff, 0.6]; w.exp = 1; }
  }

  /* ---------- AQUARIUM ---------- */
  var SURF = 12;
  function buildAquarium() {
    var w = { name: 'aquarium', scene: new T.Scene(), pick: [], words: [], letters: [], anim: [], cam: { pos: new T.Vector3(0, 4, 14), yaw: 0, pitch: 0 }, bounds: { x: 32, z1: 26, z0: -34 }, swim: true };
    var sc = w.scene;
    w.water = new T.Color(V ? 0x0f5f78 : 0x1e6f7f); w.air = new T.Color(0xbfe6ef);
    sc.background = w.water.clone(); sc.fog = new T.Fog(w.water.getHex(), V ? 9 : 6, V ? 62 : 58);
    w.hemi = new T.HemisphereLight(0xbff4ff, 0x2a4a3a, 0.9); sc.add(w.hemi); var dl = new T.DirectionalLight(0xffffff, 0.6); dl.position.set(5, 20, 5); sc.add(dl); w.sun = dl;
    var sand = new T.Mesh(new T.PlaneGeometry(160, 160, 40, 40), new T.MeshLambertMaterial({ color: 0xffffff, map: V ? groundTex('#dcc48c', 'rgba(150,115,60,.35)') : groundTex('#d8c48a', 'rgba(160,130,70,.4)') }));
    var sp = sand.geometry.attributes.position; for (var i = 0; i < sp.count; i++) sp.setZ(i, Math.sin(sp.getX(i) * 0.3) * 0.3 + Math.cos(sp.getY(i) * 0.25) * 0.3);
    sand.geometry.computeVertexNormals(); sand.rotation.x = -Math.PI / 2; sc.add(sand); w.ground = sand;
    var surf = new T.Mesh(new T.PlaneGeometry(160, 160), new T.MeshBasicMaterial({ color: 0x9fe8f0, transparent: true, opacity: 0.35, side: T.DoubleSide, depthWrite: false }));
    if (V) surf = V.surface(SURF); else { surf.rotation.x = -Math.PI / 2; surf.position.y = SURF; } sc.add(surf); w.surfMesh = surf;
    // light rays
    for (i = 0; i < 7; i++) {
      var ray = new T.Mesh(new T.CylinderGeometry(0.6, 2.6, SURF, 12, 1, true), new T.MeshBasicMaterial({ color: 0xe8ffff, transparent: true, opacity: 0.06, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, fog: false }));
      if (V) { ray = V.shaft(SURF + 1); (w.shafts = w.shafts || []).push(ray); }
      ray.position.set((Math.random() - 0.5) * 40, SURF / 2, 10 - Math.random() * 40); ray.rotation.z = 0.15; sc.add(ray);
    }
    // coral and rocks
    var coralC = [0xff7a8a, 0xffa24a, 0xff6fb0, 0xb07aff, 0xffd23c, 0x6ad8c8];
    for (i = 0; i < 46; i++) {
      var cx = (Math.random() - 0.5) * 56, cz = 18 - Math.random() * 50, c = coralC[i % coralC.length], k = i % 4;
      if (Math.abs(cx) < 2.5 && cz > 6) continue;
      if (V) { var sz = 0.8 + Math.random() * 0.9, ry = Math.random() * 6; if (k === 0) { P(V.reef[i % 3], c, sz, [cx, 0, cz], [0, ry, 0], sc); P(V.reef[(i + 1) % 3], c, sz * 0.6, [cx + 0.9, 0, cz + 0.4], [0, ry, 0], sc); } else if (k === 1) P(V.brain, c, [sz, sz * 0.75, sz], [cx, 0.2, cz], [0, ry, 0], sc); else if (k === 2) P(i % 8 === 2 ? V.fan : V.tubes, c, sz * 1.25, [cx, 0, cz], [0, i % 8 === 2 ? 0 : ry, 0], sc); else { P(V.rock, 0x6d7478, [1.5 * sz, 0.95 * sz, 1.3 * sz], [cx, 0.15, cz], [0, ry, 0], sc); P(V.fan, coralC[(i + 2) % 6], 0.7, [cx + 0.3, 0.8 * sz, cz], [0, 0.4, 0.2], sc); } continue; }
      if (k === 0) { for (var b = 0; b < 5; b++) P(G.cyl, c, [0.12, 1 + Math.random(), 0.12], [cx + (Math.random() - 0.5) * 0.6, 0.6, cz + (Math.random() - 0.5) * 0.6], [(Math.random() - 0.5) * 0.8, 0, (Math.random() - 0.5) * 0.8], sc); }
      else if (k === 1) P(G.sph, c, [1, 0.7, 1], [cx, 0.3, cz], null, sc);
      else if (k === 2) { for (b = 0; b < 4; b++) P(G.cone, c, [0.3, 1.2, 0.3], [cx + b * 0.3, 0.6, cz], [0, 0, (b - 1.5) * 0.3], sc); }
      else P(G.sphLo, 0x6a6a6a, [1.4, 0.8, 1.2], [cx, 0.2, cz], [0, Math.random(), 0], sc);
    }
    // kelp ribbons
    var kelps = [];
    for (i = 0; i < 26; i++) {
      var kx = (Math.random() - 0.5) * 60, kz = 16 - Math.random() * 48; if (Math.abs(kx) < 3) kx += 6;
      var kg = new T.Group(); kg.position.set(kx, 0, kz); sc.add(kg); var segs = [];
      var parent = kg;
      for (var s2 = 0; s2 < 8; s2++) { var sgp = new T.Group(); sgp.position.y = s2 ? 1.0 : 0; parent.add(sgp); P(V ? V.frond : G.box, s2 % 2 ? 0x3f8a3a : 0x5fa03a, V ? 1 : [0.35, 1.05, 0.05], [0, V ? 0 : 0.5, 0], V ? [0, s2 * 0.9, 0] : null, sgp); segs.push(sgp); parent = sgp; }
      kelps.push({ segs: segs, ph: Math.random() * 6 });
    }
    w.anim.push(function (dt, t) { kelps.forEach(function (k) { k.segs.forEach(function (s, j) { s.rotation.z = Math.sin(t * 0.9 + k.ph + j * 0.5) * 0.12; s.rotation.x = Math.cos(t * 0.7 + k.ph + j * 0.4) * 0.08; }); }); });
    // bubbles
    var BN = 260, bg = new T.BufferGeometry(), bp = new Float32Array(BN * 3);
    for (i = 0; i < BN; i++) { bp[i * 3] = (Math.random() - 0.5) * 50; bp[i * 3 + 1] = Math.random() * SURF; bp[i * 3 + 2] = 16 - Math.random() * 46; }
    bg.setAttribute('position', new T.BufferAttribute(bp, 3));
    sc.add(new T.Points(bg, new T.PointsMaterial({ size: 0.18, map: dotTex, color: 0xdffcff, transparent: true, depthWrite: false })));
    w.anim.push(function (dt, t) { for (var i = 0; i < BN; i++) { bp[i * 3 + 1] += dt * (0.6 + (i % 7) * 0.15); bp[i * 3] += Math.sin(t * 2 + i) * dt * 0.1; if (bp[i * 3 + 1] > SURF) bp[i * 3 + 1] = 0; } bg.attributes.position.needsUpdate = true; });
    // fish schools (instanced)
    var fishGeo = SM.merge([{ geo: new T.SphereGeometry(1, 8, 6), m: SM.mx([0, 0, 0], [0, 0, 0], [0.07, 0.16, 0.26]), c: 0xffffff }, { geo: new T.ConeGeometry(1, 1, 4), m: SM.mx([0, 0, -0.3], [Math.PI / 2, 0, 0], [0.02, 0.14, 0.14]), c: 0xffffff }]);
    var schoolCols = [0xffd23c, 0x6ac8ff, 0xff8a6a], NF = 40;
    w.schools = [];
    schoolCols.forEach(function (c, si) {
      var im = new T.InstancedMesh(fishGeo, new T.MeshLambertMaterial({ vertexColors: true, color: c }), NF);
      var offs = []; for (var j = 0; j < NF; j++) offs.push(new T.Vector3((Math.random() - 0.5) * 3, (Math.random() - 0.5) * 1.6, (Math.random() - 0.5) * 3));
      var school = { im: im, offs: offs, center: new T.Vector3(), r: 8 + si * 5, y: 3 + si * 2, ph: si * 2, sp: 0.25 - si * 0.04, food: null, foodT: 0, prev: new T.Vector3() };
      sc.add(im); w.schools.push(school);
    });
    var dummy = new T.Object3D();
    w.anim.push(function (dt, t) {
      w.schools.forEach(function (sch) {
        sch.prev.copy(sch.center);
        var goal = new T.Vector3(Math.cos(t * sch.sp + sch.ph) * sch.r, sch.y + Math.sin(t * 0.5 + sch.ph) * 1.2, -6 + Math.sin(t * sch.sp + sch.ph) * sch.r);
        if (sch.food && sch.foodT > 0) { sch.foodT -= dt; goal.copy(sch.food); if (sch.foodT <= 0) sch.food = null; }
        sch.center.lerp(goal, Math.min(1, dt * (sch.food ? 1.6 : 0.8)));
        var dir = tmpV2.subVectors(sch.center, sch.prev); if (dir.lengthSq() < 1e-8) dir.set(1, 0, 0);
        var yaw = Math.atan2(dir.x, dir.z);
        for (var j = 0; j < NF; j++) {
          var o = sch.offs[j]; dummy.position.set(sch.center.x + o.x + Math.sin(t * 1.3 + j) * 0.3, sch.center.y + o.y + Math.cos(t + j) * 0.2, sch.center.z + o.z);
          dummy.rotation.set(0, yaw + Math.sin(t * 6 + j) * 0.15, 0); dummy.updateMatrix(); sch.im.setMatrixAt(j, dummy.matrix);
        }
        sch.im.instanceMatrix.needsUpdate = true;
      });
    });
    // named creatures
    var A = function (name) { return ITEMS.filter(function (x) { return x.name === name; })[0]; };
    var anem = new T.Group(); for (i = 0; i < (V ? 46 : 18); i++) if (V) { var ar = Math.sqrt(i / 46) * 0.62, aa = i * 2.39996; P(G.cone, i % 3 ? 0xff9ad8 : 0xffc6ec, [0.055, 0.75 + (i % 5) * 0.07, 0.055], [Math.cos(aa) * ar, 0.36, Math.sin(aa) * ar], [Math.sin(aa) * ar * 0.9, 0, -Math.cos(aa) * ar * 0.9], anem); } else P(G.cyl, 0xff9ad8, [0.06, 0.9, 0.06], [Math.cos(i) * 0.4, 0.45, Math.sin(i) * 0.4], [Math.cos(i * 1.3) * 0.4, 0, Math.sin(i * 1.3) * 0.4], anem); anem.position.set(-4, 0, 2); sc.add(anem); if (V) V.fuse(anem);
    function swim(obj, cx, cy, cz, rx, rz, sp, ph, bob) {
      w.anim.push(function (dt, t) {
        var a = t * sp + ph; obj.position.set(cx + Math.cos(a) * rx, cy + Math.sin(t * 0.8 + ph) * (bob || 0.3), cz + Math.sin(a) * rz);
        obj.rotation.y = Math.atan2(-Math.sin(a) * rx * Math.sign(sp), Math.cos(a) * rz * Math.sign(sp));
        if (obj.userData.tail) obj.userData.tail.rotation.y = Math.sin(t * 8) * 0.35;
      });
    }
    var o;
    o = addItem(w, A('Clownfish'), A('Clownfish').build(), new T.Vector3(-4, 1.2, 2)); o.scale.setScalar(1.6); swim(o, -4, 1.3, 2, 0.8, 0.8, 1.2, 0, 0.2);
    o = addItem(w, A('Blue tang'), A('Blue tang').build(), new T.Vector3(3, 2.5, -1)); o.scale.setScalar(1.6); swim(o, 3, 2.6, -1, 2, 1.4, 0.8, 1, 0.4);
    o = addItem(w, A('Angelfish'), A('Angelfish').build(), new T.Vector3(-3, 3, -6)); o.scale.setScalar(1.7); swim(o, -3, 3.2, -6, 1.5, 1.2, -0.6, 2, 0.3);
    var mate = SM.S.angelfish(); mate.scale.setScalar(1.4); sc.add(mate); swim(mate, -3, 3.6, -6, 1.5, 1.2, -0.6, 2.5, 0.3);
    o = addItem(w, A('Pufferfish'), A('Pufferfish').build(), new T.Vector3(5, 1.6, -7)); o.scale.setScalar(1.3);
    (function (pf) { w.anim.push(function (dt, t) { var k = 1 + Math.max(0, Math.sin(t * 0.8)) * 0.35; pf.userData.puff.scale.setScalar(k); pf.position.y = 1.6 + Math.sin(t) * 0.3; pf.rotation.y = t * 0.3; }); })(o);
    o = addItem(w, A('Seahorse'), A('Seahorse').build(), new T.Vector3(-7, 1.4, -10)); o.scale.setScalar(1.3);
    (function (sh) { w.anim.push(function (dt, t) { sh.position.y = 1.4 + Math.sin(t * 1.1) * 0.25; sh.rotation.y = Math.sin(t * 0.5) * 0.6; }); })(o);
    o = addItem(w, A('Sea turtle'), A('Sea turtle').build(), new T.Vector3(2, 5, -12)); o.scale.setScalar(1.4);
    (function (tu) { swim(tu, 0, 5.5, -12, 7, 4, 0.18, 0, 0.6); w.anim.push(function (dt, t) { tu.userData.fl.forEach(function (f, k) { f.rotation.z = Math.sin(t * 2 + k) * 0.4; }); }); })(o);
    o = addItem(w, A('Jellyfish'), A('Jellyfish').build(), new T.Vector3(-4, 7, -3)); o.scale.setScalar(1.3);
    (function (j) { w.anim.push(function (dt, t) { var p = Math.sin(t * 1.6); j.position.y = 7 + Math.sin(t * 0.5) * 1.2; j.scale.set(1.3 + p * 0.08, 1.3 - p * 0.1, 1.3 + p * 0.08); }); })(o);
    o = addItem(w, A('Octopus'), A('Octopus').build(), new T.Vector3(6, 0.2, -2)); o.scale.setScalar(1.2);
    (function (oc) { w.anim.push(function (dt, t) { oc.userData.arms.forEach(function (a, k) { a.rotation.y = Math.sin(t + k) * 0.08; }); oc.rotation.y = Math.sin(t * 0.3) * 0.3; }); })(o);
    o = addItem(w, A('Shark'), A('Shark').build(), new T.Vector3(0, 7, -20)); o.scale.setScalar(1.4); swim(o, 0, 7.5, -8, 20, 16, 0.12, 1, 0.8);
    o = addItem(w, A('Blue whale'), A('Blue whale').build(), new T.Vector3(0, 9, -30)); o.scale.setScalar(1.2); swim(o, 0, 8.5, -10, 30, 22, -0.05, 2, 0.6);
    o = addItem(w, A('Dolphin'), A('Dolphin').build(), new T.Vector3(0, 9, 0)); o.scale.setScalar(1.3);
    (function (d) { swim(d, 4, 9, -4, 9, 7, 0.3, 0, 1.4); w.anim.push(function (dt, t) { d.rotation.x = Math.cos(t * 0.8) * 0.3; }); })(o);
    var d2 = SM.S.dolphin(); d2.scale.setScalar(1.1); sc.add(d2); swim(d2, 4, 9.5, -4, 9, 7, 0.3, 0.5, 1.4);
    o = addItem(w, A('Manta ray'), A('Manta ray').build(), new T.Vector3(0, 4, -18)); o.scale.setScalar(1.4);
    (function (mr) { swim(mr, -2, 4.5, -16, 9, 5, -0.15, 0, 0.8); w.anim.push(function (dt, t) { var f = Math.sin(t * 2) * 0.12; mr.userData.wing.rotation.y = f; mr.userData.under.rotation.y = f; }); })(o);
    o = addItem(w, A('Crab'), A('Crab').build(), new T.Vector3(-1, 0, -2)); o.scale.setScalar(1.6);
    (function (cb) { w.anim.push(function (dt, t) { cb.position.x = -1 + Math.sin(t * 0.6) * 2; cb.userData.claws.forEach(function (c, k) { c.rotation.x = Math.sin(t * 5 + k) * 0.25; }); }); })(o);
    o = addItem(w, A('Penguin'), A('Penguin').build(), new T.Vector3(9, 6, -12));
    (function (pg) { w.anim.push(function (dt, t) { var a = t * 0.5; pg.position.set(12 + Math.cos(a) * 6, 6 + Math.sin(t) * 1.5, -14 + Math.sin(a) * 6); pg.rotation.set(Math.PI / 2 - 0.2, 0, 0); pg.rotation.order = 'YXZ'; pg.rotation.y = -a; pg.userData.wings[0].rotation.z = Math.sin(t * 6) * 0.5; pg.userData.wings[1].rotation.z = -Math.sin(t * 6) * 0.5; }); })(o);
    // penguin island rising above the water
    var isl = new T.Group(); isl.position.set(14, 0, -18); sc.add(isl);
    P(new T.CylinderGeometry(3.2, 5, SURF + 0.6, 12), 0x7a7468, null, [0, (SURF + 0.6) / 2, 0], null, isl);
    P(new T.CylinderGeometry(3.4, 3.2, 0.5, 12), 0xe8e4dc, null, [0, SURF + 0.85, 0], null, isl);
    for (i = 0; i < 6; i++) P(G.sphLo, 0x9a948a, [0.3, 0.2, 0.3], [Math.cos(i) * 1.5, SURF + 1.1, Math.sin(i) * 1.5], null, isl);
    var pair = new T.Group(), ps = SM.A.penguin({ bow: true }), pd = SM.A.penguin();
    ps.position.set(-0.45, 0, 0); ps.rotation.y = 0.35; pd.position.set(0.45, 0, 0); pd.rotation.y = -0.35; pd.scale.setScalar(1.08);
    pair.add(ps); pair.add(pd);
    if (HOME) { var lS = SM.label(S.P.her, { height: 0.3 }); lS.position.set(-0.5, 2.1, 0); pair.add(lS); var lD = SM.label(S.P.his, { height: 0.3 }); lD.position.set(0.55, 2.2, 0); pair.add(lD); }
    pair.userData.h = 2.2;
    if (V) { V.fuseEach(ps); V.fuseEach(pd); }
    addItem(w, A(PAIR), pair, new T.Vector3(14, SURF + 1.1, -16), -0.6);
    w.anim.push(function (dt, t) { ps.userData.wings[0].rotation.z = 0.3 + Math.sin(t * 2) * 0.1; pd.userData.wings[1].rotation.z = -0.3 - Math.sin(t * 2) * 0.1; ps.rotation.z = Math.sin(t * 1.5) * 0.05; pd.rotation.z = -Math.sin(t * 1.5) * 0.05; });
    o = addItem(w, A('Seal'), A('Seal').build(), new T.Vector3(11.4, SURF - 0.3, -15.5), -1.0); o.scale.setScalar(1.2);
    (function (se) { w.anim.push(function (dt, t) { se.userData.head.rotation.x = Math.sin(t * 0.6) * 0.15; }); })(o);
    o = addItem(w, A('Sea otter'), A('Sea otter').build(), new T.Vector3(4, SURF - 0.1, -8)); o.scale.setScalar(1.4);
    (function (ot) { w.anim.push(function (dt, t) { ot.position.y = SURF - 0.12 + Math.sin(t * 1.4) * 0.06; ot.rotation.y = t * 0.15; }); })(o);
    var ot2 = SM.S.otter(); ot2.scale.setScalar(1.3); sc.add(ot2); w.anim.push(function (dt, t) { ot2.position.set(4 + Math.cos(t * 0.15) * 1.1, SURF - 0.1 + Math.sin(t * 1.4 + 1) * 0.06, -8 + Math.sin(t * 0.15) * 1.1 - 0.4); ot2.rotation.y = t * 0.15 + 3.1; });
    // whale, shark and others get bigger labels? keep scene clean: no labels underwater
    addWords(w, new T.Vector3(0, 0, 14), 6.5, 3.2);
    addLetters(w, new T.Vector3(0, 0, 0), 9.6);
    w.onGroundTap = function (p) { if (nightOf.aquarium) { w.fireworks = w.fireworks || []; firework(w, new T.Vector3(p.x, p.y + 2, p.z)); w.anim.push(function (dt) { w.fireworks = w.fireworks.filter(function (f) { return f(dt); }); return w.fireworks.length > 0; }); } feedFish(w, p); };
    if (V) dress(w, null);
    w.foods = [];
    w.anim.push(function (dt) { w.foods = w.foods.filter(function (f) { f.position.y -= dt * 0.6; f.userData.t -= dt; if (f.userData.t <= 0 || f.position.y < 0.1) { sc.remove(f); return false; } return true; }); });
    return w;
  }
  function feedFish(w, p) {
    for (var i = 0; i < 10; i++) { var f = P(G.sphLo, 0xd8a040, 0.07, [p.x + (Math.random() - 0.5) * 0.8, p.y + Math.random() * 0.6, p.z + (Math.random() - 0.5) * 0.8], null, w.scene); f.userData.t = 5; w.foods.push(f); }
    var best = null, bd = 1e9; w.schools.forEach(function (s) { var d = s.center.distanceTo(p); if (d < bd) { bd = d; best = s; } });
    if (best) { best.food = p.clone(); best.foodT = 5; }
    S.pop(); S.vibrate(10);
    if (!w.fed) { w.fed = 1; S.toast('Dinner time! 🐟'); }
  }

  /* ---------- ZOO ---------- */
  function buildZoo() {
    var w = { name: 'zoo', scene: new T.Scene(), pick: [], words: [], letters: [], anim: [], cam: { pos: new T.Vector3(0, 1.7, 9), yaw: 0, pitch: -0.08 }, bounds: { x: 40, z1: 20, z0: -110 }, swim: false, pens: [] };
    var sc = w.scene;
    w.sky = V ? V.sky() : skyDome(0xa8daf0, 0xfff1c8); sc.add(w.sky); sc.fog = new T.Fog(0xf5eecc, 35, 150);
    w.hemi = new T.HemisphereLight(0xfff6d8, 0x5f6a2c, 0.95); sc.add(w.hemi); var dl = new T.DirectionalLight(0xfff0c8, 0.7); dl.position.set(-10, 20, 8); sc.add(dl); w.sun = dl;
    var ground = new T.Mesh(new T.PlaneGeometry(240, 240), new T.MeshLambertMaterial({ color: 0xffffff, map: V ? groundTex('#5d7a2e', 'rgba(44,66,22,.5)') : groundTex('#8a9a40', 'rgba(' + S.RGB.olive + ',.3)') }));
    ground.rotation.x = -Math.PI / 2; sc.add(ground); w.ground = ground;
    var path = new T.Mesh(new T.PlaneGeometry(3.4, 130), V ? pathMat('#c6b181', 4, 130) : M(0xe2cf98)); path.rotation.x = -Math.PI / 2; path.position.set(0, 0.01, -50); sc.add(path);
    var spec = { Elephant: { r: 7, g: 0xb8a070 }, Giraffe: { r: 6.5, g: 0xc8b070 }, Lion: { r: 6, g: 0xd8c080 }, Tiger: { r: 6 }, Zebra: { r: 6, g: 0xc8b878 }, Hippo: { r: 6.5, pond: 1 }, Capybara: { r: 5.2, pond: 1 }, Flamingo: { r: 5, pond: 1 } };
    var zooItems = ITEMS.filter(function (it) { return it.w === 'z'; });
    var z = -6, pens = [];
    zooItems.forEach(function (it, k) {
      var sp = spec[it.name] || { r: 4.6 }, side = k % 2 ? 1 : -1;
      if (k % 2 === 0 && k) z -= 13.5;
      var cx = side * (sp.r + 2.6), cz = z;
      var pen = new T.Group(); pen.position.set(cx, 0, cz); sc.add(pen);
      P(G.cyl, sp.g || 0x93a646, [sp.r, 0.04, sp.r], [0, 0.02, 0], null, pen);
      if (sp.pond) P(G.cyl, 0x5ab0c8, [sp.r * 0.38, 0.05, sp.r * 0.3], [-side * sp.r * 0.35, 0.04, -sp.r * 0.3], null, pen);
      var posts = Math.round(sp.r * 3.2);
      for (var i = 0; i < posts; i++) { var a = i / posts * Math.PI * 2; if (Math.abs(Math.atan2(Math.sin(a), Math.cos(a)) - (side > 0 ? Math.PI : 0)) < 0.25 && false) continue; P(G.cyl, 0x8a6a3a, [0.07, 1.1, 0.07], [Math.cos(a) * sp.r, 0.55, Math.sin(a) * sp.r], null, pen); }
      [0.45, 0.95].forEach(function (y) { P(new T.TorusGeometry(sp.r, 0.04, 4, 48), 0x9a7a48, null, [0, y, 0], [Math.PI / 2, 0, 0], pen); });
      P(G.cyl, 0x6a4a2a, [0.18, 1.8, 0.18], [side * sp.r * 0.45, 0.9, sp.r * 0.45], null, pen); P(G.puff, 0x6f8a2e, 1.1, [side * sp.r * 0.45, 2.2, sp.r * 0.45], null, pen);
      if (V) { V.fuse(pen); pens.push([cx, cz, sp.r - (sp.g ? 0.1 : 1.6)]); }
      var adult = it.build(), baby = it.build(); if (V) { V.fuseEach(adult); V.fuseEach(baby); } baby.scale.setScalar(0.55);
      adult.position.set(0, 0, 0); baby.position.set(0.8, 0, -0.8);
      var holder = new T.Group(); holder.add(adult); holder.add(baby); holder.userData.h = adult.userData.h || 1.5;
      addItem(w, it, holder, new T.Vector3(cx, 0, cz), side > 0 ? -Math.PI / 2 : Math.PI / 2, false);
      var lb = SM.label(it.name, { height: 0.45 }); lb.position.set(cx - side * (sp.r - 0.3), 2.2, cz + sp.r * 0.75); sc.add(lb);
      var pen0 = { it: it, adult: adult, baby: baby, holder: holder, r: sp.r - 1.4, target: new T.Vector3(), wait: Math.random() * 2, speed: it.name === 'Hedgehog' || it.name === 'Rabbit' ? 0.7 : 0.9, snack: null };
      w.pens.push(pen0);
    });
    // trees and bushes
    for (var i = 0; i < 40; i++) { var x = (Math.random() < 0.5 ? -1 : 1) * (22 + Math.random() * 16), zz = 12 - Math.random() * 120; if (x > 0 && zz < -30 && zz > -62) x = -x; P(G.cyl, 0x6a4a2a, [0.28, 2.6, 0.28], [x, 1.3, zz], null, sc); P(G.puff, i % 2 ? 0x6f8a2e : 0x88a040, 2 + Math.random(), [x, 3.6, zz], null, sc); }
    // little sunflowers along the path
    var sgeo = SM.mergedSunflower(), sun = new T.InstancedMesh(sgeo, new T.MeshLambertMaterial({ vertexColors: true }), 80), m4 = new T.Matrix4();
    for (i = 0; i < 80; i++) { var sd = i % 2 ? 1 : -1; m4.compose(new T.Vector3(sd * 2.1, 0, 6 - i * 1.55), new T.Quaternion().setFromEuler(new T.Euler(0, sd > 0 ? -Math.PI / 2 : Math.PI / 2, 0)), new T.Vector3(0.55, 0.55, 0.55)); sun.setMatrixAt(i, m4); }
    sc.add(sun);
    w.anim.push(function (dt, t) {
      w.pens.forEach(function (p) {
        var a = p.adult, goal = p.snack ? p.snackLocal : p.target;
        var d = tmpV.set(goal.x - a.position.x, 0, goal.z - a.position.z), dist = d.length();
        var walking = false;
        if (dist > 0.15) {
          if (p.wait > 0 && !p.snack) p.wait -= dt;
          else { walking = true; d.normalize(); a.position.addScaledVector(d, Math.min(dist, p.speed * dt * (p.snack ? 1.8 : 1))); var ty = Math.atan2(d.x, d.z), dy = ty - a.rotation.y; while (dy > Math.PI) dy -= 2 * Math.PI; while (dy < -Math.PI) dy += 2 * Math.PI; a.rotation.y += dy * Math.min(1, dt * 4); }
        } else if (p.snack) {
          p.holder.parent && w.scene.remove(p.snack); p.snack = null; S.chime(4, 2, 0.06); burstHearts(tmpV2.copy(a.position).applyMatrix4(p.holder.matrixWorld).add(new T.Vector3(0, 1.5, 0)), 6, w);
          p.wait = 1.5;
        } else {
          var ang = Math.random() * Math.PI * 2, r = Math.random() * p.r; p.target.set(Math.cos(ang) * r, 0, Math.sin(ang) * r); p.wait = 1 + Math.random() * 3;
        }
        var legs = a.userData.legs; if (legs) legs.forEach(function (l, k) { l.rotation.x = walking ? Math.sin(t * 8 + (k % 3 ? Math.PI : 0)) * 0.45 : l.rotation.x * 0.9; });
        if (a.userData.tail) a.userData.tail.rotation.y = Math.sin(t * 3) * 0.3;
        if (a.userData.head) a.userData.head.rotation.y = walking ? 0 : Math.sin(t * 0.7 + p.it.id) * 0.35;
        if (a.userData.trunk) a.userData.trunk.rotation.x = Math.sin(t * 1.2) * 0.25;
        // baby follows mum
        var b = p.baby, bt = tmpV2.set(a.position.x - Math.sin(a.rotation.y) * 1.2 + 0.4, 0, a.position.z - Math.cos(a.rotation.y) * 1.2);
        var bd = tmpV.set(bt.x - b.position.x, 0, bt.z - b.position.z), bl = bd.length();
        if (bl > 0.3) { bd.normalize(); b.position.addScaledVector(bd, Math.min(bl, dt * 1.2 * p.speed)); b.rotation.y = Math.atan2(bd.x, bd.z); }
        b.position.y = Math.abs(Math.sin(t * 5 + p.it.id)) * (bl > 0.3 ? 0.08 : 0.02);
        var bl2 = b.userData.legs; if (bl2) bl2.forEach(function (l, k) { l.rotation.x = bl > 0.3 ? Math.sin(t * 11 + (k % 3 ? Math.PI : 0)) * 0.5 : 0; });
      });
    });
    addWords(w, new T.Vector3(0, 0, 9), 7, 3.6);
    addLetters(w, new T.Vector3(0, 0, -4), 5.6);
    if (V) dress(w, { count: V.grassCount(), holes: pens, path: 1.8, zEnd: -115, tall: 0.34 });
    w.onGroundTap = function (p) { if (nightOf.zoo) firework(w, new T.Vector3(p.x, 14 + Math.random() * 6, p.z - 10)); else tossSnack(w, p); };
    return w;
  }
  function tossSnack(w, p) {
    var best = null, bd = 1e9;
    w.pens.forEach(function (pen) { var d = pen.holder.position.distanceTo(p); if (d < bd) { bd = d; best = pen; } });
    var snack = P(G.sph, Math.random() < 0.5 ? 0xe83a3a : 0xff9a1a, 0.16, null, null, w.scene);
    var from = camera.position.clone().add(new T.Vector3(0, -0.4, 0)), to = p.clone();
    var inside = best && bd < best.r + 1.6;
    if (inside) { var local = best.holder.worldToLocal(p.clone()); local.y = 0; var l = Math.hypot(local.x, local.z); if (l > best.r) local.multiplyScalar(best.r / l); to = best.holder.localToWorld(local.clone()); }
    var t0 = 0;
    w.anim.push(function (dt) {
      t0 += dt; var k = Math.min(1, t0 / 0.8);
      snack.position.lerpVectors(from, to, k); snack.position.y += Math.sin(k * Math.PI) * 2.5; snack.position.y = Math.max(snack.position.y, 0.16);
      if (k >= 1) {
        if (inside) { best.snack = snack; best.snackLocal = best.holder.worldToLocal(to.clone()); S.toast('Snack time for the ' + best.it.name.toLowerCase() + '!'); }
        else setTimeout(function () { w.scene.remove(snack); }, 1500);
        return false;
      }
      return true;
    });
    S.pop(); S.vibrate(10);
  }

  /* ---------- camera, input ---------- */
  var cam = null; // current world cam state
  function camApply() {
    camera.position.copy(cam.pos);
    camera.rotation.order = 'YXZ'; camera.rotation.set(cam.pitch, cam.yaw, 0);
  }
  function applyShift() {
    if (shift > 0.002) camera.setViewOffset(W, H, 0, H * shift, W, H); else camera.clearViewOffset();
  }
  var joy = { id: null, x: 0, y: 0, el: document.getElementById('joy'), knob: document.getElementById('knob') };
  var look = { id: null, x: 0, y: 0, sx: 0, sy: 0, t: 0, moved: false, grab: null };
  function joyMove(e) {
    var r = joy.el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, R = r.width / 2;
    var dx = e.clientX - cx, dy = e.clientY - cy, l = Math.hypot(dx, dy); if (l > R) { dx *= R / l; dy *= R / l; }
    joy.x = dx / R; joy.y = dy / R; joy.knob.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
  }
  joy.el.addEventListener('pointerdown', function (e) { e.preventDefault(); e.stopPropagation(); joy.id = e.pointerId; joy.el.setPointerCapture(e.pointerId); joyMove(e); flight = null; closeCardSoft(); });
  joy.el.addEventListener('pointermove', function (e) { if (e.pointerId === joy.id) joyMove(e); });
  function joyEnd(e) { if (e.pointerId !== joy.id) return; joy.id = null; joy.x = joy.y = 0; joy.knob.style.transform = ''; }
  joy.el.addEventListener('pointerup', joyEnd); joy.el.addEventListener('pointercancel', joyEnd);

  /* pinch: move towards (or away from) the exact spot under the fingers; double-tap: fly there */
  var fingers = {}, pin = null, tapT = 0, tapTimer = 0, backBtn = document.getElementById('wideBtn');
  function free(on) { cam.free = on; if (backBtn) backBtn.hidden = !on; }
  function spot(x, y) {
    var w = worlds[cur], r = rayFrom(x, y), h = r.intersectObjects(w.pick, true).concat(r.intersectObject(w.ground, false)).sort(function (a, b) { return a.distance - b.distance; })[0];
    return { dir: r.ray.direction.clone(), d: h ? Math.min(h.distance, 60) : 9, p: h ? h.point.clone() : null };
  }
  function dolly(dir, m) { cam.pos.addScaledVector(dir, m); var w = worlds[cur]; if (!w.swim) cam.pos.y = S.clamp(cam.pos.y, 0.18, 26); free(true); }
  function pinchTo(e) {
    var k = Object.keys(fingers); if (k.length < 2) return; var a = fingers[k[0]], b = fingers[k[1]], d = Math.max(20, Math.hypot(a.x - b.x, a.y - b.y)), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    if (!pin) { pin = spot(mx, my); pin.len = d; pin.x = mx; pin.y = my; flight = null; return; }
    var f = pin.len / d, nd = S.clamp(pin.d * f, 0.32, 70); dolly(pin.dir, pin.d - nd); pin.d = nd; pin.len = d;
    cam.yaw += (mx - pin.x) * 0.0035; cam.pitch = S.clamp(cam.pitch + (my - pin.y) * 0.003, -1.45, 1.3); pin.x = mx; pin.y = my;
  }
  function zoomAt(x, y) { var s = spot(x, y); if (!s.p) return; var to = s.p.clone().addScaledVector(s.dir, -Math.max(0.7, Math.min(3, s.d * 0.3))); if (!worlds[cur].swim) to.y = Math.max(0.3, to.y); flight = { t: 0, from: { pos: cam.pos.clone(), yaw: cam.yaw, pitch: cam.pitch }, to: { pos: to, yaw: cam.yaw, pitch: cam.pitch } }; free(true); S.chime(3, 1, 0.05); }
  function wide() { closeCardSoft(); flight = { t: 0, from: { pos: cam.pos.clone(), yaw: cam.yaw, pitch: cam.pitch }, to: { pos: new T.Vector3(cam.pos.x * 0.35, worlds[cur].swim ? 4.5 : 1.7, S.clamp(cam.pos.z + 5, worlds[cur].bounds.z0, worlds[cur].bounds.z1)), yaw: cam.yaw * 0.3, pitch: -0.05 } }; free(false); }
  if (backBtn) backBtn.addEventListener('click', wide);
  cv.addEventListener('wheel', function (e) { e.preventDefault(); var s = spot(e.clientX, e.clientY), nd = S.clamp(s.d * Math.pow(1.0016, e.deltaY), 0.32, 70); dolly(s.dir, s.d - nd); }, { passive: false });
  var ndc = new T.Vector2();
  function rayFrom(x, y) { ndc.set(x / W * 2 - 1, -(y / H) * 2 + 1); raycaster.setFromCamera(ndc, camera); return raycaster; }
  function findTagged(o) { while (o) { if (o.userData.item || o.userData.word || o.userData.letter) return o; o = o.parent; } return null; }
  cv.addEventListener('pointerdown', function (e) {
    fingers[e.pointerId] = { x: e.clientX, y: e.clientY };
    if (look.id !== null) { if (look.grab) { look.grab.userData.word.held = false; look.grab = null; } look.moved = true; pin = null; pinchTo(e); return; }
    look.id = e.pointerId; cv.setPointerCapture(e.pointerId);
    look.x = look.sx = e.clientX; look.y = look.sy = e.clientY; look.t = performance.now(); look.moved = false; look.grab = null;
    var w = worlds[cur], hits = rayFrom(e.clientX, e.clientY).intersectObjects(w.words, true);
    if (hits.length) {
      var wd = findTagged(hits[0].object);
      if (wd) { look.grab = wd; wd.userData.word.held = true; wd.userData.word.dist = hits[0].distance; wd.userData.word.vel.set(0, 0, 0); wd.userData.word.last = wd.position.clone(); }
    }
  });
  cv.addEventListener('pointermove', function (e) {
    if (fingers[e.pointerId]) { fingers[e.pointerId].x = e.clientX; fingers[e.pointerId].y = e.clientY; } if (Object.keys(fingers).length > 1) { pinchTo(e); look.x = e.clientX; look.y = e.clientY; return; }
    if (e.pointerId !== look.id) return;
    var dx = e.clientX - look.x, dy = e.clientY - look.y; look.x = e.clientX; look.y = e.clientY;
    if (Math.hypot(e.clientX - look.sx, e.clientY - look.sy) > 9) look.moved = true;
    if (!look.moved) return;
    if (look.grab) {
      var wd = look.grab.userData.word, r = rayFrom(e.clientX, e.clientY).ray;
      var target = r.origin.clone().addScaledVector(r.direction, wd.dist);
      look.grab.position.lerp(target, 0.6);
      return;
    }
    flight = null;
    cam.yaw += dx * 0.0055; cam.pitch = S.clamp(cam.pitch + dy * 0.0045, -1.2, 1.2);
  });
  function lookEnd(e) {
    var was = Object.keys(fingers).length; delete fingers[e.pointerId]; pin = null;
    if (was > 1) { var left = Object.keys(fingers)[0]; look.id = left == null ? null : +left; if (left != null) { look.x = fingers[left].x; look.y = fingers[left].y; look.moved = true; } return; }
    if (e.pointerId !== look.id) return;
    var tap = !look.moved && performance.now() - look.t < 450;
    if (look.grab) {
      var wd = look.grab.userData.word; wd.held = false;
      if (tap) wordTap(look.grab);
    } else if (tap) doTap(e.clientX, e.clientY);
    look.id = null; look.grab = null;
  }
  cv.addEventListener('pointerup', lookEnd); cv.addEventListener('pointercancel', lookEnd);

  function wordTap(g) {
    var wd = g.userData.word; wd.spin = 1;
    burstHearts(g.position.clone(), 14); S.chime(2, 3, 0.07); S.vibrate(20);
    S.speak(wd.lang[1], wd.lang[2]);
    S.toast(wd.lang[0] + ': ' + wd.lang[1]);
  }
  function doTap(x, y) {
    if (HK && HK.busy()) { firework(worlds.zoo, new T.Vector3((Math.random() - 0.5) * 40, 20 + Math.random() * 8, -20 - Math.random() * 20)); return; }
    var w = worlds[cur], now = performance.now(), dbl = now - tapT < 320; tapT = now; if (dbl) { clearTimeout(tapTimer); tapT = 0; zoomAt(x, y); return; }
    var r = rayFrom(x, y);
    var hits = r.intersectObjects(w.pick, true);
    for (var i = 0; i < hits.length; i++) {
      var o = findTagged(hits[i].object); if (!o) continue;
      if (o.userData.item) { openItem(o.userData.item); return; }
      if (o.userData.letter) { letterCard(o); return; }
      if (o.userData.word) { wordTap(o); return; }
    }
    var gh = r.intersectObject(w.ground, false);
    if (w.swim) {
      var p = gh.length && gh[0].distance < 30 ? gh[0].point.clone().add(new T.Vector3(0, 3, 0)) : r.ray.origin.clone().addScaledVector(r.ray.direction, 6);
      if (p.y < SURF) { closeCardSoft(); clearTimeout(tapTimer); tapTimer = setTimeout(function () { w.onGroundTap(p); }, 330); }
      return;
    }
    if (gh.length && gh[0].distance < 45) { closeCardSoft(); clearTimeout(tapTimer); tapTimer = setTimeout(function () { w.onGroundTap(gh[0].point); }, 330); }
  }

  /* ---------- fly to & cards ---------- */
  function centerOf(obj) { var b = new T.Box3().setFromObject(obj); var c = b.getCenter(new T.Vector3()), s = b.getSize(new T.Vector3()); return { c: c, r: Math.max(0.6, Math.max(s.x, s.y, s.z) * 0.5), s: s }; }
  function flyTo(obj) {
    var cr = centerOf(obj), c = cr.c;
    // fit the whole thing into the part of the screen above the card
    var tv = Math.tan(camera.fov * Math.PI / 360), th = tv * camera.aspect;
    var dist = Math.max(cr.s.y * 0.5 / (tv * 0.5), Math.max(cr.s.x, cr.s.z) * 0.5 / (th * 0.85)) + Math.max(cr.s.x, cr.s.z) * 0.5;
    dist = S.clamp(dist, 2.2, 26);
    var dir = tmpV.subVectors(cam.pos, c); dir.y = 0; if (dir.lengthSq() < 0.01) dir.set(0, 0, 1); dir.normalize();
    var to = c.clone().addScaledVector(dir, dist); to.y = c.y + cr.r * 0.5 + 0.4;
    if (!worlds[cur].swim) to.y = Math.max(1.4, Math.min(to.y, c.y + 3)); else if (c.y > SURF && to.y < SURF + 0.6) to.y = SURF + 0.8;
    var w = worlds[cur]; to.x = S.clamp(to.x, -w.bounds.x, w.bounds.x); to.z = S.clamp(to.z, w.bounds.z0, w.bounds.z1);
    var look = tmpV2.subVectors(c, to);
    var yaw = Math.atan2(-look.x, -look.z), pitch = Math.atan2(look.y, Math.hypot(look.x, look.z));
    var dy = yaw - cam.yaw; while (dy > Math.PI) dy -= 2 * Math.PI; while (dy < -Math.PI) dy += 2 * Math.PI;
    flight = { t: 0, from: { pos: cam.pos.clone(), yaw: cam.yaw, pitch: cam.pitch }, to: { pos: to, yaw: cam.yaw + dy, pitch: S.clamp(pitch, -1.1, 1.1) }, obj: obj }; free(true);
  }
  var sheet = document.getElementById('card');
  var sayT = 0;
  function openItem(it, peek) {
    flyTo(it.obj); cardItem = it; if (peek === 1) return; if (HK) HK.on('item', it);
    var isNew = book.found.indexOf(it.id) < 0;
    if (isNew) { book.found.push(it.id); S.save('kp_book', book); }
    document.getElementById('cName').textContent = it.name;
    document.getElementById('cFact').textContent = it.fact;
    document.getElementById('cComp').textContent = it.comp; document.getElementById('cComp').hidden = !it.comp;
    document.getElementById('cNew').textContent = isNew ? 'New! ' + book.found.length + ' of ' + TOTAL + ' found' : book.found.length + ' of ' + TOTAL + ' found';
    document.getElementById('cNext').style.display = '';
    sheet.classList.add('open'); shiftT = 0.2; updateBookBadge();
    if (!cardUnback) cardUnback = S.pushBack(function () { cardUnback = null; closeCard(true); });
    S.chime(isNew ? 1 : 3, isNew ? 4 : 2, 0.07); S.vibrate(isNew ? 30 : 12);
    burstHearts(centerOf(it.obj).c, isNew ? 12 : 4); react(it.obj);
    creatureSound(it); clearTimeout(sayT); sayT = setTimeout(function () { if (it.comp) S.say(it.comp, 'him'); }, it.w === 'g' ? 200 : 1100);
    if (isNew && book.found.length === TOTAL && !book.finale) setTimeout(showFinale, 1800);
  }
  /* Tapped things squish, bounce and wiggle happily. */
  function react(o) {
    if (!o || o.userData.reacting) return;
    o.userData.reacting = true;
    var bs = o.scale.clone(), t0 = 0, w = worlds[cur];
    w.anim.push(function (dt) {
      t0 += dt; var k = Math.min(1, t0 / 1.0), d = 1 - k, sq = Math.sin(k * Math.PI * 3) * 0.16 * d;
      o.scale.set(bs.x * (1 - sq * 0.5), bs.y * (1 + sq), bs.z * (1 - sq * 0.5));
      if (k >= 1) { o.scale.copy(bs); o.userData.reacting = false; return false; }
    });
  }
  function letterCard(g) {
    flyTo(g); cardItem = null;
    var L = g.userData.letter;
    document.getElementById('cName').textContent = L[0];
    document.getElementById('cFact').textContent = '';
    document.getElementById('cComp').hidden = false; document.getElementById('cComp').textContent = L[0] + ' · ' + L[1];
    document.getElementById('cNew').textContent = LETTERS.map(function (x) { return x[0]; }).join(', ');
    document.getElementById('cNext').style.display = 'none';
    sheet.classList.add('open'); shiftT = 0.2;
    if (!cardUnback) cardUnback = S.pushBack(function () { cardUnback = null; closeCard(true); });
    g.userData.spin = 1; S.chime(4, 3, 0.07);
  }
  function closeCard(fromBack) { if (HK) HK.on('closed'); sheet.classList.remove('open'); shiftT = 0; cardItem = null; if (!fromBack && cardUnback) { cardUnback(); cardUnback = null; } }
  function closeCardSoft() { if (sheet.classList.contains('open')) closeCard(); }
  document.getElementById('cClose').addEventListener('click', function () { closeCard(); });
  document.getElementById('cNext').addEventListener('click', function () {
    var list = ITEMS.filter(function (it) { return it.w === worlds[cur].key; });
    var start = cardItem ? list.indexOf(cardItem) : -1, pick = null;
    for (var k = 1; k <= list.length; k++) { var it = list[(start + k) % list.length]; if (book.found.indexOf(it.id) < 0) { pick = it; break; } }
    if (!pick) pick = list[(start + 1) % list.length];
    openItem(pick);
  });

  /* ---------- book & finale ---------- */
  var bookEl = document.getElementById('book'), bookUnback = null;
  function updateBookBadge() { document.getElementById('bookN').textContent = book.found.length + '/' + TOTAL; }
  function openBook() {
    var html = '<h2 class="serif">' + (KP.named ? S.esc(S.P.her) + '\'s' : 'Your') + ' book</h2><p class="bk-c">Found ' + book.found.length + ' of ' + TOTAL + '</p>';
    [['g', '🌻 Garden'], ['a', '🐠 Aquarium'], ['z', '🦒 Zoo']].forEach(function (sec) {
      var list = ITEMS.filter(function (it) { return it.w === sec[0]; }), n = list.filter(function (it) { return book.found.indexOf(it.id) >= 0; }).length;
      html += '<h3>' + sec[1] + ' <span>' + n + '/' + list.length + '</span></h3><ul>';
      list.forEach(function (it) {
        var f = book.found.indexOf(it.id) >= 0;
        html += '<li class="' + (f ? 'f' : '') + '" data-id="' + it.id + '"><b>' + (f ? it.name : '?????') + '</b><span>' + (f ? it.comp || it.fact : 'Not found yet. Tap to go looking.') + '</span></li>';
      });
      html += '</ul>';
    });
    html += '<button class="btn" id="bookClose" style="width:100%;margin-top:10px">Close</button>';
    bookEl.querySelector('.paper').innerHTML = html; bookEl.classList.add('open');
    if (!bookUnback) bookUnback = S.pushBack(function () { bookUnback = null; bookEl.classList.remove('open'); });
  }
  bookEl.addEventListener('click', function (e) {
    if (e.target.id === 'bookClose' || e.target === bookEl) { if (bookUnback) window.kpBack(); return; }
    var li = e.target.closest('li[data-id]'); if (!li) return;
    var it = ITEMS[+li.dataset.id]; if (bookUnback) window.kpBack();
    var key = { g: 'garden', a: 'aquarium', z: 'zoo' }[it.w];
    switchWorld(key, true); setTimeout(function () { openItem(it); }, 60);
  });
  document.getElementById('bookBtn').addEventListener('click', openBook);
  var finEl = document.getElementById('finale'), finUnback = null;
  function showFinale() {
    book.finale = true; S.save('kp_book', book);
    finEl.classList.add('open'); S.chime(0, 9, 0.08); S.vibrate(120);
    burstHearts(camera.position.clone().add(camera.getWorldDirection(new T.Vector3()).multiplyScalar(4)), 40);
    finUnback = S.pushBack(function () { finUnback = null; finEl.classList.remove('open'); });
  }
  finEl.querySelector('button').addEventListener('click', function () { if (finUnback) window.kpBack(); });

  /* ---------- world switching ---------- */
  var BUILDERS = { garden: buildGarden, aquarium: buildAquarium, zoo: buildZoo };
  var KEYS = { garden: 'g', aquarium: 'a', zoo: 'z' };
  function switchWorld(name, quiet) {
    if (cur === name) return;
    closeCardSoft();
    if (!worlds[name]) {
      document.getElementById('loading').classList.add('show');
      worlds[name] = BUILDERS[name](); worlds[name].key = KEYS[name];
      setTimeout(function () { document.getElementById('loading').classList.remove('show'); }, 50);
    }
    cur = name; cam = worlds[name].cam; if (HK) HK.on('world', name); flight = null; free(!!cam.free); if (V) V.worlds = worlds;
    document.querySelectorAll('.tab').forEach(function (b) { b.classList.toggle('on', b.dataset.w === name); });
    if (V && !worlds[name].lookNow && !worlds[name].swim) setLook(name, byClock(), true);
    document.getElementById('nightBtn').textContent = V ? ICON[worlds[name].lookNow || (nightOf[name] ? 'night' : 'day')] : nightOf[name] ? '☀️' : '🌙';
    document.getElementById('hint').textContent = { garden: 'Tap a flower. Tap the grass to plant one.', aquarium: 'Tap a creature. Tap the water to feed the fish.', zoo: 'Tap an animal. Tap the grass to toss a snack.' }[name];
    var h = document.getElementById('hint'); h.classList.remove('fade'); void h.offsetWidth; h.classList.add('fade');
    if (!quiet) { S.chime(1, 3, 0.06); S.vibrate(10); }
  }
  document.querySelectorAll('.tab').forEach(function (b) { b.addEventListener('click', function () { switchWorld(b.dataset.w); }); });
  /* ---------- night: the garden gets fireflies, the zoo gets a fair, the sea starts to glow ---------- */
  var nightOf = { garden: false, zoo: false, aquarium: false };
  var ICON = { day: '☀️', dusk: '🌇', night: '🌙' }, LOOKN = { day: 'Daylight', dusk: 'Golden hour', night: 'Night' };
  function byClock() { var h = new Date().getHours(); return h >= 20 || h < 6 ? 'night' : h >= 16 || h < 8 ? 'dusk' : 'day'; }
  function setLook(name, lk, quiet) {
    var w = worlds[name]; if (!w) return; if (!V || w.swim) { setNight(name, lk === 'night', quiet); return; }
    setNight(name, lk === 'night', quiet); V.look(w, lk); w.lookNow = lk; document.getElementById('nightBtn').textContent = ICON[lk]; if (!quiet && lk !== 'night') S.toast(LOOKN[lk]);
  }
  function setNight(name, on, quiet) {
    var w = worlds[name]; if (!w) return; nightOf[name] = on; if (V && w.sky) w.sky.material.uniforms.bottom = w.sky.material.uniforms.low;
    if (name === 'garden') {
      night = on; w.fire.visible = w.stars.visible = on;
      w.sky.material.uniforms.top.value.set(on ? 0x0d1430 : 0x9fd3ef); w.sky.material.uniforms.bottom.value.set(on ? 0x2a3050 : 0xfff3c4);
      w.scene.fog.color.set(on ? 0x1a2038 : 0xf3ecc4); w.hemi.intensity = on ? 0.5 : 0.95; w.sun.intensity = on ? 0.18 : 0.75; w.hemi.color.set(on ? 0x8090d0 : 0xfff6d8);
      ITEMS.forEach(function (it) { if (it.label) it.label.material.opacity = on ? 0.8 : 1; });
    } else if (name === 'zoo') {
      if (on && !w.fair) buildFair(w);
      if (w.fair) w.fair.visible = on;
      w.sky.material.uniforms.top.value.set(on ? 0x120c30 : 0xa8daf0); w.sky.material.uniforms.bottom.value.set(on ? 0x5a2a5a : 0xfff1c8);
      w.scene.fog.color.set(on ? 0x2a1838 : 0xf5eecc); w.hemi.intensity = on ? 0.55 : 0.95; w.hemi.color.set(on ? 0x9080d0 : 0xfff6d8); w.sun.intensity = on ? 0.15 : 0.7;
      if (on && !quiet) S.toast('The zoo opens a night fair 🎡 Tap the grass for fireworks');
    } else {
      if (on && !w.glowSea) buildGlowSea(w);
      if (w.glowSea) w.glowSea.visible = on;
      w.scene.background.set(on ? 0x04101e : 0x1e6f7f); w.scene.fog.color.set(on ? 0x04101e : 0x1e6f7f); w.water.set(on ? 0x04101e : 0x1e6f7f);
      w.hemi.intensity = on ? 0.35 : 0.9; w.sun.intensity = on ? 0.1 : 0.6;
      if (on && !quiet) S.toast('The sea glows at night ✨ Tap the water to light it up');
    }
    if (V && w.swim) { w.sun.intensity = on ? 0.5 : 2.5; w.hemi.intensity = on ? 0.55 : 1.5; w.scene.background.set(on ? 0x03101f : 0x0f5f78); w.scene.fog.color.copy(w.scene.background); w.water.copy(w.scene.background); V.U.uCaus.value = on ? 0.18 : 1; w.shafts.forEach(function (r) { r.material.uniforms.k.value = on ? 0.03 : 0.16; }); w.surfMesh.material.uniforms.k.value = on ? 0.25 : 1; w.surfMesh.material.uniforms.light.value.set(on ? 0x5a8ad0 : 0xd8fbff); w.surfMesh.material.uniforms.deep.value.set(on ? 0x06182e : 0x1d7f92); }
    var b = document.getElementById('nightBtn'); b.textContent = on ? (V ? '🌙' : '☀️') : (V ? '☀️' : '🌙');
    if (!quiet) S.chime(on ? 5 : 2, 3, 0.1); S.music(on ? 'night' : null, 0.05);
  }
  document.getElementById('nightBtn').addEventListener('click', function () { var w = worlds[cur]; if (V && !w.swim) setLook(cur, { day: 'dusk', dusk: 'night', night: 'day' }[w.lookNow || 'day']); else setNight(cur, !nightOf[cur]); });
  function lightsTex() { return dotTex; }
  function buildFair(w) {
    var g = new T.Group(); w.scene.add(g); w.fair = g; w.fireworks = [];
    var wheel = new T.Group(); wheel.position.set(24, 11.9, -46); wheel.rotation.y = -0.5; g.add(wheel);
    P(new T.TorusGeometry(9, 0.18, 6, 48), M(0xffffff, { emissive: 0x8a6aa0 }), null, [0, 0, 0], null, wheel);
    var cols = [0xff6a9a, 0x6ac8ff, 0xffd060, 0x9aff8a];
    for (var k = 0; k < 16; k++) { var a = k / 16 * Math.PI * 2; P(G.box, 0xe8e0f0, [0.08, 9, 0.08], [Math.cos(a) * 4.5, Math.sin(a) * 4.5, 0], [0, 0, a + Math.PI / 2], wheel); }
    w.wheel = wheel; w.cabs = []; for (k = 0; k < 10; k++) { a = k / 10 * Math.PI * 2; var cab = new T.Group(), cc = cols[k % 4]; cab.position.set(Math.cos(a) * 9, Math.sin(a) * 9, 0); P(G.cone, cc, [1.35, 0.55, 1.35], [0, -0.15, 0], null, cab); P(G.cyl, 0xfff4e0, [1.3, 0.08, 1.3], [0, -0.42, 0], null, cab); P(G.cyl, cc, [1.15, 0.12, 1.15], [0, -2.2, 0], null, cab); P(G.box, cc, [1.9, 0.55, 0.1], [0, -1.35, -0.42], null, cab); P(G.box, 0xfff4e0, [1.9, 0.12, 0.62], [0, -1.68, -0.1], null, cab); P(G.box, cc, [1.9, 0.34, 0.08], [0, -2.0, 0.92], null, cab); [-1, 1].forEach(function (x) { P(G.box, cc, [0.08, 0.62, 1.3], [x * 1.0, -1.85, 0.2], null, cab); [-0.42, 0.92].forEach(function (z) { P(G.cyl, 0xfff4e0, [0.045, 1.75, 0.045], [x * 0.98, -1.3, z], null, cab); }); }); if (V) V.fuse(cab); cab.userData.cab = 1; cab.userData.a = a; wheel.add(cab); w.cabs.push(cab); }
    var bp = []; for (k = 0; k < 96; k++) { a = k / 96 * Math.PI * 2; bp.push(Math.cos(a) * 9, Math.sin(a) * 9, 0.2); }
    var bg = new T.BufferGeometry(); bg.setAttribute('position', new T.Float32BufferAttribute(bp, 3)); var bulbs = new T.Points(bg, new T.PointsMaterial({ map: dotTex, color: 0xfff0c0, size: 0.45, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); wheel.add(bulbs);
    [-4, 4].forEach(function (x) { P(G.box, 0xd8d0e0, [0.4, 12, 0.4], [24.8 + x * 0.88, 5.8, -47.5 + x * 0.48], [0, -0.5, x > 0 ? -0.25 : 0.25], g); });
    // carousel
    var car = new T.Group(); car.position.set(-22, 0, -34); g.add(car);
    P(G.cyl, 0xf4e8f0, [4.5, 0.4, 4.5], [0, 0.2, 0], null, car); P(G.cone, 0xff8ab0, [5, 2, 5], [0, 5, 0], null, car); P(G.cyl, 0xffd060, [0.25, 4.5, 0.25], [0, 2.4, 0], null, car);
    var horses = []; for (k = 0; k < 8; k++) { a = k / 8 * Math.PI * 2; var h = new T.Group(); h.position.set(Math.cos(a) * 3.2, 1.2, Math.sin(a) * 3.2); h.rotation.y = -a; car.add(h); P(G.cyl, 0xffd060, [0.05, 3.4, 0.05], [0, 1.2, 0], null, h); P(G.sph, [0xffffff, 0xffc0d8, 0xc8e8ff][k % 3], [0.6, 0.35, 0.25], [0, 0.3, 0], null, h); P(G.sph, [0xffffff, 0xffc0d8, 0xc8e8ff][k % 3], [0.22, 0.3, 0.2], [0.55, 0.65, 0], [0, 0, -0.4], h); horses.push(h); }
    var cl = []; for (k = 0; k < 40; k++) { a = k / 40 * Math.PI * 2; cl.push(Math.cos(a) * 4.9, 4, Math.sin(a) * 4.9); }
    var cg = new T.BufferGeometry(); cg.setAttribute('position', new T.Float32BufferAttribute(cl, 3)); car.add(new T.Points(cg, new T.PointsMaterial({ map: dotTex, color: 0xffe0a0, size: 0.6, transparent: true, depthWrite: false, blending: T.AdditiveBlending })));
    var cLight = new T.PointLight(0xffb0d0, 1.4, 18); cLight.position.set(0, 4, 0); car.add(cLight);
    var wLight = new T.PointLight(0xa0c0ff, 1.6, 30); wLight.position.set(24, 8, -42); g.add(wLight);
    // string lights along the path
    var sl = [], sc2 = []; for (var z = 6; z > -100; z -= 0.9) { [-3, 3].forEach(function (x) { sl.push(x, 3.4 + Math.sin(z * 0.7) * 0.3, z); var c = new T.Color(cols[(sl.length / 3) % 4]); sc2.push(c.r, c.g, c.b); }); }
    var sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute(sl, 3)); sg.setAttribute('color', new T.Float32BufferAttribute(sc2, 3));
    var strands = new T.Points(sg, new T.PointsMaterial({ map: dotTex, vertexColors: true, size: 0.45, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); g.add(strands);
    // fireflies wander out to the animals
    var fp = []; for (k = 0; k < 160; k++) fp.push((Math.random() - 0.5) * 70, 0.5 + Math.random() * 3, 10 - Math.random() * 110);
    var fg = new T.BufferGeometry(); fg.setAttribute('position', new T.Float32BufferAttribute(fp, 3)); var flies = new T.Points(fg, new T.PointsMaterial({ map: dotTex, color: 0xd8ff80, size: 0.35, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); g.add(flies);
    var fwT = 1;
    w.anim.push(function (dt, t) {
      if (!g.visible) return;
      wheel.rotation.z += dt * (w.wheelV || 0.12); wheel.children.forEach(function (c) { if (c.userData.cab) c.rotation.z = -wheel.rotation.z; });
      car.rotation.y += dt * 0.5; horses.forEach(function (h, k2) { h.position.y = 1.2 + Math.sin(t * 2.5 + k2) * 0.4; });
      bulbs.material.opacity = strands.material.opacity = 0.7 + Math.sin(t * 3) * 0.25;
      var fa = fg.attributes.position.array; for (var i = 0; i < fa.length; i += 3) { fa[i] += Math.sin(t + i) * dt * 0.4; fa[i + 1] += Math.cos(t * 1.3 + i) * dt * 0.2; } fg.attributes.position.needsUpdate = true; flies.material.opacity = 0.6 + Math.sin(t * 4) * 0.3;
      fwT -= dt; if (fwT <= 0) { fwT = 1.6 + Math.random() * 2.4; firework(w, new T.Vector3((Math.random() - 0.5) * 50, 18 + Math.random() * 10, -40 - Math.random() * 40)); }
      w.fireworks = w.fireworks.filter(function (f) { return f(dt); });
    });
  }
  function firework(w, at) {
    var n = 90, pos = new Float32Array(n * 3), vel = [], col = new T.Color().setHSL(Math.random(), 0.9, 0.65);
    for (var i = 0; i < n; i++) { pos[i * 3] = at.x; pos[i * 3 + 1] = at.y; pos[i * 3 + 2] = at.z; var v = new T.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize().multiplyScalar(6 + Math.random() * 3); vel.push(v); }
    var gg = new T.BufferGeometry(); gg.setAttribute('position', new T.BufferAttribute(pos, 3));
    var pts = new T.Points(gg, new T.PointsMaterial({ map: dotTex, color: col, size: 0.9, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); w.scene.add(pts);
    S.tone(90, 0.5, 'sine', 0.25); setTimeout(function () { S.tone(1200 + Math.random() * 800, 0.3, 'triangle', 0.05); }, 120);
    var life = 2;
    w.fireworks.push(function (dt) { life -= dt; for (var i = 0; i < n; i++) { vel[i].y -= 3 * dt; vel[i].multiplyScalar(1 - dt * 0.8); pos[i * 3] += vel[i].x * dt; pos[i * 3 + 1] += vel[i].y * dt; pos[i * 3 + 2] += vel[i].z * dt; } gg.attributes.position.needsUpdate = true; pts.material.opacity = Math.max(0, life / 2); if (life <= 0) { w.scene.remove(pts); return false; } return true; });
  }
  function buildGlowSea(w) {
    var g = new T.Group(); w.scene.add(g); w.glowSea = g;
    var N = 900, p = [], c = []; for (var i = 0; i < N; i++) { p.push((Math.random() - 0.5) * 60, Math.random() * 14, (Math.random() - 0.5) * 60); var cc = new T.Color().setHSL(0.48 + Math.random() * 0.15, 1, 0.6); c.push(cc.r, cc.g, cc.b); }
    var gg = new T.BufferGeometry(); gg.setAttribute('position', new T.Float32BufferAttribute(p, 3)); gg.setAttribute('color', new T.Float32BufferAttribute(c, 3));
    var plank = new T.Points(gg, new T.PointsMaterial({ map: dotTex, vertexColors: true, size: 0.25, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); g.add(plank);
    var gl = new T.PointLight(0x40e0ff, 1.2, 40); gl.position.set(0, 8, -6); g.add(gl);
    w.anim.push(function (dt, t) { if (!g.visible) return; plank.material.opacity = 0.55 + Math.sin(t * 1.5) * 0.3; plank.rotation.y = t * 0.01; gl.intensity = 1 + Math.sin(t * 0.8) * 0.3; });
  }

  /* ---------- every creature has a voice ---------- */
  function voc(f0, f1, dur, type, vol, delay, vib, filt) {
    var c = S.audio(); if (!c || S.paused) return; var t = c.currentTime + (delay || 0);
    var o = c.createOscillator(), g = c.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    if (vib) { var l = c.createOscillator(), lg = c.createGain(); l.frequency.value = vib[0]; lg.gain.value = vib[1]; l.connect(lg); lg.connect(o.frequency); l.start(t); l.stop(t + dur + 0.05); }
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.2, t + Math.min(0.06, dur / 4)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    var last = o; if (filt) { var f = c.createBiquadFilter(); f.type = filt[0]; f.frequency.value = filt[1]; f.Q.value = filt[2] || 1; o.connect(f); last = f; }
    last.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dur + 0.05);
  }
  function hiss(dur, freq, vol, delay, type) {
    var c = S.audio(); if (!c || S.paused) return; var t = c.currentTime + (delay || 0), n = c.createBuffer(1, c.sampleRate * dur, c.sampleRate), d = n.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; var s = c.createBufferSource(); s.buffer = n;
    var f = c.createBiquadFilter(); f.type = type || 'bandpass'; f.frequency.value = freq; f.Q.value = 1; var g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(c.destination); s.start(t);
  }
  var SOUNDS = {
    'Capybara': function () { [0, 0.18, 0.36].forEach(function (d) { voc(900, 1100, 0.1, 'sine', 0.15, d); }); },
    'Raccoon': function () { for (var i = 0; i < 6; i++) voc(1400 + Math.random() * 400, 1800, 0.06, 'square', 0.05, i * 0.07, null, ['lowpass', 2500]); },
    'Elephant': function () { voc(320, 560, 0.5, 'sawtooth', 0.22, 0, [8, 30], ['bandpass', 900, 1.5]); voc(560, 420, 0.7, 'sawtooth', 0.2, 0.45, [8, 30], ['bandpass', 900, 1.5]); },
    'Giraffe': function () { voc(95, 85, 1.4, 'sine', 0.3, 0, [5, 4]); },
    'Lion': function () { hiss(1.6, 220, 0.35, 0, 'lowpass'); voc(140, 70, 1.6, 'sawtooth', 0.25, 0, [12, 10], ['lowpass', 500]); },
    'Tiger': function () { hiss(1.2, 300, 0.3, 0, 'lowpass'); voc(170, 90, 1.2, 'sawtooth', 0.22, 0, [14, 12], ['lowpass', 600]); },
    'Zebra': function () { for (var i = 0; i < 4; i++) voc(i % 2 ? 380 : 560, i % 2 ? 340 : 600, 0.22, 'square', 0.08, i * 0.24, null, ['lowpass', 1500]); },
    'Red panda': function () { voc(1600, 2300, 0.15, 'sine', 0.15); voc(1700, 2400, 0.15, 'sine', 0.15, 0.22); },
    'Giant panda': function () { voc(520, 460, 0.6, 'triangle', 0.2, 0, [7, 25]); },
    'Koala': function () { for (var i = 0; i < 4; i++) voc(70, 60, 0.28, 'sawtooth', 0.2, i * 0.32, null, ['lowpass', 400]); },
    'Flamingo': function () { [0, 0.2, 0.4].forEach(function (d) { voc(640, 600, 0.14, 'square', 0.07, d, null, ['lowpass', 1800]); }); },
    'Peacock': function () { voc(700, 1250, 0.25, 'sawtooth', 0.12, 0, null, ['bandpass', 1200]); voc(1250, 900, 0.5, 'sawtooth', 0.12, 0.25, [6, 40], ['bandpass', 1200]); },
    'Hippo': function () { for (var i = 0; i < 3; i++) voc(130, 100, 0.3, 'sawtooth', 0.22, i * 0.35, null, ['lowpass', 500]); },
    'Rabbit': function () { voc(80, 50, 0.1, 'sine', 0.4); voc(80, 50, 0.1, 'sine', 0.35, 0.2); voc(2000, 2600, 0.08, 'sine', 0.05, 0.45); },
    'Hedgehog': function () { for (var i = 0; i < 5; i++) hiss(0.08, 3000, 0.12, i * 0.12); },
    'Dolphin': function () { voc(4000, 9000, 0.35, 'sine', 0.08, 0, [12, 600]); for (var i = 0; i < 8; i++) hiss(0.02, 5000, 0.2, 0.45 + i * 0.05, 'highpass'); },
    'Blue whale': function () { voc(60, 120, 1.4, 'sine', 0.35, 0, [3, 6]); voc(120, 70, 1.6, 'sine', 0.3, 1.3, [3, 6]); },
    'Seal': function () { for (var i = 0; i < 3; i++) voc(500, 350, 0.16, 'sawtooth', 0.1, i * 0.22, null, ['bandpass', 900]); },
    'Penguin': function () { voc(600, 900, 0.3, 'sawtooth', 0.08, 0, [20, 60], ['bandpass', 1200]); voc(900, 500, 0.5, 'sawtooth', 0.08, 0.3, [20, 60], ['bandpass', 1200]); },
    'Sea otter': function () { voc(1800, 2500, 0.2, 'sine', 0.12); voc(2200, 1700, 0.2, 'sine', 0.12, 0.25); }
  };
  function bubbles() { for (var i = 0; i < 6; i++) voc(300 + Math.random() * 300, 900 + Math.random() * 600, 0.08, 'sine', 0.12, i * 0.09 + Math.random() * 0.05); }
  function creatureSound(it) {
    var f = SOUNDS[it.name] || (it.w === 'a' ? (it.name.indexOf('enguin') >= 0 ? SOUNDS.Penguin : bubbles) : it.w === 'z' ? function () { voc(1500, 2100, 0.12, 'sine', 0.12); voc(1600, 2300, 0.12, 'sine', 0.12, 0.16); } : null);
    if (f) f();
  }

  /* ---------- loop ---------- */
  var last = 0, time = 0, fwd = new T.Vector3(), right = new T.Vector3();
  function frame(tms) {
    requestAnimationFrame(frame);
    if (S.paused) { last = 0; return; }
    var dt = last ? Math.min((tms - last) / 1000, 0.05) : 0.016; last = tms; time += dt;
    fps.tick(dt);
    var w = worlds[cur];
    // movement
    if (joy.id !== null && (Math.abs(joy.x) > 0.05 || Math.abs(joy.y) > 0.05)) {
      flight = null; free(false);
      var sp = (w.swim ? 5 : 6) * dt;
      fwd.set(-Math.sin(cam.yaw), 0, -Math.cos(cam.yaw)); right.set(Math.cos(cam.yaw), 0, -Math.sin(cam.yaw));
      if (w.swim) { fwd.set(-Math.sin(cam.yaw) * Math.cos(cam.pitch), Math.sin(cam.pitch), -Math.cos(cam.yaw) * Math.cos(cam.pitch)); }
      cam.pos.addScaledVector(fwd, -joy.y * sp).addScaledVector(right, joy.x * sp);
    }
    cam.pos.x = S.clamp(cam.pos.x, -w.bounds.x, w.bounds.x); cam.pos.z = S.clamp(cam.pos.z, w.bounds.z0, w.bounds.z1);
    if (w.swim) cam.pos.y = S.clamp(cam.pos.y, 0.8, SURF + 5); else if (!flight && !cam.free) cam.pos.y = S.lerp(cam.pos.y, 1.7, Math.min(1, dt * 3));
    if (flight) {
      flight.t = Math.min(1, flight.t + dt / 1.2); var e = S.ease(flight.t);
      cam.pos.lerpVectors(flight.from.pos, flight.to.pos, e); cam.yaw = S.lerp(flight.from.yaw, flight.to.yaw, e); cam.pitch = S.lerp(flight.from.pitch, flight.to.pitch, e);
      if (flight.t >= 1) flight = null;
    }
    shift = S.lerp(shift, shiftT, Math.min(1, dt * 5)); applyShift();
    camApply(); if (HK) { HK.step(dt, time); HK.cam(camera); }
    // above / below water
    if (w.swim) {
      var above = cam.pos.y > SURF;
      if (above !== w.above) { w.above = above; w.scene.background.copy(above ? w.air : w.water); w.scene.fog.color.copy(above ? w.air : w.water); w.scene.fog.near = above ? 30 : 6; w.scene.fog.far = above ? 140 : 58; }
    }
    // words: float, spin, spring back
    w.words.forEach(function (g) {
      var wd = g.userData.word;
      if (!wd.held) {
        var homeY = wd.home.y + Math.sin(time * 1.2 + wd.phase) * 0.15;
        var ax = (wd.home.x - g.position.x) * 9, ay = (homeY - g.position.y) * 9, az = (wd.home.z - g.position.z) * 9;
        wd.vel.x += ax * dt; wd.vel.y += ay * dt; wd.vel.z += az * dt; wd.vel.multiplyScalar(Math.pow(0.04, dt));
        g.position.addScaledVector(wd.vel, dt);
      } else {
        wd.vel.subVectors(g.position, wd.last).divideScalar(Math.max(dt, 0.001)).clampLength(0, 25);
      }
      wd.last = wd.last || new T.Vector3(); wd.last.copy(g.position);
      if (wd.spin > 0) { wd.spin = Math.max(0, wd.spin - dt * 1.3); g.rotation.y = wd.baseRot + S.ease(1 - wd.spin) * Math.PI * 2; }
      else g.rotation.y = wd.baseRot + Math.sin(time * 0.6 + wd.phase) * 0.15;
    });
    w.letters.forEach(function (g) {
      g.position.y += Math.sin(time * 1.1 + g.userData.phase) * 0.003;
      if (g.userData.spin > 0) { g.userData.spin = Math.max(0, g.userData.spin - dt * 1.2); g.rotation.y = S.ease(1 - g.userData.spin) * Math.PI * 2; }
      else g.rotation.y = Math.sin(time * 0.5 + g.userData.phase) * 0.25;
    });
    w.anim = w.anim.filter(function (f) { return f(dt, time) !== false; });
    if (w.moon) w.moon.userData.glow.material.emissive.setHex(night ? 0xdddddd : 0x666666);
    updHearts(dt);
    if (V) V.render(renderer, w, camera, dt, nightOf[cur]); else renderer.render(w.scene, camera);
    if (snap) { snap = 0; try { NAMEBG.save(cv, 'kizuna-' + cur + '.jpg'); } catch (e) { S.toast('The picture could not be saved'); } }
  }

  /* ---------- quests, rides and dives ---------- */
  var HK = null, snap = 0; if (window.WQUEST) HK = WQUEST({ T: T, V: V, ITEMS: ITEMS, SURF: SURF, cur: function () { return cur; }, world: function () { return worlds[cur]; }, worlds: function () { return worlds; }, st: function () { return cam; }, look: function () { return worlds[cur].lookNow || (nightOf[cur] ? 'night' : 'day'); }, setNight: function () { setLook(cur, 'night', true); }, openItem: openItem, burst: burstHearts, cardOpen: function () { return sheet.classList.contains('open'); }, flying: function () { return !!flight || cam.free; }, firework: function () { firework(worlds.zoo, new T.Vector3((Math.random() - 0.5) * 34, 19 + Math.random() * 8, -12 - Math.random() * 24)); }, photo: function () { snap = 1; } });
  document.getElementById('photoBtn').addEventListener('click', function () { snap = 1; });

  /* ---------- go ---------- */
  window.addEventListener('resize', resize);
  S.homeButton().addEventListener('click', function () { if (!window.kpBack()) S.goHome(); });
  resize(); updateBookBadge();
  var start = (location.hash || '#garden').slice(1); if (!BUILDERS[start]) start = 'garden';
  (document.fonts ? document.fonts.load('400 72px "Young Serif"').then(function () { return document.fonts.load('800 48px Figtree'); }) : Promise.resolve()).catch(function () {}).then(function () {
    switchWorld(start, true); requestAnimationFrame(frame);
  });
  window.__world = { get Q() { return HK; }, switchWorld: switchWorld, openItem: openItem, ITEMS: ITEMS, get worlds() { return worlds; }, get cam() { return cam; }, book: book, showFinale: showFinale, renderer: renderer, setLook: setLook, zoomAt: zoomAt, wide: wide, camera: camera, get P() { return V; }, doTap: doTap, wordTap: wordTap, openBook: openBook };
}
