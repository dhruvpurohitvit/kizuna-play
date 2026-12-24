/* Neutral lines for gifts that are just games, for friends or a crush: no family or romantic words. */
(function () {
  if (!window.WORDS || !window.KP || KP.partner || KP.family) return;
  var END = ['Beautifully done.', 'That was brilliant.', 'Look at you go.', 'Clean, clever and fast.', 'Another one solved. Nicely played.', 'Smooth. Very smooth.'];
  var PR = ['Nice!', 'Great find!', 'Sharp eyes.', 'Lovely.', 'Too easy for you.', 'Brilliant.'];
  WORDS.ending = function () { return END[Math.floor(Math.random() * END.length)]; };
  WORDS.praise = function () { return PR[Math.floor(Math.random() * PR.length)]; };
})();
/* A brother or sister when nobody said who is older: lines that suit both. */
(function () {
  if (!window.WORDS || !window.KP || !KP.sib) return;
  var END = ["You won, {nick}. Obviously. I'm telling everyone I let you.", "There's no detective in the world who could find a better {rel}. I checked. Case closed.", "We could argue about everything and nothing, and I'd still pick you for my team.", "Whatever happens, wherever you go, you'll always have one person in your corner. Loudly.", 'Luckiest {kid} alive. I got the best {rel} without even asking.', "You're my favourite person to annoy and to brag about. In that order.", "One day someone will write a story about {rel}s like you. Until then, this game will have to do."], n = Math.floor(Math.random() * END.length);
  WORDS.ENDINGS = END; WORDS.ending = function () { return S.t(END[n++ % END.length]); };
})();
