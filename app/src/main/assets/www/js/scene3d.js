/* SCENE3D: toon-shaded, outlined 3D rooms built from small definitions.
   var S = SCENE3D.create(container); S.load(def); S.onPick = fn(clueId); S.mode('walk'|'look'|'still'); S.dispose(); */
(function () {
  var T = window.THREE;
  var X = window.SCENE3D = {};
  var grad = null;
  function gradMap() {
    if (grad) return grad;
    var c = document.createElement('canvas'); c.width = 4; c.height = 1; var x = c.getContext('2d');
    ['#555', '#999', '#d8d8d8', '#fff'].forEach(function (col, i) { x.fillStyle = col; x.fillRect(i, 0, 1, 1); });
    grad = new T.CanvasTexture(c); grad.minFilter = grad.magFilter = T.NearestFilter; return grad;
  }
  var matCache = {};
  function mat(color, em, opts) {
    var k = color + '|' + (em || '') + '|' + JSON.stringify(opts || 0);
    if (matCache[k]) return matCache[k];
    var o = { color: new T.Color(color), gradientMap: gradMap() };
    if (em) { o.emissive = new T.Color(em); o.emissiveIntensity = (opts && opts.ei) || 1; }
    if (opts && opts.op != null) { o.transparent = true; o.opacity = opts.op; }
    if (opts && opts.map) o.map = opts.map;
    return (matCache[k] = new T.MeshToonMaterial(o));
  }
  var olMat = null;
  function outline(mesh, w) {
    if (!olMat) olMat = new T.MeshBasicMaterial({ color: 0x1a1226, side: T.BackSide });
    var o = new T.Mesh(mesh.geometry, olMat);
    o.scale.multiplyScalar(1 + (w || 0.04)); mesh.add(o); return o;
  }
  var geo = {
    box: function (s) { return new T.BoxGeometry(s[0], s[1], s[2]); },
    cyl: function (s) { return new T.CylinderGeometry(s[0], s[3] != null ? s[3] : s[0], s[1], s[2] || 18); },
    sph: function (s) { return new T.SphereGeometry(s[0], 20, 14); },
    plane: function (s) { return new T.PlaneGeometry(s[0], s[1]); },
    cone: function (s) { return new T.ConeGeometry(s[0], s[1], s[2] || 16); },
    tor: function (s) { return new T.TorusGeometry(s[0], s[1], 8, 24); }
  };

  /* ------- prop kits: each returns a list of primitive defs ------- */
  var K = X.kit = {
    desk: function (o) { var c = o.c || '#7a4b2e'; return [{ t: 'box', p: [0, .74, 0], s: [1.6, .08, .8], c: c }, { t: 'box', p: [-.72, .37, 0], s: [.08, .74, .74], c: c }, { t: 'box', p: [.72, .37, 0], s: [.08, .74, .74], c: c }, { t: 'box', p: [.45, .5, 0], s: [.5, .4, .72], c: shadeHex(c, -20) }]; },
    chair: function (o) { var c = o.c || '#5a3520'; return [{ t: 'box', p: [0, .46, 0], s: [.46, .06, .46], c: c }, { t: 'box', p: [0, .78, -.21], s: [.46, .6, .05], c: c }, { t: 'box', p: [-.2, .23, -.2], s: [.05, .46, .05], c: c }, { t: 'box', p: [.2, .23, -.2], s: [.05, .46, .05], c: c }, { t: 'box', p: [-.2, .23, .2], s: [.05, .46, .05], c: c }, { t: 'box', p: [.2, .23, .2], s: [.05, .46, .05], c: c }]; },
    shelf: function (o) {
      var c = o.c || '#6b3f24', w = o.w || 2, h = o.h || 2.4, out = [{ t: 'box', p: [0, h / 2, 0], s: [w, h, .4], c: c }], r = G.rng(o.seed || 7), cols = ['#9b2c3a', '#2c4f8b', '#d9a441', '#3d7a4f', '#e8dcc0', '#5a3b7a', '#c0622f'];
      for (var y = 0; y < 4; y++) { var yy = .3 + y * (h - .3) / 4, x = -w / 2 + .12; out.push({ t: 'box', p: [0, yy - .03, .2], s: [w - .08, .04, .04], c: shadeHex(c, -25), ol: 0 }); while (x < w / 2 - .15) { var bw = .06 + r() * .07, bh = .26 + r() * .16; out.push({ t: 'box', p: [x + bw / 2, yy + bh / 2, .12], s: [bw, bh, .26], c: cols[Math.floor(r() * cols.length)], ol: 0 }); x += bw + .01; } }
      return out;
    },
    lamp: function (o) { return [{ t: 'cyl', p: [0, .02, 0], s: [.1, .04], c: '#b8893a' }, { t: 'cyl', p: [0, .22, 0], s: [.015, .4], c: '#b8893a', ol: 0 }, { t: 'cone', p: [0, .44, 0], s: [.16, .18], c: o.c || '#bfe8ff', e: o.e || '#9fd8ff', ei: .9 }]; },
    lantern: function (o) { return [{ t: 'sph', p: [0, 0, 0], s: [o.r || .16], c: o.c || '#ff9a4a', e: o.c || '#ff8a3a', ei: 1.2, ol: 0 }]; },
    door: function (o) { var c = o.c || '#4a2c1c'; return [{ t: 'box', p: [0, 1.1, 0], s: [1.1, 2.2, .1], c: c }, { t: 'box', p: [0, 2.25, 0], s: [1.3, .12, .16], c: shadeHex(c, -20) }, { t: 'sph', p: [.4, 1.05, .08], s: [.05], c: '#d9b15c', ol: 0 }]; },
    window: function (o) { var w = o.w || 1.4, h = o.h || 1.8; return [{ t: 'box', p: [0, 0, 0], s: [w + .16, h + .16, .1], c: o.f || '#3a2a22' }, { t: 'plane', p: [0, 0, .06], s: [w, h], c: o.c || '#2a4a7a', e: o.e || '#1d3d6a', ei: .9, ol: 0 }, { t: 'box', p: [0, 0, .07], s: [.05, h, .03], c: o.f || '#3a2a22', ol: 0 }, { t: 'box', p: [0, 0, .07], s: [w, .05, .03], c: o.f || '#3a2a22', ol: 0 }]; },
    rug: function (o) { return [{ t: 'box', p: [0, .01, 0], s: [o.w || 2.4, .02, o.d || 1.6], c: o.c || '#7a2a3a', ol: 0 }, { t: 'box', p: [0, .015, 0], s: [(o.w || 2.4) - .3, .02, (o.d || 1.6) - .3], c: o.c2 || '#c9984a', ol: 0 }]; },
    crate: function (o) { var s = o.s || .7; return [{ t: 'box', p: [0, s / 2, 0], s: [s, s, s], c: o.c || '#a8763e' }, { t: 'box', p: [0, s / 2, s / 2 + .005], s: [s * .9, .06, .01], c: '#6b4422', ol: 0 }]; },
    barrel: function (o) { return [{ t: 'cyl', p: [0, .45, 0], s: [.32, .9, 16, .28], c: o.c || '#8a5a30' }, { t: 'tor', p: [0, .2, 0], s: [.31, .02], c: '#333', r: [Math.PI / 2, 0, 0], ol: 0 }, { t: 'tor', p: [0, .7, 0], s: [.31, .02], c: '#333', r: [Math.PI / 2, 0, 0], ol: 0 }]; },
    wardrobe: function (o) { var c = o.c || '#5e3a26'; return [{ t: 'box', p: [0, 1.05, 0], s: [1.2, 2.1, .6], c: c }, { t: 'box', p: [0, 1.05, .31], s: [.02, 1.9, .01], c: shadeHex(c, -30), ol: 0 }, { t: 'sph', p: [-.08, 1.1, .32], s: [.03], c: '#d9b15c', ol: 0 }, { t: 'sph', p: [.08, 1.1, .32], s: [.03], c: '#d9b15c', ol: 0 }]; },
    grate: function (o) { var out = [{ t: 'box', p: [0, .012, 0], s: [1, .02, 1], c: '#2b2b33', ol: 0 }]; for (var i = -4; i <= 4; i++) out.push({ t: 'box', p: [i * .1, .025, 0], s: [.03, .02, .94], c: '#6a6f7a', ol: 0 }); return out; },
    table: function (o) { var c = o.c || '#7a4b2e', w = o.w || 1.2, d = o.d || 1.2; return [{ t: 'box', p: [0, .74, 0], s: [w, .07, d], c: c }, { t: 'box', p: [-w / 2 + .08, .37, -d / 2 + .08], s: [.07, .74, .07], c: c }, { t: 'box', p: [w / 2 - .08, .37, -d / 2 + .08], s: [.07, .74, .07], c: c }, { t: 'box', p: [-w / 2 + .08, .37, d / 2 - .08], s: [.07, .74, .07], c: c }, { t: 'box', p: [w / 2 - .08, .37, d / 2 - .08], s: [.07, .74, .07], c: c }]; },
    slab: function () { return [{ t: 'box', p: [0, .85, 0], s: [.9, .08, 2], c: '#b9c4cc' }, { t: 'cyl', p: [0, .42, 0], s: [.12, .84], c: '#8a949c' }, { t: 'box', p: [0, .95, -.1], s: [.8, .14, 1.7], c: '#eef2f5' }, { t: 'sph', p: [0, .98, .75], s: [.16], c: '#eef2f5' }]; },
    figure: function (o) { // simple stylised person (seated/standing/lying), face hidden away from camera
      var c = o.c || '#2a3550', sk = o.sk || '#e9b48f', hc = o.h || '#2a1d16', pose = o.pose || 'stand', y0 = pose === 'sit' ? -.45 : 0;
      if (pose === 'slump') return [{ t: 'box', p: [0, .78, 0], s: [.46, .6, .28], c: c, r: [.9, 0, 0] }, { t: 'sph', p: [0, .84, .4], s: [.15], c: sk }, { t: 'sph', p: [0, .9, .36], s: [.15], c: hc }, { t: 'box', p: [0, .98, .1], s: [.2, .04, .2], c: '#f4f0e8', ol: 0 }, { t: 'box', p: [-.3, .8, .28], s: [.12, .12, .5], c: c }, { t: 'box', p: [.3, .8, .28], s: [.12, .12, .5], c: c }, { t: 'box', p: [-.12, .3, .1], s: [.16, .5, .16], c: '#222' }, { t: 'box', p: [.12, .3, .1], s: [.16, .5, .16], c: '#222' }];
      if (pose === 'lie') return [{ t: 'box', p: [0, .14, 0], s: [.46, .26, .8], c: c }, { t: 'sph', p: [0, .16, .56], s: [.16], c: sk }, { t: 'box', p: [-.12, .1, -.75], s: [.15, .15, .75], c: '#222' }, { t: 'box', p: [.12, .1, -.75], s: [.15, .15, .75], c: '#222' }];
      return [{ t: 'cyl', p: [0, 1.25 + y0, 0], s: [.2, .6, 14, .26], c: c }, { t: 'sph', p: [0, 1.72 + y0, 0], s: [.2], c: sk }, { t: 'sph', p: [0, 1.79 + y0, -.03], s: [.21], c: hc }, { t: 'box', p: [-.11, .5 + y0 / 2, 0], s: [.14, pose === 'sit' ? .5 : .95, .14], c: '#262636' }, { t: 'box', p: [.11, .5 + y0 / 2, 0], s: [.14, pose === 'sit' ? .5 : .95, .14], c: '#262636' }, { t: 'cyl', p: [-.3, 1.2 + y0, 0], s: [.06, .55], c: c }, { t: 'cyl', p: [.3, 1.2 + y0, 0], s: [.06, .55], c: c }];
    },
    paper: function (o) { return [{ t: 'box', p: [0, .005, 0], s: [o.w || .22, .01, o.d || .3], c: o.c || '#f3ead2', ol: 0, r: [0, o.ry || 0, 0] }]; },
    cup: function (o) { return [{ t: 'cyl', p: [0, .05, 0], s: [.05, .1, 12, .04], c: o.c || '#f4f0e8' }, { t: 'cyl', p: [0, .005, 0], s: [.09, .01], c: o.c || '#f4f0e8', ol: 0 }]; },
    book: function (o) { return [{ t: 'box', p: [0, .04, 0], s: [o.w || .34, .08, o.d || .46], c: o.c || '#5a2030' }, { t: 'box', p: [.01, .04, 0], s: [(o.w || .34) - .03, .065, (o.d || .46) - .02], c: '#efe4c8', ol: 0 }]; },
    pipe: function (o) { return [{ t: 'cyl', p: [0, 0, 0], s: [o.r || .08, o.l || 3], c: o.c || '#5e6570', r: o.r3 || [0, 0, Math.PI / 2] }]; },
    ladder: function (o) { var h = o.h || 2, out = [{ t: 'box', p: [-.22, h / 2, 0], s: [.05, h, .05], c: '#6f747c' }, { t: 'box', p: [.22, h / 2, 0], s: [.05, h, .05], c: '#6f747c' }]; for (var y = .25; y < h; y += .3) out.push({ t: 'box', p: [0, y, 0], s: [.44, .04, .04], c: '#8a9099', ol: 0 }); return out; },
    stall: function (o) { var c = o.c || '#c0392b'; return [{ t: 'box', p: [0, .5, 0], s: [1.8, 1, .8], c: '#7a4b2e' }, { t: 'box', p: [0, 2.1, .1], s: [2, .08, 1.1], c: c, r: [-.2, 0, 0] }, { t: 'box', p: [-.85, 1.5, -.3], s: [.06, 2, .06], c: '#5a3520' }, { t: 'box', p: [.85, 1.5, -.3], s: [.06, 2, .06], c: '#5a3520' }]; },
    pot: function (o) { return [{ t: 'cyl', p: [0, .25, 0], s: [.35, .5, 18, .28], c: o.c || '#3a3a42' }]; },
    plant: function (o) { return [{ t: 'cyl', p: [0, .2, 0], s: [.18, .4, 12, .14], c: '#b0603a' }, { t: 'sph', p: [0, .62, 0], s: [.32], c: o.c || '#3f8a4f' }, { t: 'sph', p: [.15, .78, .05], s: [.2], c: shadeHex(o.c || '#3f8a4f', 20) }]; },
    glasspane: function (o) { return [{ t: 'box', p: [0, (o.h || 2) / 2, 0], s: [o.w || 1, o.h || 2, .06], c: '#bff3ff', e: '#7fe8ff', ei: .7, op: .55, ol: 0 }]; },
    water: function (o) { return [{ t: 'box', p: [0, o.y || .2, 0], s: [o.w || 6, .02, o.d || 6], c: '#1f5f7a', e: '#0f3f5a', ei: .5, op: .75, ol: 0, n: 'water' }]; }
  };
  function shadeHex(hex, a) { var n = parseInt(hex.slice(1), 16), c = function (v) { return Math.max(0, Math.min(255, v + a)); }; return '#' + ((1 << 24) + (c(n >> 16) << 16) + (c(n >> 8 & 255) << 8) + c(n & 255)).toString(16).slice(1); }
  X.shade = shadeHex;

  function sparkTex() {
    var c = document.createElement('canvas'); c.width = c.height = 64; var x = c.getContext('2d');
    var g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.25, 'rgba(255,230,140,.9)'); g.addColorStop(1, 'rgba(255,200,80,0)');
    x.fillStyle = g; x.fillRect(0, 0, 64, 64);
    x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 2; x.beginPath(); x.moveTo(32, 4); x.lineTo(32, 60); x.moveTo(4, 32); x.lineTo(60, 32); x.stroke();
    return new T.CanvasTexture(c);
  }
  function dotTex() { var c = document.createElement('canvas'); c.width = c.height = 32; var x = c.getContext('2d'); var g = x.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 32, 32); return new T.CanvasTexture(c); }
  /* soft wall texture: subtle wallpaper stripes or stone */
  function wallTex(kind, col) {
    var c = document.createElement('canvas'); c.width = c.height = 256; var x = c.getContext('2d');
    x.fillStyle = col; x.fillRect(0, 0, 256, 256);
    if (kind === 'stripe') { x.fillStyle = 'rgba(255,255,255,.06)'; for (var i = 0; i < 256; i += 32) x.fillRect(i, 0, 12, 256); }
    else if (kind === 'stone') { x.strokeStyle = 'rgba(0,0,0,.18)'; x.lineWidth = 3; for (var y = 0; y < 256; y += 42) { x.beginPath(); x.moveTo(0, y); x.lineTo(256, y); x.stroke(); for (var xx = (y / 42 % 2) * 40; xx < 256; xx += 80) { x.beginPath(); x.moveTo(xx, y); x.lineTo(xx, y + 42); x.stroke(); } } }
    else if (kind === 'wood') { for (var j = 0; j < 256; j += 24) { x.fillStyle = 'rgba(0,0,0,' + (0.04 + (j / 24 % 3) * .03) + ')'; x.fillRect(0, j, 256, 22); } }
    else if (kind === 'tile') { x.strokeStyle = 'rgba(0,0,0,.15)'; x.lineWidth = 2; for (var k = 0; k <= 256; k += 64) { x.beginPath(); x.moveTo(k, 0); x.lineTo(k, 256); x.moveTo(0, k); x.lineTo(256, k); x.stroke(); } }
    var t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; return t;
  }

  X.create = function (el) {
    var S = {}, W = el.clientWidth || innerWidth, H = el.clientHeight || innerHeight;
    var r = new T.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    r.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); r.setSize(W, H);
    el.appendChild(r.domElement); r.domElement.style.display = 'block'; r.domElement.style.touchAction = 'none';
    var scene = new T.Scene(), cam = new T.PerspectiveCamera(62, W / H, .05, 120);
    var root = null, clues = [], spark = sparkTex(), dot = dotTex(), rain = null, dust = null, waterMesh = null, glow = [], def = null;
    var yaw = 0, pitch = -.1, pos = new T.Vector3(0, 1.6, 0), target = null, mode = 'walk', bounds = [-3, 3, -3, 3], drift = 0, t0 = performance.now(), alive = true;
    S.three = { r: r, scene: scene, cam: cam };
    S.onPick = null; S.onMove = null;

    function add(parent, d, base) {
      var g = geo[d.t](d.s), m = new T.Mesh(g, mat(d.c || '#888', d.e, { ei: d.ei, op: d.op }));
      m.position.set(d.p[0], d.p[1], d.p[2]); if (d.r) m.rotation.set(d.r[0], d.r[1], d.r[2]);
      if (d.ol !== 0 && d.op == null) outline(m, d.olw);
      if (d.n === 'water') waterMesh = m;
      if (d.e && d.ei > .8) glow.push(m);
      parent.add(m); return m;
    }
    S.load = function (d) {
      def = d;
      if (root) { scene.remove(root); root.traverse(function (o) { if (o.geometry && o.material !== olMat) o.geometry.dispose(); }); }
      matCache = {}; clues = []; glow = []; waterMesh = null;
      root = new T.Group(); scene.add(root);
      var w = d.w || 6, dp = d.d || 6, h = d.h || 3.2;
      bounds = [-w / 2 + .35, w / 2 - .35, -dp / 2 + .35, dp / 2 - .35];
      scene.background = new T.Color(d.sky || '#0d0a1a');
      scene.fog = new T.Fog(d.fogc || d.sky || '#0d0a1a', d.fog1 || 4, d.fog2 || 18);
      // floor/walls/ceiling
      var ft = wallTex(d.floorK || 'wood', d.floor || '#6b4a35'); ft.repeat.set(w / 2, dp / 2);
      var fl = new T.Mesh(new T.PlaneGeometry(w, dp), new T.MeshToonMaterial({ color: 0xffffff, map: ft, gradientMap: gradMap() }));
      fl.rotation.x = -Math.PI / 2; fl.name = 'floor'; root.add(fl);
      if (!d.open) {
        var wt = wallTex(d.wallK || 'stripe', d.wall || '#3c3552'); wt.repeat.set(w / 3, 1);
        var wm = new T.MeshToonMaterial({ color: 0xffffff, map: wt, gradientMap: gradMap(), side: T.DoubleSide });
        [[0, h / 2, -dp / 2, 0, w], [0, h / 2, dp / 2, Math.PI, w], [-w / 2, h / 2, 0, Math.PI / 2, dp], [w / 2, h / 2, 0, -Math.PI / 2, dp]].forEach(function (a) {
          var p = new T.Mesh(new T.PlaneGeometry(a[4], h), wm); p.position.set(a[0], a[1], a[2]); p.rotation.y = a[3]; root.add(p);
          var tr = new T.Mesh(new T.BoxGeometry(a[4], .12, .06), mat(d.trim || '#20182e')); tr.position.set(a[0], .06, a[2]); tr.rotation.y = a[3]; root.add(tr);
          var tr2 = tr.clone(); tr2.position.y = h - .06; root.add(tr2);
        });
        var ce = new T.Mesh(new T.PlaneGeometry(w, dp), mat(d.ceil || '#1d1828')); ce.rotation.x = Math.PI / 2; ce.position.y = h; root.add(ce);
      }
      // lights
      var L = d.light || {};
      root.add(new T.HemisphereLight(L.sky || '#b9c6ff', L.ground || '#3a2a40', L.hemi != null ? L.hemi : .75));
      var dl = new T.DirectionalLight(L.sun || '#ffe2c0', L.sunI != null ? L.sunI : .6); dl.position.set(2, 5, 3); root.add(dl);
      (L.points || []).forEach(function (p) { var pl = new T.PointLight(p[3] || '#ffb070', p[4] || 1, p[5] || 7, 1.6); pl.position.set(p[0], p[1], p[2]); root.add(pl); });
      // objects
      (d.objs || []).forEach(function (o) {
        var grp = new T.Group(); grp.position.set(o.p[0], o.p[1] || 0, o.p[2]); if (o.ry) grp.rotation.y = o.ry; if (o.sc) grp.scale.setScalar(o.sc);
        var list = o.k ? K[o.k](o) : [o]; list.forEach(function (it) { add(grp, it); });
        root.add(grp);
      });
      // clue sparkles
      (d.clues || []).forEach(function (c) {
        var sm = new T.SpriteMaterial({ map: spark, transparent: true, depthWrite: false, depthTest: false, blending: T.AdditiveBlending });
        var sp = new T.Sprite(sm); sp.position.set(c.p[0], c.p[1], c.p[2]); sp.scale.setScalar(.32); sp.userData = { id: c.id, found: false, base: .32 }; sp.renderOrder = 10;
        root.add(sp); clues.push(sp);
      });
      // atmosphere
      if (rain) { scene.remove(rain); rain = null; } if (dust) { scene.remove(dust); dust = null; }
      if (d.rain) { var n = 900, g = new T.BufferGeometry(), a = new Float32Array(n * 3); for (var i = 0; i < n; i++) { a[i * 3] = (Math.random() - .5) * 30; a[i * 3 + 1] = Math.random() * 14; a[i * 3 + 2] = (Math.random() - .5) * 30; } g.setAttribute('position', new T.BufferAttribute(a, 3)); rain = new T.Points(g, new T.PointsMaterial({ color: 0x9fc4ff, size: .06, transparent: true, opacity: .55, depthWrite: false })); scene.add(rain); }
      if (d.dust !== 0) { var n2 = 220, g2 = new T.BufferGeometry(), a2 = new Float32Array(n2 * 3); for (var j = 0; j < n2; j++) { a2[j * 3] = (Math.random() - .5) * w; a2[j * 3 + 1] = Math.random() * h; a2[j * 3 + 2] = (Math.random() - .5) * dp; } g2.setAttribute('position', new T.BufferAttribute(a2, 3)); dust = new T.Points(g2, new T.PointsMaterial({ color: d.dustc || 0xffe6b0, size: .035, map: dot, transparent: true, opacity: .7, depthWrite: false, blending: T.AdditiveBlending })); scene.add(dust); }
      var st = d.start || [0, dp / 2 - 1, Math.PI];
      pos.set(st[0], 1.6, st[1]); yaw = st[2] != null ? st[2] : 0; pitch = st[3] != null ? st[3] : -.12; target = null;
    };
    S.mode = function (m) { mode = m; };
    S.found = function (id) { clues.forEach(function (c) { if (c.userData.id === id) { c.userData.found = true; } }); };
    S.showClues = function (on) { clues.forEach(function (c) { c.visible = on; }); };
    S.hint = function (id) { clues.forEach(function (c) { if (c.userData.id === id) c.userData.hint = performance.now(); }); };
    S.lookAt = function (p, ms) { var dx = p[0] - pos.x, dz = p[2] - pos.z, dy = p[1] - pos.y; var ty = Math.atan2(-dx, -dz), tp = Math.atan2(dy, Math.hypot(dx, dz)); target = { yaw: ty, pitch: tp, t: 0, from: { yaw: yaw, pitch: pitch, x: pos.x, z: pos.z }, to: { x: pos.x, z: pos.z }, ms: ms || 700 }; };
    S.setView = function (x, z, y, p) { pos.x = x; pos.z = z; yaw = y; pitch = p == null ? -.1 : p; target = null; };
    S.water = function (y) { if (waterMesh) waterMesh.position.y = y; };
    S.drift = function (on) { drift = on ? 1 : 0; };

    // input
    var down = null, moved = 0, rc = new T.Raycaster(), v2 = new T.Vector2();
    function xy(e) { var t = e.touches ? e.touches[0] || e.changedTouches[0] : e; return [t.clientX, t.clientY]; }
    function onDown(e) { if (mode === 'still') return; var p = xy(e); down = { x: p[0], y: p[1], yaw: yaw, pitch: pitch, t: Date.now() }; moved = 0; }
    function onMove(e) { if (!down) return; var p = xy(e), dx = p[0] - down.x, dy = p[1] - down.y; moved = Math.max(moved, Math.abs(dx) + Math.abs(dy)); yaw = down.yaw + dx * .0065; pitch = Math.max(-1.1, Math.min(.8, down.pitch + dy * .0055)); target = null; if (e.cancelable) e.preventDefault(); }
    function onUp(e) {
      if (!down) return; var p = xy(e); var tap = moved < 10 && Date.now() - down.t < 450; down = null; if (!tap) return;
      var rect = r.domElement.getBoundingClientRect(); v2.set((p[0] - rect.left) / rect.width * 2 - 1, -(p[1] - rect.top) / rect.height * 2 + 1); rc.setFromCamera(v2, cam);
      // clues first (generous radius)
      var best = null, bd = 1e9;
      clues.forEach(function (c) { if (!c.visible) return; var sp = c.position.clone().project(cam); if (sp.z > 1) return; var d2 = Math.hypot(sp.x - v2.x, (sp.y - v2.y) * rect.height / rect.width); var dist = c.position.distanceTo(cam.position); if (d2 < .11 && dist < 7 && d2 < bd) { bd = d2; best = c; } });
      if (best) { if (S.onPick) S.onPick(best.userData.id, best.userData.found); return; }
      if (mode !== 'walk') return;
      var hits = rc.intersectObjects(root.children, true);
      for (var i = 0; i < hits.length; i++) { if (hits[i].object.name === 'floor') { var q = hits[i].point; var nx = Math.max(bounds[0], Math.min(bounds[1], q.x)), nz = Math.max(bounds[2], Math.min(bounds[3], q.z)); target = { yaw: yaw, pitch: pitch, t: 0, from: { yaw: yaw, pitch: pitch, x: pos.x, z: pos.z }, to: { x: nx, z: nz }, ms: 300 + Math.hypot(nx - pos.x, nz - pos.z) * 260, walk: 1 }; G.sfx && G.sfx('tap'); if (S.onMove) S.onMove(); break; } else if (hits[i].distance < 1.2) break; }
    }
    var cv = r.domElement;
    cv.addEventListener('touchstart', onDown, { passive: true }); cv.addEventListener('touchmove', onMove, { passive: false }); cv.addEventListener('touchend', onUp);
    cv.addEventListener('mousedown', onDown); addEventListener('mousemove', onMove); addEventListener('mouseup', onUp);

    function resize() { W = el.clientWidth || innerWidth; H = el.clientHeight || innerHeight; r.setSize(W, H); cam.aspect = W / H; cam.updateProjectionMatrix(); }
    addEventListener('resize', resize);
    function ease(t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
    var last = performance.now(), paused = false;
    S.pause = function (p) { paused = p; if (!p) { last = performance.now(); loop(); } };
    function loop() {
      if (!alive || paused) return; requestAnimationFrame(loop);
      var now = performance.now(), dt = Math.min(.05, (now - last) / 1000), tt = (now - t0) / 1000; last = now;
      if (target) {
        target.t += dt * 1000 / target.ms; var k = ease(Math.min(1, target.t));
        pos.x = target.from.x + (target.to.x - target.from.x) * k; pos.z = target.from.z + (target.to.z - target.from.z) * k;
        if (!target.walk) { var dy = ((target.yaw - target.from.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI; yaw = target.from.yaw + dy * k; pitch = target.from.pitch + (target.pitch - target.from.pitch) * k; }
        if (target.t >= 1) target = null;
      }
      var bob = target && target.walk ? Math.sin(tt * 11) * .025 : 0;
      if (drift) yaw += dt * .05;
      cam.position.set(pos.x, 1.6 + bob + Math.sin(tt * .7) * .008, pos.z);
      cam.rotation.order = 'YXZ'; cam.rotation.y = yaw; cam.rotation.x = pitch;
      clues.forEach(function (c, i) { var f = c.userData.found, h = c.userData.hint && now - c.userData.hint < 4000; var s = (f ? .14 : c.userData.base) * (1 + Math.sin(tt * 3 + i) * .18) * (h ? 1.9 : 1); c.scale.setScalar(s); c.material.opacity = f ? .35 : 1; c.material.rotation = tt * (f ? .3 : 1.2); });
      glow.forEach(function (g, i) { if (g.material.emissiveIntensity != null) g.material.emissiveIntensity = 1 + Math.sin(tt * 2.2 + i) * .15 + (Math.random() < .01 ? -.4 : 0); });
      if (rain) { var a = rain.geometry.attributes.position.array; for (var i2 = 1; i2 < a.length; i2 += 3) { a[i2] -= dt * 9; if (a[i2] < 0) a[i2] = 14; } rain.geometry.attributes.position.needsUpdate = true; rain.position.x = pos.x; rain.position.z = pos.z; }
      if (dust) dust.rotation.y = tt * .01;
      if (waterMesh) waterMesh.material.emissiveIntensity = .5 + Math.sin(tt * 1.5) * .15;
      r.render(scene, cam);
    }
    loop();
    S.dispose = function () { alive = false; removeEventListener('resize', resize); removeEventListener('mousemove', onMove); removeEventListener('mouseup', onUp); r.dispose(); if (cv.parentNode) cv.parentNode.removeChild(cv); };
    S.resize = resize;
    return S;
  };
})();
