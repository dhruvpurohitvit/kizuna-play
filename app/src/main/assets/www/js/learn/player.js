/* The lesson player. Only a first, unaided, correct answer counts. */
(function () {
  'use strict';
  var L = window.LEARN, el, body, foot, bar, les, q, at, score, asked, route, hinted, tries, backRm;
  var lang = 'de';
  function norm(s) { return String(s).replace(/[„“”"!?.,;:…]/g, ' ').replace(/[’`´]/g, "'").replace(/\s+/g, ' ').trim(); }
  function loose(s) { return norm(s).toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss'); }
  L.norm = norm;
  /* 2 = correct, 1 = right words but spelling/capitals are off, 0 = wrong */
  L.check = function (given, answers) {
    var g = norm(given), i; if (!g) return 0;
    for (i = 0; i < answers.length; i++) { var a = norm(answers[i]); if (g.charAt(0).toUpperCase() + g.slice(1) === a.charAt(0).toUpperCase() + a.slice(1)) return 2; }
    for (i = 0; i < answers.length; i++) if (loose(g) === loose(answers[i])) return 1;
    return 0;
  };
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.random() * (i + 1) | 0, t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function btn(t, f, c) { var b = G.h('<button class="btn wide ' + (c || '') + '">' + t + '</button>'); b.onclick = f; return b; }
  function footer(html, buttons, cls) { foot.className = 'pfoot ' + (cls || ''); foot.innerHTML = html ? '<div class="fb">' + html + '</div>' : ''; buttons.forEach(function (b, i) { if (i) b.style.marginTop = '8px'; foot.appendChild(b); }); }
  function esc(s) { return L.rich(s); }

  L.open = function (lesson, done) {
    les = lesson; route = 'main'; el = G.h('<div id="player"><div class="ptop"><button class="ib px" aria-label="Close lesson">✕</button><button class="ib pp" aria-label="Previous step">‹</button><button class="pl" aria-label="Open the checklist"><span></span><i class="pb"></i></button><button class="ib pn" aria-label="Next step">›</button></div><div class="pbody"></div><div class="pfoot"></div></div>');
    document.body.appendChild(el); body = el.querySelector('.pbody'); foot = el.querySelector('.pfoot'); bar = el.querySelector('.pb');
    function shut() { SPEAK.cancel(); L.stop(); if (backRm) backRm(); backRm = null; el.remove(); done && done(); }
    function leave() { if (route === 'main') { keep(); G.toast('Your checklist is saved.'); shut(); return true; } G.ask('Leave now?', 'This extra practice starts again next time.', [{ t: 'Leave', f: shut }, { t: 'Keep going', f: function () { arm(); } }]); }
    function arm() { if (backRm) backRm(); backRm = G.pushBack(leave); }
    arm(); el.querySelector('.px').onclick = leave; L._shut = shut;
    el.querySelector('.pp').onclick = function () { if (at > 0) go(at - 1); }; el.querySelector('.pn').onclick = function () { next(); }; el.querySelector('.pl').onclick = function () { list(); };
    run(les.steps);
  };
  /* st: '' not done, ok right first time, fix right later, no still wrong, skip. first: what the first unaided try was worth */
  function run(steps) {
    steps = steps.map(L.cast); if (route === 'main' && L.duelFor) { var du = L.duelFor(les, steps), k = steps.length - 1; while (k > 0 && steps[k].t !== 'live') k--; if (du) steps = steps.slice(0, k || steps.length).concat([du], steps.slice(k || steps.length)); }
    q = steps.map(function (s) { return { s: s, st: '', first: null }; }); at = 0; combo = 0; var p = route === 'main' && L.S.part && L.S.part[les.id];
    if (p && p.st.length === q.length) { q.forEach(function (x, i) { x.st = p.st[i]; x.first = p.first[i]; }); at = Math.min(p.at, q.length - 1); }
    tally(); show();
  }
  var combo = 0;
  function tally() { var g = q.filter(function (x) { return x.first !== null; }); asked = g.length; score = g.filter(function (x) { return x.first; }).length; }
  function keep() { if (route !== 'main') return; L.S.part = L.S.part || {}; L.S.part[les.id] = { at: Math.min(at, q.length - 1), st: q.map(function (x) { return x.st; }), first: q.map(function (x) { return x.first; }) }; L.save(); }
  function mark(st) { var it = q[at]; if (!it) return; if (st === 'ok' && it.first === false) st = 'fix'; if (it.st === 'ok' && st !== 'ok') return; if (it.st === 'fix' && st === 'no') return; it.st = st; keep(); head(); }
  function open1() { return q.map(function (x, i) { return i; }).filter(function (i) { return !q[i].st || q[i].st === 'no'; }); }
  function head() { bar.innerHTML = q.map(function (x, i) { return '<u class="' + (x.st || '') + (i === at ? ' at' : '') + '"></u>'; }).join(''); el.querySelector('.pl span').textContent = at < q.length ? 'Step ' + (at + 1) + ' of ' + q.length : 'Checklist'; el.querySelector('.pp').disabled = at <= 0; el.querySelector('.pn').disabled = at >= q.length; }
  function go(i) { SPEAK.cancel(); L.stop(); at = i; keep(); show(); }
  function next() { if (at < q.length) go(at + 1); }
  function show() {
    L.stop(); hinted = false; tries = 0; delete body.dataset.done; body.scrollTop = 0; body.innerHTML = ''; head();
    if (at >= q.length) { if (open1().length) return list(true); return finish(); } STEP[q[at].s.t](q[at].s);
  }
  var ICON = { ok: '✓', fix: '✓', no: '↻', skip: '–' };
  function name(s) {
    var sh = function (t) { t = L.plain(String(t || '')); return t.length > 46 ? t.slice(0, 44) + '…' : t; };
    return ({ scene: ['Listen to the scene', s.title], teach: ['Learn it', s.board && s.board[0] ? s.board[0].de.replace(/\*/g, '') : s.say && s.say[0]], say: ['Say it', s.de], pick: ['Choose', s.q], type: [s.play ? 'Write what you hear' : 'Write it', s.play ? '' : s.q], build: ['Build the sentence', s.en || s.q], dial: ['Find the rule', 'ich, du, Sie: ' + s.stem + '…'], rush: ['Quick decisions', s.q], fix: ['Repair the mistake', s.q], live: ['Real conversation with ' + s.name, s.goal], duel: ['Echo duel', 'Beat Jonas, line by line'], keypad: ['Dial the number', s.q], tags: ['Who is who?', s.q], stretch: ['Stretch your answer', s.place] }[s.t] || [s.t, '']).map(sh);
  }
  function list(end) {
    SPEAK.cancel(); L.stop(); var left = open1(), sh = G.h('<div class="cklist"><div class="ckin"><div class="ckh"><h2>' + (end ? (left.length === 1 ? 'One step left' : left.length + ' steps left') : 'Your checklist') + '</h2><button class="ib" aria-label="Close checklist">✕</button></div><p class="mut">' + (end ? 'The lesson is finished when every box is ticked. Nothing gets skipped by accident.' : 'Go to any step, as often as you like. Your first try is what counts for the score.') + '</p><div class="ckb"></div></div></div>');
    q.forEach(function (x, i) { var n = name(x.s), b = G.h('<button class="ck ' + (x.st || '') + (i === at ? ' at' : '') + '"><i>' + (ICON[x.st] || '') + '</i><span><b>' + G.esc(n[0]) + '</b><small>' + G.esc(n[1]) + '</small></span><em>' + ({ ok: 'Done', fix: 'Fixed', no: 'Try again', skip: 'Skipped' }[x.st] || '') + '</em></button>'); b.onclick = function () { G.sfx('tap'); off(); go(i); }; sh.querySelector('.ckb').appendChild(b); });
    if (left.length) { var c = btn(end ? 'Do the next open step' : 'Continue', function () { off(); if (end) go(left[0]); else show(); }); sh.querySelector('.ckin').appendChild(c); }
    var rm = G.pushBack(function () { off(true); end ? go(left[0]) : show(); return true; }); function off(b) { if (!b) rm(); sh.remove(); }
    sh.querySelector('.ckh button').onclick = function () { off(); if (end) go(left[0]); else show(); }; el.appendChild(sh); var a = sh.querySelector('.at'); if (a) a.scrollIntoView({ block: 'center' });
  }
  /* res: true/false, or null when it cannot be judged fairly */
  function judge(res, good, bad, card) {
    var it = q[at], s = it.s;
    if (it.first === null && s.graded !== false && res !== null && !it.st) { it.first = !!res && !hinted; tally(); }
    if (res) { combo = hinted ? 0 : combo + 1; mark('ok'); G.sfx('good'); G.vib(10); } else if (res === false) { combo = 0; mark('no'); G.sfx('bad'); G.vib(30); if (card) JOURNAL.add({ f: card.f, b: card.b, why: card.why, miss: 1 }); } else mark('skip');
    var again = btn(res ? 'Do it again' : 'Try again', function () { go(at); }, res ? 'ghost' : ''), on = btn(res === false ? 'Come back to it later' : 'Continue', next, res === false ? 'ghost' : '');
    footer(res === null ? good : res ? '<b class="hd">' + (hinted ? 'Right, with a hint' : combo > 2 ? 'Correct. ' + combo + ' in a row' : 'Correct') + '</b>' + (good || '') : '<b class="hd">Not quite</b>' + bad, res === false ? [again, on] : [on, again], (res === null ? '' : res ? 'ok' : 'bad') + ' duo');
  }
  function spk(text, who, big) { var b = G.h('<button class="spk ' + (big ? 'big' : '') + '" aria-label="Listen">▶</button>'); b.onclick = function () { L.play(who || 'lina', lang, text); }; return b; }

  var STEP = {
    scene: function (s) {
      var a = s.lines[0].w, b = (s.lines.filter(function (l) { return l.w !== a; })[0] || {}).w;
      body.innerHTML = '<div class="q">' + esc(s.title) + '</div><div class="scn"><svg viewBox="0 0 400 190" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%"><circle cx="310" cy="58" r="24" fill="#ffe1a0"/><g fill="#1c3e50"><path d="M0 190V96h48V66l26-22 26 22v124zM130 190V82h60v108zM205 190v-92l34-28 34 28v92zM300 190v-78h100v78z"/></g><g fill="#ffd77f"><path d="M64 78h9v13h-9zM80 78h9v13h-9zM20 116h10v14H20zM146 98h10v13h-10zM166 98h10v13h-10zM232 104h12v15h-12zM320 126h11v15h-11zM350 126h11v15h-11z"/></g></svg>' + L.avatar(a, 'ch l') + (b ? L.avatar(b, 'ch r') : '') + '</div><div class="dls"></div>';
      var box = body.querySelector('.dls'), rows = s.lines.map(function (l) { var r = G.h('<button class="dl"><span class="spk">▶</span><span><b>' + esc(l.de) + '</b><small>' + (s.hide ? '' : esc(l.en)) + '</small></span></button>'); r.onclick = function () { L.play(l.w, lang, l.de); }; box.appendChild(r); return r; });
      function play(rate) { var i = 0; (function go() { if (i >= rows.length) return; rows[i].classList.add('on'); L.play(s.lines[i].w, lang, s.lines[i].de, rate).then(function (ok) { if (!ok) { rows.forEach(function (r) { r.classList.add('said'); }); return; } i++; L.wait(250).then(function (k) { if (k) go(); }); }); })(); }
      play(); footer('', [btn('Continue', function () { s.ask ? STEP.pick(Object.assign({ t: 'pick', graded: false }, s.ask)) : (mark('ok'), next()); }), btn('Play slowly', function () { play(0.75); }, 'ghost')]);
    },
    teach: function (s) {
      var i = -1, board = s.board || []; body.innerHTML = '<div class="board"></div><div class="teach">' + L.avatar(s.by) + '<div class="bub"></div></div>';
      var bd = body.querySelector('.board'), bub = body.querySelector('.bub');
      board.forEach(function (x, k) { var r = G.h('<button class="ln" style="animation-delay:' + (k * 0.35) + 's"><span class="spk">▶</span><span><b>' + G.esc(x.de).replace(/\*(.+?)\*/g, '<em>$1</em>') + '</b><small>' + G.esc(x.en) + '</small></span></button>'); r.onclick = function () { L.play(s.by, lang, x.de.replace(/\*/g, '')); }; bd.appendChild(r); });
      function say() { i++; bub.innerHTML = esc(s.say[i]); L.play(s.by, 'en', s.say[i]); footer('', [btn(i < s.say.length - 1 ? 'Go on' : 'Got it', i < s.say.length - 1 ? say : prove), btn('Say it again', function () { L.play(s.by, 'en', s.say[i]); }, 'ghost')]); }
      /* an explanation only counts once you have used it: say one of its lines */
      function prove() {
        var x = board.map(function (b) { return b.de.replace(/\*/g, ''); }).filter(function (d) { return !/\d|→|\//.test(d) && d.split(' ').filter(function (w) { return w.length > 1; }).length > 1; }), d = x[Math.random() * x.length | 0];
        if (!d || !SPEAK.can()) { mark('ok'); return next(); }
        L.stop(); bub.innerHTML = 'Your turn. Say: <i>' + G.esc(d) + '</i>'; bd.innerHTML = '<div class="saywords">' + d.split(' ').map(function (w) { return '<span>' + G.esc(w) + '</span>'; }).join(' ') + '</div>';
        var b = SPEAK.button({ lang: lang, want: d, done: function (r) {
          if (!r.words) return footer('<b class="hd">That one doesn’t count</b>' + r.why, acts(), '');
          var sp = bd.querySelectorAll('span'), bad = r.words.filter(function (w) { return !w.ok; }); r.words.forEach(function (w, k) { if (sp[k]) sp[k].className = w.ok === 1 ? 'ok' : w.ok ? 'un' : 'no'; }); G.sfx(bad.length ? 'bad' : 'good');
          if (!bad.length) { mark('ok'); footer('<b class="hd">You said it. Now it’s yours.</b>', [btn('Continue', next)], 'ok'); } else footer('<b class="hd">Almost</b>“' + G.esc(bad[0].w) + '” ' + (bad[0].got ? 'sounded like “' + G.esc(bad[0].got) + '”. ' : 'was not heard. ') + SPEAK.tip(bad[0].w), acts(), 'bad duo');
        } }); body.appendChild(b); function acts() { return [btn('Hear it', function () { SPEAK.cancel(); L.play(s.by, lang, d); }), btn('Move on', function () { mark('ok'); next(); }, 'ghost')]; } footer('', acts(), 'duo');
      }
      say();
    },
    pick: function (s) {
      L.stop(); body.innerHTML = '<div class="q">' + esc(s.q) + '</div>'; if (s.play) body.appendChild(spk(s.play, s.w, 1));
      var order = shuffle(s.opts.map(function (o, i) { return i; })), sel = -1, bs = [];
      order.forEach(function (i) { var b = G.h('<button class="opt">' + esc(s.opts[i]) + '</button>'); b.onclick = function () { if (body.dataset.done) return; sel = i; bs.forEach(function (x) { x.classList.toggle('sel', x === b); }); footer('', [btn('Check', check)]); }; b.i = i; bs.push(b); body.appendChild(b); });
      delete body.dataset.done; footer('', [Object.assign(btn('Check', check), { disabled: true })]); if (s.play) L.play(s.w || 'lina', lang, s.play);
      function check() { if (sel < 0) return; body.dataset.done = 1; bs.forEach(function (b) { b.classList.remove('sel'); if (b.i === s.a) b.classList.add('right'); else if (b.i === sel) b.classList.add('wrong'); }); judge(sel === s.a, esc(s.why), 'It is “' + esc(s.opts[s.a]) + '”. ' + esc(s.why), s.card); delete body.dataset.done; body.querySelectorAll('.opt').forEach(function (b) { b.onclick = null; }); }
    },
    type: function (s) {
      body.innerHTML = '<div class="q">' + esc(s.q) + '</div>'; if (s.play) { body.appendChild(spk(s.play, s.w, 1)); var sl = G.h('<button class="slow">Play it slowly</button>'); sl.onclick = function () { L.play(s.w || 'lina', lang, s.play, 0.7); }; body.appendChild(sl); L.play(s.w || 'lina', lang, s.play); }
      var t = input(body, check);
      function check() {
        var r = L.check(t.value, s.ans); if (!norm(t.value)) return; t.blur(); t.disabled = true;
        if (r === 2) judge(true, esc(s.why || ''), '');
        else judge(false, '', (r === 1 ? 'Right words, but the spelling or a capital letter is off. The exam takes points for that. ' : '') + 'Correct: <b>' + esc(s.ans[0]) + '</b><br>' + esc(s.why || ''), s.card || { f: s.ans[0], b: s.back || L.plain(s.q) });
      }
      footer('', [btn('Check', check), btn('Give me a hint', function () { hinted = true; G.toast('Starts with “' + s.ans[0].split(' ')[0] + '”. No point for this one now.', 3200); }, 'ghost')]);
    },
    build: function (s) {
      var words = s.ans.split(' '), pool = shuffle(words.concat(s.extra || [])), put = [];
      body.innerHTML = '<div class="q">' + esc(s.q) + '</div><p class="mut">Couple the carriages in the right order. A wrong order derails the train.</p><div class="track"></div><div class="tiles"></div>';
      var tr = body.querySelector('.track'), ti = body.querySelector('.tiles'), src = pool.map(function (w, i) { var b = G.h('<button class="tile2">' + G.esc(w) + '</button>'); b.onclick = function () { put.push(i); draw(); G.sfx('tap'); }; ti.appendChild(b); return b; }), locked = false;
      function draw() { tr.innerHTML = ''; put.forEach(function (i, k) { var b = G.h('<button class="tile2">' + G.esc(pool[i]) + '</button>'); b.onclick = function () { if (!locked) { put.splice(k, 1); draw(); } }; tr.appendChild(b); }); src.forEach(function (b, i) { b.classList.toggle('used', put.indexOf(i) >= 0); }); footer('', [Object.assign(btn('Send the train', check), { disabled: !put.length })]); }
      function check() { locked = true; ti.style.pointerEvents = 'none'; var ok = put.map(function (i) { return pool[i]; }).join(' ') === s.ans; tr.classList.add(ok ? 'go' : 'derail'); if (ok) L.play('lina', lang, s.full); judge(ok, esc(s.why), 'Correct: <b>' + esc(s.full) + '</b><br>' + esc(s.why), { f: s.full, b: s.en }); }
      draw();
    },
    say: function (s) {
      body.innerHTML = '<div class="q">Listen, then say it</div><div class="saywords">' + s.de.split(' ').map(function (w) { return '<span>' + G.esc(w) + '</span>'; }).join(' ') + '</div><p class="mut" style="text-align:center;margin:0 0 8px">' + esc(s.en) + '</p>'; var row = G.h('<div class="sayrow"></div>'); row.appendChild(spk(s.de, s.w || 'jonas', 1)); body.appendChild(row);
      var mic = SPEAK.any() ? SPEAK.button({ lang: lang, want: s.de, done: heard }) : null; if (mic) body.appendChild(mic);
      var sl = G.h('<button class="slow">Play it slowly</button>'); sl.onclick = function () { SPEAK.cancel(); L.play(s.w || 'jonas', lang, s.de, 0.7); }; row.appendChild(sl); if (s.tip) body.appendChild(G.h('<div class="tipbox">' + esc(s.tip) + '</div>'));
      L.play(s.w || 'jonas', lang, s.de);
      if (!mic) { var t = input(body, chk); footer('This app has no microphone, so write the line from memory.', [btn('Check', chk)]); setTimeout(function () { var w = body.querySelector('.saywords'); if (w) w.style.visibility = 'hidden'; }, 5000); return; }
      function chk() { var r = L.check(t.value, [s.de]); if (!norm(t.value)) return; t.disabled = true; judge(r > 0, 'You remembered the whole line.', 'Correct: <b>' + G.esc(s.de) + '</b>', { f: s.de, b: s.en }); }
      footer('', [btn('I can’t speak right now', function () { mic.kill(); judge(null, 'Skipped. This line stays in your journal so you still practise it.', ''); JOURNAL.add({ f: s.de, b: s.en }); }, 'ghost')]);
      function heard(r) {
          var cmp = [btn('Try again', function () { mic.go(); })]; if (r.url) cmp.push(btn('Hear yours, then the original', function () { L.stop(); var a = new Audio(r.url); a.onended = function () { L.play(s.w || 'jonas', lang, s.de); }; a.play(); }, 'ghost')); cmp.push(btn(SPEAK.can() ? 'Come back to it later' : 'It’s close enough', function () { mark(SPEAK.can() ? 'no' : 'ok'); next(); }, 'ghost'));
          if (!r.words) { footer('<b class="hd">Not scored</b>' + (SPEAK.can() ? (r.why || 'I couldn’t hear that clearly.') + '' : 'This version can record you but can’t check you. Compare your voice with the original.'), cmp); return; }
          var spans = body.querySelectorAll('.saywords span'); r.words.forEach(function (w, i) { if (spans[i]) spans[i].className = w.ok === 1 ? 'ok' : w.ok ? 'un' : 'no'; });
          var bad = r.words.filter(function (w) { return !w.ok; }), soft = r.words.filter(function (w) { return w.ok === 0.5; });
          if (bad.length && ++tries < 5) { footer('<b class="hd">' + (r.words.length - bad.length) + ' of ' + r.words.length + ' words were clear</b>' + bad.slice(0, 2).map(function (w) { return '“' + G.esc(w.w) + '” ' + (w.got ? 'sounded like “' + G.esc(w.got) + '”. ' : 'was not heard. ') + SPEAK.tip(w.w); }).join('<br>') , cmp, 'bad'); hinted = true; return; }
          mic.kill(); mic.remove();
          judge(!bad.length, soft.length ? 'Understood. Slightly unclear: ' + soft.map(function (w) { return '“' + G.esc(w.w) + '”'; }).join(', ') + '. ' + SPEAK.tip(soft[0].w) : 'Every word was clear.', 'Still unclear: ' + bad.map(function (w) { return '“' + G.esc(w.w) + '”'; }).join(', ') + '. It is in your journal.', { f: s.de, b: s.en });
      }
    },
    stretch: function (s) {
      var i = 0, okAll = true; part();
      function part() {
        var p = s.parts[i]; L.stop(); body.innerHTML = '<div class="teach" style="align-items:center">' + L.avatar(p.hear ? s.other : 'jonas') + '<div class="bub">' + (p.hear ? '<i>' + G.esc(p.hear) + '</i><br>' : '') + esc(p.en) + '</div></div><p class="mut">' + esc(s.place) + ' Step ' + (i + 1) + ' of ' + s.parts.length + '.</p>';
        if (p.hear) L.play(s.other, lang, p.hear); var t = input(body, check);
        footer('', [btn('Answer', check), btn('Give me a hint', function () { hinted = true; G.toast(p.must[0][1], 4200); }, 'ghost')]);
        function check() {
          var v = loose(t.value); if (!v) return; var miss = p.must.filter(function (m) { return !m[0].test(v); }); t.blur(); t.disabled = true; if (miss.length) okAll = false;
          var last = i === s.parts.length - 1, html = (miss.length ? '<b class="hd">Something is missing</b>' + miss.map(function (m) { return G.esc(m[1]); }).join('<br>') + '<br>' : '<b class="hd">Good</b>') + 'One natural way: <b>' + G.esc(p.model) + '</b>' + (p.note ? '<br>' + esc(p.note) : '');
          if (miss.length) JOURNAL.add({ f: p.model, b: L.plain(p.en), miss: 1 }); G.sfx(miss.length ? 'bad' : 'good');
          footer(html, [btn(last ? 'Finish' : 'Now stretch it', function () { if (!last) { i++; part(); } else judge(okAll, 'You handled the whole conversation.', 'Try the whole conversation again.', null); })], miss.length ? 'bad' : 'ok');
        }
      }
    }
  };
  function input(box, enter) {
    var t = G.h('<input class="tin" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Type in German" aria-label="Your answer">'), u = G.h('<div class="uml"><button>ä</button><button>ö</button><button>ü</button><button>ß</button></div>');
    G.$$('button', u).forEach(function (b) { b.onpointerdown = function (e) { e.preventDefault(); if (t.disabled) return; var p = t.selectionStart == null ? t.value.length : t.selectionStart; t.value = t.value.slice(0, p) + b.textContent + t.value.slice(t.selectionEnd); t.focus(); t.setSelectionRange(p + 1, p + 1); }; });
    t.onkeydown = function (e) { if (e.key === 'Enter') enter(); }; box.appendChild(t); box.appendChild(u); return t;
  }
  function finish() {
    var pct = asked ? score / asked : 1, pass = pct >= 0.8, r = L.S.les[les.id] || { best: 0, n: 0 };
    L.day(1); r.n++; r.at = Date.now();
    if (pass) { r.best = Math.max(r.best, route === 'main' ? pct : 0.8); les.words.forEach(function (w) { JOURNAL.add({ f: w[0], b: w[1] }); }); }
    if (L.S.part) delete L.S.part[les.id]; L.S.les[les.id] = r; L.save();
    body.innerHTML = '<div class="teach" style="margin-top:24px">' + L.avatar(pass ? 'lina' : 'jonas') + '<div class="bub">' + (pass ? 'You got <i>' + score + ' of ' + asked + '</i> right on the first try. That passes.' : '<i>' + score + ' of ' + asked + '</i> right on the first try. You need 80%. We’ll take a different road, then I’ll ask you new questions.') + '</div></div>' + (pass && les.hook ? '<div class="note"><small>' + G.esc(les.hook.where) + '</small><b>' + G.esc(les.hook.de) + '</b><span>' + G.esc(les.hook.en) + '</span></div>' : '') + '<p class="mut">' + (pass ? les.words.length + ' words from this lesson are in your journal. The first revision is due now.' : 'Your mistakes are in your journal.') + '</p>';
    if (pass) { G.sfx('win'); if (les.hook) L.play('weiss', lang, les.hook.de); footer('', [btn('Done', L._shut)]); }
    else footer('', [btn('Teach me another way', function () { route = 'alt'; run(les.alt); }), btn('Stop for now', L._shut, 'ghost')]);
  }
  /* shared with play.js, where the playable steps live */
  L._k = { STEP: STEP, judge: judge, footer: footer, btn: btn, input: input, loose: loose, spk: spk, next: next, shuffle: shuffle, body: function () { return body; }, hint: function () { hinted = true; } };
  L._t = { next: next, go: go, marks: function () { return q.map(function (x) { return x.st; }); }, state: function () { return { at: at, n: q && q.length, step: q && q[at] && q[at].s, score: score, asked: asked, route: route }; } };
})();
