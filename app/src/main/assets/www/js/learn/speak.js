/* Speaking. In the app: the offline recogniser marks each word. On the web: record and compare, no score given. */
(function () {
  'use strict';
  var P = window.SPEAK = {};
  P.can = function () { return !!(window.G67 && G67.recStart && G67.recognise); };
  P.words = function (t) { return LEARN.plain(t).toLowerCase().replace(/[^a-zäöüß0-9' ]+/g, ' ').trim().split(/\s+/).filter(Boolean); };
  /* gap = how much better other letters explain the sound. Under 1.5 is clear, over 3 is a mistake, between is "unclear", never a mark against you. */
  P.judge = function (ws) { return ws.map(function (x) { return { w: x.w, ok: x.gap < 1.5 ? 1 : x.gap > 3 ? 0 : 0.5, got: x.heard }; }); };
  P.why = { quiet: 'That was too quiet to judge. Move closer to the phone.', loud: 'That was so loud it crackled. Hold the phone a little further away.', short: 'That was too short. Tap, say the whole line, then tap again.', error: 'The speech check could not start on this phone.', lost: 'That didn’t sound like this line. Listen once more, then try again.' };
  var TIPS = [[/^ich$|ich$|icht/, 'The “ch” in “ich” is a soft hiss, like the h in “huge”. Not “ick” and not “ish”.'], [/ach|och|uch/, 'After a, o, u the “ch” comes from the throat, like clearing it softly.'], [/ü/, 'For ü, say “ee” and round your lips without moving your tongue.'], [/ö/, 'For ö, say “ay” and round your lips.'], [/^z|tz/, 'German z is always “ts”, like the end of “cats”.'], [/^w/, 'German w sounds like English v.'], [/^v/, 'German v is usually an f sound.'], [/ei/, '“ei” sounds like “eye”.'], [/ie/, '“ie” is a long “ee”.'], [/ß/, 'ß is a sharp, hissing s.'], [/er$/, 'A final “-er” is almost a short “uh”. The r is barely there.'], [/en$/, 'Let the final “-en” be heard. It often carries the grammar.'], [/^s[aeiouäöü]/, 'An s before a vowel buzzes, like English z.']];
  P.tip = function (w) { for (var i = 0; i < TIPS.length; i++) if (TIPS[i][0].test(w)) return TIPS[i][1]; return ''; };
  var rec = null, url = null;
  /* start → stop → {url, words|null}. words stays null whenever nothing trustworthy was heard. */
  P.start = function () {
    if (P.can()) return new Promise(function (ok, no) { window.__recReady = function (s) { s === 'ok' ? ok() : no(new Error(s)); }; G67.recStart(); });
    if (!navigator.mediaDevices || !window.MediaRecorder) return Promise.reject(new Error('nomic'));
    return navigator.mediaDevices.getUserMedia({ audio: true }).then(function (st) { rec = new MediaRecorder(st); rec.parts = []; rec.st = st; rec.ondataavailable = function (e) { rec.parts.push(e.data); }; rec.start(); });
  };
  P.stop = function (lang, expected) {
    if (P.can()) return new Promise(function (ok) { window.__recDone = function (r) {
      var w = r.sure ? P.judge(r.words) : null, why = r.why;
      if (w && w.length > 2 && w.filter(function (x) { return x.ok === 0; }).length > w.length * 0.7) { w = null; why = 'lost'; }
      ok({ url: r.url || null, words: w, text: r.text || '', why: P.why[why] || '' });
    }; G67.recognise(lang, LEARN.plain(expected)); });
    return new Promise(function (ok) { if (!rec) return ok({ url: null, words: null }); rec.onstop = function () { rec.st.getTracks().forEach(function (t) { t.stop(); }); if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(new Blob(rec.parts, { type: rec.mimeType })); rec = null; ok({ url: url, words: null }); }; rec.stop(); });
  };
})();
/* The talk button used everywhere: it says what it is doing, starts by itself once the microphone is allowed, and stops by itself. */
(function () {
  'use strict';
  var P = window.SPEAK, live = null;
  P.old = function () { return !!window.G67 && !P.can(); };            /* an app from before the microphone was added */
  P.any = function () { return P.can() || (!window.G67 && !!(navigator.mediaDevices && window.MediaRecorder)); };
  P.cancel = function () { if (live) live.kill(); };
  P.help = function () {
    G.modal('<h3>Turn on the microphone</h3><p>Android has blocked it for this app. To allow it:</p><ol style="padding-left:20px;line-height:1.7;margin:0 0 12px"><li>Open your phone’s <b>Settings</b>, then <b>Apps</b></li><li>Choose <b>this app</b>, then <b>Permissions</b></li><li>Tap <b>Microphone</b>, then <b>Allow while using the app</b></li></ol><p>Come back here and tap the button again. You can always type instead.</p>');
  };
  /* o: {lang, want, secs, idle, done(r)} → element with .go() to open the microphone and .kill() */
  P.button = function (o) {
    var b = G.h('<button class="talkb"><span class="ti"><svg viewBox="0 0 24 24"><path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/></svg></span><b></b><i></i></button>'), st = 'idle', timer = 0, dead = false;
    var TX = { idle: o.idle || 'Tap and speak', ask: 'Tap “Allow” on your screen', rec: 'Listening. Tap when you’re done', think: 'Checking…' };
    function set(s) { st = s; b.className = 'talkb ' + s; b.querySelector('b').textContent = TX[s]; b.disabled = s === 'think'; b.style.setProperty('--sec', secs() + 's'); }
    function secs() { return o.secs || Math.max(5, Math.min(12, 3.5 + P.words(o.want || '').length * 1.1)); }
    function open() {
      if (dead || st === 'rec' || st === 'think') return; if (live && live !== b) live.kill(); live = b; LEARN.stop(); set('ask');
      P.start().then(function () { if (dead || st !== 'ask') return quiet(); set('rec'); G.vib(15); timer = setTimeout(stop, secs() * 1000); }, function (e) {
        if (dead) return; set('idle'); if (e.message === 'granted') return setTimeout(open, 350);
        if (e.message === 'busy') return G.toast('Another app is using the microphone. Close it and try again.', 3600);
        P.help();
      });
    }
    function stop() { clearTimeout(timer); if (st !== 'rec') return; set('think'); P.stop(o.lang || 'de', o.want || '').then(function (r) { if (dead) return; set('idle'); if (live === b) live = null; o.done(r); }); }
    function quiet() { try { if (P.can()) G67.recCancel(); else P.stop(); } catch (e) { } }
    b.onclick = function () { if (st === 'rec') stop(); else open(); };
    b.go = open; b.kill = function () { if (dead) return; dead = true; clearTimeout(timer); if (st === 'rec' || st === 'ask') quiet(); if (live === b) live = null; };
    b.state = function () { return st; }; set('idle'); return b;
  };
  document.addEventListener('visibilitychange', function () { if (document.hidden && live && live.state() === 'rec') { live.kill(); G.toast('Recording stopped.'); } });
  /* Voice check: one line, before any lesson counts it */
  P.check = function () {
    var L = LEARN, p = G.h('<main class="lp vcheck" style="z-index:20;background:var(--bg)"><button class="x" aria-label="Close">✕</button><div class="teach">' + L.avatar('lina') + '<div class="bub"><i>Guten Tag!</i><br>Say this to me. If Android asks about the microphone, choose “While using the app”.</div></div><div class="saywords"><span>Guten</span> <span>Tag!</span></div><div class="vb"></div><div class="vr"></div></main>');
    var rm = G.pushBack(function () { shut(); return true; }), out = p.querySelector('.vr'), b;
    function shut() { if (b) b.kill(); L.stop(); rm(); p.remove(); }
    p.querySelector('.x').onclick = shut; document.body.appendChild(p);
    if (!P.any()) { out.innerHTML = '<p>' + (P.old() ? 'This app was made before the speaking check existed, so it has no microphone. Every lesson still works by typing. A newer app from the person who gave you this one adds it.' : 'This browser has no microphone. You can type in every lesson.') + '</p>'; return p; }
    b = P.button({ want: 'Guten Tag!', idle: 'Say “Guten Tag!”', done: function (r) {
      var sp = p.querySelectorAll('.saywords span'); sp.forEach(function (s) { s.className = ''; });
      if (r.words) { r.words.forEach(function (w, i) { sp[i].className = w.ok === 1 ? 'ok' : w.ok ? 'un' : 'no'; }); G.sfx('good'); }
      var clear = r.words && r.words.every(function (w) { return w.ok; });
      out.innerHTML = '<p><b>' + (!P.can() ? 'You were recorded. This version can’t check words, so compare by ear.' : clear ? 'Your microphone works, and I understood both words.' : r.words ? 'Your microphone works. Green words were clear, red ones need another go.' : (r.why || 'I didn’t catch that. Try again.')) + '</b></p>' + (r.text ? '<p class="mut">I heard: “' + G.esc(r.text) + '”</p>' : '');
      if (r.url) { var pb = G.h('<button class="btn ghost wide">Hear yourself</button>'); pb.onclick = function () { new Audio(r.url).play(); }; out.appendChild(pb); }
      LEARN.S.mic = P.can() && r.words ? 1 : LEARN.S.mic; LEARN.save();
    } }); p.querySelector('.vb').appendChild(b); L.play('lina', 'de', 'Guten Tag!'); return p;
  };
})();
