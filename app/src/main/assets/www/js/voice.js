/* VOICE: calm narration in the phone's own natural voice.
   Android app: native speakLine (it reports when each sentence ends).
   iPhone / web: speechSynthesis, picking the most natural English voice.
   VOICE.say(text, {gender, rate, pitch, onLine(i, sentence), onEnd}) · VOICE.stop() · VOICE.pause() · VOICE.resume() */
(function () {
  'use strict';
  var V = window.VOICE = {};
  var N = window.G67 || null, SS = window.speechSynthesis || null;
  var q = [], qi = 0, opts = {}, run = 0, paused = false, timer = 0, best = null;

  function split(text) {
    var t = String(text || '').replace(/\s+/g, ' ').replace(/\.{3}/g, '…').trim(); if (!t) return [];
    var parts = t.match(/[^.!?…]+[.!?…]+["”’)]*|[^.!?…]+$/g) || [t], out = [];
    parts.forEach(function (p) { p = p.trim(); if (!p) return; if (out.length && out[out.length - 1].length < 40) out[out.length - 1] += ' ' + p; else out.push(p); });
    return out;
  }
  function pickWeb() {
    if (!SS) return null; var vs = SS.getVoices() || [], sc = -1, b = null;
    vs.forEach(function (v) {
      if (!/^en/i.test(v.lang)) return; var n = v.name, s = 0;
      if (/natural|neural|premium|enhanced|siri/i.test(n)) s += 50; if (/google/i.test(n)) s += 30; if (/samantha|daniel|karen|moira|serena|aria|jenny|libby|sonia/i.test(n)) s += 20;
      if (/en[-_](us|gb)/i.test(v.lang)) s += 10; if (v.localService) s += 5;
      if (opts.gender === 'm' && /male|daniel|guy|ryan|arthur|aaron/i.test(n) && !/female/i.test(n)) s += 15;
      if (opts.gender === 'f' && /female|samantha|karen|serena|aria|jenny|libby|sonia|moira/i.test(n)) s += 15;
      if (s > sc) { sc = s; b = v; }
    });
    return b;
  }
  if (SS && SS.onvoiceschanged !== undefined) SS.onvoiceschanged = function () { best = null; };
  function words(s) { return s.split(/\s+/).length; }
  function next(my) {
    if (my !== run || paused) return;
    if (qi >= q.length) { var f = opts.onEnd; run++; if (f) f(); return; }
    var s = q[qi], id = 'v' + my + '_' + qi;
    if (opts.onLine) try { opts.onLine(qi, s); } catch (e) { }
    var est = 600 + words(s) * 400 / (opts.rate || 0.95);
    function done() { if (my !== run || paused) return; clearTimeout(timer); qi++; timer = setTimeout(function () { next(my); }, opts.gap == null ? 260 : opts.gap); }
    if (N && N.speakLine) {
      window.__voiceDone = function (vid) { if (vid === id) done(); };
      var ok = false; try { ok = N.speakLine(s, opts.gender || '', opts.pitch || 1, opts.rate || 0.95, id); } catch (e) { }
      clearTimeout(timer); timer = setTimeout(done, ok ? est * 2.2 + 4000 : est);
    } else if (N && N.speakAs) {
      try { N.speakAs(s, opts.gender || '', opts.pitch || 1, opts.rate || 0.95); } catch (e) { }
      clearTimeout(timer); timer = setTimeout(done, est);
    } else if (SS && window.SpeechSynthesisUtterance) {
      var u = new SpeechSynthesisUtterance(s); best = best || pickWeb(); if (best) { u.voice = best; u.lang = best.lang; } else u.lang = 'en-US';
      u.rate = opts.rate || 0.95; u.pitch = opts.pitch || 1; u.onend = done; u.onerror = done;
      try { SS.speak(u); } catch (e) { }
      clearTimeout(timer); timer = setTimeout(done, est * 2.5 + 5000);
    } else { clearTimeout(timer); timer = setTimeout(done, est); }
  }
  V.say = function (text, o) { V.stop(); opts = o || {}; q = split(text); qi = 0; paused = false; var my = ++run; best = null; setTimeout(function () { next(my); }, 120); return q; };
  V.stop = function () { run++; paused = false; clearTimeout(timer); try { if (N && N.stopSpeaking) N.stopSpeaking(); } catch (e) { } try { if (SS) SS.cancel(); } catch (e) { } };
  V.pause = function () { if (paused) return; paused = true; clearTimeout(timer); try { if (N && N.stopSpeaking) N.stopSpeaking(); } catch (e) { } try { if (SS) SS.cancel(); } catch (e) { } };
  V.resume = function () { if (!paused) return; paused = false; var my = run; next(my); };
  V.speaking = function () { return qi < q.length && !paused; };
  V.lines = function () { return q.slice(); };
  V.index = function () { return qi; };
  document.addEventListener('visibilitychange', function () { if (document.hidden) V.pause(); });
  window.addEventListener('pagehide', function () { V.stop(); });
})();
