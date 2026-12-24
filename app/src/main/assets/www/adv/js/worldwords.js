/* What the garden, aquarium and zoo say, by who the gift is for. The base lines in world.js are for a parent.
   Friends, crushes and acquaintances get the facts only: no personal lines at all. */
(function () {
  var man = window.KP && KP.male, W = {};
  W.partner = {
    'Sunflower': 'I do the same thing when you walk into a room.', 'Rose': 'Soft, sweet, and the only thing on my mind.', 'Vanilla orchid': 'Sweet like this is how every morning with you would taste.', 'Chocolate cosmos': 'Still not as addictive as you.',
    'Jasmine': 'So do my thoughts of you. Every single night.', 'Lavender': 'Your voice does it faster.', 'Tulip': 'Like my love for you. Nothing stops it.', 'Lotus': 'You come through hard days glowing, just like this.',
    'Cherry blossom': man ? 'You look this good all year round.' : 'You’re this pretty all year round.', 'Forget-me-not': 'As if I could ever forget you.', 'Daisy': 'My day also starts when you open your eyes.', 'Snapdragon': 'Cute, with a little bite. Very you.',
    'Bird of paradise': 'You make my heart do that.', 'Poppy': 'I’d wait that long for you. Longer, honestly.', 'Gerbera': 'Turns out I am a gerbera. My sun is you.', 'Camellia': 'You’re my comfort drink. My calm, and my whole cup.', 'Anemone': 'Even the old myths agree: love makes things bloom.',
    'Blue tang': man ? 'Handsome, and not to be messed with. Hi, {nick}.' : 'Gorgeous, and not to be messed with. Hi, {nick}.', 'Angelfish': 'That’s how I want to do life with you.', 'Pufferfish': 'Exactly my chest when someone says you’re mine.', 'Seahorse': 'Save me a dance every morning.',
    'Jellyfish': 'Around you I lose my brain, and you already have my heart.', 'Octopus': 'All three of mine would be yours.', 'Shark': 'I’d have waited that long for you.', 'Blue whale': 'My love for you is still bigger.', 'Dolphin': 'Mine would just be your name on repeat.', 'Crab': 'I fall for you in every direction.',
    'Penguin': 'If I had one pebble, you know whose it is.', PAIR: 'One of them is you. The other one is the lucky one.', 'Seal': 'You’re adorable when you’re sleepy, too.', 'Capybara': 'Everything feels calm when you’re next to me.', 'Raccoon': 'You stole my heart, and I never want it back.',
    'Elephant': 'I remember every little thing about you.', 'Lion': 'That’s how loudly I’d tell people you’re mine.', 'Koala': 'Yours are all over my heart.', 'Flamingo': 'I turn pink because of you.', 'Hedgehog': 'Even on your prickly days, I want the cuddle.'
  };
  W.sibling = {
    'Sunflower': 'Our family turns toward you like that.', 'Vanilla orchid': 'The best things take time. Even you and me agreeing on something.', 'Chocolate cosmos': 'Still not sharing my actual chocolate.', 'Jasmine': 'Like your kind side: quiet all day, and then suddenly everyone notices.', 'Lavender': 'I should send you some before we talk about the remote.',
    'Forget-me-not': 'Same family, same jokes. Impossible to forget.', 'Daisy': 'Good mornings are better with you in them.', 'Peony': 'Good. That’s how long I plan to annoy you.', 'Bird of paradise': 'I’ll be cheering the loudest when you take off.', 'Anemone': 'Even the old myths agree: love makes things grow.', 'Camellia': 'You’re easy company. Like tea, with more opinions.',
    'Rose': 'Soft inside, thorns outside for anyone who messes with us. Very you.', 'Yellow rose': 'Yellow is for the people you’d pick even if you weren’t related.', 'Moonflower': 'Some people glow best late at night too. No names.', 'Hibiscus': 'One good day with you beats a boring week.', 'Hydrangea': 'You can change the mood of a whole room.', 'Gerbera': 'Bright, loud, impossible to ignore. Hello, {nick}.',
    'Pufferfish': 'Exactly my chest when someone says you’re my {rel}.', 'Seahorse': 'You, me, and the worst dancing at the next family wedding.', 'Shark': 'And they’re still less dramatic than us.', 'Blue whale': 'About the size of how proud I am of you.', 'Jellyfish': 'I will not be making the obvious sibling joke.', 'Octopus': 'Still not enough arms to win against us.', 'Angelfish': 'You and me, same team.', 'Dolphin': 'Yours is the first name I’d shout.',
    'Sea turtle': 'However far we go, we know where home is.', 'Penguin': 'You’d get my best pebble. Probably.', PAIR: 'One is you, one is me. We both think we’re the cool one.', 'Clownfish': 'You’re one of my safe places too.', 'Sea otter': 'If it ever gets rough, grab my hand.', 'Manta ray': 'Fine. You’re the smart one.', 'Raccoon': 'Suspiciously good at finding the last snack.', 'Elephant': 'I remember every time you had my back.',
    'Koala': 'Same family, different trouble.', 'Red panda': 'Blanket thief energy.', 'Flamingo': 'Standing out is your thing.', 'Giraffe': 'Still looking down on me, one way or another.', 'Lion': 'That’s how loudly I’d tell people you’re my {rel}.', 'Tiger': 'There’s only one you. The world could barely handle two.', 'Hedgehog': 'Even on your prickly days, I’m on your side.', 'Capybara': 'Everything is easier when you’re around.', 'Peacock': 'You shine without even trying.', 'Rabbit': 'That’s me when you say you’re coming over.', 'Giant panda': 'You, me and snacks. That’s the plan.', 'Hippo': 'You glow without any help at all.', 'Zebra': 'In any crowd, I’d spot you first.'
  };
  W.parent = { 'Daisy': 'Good mornings are better with you in them.' };
  /* returns '' when this gift should stay with the facts */
  W.line = function (name, base, pair) {
    if (!window.KP) return base; if (!KP.partner && !KP.family) return '';
    var t = (G.C || {}).type, m = KP.partner ? W.partner : (t === 'bro' || t === 'sis') ? W.sibling : W.parent; return m[pair ? 'PAIR' : name] || base;
  };
  W.personal = !window.KP || KP.partner || KP.family;
  window.WW = W;
})();
