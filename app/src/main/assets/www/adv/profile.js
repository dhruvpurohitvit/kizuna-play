/* Mom's profile: her name, what you call her, your name, son or daughter, palette, flower, animals and vibe.
   Comes from gift.js (a finished gift app) or from the setup screen (the maker app). Sets the colours and fonts every page uses. */
(function () {
  var S = (window.S = window.S || {});

  S.PALETTES = {
    sage:       { name: 'Sage & Blush',       main: '#5c7155', accent: '#f6c1cb', light: '#fbf4ef', ink: '#2c3829', pop: '#e0607e' },
    lavender:   { name: 'Lavender & Butter',  main: '#685892', accent: '#ffe08a', light: '#fbf7ff', ink: '#2c2540', pop: '#ff7aa8' },
    rose:       { name: 'Dusty Rose & Mauve', main: '#8a5266', accent: '#ffd3de', light: '#fff5f7', ink: '#3a2129', pop: '#ff5f8f' },
    cherry:     { name: 'Cherry & Pink',      main: '#841c3b', accent: '#ffb8c9', light: '#fff3f6', ink: '#3b0d1a', pop: '#ff5c8a' },
    midnight:   { name: 'Midnight & Gold',    main: '#22304f', accent: '#ecc66d', light: '#fbf6ea', ink: '#1a2035', pop: '#ff8fab' },
    ocean:      { name: 'Ocean & Peach',      main: '#2b6775', accent: '#ffc9a6', light: '#f2fafa', ink: '#163640', pop: '#ff8a7a' },
    terracotta: { name: 'Terracotta & Cream', main: '#9c5036', accent: '#f8dab6', light: '#fff7ee', ink: '#3a2018', pop: '#ff8f7a' },
    olive:      { name: 'Olive & Sunflower',  main: '#5f6a2c', accent: '#ffd23c', light: '#fff8dc', ink: '#33371a', pop: '#ff6f96' },
    navy:       { name: 'Navy & Sky',         main: '#1f3a5f', accent: '#9fd3ff', light: '#f2f7fc', ink: '#12223a', pop: '#ffb347' },
    forest:     { name: 'Forest & Brass',     main: '#2f5141', accent: '#e0b65a', light: '#f6f4ea', ink: '#18291f', pop: '#e07a4f' },
    charcoal:   { name: 'Charcoal & Amber',   main: '#34363d', accent: '#ffb54a', light: '#f6f3ee', ink: '#1c1d21', pop: '#4fc3c8' }
  };
  /* The two "always beautiful" pairs used when she isn't sure. */
  S.SURPRISE_PALETTES = ['sage', 'lavender'];

  S.FLOWERS = {
    sunflower: { name: 'Sunflower', emoji: '🌻', petal: '#ffcf2e', center: '#5a3a12' },
    rose:      { name: 'Rose',      emoji: '🌹', petal: '#e0335f', center: '#a8123e' },
    tulip:     { name: 'Tulip',     emoji: '🌷', petal: '#ff7aa2', center: '#ffd84a' },
    cherry:    { name: 'Cherry blossom', emoji: '🌸', petal: '#ffc4d6', center: '#ff7090' },
    lavender:  { name: 'Lavender',  emoji: '💜', petal: '#a58ad8', center: '#6e55a8' },
    daisy:     { name: 'Daisy',     emoji: '🌼', petal: '#ffffff', center: '#ffc928' },
    lotus:     { name: 'Lotus',     emoji: '🪷', petal: '#ffb0cc', center: '#ffd84a' },
    peony:     { name: 'Peony',     emoji: '🌺', petal: '#ff9ab8', center: '#ffd0dc' }
  };

  /* Animals the 3D scenes can build (SM.A / SM.S in models.js). */
  S.ANIMALS = {
    capybara: { name: 'Capybara', emoji: '🦫', kind: 'A' },
    redpanda: { name: 'Red panda', emoji: '🦊', kind: 'A' },
    panda:    { name: 'Panda',    emoji: '🐼', kind: 'A' },
    rabbit:   { name: 'Bunny',    emoji: '🐰', kind: 'A' },
    penguin:  { name: 'Penguin',  emoji: '🐧', kind: 'A' },
    koala:    { name: 'Koala',    emoji: '🐨', kind: 'A' },
    raccoon:  { name: 'Raccoon',  emoji: '🦝', kind: 'A' },
    hedgehog: { name: 'Hedgehog', emoji: '🦔', kind: 'A' },
    otter:    { name: 'Otter',    emoji: '🦦', kind: 'S' },
    elephant: { name: 'Elephant', emoji: '🐘', kind: 'A' },
    giraffe:  { name: 'Giraffe',  emoji: '🦒', kind: 'A' },
    flamingo: { name: 'Flamingo', emoji: '🦩', kind: 'A' },
    dolphin:  { name: 'Dolphin',  emoji: '🐬', kind: 'S' },
    turtle:   { name: 'Turtle',   emoji: '🐢', kind: 'S' },
    tiger:    { name: 'Tiger',    emoji: '🐯', kind: 'A' },
    lion:     { name: 'Lion',     emoji: '🦁', kind: 'A' }
  };

  S.VIBES = {
    cute:    { name: 'Soft & cute',      serif: '"Young Serif",Georgia,serif', hand: '"Caveat","Figtree",cursive', handScale: 1 },
    elegant: { name: 'Elegant & dreamy', serif: '"Playfair Display",Georgia,serif', hand: '"Dancing Script","Caveat",cursive', handScale: 0.9 },
    playful: { name: 'Bubbly & playful', serif: '"Fredoka","Young Serif",sans-serif', hand: '"Caveat","Figtree",cursive', handScale: 1 }
  };

  S.WHISPERS = {
    love: { name: 'I love you', emoji: '❤️' },
    like: { name: 'Thank you', emoji: '🙏' },
    beautiful: { name: '"Mom" in every language', emoji: '🌍' }
  };
  /* Who the gift is for. g = their gender, old = older than the giver, pack = which set of words they get. */
  S.RELS = {
    mom:       { name: 'Mom',            emoji: '👩', g: 'f', old: 1, pack: 'mom', word: 'mom',    calls: ['Mom', 'Mum', 'Maa', 'Mummy', 'Mama', 'Amma', 'Ammi', 'Aai'] },
    dad:       { name: 'Dad',            emoji: '👨', g: 'm', old: 1, pack: 'dad', word: 'dad',    calls: ['Dad', 'Papa', 'Daddy', 'Pappa', 'Baba', 'Abba', 'Appa', 'Abbu'] },
    bigbro:    { name: 'Big brother',    emoji: '🧔', g: 'm', old: 1, pack: 'big', word: 'brother', calls: ['Bhaiya', 'Bro', 'Bhai', 'Dada', 'Anna', 'Chettan', 'Big bro'] },
    bigsis:    { name: 'Big sister',     emoji: '👩‍🦱', g: 'f', old: 1, pack: 'big', word: 'sister',  calls: ['Didi', 'Sis', 'Di', 'Akka', 'Tai', 'Baaji', 'Chechi', 'Big sis'] },
    littlebro: { name: 'Little brother', emoji: '👦', g: 'm', old: 0, pack: 'little', word: 'brother', calls: ['Bro', 'Chotu', 'Buddy', 'Kiddo', 'Bhai', 'Champ', 'Little bro'] },
    anybro:    { name: 'Brother', emoji: '🧔', g: 'm', old: 0, any: 1, pack: 'big', word: 'brother', calls: ['Bro'] },
    anysis:    { name: 'Sister', emoji: '👩‍🦱', g: 'f', old: 0, any: 1, pack: 'big', word: 'sister', calls: ['Sis'] },
    kpf:       { name: 'Friend', emoji: '🙂', g: 'f', old: 0, pack: 'little', word: 'friend', calls: ['you'] },
    kpm:       { name: 'Friend', emoji: '🙂', g: 'm', old: 0, pack: 'little', word: 'friend', calls: ['you'] },
    littlesis: { name: 'Little sister',  emoji: '👧', g: 'f', old: 0, pack: 'little', word: 'sister',  calls: ['Sis', 'Chotki', 'Kiddo', 'Princess', 'Gudiya', 'Behna', 'Little sis'] }
  };
  S.CALLS = S.RELS.mom.calls;

  S.DEFAULT_PROFILE = { v: 1, rel: 'mom', me: 'boy', her: 'Mom', his: 'Me', nick: '', palette: 'sage', flower: 'sunflower', animals: ['capybara', 'redpanda'], vibe: 'cute', whisper: 'love' };

  /* Web version (iPhone): her copy is just a link, index.html?for=<her answers>. The answers are kept on her phone,
     and every page keeps them in its address so "Add to Home Screen" works from any page. */
  S.webB64 = { enc: function (o) { return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); },
    dec: function (s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return JSON.parse(decodeURIComponent(escape(atob(s)))); } };
  if (!window.LoveNative && !(window.GIFT && window.GIFT.her)) {
    try {
      var q = new URLSearchParams(location.search), f = q.get('for');
      if (q.get('maker') === '1') localStorage.removeItem('mfh_gift_web');
      else if (f) { var g = S.webB64.dec(f); if (g && g.her) { localStorage.setItem('mfh_gift_web', JSON.stringify(g)); localStorage.setItem('mfh_gift_code', f); } }
      var kept = localStorage.getItem('mfh_gift_web');
      if (kept) {
        window.GIFT = JSON.parse(kept);
        var code = localStorage.getItem('mfh_gift_code');
        if (code && !q.get('for')) { q.set('for', code); history.replaceState(null, '', location.pathname + '?' + q.toString() + location.hash); }
      }
    } catch (e) {}
  }
  S.isGift = !!(window.GIFT && window.GIFT.her);
  S.isWeb = !window.LoveNative;
  /* name under the Home Screen icon */
  try { var am = document.createElement('meta'); am.name = 'apple-mobile-web-app-title'; am.content = S.isGift ? window.GIFT.her + ' 💛' : 'Made For Family'; document.head.appendChild(am); } catch (e) {}
  S.canMakeGifts = !S.isGift && !!(window.LoveNative && window.LoveNative.canMakeGifts && window.LoveNative.canMakeGifts());

  function readProfile() {
    if (S.isGift) return window.GIFT;
    try { var v = localStorage.getItem('mfh_profile'); if (v) return JSON.parse(v); } catch (e) {}
    return null;
  }
  var raw = readProfile();
  S.hasProfile = !!raw;
  var P = {}, d = S.DEFAULT_PROFILE, k;
  for (k in d) P[k] = d[k];
  if (raw) for (k in raw) if (raw[k] != null && raw[k] !== '') P[k] = raw[k];
  if (!S.PALETTES[P.palette]) P.palette = 'sage';
  if (!S.FLOWERS[P.flower]) P.flower = 'sunflower';
  if (!S.VIBES[P.vibe]) P.vibe = 'cute';
  if (!S.WHISPERS[P.whisper]) P.whisper = 'love';
  if (!P.animals || !P.animals.length) P.animals = d.animals.slice();
  P.animals = P.animals.filter(function (a) { return S.ANIMALS[a]; }).slice(0, 2); if (!P.animals.length) P.animals = d.animals.slice();
  if (P.animals.length < 2) P.animals.push(P.animals[0] === 'capybara' ? 'redpanda' : 'capybara');
  if (!S.RELS[P.rel]) P.rel = 'mom';
  if (P.me !== 'girl') P.me = 'boy';
  var R = S.RELS[P.rel]; S.R = R;
  P.nick = P.nick || R.calls[0];
  /* what the giver is to them: son, daughter, little brother, big sister... */
  P.kid = R.pack === 'mom' || R.pack === 'dad' ? (P.me === 'girl' ? 'daughter' : 'son') : (R.any ? '' : R.old ? 'little ' : 'big ') + (P.me === 'girl' ? 'sister' : 'brother');
  P.relWord = R.word; P.pack = R.pack;
  S.P = P;

  S.saveProfile = function (p) { try { localStorage.setItem('mfh_profile', JSON.stringify(p)); } catch (e) {} };

  /* Fill {her}, {his}, {nick}, {flower}, {animal}, {animal2} in any text. */
  S.t = function (s) {
    if (s == null) return '';
    if (window.KP && KP.fix) s = KP.fix(String(s));
    return String(s).replace(/\{(her|his|nick|kid|Kid|rel|Rel|flower|flowers|animal|animal2|animals|he|him|He|they|They|them|their)\}/g, function (m, key) {
      switch (key) {
        case 'her': return P.her;
        case 'his': return P.his;
        case 'nick': return P.nick;
        case 'kid': return P.kid;
        case 'Kid': return P.kid.charAt(0).toUpperCase() + P.kid.slice(1);
        case 'rel': return P.relWord;
        case 'Rel': return P.relWord.charAt(0).toUpperCase() + P.relWord.slice(1);
        case 'he': return P.me === 'boy' ? 'he' : 'she';
        case 'He': return P.me === 'boy' ? 'He' : 'She';
        case 'him': return P.me === 'boy' ? 'him' : 'her';
        case 'they': return R.g === 'm' ? 'he' : 'she';
        case 'They': return R.g === 'm' ? 'He' : 'She';
        case 'them': return R.g === 'm' ? 'him' : 'her';
        case 'their': return R.g === 'm' ? 'his' : 'her';
        case 'flower': return S.FLOWERS[P.flower].name.toLowerCase();
        case 'flowers': return S.FLOWERS[P.flower].name.toLowerCase() + 's';
        case 'animal': return S.ANIMALS[P.animals[0]].name.toLowerCase();
        case 'animal2': return S.ANIMALS[P.animals[1]].name.toLowerCase();
        case 'animals': return S.ANIMALS[P.animals[0]].name.toLowerCase() + 's';
      }
      return m;
    });
  };
  S.esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  S.te = function (s) { return S.esc(S.t(s)); };

  /* ---- colours ---- */
  function hex2rgb(h) { h = h.replace('#', ''); return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)]; }
  function rgb2hex(c) { return '#' + c.map(function (x) { x = Math.max(0, Math.min(255, Math.round(x))); return (x < 16 ? '0' : '') + x.toString(16); }).join(''); }
  function mix(a, b, t) { var x = hex2rgb(a), y = hex2rgb(b); return rgb2hex([x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t]); }
  S.mix = mix; S.hex2rgb = hex2rgb;

  S.applyPalette = function (key, vibeKey) {
    var p = S.PALETTES[key] || S.PALETTES.sage;
    var C = {
      olive: p.main, olive2: mix(p.main, '#000000', 0.2), olive3: mix(p.main, '#000000', 0.35), olive4: mix(p.main, '#000000', 0.55),
      olive5: mix(p.main, p.light, 0.06), muted: mix(p.main, p.light, 0.32),
      yellow: p.accent, gold: mix(p.accent, '#000000', 0.1), goldDark: mix(p.accent, '#000000', 0.3),
      yellowLight: mix(p.accent, '#ffffff', 0.35), yellowPale: mix(p.accent, '#ffffff', 0.65),
      cream: p.light, paper: mix(p.light, p.accent, 0.22), paper2: mix(p.light, p.main, 0.3), paperLight: mix(p.light, '#ffffff', 0.5),
      ink: p.ink, pink: p.pop, pink2: mix(p.pop, '#000000', 0.06), rose: mix(p.pop, '#000000', 0.15),
      pinkLight: mix(p.pop, '#ffffff', 0.35), pinkPale: mix(p.pop, '#ffffff', 0.65), deep: mix(p.pop, p.ink, 0.45)
    };
    var RGB = {}, N = {}, root = document.documentElement.style;
    for (var r in C) {
      RGB[r] = hex2rgb(C[r]).join(',');
      N[r] = parseInt(C[r].slice(1), 16);
      var kb = r.replace(/([A-Z])/g, function (m) { return '-' + m.toLowerCase(); });
      root.setProperty('--' + kb, C[r]);
      root.setProperty('--' + kb + '-rgb', RGB[r]);
    }
    var v = S.VIBES[vibeKey] || S.VIBES.cute;
    root.setProperty('--serif', v.serif);
    root.setProperty('--hand', v.hand);
    S.C = C; S.RGB = RGB; S.N = N;
    var meta = document.querySelector('meta[name=theme-color]'); if (meta) meta.setAttribute('content', C.olive);
  };
  S.applyPalette(P.palette, P.vibe);

  /* The maker app opens the setup screen until a profile exists. */
  var page = (location.pathname.split('/').pop() || 'index.html');
  
})();
