/* The exam runner: no hints, no feedback until the end, the clock never stops, audio plays only as often as the real exam allows. */
(function () {
  'use strict';
  var L = window.LEARN, X = window.EXAM = {}, NUM = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn'];
  /* Goethe A1: each part is worth 15 raw points, times 1.66, and the total is rounded once at the end. */
  X.a1 = function (raw) { var t = 0, all = true; ['hoeren', 'lesen', 'schreiben', 'sprechen'].forEach(function (k) { if (raw[k] == null) all = false; else t += raw[k] * 1.66; }); var p = Math.min(100, Math.round(t + 1e-9)); return { points: p, complete: all, pass: all && p >= 60 }; };
  X.lines = function (sec) { /* every line this section speaks, for the recording tool */
    var o = []; sec.parts.forEach(function (p) { o.push(['erz', 'de', p.say]); if (p.ex) { o.push(['erz', 'de', 'Beispiel.']); p.ex.audio.forEach(function (a) { o.push([a[0], 'de', a[1]]); }); } p.items.forEach(function (it) { o.push(['erz', 'de', 'Nummer ' + NUM[it.n] + '.']); it.audio.forEach(function (a) { o.push([a[0], 'de', a[1]]); }); }); }); o.push(['erz', 'de', 'Ende des Prüfungsteils Hören.']); return o;
  };
  X.run = function (sec, done) {
    var key = 'learn_exam_' + sec.id, st = G.load(key, null), fresh = !st; if (fresh) st = { ans: {}, end: Date.now() + sec.min * 6e4, pos: 0, plays: 0 };
    var over = false, el = G.h('<div id="exam"><div class="et"><b>' + G.esc(sec.title) + '</b><span class="tm"></span></div><div class="eb"></div><div class="ef"><span></span><button class="btn small" style="background:#1c6b58;color:#fff">Abgeben</button></div></div>');
    document.body.appendChild(el); var eb = el.querySelector('.eb'), info = el.querySelector('.ef span'), tm = el.querySelector('.tm'), rows = {};
    var rm; function arm() { rm = G.pushBack(function () { arm(); G.toast('The exam keeps running. Hand it in to stop.', 3000); }); } arm();
    function save() { G.save(key, st); }
    function opts(it, box, ex) { (it.opts || ['Richtig', 'Falsch']).forEach(function (o, i) { var b = G.h('<button class="eo">' + (it.opts ? '<b>' + 'abc'[i] + '</b>' : '') + '<span>' + G.esc(o) + '</span></button>'); if (ex) { b.disabled = true; if (i === it.a) b.classList.add('sel'); } else { if (st.ans[it.n] === i) b.classList.add('sel'); b.onclick = function () { st.ans[it.n] = i; G.$$('.eo', box).forEach(function (x) { x.classList.toggle('sel', x === b); }); save(); count(); }; } box.appendChild(b); }); }
    sec.parts.forEach(function (p) {
      eb.appendChild(G.h('<h2 style="margin:18px 0 10px">' + G.esc(p.title) + '</h2>')); eb.appendChild(G.h('<div class="ins">' + G.esc(p.say) + '</div>'));
      if (p.ex) { var e = G.h('<div class="it"><p>Beispiel: ' + G.esc(p.ex.q) + '</p></div>'); opts(p.ex, e, 1); eb.appendChild(e); }
      p.items.forEach(function (it) { var r = G.h('<div class="it"><p>' + it.n + '. ' + G.esc(it.q) + '</p></div>'); opts(it, r); eb.appendChild(r); rows[it.n] = r; });
    });
    function items() { return sec.parts.reduce(function (a, p) { return a.concat(p.items); }, []); }
    function count() { info.textContent = Object.keys(st.ans).length + ' von ' + items().length + ' beantwortet'; }
    /* the tape: a flat list, so a reload continues at the next line and never gives an extra listen */
    var tape = []; sec.parts.forEach(function (p) {
      tape.push({ l: ['erz', 'de', p.say], gap: 1200 }); if (p.ex) { tape.push({ l: ['erz', 'de', 'Beispiel.'], gap: 500 }); p.ex.audio.forEach(function (a) { tape.push({ l: [a[0], 'de', a[1]], gap: 350 }); }); tape[tape.length - 1].gap = 2500; }
      p.items.forEach(function (it) { tape.push({ l: ['erz', 'de', 'Nummer ' + NUM[it.n] + '.'], gap: 3500, n: it.n }); for (var k = 0; k < p.times; k++) { it.audio.forEach(function (a) { tape.push({ l: [a[0], 'de', a[1]], gap: 350, n: it.n }); }); tape[tape.length - 1].gap = k < p.times - 1 ? 2500 : 6000; } });
    }); tape.push({ l: ['erz', 'de', 'Ende des Prüfungsteils Hören.'], gap: 0 });
    var fast = window.__examFast || 1;
    function roll() { if (over || st.pos >= tape.length) return; var t = tape[st.pos]; st.pos++; save(); if (t.n) Object.keys(rows).forEach(function (k) { var on = +k === t.n; if (on && !rows[k].classList.contains('now')) rows[k].scrollIntoView({ block: 'center', behavior: 'smooth' }); rows[k].classList.toggle('now', on); }); L.play(t.l[0], t.l[1], t.l[2]).then(function (ok) { if (over) return; if (!ok) { start(true); return; } L.wait(t.gap / fast).then(function (k) { if (k) roll(); }); }); }
    function start(again) { if (over || el.querySelector('.go')) return; if (again && document.hidden) { return; } var g = G.h('<div class="go" style="position:absolute;inset:0;background:#f4f5f3f5;display:grid;place-items:center;text-align:center;padding:30px;z-index:3"><div><h2>' + (again || !fresh ? 'The recording was interrupted' : 'Ready?') + '</h2><p style="line-height:1.5">' + (again || !fresh ? 'The clock kept running, and the line that was playing will not repeat.' : 'Put on headphones. The recording starts at once and can’t be paused. You have ' + sec.min + ' minutes.') + '</p><button class="btn" style="background:#1c6b58;color:#fff">' + (again || !fresh ? 'Continue' : 'Start the exam') + '</button></div></div>'); g.querySelector('button').onclick = function () { g.remove(); if (fresh) { st.end = Date.now() + sec.min * 6e4; fresh = false; } save(); tick(); roll(); }; el.appendChild(g); }
    var iv; function tick() { clearInterval(iv); iv = setInterval(t1, 500); t1(); } function t1() { var s = Math.max(0, Math.ceil((st.end - Date.now()) / 1000)); tm.textContent = (s / 60 | 0) + ':' + ('0' + s % 60).slice(-2); if (!s) finish(); }
    function finish() {
      if (over) return; over = true; clearInterval(iv); L.stop(); rm(); G.save(key, null); var its = items(), right = its.filter(function (it) { return st.ans[it.n] === it.a; }).length, first = !L.S.exams.some(function (e) { return e.id === sec.id; });
      var rec = { id: sec.id, at: Date.now(), first: first, raw: right, of: its.length, ans: st.ans, by: {} }; rec.by[sec.skill] = right / its.length; L.S.exams.push(rec); L.day(2); L.save(); el.remove(); X.review(sec, rec, done);
    }
    el.querySelector('.ef button').onclick = function () { var miss = items().length - Object.keys(st.ans).length; G.ask('Hand in the exam?', miss ? miss + ' questions have no answer. A guess can score, a blank never does.' : 'You can’t change anything after this.', [{ t: 'Hand in', f: finish }, { t: 'Go back', c: 'ghost' }]); };
    count(); if (Date.now() > st.end) finish(); else { if (!fresh) tick(); start(); }
  };
  X.review = function (sec, rec, done) {
    var pts = rec.raw * 1.66, el = G.h('<div class="lp" style="z-index:45;background:var(--bg)"></div>'); document.body.appendChild(el);
    var line = rec.raw / rec.of; el.innerHTML = '<div class="ready"><div class="ring" style="--p:' + Math.round(line * 100) + '">' + rec.raw + '/' + rec.of + '</div><div><h2>' + (line >= 0.8 ? 'Strong.' : line >= 0.6 ? 'Just about there.' : 'Not enough yet.') + '</h2><p class="mut" style="margin:6px 0 0">Worth ' + pts.toFixed(1) + ' of 25 exam points. ' + (rec.first ? '' : 'You had seen this test before, so it doesn’t count towards your readiness.') + '</p></div></div><h2 style="margin-top:30px">Every question, and why</h2>';
    sec.parts.forEach(function (p) { p.items.forEach(function (it) {
      var o = it.opts || ['Richtig', 'Falsch'], ok = rec.ans[it.n] === it.a, txt = it.audio.map(function (a) { return G.esc(a[1]); }).join('<br>').replace(G.esc(it.proof), '<mark>' + G.esc(it.proof) + '</mark>');
      var r = G.h('<div class="rev"><b style="color:var(--' + (ok ? 'ok' : 'bad') + ')">' + it.n + '. ' + (ok ? 'Correct' : 'Wrong') + '</b><br>' + G.esc(it.q) + '<br>' + (ok ? '' : 'You: ' + (rec.ans[it.n] == null ? 'no answer' : G.esc(o[rec.ans[it.n]])) + '. ') + 'Answer: <b>' + G.esc(o[it.a]) + '</b><div class="tr">' + txt + '</div>' + G.esc(it.why) + '<div style="display:flex;gap:8px;margin-top:10px"><button class="btn small ghost hear">Hear it again</button><button class="btn small ghost add">Add to journal</button></div></div>');
      r.querySelector('.hear').onclick = function () { var i = 0; (function g() { if (i < it.audio.length) { var a = it.audio[i++]; L.play(a[0], 'de', a[1]).then(function (k) { if (k) g(); }); } })(); };
      r.querySelector('.add').onclick = function () { G.toast(JOURNAL.add({ f: it.proof, b: it.en, why: it.why, miss: ok ? 0 : 1, w: it.audio[0][0] }) ? 'Added to your journal' : 'Already in your journal'); }; el.appendChild(r);
    }); });
    var b = G.h('<button class="btn wide" style="margin-top:24px">Done</button>'), rm = G.pushBack(shut); function shut() { L.stop(); rm(); el.remove(); done && done(); } b.onclick = shut; el.appendChild(b);
  };
})();
