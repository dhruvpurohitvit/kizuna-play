/* Living Paintings: public-domain masterpieces brought gently to life with a WebGL shader
   (swirling skies, rippling water, swaying grass, drifting cloud, twinkling stars, gold shimmer)
   plus a particle layer (snow, rain, petals, fireflies). */
(function () {
  var L = window.LIVING = {};
  /* fx: swirl/ripple/sway/drift: [y0, y1, strength] in picture space (0 = top). tw = twinkle, sh = gold shimmer. pt = particles */
  L.LIST = [
    { id: 'p256', t: 'The Starry Night', a: 'Vincent van Gogh', swirl: [0, 0.62, 1], tw: 1, pt: 'fire' },
    { id: 'p289', t: 'Starry Night Over the Rhône', a: 'Vincent van Gogh', ripple: [0.5, 1, 1.2], tw: 1 },
    { id: 'p258', t: 'Café Terrace at Night', a: 'Vincent van Gogh', tw: 1, pt: 'fire' },
    { id: 'p376', t: 'The Great Wave off Kanagawa', a: 'Katsushika Hokusai', ripple: [0.15, 1, 1.4], drift: [0, 0.25, 0.6] },
    { id: 'p383', t: 'Plum Park in Kameido', a: 'Utagawa Hiroshige', sway: [0, 1, 0.5], pt: 'petals' },
    { id: 'p396', t: 'Red and White Plum Blossoms', a: 'Ogata Kōrin', ripple: [0.1, 1, 1.6], pt: 'petals' },
    { id: 'p381', t: 'Tiger in the Snow', a: 'Katsushika Hokusai', pt: 'snow' },
    { id: 'p382', t: 'Sudden Shower over Shin-Ōhashi Bridge', a: 'Utagawa Hiroshige', ripple: [0.6, 1, 1], pt: 'rain' },
    { id: 'p213', t: 'Impression, Sunrise', a: 'Claude Monet', ripple: [0.45, 1, 1.4], drift: [0, 0.45, 0.6], tw: 0.5 },
    { id: 'p265', t: 'Irises', a: 'Vincent van Gogh', sway: [0, 1, 1.1] },
    { id: 'p290', t: 'Wheatfield with Cypresses', a: 'Vincent van Gogh', swirl: [0, 0.45, 0.6], sway: [0.45, 1, 0.9] },
    { id: 'p142', t: 'Wanderer above the Sea of Fog', a: 'Caspar David Friedrich', drift: [0.3, 1, 1.2] },
    { id: 'p145', t: 'Two Men Contemplating the Moon', a: 'Caspar David Friedrich', tw: 1, pt: 'fire' },
    { id: 'p134', t: 'The Fighting Temeraire', a: 'J. M. W. Turner', drift: [0, 0.55, 0.8], ripple: [0.62, 1, 1] },
    { id: 'p193', sad: 1, t: 'Ophelia', a: 'John Everett Millais', ripple: [0.35, 1, 0.8], sway: [0, 0.35, 0.5], pt: 'petals' },
    { id: 'p297', t: 'The Kiss', a: 'Gustav Klimt', sh: 1, pt: 'gold', rom: 1 }
  ];
  var VS = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;v.y=1.-v.y;gl_Position=vec4(p,0.,1.);}';
  var FS = [
    'precision mediump float;varying vec2 v;uniform sampler2D tx;uniform float t;uniform vec4 crop;',
    'uniform vec3 sw,rp,sy,dr;uniform float tw,sh;',
    'float m(vec3 r,float y){return r.z*smoothstep(r.x,r.x+.06,y)*(1.-smoothstep(r.y-.06,r.y,y));}',
    'float h(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}',
    'void main(){vec2 u=crop.xy+v*crop.zw;',
    ' float a=m(sw,u.y);if(a>0.){vec2 c=u*vec2(7.,5.);u+=a*.006*vec2(sin(c.y+t*.9)+sin(c.x*1.7-t*.6),cos(c.x+t*.7)+cos(c.y*1.3+t*.5));}',
    ' a=m(rp,u.y);if(a>0.){u.x+=a*.0025*sin(u.y*95.+t*2.2);u.y+=a*.0018*sin(u.x*45.+t*1.4);}',
    ' a=m(sy,u.y);if(a>0.){u.x+=a*.006*sin(t*1.3+u.x*9.)*(1.-u.y+.3);}',
    ' a=m(dr,u.y);if(a>0.){u.x+=a*.012*sin(t*.25+u.y*4.);u.y+=a*.004*sin(t*.31+u.x*5.);}',
    ' vec4 col=texture2D(tx,clamp(u,.001,.999));',
    ' float l=dot(col.rgb,vec3(.3,.59,.11));',
    ' if(tw>0.){float k=h(floor(u*260.));col.rgb*=1.+tw*smoothstep(.62,.9,l)*.32*sin(t*(2.+k*3.)+k*40.);}',
    ' if(sh>0.){float b=sin((u.x+u.y)*6.-t*1.1);col.rgb+=sh*smoothstep(.55,.95,b)*smoothstep(.45,.8,l)*vec3(.35,.25,.05);}',
    ' gl_FragColor=vec4(col.rgb,1.);}'
  ].join('\n');

  L.mount = function (canvas, item, base, opts) {
    opts = opts || {};
    var gl = canvas.getContext('webgl', { premultipliedAlpha: false, antialias: false }); if (!gl) return null;
    function sh(tp, src) { var s = gl.createShader(tp); gl.shaderSource(s, src); gl.compileShader(s); return s; }
    var pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
    var bf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var lp = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 0, 0);
    var U = {}; ['tx', 't', 'crop', 'sw', 'rp', 'sy', 'dr', 'tw', 'sh'].forEach(function (k) { U[k] = gl.getUniformLocation(pr, k); });
    var tex = gl.createTexture(), img = new Image(), ready = false, alive = true, t0 = performance.now(), pc = null;
    function v3(r) { return r ? r : [0, 0, 0]; }
    gl.uniform3fv(U.sw, v3(item.swirl)); gl.uniform3fv(U.rp, v3(item.ripple)); gl.uniform3fv(U.sy, v3(item.sway)); gl.uniform3fv(U.dr, v3(item.drift));
    gl.uniform1f(U.tw, item.tw || 0); gl.uniform1f(U.sh, item.sh || 0);
    img.onload = function () {
      gl.bindTexture(gl.TEXTURE_2D, tex); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      ready = true; size(); if (opts.onload) opts.onload();
    };
    img.src = (base || '') + 'art/' + item.id + '.jpg';
    /* particles on a 2D canvas laid over the painting */
    if (item.pt) { pc = document.createElement('canvas'); pc.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none'; canvas.parentNode.appendChild(pc); }
    var P = [];
    function size() {
      var dpr = Math.min(2, window.devicePixelRatio || 1), w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); gl.viewport(0, 0, canvas.width, canvas.height);
      if (ready) { /* cover-fit crop */
        var ia = img.width / img.height, ca = w / h, cw = 1, ch = 1;
        if (opts.contain) { cw = 1; ch = 1; } else if (ia > ca) cw = ca / ia; else ch = ia / ca;
        gl.uniform4f(U.crop, (1 - cw) / 2, (1 - ch) / 2, cw, ch);
      }
      if (pc) { pc.width = Math.round(w * dpr); pc.height = Math.round(h * dpr); P = []; var n = { snow: 90, rain: 120, petals: 34, fire: 26, gold: 40 }[item.pt] || 30; for (var i = 0; i < n; i++) P.push(np(true)); }
    }
    function np(any) { var W = pc.width, H = pc.height; return { x: Math.random() * W, y: any ? Math.random() * H : -20, s: 0.5 + Math.random(), r: Math.random() * 6.28, ph: Math.random() * 6.28 }; }
    var PC = { cherry: '#ffc4d6' };
    function parts(dt, t) {
      var x = pc.getContext('2d'), W = pc.width, H = pc.height, k = W / 400; x.clearRect(0, 0, W, H);
      P.forEach(function (p, i) {
        switch (item.pt) {
          case 'snow': p.y += (18 + p.s * 22) * k * dt; p.x += Math.sin(t + p.ph) * 8 * k * dt; x.fillStyle = 'rgba(255,255,255,.85)'; x.beginPath(); x.arc(p.x, p.y, p.s * 1.8 * k, 0, 7); x.fill(); break;
          case 'rain': p.y += (300 + p.s * 200) * k * dt; p.x -= 40 * k * dt; x.strokeStyle = 'rgba(220,230,255,.35)'; x.lineWidth = k; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(p.x + 3 * k, p.y - 14 * k * p.s); x.stroke(); break;
          case 'petals': p.y += (20 + p.s * 18) * k * dt; p.x += Math.sin(t * 0.8 + p.ph) * 22 * k * dt; p.r += dt * 1.5;
            x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.scale(1, 0.55 + 0.45 * Math.sin(t * 2 + p.ph)); x.fillStyle = i % 3 ? 'rgba(255,196,214,.9)' : 'rgba(255,255,255,.9)'; x.beginPath(); x.ellipse(0, 0, 5 * k * p.s, 3 * k * p.s, 0, 0, 7); x.fill(); x.restore(); break;
          case 'fire': p.y -= 6 * k * dt; p.x += Math.sin(t * 0.6 + p.ph) * 10 * k * dt; var a = 0.35 + 0.35 * Math.sin(t * 2 + p.ph); x.fillStyle = 'rgba(255,236,150,' + a + ')'; x.shadowColor = '#ffe27a'; x.shadowBlur = 8 * k; x.beginPath(); x.arc(p.x, p.y, 1.6 * k * p.s, 0, 7); x.fill(); x.shadowBlur = 0; if (p.y < 0) p.y = H; break;
          case 'gold': p.y -= 10 * k * dt * p.s; var g = 0.3 + 0.5 * Math.abs(Math.sin(t * 1.5 + p.ph)); x.fillStyle = 'rgba(255,214,90,' + g + ')'; x.fillRect(p.x, p.y, 2.2 * k * p.s, 2.2 * k * p.s); if (p.y < 0) p.y = H; break;
        }
        if (p.y > H + 20 || p.x < -30 || p.x > W + 30) { var q = np(false); if (item.pt === 'rain') q.x = Math.random() * W * 1.2; P[i] = q; }
      });
    }
    var last = performance.now();
    function frame(now) {
      if (!alive) return; requestAnimationFrame(frame);
      if (document.hidden || !ready) return;
      var r = canvas.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) { last = now; return; }
      if (canvas.width !== Math.round(canvas.clientWidth * Math.min(2, window.devicePixelRatio || 1))) size();
      var dt = Math.min(0.05, (now - last) / 1000), t = (now - t0) / 1000; last = now;
      gl.uniform1f(U.t, t); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (pc) parts(dt, t);
    }
    window.addEventListener('resize', size); requestAnimationFrame(frame);
    return { stop: function () { alive = false; if (pc) pc.remove(); var e = gl.getExtension('WEBGL_lose_context'); if (e) e.loseContext(); }, item: item };
  };
  L.today = function (romantic) { var d = Math.floor(Date.now() / 864e5), A = L.LIST.filter(function (x) { return !x.sad && (romantic || !x.rom); }); return A[(d * 7) % A.length]; };
})();
