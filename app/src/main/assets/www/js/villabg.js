/* Moonlit Villa: painted, gently animated backgrounds on a canvas. VBG.start(canvas) -> { set(name), kill() } */
(function () {
  var V = window.VBG = {};
  function rng(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function grad(x, y0, y1, stops) { var g = x.createLinearGradient(0, y0, 0, y1); stops.forEach(function (s, i) { g.addColorStop(s[0], s[1]); }); return g; }
  function glow(x, cx, cy, r, col, a) { var g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); x.globalAlpha = a == null ? 1 : a; x.fillStyle = g; x.fillRect(cx - r, cy - r, r * 2, r * 2); x.globalAlpha = 1; }
  function palm(x, bx, by, h, lean, col) {
    x.strokeStyle = col; x.fillStyle = col; x.lineCap = 'round';
    var tx = bx + lean * h * 0.5, ty = by - h;
    for (var i = 0; i < 12; i++) { var t0 = i / 12, t1 = (i + 1) / 12; var x0 = bx + lean * h * 0.5 * t0 * t0, y0 = by - h * t0, x1 = bx + lean * h * 0.5 * t1 * t1, y1 = by - h * t1; x.lineWidth = h * 0.06 * (1 - t0 * 0.45); x.beginPath(); x.moveTo(x0, y0); x.lineTo(x1, y1); x.stroke(); }
    for (var k = 0; k < 8; k++) {
      var a = -Math.PI / 2 + (k - 3.5) * 0.42 + lean * 0.3, L = h * (0.42 + (k % 2) * 0.1);
      var ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.55 + L * 0.35;
      var mx = tx + Math.cos(a) * L * 0.5, my = ty + Math.sin(a) * L * 0.5 - L * 0.12;
      x.beginPath(); x.moveTo(tx, ty); x.quadraticCurveTo(mx, my - h * 0.05, ex, ey); x.quadraticCurveTo(mx, my + h * 0.05, tx, ty); x.fill();
    }
  }
  function lights(x, W, y, sag, n, t, col, seed) {
    var r = rng(seed); x.strokeStyle = 'rgba(30,20,40,.55)'; x.lineWidth = 1.2;
    x.beginPath(); for (var i = 0; i <= 40; i++) { var u = i / 40, px = u * W, py = y + Math.sin(u * Math.PI * 2) * sag * 0.4 + sag * Math.sin(u * Math.PI); i ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke();
    for (i = 0; i < n; i++) { var u2 = (i + 0.5) / n, px2 = u2 * W, py2 = y + Math.sin(u2 * Math.PI * 2) * sag * 0.4 + sag * Math.sin(u2 * Math.PI) + 4; var tw = 0.7 + 0.3 * Math.sin(t * 2 + r() * 9); glow(x, px2, py2, 16, col, 0.5 * tw); x.fillStyle = '#fff8e0'; x.beginPath(); x.arc(px2, py2, 2.4, 0, 7); x.fill(); }
  }
  function sea(x, W, y0, y1, top, bot, t, shine) {
    x.fillStyle = grad(x, y0, y1, [[0, top], [1, bot]]); x.fillRect(0, y0, W, y1 - y0);
    x.strokeStyle = shine; for (var i = 0; i < 26; i++) { var yy = y0 + (y1 - y0) * Math.pow(i / 26, 1.6); x.globalAlpha = 0.18 + 0.3 * (i / 26); x.lineWidth = 1 + i / 12; x.beginPath(); var off = Math.sin(t * 0.8 + i) * 20; x.moveTo(W * 0.5 - 30 - i * 6 + off, yy); x.lineTo(W * 0.5 + 30 + i * 6 + off, yy); x.stroke(); } x.globalAlpha = 1;
  }
  function stars(x, W, H, n, t, seed) { var r = rng(seed); for (var i = 0; i < n; i++) { var sx = r() * W, sy = r() * H, tw = 0.4 + 0.6 * Math.abs(Math.sin(t * (0.5 + r()) + r() * 6)); x.globalAlpha = tw; x.fillStyle = '#fff'; x.fillRect(sx, sy, r() < 0.1 ? 2 : 1.2, r() < 0.1 ? 2 : 1.2); } x.globalAlpha = 1; }
  function villa(x, W, base, lit) {
    var c = 'rgba(250,240,240,1)';
    x.fillStyle = grad(x, base - 170, base, [[0, lit ? '#f6e8ee' : '#8a7aa8'], [1, lit ? '#e0c8d8' : '#4a3a6a']]);
    x.fillRect(W * 0.08, base - 120, W * 0.5, 120); x.fillRect(W * 0.45, base - 170, W * 0.42, 170);
    x.fillStyle = lit ? '#fff' : '#a898c8'; x.fillRect(W * 0.06, base - 126, W * 0.54, 8); x.fillRect(W * 0.43, base - 176, W * 0.46, 8);
    for (var i = 0; i < 4; i++) { glow(x, W * (0.16 + i * 0.11), base - 60, 40, 'rgba(255,190,120,.7)', 0.6); x.fillStyle = '#ffd89a'; x.fillRect(W * (0.13 + i * 0.11), base - 92, W * 0.07, 66); }
    for (i = 0; i < 3; i++) { x.fillStyle = '#ffcf8a'; x.fillRect(W * (0.5 + i * 0.12), base - 150, W * 0.08, 50); x.fillRect(W * (0.5 + i * 0.12), base - 80, W * 0.08, 64); }
    x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(W * 0.43, base - 106, W * 0.46, 4);
  }
  function pool(x, W, y, h, t) {
    x.fillStyle = grad(x, y, y + h, [[0, '#4ae0f0'], [1, '#1a8ab8']]);
    x.beginPath(); x.moveTo(W * 0.12, y); x.lineTo(W * 0.88, y); x.lineTo(W * 1.02, y + h); x.lineTo(-W * 0.02, y + h); x.fill();
    x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 1.5;
    for (var i = 0; i < 18; i++) { var yy = y + 6 + (i % 6) * h / 6, xx = W * (0.15 + ((i * 0.37 + t * 0.03) % 0.7)); x.beginPath(); x.moveTo(xx, yy); x.quadraticCurveTo(xx + 12, yy - 4 + Math.sin(t * 2 + i) * 3, xx + 26, yy); x.stroke(); }
    x.fillStyle = '#f4ece6'; x.fillRect(0, y - 6, W, 6);
  }
  var P = {
    villa: function (x, W, H, t) {
      x.fillStyle = grad(x, 0, H * 0.6, [[0, '#2a2a6a'], [0.45, '#c85a8a'], [0.8, '#ffa070'], [1, '#ffd0a0']]); x.fillRect(0, 0, W, H);
      glow(x, W * 0.7, H * 0.46, W * 0.6, 'rgba(255,170,120,.8)'); x.fillStyle = '#fff0d0'; x.beginPath(); x.arc(W * 0.7, H * 0.47, W * 0.07, 0, 7); x.fill();
      sea(x, W, H * 0.5, H * 0.6, '#c86a90', '#5a3a7a', t, '#ffd0b0');
      villa(x, W, H * 0.68, 1);
      x.fillStyle = grad(x, H * 0.68, H, [[0, '#e8c8b8'], [1, '#a07890']]); x.fillRect(0, H * 0.68, W, H * 0.32);
      pool(x, W, H * 0.74, H * 0.12, t);
      palm(x, W * 0.05, H * 0.8, H * 0.5, 0.5, '#2a1530'); palm(x, W * 0.97, H * 0.82, H * 0.46, -0.6, '#2a1530');
      lights(x, W, H * 0.12, H * 0.06, 14, t, 'rgba(255,200,140,1)', 3);
    },
    pool: function (x, W, H, t) {
      x.fillStyle = grad(x, 0, H * 0.55, [[0, '#4a9ae8'], [0.7, '#a8d8f8'], [1, '#fff0e0']]); x.fillRect(0, 0, W, H);
      glow(x, W * 0.85, H * 0.1, W * 0.5, 'rgba(255,250,220,.9)');
      sea(x, W, H * 0.45, H * 0.54, '#5ac0e8', '#2a7ab8', t, '#ffffff');
      villa(x, W, H * 0.62, 1);
      x.fillStyle = grad(x, H * 0.62, H, [[0, '#f8ece2'], [1, '#d8c0b8']]); x.fillRect(0, H * 0.62, W, H * 0.38);
      pool(x, W, H * 0.68, H * 0.2, t);
      x.fillStyle = '#ff7a9a'; x.fillRect(W * 0.04, H * 0.9, W * 0.26, 12); x.fillStyle = '#fff'; x.fillRect(W * 0.7, H * 0.9, W * 0.26, 12);
      palm(x, W * 0.08, H * 0.66, H * 0.46, 0.5, '#2a5a3a'); palm(x, W * 0.94, H * 0.66, H * 0.5, -0.5, '#245030');
    },
    beach: function (x, W, H, t) {
      x.fillStyle = grad(x, 0, H * 0.55, [[0, '#3a2a7a'], [0.35, '#e85a8a'], [0.75, '#ffa060'], [1, '#ffe0a0']]); x.fillRect(0, 0, W, H);
      glow(x, W * 0.4, H * 0.52, W * 0.7, 'rgba(255,160,100,.9)'); x.fillStyle = '#fff2c8'; x.beginPath(); x.arc(W * 0.4, H * 0.53, W * 0.1, Math.PI, 0); x.fill();
      sea(x, W, H * 0.53, H * 0.7, '#e07890', '#4a3a8a', t, '#ffe0b0');
      x.fillStyle = grad(x, H * 0.68, H, [[0, '#f0c0a0'], [1, '#c08880']]); x.beginPath(); x.moveTo(0, H * 0.72); for (var i = 0; i <= 20; i++) x.lineTo(W * i / 20, H * 0.7 + Math.sin(i * 0.9 + t) * 3); x.lineTo(W, H); x.lineTo(0, H); x.fill();
      x.strokeStyle = 'rgba(255,255,255,.7)'; x.lineWidth = 2; x.beginPath(); for (i = 0; i <= 20; i++) x.lineTo(W * i / 20, H * 0.705 + Math.sin(i * 0.9 + t) * 3); x.stroke();
      palm(x, W * 0.92, H * 0.78, H * 0.6, -0.7, '#2a1530'); palm(x, W * 0.02, H * 0.74, H * 0.38, 0.6, '#2a1530');
      for (i = 0; i < 6; i++) { glow(x, W * (0.1 + i * 0.16), H * 0.86, 28, 'rgba(255,200,120,.9)', 0.7 + 0.3 * Math.sin(t * 3 + i)); x.fillStyle = '#ffe0a0'; x.fillRect(W * (0.1 + i * 0.16) - 3, H * 0.86 - 6, 6, 10); }
    },
    firepit: function (x, W, H, t) {
      x.fillStyle = grad(x, 0, H, [[0, '#0a0a2a'], [0.5, '#2a1a4a'], [1, '#1a0a1a']]); x.fillRect(0, 0, W, H);
      stars(x, W, H * 0.4, 90, t, 7); sea(x, W, H * 0.4, H * 0.48, '#2a2a5a', '#14143a', t, '#8a8ad8');
      palm(x, W * 0.1, H * 0.6, H * 0.45, 0.4, '#06040e'); palm(x, W * 0.9, H * 0.62, H * 0.5, -0.4, '#06040e');
      x.fillStyle = '#2a1a2a'; x.fillRect(0, H * 0.58, W, H);
      glow(x, W * 0.5, H * 0.82, W * 0.9, 'rgba(255,120,50,.55)');
      x.fillStyle = '#6a3a4a'; x.beginPath(); x.ellipse(W * 0.5, H * 0.75, W * 0.58, H * 0.1, 0, Math.PI, 0); x.fill();
      x.fillStyle = '#e86a8a'; for (var i = 0; i < 7; i++) { x.beginPath(); x.ellipse(W * (0.1 + i * 0.13), H * 0.7 + Math.abs(i - 3) * 6, W * 0.06, H * 0.02, 0, 0, 7); x.fill(); }
      x.fillStyle = '#3a2a2a'; x.beginPath(); x.ellipse(W * 0.5, H * 0.88, W * 0.18, H * 0.03, 0, 0, 7); x.fill();
      for (i = 0; i < 9; i++) { var fh = H * (0.06 + 0.04 * Math.abs(Math.sin(t * 5 + i * 1.7))), fx = W * (0.4 + i * 0.025); x.fillStyle = i % 2 ? '#ffb040' : '#ff6a2a'; x.beginPath(); x.moveTo(fx - 8, H * 0.88); x.quadraticCurveTo(fx + Math.sin(t * 6 + i) * 6, H * 0.88 - fh * 1.2, fx + 8, H * 0.88); x.fill(); }
      glow(x, W * 0.5, H * 0.84, 80, 'rgba(255,220,120,.8)');
      lights(x, W, H * 0.08, H * 0.05, 12, t, 'rgba(255,170,220,1)', 5);
    },
    kitchen: function (x, W, H, t) {
      x.fillStyle = grad(x, 0, H, [[0, '#f8e8ee'], [1, '#e0c8d4']]); x.fillRect(0, 0, W, H);
      x.fillStyle = '#7ad0e0'; x.fillRect(W * 0.1, H * 0.12, W * 0.8, H * 0.28); x.fillStyle = grad(x, H * 0.12, H * 0.4, [[0, '#7ac8f8'], [1, '#c8f0ff']]); x.fillRect(W * 0.12, H * 0.13, W * 0.76, H * 0.26);
      sea(x, W, H * 0.3, H * 0.39, '#4ab0e0', '#2a8ac0', t, '#fff'); x.clearRect(0, 0, 0, 0);
      x.fillStyle = '#f8e8ee'; x.fillRect(0, H * 0.3, W * 0.12, H * 0.1); x.fillRect(W * 0.88, H * 0.3, W * 0.12, H * 0.1);
      x.fillStyle = '#fff'; x.fillRect(W * 0.49, H * 0.12, W * 0.02, H * 0.28);
      x.font = 'italic 700 ' + Math.round(W * 0.09) + 'px Georgia, serif'; x.textAlign = 'center';
      x.shadowColor = '#ff4a9a'; x.shadowBlur = 20 + 6 * Math.sin(t * 3); x.fillStyle = '#ffd0e8'; x.fillText('Moonlit', W * 0.5, H * 0.08); x.shadowBlur = 0;
      for (var i = 0; i < 3; i++) { var lx = W * (0.25 + i * 0.25); x.strokeStyle = '#3a2a3a'; x.beginPath(); x.moveTo(lx, 0); x.lineTo(lx, H * 0.47); x.stroke(); glow(x, lx, H * 0.5, 60, 'rgba(255,210,150,.9)', 0.8); x.fillStyle = '#e8b860'; x.beginPath(); x.arc(lx, H * 0.48, 14, Math.PI, 0); x.fill(); }
      x.fillStyle = '#fff'; x.fillRect(0, H * 0.66, W, H * 0.06); x.fillStyle = '#d8a8c0'; x.fillRect(0, H * 0.72, W, H * 0.28);
      x.fillStyle = '#ff8ab0'; for (i = 0; i < 4; i++) { x.beginPath(); x.arc(W * (0.12 + i * 0.25), H * 0.64, 12, 0, 7); x.fill(); }
    },
    terrace: function (x, W, H, t) {
      x.fillStyle = grad(x, 0, H * 0.6, [[0, '#1a2a6a'], [0.4, '#8a4a9a'], [0.8, '#ff8a7a'], [1, '#ffc090']]); x.fillRect(0, 0, W, H);
      stars(x, W, H * 0.25, 40, t, 9); glow(x, W * 0.25, H * 0.5, W * 0.5, 'rgba(255,150,110,.7)');
      sea(x, W, H * 0.52, H * 0.66, '#b06a9a', '#3a2a6a', t, '#ffc0b0');
      x.fillStyle = '#5a3a3a'; x.fillRect(0, H * 0.66, W, H * 0.34);
      x.strokeStyle = '#3a2424'; x.lineWidth = 2; for (var i = 0; i < 12; i++) { x.beginPath(); x.moveTo(W * i / 11, H * 0.66); x.lineTo(W * (i / 11 - 0.5) * 2.2 + W * 0.5, H); x.stroke(); }
      x.strokeStyle = 'rgba(255,255,255,.7)'; x.lineWidth = 3; x.beginPath(); x.moveTo(0, H * 0.62); x.lineTo(W, H * 0.62); x.stroke();
      for (i = 0; i < 9; i++) { x.beginPath(); x.moveTo(W * i / 8, H * 0.62); x.lineTo(W * i / 8, H * 0.66); x.stroke(); }
      for (i = 0; i < 4; i++) { var lx = W * (0.1 + i * 0.27), ly = H * 0.58; glow(x, lx, ly, 34, 'rgba(255,190,110,1)', 0.7 + 0.3 * Math.sin(t * 2.5 + i)); x.fillStyle = '#ffcf80'; x.fillRect(lx - 6, ly - 10, 12, 16); }
      lights(x, W, H * 0.05, H * 0.08, 16, t, 'rgba(255,220,160,1)', 11);
    },
    roof: function (x, W, H, t) {
      x.fillStyle = grad(x, 0, H, [[0, '#04041a'], [0.6, '#1a1a4a'], [1, '#2a1a3a']]); x.fillRect(0, 0, W, H);
      stars(x, W, H * 0.7, 220, t, 13);
      glow(x, W * 0.78, H * 0.14, W * 0.35, 'rgba(200,210,255,.5)'); x.fillStyle = '#f0f2ff'; x.beginPath(); x.arc(W * 0.78, H * 0.14, W * 0.08, 0, 7); x.fill(); x.fillStyle = 'rgba(170,180,220,.35)'; x.beginPath(); x.arc(W * 0.76, H * 0.13, W * 0.02, 0, 7); x.arc(W * 0.81, H * 0.16, W * 0.012, 0, 7); x.fill();
      var sx = (t * 0.12 % 1.6) - 0.3; if (sx < 1) { x.strokeStyle = 'rgba(255,255,255,.8)'; x.lineWidth = 2; x.beginPath(); x.moveTo(W * sx, H * 0.1); x.lineTo(W * (sx - 0.12), H * 0.16); x.stroke(); }
      x.fillStyle = '#1a1430'; x.fillRect(0, H * 0.7, W, H * 0.3);
      x.fillStyle = '#e8d0f0'; x.beginPath(); x.ellipse(W * 0.5, H * 0.86, W * 0.42, H * 0.06, 0, 0, 7); x.fill(); x.fillStyle = '#c8a8e0'; x.beginPath(); x.ellipse(W * 0.5, H * 0.87, W * 0.36, H * 0.04, 0, 0, 7); x.fill();
      for (var i = 0; i < 20; i++) { var a = i / 20 * Math.PI * 2, lx = W * 0.5 + Math.cos(a) * W * 0.46, ly = H * 0.86 + Math.sin(a) * H * 0.07; glow(x, lx, ly, 14, 'rgba(255,220,150,1)', 0.5 + 0.4 * Math.sin(t * 3 + i)); }
    },
    bedroom: function (x, W, H, t) {
      x.fillStyle = grad(x, 0, H, [[0, '#2a1a3a'], [1, '#4a2a4a']]); x.fillRect(0, 0, W, H);
      x.font = '700 ' + Math.round(W * 0.28) + 'px sans-serif'; x.textAlign = 'center'; x.shadowColor = '#ff3a8a'; x.shadowBlur = 30 + 10 * Math.sin(t * 2); x.fillStyle = '#ff9ac8'; x.fillText('♥', W * 0.5, H * 0.28); x.shadowBlur = 0;
      for (var i = 0; i < 3; i++) { var bx = W * (0.04 + i * 0.33); x.fillStyle = '#fff'; x.fillRect(bx, H * 0.6, W * 0.28, H * 0.06); x.fillStyle = '#ff7ab0'; x.fillRect(bx, H * 0.64, W * 0.28, H * 0.12); x.fillStyle = '#ffd0e4'; x.fillRect(bx + 8, H * 0.57, W * 0.1, H * 0.04); x.fillRect(bx + W * 0.15, H * 0.57, W * 0.1, H * 0.04); }
      x.fillStyle = '#1a0e1e'; x.fillRect(0, H * 0.76, W, H * 0.24);
      lights(x, W, H * 0.4, H * 0.04, 14, t, 'rgba(255,160,210,1)', 17);
    },
    stage: function (x, W, H, t) {
      x.fillStyle = grad(x, 0, H, [[0, '#ff7ab0'], [0.5, '#ffb07a'], [1, '#ffe0a0']]); x.fillRect(0, 0, W, H);
      for (var i = 0; i < 12; i++) { x.fillStyle = 'rgba(255,255,255,' + (0.08 + 0.05 * Math.sin(t + i)) + ')'; x.beginPath(); x.moveTo(W * 0.5, H * 0.1); x.lineTo(W * (i / 11) - 30, H); x.lineTo(W * (i / 11) + 30, H); x.fill(); }
      x.fillStyle = '#fff'; x.fillRect(0, H * 0.74, W, H * 0.26); x.fillStyle = '#ff4a8a'; x.fillRect(0, H * 0.74, W, 8);
      x.font = '700 ' + Math.round(W * 0.34) + 'px sans-serif'; x.textAlign = 'center'; x.fillStyle = '#ff3a7a'; x.shadowColor = '#fff'; x.shadowBlur = 18; x.fillText('♥', W * 0.5, H * 0.34); x.shadowBlur = 0;
    }
  };
  V.names = Object.keys(P);
  V.start = function (cv) {
    var x = cv.getContext('2d'), cur = 'villa', alive = true, last = 0, fade = 1, prev = null, prevCv = document.createElement('canvas');
    function size() { var d = Math.min(2, devicePixelRatio || 1); cv.width = cv.clientWidth * d; cv.height = cv.clientHeight * d; prevCv.width = cv.width; prevCv.height = cv.height; }
    size(); addEventListener('resize', size);
    var motes = []; for (var i = 0; i < 26; i++) motes.push({ x: Math.random(), y: Math.random(), s: Math.random() * 2 + 1, v: Math.random() * 0.02 + 0.01 });
    function frame(ms) {
      if (!alive) return; requestAnimationFrame(frame);
      if (ms - last < 40) return; last = ms; var t = ms / 1000, W = cv.width, H = cv.height;
      x.save(); P[cur](x, W, H, t); x.restore();
      motes.forEach(function (m) { m.y -= m.v * 0.04; if (m.y < 0) { m.y = 1; m.x = Math.random(); } x.globalAlpha = 0.35 + 0.3 * Math.sin(t + m.x * 9); x.fillStyle = '#fff6e0'; x.beginPath(); x.arc(m.x * W + Math.sin(t * 0.5 + m.y * 6) * 10, m.y * H, m.s * (W / 400), 0, 7); x.fill(); });
      x.globalAlpha = 1;
      if (fade < 1) { x.globalAlpha = 1 - fade; x.drawImage(prevCv, 0, 0); x.globalAlpha = 1; fade = Math.min(1, fade + 0.08); }
    }
    requestAnimationFrame(frame);
    return {
      set: function (n) { if (!P[n] || n === cur) return; var px = prevCv.getContext('2d'); px.clearRect(0, 0, prevCv.width, prevCv.height); px.drawImage(cv, 0, 0); cur = n; fade = 0; },
      kill: function () { alive = false; removeEventListener('resize', size); }
    };
  };
})();
