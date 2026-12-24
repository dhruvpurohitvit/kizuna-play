/* Kizuna Isles: lore stones, side quests and isle details. Original writing. */
(function (root) {
  var L = {};
  /* three lore stones per isle; together they tell the history of the drowned sixteenth isle */
  L.stones = [
    [['The Petal Stone', 'Before there were fifteen isles there was one land, and at its heart a sixteenth hill where the moon came down to drink. The people called it Tsukishima.'],
     ['The Child’s Carving', 'Someone carved this with a small knife, long ago: “Today I chose my partner. Grandmother says the bond is a rope you cannot see, and it holds the world together.”'],
     ['The Cracked Tablet', 'When the moon-hill began to sink, the first Tamers asked the great creatures for help. Sakuramori answered first. Its petals still fall because it has never stopped mourning.']],
    [['The Ash Stone', 'Kazanoh was asked to hold the fire under the sinking hill so the sea would not boil. It agreed, and has slept in a vent of lava for nine hundred years.'],
     ['The Smith’s Mark', 'Forged here: the first seal-bracelet. Fifteen sockets, one for each guardian. No one ever made a sixteenth socket. No one asked why.'],
     ['The Warning', 'Scratched over older words: “The seals do not protect the moon. They hold it under. Ask who decided that.”']],
    [['The Tide Stone', 'Watatsume pulled the sea between the hills and made islands of them. The tide still breathes in and out, the guardian’s slow and patient breathing.'],
     ['The Keeper’s Log', 'Lighthouse log, final page: “The light on the far water is not a ship. It blinks in the old pattern. Someone is still down there, keeping a lamp lit.”'],
     ['The Shell Verse', 'Children here still sing it: “One for the petal, two for the flame, three for the water that broke us apart...” Nobody remembers the verse for sixteen.']],
    [['The Storm Stone', 'Raikazeon carries the thunder so the moon’s anger never reaches the sky. Each storm on Raiden is one of its nightmares, spent harmlessly over the sea.'],
     ['The Engineer’s Note', 'The seals give off a measurable pulse, eleven beats a minute, the same as a sleeping heart. Whatever is under the sea, it is alive.'],
     ['The Torn Banner', 'A Hollow Tide banner, half buried: “WE ARE THE CHILDREN OF THE SIXTEENTH ISLE. WE WERE NEVER ASKED.”']],
    [['The Frost Stone', 'Yukihime froze the cracks so the drowned hill would not split. She is lonely, they say, and sings to it through the ice at night.'],
     ['The Innkeeper’s Story', 'A girl with silver hair stayed at the inn once and cried at the window all night. Before she left she said: “My mother keeps a lighthouse. Under the sea.”'],
     ['The Ice-Bound Letter', '“To whoever finds this: we were not wicked. We were only on the wrong hill when the guardians chose. We are still waiting. — T.”']],
    [['The Canyon Stone', 'Iwagane is made of the hill’s own bedrock. Strike the canyon wall and you hear a hollow echo, as if the island were a lid.'],
     ['The Dig Report', 'Layer 9: pottery stamped with a crescent moon. Layer 10: a doorway, facing straight down into the sea. Excavation halted by order of the shrine.'],
     ['The Miner’s Prayer', '“Iron to iron, stone to stone, keep the lid shut, leave the moon alone.” The miners say it before every shift and none of them know why.']],
    [['The Wind Stone', 'Fujikaze holds the clouds so high that no one can see the moon’s true shape from the islands. On clear nights it looks too big. Now you know why.'],
     ['The Kite Message', 'Tied to a kite string: “From Sora, to anyone listening below. We hear the singing too. Sing back.”'],
     ['The Sky Map', 'An old chart drawn from above: fifteen islands in a ring, and in the middle a circle of darker water, exactly the size of a sixteenth isle.']],
    [['The Marsh Stone', 'Numahebi drinks the poisons that leak up from the drowned hill so they never reach the farms. The swamp is its sickbed.'],
     ['The Herbalist’s Recipe', 'Moonmoss tea: cures fever, calms frightened creatures. Grows only where the sea floor is warm. It grows thickest pointing toward the centre of the ring.'],
     ['The Boatman’s Song', '“Row soft, row slow, the moon sleeps below. If she wakes and she weeps, then the whole sea grows.”']],
    [['The Spirit Stone', 'Tsukiyomori guards the shrine of the moon itself. It was the only guardian that refused to swear the oath. It agreed only to watch.'],
     ['The Maiden’s Diary', 'The ghost child asked me again today when her mother is coming home. I did not have the heart to tell her that her mother is on the sixteenth isle.'],
     ['The Oath Scroll', '“We fifteen bind our strength to hold the moon-hill under, until the day a Tamer with fifteen bonds asks us to let go.” So there was always a way out.']],
    [['The Shadow Stone', 'Kagegarasu eats the shadows that the drowned moon casts upward. Without it, the islands would have no night at all, only a long grey dusk.'],
     ['The Lamplighter’s Rule', 'Never let all the lamps go out on Kage. In the dark you can see the sixteenth isle’s lights through the water. Some say people walk there.'],
     ['The Founder’s Confession', '“I am the one who asked the guardians to sink it. There was a sickness on the moon-hill and I was afraid. I founded the shrine so no one would ask me why.”']],
    [['The Gold Stone', 'Amahikari keeps the dawn bright so the people never notice the light that rises from below. It is tired. Even guardians get tired.'],
     ['The Painter’s Canvas', 'A painting of the ring of isles, and in the centre an island in full bloom, its people waving. The painter swears she dreamed it every night for a year.'],
     ['The Old Man’s Memory', '“My grandfather was born on the sixteenth isle. He swam out the night it sank. He said the sickness had already passed. They sank it anyway.”']],
    [['The Iron Stone', 'Kanetengu forged the chains that run from every guardian to the sea floor. Each link is engraved with a single word. The word is “sorry.”'],
     ['The Inventor’s Plan', 'A device to lift the moon-hill with gears and cables. Marked in red: “Would take nine hundred years.” Underneath: “Or one Tamer with fifteen bonds.”'],
     ['The Foreman’s Ledger', 'Every year the Hollow Tide buys iron here, and every year it is the same order: fifteen keys. Not weapons. Keys.']],
    [['The Wild Stone', 'Ookamigami howls once a year, on the night the hill sank. Every creature on every isle answers. It is the only time all five hundred kinds sing together.'],
     ['The Ranger’s Notice', 'Creatures here will not hunt near the old ring stones. They sit and face the sea instead, like dogs waiting at a door.'],
     ['The Pawprint Tablet', 'Fifteen pawprints pressed in clay, and a sixteenth, much smaller, the print of a child’s hand.']],
    [['The Dream Stone', 'Yumekane gives the drowned people dreams so they will not know how long they have waited. Every night on the sixteenth isle is the same gentle evening.'],
     ['The Fortune Card', 'The Moon, upright: a choice made in fear can be unmade with love. Reversed: some doors open only from the inside.'],
     ['The Sleeper’s Words', 'The dreamer talks in her sleep: “Tell Senna the lamp is still lit. Tell her I am not angry. Tell her to come home gently.”']],
    [['The Dragon Stone', 'Ryujinmaru is the oldest guardian and the last seal. It sleeps coiled around the moon-hill like a hand closed around a pearl.'],
     ['The Tide’s Creed', 'The Hollow Tide was founded by those who swam out the night the hill sank, and by their children. They do not want to destroy the seals. They want to go home.'],
     ['The Last Inscription', '“To the Tamer with fifteen bonds: you may hold it, you may raise it, or you may let it rise. Whichever you choose, choose it with your whole heart.”']]
  ];
  /* side quest per isle. type: lost | gather | lanterns | race */
  L.quests = [
    { type: 'lost', giver: 'Little Girl', title: 'Where did Mochi go?', ask: 'My Leafkit Mochi ran off when the petals started falling! It loves hiding somewhere quiet with lots of flowers. Please find it?', item: 'Mochi', done: 'MOCHI! You found her! She’s all petals. Thank you, thank you! Take my lucky charms!', reward: { charm: 5, money: 300 } },
    { type: 'gather', giver: 'Smith', title: 'Embers for the Forge', ask: 'The forge is dying. Bring me six living embers from around the island; they glow orange near the warm rocks. Mind your fingers.', item: 'Ember', n: 6, done: 'That’s a proper fire again. Here, I tempered these potions in the heat. They work better hot.', reward: { super: 3, money: 400 } },
    { type: 'lanterns', giver: 'Lighthouse Keeper', title: 'Light the Shore Lamps', ask: 'A storm’s coming in and the shore lamps are out. Light all five before the dark sets in, you have ninety seconds. Ships are counting on you.', item: 'Lamp', n: 5, time: 90, done: 'Every lamp burning. You may have saved a boat tonight. Take this, and come watch the sunset sometime.', reward: { great: 2, money: 500 } },
    { type: 'race', giver: 'Child', title: 'Storm Run', ask: 'Bet you can’t run through all the thunder rings before the next bolt! Seventy seconds. Go go GO!', item: 'Ring', n: 8, time: 70, done: 'Whoa, you’re FAST. Faster than lightning! Okay, okay, here’s my secret stash.', reward: { potion: 5, money: 450 } },
    { type: 'lost', giver: 'Ice Sculptor', title: 'The Runaway Model', ask: 'My little Frost model wandered off before I finished carving it. It likes cold, lonely places, far from the warm inn. Could you bring it back?', item: 'Snowpup', done: 'There you are, you little runaway! Now I can finish the sculpture. Here, for your trouble.', reward: { cure: 3, money: 600 } },
    { type: 'gather', giver: 'Archaeologist', title: 'Moon Pottery', ask: 'I found pottery stamped with crescent moons, scattered by the last rockslide. Bring me six shards. This could rewrite history.', item: 'Shard', n: 6, done: 'Look at this, the moon and a hill, and people dancing around it. The sixteenth isle was real. Thank you.', reward: { great: 3, money: 700 } },
    { type: 'race', giver: 'Kite Maker', title: 'Ride the Wind', ask: 'The wind’s perfect! Run through every wind ring before it changes, seventy-five seconds. If you can do that, you can fly.', item: 'Ring', n: 8, time: 75, done: 'You moved like a kite in a gale! Here, take some of my best potions.', reward: { super: 4, money: 800 } },
    { type: 'gather', giver: 'Herbalist', title: 'Moonmoss Remedy', ask: 'The marsh creatures are coughing. Moonmoss cures it, but it only glows at the swamp’s edges. Six bundles, please.', item: 'Moonmoss', n: 6, done: 'The tea is brewing. They’ll be well by morning. You have a kind heart. Take these cures.', reward: { cure: 4, super: 2, money: 800 } },
    { type: 'lanterns', giver: 'Shrine Maiden', title: 'Lanterns for the Lost', ask: 'Tonight we light five lanterns for the people under the sea. They must all be burning within eighty seconds or the prayer breaks.', item: 'Lantern', n: 5, time: 80, done: 'Can you hear it? The sea is quieter. They know someone remembers. Please take this blessing.', reward: { great: 4, money: 900 } },
    { type: 'lost', giver: 'Lamplighter', title: 'The Shadow Pup', ask: 'My little shadow creature slipped off into the dark. It hides as far from the lamps as it can get. Bring it home before the night eats it.', item: 'Shadepup', done: 'There you are. Don’t you ever do that again. Thank you, traveller. Light follows you.', reward: { super: 4, charm: 5, money: 1000 } },
    { type: 'gather', giver: 'Painter', title: 'Colours of Dawn', ask: 'I need six sunstones to mix the colour of dawn. They shine gold, scattered all over the hills. Then I can finish the moon-isle painting.', item: 'Sunstone', n: 6, done: 'This gold is perfect. When the painting is finished, you’ll be in it. Take this for now.', reward: { great: 4, money: 1200 } },
    { type: 'race', giver: 'Inventor', title: 'Gear Trial', ask: 'I need to test my new timing gears. Run through all eight checkpoints in sixty-five seconds. For science!', item: 'Ring', n: 8, time: 65, done: 'Sixty-five seconds, the gears work perfectly! You’re a fantastic test subject. Here, a grant from my research fund.', reward: { super: 5, money: 1400 } },
    { type: 'lost', giver: 'Wild Child', title: 'Littlest Wolf', ask: 'The littlest wolf pup ran away from the pack. Pups always go up high to howl. Can you find it before the big wolves worry?', item: 'Wolfpup', done: '*howls happily* The pack says thank you! Here, they wanted you to have this.', reward: { great: 5, money: 1500 } },
    { type: 'lanterns', giver: 'Dreamer', title: 'Dream Lamps', ask: 'If the five dream lamps go dark, everyone on the isle has nightmares. Light them all in seventy-five seconds, before I fall asleep again...', item: 'Dream Lamp', n: 5, time: 75, done: 'Mmm... sweet dreams for everyone tonight. And for you. Take this before I forget I gave it to you.', reward: { great: 5, super: 3, money: 1800 } },
    { type: 'gather', giver: 'Shio', title: 'Pearls of the Moon', ask: 'Six moon pearls washed up when the last seal trembled. Collect them for me. When the moon rises, I want to give them back to her.', item: 'Moon Pearl', n: 6, done: 'Six pearls. Six hundred years of waiting in each. Thank you, Tamer. Here. You will need these for what comes next.', reward: { great: 6, super: 5, money: 2500 } }
  ];
  L.itemIcon = { Ember: '🔥', Shard: '🏺', Moonmoss: '🌿', Sunstone: '☀️', 'Moon Pearl': '🦪', Ring: '◯', Lamp: '🏮', Lantern: '🏮', 'Dream Lamp': '🏮', Mochi: '🐱', Snowpup: '🐶', Shadepup: '🐾', Wolfpup: '🐺' };
  /* signposts and flavour */
  L.tips = [
    'Tall grass hides wild creatures. Battle them to level up your team.',
    'Trainers on the path will challenge you when they see you. Beat them for money.',
    'The Shrine Healer is free. Visit whenever your team is hurt.',
    'Glowing stones tell the isle’s history. Read them all.',
    'Tap the minimap to open the full isle map. Pinch to zoom.',
    'Drag anywhere on the world to turn the camera a little.',
    'Lost? Press 🧭 Guide and follow the light.',
    'Earn money: battle prizes, path trainers, 🥋 Dojo sparring, ✨ sparkles on the ground, 📋 daily bounties, quests, treasure, a daily allowance, and rehoming spare creatures.',
    'The 🥋 Dojo Master teaches new techniques: own-type moves as your creature grows, plus coverage moves of other types.',
    'Moves have styles: ⚡ strikes first, 🔁 hits 2–4 times, 🩸 drains HP, 🎯 high critical, 💥 huge power with recoil.',
    'Fill the 💗 Bond meter in battle to unleash a Kizuna Burst ultimate once per battle.',
    '★ Radiant creatures glow gold and are rare. ◆ Rare creatures from distant isles roam the tall grass. Both are shown on the minimap.',
    'Every 10 new species in your Dex earns a reward.',
    'After calming a guardian, sail on with ⛵ any time.'
  ];
  if (typeof module !== 'undefined') module.exports = L; else root.KZLORE = L;
})(this);
