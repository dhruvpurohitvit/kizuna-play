/* Kizuna Isles: the story. Lines are [who, text, emotion]. 'me' is the player, 'narr' narration.
   Choices are [text, karma] where karma is 'bond' (heart) or 'force' (power). */
window.KZSTORY = {
  cast: {
    aoi: { n: 'Keeper Aoi', spec: { g: 'f', seed: 301, skin: '#f0d0b8', hairColor: '#c8c8d0', hairStyle: 'bun', eyeColor: '#6a8a5a', eyeShape: 'soft', outfit: 'kimono', outfitColor: '#3a4a6a', outfit2: '#e8e0d0', accent: '#c83a4a' } },
    kaito: { n: 'Kaito', spec: { g: 'm', seed: 302, skin: '#f4d0b4', hairColor: '#1a2a4a', hairStyle: 'spiky', eyeColor: '#ffb03a', eyeShape: 'sharp', build: 'fit', outfit: 'jacket', outfitColor: '#c83a3a', outfit2: '#1a1a22', acc: ['band'], accent: '#ffffff' } },
    hana: { n: 'Hana', spec: { g: 'f', seed: 303, skin: '#f4d0b4', hairColor: '#1a2a4a', hairStyle: 'pony', eyeColor: '#ffb03a', eyeShape: 'cool', outfit: 'jacket', outfitColor: '#1a2a3a', outfit2: '#3ac8e8', acc: ['earring'] } },
    senna: { n: 'Admiral Senna', spec: { g: 'f', seed: 304, skin: '#e8c4a8', hairColor: '#e8e8f4', hairStyle: 'long', hairLen: 1.4, eyeColor: '#3ae8d8', eyeShape: 'cool', outfit: 'blazer', outfitColor: '#0a2a3a', accent: '#3ae8d8', scar: 'cheek' } },
    nagi: { n: 'Nagi of the Ebb', spec: { g: 'm', seed: 305, skin: '#d8a888', hairColor: '#3ac8b8', hairStyle: 'wolf', eyeColor: '#1a8a8a', eyeShape: 'sharp', build: 'broad', outfit: 'open', outfitColor: '#0a2a3a', acc: ['chain'] } },
    shio: { n: 'Shio of the Flood', spec: { g: 'f', seed: 306, skin: '#f8dcc8', hairColor: '#2a6aff', hairStyle: 'twin', eyeColor: '#ff3a6a', eyeShape: 'round', outfit: 'hoodie', outfitColor: '#0a2a3a', outfit2: '#3ae8d8' } },
    sazare: { n: 'Sazare of the Undertow', spec: { g: 'm', seed: 307, skin: '#f0d8c8', hairColor: '#0a0a14', hairStyle: 'side', eyeColor: '#8a3aff', eyeShape: 'cool', build: 'slim', outfit: 'turtle', outfitColor: '#0a1a2a', acc: ['glasses'] } },
    grunt: { n: 'Hollow Tide grunt', spec: { g: 'm', seed: 308, skin: '#e8c0a0', hairColor: '#3a3a4a', hairStyle: 'buzz', eyeColor: '#3a3a3a', eyeShape: 'sharp', outfit: 'hoodie', outfitColor: '#0a2a3a', outfit2: '#3ae8d8' } }
  },
  /* trainer name pool (original) */
  trainers: ['Ayumi', 'Daisuke', 'Emi', 'Goro', 'Haruka', 'Ichiro', 'Junko', 'Kenta', 'Mai', 'Noboru', 'Rika', 'Sho', 'Tomoe', 'Yuta', 'Akane', 'Botan', 'Chiyo', 'Fumio', 'Hinata', 'Isamu', 'Kasumi', 'Makoto', 'Nanami', 'Osamu', 'Riku', 'Sakura', 'Takumi', 'Umeko', 'Wataru', 'Yori'],
  tclass: ['Bug Catcher', 'Fisher', 'Hiker', 'Shrine Maiden', 'Ace', 'Sumo Kid', 'Kendo Student', 'Painter', 'Diver', 'Monk', 'Idol', 'Ninja Fan', 'Ranger', 'Scholar', 'Street Racer'],
  tlines: ['Our eyes met! That means we battle. Island rules!', 'I’ve trained since sunrise. Don’t you dare go easy!', 'My partner and I are going to be legends. Starting with you.', 'You look new here. Let me welcome you properly!', 'Win or lose, we’ll be friends after. Probably!', 'The guardian is watching. Let’s give it a show!'],
  isles: [
    { /* 0 Hanami */
      intro: [['narr', 'Cherry petals fall on Hanami Isle the way snow falls elsewhere: always, softly, without asking.'], ['aoi', 'There you are. The ferry was late, so I assumed you were brave enough to swim.', 'smile'], ['aoi', 'Every child of these islands chooses a partner on the day they turn twelve. Yours is long overdue. Come.', 'neutral']],
      starter: [['aoi', 'Three little ones were born under the blossoms this spring. Choose with your heart, not your head. Heads are terrible at this.', 'smile']],
      rival: [['kaito', 'Oi! You’re the late one? I’m Kaito. Future champion of all fifteen isles. Remember the name.', 'grin'], ['kaito', 'My sister Hana left three months ago to chase the guardians. She never came back. So I’m going after her. Want to see if you can keep up?', 'smirk']],
      npc: [['Petal Seller', 'The guardian Sakuramori sleeps in the shrine above the falls. The old folk say the islands drift apart if a guardian ever stops dreaming.'], ['Fisherman', 'The tide’s been strange. Black water, glowing blue at night. Bad sign. Very bad sign.'], ['Little Girl', 'Tall grass is where the wild ones hide! Walk through it slowly and they’ll find you.']],
      tide: { lines: [['grunt', 'Out of the way, kid. The Hollow Tide is collecting a little something from your precious shrine.', 'smirk'], ['narr', 'Behind him, two grunts are dragging a crying Petalpup in a net.']], q: [['Free the little one first, then fight', 'bond'], ['Fight them all at once and show them who rules this isle', 'force']], after: [['grunt', 'Tch. Admiral Senna will hear about you.', 'angry']] },
      guardian: { pre: [['aoi', 'Sakuramori wakes. It will test you, not hate you. Show it what your bond is made of.', 'think']], post: [['narr', 'The great guardian lowers its head. A pink seal glows on your wrist: the first of fifteen.'], ['aoi', 'It is asking a question. It could join you. Or stay and guard this isle while the Hollow Tide circles.', 'think']] }
    },
    { /* 1 Kazan */
      intro: [['narr', 'Kazan Isle smokes like an old man who refuses to quit. The ground is warm through your shoes.'], ['kaito', 'You made it! Took you long enough. I already beat three trainers. Bet you can’t do four.', 'grin']],
      npc: [['Smith', 'My forge runs on a Flame creature’s breath. Treat yours well and it’ll keep you warm on the coldest isle.'], ['Old Monk', 'The volcano guardian, Kazanoh, guards the deepest vent. Without it the mountain would wake.']],
      tide: { lines: [['nagi', 'So you’re the kid who embarrassed my grunts on Hanami. I’m Nagi. Ebb of the Hollow Tide. I pull things away. Like your seal.', 'cold']], q: [['Ask him why the Tide wants the seals', 'bond'], ['Tell him to get lost before you make him', 'force']], after: [['nagi', 'Why? Because the guardians are jailers, kid. Ask your keeper what the islands were like before the seals.', 'think']] },
      guardian: { pre: [['narr', 'The vent roars. Kazanoh climbs out of the magma, shaking embers from its mane.']], post: [['narr', 'The second seal glows red-gold.']] }
    },
    { /* 2 Umi */
      intro: [['narr', 'Umi Isle is mostly beach and partly beach and also beach. Turquoise water, white sand, a lighthouse with a crooked hat.']],
      npc: [['Lighthouse Keeper', 'Ships stopped coming. The Tide says the sea is angry. I say the sea is the sea.'], ['Surfer', 'There’s a cave under the lighthouse that floods at night. The guardian Watatsume lives there.']],
      tide: { lines: [['shio', 'Heya! I’m Shio, Flood of the Tide! I’m going to drown this whole beach in about... four minutes? Wanna stop me? You can’t! Ha!', 'laugh']], q: [['Help the villagers to high ground first', 'bond'], ['Go straight for Shio and end this', 'force']], after: [['shio', 'Ugh, you’re SO annoying! Fine! But the Admiral’s plan works with or without this dumb beach!', 'angry']] },
      guardian: { pre: [['narr', 'The cave fills with moonlight and seawater. Watatsume uncoils from the deep.']], post: [['narr', 'The third seal glows ocean-blue.']] }
    },
    { /* 3 Raiden */
      intro: [['narr', 'Thunder never stops on Raiden Isle. The villagers stopped flinching a hundred years ago.'], ['kaito', 'Hey. I found something. Hana’s ribbon. On the storm cliffs.', 'sad'], ['kaito', 'She’s alive. She has to be. Battle me. I need to hit something.', 'angry']],
      npc: [['Engineer', 'We power the whole isle with Volt creatures. They like the work. Honestly.'], ['Child', 'Raikazeon flies inside the storm! I saw its wings once! They were made of lightning!']],
      tide: { lines: [['grunt', 'The Admiral’s orders: take the storm guardian’s feather. Nobody said anything about kids.', 'smirk']], q: [['Talk them down: nobody needs to get hurt', 'bond'], ['Battle them and take their gear', 'force']], after: [['grunt', 'You’re... you’re not even scared, are you?', 'shock']] },
      guardian: { pre: [['narr', 'Lightning stops in the air. Raikazeon descends, wings crackling.']], post: [['narr', 'The fourth seal hums with static.']] }
    },
    { /* 4 Yuki */
      intro: [['narr', 'Yuki Isle is so quiet you can hear snow land. The hot springs steam like teacups.']],
      npc: [['Innkeeper', 'Rest here, child. Even heroes need a warm bath and terrible jokes.'], ['Ice Sculptor', 'The guardian Yukihime appears to those who are lost. Are you lost?']],
      tide: { lines: [['sazare', 'Ah. The famous one. I am Sazare, Undertow of the Tide. I do not shout. I simply... pull you under.', 'cold'], ['sazare', 'Did your keeper tell you? Before the seals, the islands were one land. The guardians split it to stop a war. Families were torn apart. Forever.', 'think']], q: [['That was a long time ago. People can heal.', 'bond'], ['Then the guardians were strong enough to choose. So am I.', 'force']], after: [['sazare', 'Interesting answer. I will remember it.', 'smirk']] },
      guardian: { pre: [['narr', 'Snow swirls into the shape of a woman with crystal wings. Yukihime opens her eyes.']], post: [['narr', 'The fifth seal glows ice-white.']] }
    },
    { /* 5 Iwa */
      intro: [['narr', 'Iwa Isle is red canyons and stone bridges older than anyone’s grandparents.'], ['kaito', 'I met Nagi. He said Hana joined them. Willingly.', 'sad'], ['kaito', 'He’s lying. He has to be lying. Right?', 'sad']],
      rivalq: [['She chose her path. Respect it, even if it hurts.', 'bond'], ['Then we drag her back. Whatever it takes.', 'force']],
      npc: [['Miner', 'The guardian Iwagane holds the canyon walls apart. If it slept, the whole isle would fold like paper.'], ['Archaeologist', 'These carvings show one big land. Fifteen guardians standing in a ring. And something in the middle. A moon, under the sea.']],
      tide: { lines: [['nagi', 'We meet again. You know, I had a little brother. The seals split our village. He’s on the other side of the sea. I haven’t seen him in twelve years.', 'sad']], q: [['I’m sorry. Help me find another way.', 'bond'], ['That doesn’t give you the right to hurt people.', 'force']], after: [['nagi', '...Another way. Heh. You sound like Hana.', 'think']] },
      guardian: { pre: [['narr', 'The canyon groans. Iwagane rises, half creature, half mountain.']], post: [['narr', 'The sixth seal glows stone-brown.']] }
    },
    { /* 6 Sora */
      intro: [['narr', 'Sora Isle floats. Nobody remembers when it started floating. Nobody remembers when it might stop.']],
      npc: [['Kite Maker', 'Up here the wind tells stories. Lately they’re sad ones.'], ['Cloud Farmer', 'The guardian Fujikaze keeps the isle in the air. Please, don’t let it fall.']],
      tide: { lines: [['shio', 'You AGAIN?! Okay, new plan: I’m going to drop this whole island into the sea! Just kidding. Mostly. Let’s fight!', 'grin']], q: [['Ask Shio why she joined the Tide', 'bond'], ['Just battle her. She’s dangerous.', 'force']], after: [['shio', '...My island sank. When I was six. The seals did it. Nobody ever said sorry.', 'sad']] },
      guardian: { pre: [['narr', 'The wind becomes a voice. Fujikaze spreads wings as wide as the sky.']], post: [['narr', 'The seventh seal glows sky-blue.']] }
    },
    { /* 7 Numa */
      intro: [['narr', 'Numa Isle smells of rain and old secrets. Fireflies the size of lanterns blink in the reeds.']],
      npc: [['Herbalist', 'Venom creatures make the best medicine. People forget the difference between poison and cure is the dose.'], ['Boatman', 'The guardian Numahebi hasn’t been seen in a year. The Tide took the swamp shrine.']],
      tide: { lines: [['hana', 'So you’re the one my brother won’t stop talking about.', 'cold'], ['hana', 'I’m Hana. Yes, that Hana. And yes, I chose this. Kaito always needs someone to save. I don’t need saving.', 'angry']], q: [['Kaito misses you. That’s all. You don’t owe him more.', 'bond'], ['You’re hurting him. Come back with me. Now.', 'force']], after: [['hana', 'Tell him... tell him I’m okay. That’s all.', 'sad']] },
      guardian: { pre: [['narr', 'The swamp boils. Numahebi, freed from the Tide’s chains, is half mad with pain.']], post: [['narr', 'The eighth seal glows violet.']] }
    },
    { /* 8 Rei */
      intro: [['narr', 'Rei Isle is a thousand red gates in a row, climbing a mountain of moonlit shrines.'], ['kaito', 'You saw her. You saw Hana. Tell me everything.', 'shock']],
      rivalq: [['She’s safe, and she misses you. She needs time.', 'bond'], ['She’s with the enemy. We go get her by force.', 'force']],
      npc: [['Shrine Maiden', 'The spirits here remember the islands before the seals. They say it was beautiful. They also say it burned.'], ['Ghost Child', 'Will you play with me? ...No? Then beat the guardian. Tsukiyomori is very lonely.']],
      tide: { lines: [['sazare', 'Every gate here is a door. The Admiral opened most of them. The last one needs a seal-bearer. You.', 'smirk']], q: [['I won’t open it. Not like this.', 'bond'], ['Fine. I’ll open it, and then I’ll stop her myself.', 'force']], after: [['sazare', 'Brave. Foolish. Usually the same thing.', 'cold']] },
      guardian: { pre: [['narr', 'The moon rises behind the gates. Tsukiyomori steps out of it.']], post: [['narr', 'The ninth seal glows silver.']] }
    },
    { /* 9 Kage */
      intro: [['narr', 'Kage Isle has no sun. Just a violet sky and shadows that move when you don’t.']],
      npc: [['Lamplighter', 'I light the lamps so the shadows remember their place.'], ['Shadow Trainer', 'Shadow creatures aren’t evil. They’re just shy. Very, very shy.']],
      tide: { lines: [['senna', 'So. The seal-bearer. I am Senna, Admiral of the Hollow Tide.', 'cold'], ['senna', 'My home was the sixteenth isle. The guardians sank it to stop the old war. Forty thousand people. My mother. My sister.', 'sad'], ['senna', 'I will raise the Drowned Moon and bring every island back together. Even if it shakes the world. Will you stand in my way?', 'angry']], q: [['There has to be a way that doesn’t hurt anyone.', 'bond'], ['Yes. I’ll stop you, whatever it costs.', 'force']], after: [['senna', 'Then grow stronger. You will need to be, to stop the tide.', 'cold']] },
      guardian: { pre: [['narr', 'The shadows rise into a great crow with a hundred eyes. Kagegarasu caws once. The sky shatters.']], post: [['narr', 'The tenth seal glows dark purple.']] }
    },
    { /* 10 Hikari */
      intro: [['narr', 'Hikari Isle glows. Literally. The leaves are gold, the rivers are gold, even the cats are slightly gold.'], ['kaito', 'Hana came to me last night. She said she’s leaving the Tide. Because of something you said.', 'smile'], ['kaito', 'I... thanks. Okay. Don’t look at me. Battle me so I stop being weird.', 'shy']],
      npc: [['Painter', 'I paint the light here every day. It is never the same twice.'], ['Old Man', 'Amahikari is the oldest guardian. It remembers the war. It never smiles.']],
      tide: { lines: [['shio', 'Okay, so... I quit. The Tide. Don’t make it weird.', 'shy'], ['shio', 'The Admiral’s going to raise the moon in five islands’ time. I heard her say it’ll shake every island apart before it brings them together.', 'sad']], q: [['Come with me. Help me stop it.', 'bond'], ['Then you should’ve quit sooner.', 'force']], after: [['shio', 'Yeah. Yeah, okay. I’ll help. Somehow.', 'smile']] },
      guardian: { pre: [['narr', 'Light pours from the sky like water. Amahikari descends.']], post: [['narr', 'The eleventh seal glows gold.']] }
    },
    { /* 11 Tetsu */
      intro: [['narr', 'Tetsu Isle never sleeps: forges, gears, trains of iron carts climbing the cliffs.']],
      npc: [['Inventor', 'I built a machine that predicts the tide. It predicts disaster. I’m hoping it’s broken.'], ['Foreman', 'Kanetengu forges the bolts that hold the sky up. Or so my grandmother said.']],
      tide: { lines: [['nagi', 'I’m done, kid. With the Tide. Senna’s plan... I ran the numbers. Half the islands won’t survive the rising.', 'sad'], ['nagi', 'But I can’t just walk away. Battle me. If you win, I’ll tell you how to stop her.', 'cold']], q: [['You don’t need to fight me to switch sides.', 'bond'], ['Fine. Let’s settle it.', 'force']], after: [['nagi', 'The fifteen seals. Together they can calm the moon, not just chain it. If the guardians trust you enough.', 'think']] },
      guardian: { pre: [['narr', 'Sparks rain down as Kanetengu lands, hammer in hand.']], post: [['narr', 'The twelfth seal glows steel.']] }
    },
    { /* 12 Kemono */
      intro: [['narr', 'Kemono Isle is wild: no towns, no roads, just jungle and the sound of a thousand creatures living their lives.']],
      npc: [['Ranger', 'Out here, the creatures don’t care about seals or tides. They just want to eat and play and sleep in the sun.'], ['Wild Child', 'Ookamigami is my friend. It taught me to howl. AWOOOO.']],
      tide: { lines: [['sazare', 'I’ve watched you for twelve islands. You’re not what I expected.', 'think'], ['sazare', 'The Admiral will not stop. But I will not help her anymore. Take this map to the Drowned Moon’s shrine. Then forget my face.', 'cold']], q: [['Thank you, Sazare. Come with us.', 'bond'], ['Why should I trust you now?', 'force']], after: [['sazare', 'You shouldn’t. That’s why it matters that you might.', 'smirk']] },
      guardian: { pre: [['narr', 'A howl shakes the jungle. Ookamigami bursts from the trees.']], post: [['narr', 'The thirteenth seal glows green.']] }
    },
    { /* 13 Yume */
      intro: [['narr', 'Yume Isle is a dream. Pink grass, floating crystals, and the feeling that you’ve been here before.'], ['kaito', 'Final stretch. Me, you, Hana. Even Shio and Nagi are coming. This is insane.', 'grin'], ['kaito', 'One more battle. For old times’ sake. Then we save the world.', 'smirk']],
      npc: [['Dreamer', 'I dreamed of the sixteenth isle last night. It was rising.'], ['Fortune Teller', 'Your bonds are your weapon now. Count them.']],
      tide: { lines: [['senna', 'You turned my officers against me. All of them.', 'angry'], ['senna', 'Do you know what that makes you? The first person in forty years who has made me doubt.', 'sad']], q: [['Then trust me. Let’s raise the moon together, gently.', 'bond'], ['Doubt is good. Now stand down.', 'force']], after: [['senna', 'Ryugu Isle. The last shrine. I’ll be waiting.', 'cold']] },
      guardian: { pre: [['narr', 'The dreams take a shape. Yumekane opens three eyes.']], post: [['narr', 'The fourteenth seal glows rose-pink.']] }
    },
    { /* 14 Ryugu */
      intro: [['narr', 'Ryugu Isle sits on the edge of the world. The sea here is clear enough to see the drowned towers of the sixteenth isle below.'], ['senna', 'Fourteen seals. One left. Ryujinmaru guards the last. When it falls, the moon rises.', 'cold']],
      npc: [['Hana', 'Whatever happens, I’m proud of you. Kaito is too. He won’t say it.'], ['Shio', 'I brought snacks! For after! There will be an after, right?!'], ['Nagi', 'Whatever you choose, kid. I’ll stand with you.']],
      tide: { lines: [['senna', 'Battle me. If you win, the choice of what happens to the moon is yours.', 'angry']], q: [['I’ll fight to protect everyone, you included.', 'bond'], ['I’ll fight to end this.', 'force']], after: [['senna', '...You’re stronger than I was. Go. Choose.', 'sad']] },
      guardian: { pre: [['narr', 'The sea parts. Ryujinmaru rises, a dragon as long as the island.']], post: [['narr', 'The fifteenth seal blazes. Beneath the waves, the Drowned Moon opens its eye.']] }
    }
  ],
  finale: {
    q: [['Calm the moon with all fifteen bonds and bring the lost isle home gently', 'bond', 12], ['Reseal the moon forever. The islands stay apart, but safe.', 'seal', 0], ['Raise the moon by force. One land again, whatever it costs.', 'force', 0]],
    end: {
      bond: { t: 'The Gentle Rising', lines: [['narr', 'Fifteen seals glow on your wrist. The guardians sing, one by one, a note older than the islands.'], ['narr', 'Slowly, so slowly that not a single cup falls from a shelf, the sixteenth isle rises from the sea.'], ['senna', 'Mother... the lighthouse. It’s still standing.', 'cry'], ['kaito', 'You did it. You actually did it. Hana, are you seeing this?!', 'laugh'], ['narr', 'Bridges of light link the islands. For the first time in four hundred years, they are one archipelago again: separate, but never apart.']] },
      seal: { t: 'The Quiet Sea', lines: [['narr', 'You raise the seals and push the moon back into its sleep. The sea goes still.'], ['senna', 'So my island stays under. I... understand. Thank you for not lying to me.', 'sad'], ['kaito', 'It’s safe. Everyone’s safe. That counts for something, right?', 'smile'], ['narr', 'The islands remain apart. Ferries cross between them. Somewhere below, a lighthouse waits for another day.']] },
      force: { t: 'The Rising Storm', lines: [['narr', 'You tear the moon from the sea. The world shakes. Islands crash together like hands clapping.'], ['narr', 'When the dust settles, there is one land. Scarred. Loud. Whole.'], ['senna', 'You did what I couldn’t. I don’t know if I should thank you.', 'think'], ['kaito', 'Hana’s okay. Everyone made it. Mostly. ...Let’s go help rebuild.', 'sad']] }
    }
  }
};
