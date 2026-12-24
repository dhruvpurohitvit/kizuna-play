/* MD: drawing kit for Manga Studio — original characters, scenes, bubbles, marks, tones.
   Everything is drawn with canvas paths: no outside art. */
(function () {
  'use strict';
  var MD = window.MD = {};
  var INK = '#1d1a22';

  /* ---------------- characters ---------------- */
  MD.HAIR = ['bob', 'long', 'spiky', 'pony', 'twin', 'short', 'wavy', 'bun'];
  MD.HAIRC = ['#2a2230', '#5a3a28', '#a8642e', '#e8c26a', '#f2a3c0', '#7fa8e8', '#c9c9d6', '#b0345a', '#6b4fa0', '#3f7a5c'];
  MD.SKIN = ['#ffe3cf', '#f6cfae', '#e3ad84', '#c68a5e', '#8e5a3a', '#5e3b26'];
  MD.EYES = ['#5a3a28', '#3a6ad0', '#3f8a5a', '#9a4ad0', '#d04a6a', '#c08a20', '#222'];
  MD.OUTFIT = ['#3a4a8a', '#d0405a', '#f2f2f2', '#2a2a2a', '#5aa070', '#f0a040', '#9a6ad0', '#6ac0e0'];
  MD.WEAR = ['school', 'hoodie', 'dress', 'jacket', 'tee', 'kimono'];
  MD.EXPR = [['smile', '🙂'], ['laugh', '😆'], ['blush', '😊'], ['love', '😍'], ['shock', '😲'], ['sad', '😢'], ['cry', '😭'], ['angry', '😠'], ['cool', '😏'], ['sleepy', '😪'], ['think', '🤔'], ['wink', '😉']];
  MD.POSE = [['stand', 'Stand'], ['wave', 'Wave'], ['point', 'Point'], ['cheer', 'Cheer'], ['bust', 'Close-up']];
  MD.CAST = [
    { n: 'Hana', hair: 'long', hc: 4, sk: 0, ey: 3, oc: 0, wear: 'school', g: 'f' },
    { n: 'Ren', hair: 'spiky', hc: 0, sk: 1, ey: 4, oc: 3, wear: 'jacket', g: 'm' },
    { n: 'Mio', hair: 'twin', hc: 5, sk: 0, ey: 1, oc: 1, wear: 'dress', g: 'f' },
    { n: 'Kai', hair: 'short', hc: 2, sk: 2, ey: 2, oc: 4, wear: 'hoodie', g: 'm' },
    { n: 'Sora', hair: 'pony', hc: 3, sk: 1, ey: 1, oc: 7, wear: 'tee', g: 'f' },
    { n: 'Taro', hair: 'bob', hc: 1, sk: 3, ey: 0, oc: 5, wear: 'tee', g: 'm' },
    { n: 'Yuki', hair: 'wavy', hc: 6, sk: 0, ey: 6, oc: 6, wear: 'kimono', g: 'f' },
    { n: 'Jin', hair: 'bun', hc: 7, sk: 4, ey: 5, oc: 2, wear: 'jacket', g: 'm' }
  ];
  function ln(x, w) { x.lineWidth = w; x.strokeStyle = INK; x.lineJoin = 'round'; x.lineCap = 'round'; }
  function ell(x, cx, cy, rx, ry, rot) { x.beginPath(); x.ellipse(cx, cy, rx, ry, rot || 0, 0, 6.2832); }
  function shade(h, a) { var c = parseInt(h.slice(1), 16), r = c >> 16, g = c >> 8 & 255, b = c & 255; if (a > 0) { r += (255 - r) * a; g += (255 - g) * a; b += (255 - b) * a; } else { r *= 1 + a; g *= 1 + a; b *= 1 + a; } return 'rgb(' + (r | 0) + ',' + (g | 0) + ',' + (b | 0) + ')'; }
  MD.shade = shade;

  /* draws in a 200 x 300 box (bust: 200 x 200), origin top-left */
  MD.char = function (x, c, expr, pose) {
    var hc = MD.HAIRC[c.hc % MD.HAIRC.length], sk = MD.SKIN[c.sk % MD.SKIN.length], ey = MD.EYES[c.ey % MD.EYES.length], oc = MD.OUTFIT[c.oc % MD.OUTFIT.length];
    var bust = pose === 'bust';
    x.save();
    if (bust) { x.translate(100, 100); x.scale(1.45, 1.45); x.translate(-100, -88); }
    /* hair behind */
    x.fillStyle = hc; ln(x, 3);
    if (c.hair === 'long' || c.hair === 'wavy') { x.beginPath(); x.moveTo(44, 92); x.quadraticCurveTo(30, 200, c.hair === 'wavy' ? 52 : 46, 228); x.lineTo(154, 228); x.quadraticCurveTo(170, 200, 156, 92); x.closePath(); x.fill(); x.stroke(); if (c.hair === 'wavy') { x.beginPath(); for (var wv = 0; wv < 4; wv++) x.arc(58 + wv * 28, 228, 14, 0, 3.1416); x.fill(); x.stroke(); } }
    if (c.hair === 'pony') { x.beginPath(); x.moveTo(140, 70); x.quadraticCurveTo(200, 90, 176, 190); x.quadraticCurveTo(168, 130, 132, 96); x.closePath(); x.fill(); x.stroke(); }
    if (c.hair === 'twin') { [[-1, 46], [1, 154]].forEach(function (s) { x.beginPath(); x.moveTo(s[1], 82); x.quadraticCurveTo(s[1] + s[0] * 50, 120, s[1] + s[0] * 30, 210); x.quadraticCurveTo(s[1] + s[0] * 14, 150, s[1] - s[0] * 4, 104); x.closePath(); x.fill(); x.stroke(); }); }
    if (c.hair === 'bun') { ell(x, 100, 34, 24, 20); x.fill(); x.stroke(); }
    /* body */
    if (!bust || true) drawBody(x, c, oc, sk, pose);
    /* neck */
    x.fillStyle = sk; x.fillRect(90, 150, 20, 22); ln(x, 3); x.beginPath(); x.moveTo(90, 150); x.lineTo(90, 170); x.moveTo(110, 150); x.lineTo(110, 170); x.stroke();
    /* head */
    x.fillStyle = sk; x.beginPath(); x.moveTo(46, 92); x.bezierCurveTo(44, 140, 74, 162, 100, 166); x.bezierCurveTo(126, 162, 156, 140, 154, 92); x.bezierCurveTo(154, 40, 46, 40, 46, 92); x.closePath(); x.fill(); x.stroke();
    /* ears */
    ell(x, 46, 112, 7, 11); x.fill(); x.stroke(); ell(x, 154, 112, 7, 11); x.fill(); x.stroke();
    face(x, expr, ey, sk);
    /* hair front */
    x.fillStyle = hc; ln(x, 3); hairFront(x, c.hair);
    /* shine */
    x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 3; x.beginPath(); x.arc(100, 80, 40, 3.6, 4.4); x.stroke();
    if (expr === 'sleepy') { x.fillStyle = INK; x.font = '700 22px Fredoka,sans-serif'; x.fillText('z', 150, 50); x.font = '700 16px Fredoka,sans-serif'; x.fillText('z', 166, 34); }
    x.restore();
  };
  function drawBody(x, c, oc, sk, pose) {
    ln(x, 3);
    var arm = function (sx, sy, ex, ey2) { x.strokeStyle = INK; x.lineWidth = 17; x.beginPath(); x.moveTo(sx, sy); x.lineTo(ex, ey2); x.stroke(); x.strokeStyle = oc; x.lineWidth = 11; x.stroke(); x.fillStyle = sk; ln(x, 3); ell(x, ex, ey2, 8, 8); x.fill(); x.stroke(); };
    /* arms behind body for stand */
    if (pose !== 'wave' && pose !== 'cheer' && pose !== 'point') arm(152, 184, 160, 262);
    else if (pose === 'wave') arm(152, 184, 176, 120);
    else if (pose === 'point') arm(152, 184, 196, 196);
    else arm(152, 184, 174, 118);
    if (pose === 'cheer') arm(48, 184, 26, 118); else arm(48, 184, 40, 262);
    /* torso */
    x.fillStyle = oc; ln(x, 3); x.beginPath(); x.moveTo(62, 178); x.quadraticCurveTo(100, 168, 138, 178); x.quadraticCurveTo(156, 184, 156, 200); x.lineTo(150, 300); x.lineTo(50, 300); x.lineTo(44, 200); x.quadraticCurveTo(44, 184, 62, 178); x.closePath(); x.fill(); x.stroke();
    var wear = c.wear;
    if (wear === 'school') { x.fillStyle = '#fff'; x.beginPath(); x.moveTo(78, 174); x.lineTo(100, 214); x.lineTo(122, 174); x.closePath(); x.fill(); x.stroke(); x.fillStyle = '#d0405a'; x.beginPath(); x.moveTo(100, 200); x.lineTo(90, 226); x.lineTo(100, 236); x.lineTo(110, 226); x.closePath(); x.fill(); x.stroke(); }
    else if (wear === 'hoodie') { x.fillStyle = shade(oc, -0.15); x.beginPath(); x.ellipse(100, 182, 40, 12, 0, 0, 3.1416); x.fill(); x.stroke(); x.beginPath(); x.moveTo(92, 190); x.lineTo(90, 222); x.moveTo(108, 190); x.lineTo(110, 222); x.stroke(); x.strokeRect(74, 250, 52, 24); }
    else if (wear === 'dress') { x.fillStyle = '#fff'; ell(x, 100, 182, 26, 9); x.fill(); x.stroke(); x.fillStyle = shade(oc, 0.35); for (var i = 0; i < 4; i++) { ell(x, 100, 206 + i * 22, 4, 4); x.fill(); x.stroke(); } }
    else if (wear === 'jacket') { x.fillStyle = '#fff'; x.beginPath(); x.moveTo(84, 176); x.lineTo(100, 300); x.lineTo(116, 176); x.closePath(); x.fill(); x.stroke(); x.beginPath(); x.moveTo(84, 176); x.lineTo(96, 236); x.moveTo(116, 176); x.lineTo(104, 236); x.stroke(); }
    else if (wear === 'kimono') { x.fillStyle = shade(oc, 0.45); x.beginPath(); x.moveTo(76, 174); x.lineTo(118, 250); x.lineTo(126, 244); x.lineTo(90, 174); x.closePath(); x.fill(); x.stroke(); x.fillStyle = '#e8c26a'; x.fillRect(48, 240, 104, 20); x.strokeRect(48, 240, 104, 20); }
    else { x.fillStyle = shade(oc, 0.5); x.beginPath(); x.arc(100, 214, 14, 0, 6.2832); x.fill(); x.stroke(); }
  }
  function eyeOpen(x, cx, cy, ey, small) {
    x.fillStyle = '#fff'; ln(x, 3); ell(x, cx, cy, 12, 16); x.fill();
    x.fillStyle = ey; ell(x, cx, cy + 2, small ? 5 : 10, small ? 6 : 13); x.fill();
    x.fillStyle = shade(ey, -0.5); ell(x, cx, cy + 3, small ? 2.5 : 5, small ? 3 : 7); x.fill();
    if (!small) { x.fillStyle = '#fff'; ell(x, cx - 4, cy - 4, 4, 5); x.fill(); ell(x, cx + 4, cy + 7, 2, 2); x.fill(); }
    x.lineWidth = 5; x.beginPath(); x.ellipse(cx, cy, 13, 16, 0, 3.5, 5.95); x.stroke();
  }
  function arcEye(x, cx, cy, up) { ln(x, 4); x.beginPath(); if (up) x.arc(cx, cy + 6, 11, 3.5, 5.9); else x.arc(cx, cy - 6, 11, 0.4, 2.7); x.stroke(); }
  function heart(x, cx, cy, s, col) { x.fillStyle = col; x.beginPath(); x.moveTo(cx, cy + s * 0.9); x.bezierCurveTo(cx - s * 1.4, cy - s * 0.1, cx - s * 0.6, cy - s * 1.1, cx, cy - s * 0.35); x.bezierCurveTo(cx + s * 0.6, cy - s * 1.1, cx + s * 1.4, cy - s * 0.1, cx, cy + s * 0.9); x.closePath(); x.fill(); }
  MD.heart = heart;
  function face(x, e, ey, sk) {
    var L = 78, R = 122, Y = 112;
    /* brows */
    ln(x, 3);
    var brow = { angry: [[64, 92, 88, 100], [136, 92, 112, 100]], sad: [[66, 98, 88, 92], [134, 98, 112, 92]], cry: [[66, 98, 88, 92], [134, 98, 112, 92]], shock: [[66, 88, 88, 86], [112, 86, 134, 88]], think: [[66, 94, 88, 94], [112, 90, 134, 86]] }[e] || [[67, 94, 88, 92], [112, 92, 133, 94]];
    x.beginPath(); brow.forEach(function (b) { x.moveTo(b[0], b[1]); x.lineTo(b[2], b[3]); }); x.stroke();
    if (e === 'laugh') { arcEye(x, L, Y, true); arcEye(x, R, Y, true); }
    else if (e === 'sleepy') { ln(x, 4); x.beginPath(); x.moveTo(L - 10, Y + 2); x.lineTo(L + 10, Y + 2); x.moveTo(R - 10, Y + 2); x.lineTo(R + 10, Y + 2); x.stroke(); }
    else if (e === 'love') { heart(x, L, Y, 13, '#ff3a6a'); heart(x, R, Y, 13, '#ff3a6a'); }
    else if (e === 'cool') { eyeOpen(x, L, Y, ey); eyeOpen(x, R, Y, ey); x.fillStyle = sk; x.fillRect(L - 14, Y - 18, 28, 14); x.fillRect(R - 14, Y - 18, 28, 14); ln(x, 4); x.beginPath(); x.moveTo(L - 13, Y - 4); x.lineTo(L + 13, Y - 4); x.moveTo(R - 13, Y - 4); x.lineTo(R + 13, Y - 4); x.stroke(); }
    else if (e === 'wink') { eyeOpen(x, L, Y, ey); arcEye(x, R, Y, true); }
    else if (e === 'cry') { arcEye(x, L, Y, false); arcEye(x, R, Y, false); x.fillStyle = 'rgba(120,190,255,.85)'; [L, R].forEach(function (cx) { x.beginPath(); x.moveTo(cx - 6, Y + 4); x.quadraticCurveTo(cx - 10, Y + 40, cx - 4, Y + 52); x.lineTo(cx + 4, Y + 52); x.quadraticCurveTo(cx + 8, Y + 30, cx + 6, Y + 4); x.closePath(); x.fill(); }); }
    else { eyeOpen(x, L, Y, ey, e === 'shock'); eyeOpen(x, R, Y, ey, e === 'shock'); if (e === 'sad') { x.fillStyle = 'rgba(120,190,255,.85)'; ell(x, R + 10, Y + 20, 4, 6); x.fill(); } }
    /* blush */
    if (e === 'blush' || e === 'love' || e === 'laugh' || e === 'wink') { x.fillStyle = 'rgba(255,110,140,.45)'; ell(x, L - 6, Y + 24, 12, 6); x.fill(); ell(x, R + 6, Y + 24, 12, 6); x.fill(); if (e === 'blush') { x.strokeStyle = 'rgba(220,60,90,.7)'; x.lineWidth = 2; x.beginPath(); for (var i = 0; i < 3; i++) { x.moveTo(L - 12 + i * 5, Y + 28); x.lineTo(L - 8 + i * 5, Y + 20); x.moveTo(R + i * 5, Y + 28); x.lineTo(R + 4 + i * 5, Y + 20); } x.stroke(); } }
    /* mouth */
    ln(x, 3); x.fillStyle = '#b8344a';
    var M = 146;
    if (e === 'laugh' || e === 'love') { x.beginPath(); x.moveTo(88, M - 6); x.quadraticCurveTo(100, M + 14, 112, M - 6); x.closePath(); x.fill(); x.stroke(); }
    else if (e === 'shock') { ell(x, 100, M - 2, 7, 10); x.fill(); x.stroke(); x.strokeStyle = 'rgba(70,100,200,.7)'; x.lineWidth = 2; x.beginPath(); for (var j = 0; j < 4; j++) { x.moveTo(70 + j * 8, 66); x.lineTo(70 + j * 8, 84); } x.stroke(); }
    else if (e === 'sad' || e === 'cry') { x.beginPath(); x.arc(100, M + 6, 9, 3.6, 5.8); x.stroke(); }
    else if (e === 'angry') { x.fillStyle = '#fff'; x.beginPath(); x.rect(88, M - 8, 24, 10); x.fill(); x.stroke(); x.beginPath(); x.moveTo(94, M - 8); x.lineTo(94, M + 2); x.moveTo(100, M - 8); x.lineTo(100, M + 2); x.moveTo(106, M - 8); x.lineTo(106, M + 2); x.stroke(); }
    else if (e === 'cool' || e === 'think') { x.beginPath(); x.moveTo(92, M - 2); x.quadraticCurveTo(104, M + 2, 110, M - 6); x.stroke(); }
    else if (e === 'sleepy') { ell(x, 100, M - 2, 4, 5); x.stroke(); }
    else { x.beginPath(); x.arc(100, M - 8, 9, 0.5, 2.64); x.stroke(); }
  }
  function hairFront(x, h) {
    x.beginPath();
    if (h === 'spiky') { x.moveTo(40, 100); var pts = [[30, 40], [64, 56], [62, 10], [92, 44], [110, 6], [120, 46], [152, 18], [146, 60], [174, 52], [160, 100]]; pts.forEach(function (p) { x.lineTo(p[0], p[1]); }); x.lineTo(150, 86); x.lineTo(136, 70); x.lineTo(128, 92); x.lineTo(110, 72); x.lineTo(98, 94); x.lineTo(84, 70); x.lineTo(72, 92); x.lineTo(60, 74); x.closePath(); }
    else if (h === 'short') { x.moveTo(42, 104); x.bezierCurveTo(30, 30, 170, 30, 158, 104); x.lineTo(150, 80); x.lineTo(136, 86); x.lineTo(124, 70); x.lineTo(108, 84); x.lineTo(92, 68); x.lineTo(76, 86); x.lineTo(62, 76); x.lineTo(50, 92); x.closePath(); }
    else if (h === 'bob') { x.moveTo(38, 140); x.bezierCurveTo(24, 30, 176, 30, 162, 140); x.lineTo(148, 140); x.lineTo(146, 96); x.quadraticCurveTo(120, 90, 112, 72); x.quadraticCurveTo(90, 96, 56, 94); x.lineTo(54, 140); x.closePath(); }
    else { x.moveTo(42, 118); x.bezierCurveTo(28, 26, 172, 26, 158, 118); x.lineTo(148, 96); x.quadraticCurveTo(134, 92, 128, 74); x.lineTo(118, 92); x.quadraticCurveTo(104, 88, 100, 70); x.lineTo(88, 94); x.quadraticCurveTo(72, 92, 70, 74); x.lineTo(58, 98); x.closePath(); }
    x.fill(); x.stroke();
    if (h === 'twin' || h === 'pony') { x.fillStyle = '#ff6a8a'; ell(x, h === 'pony' ? 144 : 48, 80, 8, 8); x.fill(); x.stroke(); if (h === 'twin') { ell(x, 152, 80, 8, 8); x.fill(); x.stroke(); } }
    if (h === 'wavy') { x.fillStyle = '#ffd36e'; x.beginPath(); for (var i = 0; i < 5; i++) { var a = i * 1.2566 - 1.57; x.lineTo(148 + Math.cos(a) * 10, 60 + Math.sin(a) * 10); x.lineTo(148 + Math.cos(a + 0.628) * 4, 60 + Math.sin(a + 0.628) * 4); } x.closePath(); x.fill(); x.stroke(); }
  }

  /* ---------------- scenes ---------------- */
  MD.SCENES = [['white', 'Plain'], ['sky', 'Sky'], ['sunset', 'Sunset'], ['night', 'Night'], ['city', 'City'], ['school', 'Class'], ['room', 'Room'], ['cafe', 'Café'], ['park', 'Park'], ['sakura', 'Blossoms'], ['beach', 'Beach'], ['rain', 'Rain'], ['roof', 'Rooftop'], ['speed', 'Focus'], ['action', 'Action'], ['shine', 'Sparkle'], ['dark', 'Dread'], ['space', 'Stars']];
  function rnd(seed) { var s = seed; return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
  MD.scene = function (x, id, w, h, seed) {
    var r = rnd(seed || 7), g, i;
    function grad(a, b) { g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, a); g.addColorStop(1, b); x.fillStyle = g; x.fillRect(0, 0, w, h); }
    function cloud(cx, cy, s) { x.fillStyle = 'rgba(255,255,255,.92)'; ln(x, 2); x.beginPath(); x.arc(cx, cy, s, 3.1416, 0); x.arc(cx + s * 1.1, cy - s * 0.3, s * 0.8, 3.1416, 0); x.arc(cx + s * 2, cy, s * 0.7, 3.1416, 0); x.closePath(); x.fill(); x.stroke(); }
    function tree(tx, ty, s, col) { x.fillStyle = '#7a5236'; ln(x, 2); x.fillRect(tx - s * 0.08, ty - s * 0.5, s * 0.16, s * 0.5); x.strokeRect(tx - s * 0.08, ty - s * 0.5, s * 0.16, s * 0.5); x.fillStyle = col; [[0, -0.75, 0.38], [-0.25, -0.6, 0.28], [0.25, -0.6, 0.28]].forEach(function (q) { x.beginPath(); x.arc(tx + q[0] * s, ty + q[1] * s, q[2] * s, 0, 6.2832); x.fill(); x.stroke(); }); }
    switch (id) {
      case 'sky': grad('#7ec8ff', '#e6f6ff'); for (i = 0; i < 4; i++) cloud(r() * w * 0.9, h * (0.15 + r() * 0.5), 14 + r() * 24); break;
      case 'sunset': grad('#ff8a6a', '#ffd9a0'); x.fillStyle = '#fff2c0'; x.beginPath(); x.arc(w * 0.7, h * 0.62, Math.min(w, h) * 0.16, 0, 6.2832); x.fill(); x.fillStyle = 'rgba(120,50,80,.55)'; x.fillRect(0, h * 0.8, w, h * 0.2); break;
      case 'night': case 'space': grad(id === 'space' ? '#0a0626' : '#141c4a', id === 'space' ? '#3a1a5a' : '#3a3a7a'); for (i = 0; i < 70; i++) { x.fillStyle = 'rgba(255,255,255,' + (0.4 + r() * 0.6) + ')'; x.fillRect(r() * w, r() * h * (id === 'space' ? 1 : 0.7), 1.5 + r() * 2, 1.5 + r() * 2); }
        if (id === 'night') { x.fillStyle = '#fff6d0'; x.beginPath(); x.arc(w * 0.8, h * 0.2, Math.min(w, h) * 0.08, 0, 6.2832); x.fill(); x.fillStyle = '#141c4a'; x.beginPath(); x.arc(w * 0.83, h * 0.18, Math.min(w, h) * 0.07, 0, 6.2832); x.fill(); }
        else { x.fillStyle = '#e8a0ff'; ln(x, 2); x.beginPath(); x.arc(w * 0.25, h * 0.3, Math.min(w, h) * 0.1, 0, 6.2832); x.fill(); x.stroke(); x.beginPath(); x.ellipse(w * 0.25, h * 0.3, Math.min(w, h) * 0.17, Math.min(w, h) * 0.04, -0.3, 0, 6.2832); x.stroke(); } break;
      case 'city': grad('#ffc6a0', '#ffe8d0'); for (i = 0; i < 9; i++) { var bw = w * (0.08 + r() * 0.1), bh = h * (0.3 + r() * 0.5), bx = i * w / 8 - 10; x.fillStyle = shade('#6a6a9a', -r() * 0.3); ln(x, 2); x.fillRect(bx, h - bh, bw, bh); x.strokeRect(bx, h - bh, bw, bh); x.fillStyle = '#ffe9a0'; for (var wy = h - bh + 10; wy < h - 10; wy += 16) for (var wx = bx + 6; wx < bx + bw - 8; wx += 12) if (r() < 0.45) x.fillRect(wx, wy, 5, 7); } break;
      case 'school': x.fillStyle = '#f3ead6'; x.fillRect(0, 0, w, h); x.fillStyle = '#2f5a42'; ln(x, 4); x.fillRect(w * 0.08, h * 0.14, w * 0.6, h * 0.36); x.strokeRect(w * 0.08, h * 0.14, w * 0.6, h * 0.36); x.strokeStyle = 'rgba(255,255,255,.6)'; x.lineWidth = 2; x.beginPath(); x.moveTo(w * 0.14, h * 0.25); x.lineTo(w * 0.34, h * 0.25); x.moveTo(w * 0.14, h * 0.32); x.lineTo(w * 0.44, h * 0.32); x.stroke();
        x.fillStyle = '#bfe6ff'; ln(x, 3); x.fillRect(w * 0.76, h * 0.1, w * 0.2, h * 0.44); x.strokeRect(w * 0.76, h * 0.1, w * 0.2, h * 0.44); x.beginPath(); x.moveTo(w * 0.86, h * 0.1); x.lineTo(w * 0.86, h * 0.54); x.stroke(); x.fillStyle = '#c08a5a'; x.fillRect(0, h * 0.72, w, h * 0.28); x.strokeRect(-2, h * 0.72, w + 4, h); break;
      case 'room': x.fillStyle = '#ffe6ec'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,.5)'; for (i = 0; i < w; i += 24) x.fillRect(i, 0, 8, h * 0.7); x.fillStyle = '#9fd8ff'; ln(x, 3); x.fillRect(w * 0.6, h * 0.12, w * 0.3, h * 0.32); x.strokeRect(w * 0.6, h * 0.12, w * 0.3, h * 0.32); x.fillStyle = '#ff9ab4'; x.fillRect(w * 0.56, h * 0.1, w * 0.06, h * 0.4); x.fillRect(w * 0.88, h * 0.1, w * 0.06, h * 0.4);
        x.fillStyle = '#d9b48a'; x.fillRect(0, h * 0.7, w, h * 0.3); x.strokeRect(-2, h * 0.7, w + 4, h); x.fillStyle = '#fff'; x.fillRect(w * 0.04, h * 0.58, w * 0.4, h * 0.16); x.strokeRect(w * 0.04, h * 0.58, w * 0.4, h * 0.16); break;
      case 'cafe': grad('#f6dcb8', '#e8c098'); x.fillStyle = '#7a4a2e'; ln(x, 3); x.fillRect(0, h * 0.7, w, h * 0.3); x.strokeRect(-2, h * 0.7, w + 4, h); for (i = 0; i < 3; i++) { var lx = w * (0.2 + i * 0.3); x.beginPath(); x.moveTo(lx, 0); x.lineTo(lx, h * 0.16); x.stroke(); x.fillStyle = '#ffd36e'; x.beginPath(); x.arc(lx, h * 0.2, 12, 3.1416, 0); x.closePath(); x.fill(); x.stroke(); x.fillStyle = 'rgba(255,220,120,.25)'; x.beginPath(); x.arc(lx, h * 0.24, 40, 0, 6.2832); x.fill(); }
        x.fillStyle = '#fff'; [[0.22, 0.66], [0.7, 0.66]].forEach(function (q) { x.fillRect(w * q[0], h * q[1], 22, 18); x.strokeRect(w * q[0], h * q[1], 22, 18); }); break;
      case 'park': grad('#a8dcff', '#e8f8ff'); x.fillStyle = '#8fd07a'; ln(x, 3); x.beginPath(); x.moveTo(0, h * 0.62); x.quadraticCurveTo(w * 0.5, h * 0.52, w, h * 0.64); x.lineTo(w, h); x.lineTo(0, h); x.closePath(); x.fill(); x.stroke(); tree(w * 0.18, h * 0.66, h * 0.5, '#5fb85a'); tree(w * 0.84, h * 0.68, h * 0.42, '#4ea84a'); break;
      case 'sakura': grad('#ffe0ec', '#fff6f8'); tree(w * 0.2, h * 0.9, h * 0.8, '#ffb3cc'); tree(w * 0.85, h * 0.9, h * 0.6, '#ffc6d8'); for (i = 0; i < 26; i++) { x.fillStyle = '#ff9ab8'; ell(x, r() * w, r() * h, 4, 2.5, r() * 3); x.fill(); } break;
      case 'beach': grad('#8fd8ff', '#d8f4ff'); x.fillStyle = '#3ab0e0'; x.fillRect(0, h * 0.5, w, h * 0.2); x.fillStyle = '#ffe3a8'; ln(x, 3); x.beginPath(); x.moveTo(0, h * 0.7); x.quadraticCurveTo(w * 0.5, h * 0.64, w, h * 0.72); x.lineTo(w, h); x.lineTo(0, h); x.closePath(); x.fill(); x.stroke(); x.fillStyle = '#fff6a0'; x.beginPath(); x.arc(w * 0.8, h * 0.2, Math.min(w, h) * 0.08, 0, 6.2832); x.fill(); break;
      case 'rain': grad('#7a8496', '#b8c0cc'); x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 1.6; x.beginPath(); for (i = 0; i < 90; i++) { var rx = r() * w, ry = r() * h; x.moveTo(rx, ry); x.lineTo(rx - 6, ry + 22); } x.stroke(); break;
      case 'roof': grad('#9ad4ff', '#f0faff'); cloud(w * 0.1, h * 0.25, 22); x.fillStyle = '#d8d8e0'; ln(x, 3); x.fillRect(0, h * 0.72, w, h * 0.28); x.strokeRect(-2, h * 0.72, w + 4, h); x.strokeStyle = INK; x.lineWidth = 3; x.beginPath(); x.moveTo(0, h * 0.5); x.lineTo(w, h * 0.5); x.moveTo(0, h * 0.58); x.lineTo(w, h * 0.58); for (i = 0; i <= w; i += 26) { x.moveTo(i, h * 0.5); x.lineTo(i, h * 0.72); } x.stroke(); break;
      case 'speed': x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.fillStyle = INK; var cx = w / 2, cy = h / 2, R = Math.hypot(w, h); for (i = 0; i < 120; i++) { var a = r() * 6.2832, a2 = a + 0.012 + r() * 0.02, r0 = Math.min(w, h) * (0.26 + r() * 0.12); x.beginPath(); x.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); x.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); x.lineTo(cx + Math.cos(a2) * R, cy + Math.sin(a2) * R); x.closePath(); x.fill(); } break;
      case 'action': x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.fillStyle = INK; for (i = 0; i < 46; i++) { var yy = r() * h, th = 1 + r() * 4, l0 = r() * w * 0.4; x.fillRect(l0, yy, w - l0, th); } break;
      case 'shine': grad('#fff0fa', '#f0e8ff'); for (i = 0; i < 14; i++) { x.fillStyle = 'rgba(255,255,255,.8)'; x.strokeStyle = 'rgba(255,170,210,.6)'; x.lineWidth = 2; var sx = r() * w, sy = r() * h, sr = 8 + r() * 26; x.beginPath(); x.arc(sx, sy, sr, 0, 6.2832); x.fill(); x.stroke(); } for (i = 0; i < 10; i++) MD.mark(x, 'sparkle', r() * w, r() * h, 18 + r() * 14); break;
      case 'dark': grad('#2a1a3a', '#0a0610'); x.strokeStyle = 'rgba(160,120,220,.35)'; x.lineWidth = 2; x.beginPath(); for (i = 0; i < 40; i++) { var dx = r() * w; x.moveTo(dx, 0); x.lineTo(dx + (r() - 0.5) * 30, h); } x.stroke(); break;
      default: x.fillStyle = '#fff'; x.fillRect(0, 0, w, h);
    }
  };

  /* ---------------- tones ---------------- */
  MD.TONES = [['none', 'None'], ['dots', 'Dots'], ['lines', 'Lines'], ['grad', 'Fade'], ['bw', 'Ink'], ['sepia', 'Sepia'], ['dream', 'Dreamy']];
  MD.tone = function (x, id, w, h) {
    var i, j;
    if (id === 'dots') { x.fillStyle = 'rgba(0,0,0,.22)'; for (j = 0; j < h; j += 7) for (i = (j / 7 % 2) * 3.5; i < w; i += 7) { x.beginPath(); x.arc(i, j, 1.4, 0, 6.2832); x.fill(); } }
    else if (id === 'lines') { x.strokeStyle = 'rgba(0,0,0,.18)'; x.lineWidth = 1.2; x.beginPath(); for (i = -h; i < w; i += 7) { x.moveTo(i, 0); x.lineTo(i + h, h); } x.stroke(); }
    else if (id === 'grad') { var g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(20,10,40,.45)'); x.fillStyle = g; x.fillRect(0, 0, w, h); }
    else if (id === 'dream') { var g2 = x.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.2, w / 2, h / 2, Math.max(w, h) * 0.7); g2.addColorStop(0, 'rgba(255,255,255,0)'); g2.addColorStop(1, 'rgba(255,200,230,.75)'); x.fillStyle = g2; x.fillRect(0, 0, w, h); }
  };

  /* ---------------- bubbles ---------------- */
  MD.BUBBLES = [['speech', 'Talk'], ['shout', 'Shout'], ['think', 'Think'], ['whisper', 'Whisper'], ['box', 'Narration'], ['love', 'Heart']];
  function wrap(x, text, maxW) { var words = String(text).split(/\s+/), lines = [], cur = ''; words.forEach(function (wd) { var t = cur ? cur + ' ' + wd : wd; if (x.measureText(t).width > maxW && cur) { lines.push(cur); cur = wd; } else cur = t; }); if (cur) lines.push(cur); return lines.length ? lines : ['']; }
  /* draws centred at 0,0 with width w, height h; tail angle ta (radians) or null */
  MD.bubble = function (x, kind, w, h, text, ta, font) {
    var rx = w / 2, ry = h / 2, i;
    x.save(); x.lineJoin = 'round'; x.fillStyle = kind === 'box' ? '#fffbe8' : '#fff'; x.strokeStyle = INK; x.lineWidth = 3;
    if (ta != null && kind !== 'box' && kind !== 'think') {
      var tx = Math.cos(ta) * (rx + h * 0.55), ty = Math.sin(ta) * (ry + h * 0.55), b1 = ta + 0.32, b2 = ta - 0.32;
      x.beginPath(); x.moveTo(Math.cos(b1) * rx * 0.82, Math.sin(b1) * ry * 0.82); x.lineTo(tx, ty); x.lineTo(Math.cos(b2) * rx * 0.82, Math.sin(b2) * ry * 0.82); x.closePath(); x.fill(); x.stroke();
    }
    if (kind === 'think' && ta != null) { for (i = 1; i <= 3; i++) { var d = 1 + i * 0.22; x.beginPath(); x.arc(Math.cos(ta) * rx * d, Math.sin(ta) * ry * d, h * (0.13 - i * 0.03), 0, 6.2832); x.fill(); x.stroke(); } }
    x.beginPath();
    if (kind === 'shout') { var n = 18; for (i = 0; i <= n; i++) { var a = i / n * 6.2832, k = i % 2 ? 1.18 : 0.92; x.lineTo(Math.cos(a) * rx * k, Math.sin(a) * ry * k); } x.closePath(); }
    else if (kind === 'think') { var m = 11; for (i = 0; i < m; i++) { var a1 = i / m * 6.2832, a2 = (i + 1) / m * 6.2832, mx = Math.cos((a1 + a2) / 2) * rx * 1.08, my = Math.sin((a1 + a2) / 2) * ry * 1.08; if (!i) x.moveTo(Math.cos(a1) * rx, Math.sin(a1) * ry); x.quadraticCurveTo(mx * 1.12, my * 1.12, Math.cos(a2) * rx, Math.sin(a2) * ry); } x.closePath(); }
    else if (kind === 'box') { x.rect(-rx, -ry, w, h); }
    else if (kind === 'love') { x.moveTo(0, ry * 1.05); x.bezierCurveTo(-rx * 1.5, ry * 0.1, -rx * 0.75, -ry * 1.35, 0, -ry * 0.45); x.bezierCurveTo(rx * 0.75, -ry * 1.35, rx * 1.5, ry * 0.1, 0, ry * 1.05); x.fillStyle = '#ffe6ee'; }
    else x.ellipse(0, 0, rx, ry, 0, 0, 6.2832);
    if (kind === 'whisper') x.setLineDash([7, 6]);
    x.fill(); x.stroke(); x.setLineDash([]);
    /* text */
    var fs = Math.max(10, Math.min(h * 0.26, 30)), lines; x.fillStyle = INK; x.textAlign = 'center'; x.textBaseline = 'middle';
    var fam = font || 'Fredoka,sans-serif', wt = kind === 'shout' ? '800 ' : '600 ';
    for (var t = 0; t < 12; t++) { x.font = wt + fs + 'px ' + fam; lines = wrap(x, text, w * (kind === 'box' ? 0.9 : 0.72)); if (lines.length * fs * 1.15 <= h * (kind === 'box' ? 0.86 : 0.7) && lines.every(function (l) { return x.measureText(l).width <= w * (kind === 'box' ? 0.92 : 0.8); })) break; fs *= 0.9; }
    var y0 = -(lines.length - 1) * fs * 1.15 / 2 + (kind === 'love' ? -ry * 0.1 : 0);
    lines.forEach(function (l, li) { x.fillText(l, 0, y0 + li * fs * 1.15); });
    x.restore();
  };

  /* ---------------- marks + sfx ---------------- */
  MD.MARKS = [['heart', '♥'], ['hearts', '♥♥'], ['sparkle', '✦'], ['anger', '💢'], ['sweat', '💧'], ['shock', '!'], ['q', '?'], ['music', '♪'], ['gloom', '|||'], ['motion', '≋'], ['flower', '✿'], ['star', '★'], ['steam', '~'], ['zzz', 'z']];
  MD.mark = function (x, id, cx, cy, s) {
    x.save(); x.translate(cx, cy); ln(x, Math.max(2, s * 0.08)); var i;
    switch (id) {
      case 'heart': heart(x, 0, 0, s * 0.5, '#ff4a78'); x.stroke(); break;
      case 'hearts': heart(x, -s * 0.3, 0, s * 0.32, '#ff4a78'); x.stroke(); heart(x, s * 0.32, -s * 0.28, s * 0.22, '#ff7a9a'); x.stroke(); break;
      case 'sparkle': x.fillStyle = '#fff6b0'; x.beginPath(); for (i = 0; i < 8; i++) { var rr = i % 2 ? s * 0.12 : s * 0.5, a = i * 0.7854 - 1.5708; x.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } x.closePath(); x.fill(); x.stroke(); break;
      case 'anger': x.strokeStyle = '#e02a3a'; x.lineWidth = s * 0.12; for (i = 0; i < 4; i++) { x.save(); x.rotate(i * 1.5708); x.beginPath(); x.moveTo(s * 0.1, -s * 0.42); x.quadraticCurveTo(s * 0.12, -s * 0.12, s * 0.42, -s * 0.1); x.stroke(); x.restore(); } break;
      case 'sweat': x.fillStyle = '#9ad6ff'; x.beginPath(); x.moveTo(0, -s * 0.5); x.quadraticCurveTo(s * 0.36, s * 0.1, 0, s * 0.42); x.quadraticCurveTo(-s * 0.36, s * 0.1, 0, -s * 0.5); x.fill(); x.stroke(); break;
      case 'shock': case 'q': case 'music': case 'zzz': x.font = '800 ' + s + 'px Fredoka,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = s * 0.14; x.strokeStyle = '#fff'; var ch = { shock: '!', q: '?', music: '♪', zzz: 'Zz' }[id]; x.strokeText(ch, 0, 0); x.fillStyle = INK; x.fillText(ch, 0, 0); break;
      case 'gloom': x.strokeStyle = 'rgba(60,50,110,.75)'; x.lineWidth = s * 0.06; x.beginPath(); for (i = -3; i <= 3; i++) { x.moveTo(i * s * 0.13, -s * 0.5); x.lineTo(i * s * 0.13, s * (0.1 + Math.abs(i) * 0.06)); } x.stroke(); break;
      case 'motion': x.lineWidth = s * 0.06; x.beginPath(); for (i = 0; i < 4; i++) { x.moveTo(-s * 0.5 + i * 0.06 * s, -s * 0.3 + i * s * 0.2); x.lineTo(s * 0.5, -s * 0.3 + i * s * 0.2); } x.stroke(); break;
      case 'flower': x.fillStyle = '#ffb3cc'; for (i = 0; i < 5; i++) { var fa = i * 1.2566; x.beginPath(); x.arc(Math.cos(fa) * s * 0.22, Math.sin(fa) * s * 0.22, s * 0.2, 0, 6.2832); x.fill(); x.stroke(); } x.fillStyle = '#ffe066'; x.beginPath(); x.arc(0, 0, s * 0.13, 0, 6.2832); x.fill(); x.stroke(); break;
      case 'star': x.fillStyle = '#ffd34a'; x.beginPath(); for (i = 0; i < 10; i++) { var sr = i % 2 ? s * 0.22 : s * 0.5, sa = i * 0.6283 - 1.5708; x.lineTo(Math.cos(sa) * sr, Math.sin(sa) * sr); } x.closePath(); x.fill(); x.stroke(); break;
      case 'steam': x.strokeStyle = '#fff'; x.lineWidth = s * 0.1; for (i = 0; i < 2; i++) { x.beginPath(); x.arc(i * s * 0.3 - s * 0.15, 0, s * 0.22, 3.6, 6.5); x.stroke(); } x.strokeStyle = INK; x.lineWidth = s * 0.04; for (i = 0; i < 2; i++) { x.beginPath(); x.arc(i * s * 0.3 - s * 0.15, 0, s * 0.22, 3.6, 6.5); x.stroke(); } break;
    }
    x.restore();
  };
  MD.SFX = ['DOKI DOKI', 'BAM!', 'WHOOSH', 'GASP!', 'KYAA!', 'ZAP!', 'BOOM!', 'HMPH', 'TA-DA!', '!?', '...', 'SIGH', 'GRR', 'POP!'];
  MD.SFXC = ['#1d1a22', '#ff4a6a', '#3a7aff', '#ffb020', '#a050e0', '#ffffff'];
  MD.sfx = function (x, text, s, col) {
    x.save(); x.font = '800 ' + s + 'px Fredoka,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
    x.lineWidth = s * 0.28; x.strokeStyle = col === '#ffffff' ? INK : '#fff'; x.strokeText(text, 0, 0);
    x.lineWidth = s * 0.08; x.strokeStyle = col === '#ffffff' ? '#fff' : INK; x.strokeText(text, 0, 0);
    x.fillStyle = col || INK; x.fillText(text, 0, 0); x.restore();
  };

  /* ---------------- page layouts (page 800 x 1130, margin 28, gutter 14) ---------------- */
  MD.PW = 800; MD.PH = 1130;
  function grid(rows) { /* rows: [[h, [w,w,..]], ...] in fractions */ var out = [], y = 0; rows.forEach(function (r) { var x0 = 0; r[1].forEach(function (cw) { out.push([[x0, y], [x0 + cw, y], [x0 + cw, y + r[0]], [x0, y + r[0]]]); x0 += cw; }); y += r[0]; }); return out; }
  MD.LAYOUTS = [
    grid([[1, [1]]]),
    grid([[0.5, [1]], [0.5, [1]]]),
    grid([[0.45, [1]], [0.55, [0.5, 0.5]]]),
    grid([[0.25, [1]], [0.25, [1]], [0.25, [1]], [0.25, [1]]]),
    grid([[0.5, [0.5, 0.5]], [0.5, [0.5, 0.5]]]),
    grid([[0.3, [1]], [0.38, [0.42, 0.58]], [0.32, [1]]]),
    [[[0, 0], [1, 0], [1, 0.3], [0, 0.42]], [[0, 0.42], [1, 0.3], [1, 0.72], [0, 0.62]], [[0, 0.62], [1, 0.72], [1, 1], [0, 1]]],
    grid([[0.333, [0.5, 0.5]], [0.333, [0.5, 0.5]], [0.334, [0.5, 0.5]]]),
    [[[0, 0], [0.62, 0], [0.62, 1], [0, 1]], [[0.62, 0], [1, 0], [1, 0.5], [0.62, 0.5]], [[0.62, 0.5], [1, 0.5], [1, 1], [0.62, 1]]],
    [[[0, 0], [0.55, 0], [0.42, 0.5], [0, 0.5]], [[0.55, 0], [1, 0], [1, 0.5], [0.42, 0.5]], [[0, 0.5], [0.6, 0.5], [0.6, 1], [0, 1]], [[0.6, 0.5], [1, 0.5], [1, 1], [0.6, 1]]]
  ];
  /* pixel polygon of panel i for layout L, inset by gutter */
  MD.panelPoly = function (L, i) {
    var poly = MD.LAYOUTS[L][i], m = 28, gw = MD.PW - 2 * m, gh = MD.PH - 2 * m, g = 7;
    var pts = poly.map(function (p) { return [m + p[0] * gw, m + p[1] * gh]; });
    /* inset each edge that is not on the page border */
    var n = pts.length, lines = [];
    for (var k = 0; k < n; k++) { var a = pts[k], b = pts[(k + 1) % n], dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1, nx = dy / len, ny = -dx / len; /* inward normal for clockwise in screen coords */
      var onBorder = (Math.abs(a[0] - m) < 1 && Math.abs(b[0] - m) < 1) || (Math.abs(a[0] - m - gw) < 1 && Math.abs(b[0] - m - gw) < 1) || (Math.abs(a[1] - m) < 1 && Math.abs(b[1] - m) < 1) || (Math.abs(a[1] - m - gh) < 1 && Math.abs(b[1] - m - gh) < 1);
      var o = onBorder ? 0 : g; lines.push([a[0] - nx * o, a[1] - ny * o, dx, dy]); }
    var out = [];
    for (k = 0; k < n; k++) { var l1 = lines[(k + n - 1) % n], l2 = lines[k], den = l1[2] * l2[3] - l1[3] * l2[2]; if (Math.abs(den) < 1e-6) { out.push([l2[0], l2[1]]); continue; } var t = ((l2[0] - l1[0]) * l2[3] - (l2[1] - l1[1]) * l2[2]) / den; out.push([l1[0] + l1[2] * t, l1[1] + l1[3] * t]); }
    return out;
  };
  MD.bbox = function (poly) { var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; poly.forEach(function (p) { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); }); return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 }; };
  MD.inPoly = function (poly, px, py) { var c = false; for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) { var a = poly[i], b = poly[j]; if ((a[1] > py) !== (b[1] > py) && px < (b[0] - a[0]) * (py - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };

  /* item extents (in panel-height units) for hit tests */
  MD.itemSize = function (it, ph) {
    var s = it.s * ph;
    if (it.t === 'chr') return it.pose === 'bust' ? [s * 0.67, s * 0.67] : [s * 0.67, s];
    if (it.t === 'bub') return [s * (it.ar || 1.6), s];
    if (it.t === 'sfx') return [s * Math.max(1, (it.txt || '').length * 0.62), s];
    return [s, s];
  };
  MD.drawItem = function (x, it, ph, cast) {
    var sz = MD.itemSize(it, ph), s = it.s * ph;
    x.save(); x.translate(it.x, it.y); x.rotate(it.r || 0); if (it.f) x.scale(-1, 1);
    if (it.t === 'chr') { var c = cast[it.c] || MD.CAST[0], k = sz[1] / (it.pose === 'bust' ? 200 : 300); x.scale(k, k); x.translate(-100, it.pose === 'bust' ? -100 : -150); MD.char(x, c, it.e, it.pose); }
    else if (it.t === 'bub') { if (it.f) x.scale(-1, 1); MD.bubble(x, it.k, sz[0], sz[1], it.txt, it.ta == null ? null : it.ta * (it.f ? -1 : 1) + (it.f ? Math.PI : 0), it.font); }
    else if (it.t === 'sfx') { if (it.f) x.scale(-1, 1); MD.sfx(x, it.txt, s * 0.8, it.col); }
    else MD.mark(x, it.k, 0, 0, s);
    x.restore();
  };
  /* render one page. pg = {lay, panels:[{bg, tone, items:[], seed}]}, opts {bw, sel, selItem} */
  MD.renderPage = function (x, pg, cast, k, opts) {
    opts = opts || {}; x.save(); x.scale(k, k);
    x.fillStyle = '#fffdf8'; x.fillRect(0, 0, MD.PW, MD.PH);
    var n = MD.LAYOUTS[pg.lay].length;
    for (var i = 0; i < n; i++) {
      var p = pg.panels[i] || { bg: 'white', tone: 'none', items: [] }, poly = MD.panelPoly(pg.lay, i), bb = MD.bbox(poly);
      x.save(); x.beginPath(); poly.forEach(function (q, j) { if (j) x.lineTo(q[0], q[1]); else x.moveTo(q[0], q[1]); }); x.closePath(); x.clip();
      if (p.tone === 'bw') x.filter = 'grayscale(1) contrast(1.15)'; else if (p.tone === 'sepia') x.filter = 'sepia(.7)';
      x.save(); x.translate(bb.x, bb.y); MD.scene(x, p.bg, bb.w, bb.h, p.seed || (i + 3) * 977); x.restore();
      (p.items || []).forEach(function (it) { x.save(); x.translate(bb.x, bb.y); var ab = { x: it.x * bb.w, y: it.y * bb.h }; var cp = Object.assign({}, it, ab); MD.drawItem(x, cp, bb.h, cast); x.restore(); });
      x.filter = 'none';
      x.save(); x.translate(bb.x, bb.y); MD.tone(x, p.tone, bb.w, bb.h); x.restore();
      x.restore();
      x.beginPath(); poly.forEach(function (q, j) { if (j) x.lineTo(q[0], q[1]); else x.moveTo(q[0], q[1]); }); x.closePath(); x.lineWidth = 5; x.strokeStyle = INK; x.stroke();
      if (opts.sel === i) { x.lineWidth = 6; x.strokeStyle = '#ff4a8a'; x.setLineDash([16, 10]); x.stroke(); x.setLineDash([]); }
    }
    if (opts.bw) { x.globalCompositeOperation = 'saturation'; x.fillStyle = '#000'; x.fillRect(0, 0, MD.PW, MD.PH); x.globalCompositeOperation = 'source-over'; }
    x.restore();
  };
})();
