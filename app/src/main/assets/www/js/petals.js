/* Petal art: petals of their flower drift, then gather into a phrase (or a flower when there are no words).
   Tap to scatter them; they bloom back. Fake depth with scale + tilt keeps it light on phones. */
(function () {
  var P = window.PETALS = {};
  P.mount = function (cv, o) {
    o = o || {}; var x = cv.getContext('2d'), dpr = Math.min(2, window.devicePixelRatio || 1), W = 0, H = 0, pts = [], ps = [], alive = true, mode = 0, t0 = performance.now(), last = t0, cycle = 0;
    var col = o.petal || '#ffc4d6', mid = o.center || '#ff7090', N = o.count || (o.text ? 1500 : 900), spr = null;
    function targets() {
      var res = [];
      if (o.text) {
        var c = document.createElement('canvas'), w = 400, h = 200, g = c.getContext('2d'); c.width = w; c.height = h;
        var lines = wrap(o.text); g.font = '600 100px Fredoka, "Arial Rounded MT Bold", sans-serif';
        var mw = Math.max.apply(null, lines.map(function (l) { return g.measureText(l).width; })), fs = Math.min(100 * 380 / mw, 175 / lines.length / 1.05);
        g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '600 ' + fs + 'px Fredoka, "Arial Rounded MT Bold", sans-serif';
        lines.forEach(function (l, i) { g.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * fs * 1.05); });
        var d = g.getImageData(0, 0, w, h).data;
        for (var yy = 0; yy < h; yy += 2) for (var xx = 0; xx < w; xx += 2) if (d[(yy * w + xx) * 4 + 3] > 128) res.push([xx / w, yy / h]);
      } else {
        for (var i = 0; i < N; i++) { var a = Math.random() * 6.283, k = 5, r = Math.abs(Math.cos(k / 2 * a)) * (0.35 + Math.random() * 0.65) * 0.42; res.push([0.5 + Math.cos(a) * r * 0.6, 0.5 + Math.sin(a) * r]); }
      }
      for (var j = res.length - 1; j > 0; j--) { var q = Math.floor(Math.random() * (j + 1)), tmp = res[j]; res[j] = res[q]; res[q] = tmp; }
      return res.slice(0, N);
    }
    function wrap(s) { var w = s.split(' '); if (s.length <= 9 || w.length < 2) return [s]; var half = Math.ceil(w.length / 2); return [w.slice(0, half).join(' '), w.slice(half).join(' ')]; }
    function size() {
      W = cv.clientWidth; H = cv.clientHeight; if (!W || !H) return; cv.width = W * dpr; cv.height = H * dpr;
      pts = targets(); var box = Math.min(W * 0.94, H * 1.8);
      ps = pts.map(function (p, i) { var old = ps[i]; return { tx: (W - box) / 2 + p[0] * box, ty: H / 2 + (p[1] - 0.5) * box / 2, x: old ? old.x : Math.random() * W, y: old ? old.y : -Math.random() * H, z: 0.6 + Math.random() * 0.8, r: Math.random() * 6.28, sp: 0.6 + Math.random() * 0.8, ph: Math.random() * 6.28, vx: 0, vy: 0 }; }); ps.sort(function (a, b) { return a.z - b.z; });
    }
    /* one pre-drawn petal sprite, stamped with rotation and scale: fast enough for 900 petals */
    function sprite() {
      var c = document.createElement('canvas'), s = 24; c.width = s * 2; c.height = s * 2; var g = c.getContext('2d'); g.translate(s, s);
      var gr = g.createRadialGradient(-s * 0.4, 0, 0, 0, 0, s * 1.3); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.35, col); gr.addColorStop(1, mid);
      g.fillStyle = gr; g.beginPath(); g.moveTo(-s, 0); g.quadraticCurveTo(-s * 0.2, -s * 0.9, s, 0); g.quadraticCurveTo(-s * 0.2, s * 0.9, -s, 0); g.fill(); return c;
    }
    function petal(p, t) {
      if (!spr) spr = sprite();
      var s = (o.small ? 2.4 : (o.text ? 2.9 : 3.4)) * p.z * (W / 360), tilt = 0.45 + 0.55 * Math.abs(Math.sin(t * 1.3 * p.sp + p.ph)), a = p.r + Math.sin(t * p.sp + p.ph) * 0.6, ca = Math.cos(a), sa = Math.sin(a), k = s / 24;
      x.globalAlpha = 0.55 + 0.45 * (p.z - 0.6) / 0.8;
      x.setTransform(dpr * ca * k, dpr * sa * k, -dpr * sa * k * tilt, dpr * ca * k * tilt, dpr * p.x, dpr * p.y);
      x.drawImage(spr, -24, -24);
    }
    function frame(now) {
      if (!alive) return; requestAnimationFrame(frame);
      var r = cv.getBoundingClientRect(); if (document.hidden || r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) { last = now; return; }
      if (cv.width !== Math.round(cv.clientWidth * dpr)) size();
      var dt = Math.min(0.05, (now - last) / 1000), t = (now - t0) / 1000; last = now; cycle += dt;
      if (mode === 0 && cycle > (o.hold || 11)) { mode = 1; cycle = 0; ps.forEach(function (p) { p.vx = (Math.random() - 0.5) * 140; p.vy = -40 - Math.random() * 90; }); }
      if (mode === 1 && cycle > 3.2) { mode = 0; cycle = 0; }
      x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, cv.width, cv.height);
      ps.forEach(function (p) {
        if (mode === 0) { var k = Math.min(1, dt * (1.6 + p.sp)); p.x += (p.tx + Math.sin(t * 1.1 + p.ph) * 1.1 - p.x) * k; p.y += (p.ty + Math.cos(t * 0.9 + p.ph) * 1.1 - p.y) * k; }
        else { p.vy += 30 * dt; p.vx *= 0.99; p.x += (p.vx + Math.sin(t + p.ph) * 30) * dt; p.y += p.vy * dt; }
        petal(p, t);
      });
      x.globalAlpha = 1;
    }
    cv.addEventListener('click', function () { if (mode === 0) { cycle = 99; } });
    window.addEventListener('resize', size); size(); requestAnimationFrame(frame);
    return { stop: function () { alive = false; } };
  };
})();
