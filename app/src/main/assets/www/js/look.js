/* Kizuna Play: the personal look (palette, favourite flower, favourite animals) and what each relation may show.
   Data adapted from Made For Her's profile.js. */
(function () {
  var L = window.LOOK = {};
  L.PAL = {
    night:      { n: 'Kizuna Dusk',        main: '#5a4a9e', accent: '#ffb43a', pop: '#ff4f7b', bg: '#0b0a1a' },
    sage:       { n: 'Sage & Blush',       main: '#5c7155', accent: '#f6c1cb', pop: '#e0607e', bg: '#0d140f' },
    lavender:   { n: 'Lavender & Butter',  main: '#685892', accent: '#ffe08a', pop: '#ff7aa8', bg: '#100d1c' },
    rose:       { n: 'Dusty Rose',         main: '#8a5266', accent: '#ffd3de', pop: '#ff5f8f', bg: '#170c11' },
    cherry:     { n: 'Cherry & Pink',      main: '#841c3b', accent: '#ffb8c9', pop: '#ff5c8a', bg: '#16070c' },
    midnight:   { n: 'Midnight & Gold',    main: '#22304f', accent: '#ecc66d', pop: '#ff8fab', bg: '#080c18' },
    ocean:      { n: 'Ocean & Peach',      main: '#2b6775', accent: '#ffc9a6', pop: '#ff8a7a', bg: '#06131a' },
    terracotta: { n: 'Terracotta & Cream', main: '#9c5036', accent: '#f8dab6', pop: '#ff8f7a', bg: '#170b07' },
    olive:      { n: 'Olive & Sunflower',  main: '#5f6a2c', accent: '#ffd23c', pop: '#ff6f96', bg: '#0f1107' }
  };
  L.FLOWERS = {
    cherry:    { n: 'Cherry blossom', em: '🌸', petal: '#ffc4d6', center: '#ff7090' },
    rose:      { n: 'Rose',      em: '🌹', petal: '#e0335f', center: '#a8123e' },
    tulip:     { n: 'Tulip',     em: '🌷', petal: '#ff7aa2', center: '#ffd84a' },
    sunflower: { n: 'Sunflower', em: '🌻', petal: '#ffcf2e', center: '#5a3a12' },
    lavender:  { n: 'Lavender',  em: '💜', petal: '#a58ad8', center: '#6e55a8' },
    daisy:     { n: 'Daisy',     em: '🌼', petal: '#ffffff', center: '#ffc928' },
    lotus:     { n: 'Lotus',     em: '🪷', petal: '#ffb0cc', center: '#ffd84a' },
    peony:     { n: 'Peony',     em: '🌺', petal: '#ff9ab8', center: '#ffd0dc' }
  };
  L.ANIMALS = {
    capybara: ['Capybara', '🦫'], redpanda: ['Red panda', '🦊'], panda: ['Panda', '🐼'], rabbit: ['Bunny', '🐰'], penguin: ['Penguin', '🐧'],
    koala: ['Koala', '🐨'], raccoon: ['Raccoon', '🦝'], hedgehog: ['Hedgehog', '🦔'], otter: ['Otter', '🦦'], cat: ['Cat', '🐱'], dog: ['Puppy', '🐶'],
    fox: ['Fox', '🦊'], turtle: ['Turtle', '🐢'], dolphin: ['Dolphin', '🐬'], owl: ['Owl', '🦉'], tiger: ['Tiger', '🐯']
  };
  L.get = function (c) {
    c = c || (window.G && G.C) || {};
    var k = c.look || {};
    return { pal: L.PAL[k.pal] ? k.pal : 'night', flower: L.FLOWERS[k.flower] ? k.flower : 'cherry', animals: (k.animals || []).filter(function (a) { return L.ANIMALS[a]; }) };
  };
  L.P = function (c) { return L.PAL[L.get(c).pal]; };
  L.F = function (c) { return L.FLOWERS[L.get(c).flower]; };
  function mix(a, b, t) { var x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16); var r = Math.round((x >> 16) * (1 - t) + (y >> 16) * t), g = Math.round((x >> 8 & 255) * (1 - t) + (y >> 8 & 255) * t), bl = Math.round((x & 255) * (1 - t) + (y & 255) * t); return '#' + ((1 << 24) + (r << 16) + (g << 8) + bl).toString(16).slice(1); }
  L.mix = mix;
  /* colour the page: dark, rich backgrounds tinted with their palette */
  L.apply = function (c) {
    var p = L.P(c), s = document.documentElement.style;
    s.setProperty('--bg', p.bg); s.setProperty('--a', mix(p.main, '#ffffff', 0.15)); s.setProperty('--a2', mix(p.main, '#ffffff', 0.45));
    s.setProperty('--main', p.main); s.setProperty('--main2', mix(p.main, '#000000', 0.38)); s.setProperty('--main3', mix(p.main, '#000000', 0.68)); s.setProperty('--paper', mix(p.accent, '#fffaf4', 0.86)); s.setProperty('--paper2', mix(p.pop, '#ffffff', 0.84)); s.setProperty('--ink', mix(p.main, '#1a1018', 0.72)); s.setProperty('--popd', mix(p.pop, '#000000', 0.18));
    s.setProperty('--pink', p.pop); s.setProperty('--gold', p.accent); s.setProperty('--tint', mix(p.main, p.bg, 0.25));
    document.documentElement.style.background = p.bg; if (document.body) document.body.style.background = p.bg;
  };

  /* ---------- what each relation may show ---------- */
  L.mode = function (c) {
    c = c || (window.G && G.C) || {};
    if (c.self) return 'games';
    var t = c.type;
    if (t === 'gf' || t === 'bf') return 'partner';
    if (t === 'mom' || t === 'dad' || t === 'bro' || t === 'sis') return 'family';
    if (t === 'crush') return 'crush';
    if ((c.tone | 0) <= 1) return 'games';
    return 'friendly';
  };
  /* which personal features exist, by mode and warmth */
  L.allow = function (f, c) {
    c = c || (window.G && G.C) || {};
    var m = L.mode(c), tone = c.tone | 0;
    switch (f) {
      case 'petalWords': return m !== 'games' && tone >= 2;
      case 'forYou': return m === 'partner' || m === 'family' || m === 'crush' || (m === 'friendly' && tone >= 2);
      case 'letters': case 'openWhen': case 'jar': case 'coupons': return m === 'partner' || m === 'family';
      case 'whisper': return m === 'partner' || m === 'family' || m === 'crush' || (m === 'friendly' && tone >= 2);
      case 'starWish': case 'dailyBloom': return m !== 'games';
      case 'worryPop': return m === 'partner' || m === 'family' || m === 'friendly';
      case 'romance': return m === 'partner';
      case 'familyFun': return m === 'family';
    }
    return false;
  };
  /* the big phrase the petals may spell, chosen in setup from this list only */
  L.WHISPERS = {
    partner: { f: ['I love you', 'I like you', 'You are beautiful', 'My favourite person', 'Always you'], m: ['I love you', 'I like you', 'You are handsome', 'My favourite person', 'Always you'] },
    family: { mom: ['Love you, Mom', 'Best Mom ever', 'Thank you, Mom'], dad: ['Love you, Dad', 'Best Dad ever', 'Thank you, Dad'], bro: ['Love you, bro', 'Best brother', 'Proud of you', 'Thank you, bro'], sis: ['Love you, sis', 'Best sister', 'Proud of you', 'Thank you, sis'] },
    crush: ['Glad I met you', 'You make days better', 'You are amazing', 'Thinking of you', 'I like you'],
    friendly: ['You are amazing', 'Glad you are my friend', 'Proud of you', 'Keep shining']
  };
  L.whispers = function (c) { c = c || G.C; var m = L.mode(c); if (m === 'family') return L.WHISPERS.family[c.type] || []; if (m === 'partner') return L.WHISPERS.partner[(c.to || {}).g === 'm' ? 'm' : 'f']; return L.WHISPERS[m] || []; };
  L.whisper = function (c) {
    c = c || G.C; if (!L.allow('whisper', c)) return ''; var w = (c.words && c.words.whisper) || '', ok = L.whispers(c);
    if (w === 'You are beautiful' && ok.indexOf('You are handsome') >= 0) w = 'You are handsome';
    return ok.indexOf(w) >= 0 ? w : (ok[0] || '');
  };
  /* does this game suit the person the gift is for? */
  L.fits = function (g, c) {
    c = c || (window.G && G.C) || {}; if (c.self) return true; var m = L.mode(c);
    /* chosen by hand in setup (cfg.made): every couple gets Date Night, everyone can have the gardens */
    if (c.made && c.made.indexOf(g.id) >= 0) { if (g.id === 'wild') return true; if (g.id === 'date') return m === 'partner'; }
    if (g.need === 'partner') return m === 'partner';
    if (g.need === 'date') return m === 'partner';
    if (g.need === 'family') return m === 'family';
    if (g.need === 'warm') return m === 'partner' || m === 'family';
    return true;
  };
})();
