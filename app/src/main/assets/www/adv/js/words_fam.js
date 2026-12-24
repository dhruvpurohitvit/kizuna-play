/* Every sentence in the app that talks to them. {her} is their name, {nick} is what you call them (Mom, Dad, Didi...),
   {his} is your name, {kid} is what you are to them (son, little sister...), {rel} is what they are (mom, dad, brother, sister).
   One pack of words per relation: mom, dad, big (big brother or sister), little (little brother or sister).
   Appreciation, gratitude and a lot of gentle teasing. No apologies, no invented memories. */
window.WORDS = (function () {
  var PACKS = {};

  /* ======================= MOM ======================= */
  PACKS.mom = (function () {
    var W = {};

    /* One line a day on the home screen. */
    W.DAILY = [
      "Good morning, {nick}. Today you are not in charge of anyone's happiness but your own.",
      'You built a whole person from scratch. Everything else on your to-do list is small by comparison.',
      "Sit down with your tea while it's still hot. Just once. For science.",
      'Whatever you are worrying about right now, you have already survived worse, and you did it in slippers.',
      "Somewhere in me there's a voice that says \"eat something proper\". It's yours. It's always yours.",
      'The house runs on you. Today, let it run on someone else for an hour.',
      "You're allowed to be proud of yourself. Not on someone's behalf. Just yourself.",
      'Reminder: you are a person too, not only a mother. That person deserves a nice day.',
      "Everything good in me has your handwriting on it.",
      'You taught me how to be brave by pretending you weren\'t scared. I noticed. Thank you.',
      "Today, {nick}, the official job description is: be looked after.",
      'If kindness were money, you would own the street. Probably the city.',
      "You are the only person who can find something I have already looked for twice.",
      "There's no award for the things you do. So consider this the award.",
      'You are softer than you let people see, and stronger than you let yourself believe.',
      "Drink some water. Yes, I'm saying it to you for once.",
      'I still check my reflection for your approval before I leave the house. In my head, you always nod.',
      "You don't have to fix anything today. Just be {nick}. That has always been enough.",
      'Your laugh is the sound of home. Do more of it today.',
      'Some people have superpowers. You have intuition, and it has never once been wrong.',
      "You gave me roots and then you gave me wings, and you never once asked for either back.",
      "Every \"reached safely?\" message is a love letter. I read every single one.",
      "The world got a little bit luckier the day you became somebody's mother.",
      'You make ordinary food taste like a celebration. That is not a skill. That is magic.',
      "Rest is not laziness. You have earned a lifetime of it. Start with ten minutes.",
      "If I turn out to be even half of you, I'll have done very well.",
      'Your hands have done a thousand invisible things. Today they deserve a break.',
      'Nobody worries like you do, and nobody loves like you do. Same root.',
      'Thank you for every lunchbox, every lecture, every late night. All of it landed.',
      "You're not getting older. You're becoming vintage. Very valuable. Do not sell.",
      "{his} says hi, and that you're the best. That second part is not up for debate.",
      'Look up tonight. Same moon you used to point out to me. Still yours.'
    ];

    /* The last line of every game and adventure: the child, to her. */
    W.ENDINGS = [
      "You won, {nick}. Of course you did. You've been winning at the hardest game there is, raising me, for years.",
      "I've met a lot of people. Smart ones, funny ones, brave ones. None of them come close. You set the bar, and you set it ridiculously high.",
      "People ask where I got my stubbornness. I just point at you and smile.",
      "There are heroes in every story I love. None of them packed lunches at six in the morning. You did. Every day. That's the real hero stuff.",
      "If I ever become someone good, it will be because I spent years watching you be good when nobody was clapping.",
      "You held my hand across every road until I was ready to cross alone. I'm still holding it, {nick}. Just quieter now.",
      "Every version of me, the tiny one, the moody one, the one who forgot to call, has been loved by you. That's a superpower.",
      "I don't say it enough, so I'm putting it in a game where you can't escape: thank you. For everything. For all of it.",
      "You worried so that I didn't have to. Let me do the worrying for a while. You've earned the day off.",
      "There is no detective in the world who could find a better mother. I've checked. Case closed.",
      "Your love never needed a reason or a reward. That's how I knew it was the real thing.",
      "Somewhere inside me there's a version of your voice saying \"take a jacket\". I always take the jacket now.",
      "You made a home out of a house, a meal out of almost nothing, and a person out of me. Not bad, {nick}. Not bad at all.",
      "I used to think you knew everything. Now I know you just loved me enough to figure it out as you went.",
      "If I could give you back every hour of sleep you lost on me, you'd sleep for about three years. Start whenever you like.",
      "The best thing I ever did was get you as my mother, and I didn't even have to do anything. Luckiest {kid} alive.",
      "You are the first face I ever saw and still the one I look for when something good happens.",
      "Every time I'm kind to a stranger, that's you. Every time I don't give up, that's you too.",
      "No matter how old I get, part of me will always be the kid running to show you something. Look, {nick}. Look what I made you.",
      "Other people have role models. I just have you, and that turned out to be more than enough.",
      "You have never once made me feel like too much. Now let me tell you: you are never, ever too little.",
      "One day they'll write stories about mothers like you. Until then, this app will have to do.",
      "I owe you everything, and the only payment you ever wanted was for me to be happy. So: I'm happy. Look what you did.",
      "If love were a place, it would smell like your kitchen and sound like you humming."
    ];



    /* Only three letters. Each is a list of paragraphs; the last one is the signature. */
    W.LETTERS = [
      { id: 'thanks', title: 'The thank-you I never said properly', stamp: '💛', body: [
        'Dear {nick},',
        "I've said thank you to you a thousand times, usually with my mouth full or on my way out of the door. This is me saying it properly, sitting still, meaning every word.",
        "Thank you for the things I noticed and, mostly, for the things I didn't. The bills you worried about so I wouldn't have to. The tiredness you hid behind a smile. The plans you quietly put on a shelf so mine could happen.",
        "I used to think mothers were just like that, as if it came free with the job. It doesn't. You chose it, every single day, again and again, even on the days nobody said thank you. Especially on those days.",
        "So here it is, in writing, where you can read it as many times as you like: you did a beautiful job. You are doing a beautiful job. And I am so, so proud to be yours.",
        'Your {kid}, always,',
        '{his}'
      ] },
      { id: 'you', title: 'You, before you were "Mom"', stamp: '🌷', body: [
        '{her},',
        "I'm using your name for this one, because before you were anybody's mother, you were you. A girl with her own dreams and favourite songs and a whole life ahead of her.",
        "I don't think anyone thanks that girl enough. She's the one who decided to be brave. She's the one who gave up sleep and hobbies and quiet afternoons and never once sent me the bill.",
        "She's still in there. I see her when you laugh at something silly, when you sing in the kitchen, when you talk about something you love and your whole face changes.",
        "So this is a letter for her: you are allowed to want things for yourself. You are allowed to rest, to be a little selfish, to be a person and not only a parent. You have more than earned it.",
        'With all my love, to both of you,',
        '{his}'
      ] },
      { id: 'hard', title: 'For the heavy days', stamp: '🌙', body: [
        '{nick},',
        "This one is for the days when you're tired of being the strong one. When the house is loud and nobody notices how much you're carrying. When you wonder if you did enough.",
        "Listen to me, the way I had to listen to you all those years: you did enough. You are enough. You have always, always been enough.",
        "You don't have to hold everything together today. Put some of it down. Let other people carry it for a bit. Let me carry it. I'm taller now, remember?",
        "And if nobody says it today, I will: thank you, I see you, and I love you more than any game or letter could ever hold.",
        'Always on your side, the way you were always on mine,',
        '{his}'
      ] }
    ];

    /* "Open when..." envelopes. */
    W.OPEN_WHEN = [
      { when: 'you miss me', icon: '💌', text: [
        "I miss you too. Even when I forget to call, I'm thinking about you. Usually when I'm eating something that isn't as good as yours.",
        "Distance is just a lot of road between me and the person who taught me how to tie my shoes.",
        "Look at the sky for a second. Same one I'm under. Same moon you used to point at for me.",
        "Now call me. Yes, you can be the one who calls first. I'll pick up. I promise this time I'll pick up."
      ] },
      { when: "you're tired", icon: '🌙', text: [
        "Sit down. No, properly. Feet up. That's an order from the person you raised to be bossy.",
        "Whatever is left on the list can wait until tomorrow. The dishes will not run away. The world will not fall apart in one evening.",
        "You've been taking care of everyone for so long that you forget you're allowed to be taken care of too.",
        "Make yourself something warm. Put on something soft. Close your eyes for ten minutes. Goodnight, {nick}. You did so much today."
      ] },
      { when: 'you doubt yourself', icon: '🌱', text: [
        "You raised a whole human being, {nick}. Do you know how hard that is? There's no manual. You wrote one as you went, and it worked.",
        "Every time you thought you didn't know what you were doing, you did it anyway. That's not luck. That's courage.",
        "The voice that tells you you're not enough is lying. I'm living proof that you were more than enough.",
        "So whatever it is, go and do it. Shaking is allowed. I'll be the loudest one cheering, the way you always were for me."
      ] },
      { when: 'you need a laugh', icon: '😂', text: [
        "Remember: you are the only person on earth who can shout my full name from another room and make me stand up straight instantly. That's real power.",
        "Also, you have a sixth sense for exactly when I'm about to do something stupid. Scientists should study you.",
        "Picture a {animal} in an apron, very seriously telling another {animal} to wear a sweater because it's 'a bit chilly'. That's you. That's exactly you.",
        "There. You smiled. I can tell. You do this little thing with your eyes. I've known it my whole life."
      ] },
      { when: "you're proud of me", icon: '🏆', text: [
        "Then you should know: every good thing I do has your fingerprints all over it.",
        "When people say I'm kind, they're talking about you. When they say I'm hard-working, that's you too. I'm basically a walking advertisement for your parenting.",
        "So the proud feeling? Keep half of it for yourself. Actually, keep most of it.",
        "Thank you for believing in me before I had given anyone a single reason to."
      ] }
    ];

    /* The jar: 22 reasons she's the best. The last one is always last. */
    W.REASONS = [
      'You can tell exactly how my day went from the way I say "hi".',
      'You always save the best piece for someone else and pretend you prefer the burnt one.',
      'Your "reached home?" messages, even when I am clearly fine.',
      'The way you make any kitchen smell like home in about four minutes.',
      'You are terrifying in an argument and the softest person alive five minutes later.',
      'You believed in me before there was any evidence.',
      'Your hugs fix things doctors cannot.',
      'You remember everyone\'s birthday, allergies and favourite sweets.',
      'You never let anyone leave your house hungry. Ever. Not once.',
      'You can find anything. Lost keys, lost socks, lost confidence.',
      'You taught me manners by example, not by lectures. Okay, also by lectures.',
      'You are funnier than you get credit for. Much funnier.',
      'You worry about everyone and let nobody worry about you. (We are working on that.)',
      'The way you laugh until you cry at the silliest things.',
      'You made a hundred hard days look easy so I would never be scared.',
      'You are brave in ways nobody ever thanks you for.',
      'Your advice is annoyingly, consistently right.',
      'You make strangers feel like family within ten minutes.',
      'You still call me by the nickname nobody else is allowed to use.',
      'You never stopped learning, growing or trying something new.',
      'Your kindness is the loudest thing about you, and you never even raise your voice.',
      'You loved me on my worst days just as much as on my best ones.'
    ];
    W.LAST_REASON = "Because you're my {nick}. That's the whole reason, and it's enough.";

    /* Scratch coupons. */
    W.COUPONS = [
      ['A whole day off', "No cooking, no cleaning, no worrying. {his} handles everything. (Supervision allowed.)"],
      ['Breakfast in bed', 'Made with love and questionable skills. Tea included, exactly how you like it.'],
      ['One long phone call', "No rushing, no \"I'll call you back\". As long as you want to talk."],
      ['Unlimited hug refill', 'Never expires. Redeem daily. Bonus hug if you ask twice.'],
      ['Your film, your snacks', "You pick the movie. Nobody checks their phone. Nobody falls asleep. (I'll try.)"],
      ['A day out, just us', "Anywhere you like. {his} drives, pays and carries the bags."]
    ];

    /* Worry pop: a worry, and what it turns into when she pops it. */
    W.WORRIES = [
      ['Did I do enough?', 'You did more than enough. Look at what you made.'],
      ["I'm getting old", "You're getting wiser. Also, you look great."],
      ['I nag too much', "It's called caring loudly. I heard every word."],
      ['I made mistakes', 'Every parent does. You loved me through all of them.'],
      ['Nobody helps me', "{his} is helping. Starting now. Officially."],
      ['Are they okay?', "Your kids are okay. You taught them how to be."],
      ["I'm so tired", 'Rest. The world can wait one cup of tea.'],
      ["I'm not needed", 'You are needed every single day. Just differently now.'],
      ['I worry too much', 'It means your heart is enormous. Let it rest a little.'],
      ['Did I say the right thing?', "You usually did. And when you didn't, love covered it."],
      ['I gave up my dreams', "It's not too late for new ones. Go and find them."],
      ["I'm alone", "Never. I'm one call away. Always."],
      ['The house is a mess', "It's a home. Homes are allowed to look lived in."],
      ['Money is tight', 'We have each other. That has always been the richest part.'],
      ["I'm forgetful", "You remember everything that matters. Like my favourite food."],
      ["I'm not good with phones", "You're good with people. Much harder skill."],
      ['I look tired', 'You look like someone who loves a lot. Beautiful.'],
      ["What if they don't call?", "They will. And if they forget, call them. They'll be happy."],
      ['I could have done better', "You did your best with what you had. That's everything."],
      ['Who takes care of me?', "We do now. It's our turn. Let us."]
    ];

    /* Star wish: one line per constellation. */

    W.PETALS = [
      'You are the warmest part of every day.',
      "I'd pick you as my mom in every lifetime.",
      'Your smile could grow a garden.',
      'Everything I know about kindness, I learnt from you.',
      'You make every room feel safe.',
      'You are beautiful. Somebody should tell you more often.',
      "Your cooking is the only thing I'm homesick for. Well, that and you.",
      'You never once gave up on me.',
      'I love you, in every mood and every weather.',
      "You're the reason I believe in good people.",
      "I'd follow your advice anywhere. Eventually. After arguing.",
      "Home isn't a place. It's you.",
      'You are stronger than you know and softer than you show.',
      'Last petal. And yes, the answer is always: loved. Completely.'
    ];
    return W;
  })();

  /* ======================= DAD ======================= */
  PACKS.dad = (function () {
    var W = {};
    W.DAILY = [
      "Morning, {nick}. Today you are officially allowed to do nothing useful. Nothing at all.",
      'You fixed everything in our house except your habit of never resting.',
      'Every time I check something twice before I leave, I hear your voice. Every single time.',
      "You worked so hard, so quietly, that I didn't even notice until I grew up. I notice now.",
      'You taught me that being strong and being gentle are not opposites.',
      'Your jokes are terrible. Please never, ever stop.',
      "The world feels safer knowing you're in it.",
      'Somewhere in me there\'s a voice saying "do it properly or don\'t do it at all". It\'s yours.',
      "You don't always say it out loud, but I always know. I hope you know it too.",
      "Take a break, {nick}. The house won't fall down. You built it too well.",
      'You carried so much on those shoulders, and you still made room for me up there.',
      'Everything I know about showing up, I learnt from watching you.',
      "You never needed to be perfect. You just needed to be there, and you always were.",
      "If I become half the person you are, I'll have done very well.",
      "Drink some water. Eat something that isn't a snack you grabbed standing up.",
      'Your advice is right ninety per cent of the time. The other ten per cent became great stories.',
      'Proud of you, {nick}. Dads never hear that enough.',
      'Some heroes wear capes. Mine wears the same comfortable shoes he has had for ten years.',
      'Your quiet way of caring is the loudest thing in our family.',
      'You gave me roots and wings, and you never once asked for either back.',
      "{his} says you're the best. That is not up for debate.",
      'Look up tonight. Same stars you used to name for me. (I know you made some of them up.)',
      "There's no award for the things you do. So consider this the award.",
      'Rest is not laziness. You have earned a lifetime of it. Start with ten minutes.'
    ];
    W.ENDINGS = [
      "You won, {nick}. Of course you did. You've been quietly winning for all of us for years.",
      'I used to think you knew how to fix everything. Now I know you just never gave up until it worked. Same result. Even more impressive.',
      'Every good thing in me has your fingerprints on it, even the parts I pretend I figured out myself.',
      "You never asked for thanks, so here it is anyway, in a game where you can't escape: thank you.",
      'People ask where I got my stubbornness. I just point at you and smile.',
      "There's no detective in the world who could find a better dad. I checked. Case closed.",
      'You worked hard so I could have easy days. Let me give you some easy days now.',
      'If love were a sound, it would be your keys in the door at the end of a long day.',
      "I don't need a superhero. I grew up with one. He just never wore the costume.",
      'You were the first person who made me feel brave. You still are.',
      'Luckiest {kid} alive. I did nothing to deserve it. I just got you.',
      'Your hugs are rare and enormous and worth every single wait.',
      "You taught me to stand on my own two feet. I still like knowing you're standing right behind me.",
      "One day they'll write stories about dads like you. Until then, this app will have to do.",
      'No matter how old I get, part of me will always be the kid running to show you something. Look, {nick}. Look what I made you.',
      'If I could give you back every hour of sleep you lost on me, you would sleep for about three years. Start whenever you like.'
    ];
    W.LETTERS = [
      { id: 'thanks', title: 'The thank-you I never said properly', stamp: '💛', body: [
        'Dear {nick},',
        "I've said thanks a thousand times, usually on my way out of the door or with my mouth full. This is me saying it properly, sitting still, meaning every word.",
        'Thank you for the work nobody saw. The early mornings, the long days, and the worries you kept to yourself so the rest of us could sleep.',
        "You don't always say things out loud. I know. But I could always hear it anyway. In the way you checked the locks. In the way you waited up. In the way you were always, always there.",
        'So here it is in writing, where you can read it whenever you like: you did a wonderful job. You are doing a wonderful job. And I am so proud to be yours.',
        'Your {kid}, always,',
        '{his}'
      ] },
      { id: 'strong', title: "You don't have to be strong today", stamp: '🌙', body: [
        '{nick},',
        "You've spent your whole life being the strong one. The one who fixes it, carries it, handles it, and doesn't complain.",
        "This letter is to tell you something nobody tells dads enough: you're allowed to be tired. You're allowed not to have the answer. You're allowed to let someone else take the heavy end for once.",
        "I'm grown up now, and I'm a lot stronger because of you. Let me help. Let me carry some of it. Isn't that what you raised me for?",
        'And if nobody says it today, I will: I see everything you do. Every bit of it. Thank you.',
        'Always on your side, the way you were always on mine,',
        '{his}'
      ] },
      { id: 'you', title: 'You, before you were "Dad"', stamp: '🌷', body: [
        '{her},',
        "I'm using your name for this one, because before you were anybody's father, you were you. A boy with big plans, favourite songs and a whole life ahead of him.",
        'Thank you to that boy. He is the one who decided to grow up a little faster, to be responsible, to put us first, and never once to send us the bill.',
        "He's still in there. I see him when you laugh at your own jokes, when you talk about the old days, when something you love comes on and your whole face changes.",
        'So this is for him: you are allowed to want things for yourself. Hobbies. Rest. Adventures. You have more than earned every one.',
        'With all my love,',
        '{his}'
      ] }
    ];
    W.OPEN_WHEN = [
      { when: 'you miss me', icon: '💌', text: [
        "I miss you too. Even when I forget to call, I'm thinking about you, usually while I'm doing something exactly the way you taught me.",
        'Distance is just a lot of road between me and the person who taught me how to ride a bike.',
        "Look at the sky for a second. Same one I'm under.",
        "Now call me. Yes, you can call first. I'll pick up. I promise this time I'll actually pick up."
      ] },
      { when: "you're tired", icon: '🌙', text: [
        "Sit down. Properly. Feet up. That's an order from the person you raised to be bossy.",
        "Whatever is left on the list can wait until tomorrow. Nothing is going to break tonight. And if it does, it'll keep.",
        "You've been looking after everyone for so long that you forget you're allowed to be looked after too.",
        'Make something warm. Put on something you like. Goodnight, {nick}. You did so much today.'
      ] },
      { when: 'you need a laugh', icon: '😂', text: [
        "Remember: you are the only person on earth who can make a joke so bad that it goes all the way round and becomes good again.",
        'Also, you have a sixth sense for exactly when I am about to do something silly. Scientists should study you.',
        "Picture a {animal} in reading glasses, holding the TV remote, refusing to let anyone else touch it. That's you. That's exactly you.",
        'There. You smiled. Don\'t pretend you didn\'t. I know that face.'
      ] },
      { when: "you're proud of me", icon: '🏆', text: [
        'Then you should know: every good thing I do has your fingerprints all over it.',
        "When people say I'm hard-working, they're talking about you. When they say I'm reliable, that's you too.",
        'So keep half of that proud feeling for yourself. Actually, keep most of it.',
        'Thank you for believing in me before I had given anyone a single reason to.'
      ] }
    ];
    W.REASONS = [
      'You can fix almost anything with tape, patience and a bit of muttering.',
      'Your terrible jokes, and the way you laugh at them before the punchline.',
      'You always knew the way, even before phones told us.',
      'You made the hard things look easy so I would never be scared.',
      'Your "reached home?" message, even when I am obviously fine.',
      'You taught me to stand up straight, shake hands firmly and mean what I say.',
      'You never let anyone leave the house without checking they had everything.',
      'Your quiet pride. I always saw it, even when you tried to hide it.',
      'You worked so hard and never once made us feel the weight of it.',
      'Your advice is annoyingly, consistently right.',
      'You make strangers feel welcome in about two minutes.',
      'The way you get excited about the weirdest, smallest things.',
      'You believed in me before there was any evidence.',
      'Your hugs are rare and absolutely world-class.',
      'You can sleep anywhere, any time, especially during films.',
      'You taught me that real strength is being kind when you don\'t have to be.',
      'You remember how everyone takes their tea.',
      'You are funnier than you get credit for. Much funnier.',
      'You show love by doing, not saying, and you never stop doing.',
      'You kept every promise you ever made me.',
      'You still call me by the nickname nobody else is allowed to use.',
      'You loved me on my worst days just as much as on my best ones.'
    ];
    W.LAST_REASON = "Because you're my {nick}. That's the whole reason, and it's enough.";
    W.COUPONS = [
      ['A whole day off', "No jobs, no fixing, no worrying. {his} handles everything. (Advice allowed.)"],
      ['Your favourite breakfast', 'Made by me, served to you, washing-up included.'],
      ['One long phone call', "No rushing, no \"I'll call you back\". As long as you want to talk."],
      ['I fix something for once', 'Point at anything broken. I will fix it, or at least try very hard.'],
      ['Your film, your remote', "You pick. Nobody changes the channel. You're allowed to fall asleep halfway."],
      ['A day out, just us', '{his} drives, {his} pays, you choose where.']
    ];
    W.WORRIES = [
      ['Did I do enough?', 'You did more than enough. Look at what you built.'],
      ["I'm getting old", "You're getting wiser. Also, still looking sharp."],
      ['I was too strict', "You were careful. I understand that now."],
      ['I made mistakes', 'Every parent does. You loved me through all of them.'],
      ['I worked too much', 'We always knew who you were working for.'],
      ['Are they okay?', 'Your kids are okay. You taught them how to be.'],
      ["I'm so tired", 'Rest. Nothing will break in one evening.'],
      ["I'm not needed", 'You are needed every single day. Just differently now.'],
      ['I worry too much', 'It means you care. Let somebody else worry for a bit.'],
      ["I didn't say it enough", 'We heard it anyway. In everything you did.'],
      ['I gave up my plans', "It's not too late for new ones. Go and find them."],
      ["I'm alone", "Never. I'm one call away. Always."],
      ['Money is tight', 'We have each other. That has always been the richest part.'],
      ["I'm not good with phones", "You're good with people. Much harder skill."],
      ['I could have done better', "You did your best with what you had. That's everything."],
      ['Who takes care of me?', "We do now. It's our turn. Let us."]
    ];
    W.PETALS = [
      'You are the steadiest part of every day.',
      "I'd pick you as my dad in every lifetime.",
      'Your laugh fills up the whole house.',
      'Everything I know about hard work, I learnt from you.',
      'You make every room feel safe.',
      'You are a good man. Somebody should tell you more often.',
      'You never once gave up on me.',
      'I love you, in every mood and every weather.',
      "You're the reason I believe in good people.",
      "I'd follow your advice anywhere. Eventually. After arguing.",
      "Home isn't a place. It's you.",
      'You are softer than you show and stronger than you know.',
      'Thank you for every single thing you never mentioned.',
      'Last petal. And yes, the answer is always: loved. Completely.'
    ];
    return W;
  })();

  /* ======================= BIG BROTHER / BIG SISTER ======================= */
  PACKS.big = (function () {
    var W = {};
    W.DAILY = [
      "Morning, {nick}. Reminder: you're the cool one. You've always been the cool one.",
      "I spent half my childhood copying you. I'm still not finished.",
      'You went first at everything, so I would never have to be scared. I noticed.',
      'You were my first best friend and my first bodyguard.',
      'Thanks for taking the blame that one time. Okay, several times.',
      "You make the whole family laugh. Don't let anyone tell you that isn't a job.",
      "Whatever you're doing today, you're doing it better than you think.",
      "You're allowed to rest. Even the eldest gets tired.",
      'I still ask myself "what would {nick} do?" Usually something brave. Sometimes something ridiculous.',
      "The world is lucky to have you. I'm luckier. I got you up close.",
      'You taught me the important stuff: how to ride a bike, how to talk my way out of trouble, how to be kind.',
      'Nobody can annoy me like you can. Nobody can make me feel better like you can either.',
      "I'm proud of you. The younger one is allowed to say that too.",
      'If anyone gives you trouble today, tell them about me.',
      'You never had a manual for being the eldest. You figured it out anyway.',
      'Your advice is always right. I just take three weeks to admit it.',
      "Drink some water, {nick}. Yes, I'm the one saying it for once.",
      "You're the reason I'm not scared of the dark, the deep end or job interviews.",
      "{his} says you're the best. Don't let it go to your head. (Let it go a little bit.)",
      'Look up tonight. Same sky we used to argue under.',
      'You make growing up look easy. I know it wasn\'t. Thank you for making it look easy for me.',
      'Somewhere in me there is a voice that says "you can do this". It sounds a lot like you.'
    ];
    W.ENDINGS = [
      "You won, {nick}. Obviously. You've been beating me at games since I was old enough to lose.",
      'I followed you everywhere when I was small. I still would, honestly. Just more quietly.',
      'Every good thing in me, I either learnt from you or stole from you. Same thing, really.',
      'You went first so I could go second without being scared. Thank you for every single first.',
      "There's no detective in the world who could find a better {rel}. I checked. Case closed.",
      'Thank you for every secret you kept, every fight you took for me, and every last biscuit you let me have.',
      'You were my first hero, and you didn\'t even have to try. You just had to be older and very slightly cooler.',
      "If I ever turn into someone brave, it's because I grew up watching you do brave things first.",
      "We fought about everything and nothing, and I'd do every single argument again just to grow up next to you.",
      "No matter how old we get, I'll always be the younger one, and you'll always be the one I look up to.",
      'Luckiest {kid} alive. I got the best {rel} without even asking.',
      'You never asked to be a role model. You just were one, every day.',
      'Thank you for making our house loud, funny and impossible to be lonely in.',
      "One day someone will write a story about {rel}s like you. Until then, this game will have to do."
    ];
    W.LETTERS = [
      { id: 'look', title: 'The one I looked up to', stamp: '💛', body: [
        'Dear {nick},',
        "I don't think I ever told you this properly, because younger siblings are legally required to be annoying. But here it is.",
        "When I was small, you were the tallest, smartest, bravest person I knew. I copied the way you walked, the way you talked, the music you liked. I wanted to be you so badly.",
        "I'm older now, and I still look up to you. Not because you're taller, but because you're kind in a way that costs you something, and you keep being kind anyway.",
        "So thank you. For going first. For waiting for me. For letting me tag along even when I was the most irritating person on earth.",
        'Your {kid}, forever,',
        '{his}'
      ] },
      { id: 'saw', title: "Everything you did that nobody saw", stamp: '🌷', body: [
        '{nick},',
        'Being the eldest is a job nobody applies for. You just get it, along with all the responsibility and none of the credit.',
        "I saw it, though. The times you stood up for me. The times you kept the peace. The times you were scared too and pretended you weren't, so I wouldn't be.",
        "You made a lot of things easier for me by doing them first and getting the bruises. I didn't thank you then. I'm thanking you now.",
        'You are a wonderful {rel}. And honestly, you\'re a wonderful person. I\'m proud to be related to you.',
        'Love you (don\'t make it weird),',
        '{his}'
      ] },
      { id: 'hard', title: 'For the heavy days', stamp: '🌙', body: [
        '{nick},',
        "This one is for the days when you're tired of being the strong one. When everyone expects you to have it handled, and you don't, not today.",
        "You're allowed to not have it handled. You're allowed to call me. It doesn't have to be the other way round all the time.",
        "You looked after me for years. Let me look after you for a bit. I'm good at it. I learnt from the best.",
        'Whatever it is, we\'ll sort it out. Together, like always. You and me against the world.',
        'Always on your team,',
        '{his}'
      ] }
    ];
    W.OPEN_WHEN = [
      { when: 'you miss me', icon: '💌', text: [
        "I miss you too. Even the arguing. Especially the arguing.",
        'Distance is just a lot of road between me and the person who taught me every bad word I know.',
        "Look up for a second. Same sky. Same me, probably doing something you'd tell me off for.",
        "Now call me. I'll pick up. I promise this time I'll pick up."
      ] },
      { when: "you're tired", icon: '🌙', text: [
        "Sit down. Feet up. Yes, I'm bossing you around. Payback.",
        'Whatever is left can wait until tomorrow. The world will not fall apart in one evening.',
        "You've been the responsible one for so long that you forget you're allowed to be looked after too.",
        'Goodnight, {nick}. You did enough today. You always do.'
      ] },
      { when: 'you need a laugh', icon: '😂', text: [
        'Remember: you are the only person alive who knows every embarrassing thing I ever did. That makes you either my best friend or my biggest threat.',
        'Picture a {animal} trying to look cool in sunglasses and tripping over its own feet. That\'s me, trying to be you.',
        "Also, you still owe me for that one thing. You know the thing. I haven't forgotten.",
        "There. You smiled. I can tell. You've been doing that same face since we were kids."
      ] },
      { when: 'you doubt yourself', icon: '🌱', text: [
        "Listen to your {kid} for once: the voice telling you that you can't is lying.",
        "I've watched you do hard things my whole life. You were scared then too. You did them anyway.",
        "You don't have to be fearless. You just have to take the next step. I'll be behind you, cheering embarrassingly loudly.",
        'You were my hero first. You are still everybody\'s favourite person in the room.'
      ] }
    ];
    W.REASONS = [
      'You let me tag along, even when your friends thought it was uncool.',
      'You taught me how to ride a bike, and only laughed a little when I fell.',
      'You kept my secrets. All of them. Even the really stupid ones.',
      "You always knew when something was wrong before I said anything.",
      'You stood up for me, every single time.',
      'You make the whole family laugh at dinner.',
      'Your music taste shaped my entire personality.',
      'You went first at everything, so I knew it could be done.',
      'You gave me the last piece. Not always. But sometimes. And I remember every time.',
      'You were the one I ran to when I was scared.',
      'Your advice is annoyingly, consistently right.',
      'You are brave in ways you never get credit for.',
      'You are the only person I can argue with and still love five minutes later.',
      'You never let anyone make me feel small.',
      'You remember my birthday, my favourite food and my worst haircut.',
      'You make hard things look easy.',
      'Your laugh is the most familiar sound in my life.',
      'You still call me by the nickname nobody else is allowed to use.',
      'You grew up to be someone I genuinely admire.',
      'You make every family gathering bearable. And fun.',
      'You are kind to everyone, even when nobody is watching.',
      'You were my first best friend, and you never stopped being one.'
    ];
    W.LAST_REASON = "Because you're my {rel}. That's the whole reason, and it's enough.";
    W.COUPONS = [
      ['One favour, no questions', 'Anything you need. I will not complain. (Out loud.)'],
      ['Your favourite food, my treat', 'You choose, I pay, I don\'t steal from your plate.'],
      ['One long phone call', 'No rushing. As long as you want to talk.'],
      ['Unlimited hug refill', 'Never expires. Redeem whenever you like.'],
      ['Movie night, your pick', 'I will not talk during the film. I will try very hard.'],
      ['A day out, just us', 'Like old times. Your plan, my wallet.']
    ];
    W.WORRIES = [
      ["I'm not doing enough", "You're doing more than enough. I see it."],
      ["I'm behind in life", "There's no deadline on becoming yourself."],
      ['I have to be strong', "Not today. Today it's my turn."],
      ['I made mistakes', 'Mistakes mean you tried. Trying is brave.'],
      ['Nobody helps me', '{his} is helping. Starting now.'],
      ['Everyone depends on me', 'And you can depend on us too.'],
      ["I'm so tired", 'Rest. You have nothing to prove today.'],
      ['I was a bad example', 'You were my best example. Still are.'],
      ['I overthink everything', "It means you care. That's a gift."],
      ["I'm alone", "Never. I'm one message away. Always."],
      ["I'm not good enough", "You're my hero. That's good enough for anyone."],
      ['What if I fail?', "Then you try again, and I'll be cheering."],
      ['Bad day', 'Bad days end. You stay wonderful.'],
      ["I can't do it", "You've done hard things your whole life. You can do this one."],
      ['Everyone is better', "Nobody else gets to be you. That's your superpower."],
      ['Who looks after me?', "Me. It's my turn now."]
    ];
    W.PETALS = [
      "You're the first person I copied and the last one I'd stop copying.",
      "I'd pick you as my {rel} in every lifetime.",
      'Your laugh is the sound of growing up.',
      'Everything brave in me started with you.',
      'You make every room more fun.',
      'You are a wonderful person. Somebody should tell you more often.',
      'You never once left me behind.',
      'I love you, even when you are being annoying. Especially then.',
      "You're the reason I believe in good people.",
      "I'd follow your advice anywhere. Eventually. After arguing.",
      "Home isn't a place. It's wherever you are being loud.",
      'You are stronger than you know and kinder than you show.',
      'Thank you for going first. Every time.',
      'Last petal. And yes, the answer is always: loved. Completely.'
    ];
    return W;
  })();

  /* ======================= LITTLE BROTHER / LITTLE SISTER ======================= */
  PACKS.little = (function () {
    var W = {};
    W.DAILY = [
      'Morning, {nick}. Your {kid} is proud of you. That\'s it. That\'s the message.',
      "You grew up so fast. Please slow down. Actually, don't. I love watching it.",
      "You're braver than I was at your age. Much braver.",
      "Whatever you're scared of today, you've got this. And if you don't, you've got me.",
      "I'll always be on your team. Even when you're wrong. Especially then, and I'll tell you later.",
      "You are not behind. You're exactly on time for your own life.",
      'Somebody very annoying is very proud of you today. It\'s me.',
      'You make the whole family laugh. That is a real talent. Keep it.',
      "Eat something proper today. Not just snacks. I'm watching you.",
      "You're allowed to make mistakes. I made all of them first, so you've got a map.",
      'The world is lucky you\'re in it. I\'m luckier: I got to watch you grow up.',
      "If anyone gives you trouble today, give them my number.",
      'You have a good heart. Protect it. And let other people protect it too.',
      "Remember: you don't have to be perfect. You just have to be you, and you're great at that.",
      "You can call me about anything. Big things, small things, embarrassing things. Especially embarrassing things.",
      'I still think of you as tiny. Please let me. It makes me happy.',
      "You're smarter than you think and kinder than you let people see.",
      "Drink some water, {nick}. {Kid}'s orders.",
      "{his} says you're the best. That's official now.",
      'Look up tonight. Same sky we used to fall asleep under in the back of the car.',
      'Every time you do something brave, I want to tell everyone I know.',
      'You are going to do amazing things. I already have the front-row seat.'
    ];
    W.ENDINGS = [
      "You won, {nick}. I used to let you win. This time you did it all by yourself, and I'm so proud I could burst.",
      "You were tiny once and you followed me everywhere. Now I'm the one who wants to follow you and see what you do next.",
      "There's no detective in the world who could find a better {rel}. I checked. Case closed.",
      "Whatever happens, wherever you go, you'll always have one person in your corner. Loudly.",
      "You're my favourite person to annoy, to protect and to brag about. In that order.",
      'Watching you grow up is the best show I have ever seen. No spoilers, please.',
      "You think I'm the cool one. Plot twist: I learnt half of my best stuff by watching you.",
      "I'd still fight anyone for you. I just use words now, mostly.",
      'Luckiest {kid} alive. I got the best {rel} in the world, and I got to see you first.',
      "You don't need me to be brave any more. I'll stand next to you anyway. Just in case.",
      'You turned out kinder, funnier and stronger than I ever imagined. And I imagined a lot.',
      "Every time you call me with good news, I'm prouder than if it happened to me.",
      "You'll always be my little {rel}, even when you're taller than me. Especially then.",
      "One day someone will write a story about {rel}s like you. Until then, this game will have to do."
    ];
    W.LETTERS = [
      { id: 'proud', title: "I'm proud of you", stamp: '💛', body: [
        'Dear {nick},',
        "I don't say it enough, so I'm writing it down where you can't argue with me: I'm proud of you.",
        "Not just for the big things. For the little ones nobody claps for. The days you kept going when it would have been easier to stop. The times you were kind when nobody was watching.",
        "I've watched you grow from someone who couldn't reach the light switch into someone I genuinely look up to. That's the strangest, best thing that has ever happened to me.",
        'Keep going. Keep being you. I\'ll be here, cheering embarrassingly loudly from the front row.',
        'Your {kid}, forever,',
        '{his}'
      ] },
      { id: 'always', title: "You'll always have me", stamp: '🌙', body: [
        '{nick},',
        'This one is for the days when things go wrong. When you feel lost, or behind, or not good enough, or like nobody understands.',
        "I understand. I promise. I've been there, usually about five years before you, and I came out the other side. You will too.",
        "You can call me. About anything. At any time. I won't lecture you (much). I'll just listen, and then I'll help, and then I'll probably bring food.",
        'You are never on your own. Not for one day of your life. That is a promise.',
        'Always in your corner,',
        '{his}'
      ] },
      { id: 'grow', title: 'Watching you grow up', stamp: '🌷', body: [
        '{nick},',
        "I remember thinking you were the most annoying thing in the house. You followed me everywhere. You copied everything. You told on me. A lot.",
        "And somewhere along the way, without me noticing, you turned into one of my favourite people in the world.",
        "You're funny. You're clever. You're brave in your own way, which is the best way. And you have a heart that I want to protect forever, even though you don't need me to.",
        'So here\'s the deal: you go and have an amazing life, and I\'ll be right here, being proud of you and pretending I\'m not.',
        'Love you (yes, out loud),',
        '{his}'
      ] }
    ];
    W.OPEN_WHEN = [
      { when: 'you miss me', icon: '💌', text: [
        'I miss you too. Even the fighting over the front seat.',
        "Distance is just a lot of road between me and my favourite person to annoy.",
        "Look up for a second. Same sky I'm under. Same {kid}, thinking about you.",
        "Now call me. I'll pick up. I always pick up for you."
      ] },
      { when: 'you doubt yourself', icon: '🌱', text: [
        "Listen to me very carefully: the voice telling you that you can't is lying. I've known you your whole life. I know.",
        "You've already done hard things. You'll do this one too. Shaking is allowed.",
        "And if it doesn't go perfectly? Then we laugh about it, we try again, and I still tell everyone how proud I am.",
        'You are going to be okay. Better than okay. I\'ve seen what you can do.'
      ] },
      { when: 'you need a laugh', icon: '😂', text: [
        'Remember: I know every embarrassing thing you did as a kid. Every single one. I have kept them safe for you. For now.',
        "Picture a tiny {animal} trying very hard to look tough and tripping over its own tail. That's you at age five. Iconic.",
        'Also, you still owe me for all the times I covered for you. The bill is huge. I accept payment in snacks.',
        "There. You smiled. I can tell. You've been doing that same face since you were tiny."
      ] },
      { when: "you're having a hard day", icon: '🌧️', text: [
        "Hey. Come here. You don't have to explain anything.",
        "Hard days happen to everyone. They don't mean you're doing it wrong. They just mean you're doing something.",
        'Get something warm to drink. Put on your comfiest clothes. Text me one word, any word, and I\'ll call.',
        "You've got a {kid} who would cross a city for you. Remember that. I mean it."
      ] }
    ];
    W.REASONS = [
      'You laugh at my jokes, even the bad ones. Especially the bad ones.',
      'You are braver than I was at your age.',
      'You have the biggest heart of anyone I know.',
      'You copied everything I did, and somehow made it better.',
      'You always share your snacks. Eventually. After negotiations.',
      'You are funny without even trying.',
      'You never give up, even when you probably should.',
      'You stand up for your friends.',
      'You make every family dinner louder and better.',
      'You still ask for my advice, even though you ignore it.',
      'You turned out so kind. I am taking a little bit of the credit.',
      'You can make anyone smile in about ten seconds.',
      'You are clever in ways tests could never measure.',
      'You are honest even when it is hard.',
      'You call me when something good happens.',
      'You forgive quickly and love loudly.',
      'You grew up into someone I genuinely admire.',
      'You make me want to be a good example.',
      'Your laugh is the best sound in the house.',
      'You are exactly yourself, and you\'re great at it.',
      'You trust me, and I never want to lose that.',
      'You were the best thing that ever happened to our family.'
    ];
    W.LAST_REASON = "Because you're my little {rel}. That's the whole reason, and it's enough.";
    W.COUPONS = [
      ['One favour, no lecture', 'Anything you need. I will not say "I told you so".'],
      ['Your favourite food, my treat', 'You choose, I pay. Even the expensive dessert.'],
      ['One long phone call', 'No rushing. Tell me everything.'],
      ['Unlimited hug refill', 'Never expires. Redeem whenever you like.'],
      ['Movie night, your pick', 'Even if it is a film I have already seen twelve times.'],
      ['A day out, just us', 'Your plan, my wallet, zero complaints.']
    ];
    W.WORRIES = [
      ["I'm not good enough", "You're more than enough. Always were."],
      ["I'm behind in life", "There's no deadline on becoming yourself."],
      ['I messed up', 'Everyone does. I did it first and worse.'],
      ['Nobody gets me', "I get you. I've been studying you since you were born."],
      ["I'm not as good as my sibling", "Plot twist: I think you're better."],
      ['What if I fail?', "Then you learn, and you try again. I'll be right here."],
      ["I'm so tired", 'Rest. You have nothing to prove today.'],
      ["I'm annoying", "You're my favourite kind of annoying."],
      ['I overthink everything', "It means you care deeply. That's a gift."],
      ["I'm alone", "Never. I'm one message away. Always."],
      ["I can't do it", "You've done hard things before. You can do this one."],
      ['Everyone is better', "Nobody else gets to be you. That's your superpower."],
      ['Bad day', 'Bad days end. You stay wonderful.'],
      ["I don't know what I want", "That's normal. You'll figure it out. You always do."],
      ['I said something dumb', "Welcome to the family. We all do."],
      ['Who has my back?', 'Me. Always. Forever. No exceptions.']
    ];
    W.PETALS = [
      'You make every day more fun.',
      "I'd pick you as my {rel} in every lifetime.",
      'Your laugh is the best sound in the house.',
      "I'm so proud of who you're becoming.",
      'You make every room brighter.',
      'You are a wonderful person. Somebody should tell you more often.',
      'I will always have your back.',
      'I love you, even when you are being annoying. Especially then.',
      "You're the reason I try to be a good example.",
      'You are braver than you think.',
      "Home isn't a place. It's wherever you are being loud.",
      'You are stronger than you know and kinder than you show.',
      "You'll always be my favourite little person.",
      'Last petal. And yes, the answer is always: loved. Completely.'
    ];
    return W;
  })();


  /* ======================= brother and sister get their own words on top of the big/little sets ======================= */
  var OVER = {
    bigbro: {
      DAILY: [
        "Morning, {nick}. You were my first bodyguard, my first coach and my first bad influence. Thank you for all three.",
        'You taught me how to throw, how to lose, and how to get back up looking cool.',
        "I still walk a little taller when I'm next to you.",
        "Big brothers aren't supposed to need looking after. Too bad. I'm doing it anyway today.",
        'Every time someone says I\'m tough, I think: you should meet my brother.',
        'You pretend you\'re not soft. You\'re the softest person I know. Your secret is safe with me (and this app).'
      ],
      ENDINGS: [
        "You won, {nick}. Just like you always did when we were kids. This time I'm actually clapping.",
        'You were the first guy I ever wanted to be like. Turns out that was a good choice.',
        "You never said much, but you always showed up. That's how I knew I had the best big brother there is.",
        "Thanks for teaching me that being strong and being kind can live in the same person. They live in you."
      ],
      LETTERS: [
        { id: 'bro', title: 'To my big brother', stamp: '💙', body: [
          '{nick},',
          "Brothers don't really write letters to each other, so this is going to be weird for both of us. Read it anyway.",
          "You were my first hero. Not the cartoon kind. The real kind, who walked me places, stood in front of me when things got scary, and pretended he didn't care while caring about everything.",
          "You taught me how to fight fair, how to lose without sulking (mostly), and how to look after people without making a big deal of it.",
          "I don't say it, so I'm writing it: I love you, I'm proud of you, and I'm grateful every day that I got you as my brother.",
          'Your {kid},',
          '{his}'
        ] }
      ]
    },
    bigsis: {
      DAILY: [
        "Morning, {nick}. You were my first best friend, my first stylist and my first agony aunt. Thank you for all three.",
        'I borrowed your clothes, your music and your opinions. I\'m keeping all of them.',
        'You were half a parent and half a partner-in-crime. Nobody else could have done both.',
        "Big sisters aren't supposed to need looking after. Too bad. I'm doing it anyway today.",
        "Whenever someone says I'm kind, I think: you should meet my sister.",
        'You make every family thing run, and you still remember everyone\'s favourite snack. How?'
      ],
      ENDINGS: [
        "You won, {nick}. Obviously. You've been the smartest one in every room since before I could talk.",
        'You were the first person who made me feel completely understood. You still are.',
        "You looked after me like a mother and teased me like a sister. I wouldn't change either half.",
        'Thank you for every secret you kept and every bit of advice I pretended to ignore.'
      ],
      LETTERS: [
        { id: 'sis', title: 'To my big sister', stamp: '💗', body: [
          '{nick},',
          "You were the first person I ever looked up to, literally. You were so tall and so grown-up and you knew everything.",
          "You let me into your room when you didn't have to. You told me which battles were worth fighting. You defended me in public and told me off in private, which is exactly the right way round.",
          "You've been half a sister and half a second parent, and you never once complained about the extra job.",
          "So here it is, plainly: thank you, I love you, and I am so proud that the coolest person I know is my sister.",
          'Your {kid},',
          '{his}'
        ] }
      ]
    },
    littlebro: {
      DAILY: [
        "Morning, {nick}. You went from stealing my things to being someone I'd trust with anything. Proud of you, little man.",
        "You're braver than I was. Smarter too. Don't tell anyone I said that.",
        "I taught you how to ride a bike. You taught me how to be patient. Fair trade.",
        "Whatever happens today, you've got a {kid} in your corner. Always.",
        "You're turning into a really good man. I notice. Everybody notices.",
        "Eat properly, sleep properly, call home. That's it. That's the whole lecture."
      ],
      ENDINGS: [
        "You won, {nick}. I can't even pretend I let you. You're just good now.",
        "You used to follow me everywhere. Now I want to follow you and see where you're going. Somewhere great, I think.",
        "You'll always be my little brother, even when you're taller than me. (You might already be. I refuse to check.)",
        "I'd still fight anyone for you. I just hope you never need me to. And I'll be there anyway."
      ],
      LETTERS: [
        { id: 'lbro', title: 'To my little brother', stamp: '💙', body: [
          '{nick},',
          "You were so small once. You copied the way I walked, the way I talked, and you got into all my stuff. It drove me mad.",
          "And now you're growing into someone strong and kind and funny, and I don't know when it happened, but I'm so proud I could burst.",
          "You don't have to have it all figured out. Nobody does. I definitely didn't at your age. Just keep being honest, keep being kind, and call me when it gets hard.",
          "I've got your back. Today, tomorrow, every day after. That's what {kid}s are for.",
          'Love you, little man,',
          '{his}'
        ] }
      ]
    },
    littlesis: {
      DAILY: [
        "Morning, {nick}. You went from stealing my things to being someone I'd trust with anything. Proud of you, little one.",
        "You're braver than I was. Smarter too. Don't tell anyone I said that.",
        "Anyone who makes you feel small has to come through me first.",
        "Whatever happens today, you've got a {kid} in your corner. Always.",
        "You're turning into an incredible woman. I notice. Everybody notices.",
        "Drink water, sleep properly, and never shrink yourself for anyone. That's the whole lecture."
      ],
      ENDINGS: [
        "You won, {nick}. I can't even pretend I let you. You're just brilliant now.",
        "You used to follow me everywhere in my shoes. Now you walk in your own, and you walk them so well.",
        "You'll always be my little sister, even when you're running the world. Especially then.",
        "Whatever you choose, whoever you become, I'll be the loudest one cheering. Embarrassingly loudly."
      ],
      LETTERS: [
        { id: 'lsis', title: 'To my little sister', stamp: '💗', body: [
          '{nick},',
          "You were so tiny once. You wore my clothes, tried my make-up, followed me everywhere and told on me constantly. It drove me mad.",
          "And now you're becoming someone bright and kind and fierce, and I don't know when it happened, but I'm so proud of you I could burst.",
          "Never let anyone make you feel like too much. You're exactly the right amount. Take up space. Ask for what you want. And call me when it gets hard.",
          "I've got your back. Today, tomorrow, every day after. That's what {kid}s are for.",
          'Love you, little one,',
          '{his}'
        ] }
      ]
    }
  };

  /* ======================= shared by everyone ======================= */
  var pack = (window.S && S.P && S.P.pack) || 'mom', W = {}, src = PACKS[pack] || PACKS.mom, k;
  for (k in src) W[k] = src[k];
  var ov = OVER[(window.S && S.P && S.P.rel) || ''];
  if (ov) {
    W.DAILY = ov.DAILY.concat(W.DAILY);
    W.ENDINGS = ov.ENDINGS.concat(W.ENDINGS);
    W.LETTERS = ov.LETTERS.concat(W.LETTERS.slice(0, 2));
  }
  W.PACKS = PACKS;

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
  W.PRAISE = ['Best {rel} ever!', 'Unbeatable!', '{nick} magic!', 'Look at you go!', '{his} is clapping!', 'Legend!', 'Too good!', 'Champion!', 'Iconic!', 'Still the boss!'];
  W.praise = function () { return S.t(W.PRAISE[(Math.random() * W.PRAISE.length) | 0]); };

  /* Star wish: one line per constellation. */
  W.STARS = [
    'If I had a wish for every star, I would spend all of them on you.',
    'Some stars guide sailors home. You make me feel like I already am.',
    'If I could rearrange the sky, every constellation would spell "{nick}".',
    'Wherever you are tonight, I hope you know how loved you are.',
    'Of everyone in the universe, I got you as my {rel}. Luckiest draw in history.',
    'Stars are just old light that keeps showing up. So do you. Every time.',
    'The sky is enormous, and I would still find you in it.',
    'Make a wish. Then let me help it come true.'
  ];

  /* Daily bloom: one line per day of the week-long growth. */
  W.BLOOM = [
    'Day 1: a seed. Every good thing starts small.',
    'Day 2: a sprout. Growing slowly is still growing.',
    'Day 3: two leaves. You do not have to bloom every day to be wonderful.',
    'Day 4: a bud. Good things are on their way to you, {nick}.',
    'Day 5: almost. Look how far you have come.',
    'Day 6: first petals. Patience looks good on you. It always has.',
    'Day 7: full bloom. Just like you. Thank you for being in my garden.'
  ];

  /* Meadow: the lines behind each little discovery. */
  W.MEADOW = {
    petals: W.PETALS,
    hidden: [
      'Found one! It was keeping a secret: {his} brags about you all the time.',
      'This one was guarding a single {flower} for you.',
      "This one says you're its favourite human. It has excellent taste.",
      "Shy one. It heard you're the best {rel} in the meadow.",
      'All five found! They all agree: you are the heart of this place.'
    ],
    gifts: [
      'An orange for you. In {animal2} language, that means: thank you for everything.',
      'Another one! They save the sweetest for you.',
      'They balanced this one very carefully. Effort is a love language.',
      'Fourth orange. They are absolutely showing off for you.',
      'Last one. The whole spring wants to say: rest, {nick}. You have earned it.'
    ],
    pebbles: [
      'A pebble for you. In penguin, that means: you are family.',
      'Another one. Every pebble is a "thank you".',
      'The smoothest one on the whole beach, only for you.',
      'He walked very far for this one. You are worth every step.',
      'Five pebbles: a little house, built for my favourite person.'
    ],
    letters: { M: 'Makes everything better.', O: 'One of a kind.', A: 'Always there.', U: 'Unbelievably strong.', I: 'Impossible to replace.', E: 'Every good thing in me.', R: 'Rare, and so loved.', Y: 'Yours, always.', S: 'Strongest person I know.', H: 'Home, wherever you are.', N: 'Never gives up.', D: 'Dependable, always.', T: 'Taught me so much.', L: 'Loved, so loved.', C: 'Cares about everyone.', B: 'Brave every day.', K: 'Kindest heart.', G: 'Gentle and fierce.', P: 'Proud of you.', V: 'Very, very appreciated.', J: 'Joy, in human form.', Z: 'Zero equals.', F: 'Forever my favourite.', W: 'Wise beyond words.', Q: 'Quietly amazing.', X: 'eXtraordinary.' },
    note: [
      'You found everything.',
      'Every petal, every little friend, every gift. Of course you did. You always notice the good things.',
      'I made this place so that whenever the world gets too loud, you have somewhere soft to sit. A field of {flowers}, a spring full of warm water and silly {animals}, and a note at the end telling you the truth:',
      'You are appreciated, {nick}. For the big things and the thousand small invisible ones. Here, and everywhere, always.',
      'Come back whenever you need a quiet minute. It will always be here, and so will I.'
    ]
  };

  /* Words that float in the 3D world. */
  W.WORLD_FINALE = "You found all fifty-five. Every flower, every fish, every fluffy animal in here was made with you in mind. You're my favourite person in every world, {nick}.";

  /* The letters of what they're called (MOM, DAD, DIDI...), for floating 3D initials. */
  W.nameLetters = function () { var n = (S.P.nick || 'Mom').toUpperCase().replace(/[^A-Z]/g, ''); if (n.length < 2) n = (S.P.her || 'YOU').toUpperCase().replace(/[^A-Z]/g, '') || 'YOU'; return n.slice(0, 8).split(''); };

  return W;
})();
