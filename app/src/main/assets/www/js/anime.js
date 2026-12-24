/* ANIME: half-body anime-style character portraits drawn as SVG (original designs, built from a spec).
   ANIME.portrait(el, spec, emo) -> { set(emo), talk(ms), stop(), kill(), svg }
   spec: { g:'m'|'f', seed, skin, hairColor, hairStyle, hairLen, eyeColor, eyeShape:'sharp'|'soft'|'round'|'cool',
           build:'slim'|'fit'|'broad', outfit, outfitColor, outfit2, acc:[...], scar, mole, brows } */
(function () {
  var A = window.ANIME = {};
  var UID = 0;
  A.EMOS = ['neutral', 'smile', 'grin', 'smirk', 'shy', 'sad', 'angry', 'shock', 'think', 'cold', 'flirt', 'laugh'];

  function rng(seed) { var a = seed >>> 0 || 1; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function hx(h) { var n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }
  function mix(a, b, t) { var x = hx(a), y = hx(b); return '#' + x.map(function (v, i) { var c = Math.round(v + (y[i] - v) * t); return (c < 16 ? '0' : '') + c.toString(16); }).join(''); }
  function dk(h, t) { return mix(h, '#1a0f2e', t); }
  function lt(h, t) { return mix(h, '#ffffff', t); }
  A.mix = mix;

  /* emotion table: eye open, lid tilt, brow (tilt, lift), mouth, blush, sweat, tear */
  var EM = {
    neutral: { o: 1, bt: 0, by: 0, m: 'flat', bl: 0 },
    smile: { o: 0.92, bt: -2, by: -2, m: 'smile', bl: 0.25 },
    grin: { o: 0.55, bt: -4, by: -4, m: 'grin', bl: 0.35, arc: 1 },
    smirk: { o: 0.78, bt: 4, by: 1, m: 'smirk', bl: 0 },
    shy: { o: 0.72, bt: -8, by: -3, m: 'small', bl: 0.75, side: 1 },
    sad: { o: 0.8, bt: -12, by: -5, m: 'frown', bl: 0.1 },
    angry: { o: 0.82, bt: 16, by: 4, m: 'tight', bl: 0 },
    shock: { o: 1.15, bt: -6, by: -9, m: 'o', bl: 0.1, small: 1 },
    think: { o: 0.85, bt: 6, by: -1, m: 'side', bl: 0, look: 1 },
    cold: { o: 0.62, bt: 3, by: 2, m: 'flat', bl: 0 },
    flirt: { o: 0.7, bt: -3, by: -2, m: 'smirk', bl: 0.45, wink: 1 },
    laugh: { o: 0.1, bt: -6, by: -5, m: 'laugh', bl: 0.45, arc: 1 }
  };

  /* ---------------- hair ---------------- */
  /* lock: a pointed strand from (x0..x1 at the root line) to a tip */
  function lock(x0, x1, y0, tx, ty, bend) {
    var mx = (x0 + x1) / 2, b = bend || 0;
    return 'M' + x0 + ' ' + y0 + ' Q' + (x0 + (tx - x0) * 0.35 + b) + ' ' + (y0 + (ty - y0) * 0.55) + ' ' + tx + ' ' + ty + ' Q' + (x1 + (tx - x1) * 0.45 + b * 0.6) + ' ' + (y0 + (ty - y0) * 0.45) + ' ' + x1 + ' ' + y0 + ' Z';
  }
  function hairParts(s, r) {
    var st = s.hairStyle || (s.g === 'f' ? 'long' : 'messy'), f = s.g === 'f', len = s.hairLen || 1;
    var back = '', crown = '', bangs = [], sides = [], extra = '';
    /* crown silhouette over the skull */
    var spiky = st === 'messy' || st === 'wolf' || st === 'spiky' || st === 'slick';
    if (spiky) {
      crown = 'M108 190 C96 140 104 92 132 70 L128 44 L152 60 L160 30 L180 54 L196 22 L210 52 L232 26 L236 58 L262 42 L258 74 C290 96 300 140 292 190 C282 150 250 118 200 116 C150 118 118 150 108 190 Z';
    } else if (st === 'slick') {
      crown = 'M112 170 C104 110 140 66 200 62 C262 64 298 110 290 170 C282 132 250 112 214 108 C236 118 240 130 232 140 C220 118 190 112 160 116 C134 124 118 144 112 170 Z';
    } else if (st === 'buzz') {
      crown = 'M122 150 C120 108 150 82 200 80 C250 82 280 108 278 150 C268 128 240 116 200 116 C160 116 132 128 122 150 Z';
    } else {
      crown = 'M106 196 C94 130 120 70 200 64 C280 70 306 130 294 196 C284 150 252 116 200 114 C148 116 116 150 106 196 Z';
    }
    /* back mass */
    if (st === 'long') back = 'M100 160 C86 90 140 56 200 56 C262 56 316 90 300 160 L318 ' + (360 + len * 120) + ' C290 ' + (390 + len * 110) + ' 250 ' + (380 + len * 100) + ' 236 ' + (330 + len * 60) + ' L164 ' + (330 + len * 60) + ' C150 ' + (380 + len * 100) + ' 110 ' + (390 + len * 110) + ' 82 ' + (360 + len * 120) + ' Z';
    else if (st === 'wavy') back = 'M98 160 C84 88 140 56 200 56 C262 56 316 88 302 160 C330 220 300 260 320 320 C326 360 290 380 268 360 L250 300 L150 300 L132 360 C110 380 74 360 80 320 C100 260 70 220 98 160 Z';
    else if (st === 'bob') back = 'M100 170 C88 92 140 58 200 58 C262 58 314 92 300 170 L306 270 C296 290 270 292 258 278 L142 278 C130 292 104 290 94 270 Z';
    else if (st === 'pony' || st === 'twin') back = 'M106 180 C96 100 140 62 200 62 C260 62 304 100 294 180 Z';
    else if (st === 'wolf') back = 'M104 180 C96 110 130 70 200 66 C270 70 304 110 296 180 L300 300 C286 330 262 320 258 300 L252 250 L148 250 L142 300 C138 320 114 330 100 300 Z';
    else if (st === 'bun') back = 'M106 180 C96 100 140 64 200 64 C260 64 304 100 294 180 Z';
    else if (st === 'curly') back = 'M92 190 C70 150 80 90 120 76 C130 50 170 40 200 50 C230 40 270 50 280 76 C320 90 330 150 308 190 C326 230 310 270 286 270 L114 270 C90 270 74 230 92 190 Z';
    /* bangs */
    var n, i, x0, x1, w, tip;
    if (st === 'slick') {
      bangs.push(lock(250, 266, 110, 236 + r() * 6, 170, -6));
    } else if (st === 'buzz') {
    } else {
      n = f ? 11 : 10;
      var sweep = st === 'side' ? 1 : (st === 'messy' || st === 'wolf' || st === 'spiky' ? (r() < .5 ? -1 : 1) * 0.6 : 0);
      for (i = 0; i < n; i++) {
        var u = i / (n - 1), ang = Math.PI * (1.12 + u * 0.76), rx = 96, ry = 86;
        var rxp = 200 + Math.cos(ang) * rx, ryp = 168 + Math.sin(ang) * ry;
        var hw = 13 + r() * 8, mid = 1 - Math.abs(u - 0.5) * 2;
        var len = (f ? 74 : 70) + mid * (f ? 22 : 26) + (r() - .5) * 26;
        if (st === 'side') len = 50 + u * 70;
        var outward = (u - 0.5) * (f ? 46 : 30), tx = rxp + outward + sweep * 26 + (r() - .5) * 10, ty = Math.min(f ? 214 : 200, ryp + len);
        bangs.push(lock(rxp - hw, rxp + hw, ryp - 6, tx, ty, (u - 0.5) * 18 + sweep * 10));
      }
      /* face-framing side locks */
      var sideLen = f ? (st === 'bob' ? 270 : 300) : (st === 'wolf' ? 285 : 245);
      sides.push(lock(106, 132, 140, 112 + r() * 6, sideLen + r() * 10, -8));
      sides.push(lock(268, 294, 140, 288 - r() * 6, sideLen + r() * 10, 8));
      if (f || st === 'wolf') { sides.push(lock(116, 138, 160, 130, sideLen - 30, -4)); sides.push(lock(262, 284, 160, 270, sideLen - 30, 4)); }
    }
    if (st === 'pony') extra = 'M262 96 C320 70 350 130 330 200 C320 250 300 300 306 360 C282 320 286 260 294 210 C304 160 290 120 262 110 Z';
    if (st === 'twin') extra = 'M104 120 C60 130 50 200 66 260 C74 300 60 340 70 370 C96 330 96 280 92 240 C88 190 100 150 112 136 Z M296 120 C340 130 350 200 334 260 C326 300 340 340 330 370 C304 330 304 280 308 240 C312 190 300 150 288 136 Z';
    if (st === 'bun') extra = 'M168 56 C160 14 240 14 232 56 C226 70 174 70 168 56 Z';
    /* flaring spikes: long curved locks bursting out of the silhouette */
    var spikes = [];
    if (spiky) {
      var NS = st === 'wolf' ? 9 : (st === 'slick' ? 8 : 11), flow = (s.seed % 2 ? 1 : -1) * (st === 'slick' ? 0.55 : 0.32);
      for (i = 0; i < NS; i++) {
        var u = i / (NS - 1), a = Math.PI * (1.1 + u * 0.8), base = 0.19 + r() * 0.05;
        var R0 = 84, R1 = (st === 'wolf' ? 120 : (st === 'slick' ? 118 : 132)) + Math.sin(u * Math.PI) * 34 + r() * 22;
        var cx0 = 200, cy0 = 160, curl = flow + (u - 0.5) * 0.35 + (r() - 0.5) * 0.2;
        var b1x = cx0 + Math.cos(a - base) * R0, b1y = cy0 + Math.sin(a - base) * R0 * 0.95;
        var b2x = cx0 + Math.cos(a + base) * R0, b2y = cy0 + Math.sin(a + base) * R0 * 0.95;
        var ta = a + curl, tx2 = cx0 + Math.cos(ta) * R1, ty2 = cy0 + Math.sin(ta) * R1 * 0.92;
        var mxa = a + curl * 0.35, m1x = cx0 + Math.cos(mxa - base * 0.5) * (R0 + R1) * 0.52, m1y = cy0 + Math.sin(mxa - base * 0.5) * (R0 + R1) * 0.5;
        var m2x = cx0 + Math.cos(mxa + base * 0.4) * (R0 + R1) * 0.5, m2y = cy0 + Math.sin(mxa + base * 0.4) * (R0 + R1) * 0.48;
        spikes.push('M' + b1x.toFixed(1) + ' ' + b1y.toFixed(1) + ' Q' + m1x.toFixed(1) + ' ' + m1y.toFixed(1) + ' ' + tx2.toFixed(1) + ' ' + ty2.toFixed(1) + ' Q' + m2x.toFixed(1) + ' ' + m2y.toFixed(1) + ' ' + b2x.toFixed(1) + ' ' + b2y.toFixed(1) + ' Z');
      }
      crown = 'M108 196 C96 130 128 74 200 70 C272 74 304 130 292 196 C282 150 252 116 200 114 C148 116 118 150 108 196 Z';
    }
    return { back: back, crown: crown, bangs: bangs, sides: sides, extra: extra, st: st, spikes: spikes };
  }

  /* ---------------- outfit ---------------- */
  function bodyPath(s) {
    var b = s.build || (s.g === 'f' ? 'slim' : 'fit'), sw = b === 'broad' ? 168 : (b === 'fit' ? 150 : (s.g === 'f' ? 118 : 132));
    var L = 200 - sw, R = 200 + sw, sy = s.g === 'f' ? 356 : 348;
    return { L: L, R: R, sy: sy, path: 'M176 322 C170 340 150 350 ' + (L + 50) + ' ' + (sy - 4) + ' C' + (L + 14) + ' ' + (sy + 6) + ' ' + L + ' ' + (sy + 40) + ' ' + (L - 6) + ' 520 L' + (R + 6) + ' 520 C' + R + ' ' + (sy + 40) + ' ' + (R - 14) + ' ' + (sy + 6) + ' ' + (R - 50) + ' ' + (sy - 4) + ' C250 350 230 340 224 322 Z' };
  }
  function outfitSVG(s, body, id) {
    var o = s.outfit || 'tee', c = s.outfitColor || '#2a2a3a', c2 = s.outfit2 || lt(c, 0.6), L = body.L, R = body.R, sy = body.sy, g = s.g, h = '';
    var torso = 'M' + (L - 6) + ' 520 C' + L + ' ' + (sy + 40) + ' ' + (L + 14) + ' ' + (sy + 6) + ' ' + (L + 50) + ' ' + (sy - 4) + ' C150 352 172 344 182 336 L218 336 C228 344 250 352 ' + (R - 50) + ' ' + (sy - 4) + ' C' + (R - 14) + ' ' + (sy + 6) + ' ' + R + ' ' + (sy + 40) + ' ' + (R + 6) + ' 520 Z';
    function fill(p, col, extra) { return '<path d="' + p + '" fill="' + col + '" ' + (extra || '') + '/>'; }
    var shadeG = '<linearGradient id="og' + id + '" x1="0" x2="1"><stop offset="0" stop-color="' + lt(c, 0.12) + '"/><stop offset=".55" stop-color="' + c + '"/><stop offset="1" stop-color="' + dk(c, 0.35) + '"/></linearGradient>';
    h += '<defs>' + shadeG + '</defs>';
    var fillC = 'url(#og' + id + ')', line = 'stroke="' + dk(c, 0.55) + '" stroke-width="2.5" stroke-linejoin="round"';
    if (o === 'tee' || o === 'turtle') {
      h += fill(torso, fillC, line);
      if (o === 'turtle') h += fill('M174 300 L226 300 L232 346 C214 356 186 356 168 346 Z', lt(c, 0.05), line) + '<path d="M176 318 L224 318 M174 332 L226 332" stroke="' + dk(c, 0.3) + '" stroke-width="2" fill="none"/>';
      else h += '<path d="M178 336 C186 352 214 352 222 336" stroke="' + dk(c, 0.55) + '" stroke-width="3" fill="none"/>';
      h += '<path d="M' + (L + 40) + ' 430 C' + (L + 46) + ' 470 ' + (L + 40) + ' 500 ' + (L + 34) + ' 520 M' + (R - 40) + ' 430 C' + (R - 46) + ' 470 ' + (R - 40) + ' 500 ' + (R - 34) + ' 520" stroke="' + dk(c, 0.3) + '" stroke-width="2" fill="none" opacity=".6"/>';
    } else if (o === 'open' || o === 'swimM') {
      /* open shirt (or shirtless for swim): chest shows */
      if (o === 'open') {
        h += fill(torso, fillC, line);
        h += fill('M182 336 L218 336 L214 420 C206 460 194 460 186 420 Z', 'url(#sk' + id + ')');
        h += '<path d="M182 336 L160 360 L176 380 L186 420 M218 336 L240 360 L224 380 L214 420" fill="' + lt(c, 0.15) + '" ' + line + '/>';
        h += '<path d="M190 380 C196 386 204 386 210 380" stroke="' + dk(s.skin, 0.25) + '" stroke-width="2" fill="none" opacity=".7"/>';
      } else {
        h += fill(torso, 'url(#sk' + id + ')', 'stroke="' + dk(s.skin, 0.45) + '" stroke-width="2.5"');
        h += '<path d="M150 404 C170 418 190 414 198 404 M202 404 C210 414 230 418 250 404 M200 410 L200 500 M168 456 C180 462 190 460 196 456 M204 456 C210 460 220 462 232 456" stroke="' + dk(s.skin, 0.28) + '" stroke-width="2.4" fill="none" opacity=".75" stroke-linecap="round"/>';
        h += '<path d="M' + (L + 50) + ' ' + (sy - 4) + ' C' + (L + 70) + ' ' + (sy + 20) + ' ' + (L + 76) + ' ' + (sy + 40) + ' ' + (L + 70) + ' ' + (sy + 60) + ' M' + (R - 50) + ' ' + (sy - 4) + ' C' + (R - 70) + ' ' + (sy + 20) + ' ' + (R - 76) + ' ' + (sy + 40) + ' ' + (R - 70) + ' ' + (sy + 60) + '" stroke="' + dk(s.skin, 0.25) + '" stroke-width="2" fill="none" opacity=".6"/>';
        h += '<path d="M170 350 C184 362 216 362 230 350" stroke="' + dk(s.skin, 0.3) + '" stroke-width="2" fill="none" opacity=".6"/>';
      }
    } else if (o === 'hoodie') {
      h += fill(torso, fillC, line);
      h += fill('M150 352 C160 316 240 316 250 352 C236 372 164 372 150 352 Z', dk(c, 0.15), line);
      h += '<path d="M188 366 L184 430 M212 366 L216 430" stroke="' + c2 + '" stroke-width="4" stroke-linecap="round"/><circle cx="184" cy="434" r="4" fill="' + c2 + '"/><circle cx="216" cy="434" r="4" fill="' + c2 + '"/>';
      h += fill('M150 470 L250 470 L256 520 L144 520 Z', dk(c, 0.12), line);
    } else if (o === 'blazer' || o === 'jacket') {
      var inner = o === 'blazer' ? '#f4f2f8' : (s.outfit2 || '#1a1a22');
      h += fill(torso, inner, line);
      if (o === 'blazer') h += fill('M192 340 L208 340 L212 360 L204 440 L196 440 L188 360 Z', s.accent || '#8a2a3a', 'stroke="' + dk(s.accent || '#8a2a3a', 0.4) + '" stroke-width="2"');
      h += fill('M' + (L - 6) + ' 520 C' + L + ' ' + (sy + 40) + ' ' + (L + 14) + ' ' + (sy + 6) + ' ' + (L + 50) + ' ' + (sy - 4) + ' C152 352 168 344 180 338 L170 372 L188 392 L176 520 Z', fillC, line);
      h += fill('M' + (R + 6) + ' 520 C' + R + ' ' + (sy + 40) + ' ' + (R - 14) + ' ' + (sy + 6) + ' ' + (R - 50) + ' ' + (sy - 4) + ' C248 352 232 344 220 338 L230 372 L212 392 L224 520 Z', fillC, line);
      if (o === 'jacket') h += '<path d="M176 520 L188 392 M224 520 L212 392" stroke="#c8c8d0" stroke-width="2" opacity=".7"/><circle cx="' + (L + 60) + '" cy="' + (sy + 30) + '" r="3" fill="#c8c8d0"/>';
    } else if (o === 'tank' || o === 'swimF' || o === 'dress') {
      h += fill(torso, 'url(#sk' + id + ')', 'stroke="' + dk(s.skin, 0.45) + '" stroke-width="2.5"');
      h += '<path d="M168 352 C184 364 216 364 232 352" stroke="' + dk(s.skin, 0.3) + '" stroke-width="2" fill="none" opacity=".55"/>';
      if (o === 'swimF') {
        h += fill('M150 430 C160 404 192 404 198 426 C200 444 160 452 150 430 Z M250 430 C240 404 208 404 202 426 C200 444 240 452 250 430 Z', fillC, line);
        h += '<path d="M162 412 L176 352 M238 412 L224 352" stroke="' + c + '" stroke-width="4"/>';
      } else {
        var top = o === 'dress' ? 398 : 392;
        h += fill('M' + (L + 30) + ' 520 C' + (L + 34) + ' 470 ' + (L + 40) + ' 430 148 ' + top + ' C176 412 224 412 252 ' + top + ' C' + (R - 40) + ' 430 ' + (R - 34) + ' 470 ' + (R - 30) + ' 520 Z', fillC, line);
        h += '<path d="M158 ' + (top + 2) + ' L170 350 M242 ' + (top + 2) + ' L230 350" stroke="' + c + '" stroke-width="' + (o === 'dress' ? 4 : 9) + '" stroke-linecap="round"/>';
        if (o === 'dress') h += '<path d="M156 404 C176 420 224 420 244 404" stroke="' + c2 + '" stroke-width="3" fill="none"/>';
      }
    } else if (o === 'kimono') {
      h += fill(torso, fillC, line);
      h += fill('M182 336 L230 470 L250 470 L222 336 Z', c2, line) + fill('M218 336 L170 470 L150 470 L178 336 Z', lt(c2, 0.2), line);
      h += fill('M' + (L + 20) + ' 470 L' + (R - 20) + ' 470 L' + (R - 16) + ' 500 L' + (L + 16) + ' 500 Z', s.accent || '#c83a4a', line);
    }
    return h;
  }

  /* ---------------- eyes ---------------- */
  function eye(cx, cy, s, e, side, id, open) {
    var f = s.g === 'f', shp = s.eyeShape || (f ? 'soft' : 'sharp');
    var W = f ? 37 : 35, H = shp === 'round' ? 46 : (shp === 'soft' ? 40 : (shp === 'cool' ? 27 : 32));
    if (f) H += 4;
    var ec = s.eyeColor || '#4a6aff', line = '#24131f', lineC = mix(line, dk(s.hairColor || '#2a2232', 0.3), 0.3);
    var tilt = (e.bt || 0) * 0.45, droop = shp === 'cool' ? 6 : (shp === 'sharp' ? 4 : -2);
    var hgt = H * Math.max(0.04, open);
    var inX = cx - side * W * 0.78, outX = cx + side * W, topY = cy - hgt * 0.62, botY = cy + hgt * 0.38;
    var peakX = cx - side * W * 0.05, outTop = cy - hgt * 0.32 + droop * 0.5 - tilt * 0.3;
    var g = '<g>';
    if (open < 0.2) {
      var arc = e.arc ? -1 : 1;
      g += '<path d="M' + inX + ' ' + (cy + 2) + ' Q' + cx + ' ' + (cy - 14 * arc) + ' ' + outX + ' ' + (cy + 4) + '" stroke="' + lineC + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
      g += '<path d="M' + outX + ' ' + (cy + 4) + ' l' + (side * 10) + ' -5" stroke="' + lineC + '" stroke-width="3.5" stroke-linecap="round"/>';
      return g + '</g>';
    }
    var topCurve = 'M' + inX + ' ' + (cy + 3) + ' C' + (inX + side * 4) + ' ' + (topY + 6 + tilt * 0.4) + ' ' + (peakX - side * 14) + ' ' + (topY - 1 + tilt * 0.5) + ' ' + peakX + ' ' + (topY - 2 + tilt * 0.2) + ' C' + (cx + side * W * 0.55) + ' ' + (topY - 2 - tilt * 0.2) + ' ' + (outX - side * 2) + ' ' + (outTop - 4) + ' ' + outX + ' ' + outTop;
    var sclera = topCurve + ' C' + (outX - side * 3) + ' ' + (botY - 2) + ' ' + (cx + side * 6) + ' ' + (botY + 3) + ' ' + cx + ' ' + (botY + 3) + ' C' + (inX + side * 10) + ' ' + (botY + 3) + ' ' + (inX + side * 2) + ' ' + (cy + 10) + ' ' + inX + ' ' + (cy + 3) + ' Z';
    g += '<clipPath id="ec' + id + side + '"><path d="' + sclera + '"/></clipPath>';
    g += '<path d="' + sclera + '" fill="#fbf7fb"/>';
    var look = e.look ? 6 : (e.side ? -7 : 0), ir = (f ? 19 : 17) * (shp === 'cool' ? 0.92 : 1), icx = cx + look + side * 1.5, icy = cy + 1;
    g += '<g clip-path="url(#ec' + id + side + ')">';
    g += '<path d="' + sclera + '" fill="' + mix(s.skin || '#f6d2b8', '#7a5a9a', 0.35) + '" opacity=".35" transform="translate(0 ' + (hgt * 0.22) + ') scale(1 0.9)" transform-origin="' + cx + ' ' + topY + '"/>';
    g += '<ellipse cx="' + icx + '" cy="' + icy + '" rx="' + ir + '" ry="' + (ir * 1.3) + '" fill="url(#ir' + id + ')"/>';
    for (var k = 0; k < 10; k++) { var a = k / 10 * Math.PI * 2; g += '<path d="M' + (icx + Math.cos(a) * ir * 0.45).toFixed(1) + ' ' + (icy + Math.sin(a) * ir * 0.58).toFixed(1) + ' L' + (icx + Math.cos(a) * ir * 0.92).toFixed(1) + ' ' + (icy + Math.sin(a) * ir * 1.2).toFixed(1) + '" stroke="' + lt(ec, 0.45) + '" stroke-width="1.3" opacity=".45"/>'; }
    g += '<ellipse cx="' + icx + '" cy="' + icy + '" rx="' + ir + '" ry="' + (ir * 1.3) + '" fill="none" stroke="' + dk(ec, 0.65) + '" stroke-width="2.4"/>';
    g += '<ellipse cx="' + icx + '" cy="' + (icy + 1) + '" rx="' + (ir * (e.small ? 0.26 : 0.4)) + '" ry="' + (ir * (e.small ? 0.36 : 0.6)) + '" fill="' + dk(ec, 0.85) + '"/>';
    g += '<ellipse cx="' + icx + '" cy="' + (icy - ir * 0.95) + '" rx="' + (ir * 1.2) + '" ry="' + (ir * 0.7) + '" fill="' + dk(ec, 0.7) + '" opacity=".6"/>';
    g += '<ellipse cx="' + icx + '" cy="' + (icy + ir * 0.7) + '" rx="' + (ir * 0.62) + '" ry="' + (ir * 0.34) + '" fill="' + lt(ec, 0.6) + '" opacity=".55"/>';
    g += '<ellipse cx="' + (icx - side * ir * 0.38) + '" cy="' + (icy - ir * 0.5) + '" rx="' + (ir * 0.34) + '" ry="' + (ir * 0.28) + '" fill="#fff"/>';
    g += '<circle cx="' + (icx + side * ir * 0.4) + '" cy="' + (icy + ir * 0.42) + '" r="' + (ir * 0.14) + '" fill="#fff"/>';
    g += '<circle cx="' + (icx - side * ir * 0.1) + '" cy="' + (icy + ir * 0.75) + '" r="' + (ir * 0.07) + '" fill="#fff" opacity=".8"/>';
    g += '</g>';
    /* upper lid: thick, tapered, heavier at the outer end */
    var lw = f ? 7.5 : 7;
    g += '<path d="' + topCurve + '" stroke="' + lineC + '" stroke-width="' + lw + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
    g += '<path d="M' + (peakX + side * 6) + ' ' + (topY - 1) + ' C' + (cx + side * W * 0.6) + ' ' + (topY + 1) + ' ' + (outX - side * 2) + ' ' + (outTop - 2) + ' ' + (outX + side * (f ? 9 : 4)) + ' ' + (outTop + (f ? -5 : 3)) + '" stroke="' + lineC + '" stroke-width="' + (lw + 3) + '" fill="none" stroke-linecap="round"/>';
    if (f) g += '<path d="M' + (outX - side * 4) + ' ' + (outTop - 3) + ' l' + (side * 12) + ' -8 M' + (outX - side * 12) + ' ' + (outTop - 6) + ' l' + (side * 9) + ' -10" stroke="' + lineC + '" stroke-width="3" stroke-linecap="round"/>';
    /* lower lid: only the outer two thirds, soft */
    g += '<path d="M' + (outX - side * 2) + ' ' + (outTop + 6) + ' C' + (outX - side * 5) + ' ' + (botY) + ' ' + (cx + side * 8) + ' ' + (botY + 3) + ' ' + (cx - side * 8) + ' ' + (botY + 2) + '" stroke="' + mix(lineC, '#c05070', 0.35) + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
    /* crease */
    g += '<path d="M' + (peakX - side * 6) + ' ' + (topY - 11 + tilt * 0.3) + ' Q' + (cx + side * W * 0.5) + ' ' + (topY - 13) + ' ' + (outX - side * 6) + ' ' + (outTop - 10) + '" stroke="' + dk(s.skin || '#f6d2b8', 0.45) + '" stroke-width="1.8" fill="none" opacity=".55" stroke-linecap="round"/>';
    return g + '</g>';
  }

  function mouth(e, s, open) {
    var m = open ? (e.m === 'laugh' || e.m === 'grin' ? e.m : 'talk') : e.m, lip = dk(s.skin, 0.5), y = 268, inner = '#6a2232';
    if (m === 'flat') return '<path d="M190 ' + y + ' Q200 ' + (y + 1.5) + ' 210 ' + y + '" stroke="' + lip + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
    if (m === 'smile') return '<path d="M186 ' + (y - 2) + ' Q200 ' + (y + 8) + ' 214 ' + (y - 2) + '" stroke="' + lip + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
    if (m === 'smirk') return '<path d="M188 ' + (y + 1) + ' Q202 ' + (y + 4) + ' 214 ' + (y - 4) + '" stroke="' + lip + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
    if (m === 'small') return '<path d="M195 ' + (y + 1) + ' Q200 ' + (y + 3) + ' 205 ' + (y + 1) + '" stroke="' + lip + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
    if (m === 'frown') return '<path d="M189 ' + (y + 3) + ' Q200 ' + (y - 3) + ' 211 ' + (y + 3) + '" stroke="' + lip + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
    if (m === 'tight') return '<path d="M188 ' + (y + 1) + ' L212 ' + (y + 1) + '" stroke="' + lip + '" stroke-width="3" stroke-linecap="round"/><path d="M184 ' + (y - 1) + ' l4 3 M216 ' + (y - 1) + ' l-4 3" stroke="' + lip + '" stroke-width="2"/>';
    if (m === 'side') return '<path d="M196 ' + (y + 1) + ' Q205 ' + (y + 3) + ' 212 ' + (y - 1) + '" stroke="' + lip + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
    if (m === 'o') return '<ellipse cx="200" cy="' + (y + 3) + '" rx="6" ry="8" fill="' + inner + '" stroke="' + lip + '" stroke-width="2"/>';
    if (m === 'grin' || m === 'laugh') return '<path d="M184 ' + (y - 3) + ' Q200 ' + (y - 1) + ' 216 ' + (y - 3) + ' Q212 ' + (y + 15) + ' 200 ' + (y + 16) + ' Q188 ' + (y + 15) + ' 184 ' + (y - 3) + ' Z" fill="' + inner + '" stroke="' + lip + '" stroke-width="2"/><path d="M187 ' + (y - 2) + ' Q200 ' + y + ' 213 ' + (y - 2) + ' L211 ' + (y + 2) + ' Q200 ' + (y + 4) + ' 189 ' + (y + 2) + ' Z" fill="#fff"/><path d="M192 ' + (y + 11) + ' Q200 ' + (y + 7) + ' 208 ' + (y + 11) + '" fill="#e0707a"/>';
    /* talking */
    return '<path d="M190 ' + (y - 1) + ' Q200 ' + (y + 1) + ' 210 ' + (y - 1) + ' Q207 ' + (y + 10) + ' 200 ' + (y + 10) + ' Q193 ' + (y + 10) + ' 190 ' + (y - 1) + ' Z" fill="' + inner + '" stroke="' + lip + '" stroke-width="2"/>';
  }

  /* ---------------- whole figure ---------------- */
  function build(s, emo, st) {
    var id = st.id, r = rng(s.seed || 7), e = EM[emo] || EM.neutral, f = s.g === 'f';
    var skin = s.skin || '#f6d2b8', hc = s.hairColor || '#2a2232', hp = hairParts(s, r), body = bodyPath(s);
    var o = e.wink ? [1, 0.05] : [e.o * st.blink, e.o * st.blink];
    var d = '<defs>' +
      '<linearGradient id="sk' + id + '" x1="0" x2="1"><stop offset="0" stop-color="' + lt(skin, 0.08) + '"/><stop offset=".6" stop-color="' + skin + '"/><stop offset="1" stop-color="' + mix(skin, '#c06070', 0.22) + '"/></linearGradient>' +
      '<linearGradient id="hr' + id + '" gradientUnits="userSpaceOnUse" x1="200" y1="50" x2="200" y2="330"><stop offset="0" stop-color="' + lt(hc, 0.22) + '"/><stop offset=".3" stop-color="' + hc + '"/><stop offset=".6" stop-color="' + hc + '"/><stop offset=".61" stop-color="' + dk(hc, 0.14) + '"/><stop offset="1" stop-color="' + dk(hc, 0.45) + '"/></linearGradient>' +
      '<linearGradient id="ir' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + dk(s.eyeColor || '#4a6aff', 0.7) + '"/><stop offset=".45" stop-color="' + dk(s.eyeColor || '#4a6aff', 0.15) + '"/><stop offset=".8" stop-color="' + (s.eyeColor || '#4a6aff') + '"/><stop offset="1" stop-color="' + lt(s.eyeColor || '#4a6aff', 0.5) + '"/></linearGradient>' +
      '<radialGradient id="bl' + id + '"><stop offset="0" stop-color="#ff7a8a" stop-opacity=".75"/><stop offset="1" stop-color="#ff7a8a" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="rim' + id + '" x1="0" x2="1"><stop offset=".8" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".35"/></linearGradient>' +
      '</defs>';
    var out = d;
    var hairLine = 'stroke="' + dk(hc, 0.6) + '" stroke-width="2.4" stroke-linejoin="round"';
    /* back hair */
    if (hp.back) out += '<path d="' + hp.back + '" fill="' + dk(hc, 0.12) + '" ' + hairLine + '/>';
    if (hp.extra && (hp.st === 'pony' || hp.st === 'twin')) out += '<path d="' + hp.extra + '" fill="url(#hr' + id + ')" ' + hairLine + '/>';
    /* body + outfit */
    out += '<g class="body">';
    out += '<path d="M176 250 L176 330 C186 342 214 342 224 330 L224 250 Z" fill="url(#sk' + id + ')" stroke="' + dk(skin, 0.45) + '" stroke-width="2.2"/>';
    out += '<path d="M176 286 C188 300 212 300 224 286 L224 300 C212 314 188 314 176 300 Z" fill="' + mix(skin, '#8a3a5a', 0.28) + '" opacity=".6"/>';
    out += '<path d="' + body.path + '" fill="url(#sk' + id + ')" stroke="' + dk(skin, 0.45) + '" stroke-width="2.2"/>';
    out += outfitSVG(s, body, id);
    if (s.acc && s.acc.indexOf('chain') >= 0) out += '<path d="M174 330 C180 372 220 372 226 330" stroke="#d8c890" stroke-width="2.4" fill="none"/><circle cx="200" cy="366" r="5" fill="#e8d8a0" stroke="#8a7a40"/>';
    if (s.acc && s.acc.indexOf('pendant') >= 0) out += '<path d="M178 330 C184 380 216 380 222 330" stroke="#c8c8d8" stroke-width="1.6" fill="none"/><path d="M200 372 l6 10 l-6 10 l-6 -10 Z" fill="' + (s.accent || '#7ad0ff') + '" stroke="#fff" stroke-width="1"/>';
    out += '</g>';
    /* head */
    var jaw = f ? 'M130 162 C128 116 158 90 200 88 C242 90 272 116 270 162 C270 204 262 234 242 258 C228 276 214 290 200 294 C186 290 172 276 158 258 C138 234 130 204 130 162 Z'
      : 'M130 160 C128 114 158 88 200 86 C242 88 272 114 270 160 C270 204 266 232 252 252 L214 292 Q200 302 186 292 L148 252 C134 232 130 204 130 160 Z';
    out += '<g class="head">';
    /* ears */
    out += '<path d="M128 188 C112 178 108 204 116 220 C122 232 132 232 136 226 Z M272 188 C288 178 292 204 284 220 C278 232 268 232 264 226 Z" fill="' + mix(skin, '#c06070', 0.12) + '" stroke="' + dk(skin, 0.45) + '" stroke-width="2"/>';
    if (s.acc && s.acc.indexOf('earring') >= 0) out += '<circle cx="120" cy="230" r="4" fill="#e8d8a0" stroke="#8a7a40"/><circle cx="280" cy="230" r="4" fill="#e8d8a0" stroke="#8a7a40"/>';
    if (s.acc && s.acc.indexOf('hoop') >= 0) out += '<circle cx="118" cy="236" r="8" fill="none" stroke="#e8c870" stroke-width="2.4"/><circle cx="282" cy="236" r="8" fill="none" stroke="#e8c870" stroke-width="2.4"/>';
    out += '<path d="' + jaw + '" fill="url(#sk' + id + ')" stroke="' + dk(skin, 0.5) + '" stroke-width="2.4"/>';
    out += '<path d="' + jaw + '" fill="url(#rim' + id + ')"/>';
    out += '<clipPath id="jc' + id + '"><path d="' + jaw + '"/></clipPath><g clip-path="url(#jc' + id + ')"><path d="M246 150 C262 190 258 236 226 270 L200 300 L300 300 L300 150 Z" fill="' + mix(skin, '#8a3a6a', 0.3) + '" opacity=".38"/></g>';
    out += '<path d="M178 290 L200 302 L222 290 L224 318 C212 312 188 312 176 318 Z" fill="' + mix(skin, '#6a2a5a', 0.4) + '" opacity=".5"/>';
    /* cheek shadow + hairline shadow */
    out += '<path d="M134 200 C140 240 160 268 186 286 C160 262 146 236 140 200 Z" fill="' + mix(skin, '#a04a6a', 0.25) + '" opacity=".35"/>';
    out += '<path d="M130 150 C150 172 250 172 270 150 L270 175 C240 190 160 190 130 175 Z" fill="' + mix(skin, '#6a2a5a', 0.35) + '" opacity=".28"/>';
    /* blush */
    if (e.bl) out += '<ellipse cx="156" cy="238" rx="22" ry="10" fill="url(#bl' + id + ')" opacity="' + e.bl + '"/><ellipse cx="244" cy="238" rx="22" ry="10" fill="url(#bl' + id + ')" opacity="' + e.bl + '"/>' + (e.bl > 0.5 ? '<path d="M146 236 l6 -6 M154 238 l6 -6 M240 236 l6 -6 M248 238 l6 -6" stroke="#e05a7a" stroke-width="1.6" opacity=".7"/>' : '');
    /* nose */
    out += '<path d="M202 226 Q205 240 199 246" stroke="' + mix(skin, '#8a3a4a', 0.4) + '" stroke-width="2" fill="none" stroke-linecap="round" opacity=".75"/><path d="M196 248 Q201 250 205 248" stroke="' + mix(skin, '#8a3a4a', 0.35) + '" stroke-width="1.6" fill="none" opacity=".6"/>';
    /* eyes */
    out += '<g class="eyes">' + eye(160, 210, s, e, -1, id, o[0]) + eye(240, 210, s, e, 1, id, o[1]) + '</g>';
    /* brows */
    var bt = e.bt || 0, by = (e.by || 0) + 170, bw = f ? 2.8 : 4.2, bc = dk(hc, 0.3);
    out += '<path d="M' + 136 + ' ' + (by + 6 - bt * 0.1) + ' Q' + 158 + ' ' + (by - 4 - bt * 0.05) + ' ' + 184 + ' ' + (by + bt * 0.55) + '" stroke="' + bc + '" stroke-width="' + bw + '" fill="none" stroke-linecap="round"/>';
    out += '<path d="M' + 264 + ' ' + (by + 6 - bt * 0.1) + ' Q' + 242 + ' ' + (by - 4 - bt * 0.05) + ' ' + 216 + ' ' + (by + bt * 0.55) + '" stroke="' + bc + '" stroke-width="' + bw + '" fill="none" stroke-linecap="round"/>';
    if (s.mole) out += '<circle cx="' + (s.mole === 'l' ? 172 : 232) + '" cy="252" r="2" fill="#4a2a2a"/>';
    out += '<g class="mouth">' + mouth(e, s, st.talk) + '</g>';
    if (s.scar === 'lip') out += '<path d="M208 256 L214 276" stroke="' + mix(skin, '#c88a8a', 0.6) + '" stroke-width="2.4" stroke-linecap="round"/>';
    if (s.scar === 'brow') out += '<path d="M244 168 L252 196" stroke="' + mix(skin, '#c88a8a', 0.6) + '" stroke-width="2.6" stroke-linecap="round"/>';
    if (s.scar === 'cheek') out += '<path d="M244 236 L262 230 M248 242 L262 238" stroke="' + mix(skin, '#c88a8a', 0.6) + '" stroke-width="2" stroke-linecap="round"/>';
    if (e.m === 'tight' || emo === 'shock') out += '<path d="M276 150 C282 160 282 170 276 172 C270 170 270 160 276 150 Z" fill="#bfe6ff" stroke="#6aa8d8" stroke-width="1.5" opacity="' + (emo === 'shock' ? 1 : 0) + '"/>';
    /* hair front: outline pass, then fill pass, so only the silhouette is outlined */
    var front = hp.spikes.concat([hp.crown], hp.sides, hp.bangs, hp.extra && hp.st === 'bun' ? [hp.extra] : []);
    out += '<g>' + front.map(function (p) { return '<path d="' + p + '" fill="none" stroke="' + mix(dk(hc, 0.75), '#140a18', 0.5) + '" stroke-width="6" stroke-linejoin="round"/>'; }).join('') + '</g>';
    /* shadow the hair throws on the forehead */
    out += '<g opacity=".32">' + hp.bangs.map(function (p) { return '<path d="' + p + '" fill="' + mix(skin, '#5a1a4a', 0.55) + '" transform="translate(3 9)"/>'; }).join('') + '</g>';
    out += '<g>' + front.map(function (p) { return '<path d="' + p + '" fill="url(#hr' + id + ')"/>'; }).join('') + '</g>';
    /* inner strand lines and an angel-ring highlight */
    out += '<g opacity=".22">' + hp.bangs.map(function (p, i) { var m = p.match(/Q([\d.]+) ([\d.]+) ([\d.]+) ([\d.]+)/); return m ? '<path d="M' + (+m[3] + (i % 2 ? 4 : -4)) + ' ' + (+m[4] - 30) + ' Q' + m[1] + ' ' + m[2] + ' ' + m[1] + ' ' + (+m[2] - 30) + '" stroke="' + dk(hc, 0.4) + '" stroke-width="1.6" fill="none"/>' : ''; }).join('') + '</g>';
    var shine = lt(hc, 0.6);
    if (hp.st !== 'buzz' && hp.st !== 'slick') { var a0 = Math.PI * 1.22, a1 = Math.PI * 1.78, R1 = 80, cy0 = 170; out += '<path d="M' + (200 + Math.cos(a0) * R1).toFixed(1) + ' ' + (cy0 + Math.sin(a0) * R1 * 0.9).toFixed(1) + ' A' + R1 + ' ' + (R1 * 0.9) + ' 0 0 1 ' + (200 + Math.cos(a1) * R1).toFixed(1) + ' ' + (cy0 + Math.sin(a1) * R1 * 0.9).toFixed(1) + '" stroke="' + shine + '" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="26 9 14 11 30 8 18 12" opacity=".5"/>'; }
    /* accessories on the head */
    if (s.acc && s.acc.indexOf('glasses') >= 0) out += '<g fill="none" stroke="#2a2030" stroke-width="3"><rect x="132" y="190" width="58" height="36" rx="10"/><rect x="210" y="190" width="58" height="36" rx="10"/><path d="M190 204 L210 204"/></g>';
    if (s.acc && s.acc.indexOf('shades') >= 0) out += '<g><path d="M128 196 L196 196 C196 224 180 232 160 232 C138 232 128 218 128 196 Z M204 196 L272 196 C272 218 262 232 240 232 C220 232 204 224 204 196 Z" fill="#141018" opacity=".92"/><path d="M196 200 L204 200" stroke="#141018" stroke-width="4"/><path d="M140 202 L156 202 M216 202 L232 202" stroke="#fff" stroke-width="3" opacity=".35"/></g>';
    if (s.acc && s.acc.indexOf('shadesUp') >= 0) out += '<g transform="translate(0,-96)"><path d="M128 196 L196 196 C196 220 180 226 160 226 C138 226 128 214 128 196 Z M204 196 L272 196 C272 214 262 226 240 226 C220 226 204 220 204 196 Z" fill="#141018"/><path d="M196 200 L204 200" stroke="#141018" stroke-width="4"/></g>';
    if (s.acc && s.acc.indexOf('band') >= 0) out += '<path d="M118 132 C150 112 250 112 282 132 L280 146 C250 128 150 128 120 146 Z" fill="' + (s.accent || '#e8e8f0') + '" stroke="' + dk(s.accent || '#e8e8f0', 0.5) + '" stroke-width="2"/>';
    if (s.acc && s.acc.indexOf('flower') >= 0) out += '<g transform="translate(270,118)">' + [0, 72, 144, 216, 288].map(function (a) { return '<ellipse cx="0" cy="-10" rx="7" ry="11" fill="#ffb8d0" stroke="#d86a90" stroke-width="1.2" transform="rotate(' + a + ')"/>'; }).join('') + '<circle r="5" fill="#ffe27a"/></g>';
    out += '</g>';
    return out;
  }

  A.portrait = function (el, spec, emo) {
    var st = { id: 'a' + (++UID), blink: 1, talk: false, emo: emo || 'neutral', alive: true, tt: null };
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 400 520'); svg.setAttribute('class', 'anime');
    svg.style.width = '100%'; svg.style.height = '100%'; svg.style.overflow = 'visible';
    el.appendChild(svg);
    function draw() { svg.innerHTML = '<g class="breath">' + build(spec, st.emo, st) + '</g>'; }
    draw();
    /* idle: blink and breathe */
    var bt = setInterval(function () { if (!st.alive) return; st.blink = 0.05; draw(); setTimeout(function () { st.blink = 1; draw(); }, 110); }, 3200 + Math.random() * 1800);
    var t0 = performance.now(), raf;
    function breathe() { if (!st.alive) return; var k = (performance.now() - t0) / 1000; var g = svg.firstChild; if (g) g.setAttribute('transform', 'translate(0 ' + (Math.sin(k * 1.6) * 2.2).toFixed(2) + ') rotate(' + (Math.sin(k * 0.7) * 0.6).toFixed(2) + ' 200 520)'); raf = requestAnimationFrame(breathe); }
    breathe();
    return {
      svg: svg, spec: spec,
      set: function (e) { st.emo = e || 'neutral'; draw(); },
      talk: function (ms) { clearInterval(st.tt); var on = false, end = Date.now() + (ms || 1200); st.tt = setInterval(function () { if (Date.now() > end) { clearInterval(st.tt); st.talk = false; draw(); return; } on = !on; st.talk = on; draw(); }, 110); },
      stop: function () { clearInterval(st.tt); st.talk = false; draw(); },
      kill: function () { st.alive = false; clearInterval(bt); clearInterval(st.tt); cancelAnimationFrame(raf); svg.remove(); }
    };
  };
  /* render once to a data URL (for thumbnails) */
  A.dataURL = function (spec, emo) {
    var st = { id: 'd' + (++UID), blink: 1, talk: false };
    var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 520">' + build(spec, emo || 'smile', st) + '</svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
  };
})();
