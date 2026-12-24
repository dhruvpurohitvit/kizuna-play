/* Made For Her: a small third-person adventure engine shared by the three stories (three.js r128).
   Joystick to move, drag to look, buttons for actions; dialogue, goals, items, saves and the ending. */
window.ADV = (function () {
  var T = THREE, P = SM.P, G = SM.G, M = SM.M;
  var $ = function (id) { return document.getElementById(id); };

  function create(cfg) {
    var E = { T: T, cfg: cfg, id: cfg.id, anims: [], updates: [], colliders: [], inter: [], locked: false, done: false, time: 0 };
    var key = 'mfh_adv_' + cfg.id;
    var saved = S.load(key, null);
    E.flags = (saved && saved.flags) || {};
    E.save = function () { S.save(key, { flags: E.flags, v: 1 }); };
    E.reset = function () { Object.keys(E.flags).forEach(function (k) { delete E.flags[k]; }); S.save(key, { flags: {}, v: 1 }); };

    /* ---------- renderer ---------- */
    var cv = $('cv'), renderer;
    try { renderer = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); }
    catch (e) { $('err').style.display = 'flex'; return null; }
    var fps = S.makeFps(function (d) { renderer.setPixelRatio(d); resize(); }, 1.5, 0.8);
    renderer.setPixelRatio(fps.dpr);
    var scene = new T.Scene(), camera = new T.PerspectiveCamera(cfg.fov || 62, 1, 0.1, cfg.far || 600), W = 1, H = 1;
    function resize() { W = window.innerWidth; H = window.innerHeight; renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix(); }
    E.scene = scene; E.camera = camera; E.renderer = renderer;
    if (cfg.bg != null) scene.background = new T.Color(cfg.bg);
    if (cfg.fog) scene.fog = new T.Fog(cfg.fog[0], cfg.fog[1], cfg.fog[2]);

    /* ---------- the heroine ---------- */
    E.human = function (o) { return HUMAN(o); };
    E.animate = function (g, dt, speed, air, pose) {
      var r = g.userData.rig, s = S.clamp(speed / 6, 0, 1.2);
      g.userData.phase += dt * (4 + speed * 1.3);
      var ph = g.userData.phase, sw = Math.sin(ph) * 0.75 * s;
      if (air) {
        r.legL.a.rotation.x = -0.6; r.legL.b.rotation.x = 1.0; r.legR.a.rotation.x = 0.2; r.legR.b.rotation.x = 0.5;
        r.armL.a.rotation.x = pose === 'swing' ? -2.9 : -0.6; r.armR.a.rotation.x = pose === 'swing' ? -0.3 : -0.6;
      } else {
        r.legL.a.rotation.x = sw; r.legR.a.rotation.x = -sw;
        r.legL.b.rotation.x = Math.max(0, -Math.sin(ph)) * 0.9 * s; r.legR.b.rotation.x = Math.max(0, Math.sin(ph)) * 0.9 * s;
        r.armL.a.rotation.x = -sw * 0.8; r.armR.a.rotation.x = sw * 0.8;
        r.armL.b.rotation.x = -0.2 - 0.3 * s; r.armR.b.rotation.x = -0.2 - 0.3 * s;
        if (pose === 'hold') { r.armR.a.rotation.x = -1.2; r.armR.b.rotation.x = -0.2; }
      }
      if (pose === 'strike') { r.armR.a.rotation.x = -2.2 + (g.userData.strikeK || 0) * 2.6; }
      r.hips.position.y = 0.92 + (air ? 0 : Math.abs(Math.cos(ph)) * 0.04 * s);
      r.torso.rotation.x = air ? 0.15 : s * 0.12;
      r.head.rotation.y = Math.sin(E.time * 0.7) * 0.15 * (1 - s);
      HUMAN.blink(g, E.time + g.id);
      if (r.cape) r.cape.rotation.x = 0.15 + s * 0.6 + (air ? 0.7 : 0) + Math.sin(E.time * 9) * 0.06 * (s + 0.2);
    };

    if (window.KP && KP.male) cfg.look = Object.assign({}, cfg.look, { male: true, hairStyle: 'short', lip: null, earrings: false, heels: false, dress: null, nails: null, blush: false, longSleeve: true, jacket: cfg.look.jacket || 0x2a3348 });
    var pl = { g: E.human(cfg.look), pos: new T.Vector3(), vel: new T.Vector3(), yaw: 0, onGround: true, speed: cfg.speed || 4.2, r: 0.32, h: 1.7, hp: 5, maxHp: 5, pose: null, mover: null };
    scene.add(pl.g); E.player = pl;
    E.place = function (x, y, z, yaw) { pl.pos.set(x, y, z); pl.vel.set(0, 0, 0); if (yaw != null) { pl.yaw = yaw; cam.yaw = yaw + Math.PI; } pl.g.position.copy(pl.pos); snapCam = true; };

    /* ---------- world helpers ---------- */
    E.collider = function (x0, y0, z0, x1, y1, z1, o) { var c = { x0: Math.min(x0, x1), y0: Math.min(y0, y1), z0: Math.min(z0, z1), x1: Math.max(x0, x1), y1: Math.max(y0, y1), z1: Math.max(z0, z1), cam: !(o && o.cam === false), on: true }; E.colliders.push(c); return c; };
    E.box = function (x, y, z, w, h, d, color, o) {
      o = o || {};
      var m = P(G.box, color, [w, h, d], [x, y + h / 2, z], o.rot ? [0, o.rot, 0] : null, o.parent || scene, o.mat);
      if (o.collide !== false) m.userData.col = E.collider(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, o);
      return m;
    };
    E.uncollide = function (c) { if (c) c.on = false; };
    E.groundY = cfg.groundY || function () { return 0; };
    var sparkTex = SM.tex(64, 64, function (g) { var r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.25, 'rgba(255,240,200,.85)'); r.addColorStop(1, 'rgba(255,220,160,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
    E.sparkTex = sparkTex;
    E.glow = function (color, size) { var s = new T.Sprite(new T.SpriteMaterial({ map: sparkTex, color: color || 0xffffff, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); s.scale.setScalar(size || 1); return s; };

    /* ---------- interactables ---------- */
    E.interact = function (o) {
      o.pos = o.pos.isVector3 ? o.pos : new T.Vector3(o.pos[0], o.pos[1], o.pos[2]); o.r = o.r || 1.7; o.on = true;
      if (o.marker !== false) { o.mk = E.glow(o.markerColor || 0xfff0c0, 0.42); o.mk.position.copy(o.pos); o.mk.position.y += o.my != null ? o.my : 0.6; scene.add(o.mk); }
      o.remove = function () { o.on = false; if (o.mk) scene.remove(o.mk); var i = E.inter.indexOf(o); if (i >= 0) E.inter.splice(i, 1); };
      E.inter.push(o); return o;
    };
    var near = null;
    function findNear() {
      var best = null, bd = 1e9;
      for (var i = 0; i < E.inter.length; i++) {
        var o = E.inter[i]; var en = o.on && (!o.when || o.when());
        if (o.mk) { o.mk.visible = en && o.marker !== false; if (en) { o.mk.position.y = o.pos.y + (o.my != null ? o.my : 0.6) + Math.sin(E.time * 3 + i) * 0.08; o.mk.material.opacity = 0.6 + Math.sin(E.time * 4 + i) * 0.3; } }
        if (!en) continue;
        var dx = o.pos.x - pl.pos.x, dz = o.pos.z - pl.pos.z, dy = o.pos.y - (pl.pos.y + 0.9), d = Math.sqrt(dx * dx + dz * dz + dy * dy * 0.3);
        if (d < o.r && d < bd) { bd = d; best = o; }
      }
      return best;
    }

    /* ---------- HUD ---------- */
    var act = $('act'), b1 = $('b1'), b2 = $('b2'), goalEl = $('goal'), invEl = $('inv'), hearts = $('hearts');
    E.goal = function (t) { goalEl.textContent = t ? S.t(t) : ''; goalEl.classList.toggle('on', !!t); goalEl.classList.remove('pulse'); void goalEl.offsetWidth; if (t) goalEl.classList.add('pulse'); E.flags.goal = t || ''; };
    E.items = {};
    E.give = function (k, emoji, name, quiet) { E.items[k] = { e: emoji, n: name }; E.flags.items = E.flags.items || {}; E.flags.items[k] = [emoji, name]; drawInv(); if (!quiet) { E.toast(emoji + '  ' + name); S.chime(3, 3, 0.07); } };
    E.has = function (k) { return !!E.items[k]; };
    E.take = function (k) { delete E.items[k]; if (E.flags.items) delete E.flags.items[k]; drawInv(); };
    function drawInv() { invEl.innerHTML = Object.keys(E.items).map(function (k) { return '<span title="' + S.esc(E.items[k].n) + '">' + E.items[k].e + '</span>'; }).join(''); }
    if (E.flags.items) Object.keys(E.flags.items).forEach(function (k) { E.items[k] = { e: E.flags.items[k][0], n: E.flags.items[k][1] }; });
    drawInv();
    E.useHearts = function (on) { hearts.style.display = on ? '' : 'none'; drawHearts(); };
    function drawHearts() { var s = ''; for (var i = 0; i < pl.maxHp; i++) s += '<i class="' + (i < pl.hp ? 'f' : '') + '">♥</i>'; hearts.innerHTML = s; }
    E.hurt = function (n) {
      if (E.locked || pl.inv > 0) return; pl.hp = Math.max(0, pl.hp - (n || 1)); pl.inv = 1.1; drawHearts(); S.vibrate(60); E.flash('rgba(200,40,60,.35)'); E.sfx.hit();
      if (pl.hp <= 0 && E.onDown) { E.locked = true; E.fade(function () { pl.hp = pl.maxHp; drawHearts(); E.onDown(); E.locked = false; }); }
    };
    E.heal = function (n) { pl.hp = Math.min(pl.maxHp, pl.hp + (n || 1)); drawHearts(); };
    var toastEl = $('atoast'), toastT;
    E.toast = function (t, ms) { toastEl.textContent = S.t(t); toastEl.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove('on'); }, ms || 2200); };
    var flashEl = $('flash');
    E.flash = function (c, ms) { flashEl.style.transition = 'none'; flashEl.style.background = c || '#fff'; flashEl.style.opacity = 1; void flashEl.offsetWidth; flashEl.style.transition = 'opacity ' + (ms || 500) + 'ms'; flashEl.style.opacity = 0; };
    var fadeEl = $('fade');
    E.fade = function (mid, ms) { ms = ms || 600; fadeEl.style.transition = 'opacity ' + ms + 'ms'; fadeEl.style.opacity = 1; fadeEl.style.pointerEvents = 'auto'; setTimeout(function () { if (mid) mid(); snapCam = true; setTimeout(function () { fadeEl.style.opacity = 0; fadeEl.style.pointerEvents = 'none'; }, 120); }, ms + 40); };

    /* extra buttons: {label, icon, down, up} */
    function bindBtn(el, spec) {
      el._spec = spec; if (!spec) { el.style.display = 'none'; return; }
      el.style.display = ''; el.innerHTML = '<span>' + spec.icon + '</span><small>' + spec.label + '</small>';
    }
    [b1, b2].forEach(function (el) {
      el.addEventListener('pointerdown', function (e) { e.preventDefault(); e.stopPropagation(); el.setPointerCapture && el.setPointerCapture(e.pointerId); el.classList.add('dn'); if (el._spec && el._spec.down && !E.locked) el._spec.down(); });
      var up = function (e) { el.classList.remove('dn'); if (el._spec && el._spec.up) el._spec.up(); };
      el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    });
    E.button = function (which, spec) { bindBtn(which === 2 ? b2 : b1, spec); };
    E.button(1, null); E.button(2, null);
    act.addEventListener('pointerdown', function (e) { e.preventDefault(); e.stopPropagation(); doAct(); });
    function doAct() { if (E.locked || !near) { if (!near && E.onEmptyAct && !E.locked) E.onEmptyAct(); return; } S.pop(); S.vibrate(10); var o = near; if (o.once) o.remove(); o.use(o); }

    /* ---------- dialogue ---------- */
    E.voices = cfg.voices || {};
    E.voiceFor = function (l) {
      var w = l.who || '';
      if (E.voices[w]) return E.voices[w];
      if (l.cls === 'ghost') return 'ghost';
      var wt = S.t(w);
      if (wt === S.P.her || w === '{her}' || wt.indexOf(S.P.her) === 0 && wt.indexOf("'s") < 0) return 'her';
      if (wt.indexOf(S.P.his) >= 0) return 'him';
      return w ? 'man' : 'narrator';
    };
    var dlg = $('dlg'), dWho = $('dWho'), dText = $('dText'), dCh = $('dCh'), queue = null, typing = null, dCb = null, dUnback = null;
    E.say = function (lines, cb) {
      if (!Array.isArray(lines)) lines = [lines];
      queue = lines.slice(); dCb = cb || null; E.locked = true; dlg.classList.add('on'); dCh.innerHTML = '';
      if (!dUnback) dUnback = S.pushBack(function () { dUnback = null; while (queue && queue.length) queue.shift(); endDlg(); });
      next();
    };
    function next() {
      if (!queue.length) { endDlg(); return; }
      var l = queue.shift(); if (typeof l === 'string') l = { text: l };
      if (l.fn) { l.fn(); if (!l.text) { next(); return; } }
      dWho.textContent = l.who ? S.t(l.who) : ''; dWho.style.display = l.who ? '' : 'none';
      dlg.className = 'on' + (l.cls ? ' ' + l.cls : '');
      var full = S.t(l.text), i = 0; dText.textContent = '';
      if (l.sfx) l.sfx();
      S.say(full, l.v || E.voiceFor(l));
      clearInterval(typing); typing = setInterval(function () { i += 2; dText.textContent = full.slice(0, i); if (i >= full.length) { clearInterval(typing); typing = null; } }, 28);
      dText._full = full;
    }
    function endDlg() {
      S.hush(); clearInterval(typing); typing = null; dlg.classList.remove('on'); E.locked = false; queue = null;
      if (dUnback) { var f = dUnback; dUnback = null; f(); }
      var cb = dCb; dCb = null; if (cb) cb();
    }
    dlg.addEventListener('click', function () {
      if (dCh.childNodes.length) return;
      if (typing) { clearInterval(typing); typing = null; dText.textContent = dText._full; return; }
      if (queue) next();
    });
    E.choose = function (who, text, opts, cb) {
      E.locked = true; dlg.className = 'on'; dWho.textContent = who ? S.t(who) : ''; dWho.style.display = who ? '' : 'none'; dText.textContent = S.t(text); queue = []; S.say(S.t(text), E.voiceFor({ who: who }));
      dCh.innerHTML = opts.map(function (o, i) { return '<button data-i="' + i + '">' + S.te(o) + '</button>'; }).join('');
      Array.prototype.forEach.call(dCh.querySelectorAll('button'), function (b) {
        b.addEventListener('click', function (e) { e.stopPropagation(); var i = +b.dataset.i; dCh.innerHTML = ''; dlg.classList.remove('on'); E.locked = false; queue = null; S.pop(); cb(i); });
      });
    };
    E.talking = function () { return dlg.classList.contains('on'); };

    /* ---------- panels (puzzles) ---------- */
    var panel = $('panel'), pUnback = null;
    E.panel = function (html, onClose) {
      panel.querySelector('.pin').innerHTML = html; panel.classList.add('open'); E.locked = true;
      pUnback = S.pushBack(function () { pUnback = null; panel.classList.remove('open'); E.locked = false; if (onClose) onClose(); });
      return panel.querySelector('.pin');
    };
    E.closePanel = function () { if (pUnback) window.kpBack(); };

    /* ---------- sound ---------- */
    var noiseBuf = null;
    function ac() { var c = S.audio(); if (c && !noiseBuf) { noiseBuf = c.createBuffer(1, c.sampleRate * 2, c.sampleRate); var d = noiseBuf.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } return c; }
    function noise(dur, vol, type, freq, q, attack) {
      var c = ac(); if (!c || S.paused) return;
      var s = c.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
      var f = c.createBiquadFilter(); f.type = type || 'lowpass'; f.frequency.value = freq || 800; f.Q.value = q || 0.7;
      var g = c.createGain(), t = c.currentTime; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + (attack || 0.02)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      s.connect(f); f.connect(g); g.connect(c.destination); s.start(t); s.stop(t + dur + 0.05);
    }
    E.sfx = {
      noise: noise,
      thunder: function () { noise(3.2, 0.5, 'lowpass', 260, 0.5, 0.05); setTimeout(function () { noise(2, 0.3, 'lowpass', 180); }, 300); },
      slam: function () { noise(0.5, 0.6, 'lowpass', 320); S.tone(55, 0.35, 'sine', 0.5); },
      whoosh: function () { noise(0.45, 0.25, 'bandpass', 900, 1.2, 0.12); },
      hit: function () { noise(0.18, 0.35, 'lowpass', 1200); S.tone(180, 0.12, 'triangle', 0.3); },
      zap: function () { S.tone(880, 0.08, 'square', 0.12); S.tone(1320, 0.1, 'sine', 0.15, 0.05); },
      thud: function () { S.tone(70, 0.25, 'sine', 0.55); },
      heart: function () { S.tone(60, 0.12, 'sine', 0.6); S.tone(55, 0.14, 'sine', 0.5, 0.18); },
      whisper: function () { noise(1.4, 0.07, 'bandpass', 2600, 4, 0.4); setTimeout(function () { noise(1.0, 0.05, 'bandpass', 3100, 5, 0.3); }, 500); },
      creak: function () { var c = ac(); if (!c) return; var o = c.createOscillator(), g = c.createGain(), t = c.currentTime; o.type = 'sawtooth'; o.frequency.setValueAtTime(180, t); o.frequency.linearRampToValueAtTime(120, t + 0.8); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.05, t + 0.1); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9); var f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 600; f.Q.value = 6; o.connect(f); f.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 1); },
      loop: function (type, freq, vol) {
        var c = ac(); if (!c) return function () {};
        var s = c.createBufferSource(); s.buffer = noiseBuf; s.loop = true; var f = c.createBiquadFilter(); f.type = type; f.frequency.value = freq; var g = c.createGain(); g.gain.value = 0.0001;
        s.connect(f); f.connect(g); g.connect(c.destination); s.start(); g.gain.exponentialRampToValueAtTime(vol, c.currentTime + 2);
        return function () { try { g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 1); s.stop(c.currentTime + 1.1); } catch (e) {} };
      },
      drone: function (f0, vol) {
        var c = ac(); if (!c) return function () {};
        var g = c.createGain(); g.gain.value = 0.0001; g.connect(c.destination); var os = [];
        [f0, f0 * 1.007, f0 * 1.5].forEach(function (f) { var o = c.createOscillator(); o.type = 'sine'; o.frequency.value = f; o.connect(g); o.start(); os.push(o); });
        g.gain.exponentialRampToValueAtTime(vol, c.currentTime + 3);
        return function () { try { g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 1.5); os.forEach(function (o) { o.stop(c.currentTime + 1.6); }); } catch (e) {} };
      }
    };
    var loops = [];
    E.ambient = function (stopper) { loops.push(stopper); return stopper; };

    /* ---------- input ---------- */
    var joy = { id: null, x: 0, y: 0, el: $('joy'), knob: $('knob') }, keys = {};
    function joyMove(e) {
      var r = joy.el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, R = r.width / 2;
      var dx = e.clientX - cx, dy = e.clientY - cy, d = Math.hypot(dx, dy); if (d > R) { dx *= R / d; dy *= R / d; }
      joy.x = dx / R; joy.y = dy / R; joy.knob.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
    }
    joy.el.addEventListener('pointerdown', function (e) { e.preventDefault(); e.stopPropagation(); joy.id = e.pointerId; joy.el.setPointerCapture && joy.el.setPointerCapture(e.pointerId); joyMove(e); });
    joy.el.addEventListener('pointermove', function (e) { if (e.pointerId === joy.id) joyMove(e); });
    function joyEnd(e) { if (e.pointerId !== joy.id) return; joy.id = null; joy.x = joy.y = 0; joy.knob.style.transform = ''; }
    joy.el.addEventListener('pointerup', joyEnd); joy.el.addEventListener('pointercancel', joyEnd);
    var cam = { yaw: Math.PI, pitch: cfg.pitch != null ? cfg.pitch : 0.32, dist: cfg.camDist || 4.6, h: cfg.camH || 1.45, auto: cfg.autoCam || 0 }, drag = null, snapCam = true, camPos = new T.Vector3();
    E.cam = cam;
    cv.addEventListener('pointerdown', function (e) { if (drag) return; drag = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), m: 0 }; cv.setPointerCapture && cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return; var dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY; drag.m += Math.abs(dx) + Math.abs(dy);
      cam.yaw -= dx * 0.0075; cam.pitch = S.clamp(cam.pitch + dy * 0.005, -0.25, 1.25); drag.lastMove = performance.now();
    });
    function dragEnd(e) { if (drag && e.pointerId === drag.id) { if (drag.m < 10 && E.onTap) E.onTap(e.clientX, e.clientY); drag = null; } }
    cv.addEventListener('pointerup', dragEnd); cv.addEventListener('pointercancel', dragEnd);
    window.addEventListener('keydown', function (e) { keys[e.key.toLowerCase()] = true; if (e.key === 'e' || e.key === 'Enter') { if (E.talking() && !dCh.childNodes.length) dlg.click(); else doAct(); } if (e.key === ' ' && b1._spec && b1._spec.down) b1._spec.down(); if (e.key === 'q' && b2._spec && b2._spec.down) b2._spec.down(); });
    window.addEventListener('keyup', function (e) { keys[e.key.toLowerCase()] = false; if (e.key === ' ' && b1._spec && b1._spec.up) b1._spec.up(); if (e.key === 'q' && b2._spec && b2._spec.up) b2._spec.up(); });
    E.input = function () {
      var x = joy.x, y = joy.y;
      if (keys.a || keys.arrowleft) x = -1; if (keys.d || keys.arrowright) x = 1; if (keys.w || keys.arrowup) y = -1; if (keys.s || keys.arrowdown) y = 1;
      var m = Math.hypot(x, y); if (m > 1) { x /= m; y /= m; } if (m < 0.08) { x = y = 0; }
      return { x: x, y: y };
    };
    E.camDir = function () { return new T.Vector3(-Math.sin(cam.yaw), 0, -Math.cos(cam.yaw)); };

    /* ---------- physics ---------- */
    var tmp = new T.Vector3();
    E.jump = function (v) { if (pl.onGround && !E.locked) { pl.vel.y = v || 6.2; pl.onGround = false; return true; } return false; };
    E.collide = function (prevY) {
      pl.onGround = false; pl.wall = null;
      var gy = E.groundY(pl.pos.x, pl.pos.z);
      for (var i = 0; i < E.colliders.length; i++) {
        var b = E.colliders[i]; if (!b.on) continue;
        if (pl.pos.x + pl.r <= b.x0 || pl.pos.x - pl.r >= b.x1 || pl.pos.z + pl.r <= b.z0 || pl.pos.z - pl.r >= b.z1) continue;
        var feet = pl.pos.y, head = feet + pl.h;
        if (head <= b.y0 || feet >= b.y1 + 0.001) {
          if (feet >= b.y1 - 0.001 && b.y1 > gy) gy = Math.max(gy, b.y1); // standing above it
          continue;
        }
        if (prevY >= b.y1 - 0.5 && pl.vel.y <= 0.5) { if (b.y1 > gy) gy = b.y1; pl.pos.y = Math.max(pl.pos.y, b.y1); continue; }
        if (pl.vel.y > 0 && prevY + pl.h <= b.y0 + 0.05) { pl.pos.y = b.y0 - pl.h; pl.vel.y = 0; continue; }
        var ox1 = pl.pos.x + pl.r - b.x0, ox2 = b.x1 - (pl.pos.x - pl.r), oz1 = pl.pos.z + pl.r - b.z0, oz2 = b.z1 - (pl.pos.z - pl.r);
        var ox = Math.min(ox1, ox2), oz = Math.min(oz1, oz2);
        if (ox < oz) { pl.pos.x += ox1 < ox2 ? -ox1 : ox2; pl.vel.x = 0; pl.wall = { b: b, n: new T.Vector3(ox1 < ox2 ? -1 : 1, 0, 0) }; }
        else { pl.pos.z += oz1 < oz2 ? -oz1 : oz2; pl.vel.z = 0; pl.wall = { b: b, n: new T.Vector3(0, 0, oz1 < oz2 ? -1 : 1) }; }
      }
      if (pl.pos.y <= gy + 0.001) { if (pl.vel.y <= 0) { pl.pos.y = gy; pl.vel.y = 0; pl.onGround = true; } }
      else if (pl.pos.y - gy < 0.06 && pl.vel.y <= 0) { pl.pos.y = gy; pl.vel.y = 0; pl.onGround = true; }
      pl.floor = gy;
    };
    var guideBtn = $('guideBtn'), arrow = $('arrow'), auto = null;
    E.target = null;
    function stopAuto() { auto = null; guideBtn.classList.remove('on'); }
    E.stopAuto = stopAuto;
    guideBtn.addEventListener('pointerdown', function (e) {
      e.preventDefault(); e.stopPropagation(); if (E.locked) return;
      if (auto) { stopAuto(); return; }
      var t = E.target && E.target(); if (!t) { E.toast('Nothing to find right now'); return; }
      auto = { last: pl.pos.clone(), t: 0, stuck: 0, side: 0, sideT: 0 }; guideBtn.classList.add('on'); S.pop(); S.vibrate(10);
    });
    /* Kizuna-style minimap: walls around you, turned with the camera, gold dot = where to go next */
    var mm = document.createElement('canvas'), mmx = mm.getContext('2d'), mmT = 0, MR = 18; mm.width = mm.height = 220;
    mm.style.cssText = 'position:fixed;z-index:12;left:12px;top:calc(var(--sat,0px) + 62px);width:110px;height:110px;border-radius:50%;background:rgba(10,8,20,.55);border:2px solid rgba(255,255,255,.25);box-shadow:0 6px 18px rgba(0,0,0,.45);pointer-events:none;opacity:0;transition:opacity .4s';
    document.body.appendChild(mm);
    function minimap(dt) {
      mmT += dt; if (mmT < 0.08) return; mmT = 0;
      mm.style.opacity = E.started && !E.done && !E.locked ? 1 : 0.35;
      var x = mmx, W = 220, k = W / 2 / MR, yaw = cam.yaw + Math.PI, c = Math.cos(yaw), sn = Math.sin(yaw);
      function pt(px, pz) { var dx = px - pl.pos.x, dz = pz - pl.pos.z; return [W / 2 - (dx * c - dz * sn) * k, W / 2 - (dx * sn + dz * c) * k]; }
      x.clearRect(0, 0, W, W); x.save(); x.beginPath(); x.arc(W / 2, W / 2, W / 2 - 2, 0, 7); x.clip();
      x.fillStyle = 'rgba(230,220,255,.55)';
      E.colliders.forEach(function (b) { if (!b.on || b.y0 > 1.6 || b.y1 < 0.3) return; if (b.x1 < pl.pos.x - MR * 1.5 || b.x0 > pl.pos.x + MR * 1.5 || b.z1 < pl.pos.z - MR * 1.5 || b.z0 > pl.pos.z + MR * 1.5) return;
        var a = pt(b.x0, b.z0), b2 = pt(b.x1, b.z0), c2 = pt(b.x1, b.z1), d = pt(b.x0, b.z1); x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b2[0], b2[1]); x.lineTo(c2[0], c2[1]); x.lineTo(d[0], d[1]); x.fill(); });
      var t = E.target && E.target();
      if (t) { var g = pt(t.x, t.z), gx = g[0] - W / 2, gy = g[1] - W / 2, gl = Math.hypot(gx, gy), lim = W / 2 - 14; if (gl > lim) { g = [W / 2 + gx / gl * lim, W / 2 + gy / gl * lim]; }
        x.fillStyle = '#ffd35a'; x.shadowColor = '#ffd35a'; x.shadowBlur = 14; x.beginPath(); x.arc(g[0], g[1], 9 + Math.sin(E.time * 6) * 2, 0, 7); x.fill(); x.shadowBlur = 0; }
      x.restore();
      x.fillStyle = '#ff7aa8'; x.beginPath(); x.moveTo(W / 2, W / 2 - 14); x.lineTo(W / 2 + 10, W / 2 + 10); x.lineTo(W / 2, W / 2 + 4); x.lineTo(W / 2 - 10, W / 2 + 10); x.closePath(); x.fill();
    }
    E.minimap = minimap;
    function arrowUpdate() {
      var t = E.started && !E.done && E.target && E.target();
      guideBtn.style.display = t ? '' : 'none';
      if (!t) { arrow.style.opacity = 0; return; }
      var dx = t.x - pl.pos.x, dz = t.z - pl.pos.z, d = Math.hypot(dx, dz);
      var rel = Math.atan2(dx, dz) - (cam.yaw + Math.PI);
      arrow.style.opacity = d < 2.2 || E.locked ? 0 : 1; arrow.firstChild.style.transform = 'rotate(' + (-rel) + 'rad)';
      arrow.lastChild.textContent = Math.round(d) + ' m';
    }
    function movePlayer(dt) {
      var inp = E.locked ? { x: 0, y: 0 } : E.input();
      var fwd = E.camDir(), right = new T.Vector3(-fwd.z, 0, fwd.x);
      var dir = tmp.set(0, 0, 0).addScaledVector(fwd, -inp.y).addScaledVector(right, inp.x);
      if (auto && !E.locked) {
        if (Math.hypot(inp.x, inp.y) > 0.2) stopAuto();
        else {
          var tg = E.target && E.target();
          if (!tg) stopAuto();
          else {
            var dx = tg.x - pl.pos.x, dz = tg.z - pl.pos.z, dd = Math.hypot(dx, dz);
            if (dd < (cfg.arrive || 1.5) && !tg.wp) { stopAuto(); E.toast('Here ✨', 1200); }
            else {
              var ang = Math.atan2(dx, dz) + (auto.side || 0); dir.set(Math.sin(ang), 0, Math.cos(ang));
              var wy = ang + Math.PI, dy2 = wy - cam.yaw; while (dy2 > Math.PI) dy2 -= 2 * Math.PI; while (dy2 < -Math.PI) dy2 += 2 * Math.PI; cam.yaw += dy2 * Math.min(1, dt * 2.5);
              auto.t += dt; if (auto.sideT > 0) { auto.sideT -= dt; if (auto.sideT <= 0) auto.side = 0; }
              if (auto.t > 0.9) { if (pl.pos.distanceTo(auto.last) < 0.35) { auto.stuck++; auto.side = (auto.stuck % 2 ? 1 : -1) * 1.2; auto.sideT = 0.9; if (auto.stuck > 5) { stopAuto(); E.toast('Something is in the way. Walk around it.'); } } else auto.stuck = 0; auto.last.copy(pl.pos); auto.t = 0; }
            }
          }
        }
      }
      var mag = Math.min(1, dir.length()); pl.inputMag = mag; pl.inputDir = dir.clone().normalize();
      var prevY = pl.pos.y;
      if (pl.mover && pl.mover(dt, dir, mag) !== false) { /* custom movement (swinging etc) */ }
      else {
        var sp = pl.speed * (pl.boost || 1), acc = pl.onGround ? 14 : (cfg.airControl || 4);
        pl.vel.x += (dir.x * sp - pl.vel.x) * Math.min(1, acc * dt); pl.vel.z += (dir.z * sp - pl.vel.z) * Math.min(1, acc * dt);
        pl.vel.y -= (cfg.gravity || 18) * dt;
        pl.pos.addScaledVector(pl.vel, dt);
      }
      E.collide(prevY);
      if (cfg.bounds) { var bd = cfg.bounds; pl.pos.x = S.clamp(pl.pos.x, bd[0], bd[2]); pl.pos.z = S.clamp(pl.pos.z, bd[1], bd[3]); }
      var hs = Math.hypot(pl.vel.x, pl.vel.z);
      if (hs > 0.3 && !pl.faceLock) { var ty = Math.atan2(pl.vel.x, pl.vel.z), dy = ty - pl.yaw; while (dy > Math.PI) dy -= 2 * Math.PI; while (dy < -Math.PI) dy += 2 * Math.PI; pl.yaw += dy * Math.min(1, dt * 12); }
      pl.g.position.copy(pl.pos); pl.g.rotation.y = pl.yaw;
      E.animate(pl.g, dt, hs, !pl.onGround, pl.pose);
      if (pl.inv > 0) pl.inv -= dt;
      if (cam.auto && hs > 2 && (!drag || performance.now() - (drag.lastMove || 0) > 400)) {
        var want = pl.yaw + Math.PI, d2 = want - cam.yaw; while (d2 > Math.PI) d2 -= 2 * Math.PI; while (d2 < -Math.PI) d2 += 2 * Math.PI;
        cam.yaw += d2 * Math.min(1, dt * cam.auto * Math.min(1, hs / 10));
      }
    }
    function rayBox(o, d, b, maxT) {
      var t0 = 0, t1 = maxT, ax = ['x', 'y', 'z'], lo = [b.x0, b.y0, b.z0], hi = [b.x1, b.y1, b.z1];
      for (var k = 0; k < 3; k++) {
        var oo = o[ax[k]], dd = d[ax[k]];
        if (Math.abs(dd) < 1e-6) { if (oo < lo[k] || oo > hi[k]) return -1; continue; }
        var ta = (lo[k] - oo) / dd, tb = (hi[k] - oo) / dd; if (ta > tb) { var s = ta; ta = tb; tb = s; }
        if (ta > t0) t0 = ta; if (tb < t1) t1 = tb; if (t0 > t1) return -1;
      }
      return t0;
    }
    E.rayBox = rayBox;
    var tgt = new T.Vector3(), want = new T.Vector3(), dirv = new T.Vector3(), look = new T.Vector3();
    function camUpdate(dt) {
      tgt.copy(pl.pos); tgt.y += cam.h;
      if (E.camOverride) { E.camOverride(camera, dt); return; }
      var cp = Math.cos(cam.pitch);
      dirv.set(Math.sin(cam.yaw) * cp, Math.sin(cam.pitch), Math.cos(cam.yaw) * cp);
      var dist = cam.dist;
      for (var i = 0; i < E.colliders.length; i++) { var b = E.colliders[i]; if (!b.on || !b.cam) continue; var t = rayBox(tgt, dirv, b, dist); if (t > 0.05 && t < dist) dist = t; }
      dist = Math.max(0.6, dist - 0.25);
      var sh = (cfg.shoulder != null ? cfg.shoulder : 0.32) * Math.min(1, dist / 2.5), rx = Math.cos(cam.yaw), rz = -Math.sin(cam.yaw);
      want.copy(tgt).addScaledVector(dirv, dist); want.x += rx * sh; want.z += rz * sh;
      look.set(tgt.x + rx * sh, tgt.y + (cfg.lookUp != null ? cfg.lookUp : 0.45), tgt.z + rz * sh);
      pl.g.visible = dist > 1.25 && !(pl.inv > 0 && Math.floor(pl.inv * 12) % 2);
      var floor = E.groundY(want.x, want.z) + 0.3; if (want.y < floor) want.y = floor; if (cfg.camMaxY != null && want.y > cfg.camMaxY) want.y = cfg.camMaxY;
      if (snapCam) { camPos.copy(want); snapCam = false; } else camPos.lerp(want, Math.min(1, dt * 12));
      camera.position.copy(camPos); camera.lookAt(look);
    }

    /* ---------- intro & ending ---------- */
    E.intro = function (o, cb) {
      var el = $('intro'); el.querySelector('h1').textContent = S.t(o.title); el.querySelector('.sub').textContent = S.t(o.sub || '');
      el.querySelector('.story').innerHTML = (o.text || []).map(function (p) { return '<p>' + S.te(p) + '</p>'; }).join('');
      var cont = el.querySelector('[data-a=cont]'), fresh = el.querySelector('[data-a=new]');
      var has = !!E.flags.ch; cont.style.display = has ? '' : 'none'; fresh.textContent = has ? 'Start over' : (o.begin || 'Begin');
      el.classList.add('open');
      function go(isNew) { el.classList.remove('open'); S.audio(); S.chime(0, 4, 0.08); if (isNew) { E.reset(); E.items = {}; drawInv(); } cb(isNew); }
      cont.onclick = function () { go(false); }; fresh.onclick = function () { go(true); };
    };
    E.end = function (o) {
      E.done = true; E.locked = true;
      var d = S.load('mfh_adv_done', {}); d[cfg.id] = 1; S.save('mfh_adv_done', d);
      E.flags.finished = 1; E.save();
      var el = $('ending');
      el.querySelector('h2').textContent = S.t(o.title);
      el.querySelector('.epi').innerHTML = (o.story || []).map(function (p) { return '<p>' + S.te(p) + '</p>'; }).join('');
      el.querySelector('.quote').textContent = S.t(o.line);
      var warm = window.KP ? (KP.partner || KP.family) : true;
      el.querySelector('.flirt').textContent = warm ? WORDS.ending() : '';
      el.querySelector('.sign').textContent = warm && (!window.KP || KP.named) ? '— ' + S.P.his : '';
      setTimeout(function () { el.classList.add('open'); el.querySelector('.paper').scrollTop = 0; S.chime(0, 8, 0.11); S.vibrate(90); }, o.delay || 400);
      el.querySelector('[data-a=again]').onclick = function () { E.reset(); location.reload(); };
      el.querySelector('[data-a=back]').onclick = function () { location.href = '../home.html'; };
    };

    /* ---------- loop ---------- */
    var last = 0;
    function frame(tm) {
      requestAnimationFrame(frame);
      if (S.paused) { last = 0; return; }
      var dt = last ? Math.min((tm - last) / 1000, 0.05) : 0.016; last = tm; E.time += dt; fps.tick(dt);
      if (E.started) movePlayer(dt);
      near = (E.started && !E.locked) ? findNear() : null;
      act.classList.toggle('on', !!near); if (near) act.querySelector('small').textContent = near.label;
      arrowUpdate(); minimap(dt);
      for (var i = 0; i < E.updates.length; i++) E.updates[i](dt, E.time);
      var cur = E.anims; E.anims = []; var keep = cur.filter(function (f) { return f(dt, E.time) !== false; }); E.anims = keep.concat(E.anims);
      camUpdate(dt);
      renderer.render(scene, camera);
    }
    E.update = function (f) { E.updates.push(f); };
    E.anim = function (f) { E.anims.push(f); };
    E.start = function () { E.started = true; };
    E.wait = function (s, f) { var t = 0; E.anim(function (dt) { t += dt; if (t >= s) { f(); return false; } return true; }); };
    E.tween = function (dur, f, done) { var t = 0; E.anim(function (dt) { t = Math.min(dur, t + dt); f(S.ease(t / dur), t / dur); if (t >= dur) { if (done) done(); return false; } return true; }); };
    window.addEventListener('resize', resize);
    S.homeButton().addEventListener('click', function () { if (!window.kpBack()) location.href = '../home.html'; });
    S.onBackFallback = function () { location.href = '../home.html'; return true; };
    E.music = function (k, v) { S.music(k, v); };
    window.addEventListener('pagehide', function () { E.save(); S.music(null); S.hush(); loops.forEach(function (f) { f(); }); });
    resize(); requestAnimationFrame(frame);
    window.__adv = E;
    return E;
  }

  /* little shared props */
  function textPlane(lines, o) {
    o = o || {};
    var c = document.createElement('canvas'), w = o.w || 512, h = o.h || 384; c.width = w; c.height = h; var g = c.getContext('2d');
    g.fillStyle = o.bg || '#f4ead2'; g.fillRect(0, 0, w, h);
    if (o.draw) o.draw(g, w, h);
    g.fillStyle = o.color || '#3a2a20'; g.textAlign = 'center'; g.textBaseline = 'middle';
    var fs = o.size || 44; g.font = (o.weight || 600) + ' ' + fs + 'px ' + (o.font || 'Caveat, cursive');
    lines.forEach(function (l, i) { g.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * fs * 1.2); });
    var t = new T.CanvasTexture(c); t.anisotropy = 2; return t;
  }

  return { create: create, textPlane: textPlane };
})();
