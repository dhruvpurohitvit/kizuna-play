/* Kizuna Play -> adventure engine bridge: turns the gift's setup (G.C) into the profile the 3D adventures read.
   Loaded after ../gift.js, ../js/core.js and ../js/look.js, before profile.js. */
(function () {
  var C = (window.G && G.C) || {}, to = C.to || {}, from = C.from || {}, m = window.LOOK ? LOOK.mode(C) : 'games', lk = C.look || {};
  /* older or younger is only assumed when the sender said so */
  function SB(k) { return /^(old|big|elder)/.test(to.age || '') ? 'big' + k : /^(young|little)/.test(to.age || '') ? 'little' + k : 'any' + k; }
  var REL = { mom: 'mom', dad: 'dad', bro: SB('bro'), sis: SB('sis') }[C.type] || (to.g === 'f' ? 'kpf' : 'kpm');
  window.KP = { mode: m, partner: m === 'partner', family: m === 'family', sib: /^any/.test(REL), named: (C.tone | 0) >= 1 && !!to.name };
  window.GIFT = {
    her: (KP.named && (to.nick || to.name)) || 'Rin', his: (KP.named && from.name) || 'Kai', nick: to.nick || (KP.named ? to.name : '') || '',
    rel: REL, me: from.g === 'f' ? 'girl' : 'boy', palette: lk.pal && lk.pal !== 'night' ? lk.pal : 'midnight',
    flower: lk.flower === 'cherry' ? 'cherry' : (lk.flower || 'sunflower'), animals: (lk.animals && lk.animals.length ? lk.animals : ['capybara', 'redpanda']), vibe: 'elegant', whisper: 'love'
  };
  /* player looks like the person playing */
  KP.male = to.g === 'm';
  /* the companion in the stories is the sender: when she is a woman, fix the few lines written with "he" */
  KP.she = from.g === 'f';
  var SHE = [
    ['He stopped answering at 9:14.', 'She stopped answering at 9:14.'], ['His car is outside.', 'Her car is outside.'],
    ['He is mine now. He waits with me.', 'She is mine now. She waits with me.'],
    ['Take him. And never let him wait for you. Never let him think', 'Take her. And never let her wait for you. Never let her think'],
    ['He punches the glass from the inside. Once. Twice. Again, and again, until his knuckles split.', 'She punches the glass from the inside. Once. Twice. Again, and again, until her knuckles split.'],
    ['He broke a cursed mirror with his bare hands to get to you.', 'She broke a cursed mirror with her bare hands to get to you.'],
    ['for a man who never stopped running to her', 'for a man who never stopped running to her'],
    ['His was re-tied every single night. That is why it was such a mess. Every knot in it was his.', 'Hers was re-tied every single night. That is why it was such a mess. Every knot in it was hers.']
  ];
  SHE.push(['Tell him he is ridiculous', 'Tell her she is ridiculous'], ['You take his hand', 'You take her hand'], ['you tell him. He agrees. He is grinning.', 'you tell her. She agrees. She is grinning.'],
    ["I don't miss him. He didn't know what he was waiting for.", "I don't miss her. She didn't know what she was waiting for."], ['the first time he saw you', 'the first time she saw you']);
  /* the player is a man */
  var HE = [['absolutely not. Not her.', 'absolutely not. Not him.'], ["I'll do it. But not her. Never her.", "I'll do it. But not him. Never him."], ["You'll be the bride now. You'll wait.", "You'll take my place now. You'll wait."], ['Queen of this!', 'King of this!'], ['Queen of my heart', 'King of my heart'], ['So pretty, so smart!', 'So handsome, so smart!'],
    ["You're beautiful. Just", "You're handsome. Just"], ['Absolutely gorgeous.', 'Absolutely handsome.'], ['Pretty and powerful.', 'Proud and powerful.'], ["why you're so beautiful yourself", "why you're so lovely yourself"], ['cutest person in the meadow', 'best-looking person in the meadow']];
  /* lines that only fit family or a partner */
  var ALL = [["You've told me the truth my whole life, even when I didn\'t want to hear it.", "You always tell me the truth, even when I don\'t want to hear it."]];
  var ROM = [["That's the thing about you. I've never once had to wonder if you're coming. You always come. You always choose me.", 'Next time, though, we are meeting at a café. A bright one.'],
    ["You think I'd let anything keep me from you? Ghosts, glass, gravity? Try me. I'd break the whole world open with my bare hands if you were on the other side.", "You think I'd leave anyone in there with her? Ghosts, glass, gravity? Not a chance. My hands hurt, though."],
    ["Stay close. It's slippery. And… I just want you close.", "Stay close. It's slippery, and I am not explaining a broken ankle to the sergeant."],
    ["Whatever it is, the good, the ugly, the three-in-the-morning stuff, you say it to me. I'll be listening. That's a promise, not a statement.", "If something is ever heavy, say it out loud to somebody. That's the whole lesson of this case."],
    ['i love you. don\'t come in.', 'please. don\'t come in.']];
  KP.fix = function (s) {
    if (KP.she) SHE.forEach(function (r) { if (s.indexOf(r[0]) >= 0) s = s.split(r[0]).join(r[1]); });
    if (KP.male) HE.forEach(function (r) { if (s.indexOf(r[0]) >= 0) s = s.split(r[0]).join(r[1]); });
    ALL.forEach(function (r) { if (s.indexOf(r[0]) >= 0) s = s.split(r[0]).join(r[1]); });
    if (!KP.partner && !KP.family) ROM.forEach(function (r) { if (s.indexOf(r[0]) >= 0) s = s.split(r[0]).join(r[1]); });
    return s;
  };
})();
