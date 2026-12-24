/* Reading, writing and speaking papers, whole exams, and the honest total. Reading is marked exactly; writing and speaking are estimates and say so. */
(function () {
  'use strict';
  var L = window.LEARN, X = window.EXAM, esc = function (s) { return G.esc(String(s == null ? '' : s)); }, K = ['h', 'l', 's', 'p'], SK = { h: 'hoeren', l: 'lesen', s: 'schreiben', p: 'sprechen' };
  X.NAMES = { h: 'Listening', l: 'Reading', s: 'Writing', p: 'Speaking' }; X.MIN = { h: 20, l: 25, s: 20, p: 15 }; X.KEYS = K; X.TARGET = 75;
  var lo = function (s) { return L._k.loose(String(s || '')).replace(/[()\/-]/g, ' ').replace(/\s+/g, ' ').trim(); };
  /* common A1 agreement slips: they cost, as they would with an examiner */
  var SLIP = [[/\bich (hast|hat|haben|bist|ist|sind|kommt|kommst|kommen|wohnt|wohnen|kannst|koennen|moechtest|moechten|machst|machen)\b/, 'ich'], [/\bdu (habe|haben|hat|bin|ist|komme|kommen|kommt|kann|koennen|moechte)\b/, 'du'], [/\b(er|es) (habe|haben|bin|sind|komme|kommen|kannst)\b/, 'er/es'], [/\bwir (habe|hat|bin|ist|komme|kann|moechte)\b/, 'wir']];
  X.slips = function (t) { t = lo(t); return SLIP.filter(function (s) { return s[0].test(t); }).map(function (s) { return s[1]; }); };
  X.markMsg = function (m, text) {
    var t = lo(text), n = t.split(' ').filter(Boolean).length, slip = X.slips(text), sents = String(text || '').split(/[.!?\n]+/).map(lo).filter(Boolean), o = { n: n, slips: slip, pts: m.pts.map(function (p) { var full = sents.some(function (s) { return p[1].test(s); }); return full ? 3 : p[2].test(t) ? 1.5 : 0; }) };
    if (slip.length) { var i = o.pts.indexOf(3); if (i >= 0) o.pts[i] = 1.5; } if (n < 15) o.pts = o.pts.map(function (p) { return Math.min(p, 1.5); });
    var hi = m.formal ? /^(sehr geehrte|guten tag)/ : /^(liebe|lieber|hallo|hi)\b/, bye = m.formal ? /mit freundlichen gruessen|freundliche gruesse/ : /gruesse|gruss|bis bald|bis dann|tschuess|dein/; o.hi = hi.test(t); o.bye = bye.test(t); o.form = (o.hi ? 0.5 : 0) + (o.bye ? 0.5 : 0);
    o.sum = o.pts.reduce(function (a, b) { return a + b; }, 0) + o.form; return o;
  };
  var ASK = /(^|\b)(wo|was|wann|wie|wer|wen|woher|wohin|warum|welche[rsnm]?|um wie viel) \S+|\b(hast|bist|kannst|magst|moechtest|\S{2,}st) du\b|\b(haben|sind|koennen|moechten|\S{2,}en) sie\b|\bgibt es\b/, REQ = /\b(koennen|koennten|wuerden|geben|haben) sie\b|\b(kannst|koenntest|gibst|hast) du\b|\b(kann|darf|duerfte) ich\b|\bich (moechte|haette|brauche)\b|\bbitte\b/;
  X.markAsk = function (c, t, req) { t = lo(t); var key = c[2].test(t), ok = (req ? REQ : ASK).test(t); return key && ok && t.split(' ').length > (req ? 2 : 2) ? (X.slips(t).length ? 1 : 2) : key || (ok && !req) ? 1 : 0; };
  X.markAns = function (a, t) { t = lo(t); return a[2].test(t) && !X.slips(t).length ? 2 : a[3].test(t) ? 1 : 0; };
  var INTRO = [/heisse|name|ich bin [a-z]/, /jahre|alt/, /komme aus|aus /, /wohne/, /spreche/, /beruf|arbeite|bin (student|koch|lehrer|arzt|ingenieur)|student|studiere|lerne/, /hobby|gern|spiele|lese|hoere/];
  X.markIntro = function (t, a, b) { t = lo(t); return INTRO.slice(a, b).filter(function (r) { return r.test(t); }).length; };

  function record(sec, raw, extra) { var first = !L.S.exams.some(function (e) { return e.id === sec.id; }), rec = Object.assign({ id: sec.id, at: Date.now(), first: first, raw: raw, of: 15, by: {} }, extra); rec.by[sec.skill] = raw / 15; L.S.exams.push(rec); L.day(2); L.save(); return rec; }
  var listen = X.run, reviewOld = X.review;
  X.review = function (sec, rec, done) { if (X.quiet) return done && done(); if (sec.skill === 'hoeren') return reviewOld(sec, rec, done); page(sec, rec, done); };
  X.run = function (sec, done) { if (sec.skill === 'hoeren') return listen(sec, done); if (sec.skill === 'sprechen') return speak(sec, done); paper(sec, done); };

  /* ---------- reading and writing: one paper, one clock ---------- */
  function paper(sec, done) {
    var key = 'learn_exam_' + sec.id, st = G.load(key, null) || { ans: {}, end: Date.now() + sec.min * 6e4 }, over = false, read = sec.skill === 'lesen', all = read ? 15 : 6;
    var el = G.h('<div id="exam"><div class="et"><b>' + sec.title + '</b><span class="tm"></span></div><div class="eb"></div><div class="ef"><span></span><button class="btn small" style="background:#1c6b58;color:#fff">Abgeben</button></div></div>'), eb = el.querySelector('.eb'), rm; document.body.appendChild(el);
    function save() { G.save(key, st); } function arm() { rm = G.pushBack(function () { arm(); G.toast('The exam keeps running. Hand it in to stop.', 3000); }); } arm(); save();
    function count() { var n = Object.keys(st.ans).filter(function (k) { return st.ans[k] !== ''; }).length; el.querySelector('.ef span').textContent = read ? n + ' von 15 beantwortet' : (sec.msg && st.ans.m ? String(st.ans.m).trim().split(/\s+/).filter(Boolean).length : 0) + ' Wörter'; return all - n; }
    if (read) sec.parts.forEach(function (p) {
      eb.appendChild(G.h('<div><h2 style="margin:22px 0 10px">' + p.title + '</h2><div class="ins">' + esc(p.say) + '</div>' + (p.texts || []).map(function (t) { return '<div class="txt"><small>' + esc(t[0]) + '</small>' + esc(t[1]) + '</div>'; }).join('') + '</div>'));
      p.items.forEach(function (it) {
        var r = G.h('<div class="it">' + (it.sign ? '<div class="sign"><small>' + esc(it.sign[0]) + '</small>' + esc(it.sign[1]) + '</div>' : '') + '<p>' + it.n + '. ' + esc(it.q) + '</p></div>');
        (it.ads ? it.ads.map(function (a, i) { return '<b>' + 'ab'[i] + '</b><span class="ad"><small>' + esc(a[0]) + '</small>' + esc(a[1]) + '</span>'; }) : ['<span>Richtig</span>', '<span>Falsch</span>']).forEach(function (o, i) { var b = G.h('<button class="eo">' + o + '</button>'); if (st.ans[it.n] === i) b.classList.add('sel'); b.onclick = function () { st.ans[it.n] = i; G.$$('.eo', r).forEach(function (x) { x.classList.toggle('sel', x === b); }); save(); count(); }; r.appendChild(b); });
        eb.appendChild(r);
      });
    }); else {
      var f = sec.form; eb.appendChild(G.h('<div><h2 style="margin:0 0 10px">Teil 1</h2><div class="ins">' + esc(f.say) + '</div><div class="form">' + f.given.map(function (g) { return '<label><span>' + esc(g[0]) + '</span><b>' + esc(g[1]) + '</b></label>'; }).join('') + f.f.map(function (g, i) { return '<label><span>(' + (i + 1) + ') ' + esc(g[0]) + '</span><input data-k="' + i + '" autocomplete="off" autocorrect="off" spellcheck="false"></label>'; }).join('') + '</div><h2 style="margin:26px 0 10px">Teil 2</h2><div class="ins">' + esc(sec.msg.say) + '<ul>' + sec.msg.pts.map(function (p) { return '<li>' + esc(p[0]) + '</li>'; }).join('') + '</ul></div><textarea data-k="m" rows="10" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="Ihr Text"></textarea><div class="uml ex"><button>ä</button><button>ö</button><button>ü</button><button>ß</button></div></div>'));
      var last = null; G.$$('[data-k]', eb).forEach(function (i) { i.value = st.ans[i.dataset.k] || ''; i.onfocus = function () { last = i; }; i.oninput = function () { st.ans[i.dataset.k] = i.value; save(); count(); }; });
      G.$$('.uml button', eb).forEach(function (b) { b.onpointerdown = function (e) { e.preventDefault(); if (!last) return; var a = last.selectionStart; last.setRangeText(b.textContent, a, last.selectionEnd, 'end'); last.oninput(); }; });
    }
    function finish() {
      if (over) return; over = true; clearInterval(iv); rm(); G.save(key, null); var raw, ex = { ans: st.ans };
      if (read) raw = sec.parts.reduce(function (a, p) { return a + p.items.filter(function (it) { return st.ans[it.n] === it.a; }).length; }, 0);
      else { ex.form = sec.form.f.map(function (g, i) { return g[1].test(lo(st.ans[i])) ? 1 : 0; }); ex.msg = X.markMsg(sec.msg, st.ans.m); raw = ex.form.reduce(function (a, b) { return a + b; }, 0) + ex.msg.sum; }
      var rec = record(sec, raw, ex); el.remove(); X.review(sec, rec, done);
    }
    function tick() { var s = Math.max(0, Math.ceil((st.end - Date.now()) / 1000)); el.querySelector('.tm').textContent = (s / 60 | 0) + ':' + ('0' + s % 60).slice(-2); if (!s) finish(); }
    var iv = setInterval(tick, 500); count(); tick();
    el.querySelector('.ef button').onclick = function () { var m = count(); G.ask('Hand in this paper?', m ? m + (m > 1 ? ' answers are' : ' answer is') + ' missing. A guess can score, a blank never does.' : 'You can’t change anything after this.', [{ t: 'Hand in', f: finish }, { t: 'Go back', c: 'ghost' }]); };
  }

  /* ---------- speaking: the examiner asks, one take each ---------- */
  X.said = function (s) { return ['Guten Tag. Bitte stellen Sie sich vor.', 'Danke. Erzählen Sie bitte weiter.', s.spell, s.num, 'Teil zwei. Fragen und antworten. Stellen Sie bitte eine Frage.', 'Gut. Noch eine Frage, bitte.', s.a2[0], 'Teil drei. Bitten formulieren. Formulieren Sie eine Bitte.', 'Gut. Und noch eine Bitte.', s.a3[0], 'Vielen Dank. Die Prüfung ist zu Ende.']; };
  function speak(sec, done) {
    var A = X.said(sec), steps = [
      /* the recorder holds 20 seconds, so the introduction is two takes */
      { p: 'Teil 1', t: 'Introduce yourself. Use these four cards.', cards: ['Name?', 'Alter?', 'Land?', 'Wohnort?'], secs: 19, max: 0.5, m: 'Ich heiße Leo. Ich bin 25 Jahre alt. Ich komme aus England. Ich wohne in Berlin.', f: function (t) { return X.markIntro(t, 0, 4) >= 3 ? 0.5 : 0; } },
      { p: 'Teil 1', t: 'Now the other three cards.', cards: ['Sprachen?', 'Beruf?', 'Hobby?'], secs: 19, max: 0.5, m: 'Ich spreche Englisch und Deutsch. Ich bin Koch von Beruf. Mein Hobby ist Musik.', f: function (t) { return X.markIntro(t, 4, 7) >= 2 ? 0.5 : 0; } },
      { p: 'Teil 1', t: 'Spell it, letter by letter.', secs: 15, max: 1, m: 'M I L L E R', f: function (t) { var w = lo(t).split(' ').filter(Boolean), s = w.filter(function (x) { return x.length <= 3 || /zet|jot|vau|ypsilon/.test(x); }).length; return s >= 3 && s >= w.length * 0.7 ? 1 : s >= 2 ? 0.5 : 0; } },
      { p: 'Teil 1', t: 'Say the number, clearly.', secs: 15, max: 1, m: 'null eins sieben vier, zwei zwei neun', f: function (t) { var n = (lo(t).match(/null|eins|ein|zwei|zwo|drei|vier|fuenf|sechs|sieben|acht|neun|zehn|elf|zwoelf|zig|\d/g) || []).length; return n >= 4 ? 1 : n >= 2 ? 0.5 : 0; } }]
      .concat(sec.p2.map(function (c) { return { p: 'Teil 2', t: 'Ask a question with this card.', cards: [c[0], c[1]], secs: 12, max: 2, m: c[3], f: function (t) { return X.markAsk(c, t); } }; }), [{ p: 'Teil 2', t: 'Answer in a full sentence.', secs: 12, max: 2, m: sec.a2[4], f: function (t) { return X.markAns(sec.a2, t); } }], sec.p3.map(function (c) { return { p: 'Teil 3', t: 'Make a polite request with this card.', cards: [c[0], c[1]], secs: 12, max: 2, m: c[3], f: function (t) { return X.markAsk(c, t, 1); } }; }), [{ p: 'Teil 3', t: 'React to the request.', secs: 12, max: 2, m: sec.a3[4], f: function (t) { return X.markAns(sec.a3, t); } }]);
    var i = 0, said = [], end = Date.now() + 15 * 6e4, over = false, talk = null, voc = [];
    steps.forEach(function (s) { lo(s.m).split(' ').forEach(function (w) { if (w.length > 2) voc.push(w); }); }); sec.p2.concat(sec.p3).forEach(function (c) { lo(c[1]).split(' ').forEach(function (w) { if (w.length > 2) voc.push(w); }); });
    var el = G.h('<div id="exam" class="oral"><div class="et"><b>Sprechen</b><span class="tm"></span></div><div class="eb"></div></div>'), eb = el.querySelector('.eb'), rm; document.body.appendChild(el);
    function arm() { rm = G.pushBack(function () { arm(); G.ask('Stop the speaking exam?', 'Everything you haven’t said yet scores zero.', [{ t: 'Stop here', f: finish }, { t: 'Keep going' }]); }); } arm();
    function show() {
      if (talk) { talk.kill(); talk = null; } if (i >= steps.length) { L.play('brandt', 'de', A[10]); return finish(); } var s = steps[i], my = i;
      eb.innerHTML = '<p class="pt">' + s.p + ' · ' + (i + 1) + ' von ' + steps.length + '</p><div class="examiner">' + L.avatar('brandt') + '<div><b>Frau Brandt</b><button class="slow">Say that again</button></div></div>' + (s.cards ? '<div class="ocards ' + (s.cards.length === 2 ? 'two' : '') + '">' + s.cards.map(function (c) { return '<span>' + esc(c) + '</span>'; }).join('') + '</div>' : '') + '<p><b>' + esc(s.t) + '</b></p><div class="ot"></div>';
      eb.querySelector('.slow').onclick = function () { L.play('brandt', 'de', A[my]); }; var ot = eb.querySelector('.ot');
      function put(t, how) { said[my] = { t: t, pt: s.f(t), max: s.max, how: how }; i = my + 1; show(); }
      function type() { if (talk) { talk.kill(); talk = null; } ot.innerHTML = '<textarea rows="3" aria-label="Your answer" autocorrect="off" spellcheck="false" placeholder="Auf Deutsch"></textarea><button class="btn wide" style="background:#1c6b58;color:#fff;margin-top:10px">Weiter</button>'; ot.querySelector('button').onclick = function () { put(ot.querySelector('textarea').value, 'typed'); }; }
      if (SPEAK.can()) { talk = SPEAK.button({ lang: 'de', secs: s.secs, idle: 'Answer', done: function (r) { if (!r.text) return G.toast((r.why || 'I didn’t catch that.') + ' This one doesn’t count. Say it again.', 3200); put(L.snap(r.text, voc), 'spoken'); } }); ot.appendChild(talk); var b = G.h('<button class="slow">Type instead</button>'); b.onclick = type; ot.appendChild(b); } else type();
      L.play('brandt', 'de', A[my]);
    }
    function finish() { if (over) return; over = true; clearInterval(iv); if (talk) talk.kill(); rm(); var out = steps.map(function (s, k) { var x = said[k] || { t: '', pt: 0, max: s.max }; return { q: A[k], c: s.cards ? s.cards.join(' · ') : '', t: x.t, pt: x.pt, max: s.max, m: s.m, how: x.how }; }), raw = out.reduce(function (a, x) { return a + x.pt; }, 0); var rec = record(sec, raw, { oral: out }); el.remove(); X.review(sec, rec, done); }
    var iv = setInterval(function () { var s = Math.max(0, Math.ceil((end - Date.now()) / 1000)); el.querySelector('.tm').textContent = (s / 60 | 0) + ':' + ('0' + s % 60).slice(-2); if (!s) finish(); }, 500); show();
  }

  /* ---------- what you lost and why ---------- */
  function page(sec, rec, done) {
    var el = G.h('<div class="lp" style="z-index:45;background:var(--bg)"></div>'), est = sec.skill !== 'lesen', p = rec.raw / 15; document.body.appendChild(el);
    el.innerHTML = '<div class="ready"><div class="ring" style="--p:' + Math.round(p * 100) + '">' + String(rec.raw).replace('.5', '½') + '/15</div><div><h2>' + (p >= 0.8 ? 'Strong.' : p >= 0.6 ? 'Just about there.' : 'Not enough yet.') + '</h2><p class="mut" style="margin:6px 0 0">Worth ' + (rec.raw * 1.66).toFixed(1) + ' of 25 exam points.' + (est ? ' This is an estimate: the phone checks content, form and common mistakes, but it isn’t an examiner.' : '') + (rec.first ? '' : ' You had seen this test before, so it doesn’t count towards your readiness.') + '</p></div></div><h2 style="margin-top:30px">' + (est ? 'Where the points went' : 'Every question, and why') + '</h2>';
    function row(ok, head, html, card) { var r = G.h('<div class="rev"><b style="color:var(--' + (ok ? 'ok' : 'bad') + ')">' + head + '</b><br>' + html + (card ? '<div style="margin-top:10px"><button class="btn small ghost">Add to journal</button></div>' : '') + '</div>'); if (card) r.querySelector('button').onclick = function () { G.toast(JOURNAL.add(card) ? 'Added to your journal' : 'Already in your journal'); }; el.appendChild(r); }
    if (sec.skill === 'lesen') sec.parts.forEach(function (pt) { pt.items.forEach(function (it) {
      var o = it.ads ? ['Anzeige a', 'Anzeige b'] : ['Richtig', 'Falsch'], ok = rec.ans[it.n] === it.a, src = it.ads ? it.ads[it.a][1] : it.sign ? it.sign[1] : (pt.texts.filter(function (t) { return t[1].indexOf(it.proof) >= 0; })[0] || [0, ''])[1];
      row(ok, it.n + '. ' + (ok ? 'Correct' : 'Wrong'), esc(it.q) + '<br>' + (ok ? '' : 'You: ' + (rec.ans[it.n] == null ? 'no answer' : o[rec.ans[it.n]]) + '. ') + 'Answer: <b>' + o[it.a] + '</b><div class="tr" style="white-space:pre-line">' + esc(src).replace(esc(it.proof), '<mark>' + esc(it.proof) + '</mark>') + '</div>' + esc(it.why), { f: it.proof.replace(/\n/g, ' '), b: it.en, why: it.why, miss: ok ? 0 : 1 });
    }); });
    if (sec.skill === 'schreiben') {
      sec.form.f.forEach(function (g, i) { row(rec.form[i], g[0] + ': ' + rec.form[i] + '/1', 'You wrote: ' + (esc(rec.ans[i]) || 'nothing') + (rec.form[i] ? '' : '. Expected: <b>' + esc(g[2]) + '</b>')); });
      sec.msg.pts.forEach(function (g, i) { var v = rec.msg.pts[i]; row(v === 3, g[0] + ': ' + v + '/3', v === 3 ? 'Covered in a clear sentence.' : (v ? 'Partly there. ' : 'Missing. ') + 'For example: <b>' + esc(g[3]) + '</b>', v === 3 ? null : { f: g[3], b: g[0], miss: 1 }); });
      row(rec.msg.form === 1, 'Greeting and ending: ' + rec.msg.form + '/1', (rec.msg.hi ? 'The greeting fits. ' : sec.msg.formal ? 'Formal letters open with “Sehr geehrte Damen und Herren,”. ' : 'Friends get “Liebe …,” or “Lieber …,”. ') + (rec.msg.bye ? 'The ending fits.' : sec.msg.formal ? 'Close with “Mit freundlichen Grüßen”.' : 'Close with “Viele Grüße”.') + (rec.msg.slips.length ? '<br>Check the verb after “' + rec.msg.slips.map(esc).join('”, “') + '”.' : '') + (rec.msg.n < 25 ? '<br>' + rec.msg.n + ' words. Aim for about 30.' : ''));
      el.appendChild(G.h('<div class="rev"><b>Your text</b><div class="tr" style="white-space:pre-line">' + (esc(rec.ans.m) || 'Empty') + '</div><b>One that gets full marks</b><div class="tr" style="white-space:pre-line">' + esc(L.mine(sec.msg.model)) + '</div></div>'));
    }
    if (sec.skill === 'sprechen') { rec.oral.forEach(function (x) { row(x.pt === x.max, x.pt + '/' + x.max + (x.c ? ' · ' + esc(x.c) : ''), esc(x.q) + '<div class="tr">' + (x.t ? (x.how === 'typed' ? 'You typed: ' : 'I heard: ') + esc(x.t) : 'No answer') + '</div>' + (x.pt === x.max ? '' : 'For example: <b>' + esc(L.mine(x.m)) + '</b>'), x.pt === x.max || x.max <= 1 ? null : { f: x.m, b: x.c || x.q, miss: 1 }); }); if (rec.oral.some(function (x) { return x.how === 'typed'; })) el.appendChild(G.h('<p class="mut">You typed at least one answer. The real exam is spoken, so repeat this part out loud.</p>')); }
    var b = G.h('<button class="btn wide" style="margin-top:24px">Done</button>'), rm = G.pushBack(shut); function shut() { L.stop(); rm(); el.remove(); done && done(); } b.onclick = shut; el.appendChild(b);
  }

  /* ---------- whole exams ---------- */
  X.sec = function (k, s) { return L.data['a1m' + k + s]; };
  X.of = function (k, first) { var raw = {}, n = 0; K.forEach(function (s) { var e = L.S.exams.filter(function (x) { return x.id === 'a1m' + k + s && (!first || x.first); }); if (e.length) { raw[SK[s]] = (first ? e[0] : e[e.length - 1]).raw; n++; } }); var r = X.a1(raw); r.raw = raw; r.n = n; return r; };
  X.grade = function (p) { return p >= 90 ? 'sehr gut' : p >= 80 ? 'gut' : p >= 70 ? 'befriedigend' : p >= 60 ? 'ausreichend' : 'nicht bestanden'; };
  X.cleared = function () { return [1, 2, 3].filter(function (k) { var r = X.of(k, true); return r.complete && r.points >= X.TARGET; }).length; };
  X.full = function (k, done) { var left = K.slice(); X.quiet = true; (function nx() { var s = left.shift(); if (!s) { X.quiet = false; return done(true); } var g = G.h('<div class="lp between" style="z-index:55;background:var(--bg)"><h2>' + X.NAMES[s] + '</h2><p class="mut">' + X.MIN[s] + ' minutes, 25 points. ' + ({ h: 'The recording starts once and can’t be paused.', l: 'Read the question first, then look for the answer.', s: 'A form with five gaps, then a message of about 30 words.', p: 'Frau Brandt asks, you answer out loud.' }[s]) + ' You see your marks when all four parts are done.</p><button class="btn wide">Start</button></div>'), rm = G.pushBack(function () { X.quiet = false; g.remove(); done(false); return true; }); g.querySelector('button').onclick = function () { rm(); g.remove(); X.run(X.sec(k, s), nx); }; document.body.appendChild(g); })(); };
})();
