/* LEARN: state, audio, teachers and honest progress. Shared by German and IELTS. */
(function () {
  'use strict';
  var L = window.LEARN = { data: {} };
  L.init = function (course) {
    L.course = course; L.S = G.load('learn_' + course, null) || { v: 1, les: {}, cards: {}, exams: [], notes: [], days: {} };
    L.day(); return L.S;
  };
  L.save = function () { G.save('learn_' + L.course, L.S); };
  L.today = function () { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); };
  L.day = function (n) { var k = L.today(); L.S.days[k] = (L.S.days[k] || 0) + (n || 0); if (n) L.save(); };
  L.streak = function () { var d = new Date(), n = 0; for (var i = 0; i < 400; i++) { var k = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); if (L.S.days[k]) n++; else if (i) break; d.setDate(d.getDate() - 1); } return n; };

  /* ---------- audio: recorded clips, one shared element so autoplay stays unlocked ---------- */
  L.hash = function (s) { var a = 0xdeadbeef, b = 0x41c6ce57; for (var i = 0; i < s.length; i++) { var c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909); return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36); };
  /* two voices do everything: one woman, one man */
  /* the learner's name in their own lines: a custom one, or Leo / Lily. Recorded clips say Leo or Lily. */
  L.who = function () { var c = G.C || {}; return (L.S && L.S.who) || (!c.self && c.to && c.to.g === 'f' ? 'Lily' : 'Leo'); };
  L.me = function () { return (L.S && L.S.me) || L.who(); };
  L.mine = function (t) { var n = L.me(); return String(t).replace(/\bLeo\b/g, n).replace(/\bL E O\b/g, n.toUpperCase().replace(/[^\p{L}]/gu, '').split('').join(' ')); };
  L.cast = function (s) { return s.t === 'say' && /\bLeo\b/.test(s.de) && L.who() === 'Lily' ? Object.assign({}, s, { de: s.de.replace('Leo', 'Lily'), en: s.en.replace('Leo', 'Lily'), w: 'mia' }) : s; };
  L.voice = function (who) { return { jonas: 'm', leo: 'm', theo: 'm', weiss: 'm', v2: 'm', kabir: 'm' }[who] || 'f'; };
  L.clip = function (who, lang, text) { return L.hash(L.voice(who) + '|' + lang + '|' + text); };
  L.plain = function (t) { return String(t).replace(/\[\[|\]\]/g, ''); };
  L.rich = function (t) { return G.esc(t).replace(/\[\[/g, '<i>').replace(/\]\]/g, '</i>'); };
  var el = null, token = 0, held = [];
  /* read the clip first, then play it: works the same inside the app, offline and in a browser */
  function load(url) {
    var h = held.filter(function (x) { return x.k === url; })[0]; if (h) return Promise.resolve(h.u);
    return fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.blob(); }).then(function (b) { var u = URL.createObjectURL(b.type.indexOf('audio') === 0 ? b : new Blob([b], { type: 'audio/ogg' })); held.push({ k: url, u: u }); if (held.length > 30) URL.revokeObjectURL(held.shift().u); return u; });
  } L.miss = [];
  L.stop = function () { token++; if (el) { el.onended = el.onerror = null; el.pause(); } if (window.VOICE) VOICE.stop(); talk(null); };
  function talk(who) { G.$$('.tch').forEach(function (t) { t.classList.toggle('talk', !!who && t.dataset.w === who); }); }
  /* resolves true when finished, false when stopped or replaced */
  L.play = function (who, lang, text, rate) {
    L.stop(); var my = token; el = el || new Audio();
    return new Promise(function (res) {
      function fin(ok) { if (my === token) talk(null); res(ok && my === token); }
      el.onended = function () { fin(true); };
      var fell = false;
      function fall() { if (fell || my !== token) return; fell = true; L.miss.push(who + '|' + lang + '|' + text); phone(L.plain(text), lang, function () { fin(true); }); }
      el.onerror = fall; talk(who);
      load('../audio/' + L.course + '/' + L.clip(who, lang, text) + '.ogg').then(function (u) {
        if (my !== token) return res(false);
        el.src = u; el.playbackRate = rate || 1; el.preservesPitch = true;
        var p = el.play(); if (p) p.catch(function (e) { if (my !== token) res(false); else if (e && e.name === 'NotAllowedError') fin(false); else if (!e || e.name !== 'AbortError') fall(); });
      }, function () { if (my === token) fall(); else res(false); });
    });
  };
  /* a clip is missing: use the phone's own voice so the lesson never goes silent */
  function phone(t, lang, done) {
    var ms = 900 + t.split(/\s+/).length * 430, code = lang === 'de' ? 'de-DE' : 'en-GB';
    try {
      if (window.G67 && G67.speak) G67.speak(t, code);
      else if (window.speechSynthesis) { var u = new SpeechSynthesisUtterance(t); u.lang = code; speechSynthesis.speak(u); }
    } catch (e) { }
    setTimeout(done, ms);
  }
  L.wait = function (ms) { var my = token; return new Promise(function (r) { setTimeout(function () { r(my === token); }, ms); }); };

  /* ---------- original teachers, drawn in SVG ---------- */
  var CAST = {
    lina: { skin: '#d99b72', hair: '#4a2318', top: '#d9573f', sty: 'bun' }, jonas: { skin: '#f0c8a4', hair: '#8a5a2b', top: '#2f5d8a', sty: 'short', gl: 1 },
    clara: { skin: '#8d5a3b', hair: '#1e1412', top: '#5d4a8a', sty: 'bob', gl: 1 }, theo: { skin: '#eec3a0', hair: '#a9a9a4', top: '#f4f1e8', sty: 'short' },
    weiss: { skin: '#eec3a0', hair: '#a9a9a4', top: '#3a3a44', sty: 'short', gl: 1 }, brandt: { skin: '#e2ab86', hair: '#7a2e1c', top: '#40604a', sty: 'bun', gl: 1 },
    mia: { skin: '#f3cfae', hair: '#d8a03e', top: '#3f8f8a', sty: 'bob' }, lily: { skin: '#eec1a0', hair: '#6a3420', top: '#c98a22', sty: 'bob' }, leo: { skin: '#e3b08a', hair: '#3a2418', top: '#c98a22', sty: 'short' }
  };
  L.avatar = function (w, cls) {
    var c = CAST[w] || CAST.lina, h = c.hair;
    var back = c.sty === 'bob' ? '<path d="M28 58Q26 16 60 15T92 58L95 96Q60 106 25 96Z" fill="' + h + '"/>' : c.sty === 'bun' ? '<circle cx="60" cy="14" r="13" fill="' + h + '"/><path d="M31 62Q26 20 60 20T89 62L87 78H33Z" fill="' + h + '"/>' : '';
    var front = c.sty === 'short' ? '<path d="M31 56Q27 20 60 19T89 56Q84 42 74 38Q52 44 42 38Q34 44 31 56Z" fill="' + h + '"/>' : '<path d="M32 56Q34 27 60 27T88 56Q79 38 60 37Q42 38 32 56Z" fill="' + h + '"/>';
    return '<svg class="tch ' + (cls || '') + '" data-w="' + w + '" viewBox="0 0 120 170" aria-hidden="true">' + back +
      '<path d="M50 88h20v22H50z" fill="' + c.skin + '"/><path d="M14 170Q14 112 46 106L60 118L74 106Q106 112 106 170Z" fill="' + c.top + '"/><path d="M46 106L60 118L74 106L68 102H52Z" fill="#fff8ea"/>' +
      '<g class="arm"><path d="M94 124Q112 134 108 160" stroke="' + c.top + '" stroke-width="15" fill="none" stroke-linecap="round"/><circle cx="108" cy="162" r="8" fill="' + c.skin + '"/></g>' +
      '<ellipse cx="60" cy="62" rx="29" ry="34" fill="' + c.skin + '"/>' + front +
      '<g class="ey"><circle cx="48" cy="60" r="3.6" fill="#1b1512"/><circle cx="72" cy="60" r="3.6" fill="#1b1512"/></g><path d="M42 51q6-4 12 0M66 51q6-4 12 0" stroke="' + h + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
      (c.gl ? '<g fill="none" stroke="#23211f" stroke-width="2"><circle cx="48" cy="60" r="9"/><circle cx="72" cy="60" r="9"/><path d="M57 60h6"/></g>' : '') +
      '<path d="M58 66q-3 5 2 6" stroke="#0003" stroke-width="2" fill="none"/><path class="sm" d="M50 77Q60 88 70 77Q60 81 50 77Z" fill="#7a2420"/><ellipse class="mo" cx="60" cy="80" rx="7.5" ry="4" fill="#7a2420"/></svg>';
  };

  /* ---------- honest progress ----------
     Lessons can only carry you to 50%. The other half has to come from exams you had not seen before.
     Results fade after a week without practice. */
  L.fade = function (at) { var d = (Date.now() - at) / 864e5; return Math.max(0.5, 1 - Math.max(0, d - 7) * 0.02); };
  L.readiness = function (lessons, mocks, skills) {
    var S = L.S, by = {}, out = [];
    skills.forEach(function (k) { by[k] = { n: 0, got: 0 }; });
    lessons.forEach(function (l) { (l.skills || skills).forEach(function (k) { if (by[k]) { by[k].n++; var r = S.les[l.id]; if (r && r.best >= 0.8) by[k].got += r.best * L.fade(r.at); } }); });
    skills.forEach(function (k) {
      var ex = S.exams.filter(function (e) { return e.first && e.by && e.by[k] != null; }).slice(-3), m = 0;
      if (ex.length) m = ex.reduce(function (a, e) { return a + e.by[k]; }, 0) / 3; /* always /3: one good day is not proof */
      out.push({ k: k, v: Math.round(100 * (0.5 * (by[k].n ? by[k].got / by[k].n : 0) + 0.5 * m)) });
    });
    out.sort(function (a, b) { return a.v - b.v; });
    return { total: Math.round(out.reduce(function (a, s) { return a + s.v; }, 0) / out.length), skills: out };
  };
})();
