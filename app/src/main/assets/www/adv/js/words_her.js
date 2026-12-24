/* Every sentence in the app that talks to her. {her}, {his}, {nick}, {flower}, {animal} are filled by S.t().
   No apologies, no invented memories: compliments, reassurance and a little shameless flirting. */
window.WORDS = (function () {
  var W = {};

  /* One line a day on the home screen. */
  W.DAILY = [
    "Even on the days you don't feel like it, you are enough. More than enough.",
    'You make ordinary days feel like the good part of a movie.',
    "Whatever today brings, I'm on your side. Always.",
    "You don't have to be perfect today. You're already my favourite.",
    "Drink some water, {nick}. Someone very cute needs you hydrated. (It's you.)",
    'The world is genuinely better with you in it. I checked.',
    "If today is heavy, put some of it down. I'll carry it with you.",
    'You are softer and stronger than you know.',
    'Reminder: you are someone people feel lucky to know.',
    'Your laugh should be classified as a renewable energy source.',
    "You're allowed to rest. You're still wonderful while resting.",
    "Some people glow. You're one of them, and it isn't even fair.",
    'Be gentle with yourself today. You deserve the kindness you give everyone else.',
    "I'll always be there. Bad days, boring days, all the days.",
    'You are a whole sunrise of a person.',
    'Nobody does it quite like you do. Whatever "it" is today, you\'ve got it.',
    'You make the people around you braver. Including me.',
    'Proud of you. For the big things and the tiny invisible ones too.',
    "Your heart is one of the prettiest things I've ever known.",
    "If you're tired, that just means you've been trying. That counts.",
    'You deserve flowers for no reason. Here: {flower}, {flower}, {flower}.',
    "You're the kind of person a whole story could be written about.",
    'One day at a time, {nick}. I\'m holding your hand for every one of them.',
    'You are so easy to adore. Seriously, it takes no effort at all.',
    'Today you get to be exactly who you are. That person is lovely.',
    "Whatever anyone said, whatever you told yourself: you're doing better than you think.",
    "Somebody somewhere is smiling because of you today. (Yes, it's me.)",
    "You're not too much. You're just the right amount of wonderful.",
    "Breathe in. You're safe, you're loved, and you're allowed to take up space.",
    "You'd be the main character in any book I picked up.",
    'Your kindness is not small. It changes days.',
    'The stars are showing off tonight. They heard you might look up.'
  ];

  /* The last line of every game and adventure: romance-novel energy, his words to her. */
  W.ENDINGS = [
    "I've read every kind of love story, {her}. The soft ones, the dark ones, the ones that ruin you. None of them prepared me for the way you say my name.",
    "You think you won the game. You won me a long time ago. I just never asked for myself back.",
    "I don't want to be your hero. Heroes leave at the end. I want to be the one who stays when the credits roll and the lights come up.",
    "If you're the villain of this story, then hand me the knife. I'm on your side. I'll always be on your side.",
    "There's a version of me that existed before you. I don't miss him. He didn't know what he was waiting for.",
    "Some people fall in love. I didn't fall. I walked in with my eyes open and stayed, on purpose, every single day.",
    "You're the most dangerous thing that ever happened to me, {her}. One look and I forget every promise I made to be careful.",
    "I'd burn every map I own just so I'd have an excuse to get lost with you.",
    "Every time you smile like that I lose a little more of my composure. At this point I'm not sure I had any to begin with.",
    "You don't need saving. I know. I'm still going to stand between you and anything that ever tries to make you small.",
    "Let them call it obsession. I call it paying attention to the only thing worth looking at.",
    "I memorised the sound of your laugh so I'd never have to live a single quiet day without it.",
    "You have this terrible habit of being exactly what I need before I even know I need it. Please never stop.",
    "If I'm ever lost, don't send a search party. Just say my name. I'll follow your voice anywhere.",
    "I used to think 'forever' was a word people threw around to sound romantic. Then I met you, and now it sounds too short.",
    "You walked into my life like you'd always had a key. Maybe you did. I don't remember ever locking the door.",
    "I'm not scared of losing. I'm scared of a single day where you don't know how loved you are. So: you are. Endlessly.",
    "You're the plot twist I'd reread a hundred times, knowing exactly how it ends, just to feel it hit again.",
    "Out of every universe and every timeline, I'd still find you. And I'd still be this nervous saying hi.",
    "Mine. Not because I own you, {her}, but because I chose you, and I'll keep choosing you until the word wears out.",
    "Somewhere in every story I love, there's a little bit of you. Now there's a lot of you in mine.",
    "Darling, I didn't stand a chance. And honestly? I'd lose to you over and over again.",
    "You're my favourite kind of trouble. The kind I'd walk into barefoot, at midnight, smiling.",
    "Tell me to stop loving you this much and I'll tell you to stop being you. We both know neither of us is going to listen."
  ];

  W.ending = function (seed) {
    var list = W.ENDINGS, seen = S.load('mfh_endings_seen', []);
    var pool = list.map(function (x, i) { return i; }).filter(function (i) { return seen.indexOf(i) < 0; });
    if (!pool.length) { seen = []; pool = list.map(function (x, i) { return i; }); }
    var i = seed != null ? pool[Math.abs(seed | 0) % pool.length] : pool[(Math.random() * pool.length) | 0];
    seen.push(i); S.save('mfh_endings_seen', seen);
    return S.t(list[i]);
  };
  W.daily = function () {
    var d = new Date(), day = Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000);
    return S.t(W.DAILY[day % W.DAILY.length]);
  };

  /* Short praise for games. */
  W.PRAISE = ['Cutie!', 'So pretty, so smart!', '{nick} magic!', 'Unstoppable!', 'Look at you go!', '{his} is fainting!', 'Queen of this!', 'Show-off! (I love it)', 'Iconic!', 'Too good!'];
  W.praise = function () { return S.t(W.PRAISE[(Math.random() * W.PRAISE.length) | 0]); };

  /* Letters. Each is a list of paragraphs; the last one is the signature. */
  W.LETTERS = [
    { id: 'eyes', title: 'You, through my eyes', stamp: '💛', body: [
      'My {nick},',
      "I need you to understand something, and I need you to stop rolling your eyes at me while I say it.",
      "You walk into a room and the room rearranges itself around you. Not because you're loud, but because you're the kind of light people lean toward without realising they're doing it. I've watched it happen. I've watched myself do it.",
      "You notice the quiet ones. You remember the small things people forget they ever told you. You're kind in a way that costs you something, and you keep doing it anyway. Do you know how rare that is? I do. I check, every day, and it's still you.",
      "And you're beautiful. Not the mirror kind, although that too, devastatingly. The kind that's in the way you tilt your head when you're thinking, the way you laugh before the punchline because you already know it's going to be good.",
      "If you ever forget any of this, come back and read it again. It'll still be true. I'll make sure of it.",
      'Yours, in every way that counts,',
      '{his}'
    ] },
    { id: 'dark', title: 'The things I would do', stamp: '🖤', body: [
      '{her},',
      "I should probably be gentler with how I say this. I'm not going to be.",
      "I would tear the sky down for you. I would learn every language just to hear you say my name in all of them. I would stand outside a burning house and walk back in, if you were the one still inside.",
      "People say love should be calm. Maybe theirs is. Mine looks at you across a crowded room and goes very, very quiet, because everything in me is pointed at one person and it's you. It's always you.",
      "I don't want to be the one you think about sometimes. I want to be the reason you can't sleep, and the arms you fall asleep in anyway.",
      "So be careful what you ask me for. I'll give it to you. Every time. Without thinking twice.",
      'Hopelessly, dangerously yours,',
      '{his}'
    ] },
    { id: 'hard', title: 'For the heavy days', stamp: '🌙', body: [
      '{nick},',
      "This one is for the days when the world feels like it's leaning on you. When you're tired of being the strong one, when you feel behind, or not enough, or too much.",
      "Listen to me. You don't have to earn rest. You don't have to be cheerful to be loved. You don't have to have the answer today, or tomorrow, or at all.",
      "Some days surviving is the whole achievement. I'm proud of you on those days too. Maybe most of all on those days, because I know what they cost you.",
      "I'm here. Call me, text me, or just sit next to me and say nothing. I'm not going anywhere. You could push and I wouldn't move. You could hide and I'd find you, and then I'd sit quietly until you were ready.",
      "The storm always passes. You stay. And you're still the brightest thing I know.",
      'Always, always on your side,',
      '{his}'
    ] },
    { id: 'you', title: 'A letter you should write to yourself', stamp: '🌷', body: [
      'Dear {her},',
      "I'm borrowing your voice for this one, because sometimes you need to hear it from yourself.",
      "I'm proud of you. For the things nobody saw. For getting up on the mornings it would have been easier not to. For being soft in a world that keeps trying to make you hard.",
      "I'm allowed to take up space. I'm allowed to want things, big things, and to go after them without apologising for how much I want them.",
      "My worth isn't something I have to keep earning. It was there before I did anything. It'll be there on the days I do nothing at all.",
      "I am not too much. I'm exactly enough. And the right people, the ones who matter, have always known that.",
      "(And for the record, he wrote this down so you'd have it. But every word of it is yours.)",
      'With love, from you, and from',
      '{his}'
    ] },
    { id: 'first', title: 'The moment I knew', stamp: '✨', body: [
      '{her},',
      "Can I confess something? I was gone for you embarrassingly early. Like, unreasonably early. I've stopped pretending otherwise.",
      "In every good book there's a moment where he looks at her and the whole world goes silent. I used to think writers made that up. Then you looked at me, and the world went silent, and I've been chasing that silence ever since.",
      "I love the way you look when you're concentrating. I love the way you look when you're laughing too hard to finish a sentence. I love the way you look when you're annoyed with me and trying very hard not to smile. That last one is my favourite.",
      "You make me nervous in the best way. You make me want to be someone who deserves the way you look at me.",
      'So, for the record: you have me. You had me from hello. You will have me long after goodbye stops being a word we use.',
      'Hopelessly yours,',
      '{his}'
    ] },
    { id: 'here', title: "I'm here. That's the whole letter.", stamp: '🤍', body: [
      '{nick},',
      "No poetry in this one. Just the truth, plainly.",
      "I'm here. When it's good and when it's ugly. When you're glowing and when you're crying in the bathroom with the tap running so nobody hears. I hear. I'm here.",
      "You never have to perform for me. You never have to be okay for me. You don't have to be anything at all, except here, with me, exactly as you are.",
      "Whatever it is, we'll carry it together. You take one end, I'll take the heavier one, and you don't get a say in which end is mine.",
      'Here, now, and every day after,',
      '{his}'
    ] }
  ];

  /* "Open when..." envelopes. */
  W.OPEN_WHEN = [
    { when: "you're sad", icon: '🌧️', text: [
      'Hey. Come here. No, closer.',
      "You don't have to explain it, or fix it, or be brave about it. Sad is allowed. Let it sit next to you for a bit; it's not staying forever.",
      "Here's what's still true, even right now: you are loved, loudly and completely. You are not a burden. You are somebody's favourite person, and that somebody is writing this with his whole chest.",
      'Make something warm to drink. Wrap yourself in something soft. Then message me, even if all you send is one sad emoji. Especially then.'
    ] },
    { when: "you can't sleep", icon: '🌙', text: [
      "Shh. The whole world is resting. You're allowed to rest too.",
      'Breathe in for four. Hold it for four. Out for six. Again. One more time, for me.',
      "Whatever's spinning in your head can wait until morning. It will be smaller in the daylight. Most things are. Except how I feel about you. That one stays exactly this size.",
      "Picture me next to you, humming something badly, one hand in your hair. Close your eyes. Goodnight, {nick}. I'll see you in the morning, or in a dream, whichever gets to you first."
    ] },
    { when: 'you miss me', icon: '💌', text: [
      "I miss you too. More, actually. I've done the maths and I'm right.",
      'Distance is just an irritating amount of space between me and the only person I want to be next to.',
      "Look up for a second. Same sky I'm under. Same moon. Same me, thinking about you, probably at this exact moment.",
      "Now send me a picture of your face. That's not a request. It's a medical emergency."
    ] },
    { when: 'you doubt yourself', icon: '🌱', text: [
      "Listen to me very carefully: the voice telling you that you can't is lying to you. I've met you. I know.",
      "You've done hard things before. You've learnt what you didn't know, survived days you thought would break you, and stayed kind when it would have been so much easier not to.",
      "You don't have to be fearless. You just have to take the next small step. Shaking is allowed. Shaking and going anyway is the bravest thing there is.",
      "And if it doesn't go perfectly? I'll still be there. The loudest one in the room. Embarrassingly loud. You'll pretend you don't know me. I'll keep cheering."
    ] },
    { when: 'you feel like too much', icon: '🌊', text: [
      'You are not too much.',
      "You feel things deeply. You love loudly. You care so hard it spills over the edges. Those aren't flaws, {nick}. That's what it looks like when someone is fully alive.",
      "Anyone who ever made you feel like you needed to shrink was simply too small to hold you.",
      "I'm not. Bring all of it. The big feelings, the bad days, the three-in-the-morning thoughts. I want every version of you, and I want them at full volume."
    ] },
    { when: 'you need to hear you did well', icon: '🏆', text: [
      'You did well.',
      "I mean it. Not \"well, considering\". Not \"well, for you\". Well. Fully. Completely.",
      "I know how much you put into things nobody claps for. I see it. I've always seen it.",
      "So take a second. Breathe. Be proud of yourself out loud for once. I already am. I've been proud of you this whole time."
    ] },
    { when: 'you need a laugh', icon: '😂', text: [
      "Imagine a {animal} in a tiny tie, sitting very seriously at a desk, refreshing its phone every four seconds. That's me when you don't text back.",
      "Why did the {flower} refuse to date anyone else? Because it was already rooted for someone. (That was terrible. You're smiling though. I can tell.)",
      "Also, I practise compliments in the mirror so I'm smooth when I see you. It has never once worked. You look at me and I forget all of them.",
      "There. You smiled. Mission accomplished. You're welcome. I accept payment in kisses."
    ] },
    { when: "you're happy", icon: '🌞', text: [
      'YES. Tell me everything. Every detail. Do not leave anything out.',
      'Your happiness is my favourite thing to watch. It gets on everyone around you, like glitter.',
      "Remember exactly how this feels. Fold it up and keep it somewhere safe, for the days you'll need it.",
      "Proud of you, happy for you, and completely, embarrassingly obsessed with you. Have the best day, {nick}."
    ] }
  ];

  /* The jar: 22 things he adores about her. The last one is always last. */
  W.REASONS = [
    'The way you laugh at your own jokes before you finish them.',
    "How you remember the tiny things people tell you.",
    'Your kindness, especially when nobody is watching.',
    "The way your face lights up when you talk about something you love.",
    'How you make even boring errands feel like an adventure.',
    'Your stubbornness. Yes, really. It means you never give up.',
    'How safe I feel when I\'m with you.',
    'The way you look when you\'re concentrating.',
    'You make the people around you feel seen.',
    'Your taste in everything. (Including me. Excellent choice.)',
    "How you're brave even when you're scared.",
    'The sound of your voice when you say my name.',
    'How you care about people so fiercely.',
    "You're the first person I want to tell everything to.",
    'Your hugs. They should be prescribed by doctors.',
    'The way you get excited about small, silly things.',
    'How honest you are, even when it\'s hard.',
    "How you make every place feel like home.",
    "Your smile. It ruins my concentration. Daily.",
    'How you keep growing and still stay completely you.',
    "I could listen to you talk about anything for hours.",
    'You make me want to be better, without ever asking me to.'
  ];
  W.LAST_REASON = "Because you're {her}. That's the whole reason.";

  /* Scratch coupons. */
  W.COUPONS = [
    ['A whole day of {his}', 'Phone away, all yours, your plan.'],
    ['Breakfast in bed', 'Made with love and questionable skills.'],
    ['Food of your choice', 'You pick, I pay, no complaints.'],
    ['Unlimited hug refill', 'Never expires. Use it daily.'],
    ['One movie night', 'You choose the film. I bring the snacks and the blanket.'],
    ['A surprise date', "You'll find out when you find out. Dress cute (you always do)."]
  ];

  /* Worry pop: a worry, and what it turns into when she pops it. */
  W.WORRIES = [
    ["I'm not enough", "You are more than enough. You always were."],
    ["I'm behind in life", "There's no deadline on becoming yourself."],
    ['I look bad today', "Impossible. Your face doesn't have an off switch."],
    ['I talk too much', 'I could listen to you forever.'],
    ['I messed up', 'Mistakes mean you tried. Trying is brave.'],
    ['Nobody cares', '{his} cares. Loudly. Constantly.'],
    ["I'm too much", "You're the perfect amount of wonderful."],
    ["I'm so tired", 'Rest. You have nothing to prove today.'],
    ["I'm not pretty enough", "You're the prettiest thought in my head."],
    ["What if I fail?", 'Then you learn, and you try again. I\'ll be right here.'],
    ["I'm annoying", "You're adorable. Different thing entirely."],
    ['I overthink everything', 'It means you care deeply. That\'s a gift.'],
    ["I'm not smart enough", "You're brilliant. I've watched you figure things out."],
    ["I don't deserve it", 'You deserve every good thing coming to you.'],
    ['Bad day', 'Bad days end. You stay wonderful.'],
    ["I can't do it", "You've done hard things before. You can do this one."],
    ["I'm alone", "Never. I'm one message away, always."],
    ['Everyone is better', "Nobody else gets to be you. That's your superpower."],
    ['I feel ugly', "You're beautiful. Ask literally anyone. Ask me twice."],
    ["I'm a burden", 'Loving you has never once felt heavy.']
  ];

  /* Star wish: one line per constellation. */
  W.STARS = [
    'Of all the stars, you\'re the one I\'d wish on every night.',
    "Some lights take years to reach us. Yours reached me instantly.",
    'You are made of the same stuff as stars. It shows.',
    'If I could rearrange the sky, every constellation would spell your name.',
    'The universe made a lot of beautiful things. Then it made you and showed off.',
    "Wherever you are tonight, I hope you look up and know you're loved.",
    "You're my north star. Every road I take leads back to you.",
    'The sky is huge and full of wonders, and I still only see you.'
  ];

  /* Daily bloom: one line per day of the week-long growth. */
  W.BLOOM = [
    'Day 1: a seed. Every beautiful thing starts small, just like every brave thing.',
    'Day 2: a sprout. Growing slowly is still growing.',
    'Day 3: two leaves. You don\'t have to bloom every day to be beautiful.',
    'Day 4: a bud. Good things are on their way to you.',
    'Day 5: almost. Look how far you have come.',
    'Day 6: first petals. See? Patience looks gorgeous on you.',
    'Day 7: full bloom. Just like you. Always, just like you.'
  ];

  /* Meadow: the lines behind each little discovery. */
  W.MEADOW = {
    petals: [
      'You make my heart do that thing where it forgets how to behave.',
      "I'd pick you in every lifetime.",
      "You're the softest part of my day.",
      'Your smile could grow a garden.',
      "Thinking about you is my favourite hobby.",
      "You're beautiful. Just thought you should hear it again.",
      'Everything is better when you\'re in it.',
      "You're my favourite notification.",
      'I adore you, in every mood and every weather.',
      "You're the reason I believe in good things.",
      "I'd follow you anywhere, even to the grocery store at 11 pm.",
      "Home isn't a place. It's you.",
      "You're the plot twist I'm grateful for every single day.",
      'Last petal. And yes, the answer is always: loves me.'
    ],
    hidden: [
      'Found one! It was keeping a secret: {his} talks about you all the time.',
      'This one was guarding a single {flower} for you.',
      "This one says you're its favourite human. It has excellent taste.",
      'Shy one. Just like {his} was, the first time he saw you.',
      'All five found! They all agree: you\'re the cutest person in the meadow.'
    ],
    gifts: [
      'An orange for you. In {animal2} language, that means: you are my sunshine.',
      'Another one! They save the sweetest for you.',
      'They balanced this one very carefully. Effort is a love language.',
      'Fourth orange. They are absolutely showing off for you.',
      'Last one. The whole spring is officially in love with you.'
    ],
    pebbles: [
      'A pebble for you. In penguin, that means: I choose you.',
      "Another one. I'd choose you again.",
      'The smoothest one on the whole beach, only for you.',
      'He walked very far for this one. You are worth every step.',
      'Five pebbles: one for every time today I wished you were here.'
    ],
    letters: { S: 'Sweetest person I know.', A: 'Absolutely gorgeous.', C: 'Cutest human alive.', H: 'Home, wherever you are.', I: 'Impossible not to adore.', E: 'Everything, to me.', R: 'Radiant. Always.', Y: 'Yours, always.', O: 'One of a kind.', U: 'Unbelievably lovely.', N: 'Never stop being you.', L: 'Loved, so loved.', M: 'My favourite person.', D: 'Dazzling.', T: 'Too lovely for words.', B: 'Beautiful, inside and out.', K: 'Kindest heart.', G: 'Gorgeous.', P: 'Pretty and powerful.', V: 'Very, very adored.', J: 'Joy, in human form.', Z: 'Zero flaws detected.', F: 'Forever my favourite.', W: 'Wonderful, wonderful you.', Q: 'Queen of my heart.', X: 'eXtra special.' },
    note: [
      'You found everything.',
      "Every petal, every little friend, every gift. Of course you did. You're the kind of person who notices beautiful things, and maybe that's why you're so beautiful yourself.",
      "I made this place so that whenever the world feels too loud, you'd have somewhere soft to go. A field of {flowers}, a spring full of warm water and silly {animals}, and a note at the end telling you the truth:",
      "You are loved, {nick}. On your best days and your hardest ones. Here, and everywhere, always.",
      'Come back whenever you need to. It will always be here, and so will I.'
    ]
  };

  /* Words that float in the 3D world (English first; the world also uses the flower languages). */
  W.WORLD_FINALE = "You found all fifty-five. Every flower, every fish, every fluffy animal in here was made with you in mind. You're my favourite thing in every world, {her}.";

  /* Small helper: a letter's letters, for floating 3D initials. */
  W.nameLetters = function () { return S.P.her.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 8).split(''); };

  return W;
})();
