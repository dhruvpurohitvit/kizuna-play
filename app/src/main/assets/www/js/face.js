/* FACE: anime-style animated portraits, drawn as SVG. Blinks, talks, and shows feelings.
   FACE.portrait(el, spec) -> { set(emotion), talk(ms), stop(), spec }
   spec: { skin, hair, hairColor, eyes, eyeColor, brows, g:'f'|'m', age:'young'|'adult'|'old', glasses, beard, earrings, outfit, accent } */
(function () {
  var F = window.FACE = {};
  F.SKIN = ['#ffe0c7', '#f6cfae', '#e9b48f', '#d39a74', '#b57a55', '#8d5a3b', '#6b4029'];
  F.HAIRC = ['#1c1520', '#3a2418', '#6b3e1f', '#a8682f', '#d9a05b', '#e8d3a8', '#b8b8c4', '#7a1f2b', '#2b3f7a', '#e86fa0'];
  F.EMOS = ['neutral', 'smile', 'happy', 'sad', 'angry', 'nervous', 'shock', 'smug', 'think', 'cry', 'cold'];

  function shade(hex, a) { var n = parseInt(hex.slice(1), 16), c = function (v) { return Math.max(0, Math.min(255, v + a)); }; return 'rgb(' + c(n >> 16) + ',' + c(n >> 8 & 255) + ',' + c(n & 255) + ')'; }

  /* hair: back layer (behind head) and front layer (bangs) per style */
  var HAIR = {
    bob: { back: 'M44 92 C40 40 80 20 120 22 C160 20 200 40 196 92 L200 170 C200 186 180 190 170 182 L170 120 L70 120 L70 182 C60 190 40 186 40 170 Z', front: 'M58 96 C58 52 90 34 120 34 C152 34 182 52 182 96 C170 78 150 70 136 66 C130 80 112 90 92 92 C100 82 102 74 100 68 C84 74 70 84 58 96 Z' },
    long: { back: 'M40 92 C36 36 80 16 120 18 C160 16 204 36 200 92 L210 250 C190 262 170 250 166 230 L168 130 L72 130 L74 230 C70 250 50 262 30 250 Z', front: 'M56 100 C54 50 90 30 120 30 C150 30 186 50 184 100 C176 84 164 70 140 62 C146 74 146 86 140 96 C128 80 112 70 96 66 C92 80 76 92 56 100 Z' },
    pony: { back: 'M46 92 C42 40 80 22 120 22 C160 22 198 40 194 92 L190 120 C200 150 214 190 196 222 C188 196 180 170 176 150 L64 120 Z', front: 'M58 98 C56 54 88 34 120 34 C152 34 184 54 182 98 C168 80 150 68 120 66 C96 68 72 80 58 98 Z' },
    short: { back: 'M54 96 C50 46 84 26 120 26 C156 26 190 46 186 96 L182 104 L58 104 Z', front: 'M58 92 C60 50 92 30 122 32 C156 32 184 54 182 92 C176 72 160 60 146 58 C150 66 150 74 144 80 C136 66 120 60 104 60 C96 70 80 78 58 92 Z' },
    spiky: { back: 'M54 96 C48 60 60 30 90 22 L100 4 L114 20 L130 2 L140 22 L162 10 L162 32 C186 44 192 70 186 96 Z', front: 'M58 94 L66 60 L80 76 L88 48 L104 70 L116 42 L128 70 L144 46 L152 74 L166 56 L182 94 C170 80 150 74 120 72 C92 72 70 80 58 94 Z' },
    curly: { back: 'M40 100 C26 70 40 30 72 24 C82 8 108 6 120 14 C134 4 160 8 170 24 C200 30 214 70 200 100 C214 120 204 150 186 150 L54 150 C36 150 26 120 40 100 Z', front: 'M56 96 C50 78 60 60 74 56 C76 44 92 38 102 46 C110 36 130 36 138 46 C148 38 166 44 166 58 C180 62 190 78 184 96 C170 84 150 78 120 78 C90 78 70 84 56 96 Z' },
    bun: { back: 'M54 94 C50 46 84 28 120 28 C156 28 190 46 186 94 Z M96 26 C90 4 150 4 144 26 C140 36 100 36 96 26 Z', front: 'M58 96 C58 56 88 38 120 38 C152 38 182 56 182 96 C166 78 146 70 120 70 C94 70 74 78 58 96 Z' },
    bald: { back: '', front: 'M62 84 C70 52 96 40 120 40 C144 40 170 52 178 84 C168 70 150 64 120 64 C90 64 72 70 62 84 Z' },
    side: { back: 'M48 94 C44 44 80 24 120 24 C160 24 196 44 192 94 L190 140 L50 140 Z', front: 'M56 100 C60 50 96 30 130 32 C164 34 186 58 184 96 C170 76 140 60 100 58 C86 70 70 86 56 100 Z' }
  };
  var EYES = {
    round: { w: 26, h: 31, iris: 17 },
    sharp: { w: 27, h: 20, iris: 14 },
    soft: { w: 26, h: 26, iris: 16 },
    narrow: { w: 25, h: 15, iris: 11.5 }
  };
  /* emotion -> eyes open (0..1), brow tilt (deg, + = angry inner down), brow y, mouth key, extras */
  var EM = {
    neutral: { o: 1, bt: 0, by: 0, m: 'flat' },
    smile: { o: .92, bt: -4, by: -1, m: 'smile' },
    happy: { o: .35, bt: -8, by: -4, m: 'grin', blush: 1 },
    sad: { o: .8, bt: -16, by: 2, m: 'frown' },
    angry: { o: .75, bt: 20, by: 5, m: 'snarl' },
    nervous: { o: 1, bt: -12, by: -2, m: 'wobble', sweat: 1 },
    shock: { o: 1.18, bt: -10, by: -8, m: 'o', pupil: .6 },
    smug: { o: .62, bt: 8, by: 0, m: 'smirk' },
    think: { o: .85, bt: 6, by: 0, m: 'side', look: 1 },
    cry: { o: .55, bt: -18, by: 2, m: 'frown', tear: 1 },
    cold: { o: .7, bt: 4, by: 2, m: 'flat', shadow: 1 }
  };
  var MOUTH = {
    flat: 'M108 168 Q120 170 132 168', smile: 'M104 164 Q120 178 136 164', grin: 'M100 162 Q120 186 140 162 Q120 172 100 162 Z',
    frown: 'M106 172 Q120 162 134 172', snarl: 'M104 170 Q112 164 120 168 Q128 164 136 170', wobble: 'M104 169 Q110 165 116 169 Q122 173 128 169 Q132 166 136 169',
    o: 'M114 166 Q120 158 126 166 Q126 178 120 178 Q114 178 114 166 Z', smirk: 'M106 168 Q124 172 136 160', side: 'M112 170 Q122 168 132 166',
    a: 'M106 164 Q120 162 134 164 Q130 182 120 182 Q110 182 106 164 Z', e: 'M104 166 Q120 164 136 166 Q130 176 120 176 Q110 176 104 166 Z', u: 'M114 166 Q120 162 126 166 Q126 174 120 174 Q114 174 114 166 Z'
  };

  var UID = 0;
  F.svg = function (s, em, st) {
    em = EM[em] || EM.neutral; st = st || {};
    var u = 'f' + (++UID);
    var skin = s.skin || F.SKIN[1], hc = s.hairColor || F.HAIRC[1], h = HAIR[s.hair] || HAIR.short, E = EYES[s.eyes] || EYES.round;
    var open = st.blink ? 0.06 : em.o, mouth = st.talk ? MOUTH[st.talk] : MOUTH[em.m];
    var ec = s.eyeColor || '#5a3a2a', out = s.outfit || '#3a3f7a', accent = s.accent || '#ffd35c';
    var look = em.look ? 4 : 0, py = em.pupil || 1, line = shade(skin, -95), hl = shade(hc, -55);
    var fem = s.g === 'f';
    var jaw = fem ? 'M66 100 C66 150 94 190 120 194 C146 190 174 150 174 100 C174 60 150 44 120 44 C90 44 66 60 66 100 Z' : 'M64 98 C64 148 90 194 120 198 C150 194 176 148 176 98 C176 60 150 44 120 44 C90 44 64 60 64 98 Z';
    var o = '<svg viewBox="0 0 240 300" xmlns="http://www.w3.org/2000/svg"><defs>' +
      '<radialGradient id="' + u + 'i" cx=".5" cy=".7" r=".7"><stop offset="0" stop-color="' + shade(ec, 70) + '"/><stop offset=".55" stop-color="' + ec + '"/><stop offset="1" stop-color="' + shade(ec, -70) + '"/></radialGradient>' +
      '<linearGradient id="' + u + 's" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".16"/><stop offset=".3" stop-color="#000" stop-opacity="0"/><stop offset=".75" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient>' +
      '<linearGradient id="' + u + 'h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + shade(hc, 45) + '"/><stop offset=".6" stop-color="' + hc + '"/><stop offset="1" stop-color="' + shade(hc, -30) + '"/></linearGradient>' +
      '<linearGradient id="' + u + 'o" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + shade(out, 30) + '"/><stop offset="1" stop-color="' + shade(out, -35) + '"/></linearGradient>' +
      '</defs>';
    // body + clothes
    o += '<path d="M36 300 C40 238 78 214 120 214 C162 214 200 238 204 300 Z" fill="url(#' + u + 'o)" stroke="' + shade(out, -70) + '" stroke-width="2.5"/>';
    o += '<path d="M120 216 L92 214 L104 250 Z M120 216 L148 214 L136 250 Z" fill="' + shade(out, 20) + '" stroke="' + shade(out, -70) + '" stroke-width="2"/>';
    o += '<path d="M104 192 L104 222 C110 236 130 236 136 222 L136 192 Z" fill="' + shade(skin, -14) + '" stroke="' + line + '" stroke-width="2"/>';
    o += '<path d="M104 200 C112 212 128 212 136 200 L136 194 L104 194 Z" fill="' + shade(skin, -45) + '" opacity=".45"/>';
    if (s.tie) o += '<path d="M114 224 L126 224 L131 266 L120 280 L109 266 Z" fill="' + accent + '" stroke="' + shade(accent, -80) + '" stroke-width="2"/>';
    if (s.badge) o += '<path d="M152 246 l9 0 l3 9 l-7.5 6 l-7.5 -6 z" fill="' + accent + '" stroke="' + shade(accent, -80) + '" stroke-width="1.5"/>';
    // hair back
    if (h.back) o += '<path d="' + h.back + '" fill="' + shade(hc, -22) + '" stroke="' + hl + '" stroke-width="2.5" stroke-linejoin="round"/>';
    // ears + head
    o += '<ellipse cx="65" cy="128" rx="9" ry="14" fill="' + shade(skin, -6) + '" stroke="' + line + '" stroke-width="2"/><ellipse cx="175" cy="128" rx="9" ry="14" fill="' + shade(skin, -6) + '" stroke="' + line + '" stroke-width="2"/>';
    if (s.earrings) o += '<circle cx="64" cy="146" r="4.5" fill="' + accent + '" stroke="' + shade(accent, -80) + '"/><circle cx="176" cy="146" r="4.5" fill="' + accent + '" stroke="' + shade(accent, -80) + '"/>';
    o += '<path d="' + jaw + '" fill="' + skin + '" stroke="' + line + '" stroke-width="2.6"/>';
    o += '<path d="' + jaw + '" fill="url(#' + u + 's)"/>';
    o += '<ellipse cx="120" cy="80" rx="40" ry="18" fill="#fff" opacity=".08"/>';
    if (s.age === 'old') o += '<path d="M82 150 q6 7 13 4 M145 154 q7 3 13 -4 M100 84 q20 -5 40 0 M84 136 q-4 4 -2 10" stroke="' + shade(skin, -55) + '" stroke-width="1.6" fill="none" opacity=".55" stroke-linecap="round"/>';
    if (s.beard) o += '<path d="M70 140 C74 186 100 204 120 204 C140 204 166 186 170 140 C160 170 146 178 120 178 C94 178 80 170 70 140 Z" fill="' + shade(hc, -4) + '" stroke="' + hl + '" stroke-width="2"/>';
    // cheeks
    if (fem || em.blush || s.blush) o += '<ellipse cx="86" cy="148" rx="12" ry="6" fill="#ff6f86" opacity="' + (em.blush ? .42 : .2) + '"/><ellipse cx="154" cy="148" rx="12" ry="6" fill="#ff6f86" opacity="' + (em.blush ? .42 : .2) + '"/>';
    // eyes
    function eye(cx, flip) {
      var hh = E.h * open * (fem ? 1.08 : 1), ry = Math.max(1.4, hh / 2), y = 124, rx = E.w / 2 + (fem ? 1 : 0), g = '';
      if (open > .2) {
        g += '<clipPath id="' + u + 'c' + cx + '"><ellipse cx="' + cx + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '"/></clipPath>';
        g += '<ellipse cx="' + cx + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="#fbfbff"/>';
        g += '<g clip-path="url(#' + u + 'c' + cx + ')">';
        var ir = E.iris / 2 * py + 1.5;
        g += '<ellipse cx="' + (cx + look) + '" cy="' + (y + 1) + '" rx="' + ir + '" ry="' + (ir * 1.12) + '" fill="url(#' + u + 'i)" stroke="' + shade(ec, -90) + '" stroke-width="1.2"/>';
        g += '<ellipse cx="' + (cx + look) + '" cy="' + (y + 2) + '" rx="' + (ir * .45) + '" ry="' + (ir * .55) + '" fill="#120c10"/>';
        g += '<path d="M' + (cx - rx) + ' ' + (y - ry) + ' L' + (cx + rx) + ' ' + (y - ry) + ' L' + (cx + rx) + ' ' + (y - ry + 5) + ' Q' + cx + ' ' + (y - ry + 8) + ' ' + (cx - rx) + ' ' + (y - ry + 5) + ' Z" fill="#000" opacity=".18"/>';
        g += '<circle cx="' + (cx + look - ir * .38) + '" cy="' + (y - ir * .42) + '" r="' + (ir * .32) + '" fill="#fff"/><circle cx="' + (cx + look + ir * .4) + '" cy="' + (y + ir * .45) + '" r="' + (ir * .16) + '" fill="#fff" opacity=".85"/>';
        g += '</g>';
      }
      var lw = fem ? 3.6 : 2.8;
      g += '<path d="M' + (cx - rx - 2) + ' ' + (y - ry + 2) + ' Q' + cx + ' ' + (y - ry - 6) + ' ' + (cx + rx + 2) + ' ' + (y - ry + 2) + '" stroke="#1e1318" stroke-width="' + lw + '" fill="none" stroke-linecap="round"/>';
      if (open > .2) g += '<path d="M' + (cx - rx + 3) + ' ' + (y + ry - .5) + ' Q' + cx + ' ' + (y + ry + 2) + ' ' + (cx + rx - 3) + ' ' + (y + ry - .5) + '" stroke="' + shade(skin, -70) + '" stroke-width="1.3" fill="none" opacity=".7"/>';
      if (fem) g += '<path d="M' + (flip ? cx - rx - 2 : cx + rx + 2) + ' ' + (y - ry + 2) + ' l' + (flip ? -6 : 6) + ' -5" stroke="#1e1318" stroke-width="2.6" stroke-linecap="round"/>';
      return g;
    }
    function brow(cx, side) {
      var t = em.bt * side, y = 100 + em.by + (s.brows === 'high' ? -4 : 0), w = s.brows === 'thick' ? 5 : 3.4;
      return '<path d="M' + (cx - 13) + ' ' + (y + 2) + ' Q' + cx + ' ' + (y - 3) + ' ' + (cx + 13) + ' ' + y + '" stroke="' + shade(hc, -25) + '" stroke-width="' + w + '" fill="none" stroke-linecap="round" transform="rotate(' + t + ' ' + cx + ' ' + y + ')"/>';
    }
    o += eye(96, true) + eye(144, false) + brow(96, 1) + brow(144, -1);
    o += '<path d="M121 140 Q117 150 119 153 Q122 154 124 152" stroke="' + shade(skin, -60) + '" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
    var isFill = /Z$/.test(mouth);
    if (isFill) o += '<path d="' + mouth + '" fill="#6b1f2c" stroke="#4a1420" stroke-width="2" stroke-linejoin="round"/><path d="' + mouth + '" fill="#ff8a9a" opacity=".35" transform="translate(0 4) scale(1 .9)" transform-origin="120 175"/>';
    else o += '<path d="' + mouth + '" stroke="#5a1e2a" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
    if (isFill && (st.talk === 'a' || em.m === 'grin')) o += '<path d="M108 166 Q120 162 132 166 L131 169 Q120 166 109 169 Z" fill="#fff"/>';
    if (fem && !isFill) o += '<path d="' + mouth + '" stroke="#e0607a" stroke-width="1.2" fill="none" opacity=".7" transform="translate(0 1)"/>';
    if (em.sweat) o += '<path d="M178 92 q7 13 0 18 q-7 -5 0 -18 Z" fill="#bfe6ff" stroke="#5aa8e0" stroke-width="1.5"/>';
    if (em.tear) o += '<path d="M90 134 q-4 16 -1 26" stroke="#9fd7ff" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".9"/><path d="M150 134 q4 16 1 26" stroke="#9fd7ff" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".9"/>';
    if (em.shadow) o += '<path d="' + jaw + '" fill="#1a1030" opacity=".18"/>';
    // hair front with anime shine
    o += '<path d="' + h.front + '" fill="url(#' + u + 'h)" stroke="' + hl + '" stroke-width="2.6" stroke-linejoin="round"/>';
    if (s.hair !== 'bald') o += '<path d="M84 68 Q98 57 113 57 M128 57 Q144 58 156 67" stroke="#fff" stroke-width="4.5" fill="none" opacity=".33" stroke-linecap="round"/>';
    if (s.glasses) o += '<g fill="rgba(200,230,255,.12)" stroke="' + (s.glasses === 'gold' ? '#b8913a' : '#1e1e24') + '" stroke-width="3"><rect x="79" y="110" width="34" height="27" rx="10"/><rect x="127" y="110" width="34" height="27" rx="10"/></g><path d="M113 121 L127 121 M79 118 L67 115 M161 118 L173 115" stroke="' + (s.glasses === 'gold' ? '#b8913a' : '#1e1e24') + '" stroke-width="2.6"/><path d="M84 114 l8 -2" stroke="#fff" stroke-width="2" opacity=".6"/>';
    if (s.hat) o += '<path d="M58 70 C70 30 170 30 182 70 L196 76 C196 84 44 84 44 76 Z" fill="' + s.hat + '" stroke="' + shade(s.hat, -60) + '" stroke-width="2.5"/>';
    return o + '</svg>';
  };

  /* A live portrait: blinks on its own, talks with mouth shapes while a line plays */
  F.portrait = function (el, spec) {
    var em = 'neutral', blink = false, talk = null, tTalk = 0, alive = true, P = {};
    function draw() { el.innerHTML = F.svg(spec, em, { blink: blink, talk: talk }); }
    function blinkLoop() { if (!alive) return; setTimeout(function () { if (!alive) return; blink = true; draw(); setTimeout(function () { blink = false; draw(); blinkLoop(); }, 110); }, 1800 + Math.random() * 2600); }
    P.set = function (e) { em = e || 'neutral'; el.classList.remove('emo'); void el.offsetWidth; el.classList.add('emo'); draw(); return P; };
    P.talk = function (ms) {
      clearInterval(tTalk); var end = Date.now() + (ms || 1200), seq = ['a', 'e', null, 'u', 'a', null, 'e', 'o'];
      tTalk = setInterval(function () { if (Date.now() > end) { clearInterval(tTalk); talk = null; draw(); return; } talk = seq[Math.floor(Math.random() * seq.length)]; if (talk === 'o') talk = 'u'; draw(); }, 95);
    };
    P.stop = function () { clearInterval(tTalk); talk = null; draw(); };
    P.kill = function () { alive = false; clearInterval(tTalk); };
    P.spec = spec;
    draw(); blinkLoop();
    return P;
  };

  /* draw a face onto a canvas (for 3D heads) */
  F.toCanvas = function (spec, em, st, size, cb) {
    var img = new Image(), c = document.createElement('canvas'); c.width = c.height = size || 256;
    img.onload = function () { var x = c.getContext('2d'); x.clearRect(0, 0, c.width, c.height); x.drawImage(img, -c.width * 0.1, -c.height * 0.12, c.width * 1.2, c.height * 1.5); cb && cb(c); };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(F.svg(spec, em, st));
    return c;
  };
})();
