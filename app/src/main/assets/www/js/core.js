/* 67Games core: storage, sound, haptics, navigation, the gift profile and its tone. */
(function () {
  var G = window.G = {};
  /* version file sits next to this script; load it on every page */
  try { if (!window.KP_VER && document.readyState === 'loading') { var me = document.currentScript && document.currentScript.src; if (me) document.write('<script src="' + me.replace(/core\.js(\?.*)?$/, 'ver.js') + '"><\/script>'); } } catch (e) { }
  var N = window.G67 || null;
  G.native = N;
  G.isApp = !!N;

  /* ---------- storage ---------- */
  var P = 'g67_';
  G.load = function (k, d) { try { var v = localStorage.getItem(P + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  G.save = function (k, v) { try { localStorage.setItem(P + k, JSON.stringify(v)); } catch (e) { } };
  G.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  G.$ = function (s, r) { return (r || document).querySelector(s); };
  G.$$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  G.h = function (html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; };

  /* seeded random */
  G.rng = function (seed) {
    var s = (typeof seed === 'string') ? G.hash(seed) : (seed >>> 0) || 1;
    return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  };
  G.hash = function (str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  G.pick = function (a, r) { return a[Math.floor((r || Math.random)() * a.length)]; };
  G.shuffle = function (a, r) { r = r || Math.random; for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };

  /* ---------- haptics + sound ---------- */
  var settings = G.load('settings', { sound: true, haptics: true });
  G.settings = settings;
  G.vib = function (ms) { if (!settings.haptics) return; try { if (N) N.vibrate(ms || 12); else if (navigator.vibrate) navigator.vibrate(ms || 12); } catch (e) { } };
  var ac = null;
  function ctx() { if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { } } if (ac && ac.state === 'suspended') ac.resume(); return ac; }
  function tone(f, t0, dur, type, vol, slide) {
    var a = ctx(); if (!a) return;
    var o = a.createOscillator(), g = a.createGain(), now = a.currentTime + (t0 || 0);
    o.type = type || 'sine'; o.frequency.setValueAtTime(f, now);
    if (slide) o.frequency.exponentialRampToValueAtTime(slide, now + dur);
    g.gain.setValueAtTime(0.0001, now); g.gain.exponentialRampToValueAtTime(vol || 0.18, now + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    o.connect(g); g.connect(a.destination); o.start(now); o.stop(now + dur + 0.02);
  }
  function noise(t0, dur, vol, hp) {
    var a = ctx(); if (!a) return;
    var n = Math.floor(a.sampleRate * dur), b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
    var s = a.createBufferSource(), g = a.createGain(), f = a.createBiquadFilter();
    f.type = 'highpass'; f.frequency.value = hp || 2000; s.buffer = b; g.gain.value = vol || 0.15;
    s.connect(f); f.connect(g); g.connect(a.destination); s.start(a.currentTime + (t0 || 0));
  }
  var SFX = {
    tap: function () { tone(880, 0, 0.05, 'triangle', 0.08); },
    card: function () { noise(0, 0.07, 0.18, 3000); },
    flip: function () { noise(0, 0.05, 0.12, 4500); tone(1200, 0, 0.03, 'sine', 0.04); },
    pop: function () { tone(500, 0, 0.09, 'sine', 0.16, 1100); },
    drop: function () { tone(300, 0, 0.12, 'triangle', 0.18, 140); },
    pour: function () { for (var i = 0; i < 6; i++) tone(600 + i * 90, i * 0.05, 0.08, 'sine', 0.06); },
    good: function () { tone(660, 0, 0.1, 'triangle', 0.14); tone(990, 0.08, 0.14, 'triangle', 0.12); },
    bad: function () { tone(220, 0, 0.18, 'sawtooth', 0.06, 150); },
    coin: function () { tone(1320, 0, 0.06, 'square', 0.06); tone(1760, 0.06, 0.12, 'square', 0.06); },
    win: function () { [523, 659, 784, 1046].forEach(function (f, i) { tone(f, i * 0.11, 0.32, 'triangle', 0.15); }); tone(1568, 0.48, 0.5, 'sine', 0.08); },
    lose: function () { [392, 330, 262].forEach(function (f, i) { tone(f, i * 0.16, 0.3, 'triangle', 0.12); }); },
    clue: function () { tone(740, 0, 0.12, 'sine', 0.12); tone(1110, 0.1, 0.25, 'sine', 0.1); },
    bell: function () { tone(523, 0, 2.2, 'sine', 0.12); tone(1046, 0, 1.4, 'sine', 0.05); tone(1568, 0, .8, 'sine', 0.03); },
    whoosh: function () { noise(0, 0.5, 0.12, 600); }
  };
  G.sfx = function (n) { if (!settings.sound) return; try { SFX[n] && SFX[n](); } catch (e) { } };

  /* ---------- back + navigation ---------- */
  var backs = [];
  G.pushBack = function (fn) { backs.push(fn); return function () { var i = backs.indexOf(fn); if (i >= 0) backs.splice(i, 1); }; };
  window.goBack = function () { var fn = backs.pop(); if (fn) { fn(); return true; } if (G.pageHome) { G.go(G.pageHome); return true; } return false; };
  G.home = function () { return G.load('mode', 'maker') === 'gift' || window.GIFT ? 'home.html' : (G.previewing() ? 'home.html' : 'index.html'); };
  G.go = function (url) { G.vib(8); document.body.classList.add('leaving'); setTimeout(function () { location.href = url; }, 170); };
  G.backOrHome = function (home) { if (!window.goBack()) G.go(home || G.home()); };
  G.bar = function (title, opts) {
    opts = opts || {};
    if (opts.home) G.pageHome = opts.home;
    var b = G.h('<header class="bar"><button class="ib" aria-label="Back">←</button><h1>' + G.esc(title) + '</h1>' + (opts.right || '') + '</header>');
    b.firstChild.onclick = function () { G.sfx('tap'); if (opts.onBack) opts.onBack(); else G.backOrHome(opts.home); };
    if (!opts.noVer && !document.getElementById("mkver")) b.appendChild(G.h('<span class="vchip">' + G.esc(G.ver()) + '</span>'));
    document.body.appendChild(b);
    return b;
  };
  G.ver = function () { var v = ''; try { v = (JSON.parse(G.native.otaInfo()).current || {}).ver || ''; } catch (e) { } return 'v' + (v || window.KP_VER || '1') + ' · by ' + (window.KP_BY || 'Big D'); };
  /* once per new version: a little "what's new" sheet, so it is easy to see an update landed */
  G.whatsNew = function () {
    var v = ''; try { v = String((JSON.parse(G.native.otaInfo()).current || {}).ver || ''); } catch (e) { } v = v || String(window.KP_VER || ''); if (!v) return;
    var seen = G.load('seenver', null); G.save('seenver', v); if (seen == null || seen === v) return;
    var notes = String(window.KP_NOTES || '').split(/\.\s+/).map(function (n) { n = n.trim(); return n && !/[.!?]$/.test(n) ? n + '.' : n; }).filter(Boolean);
    setTimeout(function () { var m = G.modal('<div class="center"><div style="font-size:44px">✨</div><h2>Updated to v' + G.esc(v) + '</h2><p class="mut">by Big D</p>' + (notes.length ? '<ul style="text-align:left;line-height:1.5;padding-left:20px">' + notes.map(function (n) { return '<li>' + G.esc(n) + '</li>'; }).join('') + '</ul>' : '') + '<div style="position:sticky;bottom:-22px;margin:0 -22px -22px;padding:12px 22px 22px;background:linear-gradient(transparent,#17132f 35%)"><button class="btn pink wide" data-close>Lovely</button></div></div>'); m.querySelector('[data-close]').onclick = function () { G.sfx('tap'); m.close(); }; }, 900);
  };
  G.sky = function () { if (!G.$('.sky')) document.body.insertBefore(G.h('<div class="sky"><i></i><i></i><i></i></div>'), document.body.firstChild); };

  /* ---------- toast + modal + confetti ---------- */
  var tt;
  G.toast = function (msg, ms) {
    var t = G.$('#toast'); if (!t) { t = G.h('<div id="toast"></div>'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { t.classList.remove('on'); }, ms || 2200);
  };
  G.modal = function (html, opts) {
    opts = opts || {};
    var m = G.h('<div class="modal"><div class="box">' + html + '</div></div>');
    document.body.appendChild(m);
    var rm = G.pushBack(function () { close(true); });
    function close(fromBack) { if (!fromBack) rm(); m.remove(); opts.onClose && opts.onClose(); }
    if (!opts.sticky) m.addEventListener('click', function (e) { if (e.target === m) close(); });
    m.close = function () { close(false); };
    return m;
  };
  G.ask = function (title, text, btns) {
    var m = G.modal('<h3 class="ask-t">' + G.esc(title) + '</h3><p class="ask-d">' + G.esc(text) + '</p><div class="ask-b">' + btns.map(function (b, i) { return '<button class="btn ' + (b.c || 'ghost') + ' wide" data-i="' + i + '">' + G.esc(b.t) + '</button>'; }).join('') + '</div>');
    m.querySelectorAll('[data-i]').forEach(function (el) { el.onclick = function () { G.sfx('tap'); m.close(); var f = btns[+el.dataset.i].f; if (f) f(); }; });
    return m;
  };
  G.confetti = function (n) {
    var c = document.createElement('canvas'); c.className = 'confetti'; document.body.appendChild(c);
    var W = c.width = innerWidth * 2, H = c.height = innerHeight * 2, x = c.getContext('2d'), ps = [], cols = ['#7c5cff', '#ff5c8a', '#ffd35c', '#3fe0b0', '#4cc3ff', '#fff'];
    for (var i = 0; i < (n || 140); i++) ps.push({ x: W / 2 + (Math.random() - .5) * 200, y: H * .45, vx: (Math.random() - .5) * 34, vy: -Math.random() * 38 - 10, r: Math.random() * 6.28, vr: (Math.random() - .5) * .4, s: 8 + Math.random() * 12, c: cols[i % cols.length] });
    var t0 = performance.now();
    (function f(t) {
      x.clearRect(0, 0, W, H);
      ps.forEach(function (p) { p.vy += 1.2; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); x.restore(); });
      if (t - t0 < 2600) requestAnimationFrame(f); else c.remove();
    })(t0);
  };

  /* ---------- the gift profile ---------- */
  /* window.GIFT is baked into a gift APK (gift.js): { id, pass, owner, cfg }.
     cfg can be replaced by a newer one pushed from the maker (cached in g67_cfg). */
  G.previewing = function () { try { return !!sessionStorage.getItem('g67_preview'); } catch (e) { return false; } };
  G.cfg = function () {
    try { var pv = sessionStorage.getItem('g67_preview'); if (pv) return JSON.parse(pv); } catch (e) { }
    if (window.GIFT) {
      var c = G.load('cfg', null);
      return (c && c.rev >= (window.GIFT.cfg.rev || 0)) ? c : window.GIFT.cfg;
    }
    return G.load('selfcfg', { type: 'friend', from: { name: '', g: 'm' }, to: { name: '', g: 'm' }, tone: 0, games: null });
  };
  G.C = G.cfg();
  G.name = function () { return (G.C.tone >= 1 && G.C.to && G.C.to.name) ? (G.C.to.nick || G.C.to.name) : ''; };
  G.t = function (s) {
    var c = G.C, nm = G.name();
    return String(s)
      .replace(/\{name\}/g, nm || 'you')
      .replace(/,? \{name\?\}/g, nm ? ', ' + nm : '')
      .replace(/\{Name\?\}/g, nm ? nm + ', ' : '')
      .replace(/\{from\}/g, (c.from && c.from.name) || 'me');
  };
  /* games added after a gift was made start switched on; ones the maker saw and switched off stay off */
  /* items the sender switches on one by one: new ones never appear by themselves in a gift that was already sent */
  G.OPT = { flower: 1, stars: 1, match: 1, pickup: 1, passport: 1 }; G.MOVED = { wild: 1, meadow: 1, date: 1, myth: 1 };
  /* games that used to be part of another one follow the sender's old choice for it */
  G.FROM = { signal: 'files', alien: 'files' };
  G.gameOn = function (id) { return G.gameIn(G.C, id); };
  G.gameIn = function (C, id) { var kn = C.known; if (G.FROM[id] && !C.self && C.games && kn && kn.indexOf(id) < 0) return G.gameIn(C, G.FROM[id]); if (!C.self) { if (G.OPT[id]) return (C.made || []).indexOf(id) >= 0; if (G.MOVED[id] && C.made) return C.made.indexOf(id) >= 0; }
    /* before gv, setup had no switch for German, so a gift without it never chose that */
    if (id === 'german' && !C.gv) return true;
    var g = C.games; if (!g || g.indexOf(id) >= 0) return true; var known = kn || ['cards', 'cases', 'water', 'sudoku', 'duel', 'art']; return known.indexOf(id) < 0; };

  /* insets from Android */
  window.addEventListener('insets', function () { });
  document.addEventListener('DOMContentLoaded', function () { G.sky(); });
  window.onAppPause = function () { G.paused = true; if (window.onPause) window.onPause(); };
  window.onAppResume = function () { G.paused = false; if (window.onResume) window.onResume(); };
})();
