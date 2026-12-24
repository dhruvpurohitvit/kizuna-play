/* "Made for them": what the sender can choose to put in a gift. Used by setup (index.html), Home and the on/off rule.
   Everything is opt-in: a gift only has these when its id is in cfg.made. */
(function () {
  var M = window.MADE = {};
  function mode(c) { return LOOK.mode(c); }
  function nm(c) { var t = c.to || {}; return t.nick || t.name || 'them'; }
  M.ITEMS = [
    { id: 'flower', n: '22,000 little words', url: 'games/flower.html', live: 1,
      d: function (c) { var x = LW.ctx(c); return x.kind === 'name' ? 'A 3D flower with ' + (nm(c) === 'them' ? 'their name' : nm(c)) + ' on every petal. No messages.' : 'A 3D flower that says “' + LW.modes(x)[0][1] + '” on 22,000 petals. Zoom in and read each one.'; }, fit: function () { return true; } },
    { id: 'wild', n: 'Gardens, Aquarium & Zoo', url: 'adv/world.html', d: function (c) { return mode(c) === 'partner' || mode(c) === 'family' ? 'Walk through three living places with their favourite animals. 55 to find.' : 'Three living places to walk through, with 55 animals and plants to find. Facts only, nothing personal.'; }, fit: function () { return true; } },
    { id: 'stars', n: 'Stargazer', url: 'games/stars.html', d: function () { return 'Fly into real space telescope photos, then find their name in tonight’s stars.'; }, fit: function () { return true; } },
    { id: 'passport', n: 'World Passport', url: 'games/passport.html', d: function () { return 'Every continent and all 50 US states. A safari, a food stall and stamps to collect.'; }, fit: function () { return true; } },
    { id: 'match', n: 'Word Match', url: 'games/match.html', d: function () { return 'Find the pairs. Each pair is a kind word in another language.'; }, fit: function (c) { return LW.ctx(c).kind !== 'name'; } },
    { id: 'date', n: 'Date Night', url: 'adv/index.html?g=date', d: function () { return 'Dress up, choose the place, and find six endings.'; }, fit: function (c) { return mode(c) === 'partner'; } },
    { id: 'myth', n: 'The Red Thread', url: 'adv/index.html?g=myth', d: function () { return 'A 3D myth about the thread that ties two people together.'; }, fit: function (c) { return mode(c) === 'partner'; } },
    { id: 'meadow', n: 'Their Favourite Place', hn: 'Your Favourite Place', url: 'adv/meadow.html', d: function () { return 'A meadow of their flower and their animals, with a note at the end.'; }, fit: function (c) { return mode(c) === 'partner' || mode(c) === 'family'; } },
    { id: 'pickup', n: 'Pick up!', url: 'games/pickup.html', d: function () { return 'The phone won’t stop ringing. Catch the calls that matter.'; }, fit: function (c) { return mode(c) === 'family'; } }
  ];
  M.ready = ['flower', 'wild', 'stars', 'passport', 'match', 'date', 'myth', 'meadow', 'pickup'];
  M.byId = {}; M.ITEMS.forEach(function (i) { M.byId[i.id] = i; });
  M.fit = function (c) { return M.ITEMS.filter(function (i) { return (!M.ready || M.ready.indexOf(i.id) >= 0) && i.fit(c); }); };
  /* what an existing gift already shows, so opening it in setup never takes anything away */
  M.start = function (c) {
    if (c.made) return c.made.slice(); if (!c.games) return [];
    return ['wild', 'meadow', 'date', 'myth'].filter(function (id) { return c.known && c.games.indexOf(id) >= 0 && LOOK.fits({ id: id, need: { wild: 'warm', meadow: 'warm', date: 'date', myth: 'partner' }[id] }, { type: c.type, tone: c.tone, from: c.from, to: c.to }); });
  };
  /* a sample gift with made-up names, safe to hand to anyone */
  M.demo = function () {
    var c = { type: 'gf', from: { name: 'Leo', g: 'm' }, to: { name: 'Lily', nick: '', g: 'f' }, tone: 4, games: null, note: '', label: 'Kizuna Play', demo: 1, look: { pal: 'rose', flower: 'sunflower', animals: ['redpanda', 'capybara'] }, words: { whisper: 'I love you', letters: [], open: [], coupons: [] } };
    c.made = M.fit(c).map(function (i) { return i.id; }); return c;
  };
  M.on = function (c) { return M.fit(c).filter(function (i) { return (c.made || []).indexOf(i.id) >= 0; }); };
  M.art = function (i) { return 'img/cover/' + i.id + '.jpg'; };
})();
