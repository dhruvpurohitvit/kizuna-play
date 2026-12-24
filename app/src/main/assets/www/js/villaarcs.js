/* Moonlit Villa: every islander's own story, in four beats.
   chat (first proper talk), date (a date where they open up), secret (the thing they hide), final (the last night).
   Lines: [who, text, emotion]. who: the islander id, 'me', or 'narr'. Answers: [text, trait]. */
window.VARCS = {
  ren: {
    chat: { bg: 'firepit', lines: [['ren', 'Everyone in here wants something. Followers, a brand deal, a ring. So. What do you want?', 'smirk']], q: [['Honestly? To see if you’re as smug up close.', 'bold'], ['A man who can make me laugh so hard I snort.', 'funny'], ['Someone gentle. Someone kind.', 'sweet']],
      good: [['ren', '...Huh. Okay. You’re more fun than the brochure said.', 'grin']], bad: [['ren', 'Cute. I’ll let you know if I see one of those.', 'cold']] },
    date: { bg: 'beach', lines: [['narr', 'He takes you to the far end of the beach, away from the cameras that he keeps pretending not to see.'], ['ren', 'My father owns seventeen hotels. I have stayed in all of them. I have never once been asked how I was.', 'cold'], ['ren', 'Don’t make that face. It’s a joke. Mostly.', 'smirk']], q: [['Then I’m asking. How are you, Ren?', 'bold'], ['Seventeen hotels and not one decent minibar, I bet.', 'funny'], ['That sounds really lonely. I’m sorry.', 'sweet']],
      good: [['ren', '...Nobody’s done that before. Asked twice. I think I’m fine. I think I want to be better than fine.', 'shy']], bad: [['ren', 'Pity looks bad on you. Let’s go back.', 'cold']] },
    secret: { bg: 'roof', lines: [['ren', 'I applied for this place under a fake name. If my family finds out, I lose everything. The money. The name. All of it.', 'sad'], ['ren', 'And the strange part is I don’t care. Isn’t that strange? I’ve been rich my whole life and I don’t care.', 'think']], q: [['Then don’t go back to them. Come with me.', 'bold'], ['You can still be a terrible heir. I’ll help.', 'funny'], ['Your secret’s safe. I promise.', 'honest']],
      good: [['ren', 'You say things like that and I start believing them. Dangerous habit.', 'smile']], bad: [['ren', 'Right. Promises. Everyone has those.', 'cold']] },
    final: { bg: 'roof', lines: [['ren', 'I used to think love was a deal. Two people trading what they have. You never traded. You just… stayed.', 'smile'], ['ren', 'So I’m going to say it badly, because I’ve never said it before. I don’t want a hotel. I want a kitchen with you in it.', 'shy']], q: [['I love you, idiot.', 'bold'], ['A kitchen? You can’t cook. I love you anyway.', 'funny'], ['Let’s take it slow, outside of here.', 'honest']],
      good: [['ren', 'Say it again. No. Wait. Let me say it first. I love you.', 'grin']], bad: [['ren', 'Slow. Sure. I can do slow. I’ve done it my whole life.', 'sad']] }
  },
  dai: {
    chat: { bg: 'firepit', lines: [['dai', '...', 'cold'], ['dai', 'Sorry. I’m not good at this. The talking part.', 'think']], q: [['Then don’t talk. Tell me one true thing.', 'honest'], ['You don’t scare me, you know.', 'bold'], ['You look strong enough to bench-press this whole villa.', 'flirty']],
      good: [['dai', 'True thing. I came here because my gym is drowning and I thought… maybe someone would see me on TV and come train. That’s it. That’s the whole reason.', 'sad'], ['dai', 'Now I’ve met you, it’s not the whole reason anymore.', 'smile']], bad: [['dai', 'Heh. Yeah. People say that.', 'cold']] },
    date: { bg: 'beach', lines: [['narr', 'He teaches you how to throw a punch on the sand. His hands are careful, as if you might break, though you are both sure you won’t.'], ['dai', 'Thumb outside the fist. Breathe out when you hit. Fighting is just breathing with your hands.', 'smile'], ['dai', 'My father taught me that. The night before he left.', 'cold']], q: [['Did he ever come back?', 'honest'], ['Then you taught yourself the rest. That’s braver.', 'bold'], ['Want to talk about something happier?', 'sweet']],
      good: [['dai', 'No. And I stopped waiting. You’re the first person I’ve said that to.', 'sad']], bad: [['dai', 'Sure. Happier. Okay.', 'cold']] },
    secret: { bg: 'terrace', lines: [['dai', 'I fought underground for three years to keep the gym open. Illegal fights. Got this scar from one.', 'cold'], ['dai', 'If people find out, the kids at my gym lose their coach. I lose my licence. Tell me now if that changes things.', 'think']], q: [['It doesn’t. You did it for those kids.', 'honest'], ['Then we’ll find a legal way to save it. Together.', 'bold'], ['Wow. That’s… a lot. I need a minute.', 'sweet']],
      good: [['dai', 'You’re a lot braver than me, you know that?', 'smile']], bad: [['dai', 'Yeah. Take your minute. I’m used to it.', 'sad']] },
    final: { bg: 'roof', lines: [['dai', 'I wrote this down so I wouldn’t mess it up.', 'shy'], ['dai', '“I don’t have a lot. I have a gym with a leaky roof, two good fists and a heart I didn’t know still worked. You can have all three.”', 'smile']], q: [['I’ll take all three. I love you.', 'honest'], ['Only if I get to fix the roof.', 'bold'], ['That’s so sweet. Let’s see how it goes?', 'sweet']],
      good: [['dai', 'Deal. You fix the roof, I’ll fix breakfast. Every day. For as long as you’ll let me.', 'grin']], bad: [['dai', 'Right. See how it goes. Okay.', 'sad']] }
  },
  kai: {
    chat: { bg: 'pool', lines: [['kai', 'Okay okay okay, important question, life or death: pineapple on pizza?', 'grin']], q: [['Only if it’s on fire. Flaming pineapple pizza.', 'funny'], ['Whatever you like, I’ll eat it with you.', 'sweet'], ['I don’t eat pizza.', 'mysterious']],
      good: [['kai', 'MARRY ME. Kidding. Unless? No, kidding. Mostly.', 'laugh']], bad: [['kai', 'You… what? Who hurt you?', 'shock']] },
    date: { bg: 'beach', lines: [['narr', 'He brings two surfboards and falls off his own about fourteen times trying to impress you.'], ['kai', 'This is fine. This is all part of the plan. The plan is mainly falling.', 'grin'], ['kai', 'Honestly? I fall a lot. Out there and… just in general. People think I’m always happy. I’m just really good at getting back up.', 'think']], q: [['That’s the bravest thing anyone’s said to me.', 'sweet'], ['Teach me how to fall as gracefully as you.', 'funny'], ['Are you actually okay, though?', 'honest']],
      good: [['kai', 'You just… get it. Okay. I’m going to fall off this board again from sheer emotion.', 'laugh']], bad: [['kai', 'Ha. Yeah. Totally fine! Always fine!', 'smile']] },
    secret: { bg: 'kitchen', lines: [['kai', 'So I have to tell you something. I’m not actually a surf instructor anymore. I got fired last month. For being late. Every day.', 'shy'], ['kai', 'I came in here because I didn’t know what else to do. Please don’t think I’m a loser.', 'sad']], q: [['I think you’re the least loser person I know.', 'sweet'], ['Late every day? Iconic.', 'funny'], ['Maybe this is your sign to try something new.', 'honest']],
      good: [['kai', 'I could cry. I won’t. But I could.', 'smile']], bad: [['kai', 'Yeah. Maybe. I guess.', 'sad']] },
    final: { bg: 'roof', lines: [['kai', 'I made a list of things I love. Waves. Dogs. Breakfast at 3pm.', 'grin'], ['kai', 'You’re at the top now. You bumped breakfast down. Do you know how big that is?', 'shy']], q: [['I love you more than breakfast at 3pm.', 'funny'], ['You’re my favourite person in the world, Kai.', 'sweet'], ['Let’s see what we are outside.', 'honest']],
      good: [['kai', 'I LOVE YOU TOO. Sorry. Loud. I love you too.', 'laugh']], bad: [['kai', 'Yeah! Totally. Outside. Cool. Cool cool cool.', 'smile']] }
  },
  haru: {
    chat: { bg: 'kitchen', lines: [['haru', 'I made you something. Don’t ask what it is, just let it ruin every other meal for you.', 'flirt']], q: [['Only if you feed it to me.', 'flirty'], ['That’s so thoughtful. Thank you, Haru.', 'sweet'], ['Is it actually good, or are you just pretty?', 'honest']],
      good: [['haru', 'Careful. If you smile like that I’ll have to write a poem about it.', 'smirk']], bad: [['haru', 'Wow. Tough crowd. I’m both, by the way.', 'cold']] },
    date: { bg: 'terrace', lines: [['narr', 'He cooks for you on the terrace with one pan and too much garlic, singing under his breath.'], ['haru', 'My grandmother taught me this. She said food is how you say things you can’t say.', 'smile'], ['haru', 'She died before my restaurant opened. Every bowl I make is for her.', 'sad']], q: [['Then she’s at every table. That’s beautiful.', 'sweet'], ['What would she say about me?', 'flirty'], ['Do you ever cook just for yourself?', 'honest']],
      good: [['haru', 'She’d say, “Haru, stop staring and serve the food.” Which I will. In a minute.', 'shy']], bad: [['haru', 'Hm. Let’s not get heavy. Eat.', 'cold']] },
    secret: { bg: 'firepit', lines: [['haru', 'The poems. The ones I burn. They’re all about the same person.', 'think'], ['haru', 'Since day two, it’s been you. I’ve burned eleven. I didn’t want you to know how much I meant them.', 'shy']], q: [['Read me the next one before you burn it.', 'flirty'], ['Don’t burn them. Keep them. Keep me.', 'sweet'], ['Why hide it?', 'honest']],
      good: [['haru', '“You walked in and the room forgot its own name.” …That’s the first line. The rest is worse.', 'smile']], bad: [['haru', 'Because people ask why. Forget it.', 'cold']] },
    final: { bg: 'roof', lines: [['haru', 'I won’t burn this one.', 'smile'], ['haru', '“I have fed a thousand strangers. I would starve to feed you.” Too much? It’s too much.', 'shy']], q: [['It’s perfect. I love you.', 'sweet'], ['Feed me forever then.', 'flirty'], ['Let’s see how it goes after.', 'honest']],
      good: [['haru', 'Then I’ll open a second restaurant. Just one table. Yours.', 'grin']], bad: [['haru', 'Sure. After. Right.', 'sad']] }
  },
  noah: {
    chat: { bg: 'firepit', lines: [['noah', 'Night shifts teach you a lot. Mostly that everyone is braver at 4am than they think.', 'smile'], ['noah', 'Who are you at 4am?', 'think']], q: [['Someone who tells the truth.', 'honest'], ['That’s for you to find out.', 'mysterious'], ['Asleep, Noah. Like a normal person.', 'bold']],
      good: [['noah', 'Good answer. I’d like to meet them.', 'smile']], bad: [['noah', 'Fair. Very fair.', 'cold']] },
    date: { bg: 'beach', lines: [['narr', 'He brings a blanket, a thermos, and a book on the stars that he has clearly read too many times.'], ['noah', 'I lost a patient the night before I came here. Seventeen. I did everything right. It didn’t matter.', 'sad'], ['noah', 'I don’t know why I’m telling you this on a date.', 'think']], q: [['Because you need to tell someone. I’m here.', 'honest'], ['Some nights don’t have a reason. You still showed up.', 'mysterious'], ['Let’s look at the stars instead.', 'sweet']],
      good: [['noah', '…Thank you. That’s the first time I’ve slept properly in a week, just saying it.', 'smile']], bad: [['noah', 'Yeah. Stars. Sure.', 'cold']] },
    secret: { bg: 'terrace', lines: [['noah', 'I’m thinking of quitting medicine. My parents would never forgive me. Four generations of doctors.', 'think'], ['noah', 'I want to teach. Kids. Science. Does that sound stupid?', 'shy']], q: [['It sounds honest. Do it.', 'honest'], ['Some people are born to heal. Some, to light the way.', 'mysterious'], ['You’d be wasting your training.', 'bold']],
      good: [['noah', 'You make it sound possible. Nobody else does.', 'smile']], bad: [['noah', 'That’s what my father said.', 'sad']] },
    final: { bg: 'roof', lines: [['noah', 'I have a diagnosis.', 'smile'], ['noah', 'Elevated heart rate whenever you walk in. Chronic. Incurable. I would like to keep it.', 'shy']], q: [['I love you, Doctor.', 'honest'], ['Then I prescribe forever.', 'mysterious'], ['Let’s get a second opinion outside.', 'bold']],
      good: [['noah', 'Best prognosis I’ve ever given. I love you.', 'grin']], bad: [['noah', 'A second opinion. Of course.', 'sad']] }
  },
  sora: {
    chat: { bg: 'pool', lines: [['sora', 'Oh! Sorry. I was… drawing. Not you. Okay, a little bit you.', 'shy']], q: [['Can I see? I promise not to laugh.', 'sweet'], ['Draw me how you see me. Not how I look.', 'mysterious'], ['Wow, a little creepy, Sora.', 'flirty']],
      good: [['sora', 'Here. It’s… the way you laughed yesterday. I couldn’t get it right. I keep trying.', 'smile']], bad: [['sora', 'Right. Sorry. I’ll stop.', 'sad']] },
    date: { bg: 'beach', lines: [['narr', 'He sketches the sunset in silence. When you look over, he’s drawn you into it instead.'], ['sora', 'I never show anyone my real work. My parents wanted me to be an accountant. I pretend I am one, on weekends.', 'think']], q: [['Your real work is beautiful. Show the world.', 'sweet'], ['Some things are better kept as ours.', 'mysterious'], ['Accountants make good money though.', 'honest']],
      good: [['sora', 'Ours. I like that word.', 'shy']], bad: [['sora', 'Yeah. That’s what they say.', 'sad']] },
    secret: { bg: 'bedroom', lines: [['sora', 'I have a sketchbook. Every page is a person I was too scared to talk to.', 'shy'], ['sora', 'You’re the first person in it I actually talked to. So I tore your page out. You’re not a drawing anymore.', 'smile']], q: [['Then let’s fill a new one. Together.', 'sweet'], ['Keep my page. I want to be a secret too.', 'mysterious'], ['That’s kind of intense, Sora.', 'flirty']],
      good: [['sora', 'Together. Okay. I can do together.', 'smile']], bad: [['sora', 'Sorry. I always do too much.', 'sad']] },
    final: { bg: 'roof', lines: [['sora', 'I drew one last picture. It’s us, old. Sitting on a porch. You’re still laughing at my jokes.', 'shy'], ['sora', 'I don’t make jokes. That’s how I know it’s love.', 'smile']], q: [['I love you, Sora.', 'sweet'], ['Then let’s go find that porch.', 'mysterious'], ['Let’s see outside first.', 'honest']],
      good: [['sora', 'I love you too. I’m going to draw this moment for the rest of my life.', 'grin']], bad: [['sora', 'Okay. Outside. I’ll wait.', 'sad']] }
  },
  mika: {
    chat: { bg: 'pool', lines: [['mika', 'Okay so don’t judge me but I already filmed eight videos today in my head. You’re in three of them!', 'grin']], q: [['Only three? Rude. I demand a full series.', 'funny'], ['You’re sweet, Mika. Do you ever just… switch off?', 'sweet'], ['I’d rather not be in anyone’s video.', 'mysterious']],
      good: [['mika', 'A full series! Episode one: “The Day I Met My Favourite Person.” Too much? It’s too much.', 'laugh']], bad: [['mika', 'Oh. Okay! Totally. No videos. Got it!', 'smile']] },
    date: { bg: 'beach', lines: [['narr', 'For once, her phone stays in the villa. She doesn’t know what to do with her hands.'], ['mika', 'Two million people follow me. Not one of them called when I was in hospital last year.', 'sad'], ['mika', 'Ha. Sorry. Date mood. Fun Mika. I’m fun!', 'smile']], q: [['You don’t have to be Fun Mika with me.', 'sweet'], ['Real Mika’s funnier anyway.', 'funny'], ['Why were you in hospital?', 'honest']],
      good: [['mika', '…Okay. Real Mika is going to cry a little now. Real Mika is a bit of a mess.', 'shy']], bad: [['mika', 'Oh. Long story. Another time!', 'smile']] },
    secret: { bg: 'bedroom', lines: [['mika', 'I write all my captions. Except the nice ones about myself. My manager writes those. I can’t think of any.', 'sad']], q: [['Then let me write one for you.', 'sweet'], ['Caption: “Funniest girl alive, sorry to everyone else.”', 'funny'], ['That’s really heavy, Mika.', 'honest']],
      good: [['mika', 'You’d really… okay. Okay. Yeah. Write it.', 'smile']], bad: [['mika', 'Yeah. Sorry. Heavy.', 'sad']] },
    final: { bg: 'roof', lines: [['mika', 'I deleted the app. All of it. I want my next post to be in a real photo album. With you in it.', 'shy']], q: [['Every page, Mika. I love you.', 'sweet'], ['Even the blurry ones of me eating?', 'funny'], ['Let’s take it slow.', 'honest']],
      good: [['mika', 'ESPECIALLY those. I love you!', 'laugh']], bad: [['mika', 'Slow. Totally. Slow is good.', 'sad']] }
  },
  lena: {
    chat: { bg: 'pool', lines: [['lena', 'You’ve been staring for ten minutes. Either come over, or pay for the show.', 'smirk']], q: [['Maybe I’m deciding if you’re worth the walk.', 'bold'], ['I’ll pay. What’s the price?', 'flirty'], ['Sorry, I didn’t mean to stare.', 'sweet']],
      good: [['lena', 'Ooh. Okay. I like you. Sit.', 'flirt']], bad: [['lena', 'Don’t apologise. It’s so boring.', 'cold']] },
    date: { bg: 'terrace', lines: [['narr', 'She orders for you without asking. She gets it exactly right.'], ['lena', 'Everyone thinks I’m a body with legs attached. I have a degree in architecture. Nobody asks about it.', 'cold']], q: [['Then design me a house. Right now. On a napkin.', 'bold'], ['I’ll ask about it all night if you want.', 'flirty'], ['That must be so hard for you.', 'sweet']],
      good: [['lena', 'Give me a pen. You get a balcony. Big one.', 'grin']], bad: [['lena', 'Ugh. I don’t need sympathy.', 'cold']] },
    secret: { bg: 'firepit', lines: [['lena', 'My agency told me to come here and “be the villain.” Ratings. I said yes.', 'think'], ['lena', 'I don’t want to be the villain anymore. Not with you.', 'shy']], q: [['Then be the hero. I dare you.', 'bold'], ['You can be my villain, privately.', 'flirty'], ['That’s pretty messed up, Lena.', 'honest']],
      good: [['lena', 'A dare. Fine. Watch me.', 'smirk']], bad: [['lena', 'Yeah. I know.', 'sad']] },
    final: { bg: 'roof', lines: [['lena', 'I designed us a house. It has two balconies, so we can argue from different sides. And one bedroom.', 'flirt']], q: [['I’m moving in. I love you.', 'bold'], ['Just one bedroom? Bold.', 'flirty'], ['Let’s see first.', 'honest']],
      good: [['lena', 'Good. I love you too. Don’t make it weird.', 'shy']], bad: [['lena', 'Fine. See.', 'cold']] }
  },
  yuki: {
    chat: { bg: 'kitchen', lines: [['yuki', 'Let me be efficient. I don’t do small talk. Tell me something real, or don’t waste my morning.', 'cold']], q: [['I’m scared I’m too much for people.', 'honest'], ['Some things are only real after midnight.', 'mysterious'], ['Wow. Good morning to you too, sunshine.', 'funny']],
      good: [['yuki', '…That’s real. Thank you. Coffee?', 'smile']], bad: [['yuki', 'Hilarious. Truly.', 'cold']] },
    date: { bg: 'terrace', lines: [['narr', 'She brings a chess board. She does not let you win. Then she does, once, and pretends she didn’t.'], ['yuki', 'I’ve never lost a case. I’ve also never had a birthday party. Those facts are connected.', 'think']], q: [['Then your next birthday is mine to plan.', 'honest'], ['Winners rarely get to rest.', 'mysterious'], ['Want to lose to me at chess to celebrate?', 'funny']],
      good: [['yuki', 'You’d… plan it? I’ll put it in my calendar. In pen.', 'shy']], bad: [['yuki', 'Hm.', 'cold']] },
    secret: { bg: 'bedroom', lines: [['yuki', 'I won my biggest case by hiding evidence. Legally. Barely. A good man lost his business.', 'sad'], ['yuki', 'I see his face before I sleep. I’ve never told anyone.', 'think']], q: [['Then let’s find him. Help him. Together.', 'honest'], ['Guilt means you still have a heart under there.', 'mysterious'], ['Lawyers, right?', 'funny']],
      good: [['yuki', 'Together. That’s a word I don’t use. I’d like to.', 'smile']], bad: [['yuki', 'I knew you wouldn’t understand.', 'cold']] },
    final: { bg: 'roof', lines: [['yuki', 'I’ve prepared a closing argument.', 'smile'], ['yuki', 'Exhibit A: I laugh now. Exhibit B: I sleep. Exhibit C: you. I rest my case.', 'shy']], q: [['Verdict: I love you.', 'honest'], ['Objection. I love you more.', 'mysterious'], ['Can we adjourn and see later?', 'funny']],
      good: [['yuki', 'Sustained. I love you.', 'grin']], bad: [['yuki', 'Adjourned. Of course.', 'cold']] }
  },
  ava: {
    chat: { bg: 'pool', lines: [['ava', 'Race you to the end of the pool. Loser makes breakfast. Go!', 'grin']], q: [['Already ahead. Eat my splash!', 'bold'], ['I’ll lose on purpose. I make amazing pancakes.', 'funny'], ['Let’s just float and talk instead.', 'flirty']],
      good: [['ava', 'You CHEAT. I love it. Rematch.', 'laugh']], bad: [['ava', 'Float? Boring. Fine.', 'cold']] },
    date: { bg: 'beach', lines: [['narr', 'She kicks a ball along the shore, never quite putting weight on her left knee.'], ['ava', 'The knee’s done. Doctor says one more season, maybe. Football is the only thing I’ve ever been good at.', 'sad']], q: [['Then let’s find the next thing. You’re good at being brave.', 'bold'], ['You’re also good at cheating at pool races.', 'funny'], ['Do you want to talk about it?', 'sweet']],
      good: [['ava', 'Ha. Yeah. Maybe I’ll coach. Coach Ava. Sounds scary.', 'smile']], bad: [['ava', 'Not really. Kick?', 'cold']] },
    secret: { bg: 'firepit', lines: [['ava', 'I’ve never been on a real date. Not one. Everyone assumes I’m “one of the boys.”', 'shy']], q: [['Then let me take you on the first one. Properly.', 'bold'], ['Their loss. Huge, embarrassing loss.', 'funny'], ['Aww, Ava.', 'flirty']],
      good: [['ava', 'Properly? Like with a dress? …I’d wear a dress. For you. Once.', 'shy']], bad: [['ava', 'Don’t aww me.', 'cold']] },
    final: { bg: 'roof', lines: [['ava', 'Final score: you, one. Me, zero. You won. I don’t even mind losing.', 'smile']], q: [['Rematch? For the rest of our lives.', 'bold'], ['I love you, Coach.', 'funny'], ['Let’s see after.', 'honest']],
      good: [['ava', 'Rematch accepted. I love you. I’m still going to win.', 'laugh']], bad: [['ava', 'Sure. After.', 'sad']] }
  },
  rin: {
    chat: { bg: 'firepit', lines: [['rin', '“Strangers by the fire, sparks in the dark…” Sorry. I sing when I’m nervous.', 'shy']], q: [['Don’t stop. Finish the verse.', 'mysterious'], ['Why are you nervous?', 'honest'], ['I’m going to make you sing more then.', 'bold']],
      good: [['rin', '“…and one of them looked like the start of a song.” That’s the end. That’s you.', 'smile']], bad: [['rin', 'Ha. No pressure then.', 'cold']] },
    date: { bg: 'terrace', lines: [['narr', 'She brings a battered guitar with three strings and plays like it has six.'], ['rin', 'My band broke up the week before I came here. My best friend left to go solo. With my songs.', 'sad']], q: [['Then write better ones. About tonight.', 'mysterious'], ['That’s awful. Do you want to talk about it?', 'honest'], ['Forget her. You’re the star.', 'bold']],
      good: [['rin', 'About tonight. Okay. I already have a line.', 'smile']], bad: [['rin', 'It’s not that simple.', 'cold']] },
    secret: { bg: 'bedroom', lines: [['rin', 'I have stage fright. Terrible. I sing every show with my eyes closed.', 'shy'], ['rin', 'With you, I keep them open.', 'smile']], q: [['Then sing one song, eyes open, just for me.', 'mysterious'], ['That’s the sweetest thing I’ve ever heard.', 'honest'], ['Let’s get you on a bigger stage.', 'bold']],
      good: [['rin', '…Okay. Eyes open. Here goes.', 'smile']], bad: [['rin', 'Ha. Maybe someday.', 'cold']] },
    final: { bg: 'roof', lines: [['rin', 'I finished the song. It’s called “Start of a Song.” It’s about you. Every verse.', 'shy']], q: [['Sing me the last verse. I love you.', 'mysterious'], ['I love you, Rin. Truly.', 'honest'], ['Let’s see how the song ends outside.', 'bold']],
      good: [['rin', '“…and the start became the whole thing.” I love you.', 'grin']], bad: [['rin', 'Okay. We’ll see.', 'sad']] }
  },
  zara: {
    chat: { bg: 'kitchen', lines: [['zara', 'Couldn’t sleep, so I made croissants. Forty of them. Want one? Want six?', 'smile']], q: [['Six. And your company.', 'sweet'], ['Why couldn’t you sleep?', 'honest'], ['I’d rather have you than the croissant.', 'flirty']],
      good: [['zara', 'Oh, you’re lovely. Sit. Butter?', 'grin']], bad: [['zara', 'Smooth. A bit too smooth.', 'cold']] },
    date: { bg: 'beach', lines: [['narr', 'She brings a basket of pastries and burns her tongue on every single one, laughing.'], ['zara', 'My mum ran a bakery for thirty years. It closed last spring. I bake at night because the house smells like her shop.', 'sad']], q: [['Then let’s open it again. Hers and yours.', 'sweet'], ['I’d come every morning.', 'honest'], ['This chocolate one is a crime. A beautiful crime.', 'flirty']],
      good: [['zara', 'You’d really… don’t make me cry into the custard.', 'shy']], bad: [['zara', 'Ha. Yeah. It’s just pastry.', 'cold']] },
    secret: { bg: 'bedroom', lines: [['zara', 'I was engaged. He left two weeks before the wedding. I came here because I wanted to stop being sad in the same rooms.', 'sad']], q: [['You can be sad in new rooms. With me.', 'sweet'], ['He doesn’t deserve another thought.', 'honest'], ['His loss. Big time.', 'flirty']],
      good: [['zara', 'New rooms. I like that. Can one of them have an oven?', 'smile']], bad: [['zara', 'Yeah. Everyone says that.', 'cold']] },
    final: { bg: 'roof', lines: [['zara', 'I made one last thing. It’s a tiny cake. It says “stay”. I iced it four times because my hands kept shaking.', 'shy']], q: [['I’ll stay. I love you.', 'sweet'], ['Every morning. Every oven. I love you.', 'honest'], ['Can I eat the cake first?', 'flirty']],
      good: [['zara', 'Stay. Good. I love you so much.', 'laugh']], bad: [['zara', 'Ha. Sure. Eat.', 'sad']] }
  },
  jun: {
    chat: { bg: 'pool', lines: [['jun', 'They said the villa was full of nice people. Good thing I’m not here for nice.', 'smirk']], q: [['Then you’ll like me. I’m not nice either.', 'bold'], ['Ooh. Trouble. I like trouble.', 'flirty'], ['I’m happy in my couple, thanks.', 'honest']],
      good: [['jun', 'Ha! Finally. Someone with a pulse.', 'grin']], bad: [['jun', 'Boring. But loyal. I respect it. Barely.', 'cold']] },
    date: { bg: 'beach', lines: [['jun', 'I crash bikes for a living. Twenty-two broken bones. I’m only scared of one thing.', 'smirk'], ['jun', 'Being bored. Or… being left. Same thing.', 'think']], q: [['I’ll never bore you.', 'bold'], ['Then hold on tight.', 'flirty'], ['Who left you?', 'honest']],
      good: [['jun', 'Promise? I’m holding you to that.', 'smile']], bad: [['jun', 'Don’t psychoanalyse me.', 'cold']] },
    secret: { bg: 'firepit', lines: [['jun', 'My little sister’s sick. The prize money would pay for her treatment. That’s why I flirt with everyone. I need to win.', 'sad']], q: [['Then let’s win it together.', 'bold'], ['You could have just said that.', 'honest'], ['I’ll still flirt with you for free.', 'flirty']],
      good: [['jun', 'Together. Huh. I don’t do together. Maybe I could.', 'smile']], bad: [['jun', 'Easy for you to say.', 'cold']] },
    final: { bg: 'roof', lines: [['jun', 'I’ve jumped a bike over a canyon. This is scarier. I love you.', 'shy']], q: [['Jump. I’ll catch you. I love you too.', 'bold'], ['Bold. I love it. I love you.', 'flirty'], ['Let’s land safely first.', 'honest']],
      good: [['jun', 'Best landing of my life.', 'grin']], bad: [['jun', 'Right. Safe. Sure.', 'cold']] }
  },
  elle: {
    chat: { bg: 'pool', lines: [['elle', 'I captain a yacht. I can tell when a ship is sinking. Your couple? Taking on water.', 'smirk']], q: [['Then maybe I need a captain.', 'bold'], ['Did you rehearse that line in the mirror?', 'funny'], ['My couple’s fine, thank you.', 'sweet']],
      good: [['elle', 'Ha! Good. I like a mouthy deckhand.', 'grin']], bad: [['elle', 'Sure, sweetheart.', 'cold']] },
    date: { bg: 'beach', lines: [['elle', 'I’ve sailed around the world twice. Alone. You see a lot of sky out there. Not a lot of people.', 'think']], q: [['Take me on the third trip.', 'bold'], ['Did you talk to the fish?', 'funny'], ['That sounds lonely.', 'sweet']],
      good: [['elle', 'The fish were terrible listeners. You’re better.', 'smile']], bad: [['elle', 'It’s freedom, not loneliness.', 'cold']] },
    secret: { bg: 'terrace', lines: [['elle', 'The yacht isn’t mine. I borrowed it. From my ex. Who doesn’t know.', 'smirk'], ['elle', 'I mean to give it back. Eventually. Probably.', 'think']], q: [['Let’s sail it somewhere good first.', 'bold'], ['Pirate. Absolute pirate.', 'funny'], ['That’s… stealing, Elle.', 'sweet']],
      good: [['elle', 'Pirate! I’ll take it. Every pirate needs a first mate.', 'laugh']], bad: [['elle', 'Ugh, fine, I’ll give it back.', 'cold']] },
    final: { bg: 'roof', lines: [['elle', 'I’ve been navigating my whole life. Turns out I was looking for a harbour. It’s you.', 'shy']], q: [['Drop anchor. I love you.', 'bold'], ['A harbour? Cheesy. I love you.', 'funny'], ['Let’s see where the wind takes us.', 'sweet']],
      good: [['elle', 'Anchor dropped. I love you too.', 'grin']], bad: [['elle', 'The wind. Sure.', 'cold']] }
  }
};
