/* The playable steps: people who react to what you say, grammar you can turn with your hands, races, forged notes. */
(function () {
  'use strict';
  var L = window.LEARN, K = L._k, S = K.STEP, lang = 'de', btn = K.btn, foot = K.footer;
  function esc(t) { return L.rich(t); }
  var BG = {
    school: '<rect width="400" height="250" fill="#e8c98d"/><rect x="40" y="34" width="190" height="104" rx="5" fill="#1d4a40" stroke="#8a5a33" stroke-width="7"/><path d="M60 64h90M60 84h130M60 104h70" stroke="#d9efe4" stroke-width="4" stroke-linecap="round"/><rect x="276" y="30" width="90" height="116" fill="#a9d8ea" stroke="#fff8ea" stroke-width="7"/><path d="M321 30v116M276 88h90" stroke="#fff8ea" stroke-width="5"/>',
    hotel: '<rect width="400" height="250" fill="#6e2f3c"/><path d="M0 0h400v24H0z" fill="#4e1f2a"/><g fill="#e8b95e"><rect x="34" y="50" width="94" height="104" rx="4"/><circle cx="330" cy="62" r="25"/></g><g fill="#6e2f3c"><rect x="42" y="58" width="22" height="26"/><rect x="70" y="58" width="22" height="26"/><rect x="98" y="58" width="22" height="26"/><rect x="42" y="92" width="22" height="26"/><rect x="70" y="92" width="22" height="26"/><rect x="98" y="92" width="22" height="26"/></g><circle cx="330" cy="62" r="20" fill="#fff8ea"/><path d="M330 62v-14M330 62l-9 9" stroke="#2b1a02" stroke-width="3"/>',
    office: '<rect width="400" height="250" fill="#b9cbbd"/><g fill="#7d9483"><rect x="26" y="26" width="112" height="180"/></g><g fill="#e2583e"><rect x="36" y="38" width="14" height="44"/><rect x="72" y="38" width="14" height="44"/></g><g fill="#2f5d8a"><rect x="54" y="38" width="14" height="44"/><rect x="104" y="38" width="20" height="44"/><rect x="36" y="100" width="30" height="44"/></g><rect x="268" y="34" width="100" height="78" fill="#fff8ea"/><path d="M280 52h76M280 68h56M280 84h70" stroke="#7d9483" stroke-width="4"/>',
    party: '<rect width="400" height="250" fill="#3b2a5e"/><path d="M0 22Q100 74 200 28T400 24" stroke="#fff8ea" stroke-width="2" fill="none"/><g fill="#f2b34c"><circle cx="50" cy="44" r="8"/><circle cx="150" cy="46" r="8"/><circle cx="250" cy="24" r="8"/><circle cx="350" cy="27" r="8"/></g><g fill="#e2583e"><circle cx="100" cy="53" r="8"/><circle cx="200" cy="29" r="8"/><circle cx="300" cy="20" r="8"/></g><rect x="24" y="96" width="70" height="120" fill="#5a4488"/><rect x="306" y="96" width="70" height="120" fill="#5a4488"/>',
    street: '<rect width="400" height="250" fill="#f0a868"/><circle cx="318" cy="66" r="30" fill="#ffe1a0"/><path d="M0 250V110h60V76l34-28 34 28v174zM150 250V92h76v158zM250 250V120l40-30 40 30v130zM340 250V104h60v146z" fill="#24506a"/><g fill="#ffd77f"><path d="M78 96h13v18H78zM102 96h13v18h-13zM166 110h13v18h-13zM194 110h13v18h-13zM270 138h13v18h-13zM298 138h13v18h-13z"/></g>',
    cafe: '<rect width="400" height="250" fill="#7a4a34"/><rect x="24" y="30" width="116" height="122" fill="#f7d9a0" stroke="#4d2c1e" stroke-width="7"/><path d="M82 30v122M24 88h116" stroke="#4d2c1e" stroke-width="5"/><path d="M262 78h118M262 128h118" stroke="#4d2c1e" stroke-width="8"/><g fill="#fff8ea"><path d="M274 56h22v18h-22zM306 56h22v18h-22zM340 50h26v24h-26z"/></g><g fill="#e2583e"><path d="M274 100h16v24h-16z"/></g><g fill="#7be0a8"><path d="M300 104h16v20h-16z"/></g><g fill="#f2b34c"><path d="M328 98h16v26h-16zM352 106h16v18h-16z"/></g><path d="M200 0v34" stroke="#2b1a02" stroke-width="3"/><path d="M176 54q24-40 48 0z" fill="#f2b34c"/>',
    market: '<rect width="400" height="250" fill="#a9d8ea"/><path d="M0 128h400v122H0z" fill="#d9c6a0"/><g><path d="M20 60h160v28H20zM220 60h160v28H220z" fill="#fff8ea"/><path d="M20 60h32v34H20zM84 60h32v34H84zM148 60h32v34h-32z" fill="#e2583e"/><path d="M220 60h32v34h-32zM284 60h32v34h-32zM348 60h32v34h-32z" fill="#2f8a6b"/><path d="M28 88v110M172 88v110M228 88v110M372 88v110" stroke="#7a4a34" stroke-width="6"/><path d="M20 146h160v44H20zM220 146h160v44H220z" fill="#a8713f"/></g><g fill="#e2583e"><circle cx="42" cy="142" r="11"/><circle cx="64" cy="142" r="11"/></g><g fill="#7bb04a"><circle cx="336" cy="142" r="12"/><circle cx="360" cy="142" r="12"/></g>',
    shop: '<rect width="400" height="250" fill="#d7b9c4"/><path d="M22 52h116M262 52h116" stroke="#5a3a48" stroke-width="6"/><g><path d="M32 58h26v86H32z" fill="#2f5d8a"/><path d="M64 58h24v70H64z" fill="#f2b34c"/><path d="M94 58h28v96H94z" fill="#1d4a40"/><path d="M272 58h30v90h-30z" fill="#e2583e"/><path d="M308 58h24v72h-24z" fill="#fff8ea"/><path d="M338 58h28v100h-28z" fill="#24506a"/></g><rect x="164" y="18" width="72" height="104" rx="36" fill="#eef6f5" stroke="#5a3a48" stroke-width="5"/>',
    home: '<rect width="400" height="250" fill="#8fb3a2"/><rect x="30" y="34" width="104" height="94" fill="#ffe1a0" stroke="#fff8ea" stroke-width="8"/><path d="M82 34v94" stroke="#fff8ea" stroke-width="5"/><path d="M22 28q18 60 6 112h-10V28zM142 28q-18 60-6 112h10V28z" fill="#e2583e"/><rect x="284" y="44" width="70" height="52" fill="#fff8ea" stroke="#7a4a34" stroke-width="6"/><path d="M290 90l18-22 14 14 12-10 14 18z" fill="#24506a"/><path d="M276 196v-46q0-16 16-16h108v62z" fill="#c2694f"/><path d="M268 166h22v34h-22z" fill="#a5543d"/>',
    doctor: '<rect width="400" height="250" fill="#d5e8ea"/><path d="M0 150h400v100H0z" fill="#b8d3d6"/><rect x="34" y="34" width="92" height="104" rx="4" fill="#fff"/><path d="M80 52v46M57 75h46" stroke="#e2583e" stroke-width="14"/><rect x="272" y="30" width="96" height="112" fill="#fff" stroke="#8fb6ba" stroke-width="4"/><g fill="#24506a" font-family="Fredoka" font-weight="600" text-anchor="middle"><text x="320" y="64" font-size="30">E</text><text x="320" y="92" font-size="21">F P</text><text x="320" y="114" font-size="15">T O Z</text><text x="320" y="131" font-size="10">L P E D</text></g>',
    station: '<rect width="400" height="250" fill="#5f7f91"/><path d="M0 70Q200-50 400 70V0H0z" fill="#39525f"/><path d="M0 70Q200-50 400 70M66 40v210M334 40v210" stroke="#22343d" stroke-width="7" fill="none"/><rect x="0" y="104" width="400" height="92" fill="#e9eef0"/><path d="M0 166h400v14H0z" fill="#e2583e"/><path d="M20 118h64v34H20zM98 118h64v34H98zM238 118h64v34h-64zM316 118h64v34h-64z" fill="#24506a"/><rect x="268" y="52" width="122" height="36" rx="4" fill="#1b2a5c"/><text x="329" y="76" font-family="Fredoka" font-weight="600" font-size="17" fill="#ffd77f" text-anchor="middle">Berlin 11:10</text>'
  };

  /* what the recogniser heard is spelled by ear, so snap each word to the nearest word this scene knows */
  function dist(a, b) { var p = [], i, j; for (j = 0; j <= b.length; j++) p[j] = j; for (i = 1; i <= a.length; i++) { var q = [i]; for (j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = q; } return p[b.length]; }
  L.snap = function (text, vocab) { return K.loose(text).split(' ').map(function (w) { var best = w, d = 0.34; vocab.forEach(function (v) { var x = dist(w, v) / Math.max(w.length, v.length); if (x < d) { d = x; best = v; } }); return best; }).join(' '); };

  /* LIVE: a person with their own patience. Every reply changes what happens next. */
  S.live = function (s) {
    var body = K.body(), at = s.start || 'start', pat = s.patience || 3, misses = 0, tried = 0, vocab = [], spoke = false, talk = null;
    Object.keys(s.nodes).forEach(function (k) { var n = s.nodes[k]; [n.model, L.me()].concat(n.vocab || []).forEach(function (m) { if (m) K.loose(m).split(' ').forEach(function (w) { vocab.push(w); }); }); });
    body.innerHTML = '<p class="goal"><b>' + esc(s.goal) + '</b></p><div class="stage"><svg class="bg" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice">' + (BG[s.place] || BG.street) + '</svg>' + L.avatar(s.who, 'ch') + '<div class="desk"></div><div class="props"></div><div class="nm">' + G.esc(s.name) + '</div><div class="pat" aria-label="Patience"></div></div><div class="npc"></div><div class="say2"></div>';
    var stage = body.querySelector('.stage'), npc = body.querySelector('.npc'), box = body.querySelector('.say2'), pats = body.querySelector('.pat'), row, t;
    function dots() { pats.innerHTML = [0, 1, 2].slice(0, s.patience || 3).map(function (i) { return '<i class="' + (i < pat ? '' : 'x') + '"></i>'; }).join(''); }
    function mood(c) { stage.classList.remove('yes', 'no'); void stage.offsetWidth; stage.classList.add(c); }
    function speak(de, en, after) {
      npc.innerHTML = '<button>Show the words</button>'; var step = 0; npc.querySelector('button').onclick = more;
      function more() { step++; npc.innerHTML = '<b>' + G.esc(de) + '</b>' + (step > 1 ? '<small>' + G.esc(en) + '</small>' : '<br><button>What does that mean?</button><button class="ag">Hear it again</button>'); var b = npc.querySelector('button'); if (b) { b.onclick = more; npc.querySelector('.ag').onclick = function () { L.play(s.who, lang, de); }; } }
      if (s.show) more(); L.play(s.who, lang, de).then(function (k) { if (k && after) after(); });
    }
    function node() {
      var n = s.nodes[at]; tried = 0; dots(); if (talk) { talk.kill(); talk = null; } speak(n.de, n.en, function () { if (spoke && talk && !n.end && at === from) talk.go(); }); var from = at;
      if (n.end) { row = null; box.innerHTML = ''; mood('yes'); if (talk) talk.kill(); L.S.rep = L.S.rep || {}; L.S.rep[s.name] = Math.max(L.S.rep[s.name] || 0, misses > 1 ? 1 : misses ? 2 : 3); L.save(); return K.judge(misses <= 1, esc(n.end) + (misses ? '<br>One reply missed the mark. The next time, aim for none.' : ' Nobody had to ask you twice.'), 'You got there, but ' + misses + ' replies went wrong. Try it again until nobody has to ask twice.', null); }
      box.innerHTML = '<p class="goal">' + esc(L.mine(n.task)) + '</p>'; row = G.h('<div></div>'); box.appendChild(row); t = K.input(row, send);
      if (SPEAK.can()) { talk = SPEAK.button({ lang: lang, secs: 9, idle: 'Answer ' + s.name + ' out loud', done: said }); box.insertBefore(talk, row); row.style.display = 'none'; var tb = G.h('<button class="slow tt">Type instead</button>'); tb.onclick = function () { talk.kill(); talk.remove(); tb.remove(); row.style.display = ''; t.focus(); typing(); }; box.appendChild(tb); foot('', [stuck()]); } else typing();
    }
    function said(r) { if (!r.text) { G.toast(r.why || 'I didn’t catch that. Try again.', 3000); return; } spoke = true; t.value = L.snap(r.text, vocab); var y = box.querySelector('.you') || box.insertBefore(G.h('<div class="you"></div>'), box.firstChild); y.textContent = 'You: ' + t.value; send(); }
    function stuck() { return btn('I’m stuck', function () { K.hint(); G.modal('<h3>One way to say it</h3><p style="font:600 20px Fredoka">' + G.esc(L.mine(s.nodes[at].model)) + '</p><p>Close this and say it yourself. This scene won’t earn a point now.</p>'); }, 'ghost'); }
    function typing() {
      var n = s.nodes[at];
      foot('', [btn('Say it', send), btn('I’m stuck', function () { K.hint(); G.modal('<h3>One way to say it</h3><p style="font:600 20px Fredoka">' + G.esc(L.mine(n.model)) + '</p><p>Close this and say it yourself. This scene won’t earn a point now.</p>'); }, 'ghost')], 'duo');
    }
    function send() {
      var n = s.nodes[at], v = K.loose(t.value); if (!v) return;
      var ok = n.want.filter(function (x) { return x.re.test(v); })[0], tr = ok ? null : (n.trap || []).filter(function (x) { return x.re.test(v); })[0];
      if (ok) { mood('yes'); G.sfx('good'); if (ok.prop) { stage.querySelector('.props').appendChild(G.h('<span>' + ok.prop + '</span>')); } t.disabled = true; foot('', []); if (ok.de) speak(ok.de, ok.en, function () { at = ok.go; node(); }); else setTimeout(function () { at = ok.go; if (body.contains(stage)) node(); }, 450); return; }
      misses++; tried++; pat--; dots(); mood('no'); G.sfx('bad'); G.vib(25);
      if (pat <= 0) { L.play(s.who, lang, s.lost || 'Wie bitte?'); JOURNAL.add({ f: n.model, b: n.task.replace(/\[\[|\]\]/g, ''), miss: 1 }); t.disabled = true; return K.judge(false, '', G.esc(s.name) + ' gave up on this conversation. You could have said: <b>' + G.esc(L.mine(n.model)) + '</b><br>' + esc(L.mine((tr && tr.tip) || n.tip || '')), null); }
      speak(tr && tr.de || s.lost || 'Wie bitte?', tr && tr.en || 'Sorry?'); foot('<b class="hd">' + (tr ? 'That landed badly' : 'They didn’t get what they needed') + '</b>' + esc(L.mine((tr && tr.tip) || n.tip || '')), talk && row.style.display === 'none' ? [stuck()] : [btn('Try again', send), btn('I’m stuck', function () { K.hint(); G.modal('<h3>One way to say it</h3><p style="font:600 20px Fredoka">' + G.esc(L.mine(n.model)) + '</p>'); }, 'ghost')], 'bad duo'); if (row.style.display !== 'none') t.select(); box.scrollIntoView({ block: 'end' });
    }
    node();
  };

  /* DUEL: copy the native speaker, line by line, against your opponent. Clear words take their points; unclear ones cost you. */
  S.duel = function (s) {
    var body = K.body(), i = 0, me = 3, foe = s.lines.length, clear = 0, all = 0, again = 0, tk = null, t = null;
    body.innerHTML = '<div class="duelbar"><div><small>You</small><span class="h1"></span></div><b>Echo duel</b><div><small>Jonas</small><span class="h2"></span></div></div><div class="duelst">' + L.avatar('jonas') + '<div class="wave"><i></i><i></i><i></i><i></i><i></i></div></div><div class="saywords"></div><p class="mut en"></p><div class="act2"></div>';
    var W = body.querySelector('.saywords'), A = body.querySelector('.act2'), ST = body.querySelector('.duelst');
    function bars() { body.querySelector('.h1').textContent = '♥'.repeat(Math.max(0, me)) + '♡'.repeat(Math.max(0, 3 - me)); body.querySelector('.h2').textContent = '◆'.repeat(Math.max(0, foe)) + '◇'.repeat(s.lines.length - Math.max(0, foe)); }
    function end() { if (tk) tk.kill(); A.innerHTML = ''; var won = foe <= 0 && me > 0; ST.classList.add(won ? 'won' : 'lost'); K.judge(won, 'You won the duel' + (all ? ': ' + Math.round(clear / all * 100) + '% of your words were clear.' : '.'), 'Jonas wins this one. The missed lines are in your journal.', null); }
    function round() {
      if (me <= 0 || i >= s.lines.length) return end(); var l = s.lines[i]; again = 0; bars(); A.innerHTML = ''; ST.className = 'duelst';
      W.style.visibility = ''; W.innerHTML = SPEAK.any() ? l.de.split(' ').map(function (w) { return '<span>' + G.esc(w) + '</span>'; }).join(' ') : '<span>Listen, then write it</span>'; body.querySelector('.en').textContent = l.en;
      foot('Line ' + (i + 1) + ' of ' + s.lines.length + '. ' + (SPEAK.any() ? 'Copy the rhythm, not only the words.' : 'You have three hearts.'), [btn('Hear it again', play, 'ghost')]); arm(l); play();
    }
    function play() { SPEAK.cancel(); if (SPEAK.any()) arm(s.lines[i]); ST.classList.add('talks'); L.play(s.lines[i].w, lang, s.lines[i].de).then(function (k) { ST.classList.remove('talks'); if (k && tk && i > 0 && body.contains(ST)) tk.go(); }); }
    function arm(l) {
      if (tk) { tk.kill(); tk = null; } A.innerHTML = '';
      if (SPEAK.any()) { tk = SPEAK.button({ lang: lang, want: l.de, idle: 'Your turn. Say it', done: score }); A.appendChild(tk); }
      else { t = K.input(A, typed); foot('Line ' + (i + 1) + ' of ' + s.lines.length + '. You have three hearts.', [btn('Check', typed), btn('Hear it again', function () { L.play(l.w, lang, l.de); }, 'ghost')], 'duo'); }
    }
    function typed() { if (!K.loose(t.value)) return; hit(L.check(t.value, [s.lines[i].de]) > 0, 'Correct: ' + s.lines[i].de); }
    function score(r) {
      var l = s.lines[i]; if (!SPEAK.can()) { foot('Compare your voice with the original. Were they close?', [btn('Yes, close', function () { hit(true); }), btn('Not yet', function () { hit(false, 'Listen for the longest word.'); }, 'ghost')], 'duo'); return; }
      if (!r.words) { if (++again > 3) return hit(false, 'I couldn’t hear you well enough.'); foot('<b class="hd">That one doesn’t count</b>' + (r.why || 'I didn’t catch that.') + ' Try again.', [btn('Hear it again', play, 'ghost')]); return; }
      var sp = W.querySelectorAll('span'), good = r.words.filter(function (w) { return w.ok; }).length; r.words.forEach(function (w, k) { if (sp[k]) sp[k].className = w.ok === 1 ? 'ok' : w.ok ? 'un' : 'no'; });
      clear += good; all += r.words.length; var bad = r.words.filter(function (w) { return !w.ok; })[0]; hit(!bad, bad ? '“' + bad.w + '” ' + (bad.got ? 'sounded like “' + bad.got + '”. ' : 'was not heard. ') + SPEAK.tip(bad.w) : '');
    }
    function hit(ok, why) {
      G.sfx(ok ? 'good' : 'bad'); ST.className = 'duelst ' + (ok ? 'hit' : 'miss'); if (ok) { foe--; i++; } else { me--; G.vib(25); JOURNAL.add({ f: s.lines[i].de, b: s.lines[i].en, miss: 1 }); } bars(); if (tk) tk.kill();
      if (me <= 0) return setTimeout(end, 700); if (ok) { foot('<b class="hd">Clear hit</b>', [], 'ok'); return setTimeout(function () { if (body.contains(ST)) round(); }, 1000); }
      foot('<b class="hd">You lose a heart</b>' + G.esc(why || ''), [btn('Same line again', function () { arm(s.lines[i]); play(); })], 'bad');
    }
    bars(); round();
  };
  /* every lesson gets a duel made of its own lines, just before its final scene */
  L.duelFor = function (les, steps) {
    var out = [], seen = {}; steps.forEach(function (x) { if (x.t === 'say') put({ de: x.de, en: x.en, w: x.w || 'jonas' }); }); K.shuffle(les.words).forEach(function (w) { if (!/…|\//.test(w[0]) && w[0].split(' ').length > 1) put({ de: w[0], en: w[1], w: 'lina' }); });
    function put(l) { if (!seen[l.de] && out.length < 4) { seen[l.de] = 1; out.push(l); } } out.sort(function (a, b) { return a.de.length - b.de.length; }); return out.length > 2 ? { t: 'duel', lines: out } : null;
  };

  /* DIAL: hear the pattern first, find the rule yourself, then prove it */
  S.dial = function (s) {
    var body = K.body(), heard = {}, rounds = K.shuffle(s.people.concat(s.people.slice(0, 2))), r = 0, miss = 0, cur = null; for (var i = 1; i < rounds.length; i++) if (rounds[i] === rounds[i - 1]) { var z = rounds[i]; rounds.splice(i, 1); rounds.unshift(z); }
    var ends = s.people.map(function (p) { return p[1]; }).filter(function (e, k, a) { return a.indexOf(e) === k; });
    body.innerHTML = '<div class="q">' + esc(s.q || 'Tap each person. What changes in the verb?') + '</div><div class="dialp"></div><div class="dialw"></div><div class="ends"></div>';
    var P = body.querySelector('.dialp'), W = body.querySelector('.dialw'), E = body.querySelector('.ends');
    function lab(e) { return e ? (s.stem ? '-' : '') + G.esc(e) : 'nothing'; }
    function sent(p) { return p[0] + ' ' + s.stem + p[1] + (s.rest ? ' ' + s.rest : ''); }
    function word(p, e) { W.innerHTML = G.esc(p[0]) + ' ' + G.esc(s.stem) + '<span class="spin">' + G.esc(e) + '</span>'; }
    s.people.forEach(function (p, k) { var b = G.h('<button>' + G.esc(p[0]) + '<small>' + G.esc(p[2]) + '</small></button>'); b.onclick = function () { if (cur) return; G.$$('button', P).forEach(function (x) { x.classList.toggle('on', x === b); }); heard[k] = 1; b.classList.add('heard'); word(p, p[1]); L.play(s.w || 'lina', lang, sent(p)); if (Object.keys(heard).length === s.people.length) foot('', [btn('I see the pattern. Test me.', quiz)]); }; P.appendChild(b); });
    word(['?'], '?'); foot('Tap all ' + s.people.length + ' to go on.', []);
    function quiz() { L.stop(); body.querySelector('.q').textContent = s.stem ? 'Now you set the ending' : 'Now you choose the form'; E.innerHTML = ''; K.shuffle(ends).forEach(function (e) { var b = G.h('<button>' + lab(e) + '</button>'); b.onclick = function () { pick(e); }; E.appendChild(b); }); ask(); }
    function ask() { cur = rounds[r]; G.$$('button', P).forEach(function (x, k) { x.classList.remove('heard'); x.classList.toggle('on', s.people[k] === cur); }); word(cur, '?'); foot('Round ' + (r + 1) + ' of ' + rounds.length, []); }
    function pick(e) { if (!cur || cur.lock) return; var c = cur, good = e === c[1]; word(c, e); if (!good) { miss++; G.sfx('bad'); G.vib(25); foot('<b>' + lab(e) + '</b> doesn’t fit “' + G.esc(c[0]) + '”. Try another.', [], 'bad'); return; } G.sfx('good'); r++; cur = { lock: 1 }; L.play(s.w || 'lina', lang, sent(c)).then(function (k) { if (!k || !body.contains(W)) return; if (r < rounds.length) ask(); else K.judge(!miss, esc(s.rule), 'Here is the rule: ' + esc(s.rule), s.card); }); }
  };

  /* RUSH: decide before it lands */
  S.rush = function (s) {
    var body = K.body(), items = K.shuffle(s.items), i = -1, y = 0, miss = [], run = false, last = 0, el, wait = false;
    body.innerHTML = '<div class="q">' + esc(s.q) + '</div><div class="fall"></div><div class="lanes">' + s.lanes.map(function (l, k) { return '<button data-k="' + k + '">' + G.esc(l) + '</button>'; }).join('') + '</div>';
    var F = body.querySelector('.fall'), B = G.$$('.lanes button', body); B.forEach(function (b) { b.onclick = function () { if (run && !wait) hit(+b.dataset.k); }; });
    foot('Decide before it lands. One slip is allowed.', [btn('Go', function () { run = true; foot('', []); nxt(); requestAnimationFrame(fr); })]);
    function nxt() { i++; F.innerHTML = ''; wait = false; if (i >= items.length) { run = false; return K.judge(miss.length <= 1, (items.length - miss.length) + ' of ' + items.length + '. ' + esc(s.why), miss.map(function (m) { return G.esc(m[0]) + ' → <b>' + G.esc(s.lanes[m[1]]) + '</b>'; }).join('<br>') + '<br>' + esc(s.why), s.card); } y = -46; last = 0; el = G.h('<div class="it2">' + G.esc(items[i][0]) + '</div>'); el.style.top = y + 'px'; F.appendChild(el); }
    function hit(k) { var it = items[i], ok = k === it[1]; wait = true; if (!ok) miss.push(it); G.sfx(ok ? 'good' : 'bad'); if (!ok) G.vib(25); B[it[1]].classList.add('ok'); if (k >= 0 && !ok) B[k].classList.add('no'); setTimeout(function () { B.forEach(function (b) { b.classList.remove('ok', 'no'); }); if (body.contains(F)) nxt(); }, ok ? 320 : 1000); }
    function fr(t) { if (!run || !body.contains(F)) return; if (!wait && !G.paused) { var dt = last ? Math.min(50, t - last) : 0; y += dt * (0.05 + 0.006 * i) * (s.speed || 1); el.style.top = y + 'px'; if (y > 224) hit(-1); } last = t; requestAnimationFrame(fr); }
  };

  /* FIX: someone wrote this wrong. Find the word, then repair it. */
  S.fix = function (s) {
    var body = K.body(), sel = -1, ws = s.text.split(' '), miss = 0;
    body.innerHTML = '<div class="q">' + esc(s.q) + '</div><div class="paper"></div><div class="fx"></div>'; var P = body.querySelector('.paper'), X = body.querySelector('.fx');
    ws.forEach(function (w, k) { var b = G.h('<button>' + G.esc(w) + '</button>'); b.onclick = function () { if (P.dataset.done) return; if (k !== s.at) { miss++; G.sfx('bad'); foot('“' + G.esc(w) + '” is fine. Look again.', [], 'bad'); return; } sel = k; b.classList.add('sel'); G.sfx('tap'); X.innerHTML = '<p class="goal">Good eye. Now write it correctly.</p>'; var t = K.input(X, go); foot('', [btn('Repair it', go)]); function go() { if (!t.value.trim()) return; var ok = L.norm(t.value) === L.norm(s.right); t.disabled = true; P.dataset.done = 1; b.textContent = s.right; b.className = 'fixd'; L.play(s.w || 'lina', lang, s.full); K.judge(ok && miss < 2, esc(s.why), 'It should be “<b>' + G.esc(s.right) + '</b>”. ' + esc(s.why), s.card); } }; P.appendChild(b); P.appendChild(document.createTextNode(' ')); });
    foot('Tap the word that is wrong.', []);
  };

  /* KEYPAD: hear a number, dial it */
  S.keypad = function (s) {
    var body = K.body(), v = '', done = false; body.innerHTML = '<div class="q">' + esc(s.q) + '</div>'; body.appendChild(K.spk(s.play, s.w, 1)); var o = G.h('<div class="padout"></div>'), p = G.h('<div class="pad"></div>'); body.appendChild(o); body.appendChild(p);
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0', '📞'].forEach(function (k) { var b = G.h('<button aria-label="' + (k === '⌫' ? 'Delete' : k === '📞' ? 'Call' : k) + '">' + k + '</button>'); b.onclick = function () { if (done) return; G.sfx('tap'); if (k === '⌫') v = v.slice(0, -1); else if (k === '📞') { if (!v) return; done = true; return K.judge(v === s.ans, esc(s.why), 'The number was <b>' + s.ans + '</b>. ' + esc(s.why), s.card); } else if (v.length < 14) v += k; o.textContent = v; }; p.appendChild(b); });
    foot('', [btn('Play it slowly', function () { L.play(s.w || 'lina', lang, s.play, 0.75); }, 'ghost')]); L.play(s.w || 'lina', lang, s.play);
  };

  /* TAGS: listen to people talk and pin the right card on each of them */
  S.tags = function (s) {
    var body = K.body(), put = {}, sel = null, idx = 0; body.innerHTML = '<div class="q">' + esc(s.q) + '</div><div class="crowd"></div><div class="tiles"></div>'; var C = body.querySelector('.crowd'), T = body.querySelector('.tiles'), cs = {}, ts = {};
    s.people.forEach(function (w) { var b = G.h('<button aria-label="Person">' + L.avatar(w) + '<span></span></button>'); b.onclick = function () { if (sel) { Object.keys(put).forEach(function (k) { if (put[k] === sel) delete put[k]; }); put[w] = sel; sel = null; draw(); } else L.play(w, lang, s.lines.filter(function (l) { return l.w === w; })[0].de); }; C.appendChild(b); cs[w] = b; });
    K.shuffle(s.people.map(function (w) { return s.ans[w]; }).concat(s.extra || [])).forEach(function (x) { var b = G.h('<button class="tile2">' + G.esc(x) + '</button>'); b.onclick = function () { sel = sel === x ? null : x; draw(); G.sfx('tap'); }; T.appendChild(b); ts[x] = b; });
    function draw() { var used = Object.keys(put).map(function (k) { return put[k]; }); s.people.forEach(function (w) { cs[w].querySelector('span').textContent = put[w] || ''; cs[w].classList.toggle('on', !!sel); }); Object.keys(ts).forEach(function (x) { ts[x].classList.toggle('sel', x === sel); ts[x].style.opacity = used.indexOf(x) >= 0 ? .35 : 1; }); var a = [btn('Hear them again', play, 'ghost')]; if (used.length === s.people.length) a.unshift(btn('Pin them', check)); foot(sel ? 'Now tap the person it belongs to.' : 'Tap a card, then a person. Tap a person alone to hear them again.', a); }
    function play() { idx = 0; (function go() { if (idx >= s.lines.length || !body.contains(C)) return; var l = s.lines[idx++]; L.play(l.w, lang, l.de).then(function (k) { if (k) L.wait(350).then(function (z) { if (z) go(); }); }); })(); }
    function check() { L.stop(); var bad = s.people.filter(function (w) { return put[w] !== s.ans[w]; }); G.$$('button', C).concat(G.$$('button', T)).forEach(function (b) { b.onclick = null; }); K.judge(!bad.length, esc(s.why), bad.map(function (w) { return '“' + G.esc(s.lines.filter(function (l) { return l.w === w; })[0].de) + '” → <b>' + G.esc(s.ans[w]) + '</b>'; }).join('<br>') + '<br>' + esc(s.why), s.card); }
    draw(); play();
  };
})();
