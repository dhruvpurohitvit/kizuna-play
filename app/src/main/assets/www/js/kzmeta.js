/* Kizuna Isles: titles on the road to master, tournaments, the Grand League, and lore. */
(function (root) {
  var M = {};
  M.TITLES = [
    ['Rookie Tamer', function (s) { return true; }],
    ['Island Hopper', function (s) { return s.seals >= 1; }],
    ['Seal Seeker', function (s) { return s.seals >= 3; }],
    ['Cup Challenger', function (s) { return s.cups >= 1; }],
    ['Tide Breaker', function (s) { return s.seals >= 6; }],
    ['Arena Star', function (s) { return s.cups >= 2; }],
    ['Guardian Friend', function (s) { return s.seals >= 9; }],
    ['Ace Tamer', function (s) { return s.cups >= 3; }],
    ['Moon Walker', function (s) { return s.seals >= 12; }],
    ['Seal Master', function (s) { return s.seals >= 15; }],
    ['Grand Cup Hero', function (s) { return s.cups >= 5; }],
    ['Kizuna Champion', function (s) { return s.league; }],
    ['Kizuna Master', function (s) { return s.league && s.dex >= 250; }],
    ['Legend of the Isles', function (s) { return s.league && s.dex >= 500; }]
  ];
  M.rank = function (st) { var r = 0; M.TITLES.forEach(function (t, i) { if (t[1](st)) r = i; }); return r; };

  /* five cups, held in the coliseums of every third isle */
  M.CUPS = { 2: 'Tidewave Cup', 5: 'Canyon Cup', 8: 'Moongate Cup', 11: 'Ironheart Cup', 14: 'Dragonsea Cup' };
  var FIRST = ['Mirei', 'Souta', 'Kanon', 'Ryo', 'Hikaru', 'Nene', 'Tetsuya', 'Airi', 'Genji', 'Yua', 'Kouki', 'Rin', 'Daigo', 'Mio', 'Shin', 'Hotaru', 'Asuka', 'Ren', 'Kyo', 'Saya'];
  var STYLE = ['Ace', 'Veteran', 'Prodigy', 'Ronin', 'Idol', 'Captain', 'Monk', 'Duelist', 'Ranger', 'Heiress'];
  M.cupRounds = function (isle) {
    var r = KZ.rng(isle * 71 + 3), I = KZ.ISLES[isle], out = [];
    var names = ['Quarter-final', 'Semi-final', 'Final'];
    for (var k = 0; k < 3; k++) {
      var t = Math.floor(r() * 16), n = FIRST[Math.floor(r() * FIRST.length)], st = STYLE[Math.floor(r() * STYLE.length)];
      out.push({ round: names[k], n: st + ' ' + n, type: t, size: 3 + k, lv: I.lv[1] + 2 + k * 2, line: ['I came to win, not to make friends.', 'My ' + KZ.TYPES[t] + ' team has never lost in this arena!', 'The crowd is chanting my name. Let’s give them a show!', 'Finals. This is the moment I trained my whole life for.'][Math.min(3, k + (r() < 0.5 ? 0 : 1))] });
    }
    return out;
  };
  /* a team built around one type, from lines of that type */
  M.team = function (type, size, lv, seed) {
    var r = KZ.rng(seed), lines = KZ.LINES.filter(function (L) { return KZ.SP[L[0]].t.indexOf(type) >= 0; }), team = [];
    for (var i = 0; i < size; i++) {
      var L = lines[Math.floor(r() * lines.length)] || KZ.LINES[0], l2 = lv - (size - 1 - i);
      var stage = 0; for (var s = 0; s < L.length; s++) { var sp = KZ.SP[L[s]]; if (s === 0 || (KZ.SP[L[s - 1]].evo && l2 >= KZ.SP[L[s - 1]].evo.lv)) stage = s; }
      team.push(KZ.make(L[stage], l2, r));
    }
    return team;
  };
  /* the Grand League: eight lanterns and a champion */
  M.LEAGUE = [
    { n: 'Lantern Akari', t: 0, line: 'I am the first lantern. I burn so the others can see.', spec: { g: 'f', seed: 401, skin: '#f4d0b4', hairColor: '#ff5a2a', hairStyle: 'wavy', eyeColor: '#ffb03a', eyeShape: 'sharp', outfit: 'kimono', outfitColor: '#c82a2a', outfit2: '#ffd23a' } },
    { n: 'Lantern Minato', t: 1, line: 'The sea taught me patience. It also taught me to drown things.', spec: { g: 'm', seed: 402, skin: '#d8a888', hairColor: '#2a6aff', hairStyle: 'wolf', eyeColor: '#3ad0e0', eyeShape: 'cool', outfit: 'open', outfitColor: '#1a3a6a', acc: ['chain'] } },
    { n: 'Lantern Midori', t: 2, line: 'Gardens grow slowly. So does dread. Shall we begin?', spec: { g: 'f', seed: 403, skin: '#fbe0cc', hairColor: '#2a8a4a', hairStyle: 'long', eyeColor: '#8ae85a', eyeShape: 'soft', outfit: 'dress', outfitColor: '#2a6a3a', acc: ['flower'] } },
    { n: 'Lantern Raiga', t: 3, line: 'You’ll lose before you hear the thunder.', spec: { g: 'm', seed: 404, skin: '#f0c8a8', hairColor: '#ffd23a', hairStyle: 'spiky', eyeColor: '#ffd23a', eyeShape: 'sharp', outfit: 'jacket', outfitColor: '#1a1a22', outfit2: '#ffd23a', scar: 'brow' } },
    { n: 'Lantern Shizuka', t: 4, line: 'Silence. Snow. And then: nothing at all.', spec: { g: 'f', seed: 405, skin: '#fbeee6', hairColor: '#d8f0ff', hairStyle: 'bob', eyeColor: '#6ac8ff', eyeShape: 'cool', outfit: 'turtle', outfitColor: '#e8f4ff' } },
    { n: 'Lantern Kuroe', t: 9, line: 'Every lantern casts a shadow. I am that shadow.', spec: { g: 'm', seed: 406, skin: '#e8c4a8', hairColor: '#1a1020', hairStyle: 'side', eyeColor: '#b05aff', eyeShape: 'cool', outfit: 'blazer', outfitColor: '#1a1020', accent: '#b05aff' } },
    { n: 'Lantern Seika', t: 13, line: 'I already know how this battle ends. Do you want me to tell you?', spec: { g: 'f', seed: 407, skin: '#f8dcc8', hairColor: '#ff7ad0', hairStyle: 'twin', eyeColor: '#c05aff', eyeShape: 'round', outfit: 'tank', outfitColor: '#8a3aff', acc: ['pendant'] } },
    { n: 'Lantern Ryuuga', t: 14, line: 'Dragons don’t fight for glory. They fight because they were born to.', spec: { g: 'm', seed: 408, skin: '#d8a888', hairColor: '#4a2a8a', hairStyle: 'messy', eyeColor: '#ff4a3a', eyeShape: 'sharp', build: 'broad', outfit: 'swimM', scar: 'cheek' } },
    { n: 'Grand Champion Aoi', t: 15, champ: 1, line: 'Surprised? Every keeper was a champion once. I have waited forty years for someone to climb this high. Show me everything.', spec: { g: 'f', seed: 301, skin: '#f0d0b8', hairColor: '#c8c8d0', hairStyle: 'bun', eyeColor: '#6a8a5a', eyeShape: 'cool', outfit: 'kimono', outfitColor: '#1a1a3a', outfit2: '#ffd23a', accent: '#ffd23a' } }
  ];

  /* lore */
  M.GLORE = [
    'Sakuramori sleeps beneath the oldest cherry tree. Every petal that falls on Hanami is one of its dreams.',
    'Kazanoh was born when the volcano first woke. It swallows the mountain’s anger so the villages can sleep.',
    'Watatsume coils in the flooded cave below the lighthouse. Sailors leave it shells, and it leaves them calm seas.',
    'Raikazeon has never landed. It lives inside the storm and is the storm, and the storm is lonely.',
    'Yukihime appears only to the lost. No one who followed her through the snow has ever been lost again.',
    'Iwagane holds the canyon walls apart with its back. It has not moved in four hundred years.',
    'Fujikaze’s wingbeats keep Sora Isle aloft. If it ever stopped flying, the isle would fall into the sea.',
    'Numahebi was chained by the Hollow Tide. Its poison is the swamp’s medicine, if you know how much to use.',
    'Tsukiyomori steps out of the moon on the nights when the dead wish to visit the living.',
    'Kagegarasu has a hundred eyes, one for every secret on Kage Isle. It has never told a single one.',
    'Amahikari is the oldest guardian. It saw the old war and the splitting of the land. It has not smiled since.',
    'Kanetengu forges the invisible bolts that hold the sky in place, and hums while it works.',
    'Ookamigami taught the first humans to howl, so they would never be alone at night.',
    'Yumekane walks between dreams. If you dream of a three-eyed bell, it has visited you.',
    'Ryujinmaru is as long as Ryugu Isle and guards the last seal. Beneath it, the Drowned Moon waits.'
  ];
  var TV = ['breathes embers when it is happy', 'can hold its breath for a whole day', 'naps in sunbeams and grows leaves while it sleeps', 'crackles with static when it is excited', 'leaves frost footprints even in summer', 'collects shiny pebbles and guards them fiercely', 'rides the wind for days without landing', 'is harmless unless you step on its tail', 'is said to carry the memories of lost travellers', 'only comes out when the moon is hidden', 'glows softly when someone nearby is sad', 'clanks when it walks and loves being polished', 'is fiercely loyal once it trusts you', 'can sense what you’re feeling before you know it', 'is descended from the dragons of the old land', 'grants a tiny wish to anyone who makes it laugh'];
  var PV = { quad: 'It runs on all fours faster than a horse.', biped: 'It stands upright and copies the gestures of its trainer.', serpent: 'It coils around trees to sleep.', bird: 'Its song can be heard across three islands.', fish: 'It floats through the air as if it were water.', blob: 'It is squishy, bouncy, and impossible to stay mad at.', insect: 'It builds tiny homes out of leaves and string.' };
  var SV = ['Young ones stay close to their parents until their first evolution.', 'It becomes far more confident after evolving.', 'Fully grown, it is respected by every creature on its island.'];
  M.lore = function (sp) {
    var S = KZ.SP[sp]; if (S.legend != null) return M.GLORE[S.legend];
    return S.n + ' ' + TV[S.t[0]] + '. ' + PV[S.g.plan] + ' ' + SV[Math.min(2, S.stage + (S.stages === 1 ? 2 : 0))];
  };
  if (typeof module !== 'undefined') module.exports = M; else root.KZMETA = M;
})(this);
