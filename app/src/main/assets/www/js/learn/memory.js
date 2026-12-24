/* MEMORY: a small machine-learning model of what this learner tends to forget.
   Logistic regression, trained one answer at a time, entirely on this phone. It predicts the chance of still knowing a card
   after some days, and picks the day when that chance drops below about 88%. It only ever brings a card back SOONER than the fixed plan, and only takes over once it has seen 30 answers
   AND has predicted this learner better than the fixed schedule did; otherwise the fixed schedule stays in charge. */
(function () {
  'use strict';
  var M = window.MEMORY = {}, NEED = 30, TARGET = 0.88, RATE = 0.12, PULL = 0.0015, MAX = [0.35, 1];
  /* bias, how overdue, past mistakes, how well learned, length, times seen. Starting values describe the fixed schedule. */
  M.PRIOR = [2.7, -1.2, -0.3, 0.2, -0.1, 0.1];
  function sig(z) { return 1 / (1 + Math.exp(-z)); }
  M.fresh = function () { return { w: M.PRIOR.slice(), n: 0, lm: 0, lb: 0 }; };
  /* c: card, days: since last seen, plan: the fixed interval for its level */
  M.x = function (c, days, plan) { return [1, Math.log(1 + days / Math.max(0.5, plan)), Math.min(c.miss || 0, 6) / 2, Math.min(c.s || 0, 6) / 6, Math.min((c.f || '').length, 40) / 20, Math.min(c.n || 0, 12) / 6]; };
  function dot(w, x) { return w.reduce(function (a, v, i) { return a + v * x[i]; }, 0); }
  M.p = function (m, x) { return sig(dot(m.w, x)); };
  M.learn = function (m, x, ok) {
    var y = ok ? 1 : 0, p = M.p(m, x), b = sig(dot(M.PRIOR, x)), L = function (q) { q = Math.max(0.01, Math.min(0.99, q)); return -(y * Math.log(q) + (1 - y) * Math.log(1 - q)); };
    /* scored before learning from the answer, so it can never mark its own homework */
    m.lm = m.lm * 0.98 + L(p); m.lb = m.lb * 0.98 + L(b); m.n++;
    var r = RATE / Math.sqrt(1 + m.n / 60); m.w = m.w.map(function (v, i) { return v + r * (y - p) * x[i] - PULL * (v - M.PRIOR[i]); }); m.w[1] = Math.min(-0.25, m.w[1]);
  };
  M.on = function (m) { return m.n >= NEED && m.lm < m.lb; };
  /* days until the next visit; plan is the fixed answer and the limits stay around it */
  M.next = function (m, c, plan) {
    if (!M.on(m)) return plan; var x = M.x(c, 0, plan), z = dot(m.w, x), t = Math.log(TARGET / (1 - TARGET)), d = Math.max(0.5, plan) * (Math.exp((t - z) / m.w[1]) - 1);
    return Math.max(plan * MAX[0], Math.min(plan * MAX[1], d));
  };
})();
