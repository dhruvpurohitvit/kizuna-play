/* WORDART: famous paintings written in thousands of little 3D words.
   Every word is a real, readable word ("I love you", her name, his name...). Each word is tinted
   per-pixel by the painting under it, sits at a depth taken from the painting's light, and moves
   with the painting's own life (Starry Night swirls, The Kiss shimmers gold, stars twinkle).
   Between paintings the words fly apart and re-form into "I love you" and both names. */
(function () {
  var T = window.THREE;
  var ART = {
    starry: { src: 'art/p256.jpg', t: 'The Starry Night', a: 'Vincent van Gogh', g: 1.5, cx: 0.5, fx: [1, 1, 0, 0.3], sw: [[0.43, 0.32, 0.2], [0.66, 0.27, 0.12], [0.2, 0.22, 0.1]] },
    mona: { src: 'art/wmona.jpg', t: 'Mona Lisa', a: 'Leonardo da Vinci', fx: [0, 0.25, 0, 1], sw: [] },
    pearl: { src: 'art/wpearl.jpg', t: 'Girl with a Pearl Earring', a: 'Johannes Vermeer', fx: [0, 1, 0, 0.8], sw: [] },
    wave: { src: 'art/p376.jpg', t: 'The Great Wave off Kanagawa', a: 'Katsushika Hokusai', cx: 0.28, fx: [0, 0.2, 0, 1.2], sw: [] },
    cafe: { src: 'art/p258.jpg', t: 'Café Terrace at Night', a: 'Vincent van Gogh', g: 1.2, cx: 0.45, fx: [0, 1, 0, 0.3], sw: [] },
    plum: { src: 'art/p383.jpg', t: 'Plum Park in Kameido', a: 'Utagawa Hiroshige', fx: [0, 0.3, 0, 0.8], sw: [] },
    kiss: { src: 'art/p297.jpg', t: 'The Kiss', a: 'Gustav Klimt', g: 1.15, fx: [0, 0.5, 1, 0.5], sw: [] }
  };
  var VS = [
    'attribute vec3 aA; attribute vec3 aB; attribute vec4 aW; attribute float aAsp; attribute vec2 aSc; attribute vec4 aR;',
    'attribute vec2 aOn; attribute vec3 aCA; attribute vec3 aCB; attribute vec2 aTex;',
    'uniform float uT, uTime, uBurst; uniform vec4 uPA, uPB, uFxA, uFxB; uniform vec3 uSwA[3]; uniform vec3 uSwB[3];',
    'varying vec2 vAt, vUA, vUB; varying float vK, vOn; varying vec3 vCA, vCB; varying vec2 vTex;',
    'vec2 toUV(vec3 p, vec4 P) { return vec2((p.x - P.x) / P.z, (P.y - p.y) / P.w); }',
    'vec3 live(vec3 p, vec4 P, vec4 fx, vec3 sw[3]) {',
    '  if (P.z <= 0.0) return p;',
    '  vec2 uv = toUV(p, P);',
    '  for (int i = 0; i < 3; i++) { float r = sw[i].z; if (r <= 0.0) continue; vec2 d = (uv - sw[i].xy) * vec2(P.z / P.w, 1.0); float dl = length(d);',
    '    if (dl < r) { float f = 1.0 - dl / r; float an = fx.x * f * f * (0.55 + 0.25 * sin(uTime * 0.7 + dl * 14.0)) * sin(uTime * 0.35 + float(i)); float c = cos(an), s = sin(an);',
    '      d = vec2(c * d.x - s * d.y, s * d.x + c * d.y); uv = sw[i].xy + d / vec2(P.z / P.w, 1.0); } }',
    '  p.x = P.x + uv.x * P.z; p.y = P.y - uv.y * P.w;',
    '  p.z += fx.w * 0.07 * sin(uTime * 0.8 + p.y * 0.6) + 0.035 * sin(p.x * 1.2 + uTime * 0.9);',
    '  return p; }',
    'void main() {',
    '  float k = clamp(uT * 1.6 - aR.x * 0.6, 0.0, 1.0); k = k * k * (3.0 - 2.0 * k); vK = k;',
    '  vec3 pa = live(aA, uPA, uFxA, uSwA), pb = live(aB, uPB, uFxB, uSwB);',
    '  vec3 sd = normalize(vec3(aR.y - 0.5, aR.z - 0.5, aR.w - 0.5) + 0.001);',
    '  vec3 p = mix(pa, pb, k) + sd * sin(k * 3.14159) * (1.4 + aR.z * 2.2) + sd * uBurst * (0.6 + aR.w * 2.6);',
    '  vOn = mix(aOn.x, aOn.y, k); float h = mix(aSc.x, aSc.y, k);',
    '  vec2 sz = vec2(aAsp * h, h);',
    '  vec4 mv = modelViewMatrix * vec4(p, 1.0); mv.xy += position.xy * sz; gl_Position = projectionMatrix * mv;',
    '  vAt = vec2(mix(aW.x, aW.z, uv.x), mix(aW.w, aW.y, uv.y));',
    '  vec2 off = vec2(position.x, -position.y);',
    '  vUA = toUV(aA, uPA) + off * vec2(aAsp * aSc.x, aSc.x) / max(uPA.zw, vec2(0.001));',
    '  vUB = toUV(aB, uPB) + off * vec2(aAsp * aSc.y, aSc.y) / max(uPB.zw, vec2(0.001));',
    '  vCA = aCA; vCB = aCB; vTex = aTex; }'
  ].join('\n');
  var FS = [
    'uniform sampler2D uAtlas, uTA, uTB; uniform float uTime, uGA, uGB; uniform vec4 uFxA, uFxB;',
    'varying vec2 vAt, vUA, vUB; varying float vK, vOn; varying vec3 vCA, vCB; varying vec2 vTex;',
    'vec3 fxc(vec3 c, vec4 fx, vec2 uv) { float l = dot(c, vec3(0.3, 0.59, 0.11));',
    '  c *= 1.0 + fx.y * 0.55 * smoothstep(0.55, 0.85, l) * (0.5 + 0.5 * sin(uTime * 3.0 + uv.x * 40.0 + uv.y * 31.0));',
    '  c += fx.z * vec3(1.0, 0.82, 0.35) * 0.4 * pow(max(0.0, sin((uv.x * 0.7 + uv.y) * 9.0 - uTime * 1.3)), 10.0) * smoothstep(0.3, 0.65, l);',
    '  return c; }',
    'void main() {',
    '  float a = min(1.0, texture2D(uAtlas, vAt).a * 1.5) * vOn; if (a < 0.04) discard;',
    '  vec3 ca = vTex.x > 0.5 ? fxc(texture2D(uTA, vUA).rgb * uGA, uFxA, vUA) : vCA;',
    '  vec3 cb = vTex.y > 0.5 ? fxc(texture2D(uTB, vUB).rgb * uGB, uFxB, vUB) : vCB;',
    '  vec3 c = mix(ca, cb, vK);',
    '  c = pow(c, vec3(0.8)) * 1.45;',
    '  gl_FragColor = vec4(c, a); }'
  ].join('\n');

  function hex3(h) { var c = new T.Color(h); return [c.r, c.g, c.b]; }

  function mount(cv, o) {
    o = o || {};
    var her = (o.her || '').trim(), his = (o.his || '').trim(), phrase = o.phrase || 'I love you';
    var pal = o.colors || ['#ff8fb1', '#ffd27a', '#ffffff'];
    var UL = o.under || 0.3, N = o.count || 4200, BW = o.boxW || 6.4, BH = o.boxH || 8.4;
    var R = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, premultipliedAlpha: false });
    R.setPixelRatio(Math.min(2, devicePixelRatio || 1)); R.setClearColor(0x000000, 0);
    var S = new T.Scene(), cam = new T.PerspectiveCamera(38, 1, 0.1, 200), dead = false;
    /* ---- the words ---- */
    var W = [], only = o.nameOnly ? WORDART.clean(o.nameOnly) : '';
    var FACE = ['700 48px Fredoka, "Segoe UI", sans-serif', '700 46px "Playfair Display", serif', '700 50px "Dancing Script", cursive', '600 36px Figtree, sans-serif'];
    if (only) { W = ['0' + only, '1' + only, '2' + only, '3' + only.toUpperCase(), '0' + only]; her = only; his = ''; phrase = only; }
    else {
    function add(w, n) { if (w) for (var i = 0; i < n; i++) W.push(w); }
    add(phrase, 9); add(her, 4); add(his, 2); add('always', 1); add('forever', 1); add('mine', 1); add('my love', 1);
    if (her && his) add(her + ' & ' + his, 1);
    ['Je t’aime', 'Te amo', 'Ti amo', 'Ich liebe dich', '愛してる', '사랑해', 'Seni seviyorum', 'Я тебя люблю', 'Eu te amo', 'S’agapo'].forEach(function (w) { add(w, 1); }); }
    /* atlas */
    var ac = document.createElement('canvas'); ac.width = 2048; ac.height = 1024; var ax = ac.getContext('2d'), CH = 64, uniq = [], cell = {};
    W.forEach(function (w) { if (uniq.indexOf(w) < 0) uniq.push(w); });
    ax.fillStyle = '#fff'; ax.textBaseline = 'middle'; var cx = 0, cy = 0;
    uniq.forEach(function (w) { var f = FACE[0]; if (only) { f = FACE[+w[0]]; } var tx = only ? w.slice(1) : w; ax.font = f; var mw = Math.ceil(ax.measureText(tx).width) + 14; mw = Math.min(mw, 2040); if (cx + mw > 2048) { cx = 0; cy += CH; }
      ax.fillText(tx, cx + 7, cy + CH / 2 + 2, mw - 14); cell[w] = [cx / 2048, cy / 1024, (cx + mw) / 2048, (cy + CH) / 1024, mw / CH]; cx += mw; });
    var atlas = new T.CanvasTexture(ac); atlas.flipY = false; atlas.generateMipmaps = true; atlas.minFilter = T.LinearMipmapLinearFilter; atlas.anisotropy = 4;
    /* stream: interleave so the phrase and names are spread evenly */
    var seq = [], rs = 7; function rnd() { rs = (rs * 16807) % 2147483647; return rs / 2147483647; }
    for (var i = 0; i < N; i++) seq.push(W[Math.floor(rnd() * W.length)]);
    if (!only) for (i = 0; i < N; i += 3) seq[i] = phrase;
    /* geometry */
    var g = new T.InstancedBufferGeometry(), base = new T.PlaneBufferGeometry(1, 1);
    g.index = base.index; g.setAttribute('position', base.attributes.position); g.setAttribute('uv', base.attributes.uv); g.instanceCount = N;
    function attr(n, sz) { var a = new T.InstancedBufferAttribute(new Float32Array(N * sz), sz); g.setAttribute(n, a); return a; }
    var aA = attr('aA', 3), aB = attr('aB', 3), aW = attr('aW', 4), aAsp = attr('aAsp', 1), aSc = attr('aSc', 2), aR = attr('aR', 4), aOn = attr('aOn', 2), aCA = attr('aCA', 3), aCB = attr('aCB', 3), aTex = attr('aTex', 2);
    for (i = 0; i < N; i++) { var c = cell[seq[i]]; aW.array.set([c[0], c[1], c[2], c[3]], i * 4); aAsp.array[i] = c[4]; aR.array.set([rnd(), rnd(), rnd(), rnd()], i * 4); }
    var blank = new T.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1, T.RGBAFormat); blank.needsUpdate = true;
    var U = { uGA: { value: 1 }, uGB: { value: 1 }, uT: { value: 1 }, uTime: { value: 0 }, uBurst: { value: 0 }, uPA: { value: new T.Vector4() }, uPB: { value: new T.Vector4() }, uFxA: { value: new T.Vector4() }, uFxB: { value: new T.Vector4() },
      uSwA: { value: [new T.Vector3(), new T.Vector3(), new T.Vector3()] }, uSwB: { value: [new T.Vector3(), new T.Vector3(), new T.Vector3()] }, uAtlas: { value: atlas }, uTA: { value: blank }, uTB: { value: blank } };
    var mat = new T.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: U, transparent: true, depthWrite: false });
    var mesh = new T.Mesh(g, mat); mesh.frustumCulled = false; S.add(mesh);
    /* faint underpainting so the colours feel full */
    function under() { var pg = new T.PlaneBufferGeometry(1, 1), uva = pg.attributes.uv; for (var q = 0; q < uva.count; q++) uva.setY(q, 1 - uva.getY(q)); var m = new T.Mesh(pg, new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })); m.position.z = -0.6; m.visible = false; S.add(m); return m; }
    var ulA = under(), ulB = under(); ulA.userData.g = ulB.userData.g = 1;

    /* ---- layouts ---- */
    var cache = {};
    function loadImg(src) { return new Promise(function (ok, no) { var im = new Image(); im.onload = function () { ok(im); }; im.onerror = no; im.src = (o.base || '') + src; }); }
    function painting(key) {
      if (cache[key]) return Promise.resolve(cache[key]); var P = ART[key];
      return loadImg(P.src).then(function (im) {
        var asp = im.width / im.height, w = BW, h = BW / asp; if (h > BH) { h = BH; w = BH * asp; } var off = 0;
        if (o.cover) { h = BH; w = BH * asp; if (w < BW) { w = BW; h = BW / asp; } off = Math.max(-(w - BW) / 2, Math.min((w - BW) / 2, (0.5 - (P.cx || 0.5)) * w)); }
        var bw = o.cover ? BW : w, bh = o.cover ? BH : h, bx0 = -bw / 2, by0 = bh / 2;
        var sc = document.createElement('canvas'), sw = 160, sh = Math.round(160 / asp); sc.width = sw; sc.height = sh; var sx = sc.getContext('2d'); sx.drawImage(im, 0, 0, sw, sh); var px = sx.getImageData(0, 0, sw, sh).data;
        var tex = new T.Texture(im); tex.flipY = false; tex.minFilter = T.LinearFilter; tex.generateMipmaps = false; tex.needsUpdate = true;
        var x0 = -w / 2 + off, y0 = h / 2, lh = bh / (o.lines || 96), wh = lh * 0.96, pos = new Float32Array(N * 3), on = new Float32Array(N), n = 0, ly = 0;
        for (var L = 0; L < 400 && n < N; L++) {
          var y = by0 - lh * (L + 0.5); if (y < -by0) break; var x = bx0 - rnd() * 1.6 * wh;
          while (n < N) { var ww = aAsp.array[n] * wh; if (x + ww * 0.5 > bx0 + bw) break; var cxw = x + ww / 2;
            if (cxw > bx0) { var u = Math.min(sw - 1, Math.max(0, Math.floor((cxw - x0) / w * sw))), v = Math.min(sh - 1, Math.floor((y0 - y) / h * sh)), q = (v * sw + u) * 4, lum = (px[q] * 0.3 + px[q + 1] * 0.59 + px[q + 2] * 0.11) / 255;
              pos[n * 3] = cxw; pos[n * 3 + 1] = y; pos[n * 3 + 2] = (lum - 0.45) * 0.9; on[n] = 1; n++; }
            x += ww + wh * 0.28; }
        }
        for (var j = n; j < N; j++) { var a = rnd() * 6.283, b = Math.acos(rnd() * 2 - 1), r = 14 + rnd() * 6; pos[j * 3] = Math.sin(b) * Math.cos(a) * r; pos[j * 3 + 1] = Math.cos(b) * r; pos[j * 3 + 2] = Math.sin(b) * Math.sin(a) * r - 10; on[j] = 0; }
        return (cache[key] = { kind: 'p', key: key, pos: pos, on: on, h: wh, n: n, P: [x0, y0, w, h], tex: tex, g: P.g || 1, fx: P.fx, sw: P.sw, t: P.t, a: P.a });
      });
    }
    function words(lines, id) {
      if (cache[id]) return Promise.resolve(cache[id]);
      var mc = document.createElement('canvas'), MW = 600, MH = Math.round(600 * BH / BW); mc.width = MW; mc.height = MH; var mx = mc.getContext('2d');
      var fs = 200, FF = 'px Fredoka, "Segoe UI", sans-serif'; mx.font = '700 ' + fs + FF;
      var wid = Math.max.apply(null, lines.map(function (l) { return mx.measureText(l).width; }));
      fs = Math.min(fs * (MW * 0.92) / wid, (MH * 0.8) / (lines.length * 1.05)); mx.font = '700 ' + fs + FF;
      mx.fillStyle = '#fff'; mx.textAlign = 'center'; mx.textBaseline = 'middle';
      var tot = lines.length * fs * 1.05; lines.forEach(function (l, k) { mx.fillText(l, MW / 2, MH / 2 - tot / 2 + fs * 1.05 * (k + 0.5)); });
      var md = mx.getImageData(0, 0, MW, MH).data; function inside(x, y) { var u = Math.floor((x + BW / 2) / BW * MW), v = Math.floor((BH / 2 - y) / BH * MH); if (u < 0 || v < 0 || u >= MW || v >= MH) return 0; return md[(v * MW + u) * 4 + 3] > 100 ? 1 : 0; }
      var lh = fs / MH * BH / 26, wh = lh * 0.95, pos = new Float32Array(N * 3), on = new Float32Array(N), col = new Float32Array(N * 3), n = 0, cA = hex3(pal[0]).map(function (v) { return v * 0.6 + 0.4; }), cB = hex3(pal[1]).map(function (v) { return v * 0.7 + 0.3; }), cW = hex3(pal[2] || '#ffffff');
      for (var L = 0; L < 800 && n < N; L++) {
        var y = BH / 2 - lh * (L + 0.5); if (y < -BH / 2) break; var x = -BW / 2 - rnd() * wh * 2, guard = 0;
        while (n < N && guard++ < 400) { var ww = aAsp.array[n] * wh; if (x > BW / 2) break; var cxw = x + ww / 2;
          if (inside(cxw, y) && (inside(x + ww * 0.15, y) || inside(x + ww * 0.85, y))) { pos[n * 3] = cxw; pos[n * 3 + 1] = y; pos[n * 3 + 2] = (rnd() - 0.5) * 0.25;
            var f = (y + BH / 2) / BH, m2 = rnd() < 0.12 ? cW : null; for (var c3 = 0; c3 < 3; c3++) col[n * 3 + c3] = m2 ? m2[c3] : cA[c3] * f + cB[c3] * (1 - f); on[n] = 1; n++; x += ww + wh * 0.08; }
          else x += wh * 0.35; }
      }
      for (var j = n; j < N; j++) { var a = rnd() * 6.283, b = Math.acos(rnd() * 2 - 1), r = 14 + rnd() * 6; pos[j * 3] = Math.sin(b) * Math.cos(a) * r; pos[j * 3 + 1] = Math.cos(b) * r; pos[j * 3 + 2] = Math.sin(b) * Math.sin(a) * r - 10; on[j] = 0; }
      var gc = document.createElement('canvas'); gc.width = MW; gc.height = MH; var gx = gc.getContext('2d'); gx.filter = 'blur(7px)'; gx.drawImage(mc, 0, 0); gx.filter = 'none'; gx.globalCompositeOperation = 'source-in';
      var gg = gx.createLinearGradient(0, 0, 0, MH); gg.addColorStop(0, pal[1]); gg.addColorStop(1, pal[0]); gx.fillStyle = gg; gx.fillRect(0, 0, MW, MH);
      var glow = new T.CanvasTexture(gc); glow.flipY = false;
      return Promise.resolve(cache[id] = { kind: 'w', glow: glow, key: id, pos: pos, on: on, col: col, h: wh, n: n, P: [0, 0, 0, 0], fx: [0, 0, 0, 0], sw: [], lines: lines });
    }
    function setSide(L, side) {
      var A = side === 'A', ap = A ? aA : aB, ac2 = A ? aCA : aCB;
      ap.array.set(L.pos); ap.needsUpdate = true;
      for (var i = 0; i < N; i++) { aOn.array[i * 2 + (A ? 0 : 1)] = L.on[i]; aSc.array[i * 2 + (A ? 0 : 1)] = L.h; aTex.array[i * 2 + (A ? 0 : 1)] = L.kind === 'p' ? 1 : 0; }
      if (L.col) { ac2.array.set(L.col); ac2.needsUpdate = true; }
      aOn.needsUpdate = aSc.needsUpdate = aTex.needsUpdate = true;
      U[A ? 'uPA' : 'uPB'].value.set(L.P[0], L.P[1], L.P[2], L.P[3]); U[A ? 'uFxA' : 'uFxB'].value.set(L.fx[0], L.fx[1], L.fx[2], L.fx[3]);
      var sw = U[A ? 'uSwA' : 'uSwB'].value; for (var k = 0; k < 3; k++) { var s = L.sw[k] || [0, 0, 0]; sw[k].set(s[0], s[1], s[2]); }
      U[A ? 'uTA' : 'uTB'].value = L.tex || blank; U[A ? 'uGA' : 'uGB'].value = L.g || 1;
      var ul = A ? ulA : ulB; ul.visible = true; ul.userData.g = L.kind === 'p' ? 1 : 1.7; ul.material.map = L.kind === 'p' ? L.tex : L.glow; ul.material.needsUpdate = true; ul.position.set(L.kind === 'p' ? L.P[0] + L.P[2] / 2 : 0, 0, 0); if (L.kind === 'p') ul.scale.set(L.P[2], L.P[3], 1); else ul.scale.set(BW, BH, 1);
    }
    /* ---- scenes ---- */
    var names = her && his ? [her, '& ' + his] : her ? [her] : null;
    var plan = o.scenes || (only ? ['starry', 'w:names', 'mona', 'wave', 'pearl', 'w:names', 'cafe', 'kiss'] : 0) || ['starry', 'w:love', 'mona', 'w:names', 'pearl', 'w:love', 'kiss', 'w:names'];
    var scenes = plan.filter(function (s) { return s !== 'w:names' || names; });
    function build(s) { if (s === 'w:love') { var p = phrase.split(' '); return words(p.length > 2 ? [p.slice(0, Math.ceil(p.length / 2)).join(' '), p.slice(Math.ceil(p.length / 2)).join(' ')] : [phrase], s); } if (s === 'w:names') return words(names, s); return painting(s); }
    var cur = -1, cur2 = null, busy = false, morphT = 1, sceneT = 0;
    function info(L) { return L.kind === 'p' ? { kind: 'painting', key: L.key, t: L.t, a: L.a, n: L.n } : { kind: 'words', key: L.key, lines: L.lines, n: L.n }; }
    function go(idx) {
      if (busy || dead) return; busy = true; idx = (idx + scenes.length) % scenes.length;
      return build(scenes[idx]).then(function (L) {
        if (dead) return; if (cur2) setSide(cur2, 'A'); else setSide(L, 'A');
        setSide(L, 'B'); U.uT.value = 0; morphT = cur2 ? 0 : 1; if (!cur2) U.uT.value = 1; cur = idx; cur2 = L; sceneT = 0; busy = false;
        o.onScene && o.onScene(info(L), idx, scenes.length);
        build(scenes[(idx + 1) % scenes.length]);
      }).catch(function () { busy = false; });
    }
    /* ---- camera + input ---- */
    var yaw = 0, pitch = 0, dist = 1, zoom = 1, panX = 0, panY = 0, last = 0, hold = 0, autoOn = o.auto !== false;
    function fit() { var r = cv.getBoundingClientRect(), w = Math.max(1, r.width), h = Math.max(1, r.height); R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
      var t = Math.tan(cam.fov * Math.PI / 360); dist = o.cover ? Math.min(BH * 0.93 / 2 / t, BW * 0.93 / 2 / t / cam.aspect) : Math.max((BH * 1.06) / 2 / t, (BW * 1.08) / 2 / t / cam.aspect); }
    var ro = window.ResizeObserver ? new ResizeObserver(fit) : null; if (ro) ro.observe(cv); else addEventListener('resize', fit); fit();
    var YM = o.cover ? 0.05 : 0.7, pts = {}, pinch = 0, downAt = 0, moved = 0;
    cv.style.touchAction = o.zoomable ? 'none' : 'pan-y';
    cv.addEventListener('pointerdown', function (e) { pts[e.pointerId] = [e.clientX, e.clientY]; downAt = Date.now(); moved = 0; hold = Date.now(); if (Object.keys(pts).length === 2) { var k = Object.keys(pts); pinch = Math.hypot(pts[k[0]][0] - pts[k[1]][0], pts[k[0]][1] - pts[k[1]][1]); } });
    cv.addEventListener('pointermove', function (e) { var p = pts[e.pointerId]; if (!p) return; var dx = e.clientX - p[0], dy = e.clientY - p[1]; p[0] = e.clientX; p[1] = e.clientY; moved += Math.abs(dx) + Math.abs(dy); hold = Date.now();
      var k = Object.keys(pts);
      if (k.length === 2 && (o.zoomable || o.pinch)) { var d = Math.hypot(pts[k[0]][0] - pts[k[1]][0], pts[k[0]][1] - pts[k[1]][1]); if (pinch) toward(zoom * d / pinch, (pts[k[0]][0] + pts[k[1]][0]) / 2, (pts[k[0]][1] + pts[k[1]][1]) / 2); pinch = d; if (o.pinch) cv.style.touchAction = zoom > 1.3 ? 'none' : 'pan-y'; return; }
      if (zoom > 1.3) { var s = 2 * Math.tan(cam.fov * Math.PI / 360) * dist / zoom / cv.clientHeight; panX -= dx * s; panY += dy * s; var lim = BW / 2; panX = Math.max(-lim, Math.min(lim, panX)); panY = Math.max(-BH / 2, Math.min(BH / 2, panY)); }
      else { yaw = Math.max(-YM, Math.min(YM, yaw + dx * 0.006)); if (o.zoomable) pitch = Math.max(-0.5, Math.min(0.5, pitch + dy * 0.004)); } });
    /* zoom so that the word under the fingers stays under the fingers */
    function toward(z, x, y) { z = Math.max(1, Math.min(10, z)); var r = cv.getBoundingClientRect(), vh = 2 * Math.tan(cam.fov * Math.PI / 360) * dist, ox = (x - r.left - r.width / 2) / r.height * vh, oy = -(y - r.top - r.height / 2) / r.height * vh, k = 1 / zoom - 1 / z; panX = Math.max(-BW / 2, Math.min(BW / 2, panX + ox * k)); panY = Math.max(-BH / 2, Math.min(BH / 2, panY + oy * k)); zoom = z; }
    var gl0 = null; function glide(z, x, y) { gl0 = [z, x, y]; }
    function up(e) { delete pts[e.pointerId]; pinch = 0; if (zoom > 1.3) hold = Date.now(); if (moved < 10 && Date.now() - downAt < 350) { var now = Date.now(); if (o.zoomable && now - (up.lt || 0) < 300) { glide(zoom > 1.5 ? 1 : 4.2, e.clientX, e.clientY); } else if (o.zoomable) { clearTimeout(up.st); up.st = setTimeout(tap, 300); } else tap(); if (o.zoomable && now - (up.lt || 0) < 300) clearTimeout(up.st); up.lt = now; } }
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', function (e) { delete pts[e.pointerId]; pinch = 0; });
    if (o.zoomable) cv.addEventListener('wheel', function (e) { e.preventDefault(); toward(zoom * (e.deltaY < 0 ? 1.12 : 0.9), e.clientX, e.clientY); }, { passive: false });
    var burst = 0, tapT = 0;
    function tap() { burst = 1; tapT = setTimeout(function () { go(cur + 1); }, 450); }
    /* ---- loop ---- */
    var vis = true; if (window.IntersectionObserver) { var io = new IntersectionObserver(function (es) { vis = es[0].isIntersecting; }); io.observe(cv); }
    var raf = 0;
    function frame(now) {
      raf = requestAnimationFrame(frame); if (!vis || document.hidden) { last = now; return; }
      var dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016; last = now; U.uTime.value += dt;
      if (U.uT.value < 1) { U.uT.value = Math.min(1, U.uT.value + dt / 3.2); }
      var k = Math.min(1, U.uT.value * 1.15); ulA.material.opacity = Math.min(1, UL * ulA.userData.g) * (1 - k) * (1 - k); ulB.material.opacity = Math.min(1, UL * ulB.userData.g) * k * k;
      burst *= Math.pow(0.08, dt); U.uBurst.value = burst;
      sceneT += dt; if (autoOn && zoom < 1.3 && sceneT > (cur2 && cur2.kind === 'w' ? 7 : 11) && Date.now() - hold > 5000 && U.uT.value >= 1) go(cur + 1);
      if (Date.now() - hold > 2500 && zoom < 1.3) { yaw += (Math.sin(U.uTime.value * 0.25) * (o.cover ? 0.04 : 0.2) - yaw) * Math.min(1, dt * 0.8); pitch += (Math.sin(U.uTime.value * 0.17) * (o.cover ? 0.015 : 0.06) - pitch) * Math.min(1, dt * 0.8); }
      if (gl0) { var nz = zoom + (gl0[0] - zoom) * Math.min(1, dt * 6); toward(nz, gl0[1], gl0[2]); if (Math.abs(gl0[0] - zoom) < 0.03) gl0 = null; }
      if (zoom < 1.05) { panX *= 0.9; panY *= 0.9; }
      var d = dist / zoom, tx = panX, ty = panY;
      cam.position.set(tx + Math.sin(yaw) * Math.cos(pitch) * d, ty + Math.sin(pitch) * d, Math.cos(yaw) * Math.cos(pitch) * d); cam.lookAt(tx, ty, 0);
      if (!o.cover) { ulA.lookAt(cam.position); ulB.lookAt(cam.position); }
      R.render(S, cam);
    }
    raf = requestAnimationFrame(frame);
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () { if (!dead) go(o.start || 0); });
    return {
      next: function () { go(cur + 1); }, prev: function () { go(cur - 1); }, goto: function (i) { go(i); }, count: scenes.length,
      zoom: function (z) { zoom = Math.max(1, Math.min(7, z)); if (zoom === 1) panX = panY = 0; }, getZoom: function () { return zoom; },
      auto: function (v) { autoOn = v; },
      stop: function () { dead = true; cancelAnimationFrame(raf); clearTimeout(tapT); if (ro) ro.disconnect(); if (io) io.disconnect(); g.dispose(); mat.dispose(); atlas.dispose(); R.dispose(); }
    };
  }
  /* a name that can be drawn hundreds of times: no emoji, first name only when it is long */
  function clean(n) { n = String(n || '').replace(/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu, '').replace(/\s+/g, ' ').trim(); if (n.length > 14 && n.indexOf(' ') > 1) n = n.split(' ')[0]; return /[\p{L}\p{N}]/u.test(n) ? n.slice(0, 22) : 'Kizuna'; }
  window.WORDART = { mount: mount, ART: ART, clean: clean };
})();
