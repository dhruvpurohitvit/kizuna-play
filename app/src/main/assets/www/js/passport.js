/* World Passport: 106 places drawn as travel posters, stamps, a world kitchen, a safari and a wish list. */
(function () {
  var $ = function (i) { return document.getElementById(i); }, pg = $('pg'), e = G.esc, D = G.load('passport', { s: {}, w: {}, saf: {}, best: 0 }), KEYS = Object.keys(PLACES), backs = [], TOTAL = 0;
  D.s = D.s || {}; D.w = D.w || {}; D.saf = D.saf || {}; KEYS.forEach(function (k) { TOTAL += PLACES[k].list.length; });
  LOOK.apply(G.C); var X = LW.ctx(G.C), who = X.nm && X.nm !== 'Kizuna' && G.name() ? G.name() : '', two = X.kind === 'partner' || X.kind === 'family';
  G.bar('World Passport', { right: '', onBack: function () { back(); } });
  function save() { G.save('passport', D); }
  function count(k) { return PLACES[k].list.filter(function (p) { return D.s[p[0]]; }).length; }
  function all() { return Object.keys(D.s).length; }
  function title(t) { var h = document.querySelector('.bar h1'); if (h) h.textContent = t; }
  /* pages keep their scroll place when you come back */
  var stack = [], rm = null;
  function open(fn, a) { if (stack.length) stack[stack.length - 1].y = pg.scrollTop; stack.push({ f: fn, a: a, y: 0 }); draw(); }
  function draw() { var s = stack[stack.length - 1]; if (rm) { rm(); rm = null; } if (stack.length > 1) rm = G.pushBack(function () { rm = null; pop(); }); pg.innerHTML = ''; s.f.apply(null, s.a || []); pg.scrollTop = s.y; paint(); }
  var leave = null;
  function pop() { if (leave) { var l = leave; leave = null; l(); } stack.pop(); if (!stack.length) return G.backOrHome(); draw(); }
  function back() { if (stack.length > 1) pop(); else G.backOrHome(); }
  /* posters are only painted when they come into view */
  var io = window.IntersectionObserver ? new IntersectionObserver(function (l) { l.forEach(function (x) { if (x.isIntersecting) { io.unobserve(x.target); one(x.target); } }); }, { rootMargin: '300px' }) : null;
  function find(id) { for (var i = 0; i < KEYS.length; i++) { var l = PLACES[KEYS[i]].list; for (var j = 0; j < l.length; j++) if (l[j][0] === id) return { k: KEYS[i], p: l[j] }; } }
  function one(cv) { var f = find(cv.dataset.p); if (f) POSTER.draw(cv, { id: f.p[0], n: f.p[0], sub: f.p[1] === f.p[0] ? '' : f.p[1], m: f.p[2], s: f.p[7], title: cv.dataset.t !== '0' }); }
  function paint() { pg.querySelectorAll('canvas[data-p]').forEach(function (c) { if (io) io.observe(c); else one(c); }); }
  function tile(p) { return '<button class="ptile" data-go="' + e(p[0]) + '" aria-label="' + e(p[0] + ', ' + p[1]) + '"><canvas data-p="' + e(p[0]) + '"></canvas>' + (D.s[p[0]] ? '<em>Been<br>here</em>' : '') + '</button>'; }
  function tiles() { pg.querySelectorAll('[data-go]').forEach(function (b) { b.onclick = function () { G.sfx('tap'); open(place, [b.dataset.go]); }; }); }
  var CREST = '<svg width="58" height="58" viewBox="0 0 58 58" fill="none" stroke="#f4d9a0" stroke-width="2"><circle cx="29" cy="29" r="23"/><ellipse cx="29" cy="29" rx="10" ry="23"/><path d="M6 29h46M10 17h38M10 41h38"/></svg>';

  function home() {
    title('World Passport'); var n = all(), left = [], nx; KEYS.forEach(function (k) { PLACES[k].list.forEach(function (p) { if (!D.s[p[0]]) left.push(p); }); }); nx = left.length ? left[(new Date().getDate() * 7 + n * 13) % left.length] : null;
    var h = '<div class="wrap"><button class="pbook" id="bk">' + CREST + '<div><b>' + e(who ? who + '’s passport' : 'Your passport') + '</b><span>' + (n ? n + ' of ' + TOTAL + ' stamps' : 'No stamps yet. ' + TOTAL + ' places are waiting.') + '</span></div></button>';
    if (nx) h += '<div class="prow"><h2>Where to today?</h2><button id="rnd">Surprise me</button></div><button class="ptile" style="width:100%" data-go="' + e(nx[0]) + '"><canvas class="pbig" data-p="' + e(nx[0]) + '"></canvas></button>';
    h += '<button class="pfeat" id="sfr"><canvas data-p="Serengeti" data-t="0"></canvas><div><b>Safari drive</b><span>' + (Object.keys(D.saf).length ? Object.keys(D.saf).length + ' of 8 animals in your album' : 'Ride through the savanna and photograph eight animals') + '</span></div></button>';
    h += '<button class="pfeat" id="ktc"><canvas data-p="Marrakech" data-t="0"></canvas><div><b>World kitchen</b><span>Travellers are homesick. Serve each one the taste of home.' + (D.best ? ' Best ' + D.best + '.' : '') + '</span></div></button></div>';
    KEYS.forEach(function (k) { var P = PLACES[k]; h += '<div class="wrap prow"><h2>' + P.n + '</h2><button data-k="' + k + '">' + count(k) + ' of ' + P.list.length + '</button></div><div class="pstrip">' + P.list.map(tile).join('') + '</div>'; });
    pg.innerHTML = h; tiles(); $('bk').onclick = function () { G.sfx('card'); open(book); }; $('sfr').onclick = function () { G.sfx('tap'); safari(); }; $('ktc').onclick = function () { G.sfx('tap'); open(kitchen); };
    if ($('rnd')) $('rnd').onclick = function () { G.sfx('whoosh'); open(place, [left[Math.floor(Math.random() * left.length)][0]]); };
    pg.querySelectorAll('[data-k]').forEach(function (b) { b.onclick = function () { G.sfx('tap'); open(region, [b.dataset.k]); }; });
  }
  function region(k) { var P = PLACES[k]; title(P.n); pg.innerHTML = '<div class="wrap"><p class="lead">' + (count(k) === P.list.length ? 'Every stamp collected.' : count(k) + ' of ' + P.list.length + ' stamps collected.') + '</p><div class="pgrid">' + P.list.map(tile).join('') + '</div></div>'; tiles(); }

  /* hello in the right voice, when the phone has one */
  var LANG = { Japan: 'ja', China: 'zh', Thailand: 'th', Vietnam: 'vi', 'South Korea': 'ko', 'Türkiye': 'tr', France: 'fr', Italy: 'it', Spain: 'es', Greece: 'el', Netherlands: 'nl', Czechia: 'cs', Austria: 'de', Germany: 'de', Portugal: 'pt', Norway: 'nb', Brazil: 'pt', Peru: 'es', Mexico: 'es', Argentina: 'es', Ecuador: 'es', 'United Kingdom': 'en', 'United States': 'en' };
  function place(id) {
    var f = find(id), p = f.p, got = D.s[id], w = D.w[id]; title(id);
    pg.innerHTML = '<div class="wrap"><canvas class="pbig" id="big" data-p="' + e(id) + '"></canvas><dl class="pdl">' + [['See', p[3]], ['Eat', p[4]], ['Say hello', p[5]]].map(function (r, i) { return '<div><dt>' + r[0] + '</dt><dd>' + e(r[1]) + (i === 2 && LANG[p[1]] ? '<button id="say">Hear it</button>' : '') + '</dd></div>'; }).join('') + '</dl><p class="pfact">' + e(p[6]) + '</p>' +
      '<button class="pbtn" id="qz">' + (got ? 'Play the three questions again' : 'Earn the stamp') + '</button><button class="pbtn g' + (w ? ' on' : '') + '" id="ws">' + (w ? 'On ' + (two ? 'our' : 'the') + ' wish list' : two ? 'Let’s go there one day' : 'Add to the wish list') + '</button><button class="pbtn g" id="sv">Save this poster</button></div>';
    if ($('say')) $('say').onclick = function () { LW.speak(p[5].split('·')[0].trim(), LANG[p[1]]); };
    $('qz').onclick = function () { G.sfx('tap'); open(quiz, [id]); };
    $('ws').onclick = function () { if (D.w[id]) delete D.w[id]; else D.w[id] = Date.now(); save(); G.sfx(D.w[id] ? 'good' : 'tap'); G.vib(12); $('ws').classList.toggle('on', !!D.w[id]); $('ws').textContent = D.w[id] ? 'On ' + (two ? 'our' : 'the') + ' wish list' : two ? 'Let’s go there one day' : 'Add to the wish list'; };
    $('sv').onclick = function () { var c = document.createElement('canvas'); POSTER.draw(c, { id: id, n: id, sub: p[1] === id ? '' : p[1], m: p[2], s: p[7], w: 1080, dpr: 1 }); NAMEBG.save(c, 'poster-' + id.toLowerCase().replace(/[^a-z]+/g, '-')); };
  }
  function others(p, col, n) { var pool = []; KEYS.forEach(function (k) { PLACES[k].list.forEach(function (q) { if (q[1] !== p[1] && q[col] !== p[col] && pool.indexOf(q[col]) < 0 && q[col] !== 'Hello' && q[col].indexOf(p[col]) < 0 && p[col].indexOf(q[col]) < 0) pool.push(q[col]); }); }); return G.shuffle(pool).slice(0, n); }
  function quiz(id) {
    var f = find(id), p = f.p, hi = p[5] !== 'Hello' && p[5].indexOf('Hello ·') !== 0, qs = [{ q: 'What would you eat in ' + id + '?', c: 4 }, hi ? { q: 'How would someone in ' + id + ' greet you?', c: 5 } : null, { q: 'What can you see there?', c: 3 }].filter(Boolean), n = 0, ok = 0; title(id);
    if (!hi) qs.push({ q: 'Which one is true?', c: 6 });
    qs.forEach(function (q) { q.o = q.c === 6 ? G.shuffle(PLACES[f.k].list.filter(function (r) { return r[0] !== id && r[6].indexOf(r[0].split(' ')[0]) < 0; })).slice(0, 2).map(function (r) { return r[6]; }) : others(p, q.c, 2); if (q.c === 6) q.q = 'Which one is about ' + id + '?'; q.o = G.shuffle(q.o.concat(p[q.c])); });
    function ask() {
      if (n >= qs.length) return end(); var q = qs[n], done = 0; pg.innerHTML = '<div class="wrap pq"><small>Question ' + (n + 1) + ' of ' + qs.length + '</small><h2>' + e(q.q) + '</h2>' + q.o.map(function (o) { return '<button class="pop">' + e(o) + '</button>'; }).join('') + '</div>'; pg.scrollTop = 0;
      pg.querySelectorAll('.pop').forEach(function (b, i) { b.onclick = function () { if (done) return; done = 1; var y = q.o[i] === p[q.c]; if (y) ok++; b.classList.add(y ? 'ok' : 'no'); pg.querySelectorAll('.pop').forEach(function (c, j) { if (q.o[j] === p[q.c]) c.classList.add('ok'); }); G.sfx(y ? 'good' : 'bad'); G.vib(y ? 12 : 40); n++; setTimeout(function () { if (stack[stack.length - 1].f === quiz) ask(); }, y ? 750 : 1700); }; });
    }
    function end() {
      var pass = ok >= qs.length - 1, nw = pass && !D.s[id]; if (nw) { D.s[id] = Date.now(); save(); } var full = count(f.k) === PLACES[f.k].list.length;
      pg.innerHTML = '<div class="wrap pq" style="text-align:center">' + (pass ? '<div class="pstin" style="width:190px;margin:26px auto;color:' + ink(id) + '">' + stamp(p, 1) + '</div><h2>' + (nw ? 'Stamped' : 'Still know it by heart') + '</h2>' : '<h2 style="margin-top:40px">Not quite</h2>') + '<p class="lead">' + ok + ' of ' + qs.length + ' right. ' + (pass ? (nw && full ? 'That was the last one in ' + e(PLACES[f.k].n) + '.' : nw ? all() + ' of ' + TOTAL + ' places in your passport.' : '') : 'The answers are all on the poster page.') + '</p><button class="pbtn" id="nx">' + (pass ? 'Next place' : 'Read it again') + '</button>' + (pass ? '<button class="pbtn g" id="ho">Back to the world</button>' : '') + '</div>';
      if (pass) { G.sfx('drop'); G.vib([20, 40, 30]); if (nw && full) { G.confetti(70); G.sfx('win'); } } else G.sfx('lose');
      $('nx').onclick = function () { G.sfx('tap'); if (!pass) return pop(); var l = PLACES[f.k].list.filter(function (q) { return !D.s[q[0]]; }); stack.length = 1; if (!l.length) draw(); else open(place, [l[0][0]]); }; if ($('ho')) $('ho').onclick = function () { stack.length = 1; draw(); };
    }
    ask();
  }
  var INK = ['#b03a2a', '#1f6a8a', '#2f7a4a', '#6a3a86', '#a8641a', '#33405a']; function ink(id) { return INK[(id.charCodeAt(0) + id.length) % 6]; }
  function stamp(p, big) { var d = new Date(D.s[p[0]] || Date.now()); return '<div class="pst' + ((p[0].length % 3) ? '' : ' sq') + '" style="color:' + ink(p[0]) + (big ? ';font-size:21px' : ';transform:rotate(' + ((p[0].charCodeAt(1) * 7) % 25 - 12) + 'deg)') + '"><span>' + e(p[0]) + '</span><small' + (big ? ' style="font-size:14px"' : '') + '>' + d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: '2-digit' }) + '</small></div>'; }
  function book() {
    title(who ? who + '’s passport' : 'Your passport'); var ws = Object.keys(D.w).filter(find), n = all(), h = '<div class="wrap"><p class="lead">' + (n ? n + ' of ' + TOTAL + ' places.' : 'Answer three questions about a place to earn its stamp.') + '</p>';
    if (ws.length) h += '<div class="prow"><h2>' + (two ? 'Places to go together' : 'Wish list') + '</h2></div></div><div class="pstrip">' + ws.map(function (id) { return tile(find(id).p); }).join('') + '</div><div class="wrap">';
    KEYS.forEach(function (k) { var P = PLACES[k], g = P.list.filter(function (p) { return D.s[p[0]]; }), m = Math.max(0, Math.min(P.list.length, Math.ceil((g.length + 1) / 3) * 3) - g.length); h += '<div class="prow"><h2>' + P.n + '</h2><span>' + g.length + ' of ' + P.list.length + '</span></div><div class="pstamps">' + g.map(function (p) { return stamp(p); }).join('') + P.list.filter(function (p) { return !D.s[p[0]]; }).slice(0, m).map(function (p) { return '<button class="pst none" data-go="' + e(p[0]) + '">' + e(p[0]) + '</button>'; }).join('') + '</div>'; });
    if (Object.keys(D.saf).length) h += '<div class="prow"><h2>Safari album</h2></div>' + album();
    pg.innerHTML = h + '</div>'; tiles();
  }
  function album() { return '<div class="palb">' + SAFARI.WHO.map(function (a) { var s = D.saf[a[0]]; return '<figure>' + (s ? '<img alt="" src="' + s.i + '">' : '<u></u>') + '<figcaption>' + a[1] + (s ? ' ' + '★'.repeat(s.s) : '') + '</figcaption></figure>'; }).join('') + '</div>'; }

  /* ---- world kitchen: hear where they are from, serve the right dish ---- */
  function kitchen() {
    title('World kitchen'); var t = 75, sc = 0, run = 0, best = D.best || 0, miss = [], last = 0, live = true, used = [], ans, sk, look, mood = 0, tm;
    var pool = []; KEYS.forEach(function (k) { PLACES[k].list.forEach(function (p) { if (k !== 'usa' && p[0] !== 'Antarctica') pool.push(p); }); });
    pg.innerHTML = '<div class="wrap"><div class="kt"><span id="ks">0 served</span><span id="kr"></span></div><div class="ktb"><i id="kbar"></i></div><div class="kc"><canvas id="kv"></canvas><div class="kb" id="ksay"></div></div><div class="kg" id="kg"></div></div>';
    leave = function () { live = false; cancelAnimationFrame(tm); };
    function next() { var p; do p = pool[Math.floor(Math.random() * pool.length)]; while (used.indexOf(p[0]) >= 0); used.push(p[0]); if (used.length > 24) used.shift(); ans = p; mood = 0; look = Math.random() * 1e6 | 0; $('ksay').innerHTML = '<b>' + e(p[5].split('·')[0].trim()) + '!</b>I’m from ' + e(p[0]) + (p[1] !== p[0] ? ', ' + e(p[1]) : '') + '.'; var o = G.shuffle(others(p, 4, run > 7 ? 3 : 3).concat(p[4])); $('kg').innerHTML = o.map(function (x) { return '<button class="pop">' + e(x) + '</button>'; }).join(''); var done = 0;
      $('kg').querySelectorAll('.pop').forEach(function (b, i) { b.onclick = function () { if (done || !live) return; done = 1; if (o[i] === p[4]) { run++; sc++; t = Math.min(75, t + Math.max(1.5, 4 - sc * 0.12)); mood = 1; b.classList.add('ok'); G.sfx(run % 5 ? 'coin' : 'good'); G.vib(10); setTimeout(go, 520); } else { run = 0; t -= 5; mood = -1; miss.push(p); b.classList.add('no'); $('kg').querySelectorAll('.pop')[o.indexOf(p[4])].classList.add('ok'); G.sfx('bad'); G.vib(50); setTimeout(go, 1500); } $('ks').textContent = sc + ' served'; $('kr').textContent = run > 2 ? run + ' in a row' : ''; }; }); }
    function go() { if (live) next(); }
    function end() { live = false; leave = null; if (sc > best) { D.best = sc; save(); } var m = miss.slice(-4); pg.innerHTML = '<div class="wrap pq" style="text-align:center"><h2 style="margin-top:22px">' + (sc > best && best ? 'New best: ' + sc : sc + ' travellers fed') + '</h2><p class="lead">' + (sc > best ? 'The kitchen has never been busier.' : 'Best so far: ' + best + '.') + '</p>' + (m.length ? '<dl class="pdl" style="text-align:left">' + m.map(function (p) { return '<div><dt>' + e(p[0]) + '</dt><dd>' + e(p[4]) + '</dd></div>'; }).join('') + '</dl>' : '') + '<button class="pbtn" id="ag">Cook again</button><button class="pbtn g" id="ho">Back to the world</button></div>'; pg.scrollTop = 0; G.sfx(sc > best ? 'win' : 'good'); $('ag').onclick = function () { draw(); }; $('ho').onclick = function () { stack.length = 1; draw(); }; }
    function frame(now) { if (!live) return; tm = requestAnimationFrame(frame); var dt = last ? Math.min(0.1, (now - last) / 1000) : 0; last = now; t -= dt; var b = $('kbar'); if (b) { b.style.transform = 'scaleX(' + Math.max(0, t / 75) + ')'; b.style.background = t < 15 ? '#c2492f' : ''; } person(now / 1000); if (t <= 0) end(); }
    function person(s) {
      var c = $('kv'); if (!c || !ans) return; var w = c.clientWidth, h = c.clientHeight, d = Math.min(2, devicePixelRatio || 1); if (c.width !== w * d) { c.width = w * d; c.height = h * d; } var x = c.getContext('2d'), R = function (n) { return ((look >> n) & 7) / 7; }; x.setTransform(d, 0, 0, d, 0, 0);
      if (person.id !== ans[0]) { person.id = ans[0]; person.bg = document.createElement('canvas'); POSTER.draw(person.bg, { id: ans[0], n: '', title: false, m: ans[2], s: ans[7], w: 400, dpr: 1.5 }); } var ih = w * 4 / 3; x.drawImage(person.bg, -8, -(ih - h) * 0.42 - 8, w + 16, ih + 16); x.fillStyle = 'rgba(40,20,20,.16)'; x.fillRect(0, 0, w, h);
      var cx = w / 2 + (mood < 0 ? Math.sin(s * 30) * 3 : 0), by = h + 6, bob = Math.sin(s * 2.4) * 1.6 - (mood > 0 ? Math.abs(Math.sin(s * 11)) * 7 : 0), skin = ['#f2c9a4', '#e0a57a', '#c4855a', '#99603c', '#6f4329', '#f6d8bc', '#b97748', '#d89a6c'][(look >> 2) & 7], hair = ['#241a18', '#3a261c', '#5a3820', '#8a5a2c', '#17151a', '#6a6460', '#a8481f', '#241a18'][(look >> 5) & 7], top = ['#c2492f', '#23757c', '#e0a030', '#6a4a86', '#3f7a4f', '#d86a86', '#2f5a96', '#8a5a3a'][(look >> 8) & 7], long = (look >> 11) & 1;
      x.save(); x.translate(cx, by + bob); if (long) { x.fillStyle = hair; x.beginPath(); x.ellipse(0, -84, 35, 46, 0, 0, 7); x.fill(); } x.fillStyle = top; x.beginPath(); x.moveTo(-52, 12); x.quadraticCurveTo(-50, -34, -16, -40); x.lineTo(16, -40); x.quadraticCurveTo(50, -34, 52, 12); x.fill(); x.fillStyle = skin; x.fillRect(-9, -56, 18, 20); x.beginPath(); x.ellipse(0, -80, 25, 29, 0, 0, 7); x.fill();
      x.fillStyle = hair; x.beginPath(); x.moveTo(-27, -80); x.quadraticCurveTo(-30, -114, 0, -114); x.quadraticCurveTo(30, -114, 27, -80); x.quadraticCurveTo(20, -97, long ? -8 : 0, -98); x.quadraticCurveTo(-20, -97, -27, -80); x.fill(); x.fillStyle = '#2a1c1a'; var bl = Math.sin(s * 1.3 + look) > 0.985 ? 0.15 : 1; [-9, 9].forEach(function (q) { x.beginPath(); x.ellipse(q, -79, 2.7, 3.6 * bl, 0, 0, 7); x.fill(); }); x.strokeStyle = '#2a1c1a'; x.lineWidth = 2; x.lineCap = 'round'; [-9, 9].forEach(function (q) { x.beginPath(); x.moveTo(q - 5, -88 - (mood < 0 ? q * 0.2 : 0)); x.lineTo(q + 5, -88 + (mood < 0 ? q * 0.2 : 0)); x.stroke(); });
      x.fillStyle = 'rgba(220,90,80,.28)'; [-15, 15].forEach(function (q) { x.beginPath(); x.arc(q, -70, 5, 0, 7); x.fill(); }); x.strokeStyle = '#7a3028'; x.lineWidth = 2.4; x.beginPath(); if (mood < 0) x.arc(0, -58, 6, 3.5, 5.9); else if (mood > 0) { x.fillStyle = '#7a3028'; x.arc(0, -67, 8, 0, 3.14); x.fill(); } else x.arc(0, -70, 7, 0.4, 2.74); x.stroke(); x.restore();
      x.fillStyle = '#7a4a30'; x.fillRect(0, h - 26, w, 26); x.fillStyle = '#96603e'; x.fillRect(0, h - 26, w, 5);
    }
    next(); tm = requestAnimationFrame(frame);
  }

  /* ---- safari ---- */
  function safari() {
    var before = JSON.stringify(Object.keys(D.saf)); title('Safari drive'); SAFARI.start({ album: D.saf, save: save, end: function (r) { if (!r) return draw(); open(function () { title('Safari album'); var n = Object.keys(D.saf).length; pg.innerHTML = '<div class="wrap"><h2>' + (r.n === 8 ? 'All eight in one drive' : r.n ? r.n + (r.n === 1 ? ' animal' : ' animals') + ' photographed' : 'The animals were shy today') + '</h2><p class="lead">' + (n === 8 ? 'Your album is full. Three stars means big, centred and doing something.' : n + ' of 8 in the album. Your best photo of each animal is kept.') + '</p>' + album() + '<button class="pbtn" id="ag">Drive again</button><button class="pbtn g" id="ho">Back to the world</button></div>'; $('ag').onclick = function () { stack.pop(); safari(); }; $('ho').onclick = function () { stack.length = 1; draw(); }; if (r.n && before !== JSON.stringify(Object.keys(D.saf))) { G.sfx('win'); if (n === 8) G.confetti(60); before = JSON.stringify(Object.keys(D.saf)); } }); } });
  }
  window._PP = { D: D, open: open, place: place, quiz: quiz, kitchen: kitchen, book: book, region: region, stack: stack, safari: safari };
  (document.fonts && document.fonts.load ? Promise.all([document.fonts.load('30px "Young Serif"'), document.fonts.load('600 12px Figtree')]) : Promise.resolve()).catch(function () { }).then(function () { open(home); });
})();
