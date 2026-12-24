/* Shared helpers for every page: storage, sound, vibration, speech, back stack, toasts. */
(function () {
  var S = (window.S = window.S || {});
  var native = window.LoveNative || null;
  S.isApp = !!native;
  S.isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  /* iPhone version: keep every page on her phone so it opens offline from the Home Screen */
  if (window.GIFT_WEB && 'serviceWorker' in navigator && location.protocol === 'https:') { try { navigator.serviceWorker.register('sw.js').catch(function () {}); } catch (e) {} }

  S.load = function (key, def) {
    try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : def; } catch (e) { return def; }
  };
  S.save = function (key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} };
  S.found = function () { var f = S.load('kp_found', {}); return f && typeof f === 'object' ? f : {}; };
  S.saveFound = function (patch) { var f = S.found(); for (var k in patch) f[k] = patch[k]; S.save('kp_found', f); };

  S.vibrate = function (ms) {
    try { if (native) native.vibrate(ms | 0); else if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {}
  };

  /* ---- sound: WebAudio, only after a tap ---- */
  var ctx = null, master = null;
  S.audio = function () {
    if (!ctx) {
      try {
        var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
        ctx = new AC(); master = ctx.createGain(); master.gain.value = 0.35; master.connect(ctx.destination);
      } catch (e) { return null; }
    }
    if (ctx.state === 'suspended' && !S.paused) ctx.resume();
    return ctx;
  };
  ['pointerdown', 'touchend', 'click'].forEach(function (ev) {
    window.addEventListener(ev, function () { S.audio(); }, { capture: true, passive: true });
  });
  S.tone = function (freq, dur, type, vol, delay) {
    var c = ctx; if (!c || S.paused || c.state !== 'running') return;
    var t = c.currentTime + (delay || 0);
    var o = c.createOscillator(), g = c.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.4, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + (dur || 0.2));
    o.connect(g); g.connect(master); o.start(t); o.stop(t + (dur || 0.2) + 0.05);
  };
  var PENTA = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.5, 1568, 1760];
  S.note = function (i, dur, vol) { S.tone(PENTA[Math.max(0, Math.min(PENTA.length - 1, i | 0))], dur || 0.25, 'triangle', vol || 0.3); };
  S.chime = function (start, n, gap) { for (var i = 0; i < (n || 3); i++) S.tone(PENTA[Math.min(PENTA.length - 1, (start || 0) + i)], 0.35, 'sine', 0.28, i * (gap || 0.08)); };
  S.pop = function () { S.tone(320 + Math.random() * 120, 0.09, 'sine', 0.25); };
  S.thud = function () { S.tone(140, 0.18, 'triangle', 0.35); };

  /* ---- speech: Android TextToSpeech bridge, browser fallback, silent if no voice ---- */
  /* Voices: every character gets a voice from the phone's own text-to-speech. */
  S.VOICES = {
    her: ['f', 1.12, 0.98], sweet: ['f', 1.2, 0.9], him: ['m', 0.9, 0.95], narrator: ['m', 0.78, 0.9], ghost: ['m', 0.42, 0.7],
    whisper: ['f', 0.62, 0.75], child: ['f', 1.6, 1.0], old: ['m', 0.7, 0.85], woman: ['f', 1.0, 0.98], man: ['m', 1.0, 1.0], cute: ['f', 1.45, 1.08], villain: ['m', 0.6, 0.85]
  };
  /* 'him' is always the giver's voice and 'her' the one the gift is for, whatever their gender. */
  if (S.P) {
    if (S.P.me === 'girl') S.VOICES.him = ['f', 1.05, 0.95];
    if (S.R && S.R.g === 'm') S.VOICES.her = S.R.old ? ['m', 0.85, 0.95] : ['m', 1.05, 1.0];
    else if (S.R && !S.R.old) S.VOICES.her = ['f', 1.25, 1.0];
  }
  S.voiceOn = function () { return S.load('mfh_voice', true) !== false; };
  S.say = function (text, role) {
    if (!S.voiceOn() || !text) return;
    var t = String(text).replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu, '').replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim(); if (!t) return;
    var v = S.VOICES[role] || S.VOICES.narrator;
    try {
      if (native && native.speakAs) { native.speakAs(t, v[0], v[1], v[2]); return; }
      if (!window.speechSynthesis) return;
      var vs = speechSynthesis.getVoices().filter(function (x) { return /^en/i.test(x.lang); }), pick = null;
      var fem = /female|samantha|victoria|karen|zira|susan|aria|jenny|moira|tessa|fiona|google uk english female|google us english/i, mal = /male|daniel|alex|fred|david|mark|guy|george|rishi|google uk english male/i;
      pick = vs.filter(function (x) { return v[0] === 'f' ? fem.test(x.name) && !/\bmale/i.test(x.name.replace(/female/i, '')) : mal.test(x.name) && !/female/i.test(x.name); })[0] || vs[0];
      var u = new SpeechSynthesisUtterance(t); if (pick) u.voice = pick; u.pitch = Math.min(2, v[1]); u.rate = v[2];
      speechSynthesis.cancel(); speechSynthesis.speak(u);
    } catch (e) {}
  };
  S.hush = function () { try { if (native && native.stopSpeaking) native.stopSpeaking(); else if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {} };
  /* Background music, generated live (no audio files): S.music('romance'|'mystery'|'dream'|'eerie'|'playful'|'night'|null) */
  var mus = null;
  S.music = function (kind, vol) {
    if (mus) { mus.stop(); mus = null; }
    if (!kind || S.load('mfh_music', true) === false) return;
    var c = S.audio(); if (!c) return;
    var K = {
      romance: { bpm: 70, prog: [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [48, 52, 55, 59]], arp: 0.8, bass: 1, w: 'triangle' },
      playful: { bpm: 100, prog: [[48, 52, 55, 60], [53, 57, 60, 65], [55, 59, 62, 67], [52, 55, 59, 64]], arp: 0.9, bass: 1, w: 'triangle' },
      mystery: { bpm: 82, prog: [[50, 53, 57], [46, 50, 53], [43, 46, 50], [45, 49, 52]], arp: 0.45, bass: 1, w: 'sine', pluck: 1 },
      dream: { bpm: 60, prog: [[48, 55, 64], [45, 52, 60], [41, 48, 57], [43, 50, 59]], arp: 0.35, chime: 1, w: 'sine' },
      night: { bpm: 64, prog: [[45, 52, 57, 60], [41, 48, 53, 57], [48, 55, 60, 64], [43, 50, 55, 59]], arp: 0.5, chime: 1, w: 'sine' },
      eerie: { bpm: 48, eerie: 1 }
    }[kind] || null; if (!K) return;
    var out = c.createGain(); out.gain.value = 0.0001; out.connect(c.destination); out.gain.setTargetAtTime(vol || 0.08, c.currentTime + 0.1, 1.5);
    var bus = c.createGain(); bus.connect(out);
    var dl = c.createDelay(); dl.delayTime.value = 0.33; var fb = c.createGain(); fb.gain.value = 0.38; var lp = c.createBiquadFilter(); lp.frequency.value = 1600;
    bus.connect(dl); dl.connect(lp); lp.connect(fb); fb.connect(dl); lp.connect(out);
    function f(m) { return 440 * Math.pow(2, (m - 69) / 12); }
    var live = [];
    function tone(m, t, dur, type, v, att) {
      var o = c.createOscillator(), g = c.createGain(); o.type = type || 'sine'; o.frequency.value = typeof m === 'number' && m < 200 ? f(m) : m;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + (att || 0.02)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(bus); o.start(t); o.stop(t + dur + 0.05);
    }
    var drones = [];
    if (K.eerie) {
      [36, 36.13, 43.1].forEach(function (m, i) { var o = c.createOscillator(), g = c.createGain(), fl = c.createBiquadFilter(); o.type = i === 2 ? 'sine' : 'sawtooth'; o.frequency.value = f(m); fl.type = 'lowpass'; fl.frequency.value = 160; g.gain.value = i === 2 ? 0.05 : 0.1; o.connect(fl); fl.connect(g); g.connect(bus); o.start(); drones.push(o); });
    }
    var step = 0, nextT = c.currentTime + 0.15, half = 60 / K.bpm / 2;
    function sched(st, t) {
      if (K.eerie) {
        if (Math.random() < 0.07) { var b = [61, 62, 66, 67, 70, 73][(Math.random() * 6) | 0]; tone(b, t, 5, 'sine', 0.05, 0.01); tone(b + 0.4, t, 5, 'sine', 0.03, 0.01); }
        if (st % 32 === 0) tone(31, t, 6, 'triangle', 0.08, 2.5);
        return;
      }
      var bar = Math.floor(st / 8) % K.prog.length, ch = K.prog[bar];
      if (st % 8 === 0) ch.forEach(function (m) { tone(m, t, half * 8.5, 'sine', 0.035, 0.6); });
      if (K.bass && st % 4 === 0) tone(ch[0] - 12, t, half * 3.5, 'triangle', 0.07, 0.03);
      if (Math.random() < K.arp) tone(ch[st % ch.length] + 12, t, K.pluck ? 0.35 : 0.9, K.w, K.pluck ? 0.05 : 0.04, 0.01);
      if (K.chime && Math.random() < 0.18) tone(ch[(Math.random() * ch.length) | 0] + 24, t + half * 0.5, 2.5, 'sine', 0.025, 0.01);
    }
    var timer = setInterval(function () { if (S.paused) return; while (nextT < c.currentTime + 0.7) { sched(step, nextT); nextT += half; step++; } if (nextT < c.currentTime) nextT = c.currentTime + 0.05; }, 160);
    mus = { stop: function () { clearInterval(timer); try { out.gain.setTargetAtTime(0.0001, c.currentTime, 0.4); drones.forEach(function (o) { o.stop(c.currentTime + 2); }); setTimeout(function () { out.disconnect(); }, 2500); } catch (e) {} } };
  };
  S.speak = function (text, lang) {
    try {
      if (native && native.speak) { native.speak(text, lang || 'en'); return; }
      if (!window.speechSynthesis) return;
      var voices = speechSynthesis.getVoices() || [];
      var base = (lang || 'en').split('-')[0];
      var v = voices.filter(function (x) { return x.lang && x.lang.toLowerCase().indexOf(base) === 0; })[0];
      if (!v && base !== 'en') return;
      var u = new SpeechSynthesisUtterance(text); u.lang = lang || 'en'; if (v) u.voice = v; u.rate = 0.95;
      speechSynthesis.cancel(); speechSynthesis.speak(u);
    } catch (e) {}
  };

  /* ---- back stack: Android back closes the newest open thing first ---- */
  var stack = [];
  S.pushBack = function (fn) { var e = { fn: fn }; stack.push(e); return function () { var i = stack.indexOf(e); if (i >= 0) stack.splice(i, 1); }; };
  S.onBackFallback = null;
  window.kpBack = function () {
    if (stack.length) { var e = stack.pop(); try { e.fn(); } catch (x) {} return true; }
    if (S.onBackFallback) return !!S.onBackFallback();
    return false;
  };
  S.goHome = function () { location.href = '../home.html'; };

  /* ---- pause / resume ---- */
  S.paused = false;
  function pause() { if (S.paused) return; S.paused = true; try { if (ctx) ctx.suspend(); if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {} window.dispatchEvent(new Event('kppause')); }
  function resume() { if (!S.paused) return; S.paused = false; try { if (ctx) ctx.resume(); } catch (e) {} window.dispatchEvent(new Event('kpresume')); }
  window.kpPause = pause; window.kpResume = resume;
  document.addEventListener('visibilitychange', function () { document.hidden ? pause() : resume(); });

  /* ---- toast ---- */
  var toastEl, toastT;
  S.toast = function (msg, ms) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'toast'; document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add('show'); clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove('show'); }, ms || 1800);
  };
  S.hideToast = function () { if (toastEl) { clearTimeout(toastT); toastEl.classList.remove('show'); } };

  S.homeButton = function () {
    var b = document.createElement('button'); b.className = 'homebtn'; b.setAttribute('aria-label', 'Home');
    b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="' + S.C.cream + '" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>';
    document.body.appendChild(b); return b;
  };

  /* Adaptive pixel ratio: drop resolution when frames are slow. */
  S.makeFps = function (onChange, maxDpr, minDpr) {
    var dpr = Math.min(window.devicePixelRatio || 1, maxDpr || 1.75), acc = 0, n = 0, cool = 0;
    return {
      get dpr() { return dpr; },
      tick: function (dt) {
        if (dt > 0.25) return; acc += dt; n++;
        if (cool > 0) { cool -= dt; return; }
        if (n >= 45) {
          var avg = acc / n; acc = 0; n = 0;
          if (avg > 0.026 && dpr > (minDpr || 1)) { dpr = Math.max(minDpr || 1, dpr - 0.25); onChange(dpr); cool = 1.5; }
        }
      }
    };
  };
  S.clamp = function (x, a, b) { return x < a ? a : x > b ? b : x; };
  S.lerp = function (a, b, t) { return a + (b - a) * t; };
  S.ease = function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  S.shuffle = function (a) { for (var i = a.length - 1; i > 0; i--) { var j = (Math.random() * (i + 1)) | 0; var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
})();
