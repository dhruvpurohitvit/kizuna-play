/* Animal Arena: choose two animals, the place, the weather and the time, then watch it play out. */
(function () {
  var L = ARENA, $ = function (i) { return document.getElementById(i); }, V = ARENAVIEW($('cv')), q = new URLSearchParams(location.search), esc = G.esc, ui = $('ui'), hud = $('hud');
  function gone() { $('ld').classList.add('go'); $('cv').classList.add('show'); }
  if (q.get('m') === 'king') { G.bar('King of the Beasts', { home: '../home.html' }); KING.run(V, gone); return; }
  G.bar('Animal Arena', { home: '../home.html', onBack: function () { if (mode === 'setup') return G.go('../home.html'); setup(); } });
  var st = G.load('arena', { a: 'lion', b: 'tiger', place: 'savanna', weather: 'clear', time: 'dusk', fa: null, fb: null, right: 0, seen: 0, n: 0 }), mode = 'setup', side = 'a', S = null, ha, hb, rate = 1, t = 0, last = 0, pick = null, endT = 0, idle = [{}, {}], tag = '', un = null;
  function env() { return { place: st.place, weather: st.weather, time: st.time }; }
  function save() { G.save('arena', st); }
  function scene() { V.build(env()); ha = mk(st.a); hb = mk(st.b); idle = [ha, hb].map(function (h, i) { var A = L.by[i ? st.b : st.a]; return { x: (i ? 1 : -1) * (1.1 + A.r * 1.1), z: 0, yaw: i ? -1.15 : 1.15, vx: 0, vz: 0, state: 'idle', k: 0, len: 1 }; }); }
  var king = G.load('king', {}); king = king.n >= 4 ? king.a : null;
  function mk(id) { var h = V.add(BEASTS.get(id), L.by[id].sc), hd = h.userData.u.head; if (id === king && hd) { var c = BEASTS.crown(0.24); c.position.y = new THREE.Box3().setFromObject(hd).getSize(new THREE.Vector3()).y * 0.52 / L.by[id].sc; hd.add(c); } return h; }
  function chips(list, key, cb) { var r = G.h('<div class="chs"></div>'); list.forEach(function (p) { var b = G.h('<button class="ch' + (st[key] === p[0] ? ' on' : '') + '">' + p[2] + ' ' + p[1] + '</button>'); b.onclick = function () { st[key] = p[0]; G.sfx('tap'); save(); G.$$('.ch', r).forEach(function (z) { z.classList.toggle('on', z === b); }); cb(); }; r.appendChild(b); }); return r; }
  function fname(k) { var f = st[k] && L.FINDS.filter(function (x) { return x[0] === st[k]; })[0]; return f ? f[2] + ' ' + f[1] : '＋ Add a clever find'; }
  function setup() {
    mode = 'setup'; S = null; if (un) { un(); un = null; } hud.innerHTML = ''; ui.innerHTML = ''; V.shift = 0.2; V.size(); V.cam.ta = 0; V.cam.zoom = 1; scene();
    var s = G.h('<div class="sheet2"></div>'), two = G.h('<div class="two"><button class="who" data-s="a"></button><span class="vs">vs</span><button class="who" data-s="b"></button></div>'), an = G.h('<div class="chs"></div>');
    function draw() { G.$$('.who', two).forEach(function (b) { var k = b.dataset.s, A = L.by[st[k]]; b.classList.toggle('on', k === side); b.innerHTML = '<b>' + A.em + ' ' + esc(A.n) + '</b><small>' + esc(A.line) + '</small>'; }); G.$$('.ch', an).forEach(function (b) { b.classList.toggle('on', b.dataset.id === st[side]); }); G.$$('[data-f]', s).forEach(function (b) { b.textContent = fname(b.dataset.f); b.classList.toggle('on', !!st[b.dataset.f]); }); }
    G.$$('.who', two).forEach(function (b) { b.onclick = function () { side = b.dataset.s; G.sfx('tap'); draw(); var on = G.$('.ch.on', an); if (on) on.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); }; });
    L.ANIMALS.forEach(function (A) { var b = G.h('<button class="ch" data-id="' + A.id + '">' + A.em + ' ' + esc(A.n) + '</button>'); b.onclick = function () { st[side] = A.id; G.sfx('pop'); save(); draw(); scene(); }; an.appendChild(b); });
    s.appendChild(two); s.appendChild(an); s.appendChild(chips(L.PLACES, 'place', scene)); s.appendChild(chips(L.WEATHER, 'weather', scene)); var tr = chips(L.TIMES, 'time', scene), dice = G.h('<button class="ch">🎲 Surprise me</button>'); dice.onclick = function () { var r = function (l) { return l[Math.random() * l.length | 0]; }; st.a = r(L.ANIMALS).id; do st.b = r(L.ANIMALS).id; while (st.b === st.a); st.place = r(L.PLACES)[0]; st.weather = r(L.WEATHER)[0]; st.time = r(L.TIMES)[0]; G.sfx('flip'); save(); setup(); }; tr.appendChild(dice); s.appendChild(tr);
    var fr = G.h('<div class="tools" style="margin-bottom:10px"><button class="ch" data-f="fa"></button><button class="ch" data-f="fb"></button></div>'); G.$$('button', fr).forEach(function (b) { b.style.cssText = 'overflow:hidden;text-overflow:ellipsis;font-size:13.5px'; b.onclick = function () { finds(b.dataset.f, draw); }; }); s.appendChild(fr);
    var go = G.h('<button class="cta">Who wins? Make your call</button>'); go.onclick = call; s.appendChild(go); ui.appendChild(s); draw();
  }
  function finds(k, cb) {
    var A = L.by[st[k === 'fa' ? 'a' : 'b']], m = G.modal('<h3 class="ask-t">One clever find for the ' + esc(A.n.toLowerCase()) + '</h3><div class="findg"></div>'), g = G.$('.findg', m);
    [[null, 'Nothing', '🐾', 'Just as nature made it.']].concat(L.FINDS).forEach(function (f) { var b = G.h('<button class="' + (st[k] === f[0] ? 'on' : '') + '"><em>' + f[2] + '</em><span><b>' + f[1] + '</b><small>' + f[3] + '</small></span></button>'); b.onclick = function () { st[k] = f[0]; save(); G.sfx('pop'); m.close(); cb(); }; g.appendChild(b); });
  }
  function call() {
    var a = L.by[st.a], b = L.by[st.b]; ui.innerHTML = ''; var s = G.h('<div class="sheet2"><p style="font:400 21px \'Young Serif\',serif;margin:6px 2px 12px;text-align:center">Who do you think wins?</p><div class="two"><button class="who" data-w="0"></button><span class="vs">or</span><button class="who" data-w="1"></button></div><button class="cta q">Just watch</button></div>');
    G.$$('.who', s).forEach(function (x) { var A = +x.dataset.w ? b : a; x.innerHTML = '<b>' + A.em + ' ' + esc(A.n) + '</b><small>' + (+x.dataset.w ? 'On the right' : 'On the left') + '</small>'; x.onclick = function () { fight(+x.dataset.w); }; }); G.$('.cta', s).onclick = function () { fight(null); }; ui.appendChild(s); G.sfx('card');
  }
  function fight(p) {
    pick = p; mode = 'fight'; endT = 0; ui.innerHTML = ''; V.shift = 0; V.size(); var a = L.by[st.a], b = L.by[st.b]; if (st.a === st.b) tag = ' (left)';
    S = L.start({ id: st.a, find: st.fa }, { id: st.b, find: st.fb }, env()); S.f.forEach(function (f, i) { f.hh = i ? hb : ha; }); V.cam.ta = 0.3; rate = 1; if (!un) un = G.pushBack(function () { un = null; setup(); });
    hud.innerHTML = '<div class="bars"><div><b>' + a.em + ' ' + esc(a.n) + '</b><div class="hp"><i></i></div><div class="hp br"><i></i></div></div><div><b>' + esc(b.n) + ' ' + b.em + '</b><div class="hp"><i></i></div><div class="hp br"><i></i></div></div></div><div class="call" id="call"></div>';
    var sp = G.h('<div class="speed"><button class="ch">2× speed</button><button class="ch">Skip to the end</button></div>'); sp.children[0].onclick = function () { rate = rate === 1 ? 2 : 1; this.textContent = rate === 1 ? '2× speed' : 'Normal speed'; }; sp.children[1].onclick = function () { var n = 0; while (!S.over && n++ < 3000) L.step(S, 1 / 30); S.ev = []; if (S.over) over(); }; ui.appendChild(sp); G.sfx('whoosh');
    say(a.n + ' and ' + (st.a === st.b ? 'another ' : '') + b.n.toLowerCase() + ' size each other up'); 
  }
  var ct = 0; function say(x) { var c = $('call'); if (!c) return; c.textContent = x; c.classList.add('on'); clearTimeout(ct); ct = setTimeout(function () { c.classList.remove('on'); }, 1700); }
  function over() { var w = S.over.win; S.f[w].state = 'win'; S.f[w].k = 0; S.f[1 - w].state = 'bow'; S.f[1 - w].k = 0; endT = 0.001; say(S.f[1 - w].spec.n + ' bows out'); G.sfx('win'); V.slow(0.8); G.vib([30, 40, 60]); }
  function events() {
    S.ev.splice(0).forEach(function (e) { var f = S.f[e.i], o = S.f[1 - e.i], n = f.spec.n;
      if (e.type === 'hit') { var x = (f.x + o.x) / 2, z = (f.z + o.z) / 2, big = e.x.big; V.puff(x, 0.9, z, big ? 9 : 5, { star: 1, c: 0xffe08a, s: 0.5, v: 4, up: 3, g: 6, o: 1, l: 0.6 }); V.puff(f.x, 0.2, f.z, big ? 9 : 4, { s: 1.4, v: 3 }); V.shake(big ? 0.4 : 0.14); G.sfx(big ? 'drop' : 'pop'); G.vib(big ? 40 : 12); if (big) { V.wave(x, z, 0xffffff, 4 + f.r); V.slow(0.4); say(o.spec.n + (e.x.kind === 'charge' ? ' charges home!' : e.x.kind === 'lunge' ? ' leaps in!' : ' lands a big one!')); } }
      else if (e.type === 'dodge') { V.puff(f.x, 0.2, f.z, 3, { s: 0.9 }); G.sfx('flip'); if (Math.random() < 0.4) say(n + ' slips away'); } else if (e.type === 'curl') { V.wave(f.x, f.z, 0xffd86a, 2.4); say(n + (f.id === 'hedgehog' ? ' curls up' : ' borrows a hedgehog’s curl')); } else if (e.type === 'over') over(); });
  }
  function result() {
    mode = 'end'; var w = S.over.win, A = S.f[w].spec, B = S.f[1 - w].spec, e = env(), odd = L.odds({ id: st.a, find: st.fa }, { id: st.b, find: st.fb }, e, 60), p = Math.round((w ? 1 - odd : odd) * 100); st.n++; if (pick !== null) { st.seen++; if (pick === w) st.right++; } save();
    var c = G.h('<div class="tale"><div class="pcard res"><h2>' + A.em + ' ' + esc(A.n) + ' wins</h2>' + (pick === null ? '' : '<p>' + (pick === w ? 'You called it.' : 'Not the one you picked.') + ' You have been right ' + st.right + ' of ' + st.seen + ' times.</p>') + '<ul>' + L.reasons(S).map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul><div class="odd"><i style="width:' + p + '%"></i></div><p style="font-size:13.5px">In 60 quick re-runs with the same setup, the ' + esc(A.n.toLowerCase()) + ' won ' + p + '%. ' + (p < 45 ? 'That was an upset.' : p > 85 ? 'Try changing the place or the weather.' : 'It could easily go the other way.') + '</p><p style="font-size:12.5px;opacity:.75">The ' + esc(B.n.toLowerCase()) + ' walked off fine. This is a game, not real biology.</p><div class="r"><button data-x="again">Again</button><button class="p" data-x="edit">Change something</button></div></div></div>');
    G.$('[data-x=again]', c).onclick = function () { c.remove(); scene(); call(); V.shift = 0.2; V.size(); mode = 'setup'; hud.innerHTML = ''; }; G.$('[data-x=edit]', c).onclick = function () { c.remove(); setup(); }; ui.innerHTML = ''; ui.appendChild(c); if (pick === w) G.confetti();
  }
  function loop(ts) {
    requestAnimationFrame(loop); if (document.hidden) { last = ts; return; } var dt = Math.min(0.05, (ts - last) / 1000 || 0.016); last = ts; t += dt; if (!V.w) return;
    if (mode === 'setup') { idle.forEach(function (s, i) { s.k += dt; V.pose(i ? hb : ha, s, dt, t); }); var r = Math.max(L.by[st.a].r, L.by[st.b].r); V.look(0, 0, (L.by[st.a].r + L.by[st.b].r) * 2.1 + 2.6, dt, 0.7 + r * 0.55); V.cam.ta = Math.sin(t * 0.18) * 0.3; V.frame(dt); }
    else {
      var a = S.f[0], b = S.f[1], sd = V.frame(dt) * rate; if (endT) { endT += dt; [a, b].forEach(function (f) { f.k += dt; f.vx = f.vz = 0; if (f.state === 'bow' && f.k > 1.3) { f.yaw += (Math.atan2(f.x, f.z) - f.yaw) * Math.min(1, dt * 3); f.vx = Math.sin(f.yaw) * 2.2; f.vz = Math.cos(f.yaw) * 2.2; f.x += f.vx * dt; f.z += f.vz * dt; f.state = 'idle'; f.gone = 1; } else if (f.gone) { f.vx = Math.sin(f.yaw) * 2.2; f.vz = Math.cos(f.yaw) * 2.2; f.x += f.vx * dt; f.z += f.vz * dt; } }); if (endT > 3.4 && mode === 'fight') result(); }
      else { var n = Math.ceil(sd / 0.034); for (var i = 0; i < n; i++) L.step(S, sd / n); events(); if (st.weather === 'storm' && Math.random() < dt * 0.14) { V.bolt(); G.sfx('drop'); } }
      V.pose(ha, a, dt, t); V.pose(hb, b, dt, t); var f = endT ? S.f[S.over.win] : null, mx = f ? f.x : (a.x + b.x) / 2, mz = f ? f.z : (a.z + b.z) / 2, sp = f ? f.r * 2.4 : Math.hypot(a.x - b.x, a.z - b.z) + a.r + b.r; V.look(mx, mz, sp, dt, f ? 0.2 : 0.8 + Math.max(a.r, b.r) * 0.6); if (!f) { var ang = Math.atan2(b.x - a.x, b.z - a.z) - Math.PI / 2, da = ang - V.cam.ta; while (da > Math.PI / 2) da -= Math.PI; while (da < -Math.PI / 2) da += Math.PI; V.cam.ta += da * Math.min(1, dt * 0.7); } else { var fa = f.yaw + 0.5, q = fa - V.cam.ta; while (q > Math.PI) q -= 2 * Math.PI; while (q < -Math.PI) q += 2 * Math.PI; V.cam.ta += q * Math.min(1, dt * 1.4); }
      var hp = G.$$('.hp i', hud); if (hp.length) [a, b].forEach(function (f, i) { hp[i * 2].style.transform = 'scaleX(' + Math.max(0, f.hp / f.hpMax) + ')'; hp[i * 2 + 1].style.transform = 'scaleX(' + Math.max(0, f.st / f.stMax) + ')'; });
    }
  }
  window._A = { fight: fight, get S() { return S; }, st: st, V: V, setup: setup }; setup(); requestAnimationFrame(function (x) { last = x; loop(x); gone(); });
})();
