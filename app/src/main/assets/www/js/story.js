/* STORY: runs a book script with a 3D stage, animated portraits, voiced dialogue,
   investigations, interrogations, an evidence board, ciphers, timed scenes and choices. */
(function () {
  var E = window.STORY = {};
  var B, S3, st, $ = function (s) { return document.querySelector(s); }, el = {}, portraits = {}, audio = null, typing = null, auto = false, voiceOn = true, logArr = [];

  function fnv(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
  E.lineId = function (who, text) { return fnv(who + '|' + text); };
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function tapOnce(node) { return new Promise(function (res) { function f(e) { node.removeEventListener('click', f); res(e); } node.addEventListener('click', f); }); }
  function save() { G.save('story_' + B.id, st); }
  function esc(s) { return G.esc(s).replace(/\*([^*]+)\*/g, '<i>$1</i>'); }

  E.start = function (book) {
    B = book;
    st = G.load('story_' + B.id, null);
    voiceOn = G.load('story_voice', true);
    el = { stage: $('#stage'), por: $('#por'), box: $('#box'), nm: $('#nm'), tx: $('#tx'), nx: $('#nx'), hud: $('#hud'), title: $('#title'), ov: $('#ov'), top: $('#chap') };
    S3 = SCENE3D.create(el.stage);
    S3.onPick = onPick;
    window.__S3 = S3;
    document.addEventListener('visibilitychange', function () { S3.pause(document.hidden); if (document.hidden && audio) audio.pause(); });
    window.onAppPause = function () { S3.pause(true); if (audio) audio.pause(); };
    window.onAppResume = function () { S3.pause(false); };
    $('#bNote').onclick = notebook; $('#bMenu').onclick = menu;
    menuMain();
  };

  /* ---------------- title / chapter menu ---------------- */
  function menuMain() {
    S3.load(B.rooms[B.menuRoom]); S3.mode('still'); S3.drift(true);
    var has = st && st.pc > 0 && !st.done;
    var cover = G.h('<div class="cover"><div class="cv-k">' + esc(B.series) + '</div><h1 class="cv-t">' + esc(B.title) + '</h1><div class="cv-s">' + esc(B.tag) + '</div>' +
      '<div class="cv-b">' + (has ? '<button class="btn pink wide" id="cvC">Continue · ' + esc(st.chap || '') + '</button>' : '') +
      '<button class="btn ' + (has ? 'ghost' : 'pink') + ' wide" id="cvN">' + (has ? 'Start over' : 'Begin') + '</button>' +
      '<button class="btn ghost wide" id="cvX">Codex · the world</button>' +
      (st && st.ends ? '<div class="cv-e">Endings found: ' + Object.keys(st.ends).length + ' / ' + B.endCount + '</div>' : '') + '</div>' +
      '<div class="cv-h">Headphones on. Best in a quiet room.</div></div>');
    el.ov.innerHTML = ''; el.ov.appendChild(cover); el.ov.classList.add('on');
    $('#cvN').onclick = function () {
      var go = function () { var ends = st && st.ends; st = { pc: 0, flags: {}, ev: [], ppl: [], hearts: 5, inst: 0, wrong: 0, ends: ends || {}, chap: '' }; save(); begin(); };
      if (has) G.ask('Start over?', 'Your progress in this book will be lost. Endings you found stay.', [{ t: 'Start over', c: 'pink', f: go }, { t: 'Cancel' }]); else go();
    };
    if (has) $('#cvC').onclick = function () { begin(); };
    $('#cvX').onclick = codex;
  }
  function begin() { el.ov.classList.remove('on'); el.ov.innerHTML = ''; S3.drift(false); G.sfx('tap'); run(); }

  /* ---------------- main loop ---------------- */
  var running = false;
  async function run() {
    if (running) return; running = true;
    var sc = B.script;
    while (st.pc < sc.length) {
      var s = sc[st.pc];
      if (s[0] === 'chapter' || s[0] === 'save') { st.chap = s[1]; save(); } else if (s[0] === 'room' || s[0] === 'investigate' || s[0] === 'interro' || s[0] === 'board') save();
      var r = await step(s);
      if (r && r.goto != null) { st.pc = label(r.goto); continue; }
      if (r && r.end) break;
      st.pc++;
    }
    running = false;
  }
  function label(n) { for (var i = 0; i < B.script.length; i++) if (B.script[i][0] === 'label' && B.script[i][1] === n) return i; throw new Error('no label ' + n); }
  async function seq(list) { for (var i = 0; i < list.length; i++) { var r = await step(list[i]); if (r && (r.goto || r.end)) return r; } }

  function cond(c) { // 'flag' | '!flag' | 'trust_elias>=2'
    var m = /^(!?)(\w+)(?:(>=|<=|>|<|==)(-?\d+))?$/.exec(c); if (!m) return false;
    var v = st.flags[m[2]] || 0, r;
    if (m[3]) { var n = +m[4]; r = m[3] === '>=' ? v >= n : m[3] === '<=' ? v <= n : m[3] === '>' ? v > n : m[3] === '<' ? v < n : v == n; } else r = !!v;
    return m[1] ? !r : r;
  }

  async function step(s) {
    var k = s[0];
    switch (k) {
      case 'label': case 'save': return;
      case 'chapter': return chapter(s[1], s[2]);
      case 'room': hideBox(); S3.load(B.rooms[s[1]]); S3.mode(s[2] || 'look'); if (s[3]) S3.setView(s[3][0], s[3][1], s[3][2], s[3][3]); el.top.textContent = st.chap || ''; await wait(80); return;
      case 'view': S3.lookAt(s[1], s[2]); await wait(s[2] || 700); return;
      case 'show': showP(s[1], s[2], s[3]); return;
      case 'hide': hideP(s[1]); return;
      case 'clear': Object.keys(portraits).forEach(hideP); return;
      case 'say': return say(s[1], s[2], s[3]);
      case 'narr': return say('narr', null, s[1]);
      case 'think': return say('think', null, s[1]);
      case 'sfx': G.sfx(s[1]); return;
      case 'fx': return fx(s[1], s[2]);
      case 'wait': await wait(s[1]); return;
      case 'set': Object.keys(s[1]).forEach(function (kk) { st.flags[kk] = s[1][kk]; }); save(); return;
      case 'add': Object.keys(s[1]).forEach(function (kk) { st.flags[kk] = (st.flags[kk] || 0) + s[1][kk]; }); save(); return;
      case 'if': if (cond(s[1])) return { goto: s[2] }; else if (s[3]) return { goto: s[3] }; return;
      case 'goto': return { goto: s[1] };
      case 'evidence': return gainEv(s[1], s[2]);
      case 'person': if (st.ppl.indexOf(s[1]) < 0) { st.ppl.push(s[1]); save(); } return;
      case 'investigate': return investigate(s[1]);
      case 'interro': return interro(s[1]);
      case 'board': return board(s[1]);
      case 'cipher': return cipher(s[1]);
      case 'timed': return timed(s[1]);
      case 'choice': return choice(s[1], s[2]);
      case 'card': return bigCard(s[1], s[2], s[3]);
      case 'end': return ending(s[1]);
    }
  }

  /* ---------------- portraits + dialogue ---------------- */
  function showP(who, emo, side) {
    var c = B.chars[who]; if (!c) return;
    var p = portraits[who];
    if (!p) { var d = document.createElement('div'); d.className = 'pt ' + (side || c.side || 'r'); el.por.appendChild(d); p = portraits[who] = { el: d, P: FACE.portrait(d, c.face) }; requestAnimationFrame(function () { d.classList.add('shown'); }); }
    else if (side) { p.el.classList.remove('l', 'r', 'c'); p.el.classList.add(side); }
    if (emo) p.P.set(emo);
    return p;
  }
  function hideP(who) { var p = portraits[who]; if (!p) return; p.P.kill(); p.el.classList.remove('in'); var d = p.el; setTimeout(function () { d.remove(); }, 400); delete portraits[who]; }
  function hideBox() { el.box.classList.remove('on'); }

  function playVoice(who, text) {
    if (audio) { audio.pause(); audio = null; }
    if (!voiceOn) return null;
    var id = E.lineId(who, text);
    if (!(B.voice && B.voice[id])) return null;
    var a = new Audio(B.voiceDir + id + '.ogg'); a.volume = 1;
    var pr = a.play(); if (pr && pr.catch) pr.catch(function () { });
    audio = a; return a;
  }
  function say(who, emo, text) {
    return new Promise(function (res) {
      var c = B.chars[who] || {}, isN = who === 'narr', isT = who === 'think';
      Object.keys(portraits).forEach(function (k) { portraits[k].el.classList.toggle('dim', k !== who); portraits[k].el.classList.remove('talk'); });
      var P = null;
      if (!isN && !isT && c.face) { var p = showP(who, emo); P = p.P; p.el.classList.add('talk'); }
      el.box.className = 'on' + (isN ? ' narr' : '') + (isT ? ' think' : '');
      el.nm.textContent = isN ? (B.narrName || 'Report') : isT ? (B.chars[B.hero].n + ' · thinking') : c.n;
      el.nm.style.background = isN ? '#3a3f55' : isT ? '#5a4b7a' : (c.col || '#7a5cff');
      el.nx.style.opacity = 0;
      var a = playVoice(isT ? B.hero : who, text);
      var dur = Math.max(900, text.length * 52);
      if (P) P.talk(a ? dur * 1.15 : dur);
      if (a) a.onloadedmetadata = function () { if (P && isFinite(a.duration)) P.talk(a.duration * 1000 - 120); };
      var i = 0, html = esc(text), plain = text.replace(/\*/g, ''), done = false;
      el.tx.innerHTML = '';
      clearInterval(typing);
      typing = setInterval(function () { i += 2; el.tx.textContent = plain.slice(0, i); if (i % 6 === 0 && !a && !isN) G.sfx && G.sfxSoft && G.sfxSoft(); if (i >= plain.length) finish(); }, 34);
      function finish() { clearInterval(typing); el.tx.innerHTML = html; done = true; el.nx.style.opacity = 1; if (auto) { var go = function () { setTimeout(next, 650); }; if (a && !a.ended) a.onended = go; else setTimeout(next, Math.max(1200, text.length * 40)); } }
      var finished = false;
      function next() { if (finished) return; finished = true; el.box.removeEventListener('click', onTap); el.stage.removeEventListener('click', onTap); if (P) P.stop(); if (audio && !auto) { audio.pause(); } logArr.push([who, text]); if (logArr.length > 120) logArr.shift(); res(); }
      function onTap(e) { if (e) e.stopPropagation(); if (!done) { finish(); return; } G.sfx('tap'); next(); }
      el.box.addEventListener('click', onTap);
      el.stage.addEventListener('click', onTap);
    });
  }

  function chapter(t, sub) {
    hideBox(); Object.keys(portraits).forEach(hideP);
    el.top.textContent = t;
    el.title.innerHTML = '<div class="tc-k">' + esc(sub || '') + '</div><div class="tc-t">' + esc(t) + '</div><div class="tc-l"></div>';
    el.title.classList.add('on'); G.sfx('clue');
    return wait(2600).then(function () { el.title.classList.remove('on'); return wait(500); });
  }
  function fx(kind, arg) {
    var f = document.body;
    if (kind === 'shake') { f.classList.remove('shake'); void f.offsetWidth; f.classList.add('shake'); G.vib(40); G.sfx('drop'); return wait(400); }
    if (kind === 'flash') { var d = G.h('<div class="flash"></div>'); f.appendChild(d); setTimeout(function () { d.remove(); }, 700); return wait(300); }
    if (kind === 'black') { el.stage.classList.toggle('black', !!arg); return wait(600); }
    if (kind === 'bell') { [0, 1, 2, 3].slice(0, arg || 4).forEach(function (i) { setTimeout(function () { G.sfx('bell'); }, i * 900); }); return wait((arg || 4) * 900); }
    if (kind === 'blur') { el.stage.classList.toggle('blur', !!arg); return; }
    if (kind === 'echo') { el.stage.classList.toggle('echo', !!arg); return; }
    if (kind === 'water') { S3.water(arg); return; }
  }

  /* ---------------- evidence ---------------- */
  function gainEv(id, quiet) {
    if (st.ev.indexOf(id) >= 0) return;
    st.ev.push(id); save();
    if (quiet) return;
    var e = B.evidence[id];
    G.sfx('clue'); G.vib(15);
    return bigCard(e.ic, 'Evidence added · ' + e.n, e.d);
  }
  function bigCard(ic, t, d) {
    return new Promise(function (res) {
      var c = G.h('<div class="evc"><div class="evc-i">' + ic + '</div><div class="evc-t">' + esc(t) + '</div><div class="evc-d">' + esc(d) + '</div><button class="btn pink wide">Continue</button></div>');
      el.ov.innerHTML = ''; el.ov.appendChild(c); el.ov.classList.add('on', 'dark');
      c.querySelector('button').onclick = function () { G.sfx('tap'); el.ov.classList.remove('on', 'dark'); el.ov.innerHTML = ''; res(); };
    });
  }
  function evList(filter, pick) {
    var h = '<div class="evgrid">';
    st.ev.forEach(function (id) { var e = B.evidence[id]; if (!e) return; h += '<button class="evb" data-id="' + id + '"><span class="evb-i">' + e.ic + '</span><b>' + esc(e.n) + '</b><small>' + esc(e.d) + '</small></button>'; });
    return h + '</div>';
  }
  function sheet(title, html, onReady) {
    var s = G.h('<div class="sheet2"><div class="sh-h"><b>' + esc(title) + '</b><button class="ib" id="shX">✕</button></div><div class="sh-b">' + html + '</div></div>');
    document.body.appendChild(s); requestAnimationFrame(function () { s.classList.add('on'); });
    function close() { s.classList.remove('on'); setTimeout(function () { s.remove(); }, 300); }
    s.querySelector('#shX').onclick = function () { G.sfx('tap'); close(); if (s._onClose) s._onClose(); };
    G.pushBack && G.pushBack(close);
    if (onReady) onReady(s, close);
    return s;
  }
  function notebook() {
    G.sfx('tap');
    var ppl = '<div class="ppl">' + st.ppl.map(function (id) { var c = B.chars[id]; return '<div class="pp"><div class="pp-f" data-f="' + id + '"></div><div><b>' + esc(c.n) + '</b><small>' + esc(c.bio || '') + '</small></div></div>'; }).join('') + '</div>';
    sheet('Notebook', '<div class="nb-t">Evidence</div>' + (st.ev.length ? evList() : '<p class="muted">Nothing yet.</p>') + '<div class="nb-t">People</div>' + (st.ppl.length ? ppl : '<p class="muted">Nobody yet.</p>') + '<div class="nb-t">Instinct used: ' + st.inst + ' · Mistakes: ' + st.wrong + '</div>', function (s) {
      s.querySelectorAll('[data-f]').forEach(function (d) { d.innerHTML = FACE.svg(B.chars[d.dataset.f].face, 'neutral'); });
    });
  }
  function menu() {
    G.sfx('tap');
    sheet('Menu', '<button class="btn ghost wide" id="mV">Voice: ' + (voiceOn ? 'On' : 'Off') + '</button><button class="btn ghost wide" id="mA">Auto-play: ' + (auto ? 'On' : 'Off') + '</button><button class="btn ghost wide" id="mL">Story log</button><button class="btn ghost wide" id="mC">Codex</button><button class="btn ghost wide" id="mT">Title screen</button>', function (s, close) {
      s.querySelector('#mV').onclick = function () { voiceOn = !voiceOn; G.save('story_voice', voiceOn); this.textContent = 'Voice: ' + (voiceOn ? 'On' : 'Off'); if (!voiceOn && audio) audio.pause(); };
      s.querySelector('#mA').onclick = function () { auto = !auto; this.textContent = 'Auto-play: ' + (auto ? 'On' : 'Off'); };
      s.querySelector('#mL').onclick = function () { close(); sheet('Story log', logArr.slice().reverse().map(function (l) { var c = B.chars[l[0]] || {}; return '<p class="lg"><b>' + esc(l[0] === 'narr' ? 'Report' : l[0] === 'think' ? 'Thought' : c.n) + '</b> ' + esc(l[1]) + '</p>'; }).join('') || '<p class="muted">Empty.</p>'); };
      s.querySelector('#mC').onclick = function () { close(); codex(); };
      s.querySelector('#mT').onclick = function () { close(); location.reload(); };
    });
  }
  function codex() {
    G.sfx('tap');
    var h = (B.codex || []).map(function (c) { return '<details class="cx"><summary>' + esc(c[0]) + '</summary><div>' + c[1].split('\n\n').map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div></details>'; }).join('');
    sheet('Codex', h);
  }

  /* ---------------- investigation ---------------- */
  var inv = null;
  function onPick(id, found) {
    if (!inv) return;
    var c = inv.def.clues.find(function (x) { return x.id === id; }); if (!c) return;
    if (inv.busy) return; inv.busy = true;
    S3.lookAt(c.p, 500);
    (async function () {
      await wait(450);
      el.hud.classList.add('hide');
      if (found) { G.toast(c.again || 'Already in your notebook.'); }
      else {
        S3.found(id); inv.found[id] = 1; G.sfx('clue'); G.vib(12);
        await seq(c.lines.map(function (l) { return l[0] === 'say' || l[0] === 'think' || l[0] === 'narr' || l[0] === 'evidence' || l[0] === 'show' || l[0] === 'set' ? l : ['say'].concat(l); }));
        if (c.ev) await gainEv(c.ev);
        Object.keys(portraits).forEach(hideP);
      }
      hideBox(); el.hud.classList.remove('hide'); inv.busy = false; hud();
    })();
  }
  function hud() {
    if (!inv) return;
    var need = inv.def.need || inv.def.clues.filter(function (c) { return !c.opt; }).map(function (c) { return c.id; }), got = need.filter(function (i) { return inv.found[i]; }).length, all = inv.def.clues.filter(function (c) { return inv.found[c.id]; }).length;
    el.hud.innerHTML = '<div class="h-t">' + esc(inv.def.goal || 'Search the scene. Drag to look, tap the floor to walk, tap ✦ to inspect.') + '</div><div class="h-r"><span class="h-c">' + got + ' / ' + need.length + ' key clues · ' + all + ' / ' + inv.def.clues.length + ' total</span>' +
      '<button class="btn small ghost" id="hH">💡 Instinct</button>' + (got >= need.length ? '<button class="btn small pink" id="hD">Done here</button>' : '') + '</div>';
    $('#hH').onclick = function () {
      var left = inv.def.clues.filter(function (c) { return !inv.found[c.id] && need.indexOf(c.id) >= 0; });
      if (!left.length) left = inv.def.clues.filter(function (c) { return !inv.found[c.id]; });
      if (!left.length) { G.toast('You have seen everything here.'); return; }
      G.ask('Use Instinct?', 'A nudge toward something you missed. Your final rating counts how often you used it.', [{ t: 'Nudge me', c: 'pink', f: function () { st.inst++; save(); var c = left[0]; S3.hint(c.id); S3.lookAt(c.p, 900); G.toast(c.hint || 'Look over there.'); } }, { t: 'No, I\'ll look' }]);
    };
    var d = $('#hD'); if (d) d.onclick = function () { G.sfx('tap'); var r = inv.res; inv = null; el.hud.classList.remove('on'); S3.mode('look'); r(); };
  }
  function investigate(roomId) {
    return new Promise(function (res) {
      var def = B.rooms[roomId];
      hideBox(); Object.keys(portraits).forEach(hideP);
      S3.load(def); S3.mode('walk');
      inv = { def: def, found: {}, res: res, busy: false };
      window.__nextClue = function () { if (!inv || inv.busy) return null; var c = inv.def.clues.find(function (x) { return !inv.found[x.id]; }); return c && c.id; };
      el.hud.classList.add('on'); hud();
      if (!G.load('story_tip', 0)) { G.save('story_tip', 1); G.toast('Drag to look around · tap the floor to walk · tap ✦ sparkles to inspect', 4500); }
    });
  }

  /* ---------------- interrogation ---------------- */
  function interro(id) {
    var D = B.interros[id];
    return new Promise(function (res) {
      (async function () {
        if (D.intro) await seq(D.intro);
        var broken = {}, idx = 0, lies = D.stmts.filter(function (s) { return s.lie; }).length;
        var ui = G.h('<div class="it"><div class="it-h"><span class="it-n">' + esc(D.title || 'Testimony') + '</span><span class="it-hp"></span></div><div class="it-s"></div><div class="it-b"><button class="btn small ghost" data-a="prev">◀</button><button class="btn small ghost" data-a="press">Press</button><button class="btn small pink" data-a="present">Present</button><button class="btn small ghost" data-a="hint">💡</button><button class="btn small ghost" data-a="next">▶</button></div>' + (lies ? '' : '<button class="btn small mint wide" data-a="done" style="margin-top:6px">Finish questioning</button>') + '</div>');
        document.body.appendChild(ui);
        function hp() { ui.querySelector('.it-hp').innerHTML = '♥'.repeat(Math.max(0, st.hearts)) + '<span style="opacity:.25">' + '♥'.repeat(Math.max(0, 5 - st.hearts)) + '</span>'; }
        async function show() {
          hp(); var s = D.stmts[idx];
          ui.querySelector('.it-s').innerHTML = '<small>Statement ' + (idx + 1) + ' / ' + D.stmts.length + (broken[idx] ? ' · <b style="color:#7dffb5">broken</b>' : '') + '</small>';
          ui.classList.add('busy'); await say(D.who, s.emo || 'neutral', s.t); ui.classList.remove('busy');
        }
        var lock = false;
        ui.addEventListener('click', async function (e) {
          var b = e.target.closest('[data-a]'); if (!b || lock) return; lock = true; G.sfx('tap');
          var a = b.dataset.a, s = D.stmts[idx];
          try {
            if (a === 'done') { ui.remove(); if (D.outro) await seq(D.outro); hideBox(); Object.keys(portraits).forEach(hideP); res(); return; }
            if (a === 'next') { idx = (idx + 1) % D.stmts.length; await show(); }
            else if (a === 'prev') { idx = (idx - 1 + D.stmts.length) % D.stmts.length; await show(); }
            else if (a === 'press') { ui.classList.add('busy'); await seq(s.press || [['think', 'Nothing more to squeeze out of that one.']]); ui.classList.remove('busy'); await show(); }
            else if (a === 'hint') {
              G.ask('Use Instinct?', 'A nudge. It counts against your rating.', [{ t: 'Nudge me', c: 'pink', f: function () { st.inst++; save(); var li = D.stmts.findIndex(function (x, i) { return x.lie && !broken[i]; }); G.toast(li === idx ? (D.stmts[li].hint2 || 'This statement. Check your notebook.') : 'Statement ' + (li + 1) + ' doesn\'t sit right. ' + (D.stmts[li].hint1 || ''), 4500); } }, { t: 'Cancel' }]);
            }
            else if (a === 'present') {
              var pick = await pickEv('Present evidence against:\n“' + s.t + '”');
              if (pick) {
                if (s.lie && (s.lie === pick || (Array.isArray(s.lie) && s.lie.indexOf(pick) >= 0)) && !broken[idx]) {
                  broken[idx] = 1; G.sfx('good'); await fx('shake'); ui.classList.add('busy'); await seq(s.brk); ui.classList.remove('busy');
                  if (Object.keys(broken).length >= lies) { ui.remove(); if (D.outro) await seq(D.outro); res(); return; }
                  idx = D.stmts.findIndex(function (x, i) { return x.lie && !broken[i]; }); if (idx < 0) idx = 0; await show();
                } else {
                  st.hearts--; st.wrong++; save(); G.sfx('bad'); G.vib(60); ui.classList.add('busy');
                  await seq(s.wrong && s.wrong[pick] ? s.wrong[pick] : (D.wrong || [['say', D.who, 'smug', 'And what is that supposed to prove?']]));
                  ui.classList.remove('busy');
                  if (st.hearts <= 0) { st.hearts = 5; save(); ui.remove(); await seq(D.fail || [['narr', 'The interview is called off. You regroup, and try again.']]); return interro(id).then(res); }
                  await show();
                }
              }
            }
          } finally { lock = false; }
        });
        await show();
      })();
    });
  }
  function pickEv(prompt) {
    return new Promise(function (res) {
      var done = false;
      var s = sheet('Present evidence', '<p class="muted" style="white-space:pre-line">' + esc(prompt) + '</p>' + evList(), function (s, close) {
        s.querySelectorAll('.evb').forEach(function (b) { b.onclick = function () { done = true; close(); res(b.dataset.id); }; });
      });
      s._onClose = function () { if (!done) res(null); };
    });
  }

  /* ---------------- deduction board ---------------- */
  function board(id) {
    var D = B.boards[id];
    return new Promise(function (res) {
      var ui = G.h('<div class="bd"><div class="bd-h"><b>' + esc(D.title) + '</b><small>Pin your theory. Each wrong pin costs a heart.</small></div><div class="bd-c"><svg class="bd-s"></svg><div class="bd-pins"></div></div><div class="bd-q"></div></div>');
      document.body.appendChild(ui); hideBox(); Object.keys(portraits).forEach(hideP);
      var pins = ui.querySelector('.bd-pins'), svg = ui.querySelector('.bd-s'), qi = 0, placed = [];
      D.qs.forEach(function (q, i) { if (q.pin) { var p = G.h('<div class="pin" style="left:' + q.pin[0] + '%;top:' + q.pin[1] + '%"><span>?</span><small>' + esc(q.short) + '</small></div>'); pins.appendChild(p); q._el = p; } });
      function line(a, b) { var r = pins.getBoundingClientRect(); var A = a.getBoundingClientRect(), Bb = b.getBoundingClientRect(); var l = document.createElementNS('http://www.w3.org/2000/svg', 'line'); l.setAttribute('x1', A.left - r.left + A.width / 2); l.setAttribute('y1', A.top - r.top + 14); l.setAttribute('x2', Bb.left - r.left + Bb.width / 2); l.setAttribute('y2', Bb.top - r.top + 14); l.setAttribute('class', 'str'); svg.appendChild(l); }
      function ask() {
        if (qi >= D.qs.length) { ui.classList.add('solved'); G.sfx('win'); setTimeout(function () { ui.remove(); res(); }, 1400); return; }
        var q = D.qs[qi], opts = q.opts.map(function (o, i) { return [o, i]; }); G.shuffle(opts);
        ui.querySelector('.bd-q').innerHTML = '<div class="bq-t">' + esc(q.q) + '</div><div class="bq-o">' + opts.map(function (o) { var e = B.evidence[o[0]], c = B.chars[o[0]]; var lab = e ? e.ic + ' ' + e.n : c ? c.n : o[0]; return '<button class="chip" data-i="' + o[1] + '">' + esc(lab) + '</button>'; }).join('') + '</div><div class="bq-f">' + '♥'.repeat(st.hearts) + ' · Q' + (qi + 1) + '/' + D.qs.length + ' <button class="btn small ghost" id="bqH">💡</button></div>';
        ui.querySelectorAll('[data-i]').forEach(function (b) {
          b.onclick = function () {
            if (+b.dataset.i === q.a) {
              G.sfx('good'); G.vib(15); b.classList.add('ok');
              if (q._el) { q._el.classList.add('set'); q._el.querySelector('span').textContent = (B.evidence[q.opts[q.a]] || {}).ic || '👤'; q._el.querySelector('small').textContent = (B.evidence[q.opts[q.a]] || B.chars[q.opts[q.a]] || {}).n || q.short; placed.forEach(function (p) { if ((q.link || []).indexOf(p.i) >= 0) line(p.el, q._el); }); placed.push({ i: qi, el: q._el }); }
              G.toast(q.why, 3200); qi++; setTimeout(ask, 900);
            } else { st.hearts = Math.max(1, st.hearts - 1); st.wrong++; save(); G.sfx('bad'); G.vib(50); b.classList.add('no'); b.disabled = true; G.toast(q.no || 'That doesn\'t hold together.', 2600); ui.querySelector('.bq-f').firstChild.textContent = '♥'.repeat(st.hearts) + ' · Q' + (qi + 1) + '/' + D.qs.length + ' '; }
          };
        });
        ui.querySelector('#bqH').onclick = function () { G.ask('Use Instinct?', 'A nudge for this question.', [{ t: 'Nudge me', c: 'pink', f: function () { st.inst++; save(); G.toast(q.hint || 'Think about the timing.', 4000); } }, { t: 'Cancel' }]); };
      }
      ask();
    });
  }

  /* ---------------- cipher ---------------- */
  function cipher(id) {
    var D = B.ciphers[id];
    return new Promise(function (res) {
      var ans = D.answer.toUpperCase(), cur = [];
      var ui = G.h('<div class="cp"><div class="cp-h">' + esc(D.title) + '</div><div class="cp-p">' + D.paper + '</div><div class="cp-k">' + esc(D.prompt) + '</div><div class="cp-slots"></div><div class="cp-pad"></div><div class="cp-f"><button class="btn small ghost" id="cpB">⌫</button><button class="btn small ghost" id="cpH">💡 Instinct</button></div></div>');
      document.body.appendChild(ui); hideBox();
      var pad = ui.querySelector('.cp-pad'); 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach(function (c) { var b = G.h('<button>' + c + '</button>'); b.onclick = function () { if (cur.length < ans.length) { cur.push(c); G.sfx('tap'); draw(); } }; pad.appendChild(b); });
      var hints = 0;
      function draw() { ui.querySelector('.cp-slots').innerHTML = ans.split('').map(function (_, i) { return '<span class="' + (cur[i] ? 'f' : '') + '">' + (cur[i] || '') + '</span>'; }).join(''); if (cur.length === ans.length) { if (cur.join('') === ans) { G.sfx('win'); ui.classList.add('solved'); setTimeout(function () { ui.remove(); res(); }, 1200); } else { G.sfx('bad'); G.vib(50); st.wrong++; save(); ui.querySelector('.cp-slots').classList.add('bad'); setTimeout(function () { ui.querySelector('.cp-slots').classList.remove('bad'); cur = []; draw(); }, 700); } } }
      ui.querySelector('#cpB').onclick = function () { cur.pop(); draw(); };
      ui.querySelector('#cpH').onclick = function () { G.ask('Use Instinct?', 'Each nudge reveals more.', [{ t: 'Nudge me', c: 'pink', f: function () { st.inst++; save(); var h = D.hints[Math.min(hints, D.hints.length - 1)]; hints++; G.toast(h, 5000); } }, { t: 'Cancel' }]); };
      draw();
    });
  }

  /* ---------------- timed scene ---------------- */
  function timed(id) {
    var D = B.timed[id];
    return new Promise(function (res) {
      var def = B.rooms[D.room]; hideBox(); Object.keys(portraits).forEach(hideP); S3.load(def); S3.mode('walk');
      var t = D.secs, found = {}, over = false, tm = null;
      inv = null;
      var bar = G.h('<div class="tm"><div class="tm-t">' + esc(D.goal) + '</div><div class="tm-b"><i></i></div><div class="tm-n"></div></div>');
      document.body.appendChild(bar);
      S3.onPick = function (cid) {
        if (over) return; var c = def.clues.find(function (x) { return x.id === cid; }); if (!c || found[cid]) return;
        found[cid] = 1; S3.found(cid); G.sfx('clue'); G.vib(15); G.toast(c.short || c.hint || 'Found.', 2000);
        if (D.need.every(function (n) { return found[n]; })) { over = true; clearInterval(tm); bar.remove(); S3.onPick = onPick; S3.water(def.waterY || .2); res(); }
      };
      tm = setInterval(function () {
        if (document.hidden) return;
        t -= .1; var f = Math.max(0, t / D.secs);
        bar.querySelector('i').style.width = (f * 100) + '%'; bar.querySelector('.tm-n').textContent = Math.ceil(t) + 's';
        S3.water((def.waterY || .2) + (1 - f) * (D.rise || 1.3));
        if (t <= 0) { over = true; clearInterval(tm); bar.remove(); S3.onPick = onPick; G.sfx('lose'); st.wrong++; save(); seq(D.fail).then(function () { timed(id).then(res); }); }
      }, 100);
    });
  }

  /* ---------------- choice ---------------- */
  function choice(opts, prompt) {
    return new Promise(function (res) {
      var ui = G.h('<div class="ch">' + (prompt ? '<div class="ch-p">' + esc(prompt) + '</div>' : '') + opts.map(function (o, i) { return '<button class="ch-o" data-i="' + i + '">' + esc(o[0]) + '</button>'; }).join('') + '</div>');
      document.body.appendChild(ui); requestAnimationFrame(function () { ui.classList.add('on'); });
      ui.querySelectorAll('[data-i]').forEach(function (b) {
        b.onclick = function () {
          G.sfx('pop'); G.vib(12); var o = opts[+b.dataset.i]; ui.remove();
          if (o[2]) Object.keys(o[2]).forEach(function (k) { st.flags[k] = (st.flags[k] || 0) + o[2][k]; });
          save();
          if (Array.isArray(o[1])) seq(o[1]).then(function (r) { res(r); }); else if (o[1]) res({ goto: o[1] }); else res();
        };
      });
    });
  }

  /* ---------------- ending ---------------- */
  function ending(id) {
    var D = B.endings[id];
    st.ends[id] = 1; st.done = true; save();
    var rate = st.inst === 0 && st.wrong <= 1 ? 'S · Master Detective' : st.inst <= 2 && st.wrong <= 4 ? 'A · Sharp Inspector' : st.inst <= 5 ? 'B · Steady Hand' : 'C · Got There';
    hideBox(); Object.keys(portraits).forEach(hideP);
    var ui = G.h('<div class="cover end"><div class="cv-k">Ending · ' + Object.keys(st.ends).length + ' of ' + B.endCount + ' found</div><h1 class="cv-t">' + esc(D.t) + '</h1><div class="cv-s">' + esc(D.d) + '</div><div class="rate">' + rate + '<small>Instinct used ' + st.inst + ' · Mistakes ' + st.wrong + '</small></div><div class="cv-b"><button class="btn pink wide" id="enN">' + esc(B.nextText || 'Book Two arrives in an update') + '</button><button class="btn ghost wide" id="enR">Play again for another ending</button><button class="btn ghost wide" id="enH">Home</button></div></div>');
    el.ov.innerHTML = ''; el.ov.appendChild(ui); el.ov.classList.add('on'); G.sfx('win'); G.confetti && G.confetti();
    $('#enN').onclick = B.onNext || function () { G.toast('Book Two: The Glass Tide arrives as an update.'); };
    $('#enR').onclick = function () { var ends = st.ends; st = { pc: 0, flags: {}, ev: [], ppl: [], hearts: 5, inst: 0, wrong: 0, ends: ends, chap: '' }; save(); location.reload(); };
    $('#enH').onclick = function () { G.pageHome ? G.pageHome() : history.back(); };
    return { end: true };
  }
})();
