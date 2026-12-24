/* The notes journal: cards come back just before you would forget them. */
(function () {
  'use strict';
  var J = window.JOURNAL = {}, DAY = 864e5, STEP = [0, 1, 3, 7, 16, 35, 80];
  J.add = function (c) { /* {f: German, b: meaning, w: speaker, why} ; adding a known card again means it slipped */
    var id = LEARN.hash(c.f + '|' + c.b), S = LEARN.S.cards, x = S[id];
    if (!x) S[id] = { f: c.f, b: c.b, w: c.w || 'lina', why: c.why || '', s: 0, due: Date.now(), miss: c.miss ? 1 : 0 };
    else if (c.miss) { x.s = 0; x.due = Date.now(); x.miss++; }
    LEARN.save(); return !x;
  };
  J.due = function (now) { var S = LEARN.S.cards; now = now || Date.now(); return Object.keys(S).filter(function (k) { return S[k].due <= now; }).sort(function (a, b) { return S[b].miss - S[a].miss || S[a].due - S[b].due; }); };
  function mem() { return LEARN.S.mem || (LEARN.S.mem = MEMORY.fresh()); }
  J.grade = function (id, ok) {
    var c = LEARN.S.cards[id], now = Date.now(); if (!c) return;
    if (c.at) MEMORY.learn(mem(), MEMORY.x(c, (now - c.at) / DAY, STEP[c.s]), ok);
    c.n = (c.n || 0) + 1; c.at = now;
    if (ok) c.s = Math.min(STEP.length - 1, c.s + 1); else { c.s = 0; c.miss++; }
    c.due = now + (ok ? MEMORY.next(mem(), c, STEP[c.s]) * DAY : 6e5); LEARN.save();
  };
  /* chance of still knowing a card right now, shown once the model has earned it */
  J.chance = function (c) { var m = mem(); return c.at && MEMORY.on(m) ? MEMORY.p(m, MEMORY.x(c, (Date.now() - c.at) / DAY, STEP[c.s])) : null; };
  J.model = function () { var m = mem(); return { n: m.n, on: MEMORY.on(m) }; };
  J.all = function () { var S = LEARN.S.cards; return Object.keys(S).map(function (k) { return { id: k, c: S[k] }; }); };
})();
