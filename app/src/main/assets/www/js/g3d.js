/* G3: a small shared 3D kit for the 67Games arcade (three.js r13x).
   Stage with soft studio reflections, glossy materials, tweens, picking, sparkles and text sprites. */
(function () {
  var G3 = window.G3 = {};
  var T = THREE;

  /* ---------- tweens (shared clock, driven by every stage loop) ---------- */
  var tw = [];
  var E = G3.ease = {
    lin: function (t) { return t; },
    out: function (t) { return 1 - Math.pow(1 - t, 3); },
    inOut: function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; },
    back: function (t) { var c = 1.70158, c3 = c + 1; return 1 + c3 * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); },
    bounce: function (t) { var n = 7.5625, d = 2.75; if (t < 1 / d) return n * t * t; if (t < 2 / d) return n * (t -= 1.5 / d) * t + .75; if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + .9375; return n * (t -= 2.625 / d) * t + .984375; },
    in: function (t) { return t * t * t; }
  };
  /* G3.tween(obj, {x:1, 'scale.x':2}, ms, ease, done) — dotted keys reach into nested objects */
  G3.tween = function (o, to, ms, ease, done, delay) {
    var from = {}, k;
    function get(p) { var s = p.split('.'), r = o; for (var i = 0; i < s.length - 1; i++) r = r[s[i]]; return [r, s[s.length - 1]]; }
    var t = { o: o, to: to, from: from, ms: ms || 300, e: typeof ease === 'function' ? ease : (E[ease] || E.out), done: done, t0: -1, d: delay || 0, refs: {} };
    for (k in to) { var g = get(k); t.refs[k] = g; }
    tw.push(t); return t;
  };
  G3.wait = function (ms) { return new Promise(function (r) { G3.tween({}, {}, ms, 'lin', r); }); };
  G3.tweenP = function (o, to, ms, ease, delay) { return new Promise(function (r) { G3.tween(o, to, ms, ease, r, delay); }); };
  G3.killTweens = function (o) { tw = tw.filter(function (t) { return t.o !== o; }); };
  G3.busy = function () { return tw.length > 0; };
  G3.step = function (now) {
    var keep = [];
    for (var i = 0; i < tw.length; i++) {
      var t = tw[i];
      if (t.t0 < 0) t.t0 = now + t.d;
      if (now < t.t0) { keep.push(t); continue; }
      if (!t.started) { t.started = 1; for (var k in t.to) t.from[k] = t.refs[k][0][t.refs[k][1]]; }
      var p = Math.min(1, (now - t.t0) / t.ms), e = t.e(p);
      for (var k2 in t.to) t.refs[k2][0][t.refs[k2][1]] = t.from[k2] + (t.to[k2] - t.from[k2]) * e;
      if (p < 1) keep.push(t); else if (t.done) t.done();
    }
    tw = keep.concat(tw.slice(tw.length));
  };

  /* ---------- studio reflections: a soft gradient room rendered into a PMREM env map ---------- */
  var envCache = {};
  G3.env = function (renderer, tint) {
    var key = tint || 'warm';
    if (envCache[key]) return envCache[key];
    var s = new T.Scene();
    var top = { warm: 0xfff1e0, cool: 0xe6f0ff, night: 0x9aa8ff, candy: 0xffe6f5, gold: 0xfff0c8 }[key] || 0xffffff;
    var bot = { warm: 0x3a2030, cool: 0x182638, night: 0x0b0b22, candy: 0x4a1d3d, gold: 0x3a2a10 }[key] || 0x222222;
    var g = new T.SphereGeometry(10, 32, 16), cols = [], pos = g.attributes.position, c1 = new T.Color(top), c2 = new T.Color(bot), c = new T.Color();
    for (var i = 0; i < pos.count; i++) { var y = pos.getY(i) / 10; c.copy(c2).lerp(c1, Math.pow((y + 1) / 2, 1.4)); cols.push(c.r, c.g, c.b); }
    g.setAttribute('color', new T.Float32BufferAttribute(cols, 3));
    s.add(new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, side: T.BackSide })));
    function panel(x, y, z, w, h, k) { var m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(k, k, k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); }
    panel(0, 8, 2, 8, 4, 4); panel(-7, 3, 5, 3, 5, 2.2); panel(7, 2, 4, 2, 4, 1.4); panel(0, 1, -8, 10, 2, 0.8);
    var pm = new T.PMREMGenerator(renderer), rt = pm.fromScene(s, 0.02);
    pm.dispose(); envCache[key] = rt.texture; return rt.texture;
  };

  var MAT = {};
  /* glossy candy / ceramic look */
  G3.glossy = function (color, o) {
    o = o || {};
    var k = 'g' + color + JSON.stringify(o);
    if (MAT[k] && !o.unique) return MAT[k];
    var m = new T.MeshPhysicalMaterial({
      color: color, roughness: o.rough != null ? o.rough : 0.28, metalness: o.metal || 0,
      clearcoat: o.coat != null ? o.coat : 1, clearcoatRoughness: o.coatRough != null ? o.coatRough : 0.12,
      transparent: !!o.opacity, opacity: o.opacity || 1, emissive: o.emissive || 0x000000, emissiveIntensity: o.ei || 1,
      envMapIntensity: o.env != null ? o.env : 1, flatShading: !!o.flat, side: o.side || T.FrontSide
    });
    if (o.transmission != null && 'transmission' in m) { m.transmission = o.transmission; m.thickness = o.thickness || 0.5; }
    if (!o.unique) MAT[k] = m; return m;
  };
  G3.matte = function (color, o) {
    o = o || {};
    return new T.MeshStandardMaterial({ color: color, roughness: o.rough != null ? o.rough : 0.8, metalness: o.metal || 0, map: o.map || null, emissive: o.emissive || 0, emissiveIntensity: o.ei || 1, transparent: !!o.opacity, opacity: o.opacity || 1, flatShading: !!o.flat, side: o.side || T.FrontSide });
  };

  /* rounded box (no RoundedBoxGeometry in this build) */
  G3.roundBox = function (w, h, d, r, seg) {
    seg = seg || 3; r = Math.min(r, w / 2, h / 2);
    var s = new T.Shape(), x = -w / 2, y = -h / 2;
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
    var bd = Math.min(r, d / 2) * 0.9, g = new T.ExtrudeGeometry(s, { depth: d - bd * 2, bevelEnabled: true, bevelThickness: bd, bevelSize: bd * 0.9, bevelSegments: seg, curveSegments: seg * 2 });
    g.translate(0, 0, -(d - bd * 2) / 2); g.computeVertexNormals(); return g;
  };

  /* ---------- canvas helpers ---------- */
  G3.canvasTex = function (w, h, draw) {
    var c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
    var t = new T.CanvasTexture(c); t.anisotropy = 4; return t;
  };
  G3.textSprite = function (text, o) {
    o = o || {};
    var fs = o.size || 64, font = (o.weight || 700) + ' ' + fs + 'px ' + (o.font || 'Fredoka, sans-serif');
    var c = document.createElement('canvas'), x = c.getContext('2d'); x.font = font;
    var w = Math.ceil(x.measureText(text).width) + fs, h = Math.ceil(fs * 1.5); c.width = w; c.height = h; x = c.getContext('2d'); x.font = font;
    x.textAlign = 'center'; x.textBaseline = 'middle';
    if (o.stroke) { x.lineWidth = fs / 6; x.strokeStyle = o.stroke; x.lineJoin = 'round'; x.strokeText(text, w / 2, h / 2); }
    x.fillStyle = o.color || '#fff'; x.fillText(text, w / 2, h / 2);
    var t = new T.CanvasTexture(c), sp = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, depthTest: o.depthTest !== false, depthWrite: false }));
    var sc = o.scale || 1; sp.scale.set(sc * w / h, sc, 1); return sp;
  };

  /* ---------- stage ---------- */
  G3.stage = function (canvas, o) {
    o = o || {};
    var r = new T.WebGLRenderer({ canvas: canvas, antialias: true, alpha: !!o.alpha, powerPreference: 'high-performance' });
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, o.maxDpr || 2));
    r.toneMapping = o.tone === 'none' ? T.NoToneMapping : T.ACESFilmicToneMapping; r.toneMappingExposure = o.exposure || 1.05;
    if (o.shadows) { r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; }
    var scene = new T.Scene();
    scene.environment = G3.env(r, o.env || 'warm');
    var cam = o.ortho ? new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 200) : new T.PerspectiveCamera(o.fov || 40, 1, 0.1, o.far || 300);
    var st = { r: r, scene: scene, cam: cam, w: 1, h: 1, fns: [], paused: false, onResize: null, t: 0 };
    if (o.bg) scene.background = typeof o.bg === 'object' ? o.bg : new T.Color(o.bg);
    if (o.lights !== false) {
      var hemi = new T.HemisphereLight(o.sky || 0xfff4ea, o.ground || 0x40304a, o.hemi != null ? o.hemi : 0.6); scene.add(hemi); st.hemi = hemi;
      var sun = new T.DirectionalLight(o.sunColor || 0xffffff, o.sun != null ? o.sun : 1.1); sun.position.set(3, 8, 6); scene.add(sun); st.sun = sun;
      if (o.shadows) { sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); var sc = o.shadowSize || 8; sun.shadow.camera.left = -sc; sun.shadow.camera.right = sc; sun.shadow.camera.top = sc; sun.shadow.camera.bottom = -sc; sun.shadow.bias = -0.0005; }
    }
    function size() {
      var w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight;
      st.w = w; st.h = h; r.setSize(w, h, false);
      if (o.ortho) { st.fit && st.fit(w, h); } else { cam.aspect = w / h; cam.updateProjectionMatrix(); }
      st.onResize && st.onResize(w, h);
    }
    st.size = size;
    addEventListener('resize', function () { setTimeout(size, 60); });
    var last = 0, raf = 0;
    function loop(now) {
      raf = requestAnimationFrame(loop);
      if (st.paused) { last = now; return; }
      var dt = Math.min(0.05, (now - (last || now)) / 1000); last = now; st.t += dt;
      G3.step(now);
      for (var i = 0; i < st.fns.length; i++) st.fns[i](dt, st.t);
      r.render(scene, cam);
    }
    st.loop = function (fn) { st.fns.push(fn); return st; };
    st.start = function () { size(); if (!raf) raf = requestAnimationFrame(loop); return st; };
    document.addEventListener('visibilitychange', function () { st.paused = document.hidden; });
    /* screen point -> ray hits */
    var rc = new T.Raycaster(), v2 = new T.Vector2();
    st.ray = function (cx, cy) { var b = canvas.getBoundingClientRect(); v2.set(((cx - b.left) / b.width) * 2 - 1, -((cy - b.top) / b.height) * 2 + 1); rc.setFromCamera(v2, cam); return rc; };
    st.pick = function (cx, cy, objs, rec) { var h = st.ray(cx, cy).intersectObjects(objs, rec !== false); return h.length ? h[0] : null; };
    st.toPlane = function (cx, cy, plane) { var p = new T.Vector3(); return st.ray(cx, cy).ray.intersectPlane(plane, p) ? p : null; };
    st.project = function (v) { var p = v.clone().project(cam); return { x: (p.x + 1) / 2 * st.w, y: (1 - p.y) / 2 * st.h }; };
    return st;
  };

  /* gradient sky texture for backgrounds */
  G3.gradientBg = function (stops) {
    return G3.canvasTex(4, 256, function (x, w, h) { var g = x.createLinearGradient(0, 0, 0, h); stops.forEach(function (s, i) { if (typeof s === 'string') g.addColorStop(i / (stops.length - 1), s); else g.addColorStop(s[0], s[1]); }); x.fillStyle = g; x.fillRect(0, 0, w, h); });
  };

  /* ---------- sparkles / bursts (pooled points) ---------- */
  var dotTex = null;
  function dot() {
    if (dotTex) return dotTex;
    dotTex = G3.canvasTex(64, 64, function (x) { var g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.25, 'rgba(255,255,255,.85)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); });
    return dotTex;
  }
  G3.dotTex = dot;
  G3.sparks = function (stage, max) {
    max = max || 600;
    var geo = new T.BufferGeometry(), pos = new Float32Array(max * 3), col = new Float32Array(max * 3), sz = new Float32Array(max);
    geo.setAttribute('position', new T.BufferAttribute(pos, 3)); geo.setAttribute('color', new T.BufferAttribute(col, 3));
    var mat = new T.PointsMaterial({ size: 0.22, map: dot(), vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending, sizeAttenuation: true });
    var pts = new T.Points(geo, mat); pts.frustumCulled = false; stage.scene.add(pts);
    var P = [], c = new T.Color();
    for (var i = 0; i < max; i++) P.push({ life: 0 });
    var next = 0;
    stage.loop(function (dt) {
      for (var i = 0; i < max; i++) {
        var p = P[i];
        if (p.life <= 0) { pos[i * 3 + 1] = -999; continue; }
        p.life -= dt; p.vy -= (p.g || 6) * dt; p.vx *= 0.98; p.vz *= 0.98;
        p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
        var f = Math.max(0, p.life / p.max);
        pos[i * 3] = p.x; pos[i * 3 + 1] = p.y; pos[i * 3 + 2] = p.z;
        col[i * 3] = p.r * f; col[i * 3 + 1] = p.gg * f; col[i * 3 + 2] = p.b * f;
      }
      geo.attributes.position.needsUpdate = true; geo.attributes.color.needsUpdate = true;
    });
    return {
      points: pts,
      burst: function (v, color, n, spd, g) {
        c.set(color || 0xffffff);
        for (var k = 0; k < (n || 16); k++) {
          var p = P[next]; next = (next + 1) % max;
          var th = Math.random() * 6.283, ph = Math.acos(2 * Math.random() - 1), s = (spd || 3) * (0.4 + Math.random() * 0.8);
          p.x = v.x; p.y = v.y; p.z = v.z; p.vx = Math.sin(ph) * Math.cos(th) * s; p.vy = Math.cos(ph) * s + (spd || 3) * 0.4; p.vz = Math.sin(ph) * Math.sin(th) * s * 0.5;
          p.life = p.max = 0.5 + Math.random() * 0.6; p.r = c.r; p.gg = c.g; p.b = c.b; p.g = g == null ? 6 : g;
        }
      },
      size: function (s) { mat.size = s; }
    };
  };

  /* ---------- simple seeded noise for terrain / textures ---------- */
  G3.noise2 = function (seed) {
    var r = G.rng(seed || 1), p = [];
    for (var i = 0; i < 256; i++) p[i] = i;
    for (i = 255; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = p[i]; p[i] = p[j]; p[j] = t; }
    for (i = 0; i < 256; i++) p[256 + i] = p[i];
    function f(t) { return t * t * t * (t * (t * 6 - 15) + 10); }
    function gr(h, x, y) { var u = h & 1 ? x : -x, v = h & 2 ? y : -y; return (h & 4) ? u + v : (u + v) * 0.7; }
    return function (x, y) {
      var X = Math.floor(x) & 255, Y = Math.floor(y) & 255; x -= Math.floor(x); y -= Math.floor(y);
      var u = f(x), v = f(y), a = p[X] + Y, b = p[X + 1] + Y;
      var l1 = gr(p[a], x, y) + u * (gr(p[b], x - 1, y) - gr(p[a], x, y));
      var l2 = gr(p[a + 1], x, y - 1) + u * (gr(p[b + 1], x - 1, y - 1) - gr(p[a + 1], x, y - 1));
      return l1 + v * (l2 - l1);
    };
  };
})();
