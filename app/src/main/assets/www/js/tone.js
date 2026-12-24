/* Who the gift is for, how warm it may be, and the words it says. No invented memories: only general kind words. */
(function () {
  var T = window.TONE = {};

  T.TYPES = [
    { id: 'random', label: 'Random person', em: '🎲', max: 2 },
    { id: 'acquaint', label: 'Acquaintance', em: '👋', max: 2 },
    { id: 'justmet', label: 'Someone I just met', em: '🌱', max: 2 },
    { id: 'impress', label: 'Someone to impress', em: '✨', max: 3 },
    { id: 'crush', label: 'Crush', em: '🦋', max: 3 },
    { id: 'friend', label: 'Friend', em: '🤝', max: 3 },
    { id: 'bestie', label: 'Best friend', em: '💫', max: 4 },
    { id: 'gf', label: 'Girlfriend', em: '💗', max: 5, partner: 1, g: 'f' },
    { id: 'bf', label: 'Boyfriend', em: '💙', max: 5, partner: 1, g: 'm' },
    { id: 'mom', label: 'Mom', em: '🌷', max: 4, fam: 1, g: 'f' },
    { id: 'dad', label: 'Dad', em: '🧔', max: 4, fam: 1, g: 'm' },
    { id: 'bro', label: 'Brother', em: '🧢', max: 4, fam: 1, g: 'm' },
    { id: 'sis', label: 'Sister', em: '🎀', max: 4, fam: 1, g: 'f' }
  ];
  T.type = function (id) { for (var i = 0; i < T.TYPES.length; i++) if (T.TYPES[i].id === id) return T.TYPES[i]; return T.TYPES[4]; };

  T.LEVELS = [
    { n: 'Just the games', d: 'No name, no messages. A clean game app.', em: '🎮' },
    { n: 'Their name on it', d: 'Greets them by name. Still plain and chill.', em: '🏷️' },
    { n: 'Kind words + art', d: 'Petal art with kind words and gentle cheers.', em: '🌸' },
    { n: 'Compliments', d: 'Cheers that compliment them while they play.', em: '😊' },
    { n: 'Heartfelt', d: 'Warm, emotional lines. Good for family and best friends.', em: '💞' },
    { n: 'Romantic', d: 'Sweet and romantic. Only for a partner.', em: '💘' }
  ];

  /* sensible default warmth from who sends to whom */
  T.suggest = function (type, fromG, toG) {
    var t = T.type(type), same = fromG === toG;
    switch (type) {
      case 'random': case 'acquaint': case 'justmet': return 1;
      case 'impress': return 2;
      case 'crush': return 3;
      case 'friend': return fromG === 'm' && toG === 'm' ? 1 : 2;
      case 'bestie': return fromG === 'm' && toG === 'm' ? 1 : (fromG === 'f' && toG === 'f' ? 4 : 3);
      case 'dad': case 'bro': return fromG === 'm' ? 2 : 4;
      case 'mom': case 'sis': return 4;
      case 'gf': case 'bf': return 5;
    }
    return Math.min(t.max, same ? 1 : 2);
  };

  /* how the sender relates to them, for a few family lines */
  T.me = function (c) {
    var f = c.from && c.from.g === 'f';
    switch (c.type) {
      case 'mom': case 'dad': return f ? 'daughter' : 'son';
      case 'bro': case 'sis': return f ? 'sister' : 'brother';
    }
    return '';
  };

  var W = {
    win: [
      ['Level complete.', 'Solved.', 'Clean finish.', 'Nicely done.', 'That works.', 'Done and dusted.', 'Smooth.', 'On to the next.', 'Cleared.', 'Good game.'],
      ['Nice one, {name}.', 'Clean, {name}.', '{name} clears it.', 'Easy work for {name}.', 'That was quick, {name}.', 'Solid play, {name}.', 'Another one for {name}.', '{name}: 1, puzzle: 0.', 'Good game, {name}.', 'Smooth moves, {name}.'],
      ['Lovely, {name}. Calm and clever.', 'That was nice to watch, {name}.', 'Steady hands, kind heart, {name}.', 'Every level you clear makes this little garden bloom, {name}.', 'Gentle and sharp at the same time, {name}.', 'Well played, {name}. Take a breath, you earned it.', 'Look at you go, {name}.', 'Quietly brilliant, {name}.', 'One more flower for you, {name}.', 'You make hard things look peaceful, {name}.'],
      ['Sharp mind, {name}. Seriously.', 'You are scarily good at this, {name}.', 'Smart AND fast? Unfair, {name}.', 'That move was genius, {name}.', 'Nobody solves it quite like you, {name}.', 'You make this look easy, {name}.', 'Brains like that should be illegal, {name}.', 'Top tier play, {name}.', 'Clever, calm, unstoppable. That is you, {name}.', 'I knew you would crush it, {name}.'],
      ['I made this for you because you deserve nice things, {name}.', 'Proud of you, {name}. In games and in everything.', 'You never give up. I notice that, {name}.', 'Every level you finish, I hope you smile, {name}.', 'This whole app is a thank you, {name}.', 'You make everything better just by being you, {name}.', 'Glad you are in my life, {name}.', 'You are stronger than you think, {name}.', 'Some people make the world softer. You are one of them, {name}.', 'Keep going, {name}. I am cheering every step.'],
      ['You solved that like you solved my heart: effortlessly, {name}.', 'Smart and beautiful. Greedy, {name}.', 'Every win is a kiss I owe you, {name}.', 'I would choose you in every level, {name}.', 'You make my favourite game look like you, {name}.', 'Still can’t believe you are mine, {name}.', 'Winning looks good on you, {name}. Everything does.', 'Level cleared. My heart was cleared long ago, {name}.', 'You, me, and a thousand more levels, {name}.', 'Thinking about you between every move, {name}.']
    ],
    hello: [
      ['Ready to play?', 'Pick a game.', 'Welcome back.', 'Let’s play.'],
      ['Hey {name}.', 'Welcome back, {name}.', 'Ready, {name}?', 'Game time, {name}.'],
      ['Hi {name}. Something calm for you today.', 'Welcome back, {name}. The garden missed you.', 'Hey {name}. Breathe, play, smile.', 'Good to see you, {name}.'],
      ['There they are. The smartest player I know: {name}.', 'Hey {name}. Ready to be brilliant again?', 'Welcome back, genius {name}.', 'Hey {name}. Go show these puzzles who is boss.'],
      ['Hi {name}. This was made with a lot of care, just for you.', 'Welcome home, {name}.', 'Hey {name}. Whatever today was, this is your soft place.', 'Hi {name}. You matter a lot. Now go win something.'],
      ['Hi {name}. I missed you already.', 'Hello, my favourite person: {name}.', 'Hey you. Yes you, {name}.', 'Welcome back, {name}. My heart did the thing again.']
    ],
    daily: [
      ['Daily tip: try a new game today.', 'Daily: one level, then another.', 'Today’s goal: three stars somewhere.', 'Daily: beat yesterday’s best.'],
      ['{name}, today’s goal: three stars somewhere.', 'Daily for {name}: try a new game.', '{name}, one level a day keeps boredom away.', 'Today’s mission, {name}: beat your best.'],
      ['Today’s kind word for {name}: steady.', 'Today’s kind word for {name}: bright.', 'Today’s kind word for {name}: brave.', 'Today’s kind word for {name}: gentle.', 'Today’s kind word for {name}: patient.', 'Today’s kind word for {name}: warm.', 'Today’s kind word for {name}: clever.'],
      ['Reminder: {name} is smarter than they think.', 'Today’s fact: {name} has excellent taste.', 'Daily compliment: {name}’s laugh is contagious.', 'Daily compliment: {name} makes people feel welcome.', 'Daily compliment: {name} is effortlessly cool.', 'Daily compliment: {name} is great company.', 'Daily compliment: {name} has a brilliant mind.'],
      ['Today’s note: you are loved more than you know, {name}.', 'Today’s note: rest is allowed, {name}.', 'Today’s note: you have done enough, {name}. Be proud.', 'Today’s note: the world is better with you in it, {name}.', 'Today’s note: you can call me anytime, {name}.', 'Today’s note: you are never a bother, {name}.', 'Today’s note: thank you for being you, {name}.'],
      ['Today’s note: I’m thinking about you, {name}.', 'Today’s note: you look good today, {name}. I don’t even need to check.', 'Today’s note: you are my favourite notification, {name}.', 'Today’s note: I’d pick you in every universe, {name}.', 'Today’s note: you + me = my favourite level, {name}.', 'Today’s note: I miss you, {name}. Always a little.', 'Today’s note: you are my calm, {name}.']
    ]
  };

  /* family heartfelt extras, worded from the sender's side */
  var FAM = {
    mom: ['Lucky to be your {me}, {name}.', 'Everything good in me started with you, {name}.', 'Thank you for everything you do, {name}. I see it.'],
    dad: ['Proud to be your {me}, {name}.', 'You taught me to keep going. Look, I learned, {name}.', 'Thank you for always showing up, {name}.'],
    bro: ['Best brother anyone could ask for, {name}.', 'Glad I got you as my brother, {name}.', 'Always on your team, {name}.'],
    sis: ['Best sister anyone could ask for, {name}.', 'Glad I got you as my sister, {name}.', 'Always on your team, {name}.']
  };

  T.line = function (kind, seed) {
    var c = (window.G && G.C) || { tone: 0 }, lv = Math.max(0, Math.min(5, c.tone | 0));
    var bank = (W[kind] || W.win)[lv].slice();
    if (kind !== 'hello' && lv >= 4 && FAM[c.type]) bank = bank.concat(FAM[c.type]);
    var i = seed == null ? Math.floor(Math.random() * bank.length) : (Math.abs(seed) % bank.length);
    return G.t(bank[i].replace(/\{me\}/g, T.me(c) || 'friend'));
  };
  T.daily = function () { var d = new Date(); return T.line('daily', d.getFullYear() * 400 + d.getMonth() * 32 + d.getDate()); };

  /* the kind words used by the petal art, by warmth */
  T.WORDS = {
    2: ['kind', 'bright', 'calm', 'brave', 'gentle', 'warm', 'clever', 'steady', 'curious', 'thoughtful', 'patient', 'honest', 'funny', 'strong', 'hopeful', 'sunny', 'creative', 'graceful', 'caring', 'wise'],
    3: ['brilliant', 'stunning', 'sharp', 'magnetic', 'radiant', 'witty', 'fearless', 'elegant', 'iconic', 'charming', 'gifted', 'unstoppable', 'cool', 'genius', 'inspiring', 'legendary'],
    4: ['loved', 'treasured', 'precious', 'enough', 'family', 'home', 'safe', 'proud', 'grateful', 'always', 'forever', 'heart', 'cherished', 'thank you', 'irreplaceable'],
    5: ['mine', 'my love', 'darling', 'beautiful', 'my person', 'my heart', 'adore you', 'sweetheart', 'gorgeous', 'my world', 'kiss', 'forever yours']
  };
  T.words = function () { var lv = Math.max(2, Math.min(5, (G.C.tone | 0))), out = []; for (var k = 2; k <= lv; k++) out = out.concat(T.WORDS[k]); return out; };
})();
