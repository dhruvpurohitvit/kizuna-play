/* The frame every quick game shares: instant start, best scores, three goals a day, levels and stars. */
window.Q = (function () {
  var $ = function (i) { return document.getElementById(i); }, Q = {}, o, D, day, tT = 0;
  function el(id, cls) { var e = document.createElement('div'); e.id = id; if (cls) e.className = cls; document.body.appendChild(e); return e; }
  Q.make = function (opt) {
    o = opt; G.bar(o.t, { right: '', onBack: function () { if ($('qm') && !$('qm').hidden) return $('qm').hidden = true; G.backOrHome(); } }); document.title = o.t; el('qh'); el('qs'); el('qf'); if (o.n) { el('qm').hidden = true; }
    D = Q.D = G.load('q_' + o.id, null) || { best: 0, st: {}, lv: 0, day: '', g: {}, plays: 0 }; var n = new Date(); day = n.getFullYear() + '-' + (n.getMonth() + 1) + '-' + n.getDate(); if (D.day !== day) { D.day = day; D.g = {}; }
    /* three goals a day, the same all day */
    var r = G.rng(G.hash(day + o.id)), L = (o.goals || []).slice(); Q.goals = []; while (Q.goals.length < 3 && L.length) Q.goals.push(L.splice(Math.floor(r() * L.length), 1)[0]);
    Q.best = function () { return D.best; }; card(); return Q;
  };
  Q.save = function () { G.save('q_' + o.id, D); };
  Q.on = false;
  /* count something for today's goals; max = keep the highest instead of adding */
  Q.count = function (k, n, max) { Q.goals.forEach(function (g, i) { if (g[0] !== k) return; var was = D.g[i] || 0, v = max ? Math.max(was, n) : was + (n == null ? 1 : n); D.g[i] = v; if (was < g[2] && v >= g[2]) { G.toast('Goal done: ' + g[1]); G.sfx('bell'); if (Object.keys(D.g).filter(function (j) { return D.g[j] >= Q.goals[j][2]; }).length === Q.goals.length) setTimeout(function () { G.confetti(60); G.sfx('win'); }, 700); } }); };
  function goals() { return '<div class="gl">' + Q.goals.map(function (g, i) { var v = Math.min(g[2], D.g[i] || 0); return '<div class="' + (v >= g[2] ? 'ok' : '') + '"><i></i><span>' + G.esc(g[1]) + '</span><em>' + v + '/' + g[2] + '</em></div>'; }).join('') + '</div>'; }
  function next() { for (var i = 0; i < o.n; i++) if (!D.st[i]) return i; return Math.min(D.lv + 1, o.n) % o.n; }
  function card() {
    var s = $('qs'), L = o.n ? next() : 0; s.hidden = false; s.innerHTML = '<div class="in2"><h2>' + G.esc(o.t) + '</h2><p>' + G.esc(o.how) + '</p>' + (Q.goals.length ? goals() : '') + '<button class="go">' + (o.n ? 'Play level ' + (L + 1) : 'Play') + '</button>' + (o.n ? '<div class="two"><button class="mp">All levels</button></div>' : o.modes ? '<div class="two">' + o.modes.map(function (m) { return '<button data-m="' + m[0] + '">' + m[1] + '</button>'; }).join('') + '</div>' : D.best ? '<p style="margin:12px 0 0;text-align:center">Best ' + D.best + '</p>' : '') + '</div>';
    s.querySelector('.go').onclick = function () { run(o.n ? L : null); }; if (s.querySelector('.mp')) s.querySelector('.mp').onclick = map; s.querySelectorAll('[data-m]').forEach(function (b) { b.onclick = function () { run(b.dataset.m); }; }); Q.on = false;
  }
  function run(l) { $('qs').hidden = true; if ($('qm')) $('qm').hidden = true; if (o.n) { D.lv = l; } D.plays++; Q.save(); Q.on = true; G.sfx('whoosh'); o.start(l); }
  Q.run = run; Q.card = card;
  function map() { var m = $('qm'), nx = next(), h = '<div class="g">'; for (var i = 0; i < o.n; i++) { h += '<button data-i="' + i + '" class="' + (i === nx ? 'nw' : '') + '">' + (i + 1) + '<small>' + (D.st[i] ? '★★★'.slice(0, D.st[i]) : '') + '</small></button>'; } m.innerHTML = h + '</div>'; m.hidden = false; m.querySelectorAll('button').forEach(function (b) { b.onclick = function () { run(+b.dataset.i); }; }); var c = m.querySelector('.nw'); if (c) c.scrollIntoView({ block: 'center' }); }
  Q.map = map;
  Q.hud = function (l, r) { $('qh').innerHTML = '<div>' + l + '</div><div>' + (r || '') + '</div>'; };
  Q.lives = function (n, m) { var h = '<div class="lf">'; for (var i = 0; i < m; i++) h += '<i class="' + (i >= n ? 'x' : '') + '"></i>'; return h + '</div>'; };
  Q.flash = function (t) { var f = $('qf'); f.textContent = t; f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); };
  /* endless games: score. */
  Q.over = function (score, line) {
    if (!Q.on) return; Q.on = false; var nw = score > D.best, had = D.best; if (nw) D.best = score; Q.save(); if (nw && score) { G.confetti(50); G.sfx('win'); } else G.sfx('lose');
    var s = $('qs'); s.hidden = false; s.innerHTML = '<div class="in2"><h2>' + (nw && had ? 'New best: ' + score : score) + '</h2><p>' + (line || '') + (!nw && had ? ' Your best is ' + had + '.' : '') + '</p>' + goals() + '<button class="go">Play again</button></div>'; s.querySelector('.go').onclick = function () { run(null); };
  };
  /* level games: 0 stars = try again */
  Q.done = function (stars, line) {
    if (!Q.on) return; Q.on = false; var l = D.lv, s = $('qs'); if (stars) { D.st[l] = Math.max(D.st[l] || 0, stars); G.sfx('win'); G.confetti(stars * 22); Q.count('lv'); if (stars === 3) Q.count('s3'); } else { G.sfx('lose'); G.vib(60); } Q.save();
    s.hidden = false; s.innerHTML = '<div class="in2">' + (stars ? '<div class="st3">' + '★★★'.slice(0, stars) + '<u>' + '★★★'.slice(stars) + '</u></div>' : '') + '<h2>' + (stars ? 'Level ' + (l + 1) + ' done' : 'Not this time') + '</h2><p>' + (line || '') + '</p>' + goals() + '<button class="go">' + (stars ? (l + 1 < o.n ? 'Next level' : 'Back to level 1') : 'Try again') + '</button><div class="two">' + (stars ? '<button class="ag">Again</button>' : '') + '<button class="mp">All levels</button></div></div>';
    s.querySelector('.go').onclick = function () { run(stars ? (l + 1) % o.n : l); }; if (stars) s.querySelector('.ag').onclick = function () { run(l); }; s.querySelector('.mp').onclick = map;
  };
  /* one sharp canvas, one loop that stops when the app is hidden */
  Q.canvas = function (draw, size) {
    var c = $('c'), g = c.getContext('2d'), last = 0; function fit() { var d = Math.min(devicePixelRatio || 1, 2); Q.d = d; Q.W = innerWidth; Q.H = innerHeight; c.width = Q.W * d; c.height = Q.H * d; if (size) size(); } addEventListener('resize', fit); fit(); Q.g = g;
    requestAnimationFrame(function f(t) { requestAnimationFrame(f); if (document.hidden || G.paused) { last = 0; return; } var dt = last ? Math.min(0.04, (t - last) / 1000) : 0.016; last = t; g.setTransform(Q.d, 0, 0, Q.d, 0, 0); draw(dt, t / 1000); }); return g;
  };
  Q.spr = function (w, h, f) { var c = document.createElement('canvas'), k = 2; c.width = w * k; c.height = h * k; var g = c.getContext('2d'); g.scale(k, k); f(g); c.w = w; c.h = h; return c; };
  Q.rr = function (g, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  return Q;
})();
