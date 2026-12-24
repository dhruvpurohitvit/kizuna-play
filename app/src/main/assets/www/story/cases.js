/* WATCH CASEBOOK: interactive 3D cases set in Vellmar, between the chapters of the Salt Ledger. */
(function () {
  var K = function (k, p, o) { o = o || {}; o.k = k; o.p = p; return o; };
  var core = window.BOOK1.chars;
  function cast(extra) { var c = { nadi: core.nadi, elias: core.elias, kit: core.kit, reyes: core.reyes, lune: core.lune, narr: core.narr }; for (var k in extra) c[k] = extra[k]; return c; }
  var CB = window.CASEBOOK = [];

  /* ================= CASE 1: THE LANTERN-MAKER'S LAST ORDER ================= */
  CB.push({
    id: 'c1', series: 'Watch Casebook · Case 1', title: 'The Lantern-Maker\'s Last Order', hero: 'nadi', narrName: 'Watch Report', voiceDir: '../audio/c1/', menuRoom: 'workshop', endCount: 2, nextText: 'Back to the Casebook',
    tag: 'An old man, a cold stove, a dead canary. Everyone says accident. The canary disagrees.',
    chars: cast({
      marta: { n: 'Marta Wynn', col: '#8a4a3a', side: 'r', voice: [2, .97], bio: 'Tobiah\'s daughter. 38. Tally-clerk at the Kessel salt warehouse. Sharp, tired, owes rent.', face: { g: 'f', hair: 'pony', hairColor: '#4a2a1a', skin: '#e9c2a0', eyes: 'sharp', eyeColor: '#4a6a3a', outfit: '#5a3a3a', accent: '#c9a24a' } },
      ines: { n: 'Ines Calder', col: '#3a7a8a', side: 'r', voice: [4, 1.04], bio: 'Tobiah\'s apprentice. 20. Inventor of a glowing salt-dust glaze. Sleeps in the workshop on Tuesdays.', face: { g: 'f', hair: 'curly', hairColor: '#2a1d16', skin: '#a86f4c', eyes: 'round', eyeColor: '#3a2418', outfit: '#3a6a7a', accent: '#ffd35c', blush: 1 } },
      gerrit: { n: 'Gerrit Hale', col: '#6a6a2a', side: 'r', voice: [5, .95], bio: 'Rival lantern-maker. 55. Loud, proud, lost the Lanternfall contract to Tobiah.', face: { g: 'm', hair: 'short', hairColor: '#8a5a2a', skin: '#f0c8a8', eyes: 'narrow', eyeColor: '#4a6a8a', outfit: '#6a5a2a', accent: '#ffd35c', beard: 1, brows: 'thick', age: 'old' } }
    }),
    rooms: {
      workshop: { w: 7, d: 6, h: 3.2, wall: '#4a3428', wallK: 'wood', floor: '#5a4030', trim: '#2a1a12', sky: '#120c08', start: [0, 2.4, 0, -.22], light: { sky: '#ffd8b0', ground: '#3a2418', hemi: .5, points: [[-1, 2.2, -1, '#ffb36b', 1.6, 7], [2, 1.5, 1, '#ff9a5a', 1, 5]] },
        objs: [K('table', [-1, 0, -1.6], { w: 2.4, d: 1, c: '#6a4426' }), K('lantern', [-1.7, 1, -1.6], { c: '#ff9a4a', r: .14 }), K('lantern', [-1.2, 1, -1.5], { c: '#ffcf5a', r: .12 }), K('lantern', [-.5, 1, -1.7], { c: '#7fe8ff', r: .13 }), K('paper', [-.2, .79, -1.4]), K('book', [.0, .78, -1.8], { c: '#5a3a26' }),
          { t: 'cyl', p: [2.4, .5, -2], s: [.45, 1, 16, .5], c: '#2a2a30' }, { t: 'cyl', p: [2.4, 2.1, -2.3], s: [.12, 2.4], c: '#3a3a40' }, { t: 'box', p: [2.4, .55, -1.6], s: [.3, .3, .1], c: '#5a2a1a', e: '#2a0a00', ei: .3 },
          { t: 'box', p: [-2.8, .25, 1.4], s: [.9, .3, 1.9], c: '#5a4a3a' }, { t: 'box', p: [-2.8, .45, 1.4], s: [.85, .1, 1.8], c: '#3a6a7a', ol: 0 }, { t: 'box', p: [-2.8, .52, 2.1], s: [.6, .1, .3], c: '#f4f0e8' },
          { t: 'cyl', p: [1.2, 1.4, -2.6], s: [.22, .5, 10], c: '#c9a24a', op: .9 }, { t: 'sph', p: [1.2, 1.35, -2.6], s: [.07], c: '#ffe25a' },
          K('shelf', [3.3, 0, 0], { ry: -Math.PI / 2, w: 2.2, h: 2, seed: 21 }), { t: 'box', p: [-3.44, 1.6, -.6], s: [.04, .8, 1], c: '#f3ead2' }, K('window', [0, 2, -2.94], { w: 1.4, h: 1, c: '#2a3a5a', e: '#1a2a4a' }), K('door', [0, 0, 2.94], { ry: Math.PI }), { t: 'box', p: [3, 1, 2.6], s: [.2, 2, .2], c: '#8a6a4a' }],
        clues: [
          { id: 'canary', p: [1.2, 1.4, -2.5], hint: 'The birdcage. Canaries are older than science.', lines: [['think', 'The canary is dead on the floor of its cage. Miners carry them for one reason: bad air kills a bird before it kills a man.'], ['lune', 'neutral', 'Cherry-red lips on the old man, too. Stove fumes. He went to sleep and didn\'t wake.']], ev: 'fumes' },
          { id: 'stove', p: [2.4, 1, -1.6], hint: 'The stove and its chimney pipe.', lines: [['think', 'Soot blown back out around the stove door, in a fan across the floor. The pipe wasn\'t drawing. Something stopped it.'], ['elias', 'think', 'An old stove fails slowly. This one choked all at once.']], ev: 'soot' },
          { id: 'flue', p: [2.4, 3.0, -2.3], hint: 'Look up. Where does the pipe go?', lines: [['think', 'Elias props the ladder and reaches into the flue from the roof hatch. He pulls out a wad of wet sacking, packed hard.'], ['elias', 'cold', 'Somebody climbed up there and corked this chimney like a wine bottle.'], ['think', 'Stencilled on the sack: KS. Kessel Salt.']], ev: 'sack' },
          { id: 'log', p: [-.2, .9, -1.4], hint: 'His workbench papers.', lines: [['think', 'Tobiah\'s glaze-test log. Last line, in a steady hand: *"22:15. Batch 9 fired. Stove drawing well, flame steady. Bed."*'], ['nadi', 'think', 'So the chimney was clear at quarter past ten. It was blocked after.']], ev: 'log' },
          { id: 'cot', p: [-2.8, .7, 1.4], hint: 'Who usually sleeps on that cot?', lines: [['think', 'The cot by the wall has a green blanket with initials stitched in the corner: *I.C.*'], ['think', 'Tobiah Wynn died on someone else\'s bed.']], ev: 'cot' },
          { id: 'roster', p: [-3.4, 1.7, -.6], hint: 'The paper pinned to the wall.', lines: [['think', 'A duty roster. *"Mon: T. nights. Tue: Ines nights (stock & kiln). Wed: T."*'], ['think', 'Last night was Tuesday. This was Ines\'s night.'], ['think', 'Pinned under it, a scrap: *"Fever, so sorry! Master T. says he\'ll sit the kiln tonight. Ines."*']], ev: 'roster' },
          { id: 'will', p: [.0, .9, -1.8], hint: 'The ledger on the bench is a draft of something.', lines: [['think', 'A draft will, unsigned. *"The shop, its tools and its formulas to my apprentice, Ines Calder. To my daughter Marta, my love, and the sum of 40 crowns."*'], ['think', 'Signing set for Thursday, with a notary. Today is Wednesday.']], ev: 'will' },
          { id: 'ladder', p: [3, 1.2, 2.5], hint: 'The roof ladder by the door.', lines: [['think', 'The roof ladder. White crust on the lower rungs. I scrape a little off. Salt. Coarse warehouse salt, not sea spray.'], ['elias', 'neutral', 'Whoever climbed this had warehouse salt on their boots.']], ev: 'ladder' }
        ] },
      interview: window.BOOK1.rooms.interview,
      quarter: window.BOOK1.rooms.quarter
    },
    evidence: {
      fumes: { n: 'Stove fumes', ic: '🐤', d: 'Dead canary, cherry-red lips. Tobiah died of stove fumes in his sleep.' },
      soot: { n: 'Blown-back soot', ic: '💨', d: 'Soot fanned out of the stove door. The chimney stopped drawing suddenly.' },
      sack: { n: 'KS sacking', ic: '🧺', d: 'Wet sacking packed into the flue from the roof. Stencilled KS: Kessel Salt warehouse.' },
      log: { n: 'Glaze log', ic: '📓', d: '"22:15. Stove drawing well, flame steady. Bed." The flue was clear at 22:15.' },
      cot: { n: 'The I.C. blanket', ic: '🛏️', d: 'Tobiah died on the apprentice\'s cot, under her blanket.' },
      roster: { n: 'Roster and note', ic: '📌', d: 'Tuesday is Ines\'s night in the workshop. She was ill; Tobiah took her place at the last minute.' },
      will: { n: 'Unsigned will', ic: '📜', d: 'The shop to Ines Calder, to be signed Thursday. Marta gets 40 crowns.' },
      ladder: { n: 'Salted ladder', ic: '🪜', d: 'Coarse warehouse salt on the roof-ladder rungs.' },
      guild: { n: 'Guild dinner', ic: '🍷', d: 'Gerrit Hale was at the Lamplighters\' Hall dinner from 20:00 until 02:00 in front of forty guests.' },
      landlady: { n: 'Landlady\'s word', ic: '🏠', d: 'Marta\'s landlady heard her go out at 23:00 and come back at one, boots on the stairs.' },
      letter: { n: 'Tobiah\'s letter', ic: '✉️', d: 'Found in Marta\'s coat: "Marta, I am telling you before Thursday so you hear it from me. The shop goes to Ines."' }
    },
    interros: {
      gerrit: { who: 'gerrit', title: 'Gerrit Hale · testimony',
        intro: [['room', 'interview', 'look'], ['show', 'gerrit', 'angry', 'r'], ['say', 'gerrit', 'angry', 'I know what you\'re thinking. Everyone heard me shout at him in the Guild Hall. "You\'ll regret undercutting me." I meant his *prices*.']],
        stmts: [
          { t: 'I was at the Guild dinner from eight until two in the morning. Ask anyone. Ask the forty people I bored with my speech.', emo: 'smug', press: [['say', 'gerrit', 'smug', 'Forty witnesses and a roast goose. You can\'t buy an alibi like that.']] },
          { t: 'Tobiah was a stubborn old goat with a good eye. I\'d never have hurt him. I wanted to *beat* him.', emo: 'sad', press: [['say', 'gerrit', 'sad', 'We apprenticed together, fifty years back. Same master. Same beatings.']] },
          { t: 'If you want to know who wanted that shop, ask his daughter. She\'s been at him for months to sell.', emo: 'cold', press: [['say', 'gerrit', 'cold', 'Marta owes half the Shelf. She wanted the shop sold and the money in her hand. The old man wouldn\'t.']] }
        ],
        outro: [], fail: [] },
      marta: { who: 'marta', title: 'Marta Wynn · testimony',
        intro: [['room', 'interview', 'look'], ['show', 'marta', 'sad', 'r'], ['show', 'nadi', 'neutral', 'l'], ['say', 'marta', 'sad', 'My father is dead and you\'re treating me like a suspect. The stove was a hundred years old. It finally killed him. I told him it would.']],
        stmts: [
          { t: 'It was an accident. That stove has been smoking for years.', emo: 'sad', lie: ['sack', 'soot'], hint1: 'Was it really the stove\'s fault?', hint2: 'What was found in the chimney?', press: [['say', 'marta', 'cold', 'I begged him to replace it. He said it had "character."']], brk: [['say', 'nadi', 'neutral', 'The chimney was packed with wet sacking, Miss Wynn. From the roof. Somebody climbed up and corked it.'], ['say', 'marta', 'shock', 'That\'s... that\'s not possible.']] },
          { t: 'I haven\'t been near the workshop in weeks. We weren\'t speaking.', emo: 'cold', lie: ['landlady', 'ladder'], hint1: 'Where was she last night?', hint2: 'Someone in her building heard her go out.', press: [['say', 'marta', 'cold', 'We argued about money. Every conversation with my father was about money.']], brk: [['say', 'nadi', 'neutral', 'Your landlady heard you go out at eleven and come back at one. And the roof ladder is crusted with warehouse salt. Your warehouse.'], ['say', 'marta', 'nervous', 'Half the Shelf walks through salt.']] },
          { t: 'And I didn\'t know anything about any will. He never told me his business.', emo: 'neutral', lie: 'letter', hint1: 'What was in her coat?', hint2: 'Tobiah wrote to her.', press: [['say', 'marta', 'neutral', 'He never told me anything. He told *her* everything. His precious apprentice.']], brk: [['say', 'nadi', 'cold', 'He wrote to you. "I\'m telling you before Thursday so you hear it from me. The shop goes to Ines." It was in your coat pocket.'], ['say', 'marta', 'angry', 'Forty crowns! Forty crowns and his *love*! After I nursed him through two winters!']] },
          { t: 'I would never, ever hurt my father.', emo: 'cry', lie: ['roster', 'cot'], hint1: 'Was her father ever meant to be in that bed?', hint2: 'Whose night was Tuesday?', press: [['say', 'marta', 'cry', 'He taught me to cut lantern paper when I was four. I would never.']], brk: [['say', 'nadi', 'sad', 'No. You wouldn\'t. Tuesday was Ines\'s night. Her cot. Her blanket. You didn\'t know she was ill and he\'d taken her place.'], ['fx', 'shake'], ['say', 'marta', 'cry', 'It was supposed to be *her*. Tuesday is *her* night. It\'s always her night.'], ['say', 'marta', 'cry', 'I climbed up there and stood on that roof in the cold and I listened and I thought, she\'s asleep, she won\'t feel anything. I killed my father in his sleep.']] }
        ],
        outro: [['narr', 'Marta Wynn was charged at 16:20. She asked for one thing: that the Lanternfall lanterns her father made be floated anyway.'], ['clear']],
        fail: [['show', 'elias', 'neutral', 'l'], ['say', 'elias', 'neutral', 'Let\'s pause. Miss Wynn, some water.'], ['think', 'I\'m guessing. Line up what I actually have.'], ['hide', 'elias']] }
    },
    boards: { main: { title: 'Who Corked the Chimney?', qs: [
      { q: 'Accident or murder?', short: 'How', pin: [20, 8], opts: ['sack', 'fumes', 'will', 'guild'], a: 0, why: 'Sacking packed into the flue from the roof. No accident.', hint: 'What came out of the chimney?' },
      { q: 'When was the chimney blocked?', short: 'When', pin: [78, 8], link: [0], opts: ['log', 'roster', 'landlady', 'soot'], a: 0, why: 'At 22:15 the stove drew well. Blocked after that.', hint: 'Tobiah wrote down his last test.' },
      { q: 'Who was the killer actually trying to kill?', short: 'Target', pin: [50, 34], link: [0, 1], opts: ['roster', 'will', 'fumes', 'guild'], a: 0, why: 'Tuesday was Ines\'s night. Tobiah only took her place because she was ill.', hint: 'Whose bed was it?' },
      { q: 'Who wanted Ines dead before Thursday?', short: 'Who', pin: [20, 60], link: [2], opts: ['marta', 'gerrit', 'ines', 'elias'], a: 0, why: 'The will gave the shop to Ines on Thursday. Marta knew from her father\'s letter.', hint: 'Who loses if the will is signed?' },
      { q: 'What puts Marta on that roof?', short: 'Proof', pin: [80, 60], link: [3], opts: ['ladder', 'guild', 'log', 'fumes'], a: 0, why: 'Warehouse salt on the ladder, KS sacking, and her landlady heard her out from eleven to one.', hint: 'Where does Marta work?' }
    ] } },
    ciphers: {}, timed: {},
    endings: {
      just: { t: 'The Last Order', d: 'You found the killer by finding the right victim. Ines Calder signed nothing on Thursday, but the Guild gave her the shop anyway. On Lanternfall, every lantern on the water from the Wynn workshop glows the pale blue of her glaze.' },
      gerrit: { t: 'The Wrong Man', d: 'You charged Gerrit Hale. Forty dinner guests swore him free in an afternoon, and by then Marta Wynn had taken the evening ferry out of Vellmar. Ines locked the workshop door and never slept there again.' }
    },
    codex: window.BOOK1.codex,
    script: [
      ['chapter', 'Case 1', 'The Lantern-Maker\'s Last Order'],
      ['room', 'workshop', 'look'],
      ['narr', 'Watch report. Wednesday, Lanternfall week. Tobiah Wynn, 70, lantern-maker of Wick Lane, found dead in his workshop at seven by his apprentice. Preliminary cause: stove fumes. Preliminary finding: accident.'],
      ['person', 'nadi'], ['person', 'elias'],
      ['show', 'elias', 'sad', 'r'],
      ['say', 'elias', 'sad', 'He made the lanterns for half the Quarter. I bought my wife\'s first Lanternfall lantern from him. Blue, with a fish.'],
      ['show', 'nadi', 'think', 'l'],
      ['say', 'nadi', 'think', 'The Constabulary would sign this as an accident before breakfast. Let\'s make sure it is one.'],
      ['clear'],
      ['investigate', 'workshop'],
      ['show', 'elias', 'cold', 'r'], ['show', 'nadi', 'neutral', 'l'],
      ['say', 'nadi', 'cold', 'Someone corked the chimney after a quarter past ten. And Tobiah wasn\'t even supposed to be sleeping here.'],
      ['say', 'elias', 'cold', 'Which means someone came to kill a girl of twenty and killed an old man instead.'],
      ['clear'],
      ['room', 'quarter', 'look'],
      ['person', 'ines'],
      ['show', 'ines', 'cry', 'r'],
      ['say', 'ines', 'cry', 'I had a fever. I sent a note. He said, "Rest, I\'ll sit the kiln." He was always saying things like that. Like it was nothing.'],
      ['show', 'nadi', 'sad', 'l'],
      ['say', 'nadi', 'sad', 'Ines, did you know about the will?'],
      ['say', 'ines', 'shock', 'Will? He... no. He said I\'d have a place as long as there was a shop. I thought he meant a *job*.'],
      ['say', 'ines', 'nervous', 'Marta came by last week. They shouted. She said, "You\'ll give it all to a stray." I thought she meant the canary.'],
      ['clear'],
      ['narr', 'Shelf Watch, 13:00. Two people with reasons. Mr Gerrit Hale, rival maker, who threatened the victim publicly. Miss Marta Wynn, the daughter.'],
      ['choice', [['Question Gerrit Hale first', [['person', 'gerrit'], ['interro', 'gerrit']]], ['Go straight to Marta Wynn', []]], 'Who do you question first?'],
      ['label', 'toMarta'],
      ['narr', 'Constable Pike reports: Marta Wynn\'s landlady heard her go out at eleven last night and come back around one. And in Miss Wynn\'s coat, hanging in the hall, a letter in her father\'s hand.'],
      ['evidence', 'landlady'], ['evidence', 'letter'], ['evidence', 'guild', 1],
      ['person', 'marta'],
      ['show', 'nadi', 'think', 'l'],
      ['think', 'Before I sit across from her, let me be sure of every pin.'],
      ['clear'],
      ['board', 'main'],
      ['choice', [['Charge Marta Wynn', 'mWay'], ['Charge Gerrit Hale', 'gWay']], 'The board is pinned. Who do you bring in for the charge?'],
      ['label', 'gWay'],
      ['show', 'elias', 'shock', 'r'],
      ['say', 'elias', 'shock', 'Gerrit? Nadi, the man was eating goose in front of forty people. You\'re sure?'],
      ['choice', [['No. Let me think again.', 'mWay'], ['I\'m sure.', 'gEnd']]],
      ['label', 'gEnd'], ['end', 'gerrit'],
      ['label', 'mWay'],
      ['interro', 'marta'],
      ['room', 'workshop', 'still'],
      ['show', 'ines', 'sad', 'r'],
      ['say', 'ines', 'sad', 'Will you help me light them? His last order. Three hundred for the harbour.'],
      ['show', 'nadi', 'smile', 'l'],
      ['say', 'nadi', 'smile', 'All three hundred.'],
      ['end', 'just']
    ]
  });

  /* ================= CASE 2: FOUR BELLS EARLY ================= */
  CB.push({
    id: 'c2', series: 'Watch Casebook · Case 2', title: 'Four Bells Early', hero: 'nadi', narrName: 'Watch Report', voiceDir: '../audio/c2/', menuRoom: 'pawn', endCount: 2, nextText: 'Back to the Casebook',
    tag: 'Three witnesses heard the shout just after the bell. The bell was the first liar.',
    chars: cast({
      cass: { n: 'Cass Oake', col: '#6a3a8a', side: 'r', voice: [6, 1.02], bio: 'The victim\'s nephew and heir. 26. Charming, broke, good with his hands.', face: { g: 'm', hair: 'spiky', hairColor: '#2a1a14', skin: '#e9b48f', eyes: 'sharp', eyeColor: '#6a3a2a', outfit: '#4a2a5a', accent: '#c9a24a' } },
      ada: { n: 'Ada Thorn', col: '#3a6a4a', side: 'r', voice: [7, 1], bio: 'Keeper of the Bell Street tide-bell. 31. Winds the tower clock every dawn. In love with someone she shouldn\'t be.', face: { g: 'f', hair: 'side', hairColor: '#3a2418', skin: '#ffe0c7', eyes: 'soft', eyeColor: '#3f6a4a', outfit: '#3a5a4a', accent: '#c9a24a', earrings: 1 } },
      ning: { n: 'Old Ning', col: '#a06a2a', side: 'r', voice: [10, 1], bio: 'Runs the noodle stall under the bell tower. 67. Sets his pocket watch by the harbour bells, never by Bell Street.', face: { g: 'm', hair: 'bald', hairColor: '#ddd', skin: '#e9c49a', eyes: 'narrow', eyeColor: '#3a2418', outfit: '#a8763e', accent: '#fff', beard: 1, age: 'old' } }
    }),
    rooms: {
      pawn: { w: 6, d: 6, h: 3, wall: '#3a3046', wallK: 'stripe', floor: '#4a3a30', sky: '#0c0a12', start: [0, 2.4, 0, -.25], light: { sky: '#d8c8ff', ground: '#2a1a20', hemi: .5, points: [[0, 2.3, -.8, '#ffcf8a', 1.6, 6]] },
        objs: [{ t: 'box', p: [0, .5, -1.4], s: [3, 1, .7], c: '#5a3a26' }, { t: 'box', p: [0, 1.02, -1.4], s: [3, .04, .7], c: '#bfe8ff', op: .4, ol: 0 }, K('shelf', [-2.6, 0, -.6], { ry: Math.PI / 2, w: 2.4, seed: 31 }), K('shelf', [2.6, 0, -.6], { ry: -Math.PI / 2, w: 2.4, seed: 32 }),
          K('figure', [.6, 0, .2], { pose: 'lie', c: '#3a3a2a', sk: '#e9c2a0' }), { t: 'cyl', p: [-.2, .03, .7], s: [.06, .02], c: '#d9b15c' }, K('cup', [1, 1.02, -1.3]), { t: 'box', p: [-.9, 1.1, -1.4], s: [.3, .14, .2], c: '#c9a24a' }, K('window', [0, 1.8, -2.94], { w: 1.6, h: 1, c: '#2a3a5a', e: '#1a2a4a' }), K('door', [0, 0, 2.94], { ry: Math.PI }), { t: 'box', p: [1.3, 1.3, -2.85], s: [.6, .6, .1], c: '#8a6a4a' }, { t: 'cyl', p: [1.3, 1.3, -2.78], s: [.24, .02, 24], c: '#f4f0e8', r: [Math.PI / 2, 0, 0] }],
        clues: [
          { id: 'watch', p: [-.2, .2, .7], hint: 'Something small and gold on the floor by him.', lines: [['think', 'His pocket watch, face cracked, hands stopped at *1:47*. A good Harbour-certified watch. It was right yesterday; his ledger shows he set it at noon.'], ['lune', 'neutral', 'Struck once, from behind, hard. He fell and the watch broke under him. That\'s your time of death, give or take a breath.']], ev: 'watch' },
          { id: 'till', p: [-.9, 1.25, -1.4], hint: 'The counter. What was taken?', lines: [['think', 'The till is open but full. Forty crowns in notes. Nobody robbed this man.'], ['elias', 'think', 'So it was personal. Or it was about something bigger than a till.']], ev: 'till' },
          { id: 'ledgerp', p: [1, 1.15, -1.3], hint: 'His pawn ledger by the tea cup.', lines: [['think', 'The pawn book. Yesterday\'s entry: *"Cass. Final notice. 300 crowns owed. Will speak to notary Friday re: inheritance."*'], ['think', 'He was going to cut his nephew out.']], ev: 'debt' },
          { id: 'clock', opt: 1, p: [1.3, 1.4, -2.75], hint: 'The shop clock on the back wall.', lines: [['think', 'The shop\'s wall clock says ten to nine. My watch says nine exactly. It runs slow; he never fixed it. Nobody would use it for anything.']] },
          { id: 'mud', p: [.6, .1, 1.2], hint: 'The floor near the door.', lines: [['think', 'A partial boot print by the door in black grease, not mud. Clock oil. It smells of almonds and iron.'], ['elias', 'neutral', 'Clockmaker\'s oil. Or bell-keeper\'s.']], ev: 'oil' }
        ] },
      tower: { w: 4.5, d: 4.5, h: 4, wall: '#3a3a3a', wallK: 'stone', floor: '#4a4036', trim: '#222', sky: '#0b0c12', start: [0, 1.6, 0, .05], light: { sky: '#cfd8ff', ground: '#2a2a2a', hemi: .55, points: [[0, 2.5, -1, '#ffcf8a', 1.4, 6]] },
        objs: [{ t: 'cyl', p: [0, 2.3, -1.6], s: [.9, .1, 32], c: '#f4f0e8', r: [Math.PI / 2, 0, 0] }, { t: 'box', p: [0, 2.3, -1.68], s: [2, 2, .1], c: '#5a4030' }, { t: 'box', p: [0, 2.5, -1.5], s: [.04, .6, .02], c: '#111', r: [0, 0, .3], ol: 0 }, { t: 'box', p: [0, 2.35, -1.5], s: [.05, .4, .02], c: '#111', r: [0, 0, 1.6], ol: 0 },
          { t: 'cone', p: [0, 3.5, 0], s: [.7, .9], c: '#b8893a' }, { t: 'cyl', p: [0, 3.95, 0], s: [.04, .2], c: '#333' }, { t: 'cyl', p: [.4, .6, -1.5], s: [.25, 1.2], c: '#6a5a4a' }, { t: 'tor', p: [.4, 1, -1.3], s: [.3, .05], c: '#8a7a6a' }, K('table', [-1.4, 0, .6], { w: .9, d: .6 }), { t: 'cyl', p: [-1.5, .8, .6], s: [.08, .12], c: '#2a2a30' }, K('ladder', [1.6, 0, 1.2], { h: 3.5 })],
        clues: [
          { id: 'fast', p: [0, 2.3, -1.5], hint: 'The tower clock face.', lines: [['think', 'I check the tower clock against Elias\'s Harbour watch. The tower is *twenty minutes fast*.'], ['elias', 'shock', 'Twenty minutes. Ada winds this every dawn and checks it against the harbour gun. It has never been twenty seconds off in her life.']], ev: 'fast' },
          { id: 'screws', p: [.15, 1.9, -1.55], hint: 'The clock\'s face plate. Look at the screws.', lines: [['think', 'Bright scratches on the face-plate screws. New. Someone opened this clock recently, with the wrong screwdriver.'], ['think', 'And a smear of black oil on the rim. Same almond smell as the print in the pawnshop.']], ev: 'screws' },
          { id: 'keyhook', p: [-1.4, .9, .6], hint: 'Ada\'s table. Where does she keep her key?', lines: [['think', 'A key-hook over the table, and a ring of tower keys. One loop on the ring is newer, cut brass, bright.'], ['think', 'A copy has been made of this key. Recently.']], ev: 'key' }
        ] },
      interview: window.BOOK1.rooms.interview,
      quarter: window.BOOK1.rooms.quarter
    },
    evidence: {
      watch: { n: 'Stopped watch, 1:47', ic: '⌚', d: 'Harlan Oake\'s watch broke as he fell. Harbour-certified, set at noon. He died at 1:47, real time.' },
      till: { n: 'Full till', ic: '💰', d: 'Forty crowns untouched. Not a robbery.' },
      debt: { n: 'Final notice', ic: '📕', d: 'Pawn book: Cass owes 300 crowns. Harlan meant to see the notary Friday about the inheritance.' },
      oil: { n: 'Oily boot print', ic: '👞', d: 'Black clock oil, almond-scented, by the pawnshop door.' },
      fast: { n: 'Tower clock, 20 min fast', ic: '🕰️', d: 'The Bell Street tower clock runs exactly twenty minutes fast. Its bell rang "four bells" at 1:28, not 1:48.' },
      screws: { n: 'Scratched screws', ic: '🪛', d: 'The clock face was opened recently. Black almond-oil on the rim.' },
      key: { n: 'Copied tower key', ic: '🗝️', d: 'A newly cut copy hangs on Ada\'s key ring. Someone had a key made.' },
      ningw: { n: 'Ning\'s timeline', ic: '🍜', d: 'Old Ning: the Bell Street bell rang 1:28 by his harbour-set watch. Cass ate fast and left at 1:35. Harbour bells rang low water at 1:48.' },
      tide: { n: 'Tide table', ic: '🌊', d: 'Low water, four bells, at 1:48 that night.' }
    },
    interros: {
      ada: { who: 'ada', title: 'Ada Thorn · testimony',
        intro: [['room', 'tower', 'look'], ['show', 'ada', 'nervous', 'r'], ['say', 'ada', 'nervous', 'Inspector. I heard about Mr Oake. Terrible. Are you here about the bell?']],
        stmts: [
          { t: 'My clock is right. I set it to the harbour gun every morning. It\'s never wrong.', emo: 'smug', lie: 'fast', hint1: 'Is it right now?', hint2: 'Compare the clock to a Harbour watch.', press: [['say', 'ada', 'smug', 'Eleven years. Not one complaint from the Harbour Master.']], brk: [['say', 'nadi', 'neutral', 'It\'s twenty minutes fast right now, Ada. Last night it rang four bells at 1:28.'], ['say', 'ada', 'shock', 'That... no. That\'s not possible. I wound it at dawn.']] },
          { t: 'Nobody touches my clock but me. There\'s one key and it\'s on my ring.', emo: 'neutral', lie: ['key', 'screws'], hint1: 'How many keys are there really?', hint2: 'Look at the key ring itself.', press: [['say', 'ada', 'neutral', 'The Guild gave me the key when Father died. It never leaves me.']], brk: [['say', 'nadi', 'sad', 'There\'s a new copy on your ring, Ada. Freshly cut. And someone opened the face-plate with the wrong screwdriver.'], ['say', 'ada', 'sad', 'Cass borrowed it. Two weeks ago. He said he wanted to... he wanted to surprise me. Carve our initials in the bell beam.'], ['say', 'ada', 'cry', 'He said it would be romantic. He said nobody would ever see them but us.']] },
          { t: 'Cass was with me most of last night. Well, until one.', emo: 'smile', press: [['say', 'ada', 'smile', 'Then he went for noodles. He\'s always hungry.'], ['think', 'Until one. The bell rang four at 1:28 by the tower and 1:48 by the harbour.']] }
        ],
        outro: [['set', { ada_broke: 1 }], ['clear']],
        fail: [['say', 'ada', 'angry', 'I think you should go, Inspector.'], ['think', 'Too many wild accusations. Start again, with what I can prove.']] },
      cass: { who: 'cass', title: 'Cass Oake · testimony',
        intro: [['room', 'interview', 'look'], ['show', 'cass', 'smile', 'r'], ['show', 'nadi', 'neutral', 'l'], ['say', 'cass', 'smile', 'Inspector. Uncle Harlan was a hard man, but he was all the family I had. Ask me anything.']],
        stmts: [
          { t: 'When the bell rang four, I was at Ning\'s stall eating noodles. Ning will tell you. Three people heard Uncle shout right after.', emo: 'smile', lie: ['fast', 'ningw'], hint1: 'Which bell? What time was it really?', hint2: 'The tower clock and the harbour bells disagree.', press: [['say', 'cass', 'smug', 'Spicy ink-noodles, extra egg. I could describe every bite.']], brk: [['say', 'nadi', 'neutral', 'You were at Ning\'s when the *Bell Street* bell rang. At 1:28. The tower clock was twenty minutes fast. Ning sets his watch by the harbour, and he says you left at 1:35.'], ['say', 'nadi', 'cold', 'The shout your witnesses heard came "just after the bell." They meant the harbour bells at 1:48. Your uncle\'s watch stopped at 1:47.'], ['say', 'cass', 'nervous', 'That\'s... a lot of watches, Inspector.']] },
          { t: 'Why would I hurt him? I\'m his heir. I\'d get everything anyway, eventually.', emo: 'smug', lie: 'debt', hint1: 'Was he still the heir?', hint2: 'The pawn book on the counter.', press: [['say', 'cass', 'smug', 'Patience is a virtue. I\'m very virtuous.']], brk: [['say', 'nadi', 'cold', 'Not after Friday. Three hundred crowns owed, final notice, and a notary appointment about the inheritance. "Eventually" was about to become "never."'], ['say', 'cass', 'cold', 'He was going to give it all to the Quiet Tide. To *priests*.']] },
          { t: 'And I\'ve never touched that bell tower. Ada\'s precious about it.', emo: 'neutral', lie: ['key', 'oil', 'screws'], hint1: 'What did he borrow from Ada?', hint2: 'His boots, or Ada\'s key ring.', press: [['say', 'cass', 'smile', 'She\'d have my head. She loves that clock more than me.']], brk: [['say', 'nadi', 'sad', 'You borrowed her key to "carve your initials." You had it copied. You opened the clock and set it twenty minutes fast, and you walked clock oil into your uncle\'s shop.'], ['say', 'nadi', 'sad', 'You used the one person who loved you as your alibi.'], ['fx', 'shake'], ['say', 'cass', 'cry', 'She wasn\'t supposed to *know*. It was supposed to just be the bell. Bells don\'t testify.']] }
        ],
        outro: [['narr', 'Cass Oake was charged at 18:05. Ada Thorn reset the Bell Street clock herself that evening, against the harbour gun. It has not been wrong since.'], ['clear']],
        fail: [['show', 'elias', 'neutral', 'l'], ['say', 'elias', 'neutral', 'Mr Oake, give us a moment.'], ['say', 'elias', 'think', 'Time, Nadi. This whole case is about time. Go again.'], ['hide', 'elias']] }
    },
    boards: { main: { title: 'Four Bells Early', qs: [
      { q: 'When did Harlan Oake really die?', short: 'When', pin: [20, 8], opts: ['watch', 'fast', 'tide', 'till'], a: 0, why: 'His certified watch stopped at 1:47 when he fell.', hint: 'Something broke when he fell.' },
      { q: 'Why did witnesses think it was earlier?', short: 'Trick', pin: [78, 8], link: [0], opts: ['fast', 'oil', 'debt', 'key'], a: 0, why: 'The Bell Street bell rang four at 1:28; the tower ran twenty minutes fast.', hint: 'Which bell did they hear?' },
      { q: 'Whose alibi does the early bell create?', short: 'Alibi', pin: [50, 34], link: [0, 1], opts: ['cass', 'ada', 'ning', 'elias'], a: 0, why: 'Cass was "at Ning\'s when the bell rang," at 1:28. He left at 1:35.', hint: 'Who leaned on the bell for an alibi?' },
      { q: 'How did he get into the tower?', short: 'Access', pin: [20, 60], link: [2], opts: ['key', 'screws', 'watch', 'tide'], a: 0, why: 'He borrowed Ada\'s key "to carve their initials" and had a copy cut.', hint: 'Ada\'s ring.' },
      { q: 'What links him to both places?', short: 'Proof', pin: [80, 60], link: [3], opts: ['oil', 'till', 'tide', 'fast'], a: 0, why: 'Almond clock-oil on the tower clock and in a boot print at the pawnshop door.', hint: 'Something on his boots.' }
    ] } },
    ciphers: {}, timed: {},
    endings: {
      just: { t: 'Harbour Time', d: 'You broke an alibi built out of a bell. Cass Oake confessed before midnight. Ada Thorn kept the bell, and her clock, and for a while she did not keep anything else.' },
      ada: { t: 'The Keeper\'s Bell', d: 'You charged Ada Thorn. She had the key, the oil and the clock, but not the reason. Cass wept at the hearing and inherited everything on Friday.' }
    },
    codex: window.BOOK1.codex,
    script: [
      ['chapter', 'Case 2', 'Four Bells Early'],
      ['room', 'pawn', 'look'],
      ['narr', 'Watch report. Harlan Oake, 64, pawnbroker of Bell Street, found dead behind his counter at first light. Three neighbours heard a shout "just after four bells." Low water, four bells, was at 1:48.'],
      ['person', 'nadi'], ['person', 'elias'], ['person', 'lune'],
      ['show', 'elias', 'think', 'r'],
      ['say', 'elias', 'think', 'Harlan lent money to half the Quarter at rates that would make a Gullman blush. The list of people who wanted him dead is a long and comfortable read.'],
      ['show', 'nadi', 'neutral', 'l'],
      ['say', 'nadi', 'neutral', 'Then let\'s let the room shorten it.'],
      ['clear'],
      ['investigate', 'pawn'],
      ['room', 'quarter', 'look'],
      ['person', 'cass'], ['person', 'ning'],
      ['narr', 'Bell Street, below the tide-bell tower. The nephew, Cass Oake, has an alibi. He was eating at Old Ning\'s noodle stall when the bell rang four.'],
      ['show', 'ning', 'smile', 'r'],
      ['say', 'ning', 'smile', 'Cass? Yes, yes. Here when the bell rang. Ate like a hungry gull. Ink-noodles, extra egg.'],
      ['show', 'nadi', 'think', 'l'],
      ['say', 'nadi', 'think', 'Mr Ning, what time did the bell ring?'],
      ['say', 'ning', 'think', 'Ah. Funny you ask. By my watch, 1:28. I thought, Bell Street rings early tonight. I set my watch by the harbour bells, you see. Bell Street I never trust. Too close to the noodles.'],
      ['say', 'ning', 'neutral', 'And Cass, he ate very fast and went away, maybe 1:35. Then later I hear the harbour bells. Four. 1:48. Then a shout up the street. I thought, drunk.'],
      ['evidence', 'ningw'], ['evidence', 'tide', 1],
      ['clear'],
      ['think', 'Two bells. Twenty minutes apart. The witnesses heard the shout "just after the bell" and assumed it was Bell Street\'s.'],
      ['room', 'tower', 'look'],
      ['investigate', 'tower'],
      ['person', 'ada'],
      ['interro', 'ada'],
      ['board', 'main'],
      ['choice', [['Charge Cass Oake', 'cWay'], ['Charge Ada Thorn', 'aWay']], 'Who set the bell, and who swung the blow?'],
      ['label', 'aWay'],
      ['show', 'elias', 'think', 'r'],
      ['say', 'elias', 'think', 'Ada? She gave us the key herself. And she had no reason, Nadi. Harlan was nothing to her.'],
      ['choice', [['You\'re right. Let me think again.', 'cWay'], ['She had the key and the oil. Charge her.', 'aEnd']]],
      ['label', 'aEnd'], ['end', 'ada'],
      ['label', 'cWay'],
      ['interro', 'cass'],
      ['room', 'tower', 'still'],
      ['show', 'ada', 'sad', 'r'],
      ['say', 'ada', 'sad', 'He did carve our initials, you know. In the beam. I found them this morning. C and A, inside a lantern.'],
      ['show', 'nadi', 'sad', 'l'],
      ['say', 'nadi', 'sad', 'I\'m sorry, Ada.'],
      ['say', 'ada', 'cold', 'I\'ll sand them off tomorrow. Tonight I\'m going to ring the bell on time.'],
      ['end', 'just']
    ]
  });

  /* ================= CASE 3: THE MIRROR'S WITNESS ================= */
  CB.push({
    id: 'c3', series: 'Watch Casebook · Case 3', title: 'The Mirror\'s Witness', hero: 'nadi', narrName: 'Watch Report', voiceDir: '../audio/c3/', menuRoom: 'hall', endCount: 2, nextText: 'Back to the Casebook',
    tag: 'The Echo Office says the glass saw the maid do it. The glass is telling the truth, backwards.',
    chars: cast({
      sela: { n: 'Sela Marsh', col: '#7a4a5a', side: 'r', voice: [1, 1.02], bio: 'Housemaid at Coyle House. 24. A scar on her left cheek from a kitchen burn. Accused.', face: { g: 'f', hair: 'bun', hairColor: '#2a1a14', skin: '#c58c63', eyes: 'round', eyeColor: '#3a2418', outfit: '#3a3a4a', accent: '#fff' } },
      otto: { n: 'Ottoline Vey', col: '#8a6aa0', side: 'r', voice: [7, .98], bio: 'Paid companion to Lady Coyle. 33. Elegant, powdered, right-handed, and always on the right side of a room.', face: { g: 'f', hair: 'long', hairColor: '#5a2a3a', skin: '#ffe6d6', eyes: 'sharp', eyeColor: '#5a4a7a', outfit: '#6a4a7a', accent: '#e8d3a8', earrings: 1 } },
      grey: { n: 'Reader Greyle', col: '#6a6a7a', side: 'r', voice: [9, 1.05], bio: 'Licensed Reader, Echo Office. 45. Grey gloves, grey certainty.', face: { g: 'm', hair: 'side', hairColor: '#3a3a40', skin: '#f0d8c8', eyes: 'narrow', eyeColor: '#6a7a8a', outfit: '#5a5a66', accent: '#ccc', glasses: 'black' } }
    }),
    rooms: {
      hall: { w: 7, d: 7, h: 4.5, wall: '#5a4a6a', wallK: 'stripe', floor: '#7a5a3a', floorK: 'wood', trim: '#2a1a2a', ceil: '#3a2a3a', sky: '#120c18', start: [0, 2.8, 0, -.05], light: { sky: '#ffe8ff', ground: '#3a2430', hemi: .6, points: [[0, 3.5, 0, '#ffd8a8', 1.6, 9]] },
        objs: [{ t: 'box', p: [-1.5, .25, -2], s: [2.6, .5, 1.2], c: '#6a4a3a' }, { t: 'box', p: [-1.5, .75, -2.6], s: [2.6, .5, .9], c: '#6a4a3a' }, { t: 'box', p: [-1.5, 1.25, -3.1], s: [2.6, .5, .6], c: '#6a4a3a' }, { t: 'box', p: [-1.5, 1.52, -1.5], s: [2.6, .05, .05], c: '#c9a24a', ol: 0 },
          { t: 'box', p: [2.2, 1.6, -3.44], s: [1.3, 2, .08], c: '#c9a24a' }, { t: 'box', p: [2.2, 1.6, -3.38], s: [1.1, 1.8, .04], c: '#cfefff', e: '#8fdfff', ei: .6, op: .85, ol: 0 },
          { t: 'cyl', p: [2.2, 1.6, -3.32], s: [.18, .02, 24], c: '#f4f0e8', r: [Math.PI / 2, 0, 0] }, { t: 'box', p: [2.25, 1.65, -3.3], s: [.02, .12, .01], c: '#111', ol: 0, r: [0, 0, -.5] }, { t: 'box', p: [2.17, 1.62, -3.3], s: [.02, .09, .01], c: '#111', ol: 0, r: [0, 0, .9] },
          K('figure', [-1.2, 0, .3], { pose: 'lie', c: '#4a2a4a', sk: '#f0d8c8' }), K('rug', [0, 0, .6], { w: 3, d: 2, c: '#5a1a2a', c2: '#c9984a' }), K('plant', [3, 0, 1.5], {}), { t: 'cyl', p: [0, 4.0, 0], s: [.5, .2, 18], c: '#c9a24a' }, { t: 'sph', p: [0, 3.8, 0], s: [.2], c: '#fff3c0', e: '#ffdf8a', ei: 1.4, ol: 0 }, K('door', [0, 0, 3.44], { ry: Math.PI, c: '#3a2a2a' }), K('table', [2.6, 0, .8], { w: .8, d: .6 }), { t: 'box', p: [2.6, .82, .8], s: [.2, .12, .14], c: '#2a2a40' }],
        clues: [
          { id: 'body', p: [-1.2, .4, .3], hint: 'Lady Coyle, at the foot of the stair.', lines: [['lune', 'neutral', 'Lady Augusta Coyle, eighty-one. Fell the full flight. Bruising on her *left* shoulder blade, fingertip-shaped. Someone pushed her from behind with their right hand.'], ['nadi', 'think', 'A right-handed push, from behind, on the left shoulder.']], ev: 'push' },
          { id: 'mirror', p: [2.0, 2.3, -3.3], hint: 'The tall glass at the top of the hall.', lines: [['think', 'The hall mirror is salt-glass, old and expensive. It looks straight up the staircase.'], ['think', 'The Echo Office read *this* to accuse Sela. But it\'s a mirror. Anything it saw, it saw reversed.']], ev: 'mirror' },
          { id: 'clock', p: [2.2, 1.6, -3.3], hint: 'The clock set into the mirror frame.', lines: [['think', 'There\'s a small clock face built into the mirror frame. In Greyle\'s echo transcript, the clock "read twenty past seven, hands running backward." Of course they did. He was reading a reflection of a reflection.']], ev: 'clock' },
          { id: 'rail', p: [-1.5, 1.6, -1.5], hint: 'The banister at the top.', lines: [['think', 'A smudge of face powder on the brass rail, on the *right-hand* side going down. Fine, scented. Expensive.'], ['think', 'Maids don\'t wear powder at seven in the morning.']], ev: 'powder' },
          { id: 'box', p: [2.6, .95, .8], hint: 'The little box on the hall table.', lines: [['think', 'Lady Coyle\'s letter box. On top, a note in her handwriting: *"Ottoline. Your accounts are short again. We will speak with my solicitor at nine."*'], ['think', 'She died at twenty past seven. She never made it to nine.']], ev: 'note' }
        ] },
      kitshop: window.BOOK1.rooms.kitshop,
      interview: window.BOOK1.rooms.interview
    },
    evidence: {
      push: { n: 'The push', ic: '🫸', d: 'Fingertip bruises on Lady Coyle\'s left shoulder blade: a right-handed push from behind.' },
      mirror: { n: 'The hall mirror', ic: '🪞', d: 'The "witness" is a salt-glass mirror. Everything it recorded is left-right reversed.' },
      clock: { n: 'The backward clock', ic: '🕰️', d: 'Greyle\'s transcript says the clock\'s hands "ran backward." Proof the echo was mirrored and never corrected.' },
      powder: { n: 'Powder on the rail', ic: '✨', d: 'Fine scented face powder on the right-hand banister. Sela wears none.' },
      note: { n: 'Lady Coyle\'s note', ic: '✉️', d: '"Ottoline. Your accounts are short again. We will speak with my solicitor at nine."' },
      echo: { n: 'Echo Office reading', ic: '📄', d: 'Greyle: a woman with a scar on her LEFT cheek pushes Lady Coyle with her LEFT hand.' },
      scar: { n: 'Ottoline\'s scar', ic: '🎭', d: 'Kit: under heavy powder, Ottoline has a thin scar on her RIGHT cheek. Mirrored, it reads as left.' },
      hand: { n: 'Sela is left-handed', ic: '✋', d: 'Sela writes, sews and scrubs with her left hand. The real push was right-handed.' }
    },
    interros: {
      otto: { who: 'otto', title: 'Ottoline Vey · testimony',
        intro: [['room', 'interview', 'look'], ['show', 'otto', 'sad', 'r'], ['show', 'nadi', 'neutral', 'l'], ['say', 'otto', 'sad', 'Augusta was like a mother to me. And that girl... the Echo Office saw her do it, Inspector. What more is there?']],
        stmts: [
          { t: 'The glass saw everything. A woman with a scar on her left cheek, pushing with her left hand. That is Sela Marsh exactly.', emo: 'cold', lie: ['mirror', 'clock'], hint1: 'What kind of glass was it?', hint2: 'A mirror shows everything... how?', press: [['say', 'otto', 'cold', 'The Echo Office does not make mistakes. That is rather the point of them.']], brk: [['say', 'nadi', 'neutral', 'The glass was a *mirror*, Miss Vey. Its clock ran backward in the reading. Everything it saw is reversed. A left cheek in a mirror is a right cheek in a hall.'], ['say', 'otto', 'nervous', 'That\'s... a clever theory.']] },
          { t: 'I was in my room until I heard her scream. I came out and she was already at the bottom.', emo: 'sad', lie: 'powder', hint1: 'Was she ever at the top of the stair?', hint2: 'Something of hers was left on the banister.', press: [['say', 'otto', 'sad', 'I ran down to her. I held her hand. She was still warm.']], brk: [['say', 'nadi', 'cold', 'Your powder is on the banister. Top of the stair, right-hand side, at the height of a woman leaning forward.'], ['say', 'otto', 'cold', 'I go up and down those stairs fifty times a day.']] },
          { t: 'And I had no reason in the world. Augusta was generous to me. Very generous.', emo: 'smile', lie: 'note', hint1: 'Was she still feeling generous?', hint2: 'Something was waiting in the hall letter box.', press: [['say', 'otto', 'smile', 'She bought me this dress. And this one. And the shoes.']], brk: [['say', 'nadi', 'neutral', '"Ottoline. Your accounts are short again. We will speak with my solicitor at nine." She died at twenty past seven.'], ['say', 'otto', 'angry', 'She was going to turn me out. At thirty-three. With *nothing*. After eleven years of reading her the same three novels.']] },
          { t: 'Besides, look at me. I have no scar on either cheek.', emo: 'smug', lie: 'scar', hint1: 'Is that skin, or powder?', hint2: 'Kit noticed something about her face.', press: [['say', 'otto', 'smug', 'You may look as closely as you like.']], brk: [['say', 'nadi', 'sad', 'Under the powder. Right cheek. My friend has very good eyes for glass, and for faces. In the mirror, that is a left cheek, and your right hand is a left hand.'], ['fx', 'shake'], ['say', 'otto', 'cry', 'I didn\'t mean her to fall all the way. I only wanted her to be afraid for once. To need me.'], ['say', 'otto', 'cold', 'And then the girl was right there in the kitchen door, with her burnt face. It was like the house had handed her to me.']] }
        ],
        outro: [['narr', 'Ottoline Vey was charged at 15:10. The Echo Office reading was withdrawn and Reader Greyle was referred for review. Sela Marsh was released at 15:40.'], ['clear']],
        fail: [['show', 'elias', 'neutral', 'l'], ['say', 'elias', 'neutral', 'A short recess, I think.'], ['think', 'This case lives in a mirror. Left and right. Start there.'], ['hide', 'elias']] }
    },
    boards: { main: { title: 'Through the Looking Glass', qs: [
      { q: 'Why can\'t the Echo reading be taken at face value?', short: 'Glass', pin: [20, 8], opts: ['mirror', 'note', 'push', 'powder'], a: 0, why: 'The witness was a mirror. Its echo is reversed left to right.', hint: 'What kind of glass?' },
      { q: 'What proves the reading was never corrected?', short: 'Proof', pin: [78, 8], link: [0], opts: ['clock', 'scar', 'hand', 'echo'], a: 0, why: 'The clock\'s hands "ran backward" in the transcript.', hint: 'Something in the reading moved the wrong way.' },
      { q: 'Which hand really pushed Lady Coyle?', short: 'Hand', pin: [50, 34], link: [0, 1], opts: ['push', 'hand', 'echo', 'note'], a: 0, why: 'Right-handed push on the left shoulder. Sela is left-handed.', hint: 'What do the bruises say?' },
      { q: 'Whose face matches the corrected echo?', short: 'Who', pin: [20, 60], link: [2], opts: ['otto', 'sela', 'grey', 'kit'], a: 0, why: 'A right-cheek scar under powder: Ottoline Vey.', hint: 'Correct the scar for the mirror.' },
      { q: 'Why that morning?', short: 'Why', pin: [80, 60], link: [3], opts: ['note', 'powder', 'clock', 'mirror'], a: 0, why: 'The solicitor at nine. Ottoline was about to be turned out.', hint: 'What was happening at nine?' }
    ] } },
    ciphers: {}, timed: {},
    endings: {
      just: { t: 'Right Way Round', d: 'You turned a mirror\'s lie into the truth. Sela Marsh walked out of the Watch house into the rain and stood there for a long time with her face up, just breathing.' },
      sela: { t: 'Taken at Face Value', d: 'You trusted the Echo Office. Sela Marsh was carried down to the Kessel Mine to work off her "debt to the Coyle estate." Ottoline Vey wore black for a month, and then lavender.' }
    },
    codex: window.BOOK1.codex,
    script: [
      ['chapter', 'Case 3', 'The Mirror\'s Witness'],
      ['room', 'hall', 'look'],
      ['narr', 'Watch report. Coyle House, the Crown. Lady Augusta Coyle, 81, dead at the foot of her stair at 7:20. The Echo Office has already read the hall glass and named the housemaid, Sela Marsh.'],
      ['person', 'nadi'], ['person', 'elias'], ['person', 'grey'],
      ['show', 'grey', 'smug', 'r'],
      ['say', 'grey', 'smug', 'Inspectors. A formality, surely. My reading is filed. A woman with a scar on her left cheek, pushing with her left hand. The maid has a scar on her left cheek and is left-handed. The glass does not lie.'],
      ['show', 'nadi', 'cold', 'l'],
      ['say', 'nadi', 'cold', 'Glass doesn\'t lie, Reader Greyle. People read it.'],
      ['evidence', 'echo', 1],
      ['say', 'grey', 'angry', 'I have been licensed nineteen years.'],
      ['clear'],
      ['person', 'lune'],
      ['investigate', 'hall'],
      ['person', 'sela'],
      ['show', 'sela', 'cry', 'r'],
      ['say', 'sela', 'cry', 'I was in the kitchen door. I heard her fall. I ran *to* her. I would never. She taught me my letters.'],
      ['show', 'nadi', 'sad', 'l'],
      ['say', 'nadi', 'sad', 'Sela. Write your name for me, on this.'],
      ['say', 'sela', 'nervous', 'With... with this hand. I\'m left-handed, Inspector. That\'s what the glass man said. That\'s why...'],
      ['evidence', 'hand', 1],
      ['clear'],
      ['room', 'kitshop', 'look'],
      ['show', 'kit', 'think', 'r'],
      ['say', 'kit', 'think', 'A mirror? Oh, Greyle, you *muffin*. Mirror echoes are reversed, everybody knows that. Well. Everybody who isn\'t a licensed professional apparently.'],
      ['show', 'nadi', 'smile', 'l'],
      ['say', 'nadi', 'smile', 'There\'s a companion in the house. Ottoline Vey. Powdered like a cake.'],
      ['say', 'kit', 'smug', 'Bring me to the door when she\'s in the hall. Powder is just very fine glass to me. I can see straight through it.'],
      ['narr', 'Coyle House, 13:40. Miss Ambry passes the companion in the hall for eleven seconds.'],
      ['say', 'kit', 'smug', 'Right cheek. Thin as a thread, an old one. Somebody\'s been painting over it for years.'],
      ['evidence', 'scar'],
      ['clear'],
      ['person', 'otto'],
      ['board', 'main'],
      ['choice', [['Charge Ottoline Vey', 'oWay'], ['Trust the Echo Office: charge Sela Marsh', 'sWay']], 'The Echo Office says one thing. Your board says another.'],
      ['label', 'sWay'],
      ['show', 'elias', 'sad', 'r'],
      ['say', 'elias', 'sad', 'You\'d put that girl in the mines on the word of a mirror read backward?'],
      ['choice', [['No. I\'m going with the evidence.', 'oWay'], ['The Echo Office has the licence. Charge her.', 'sEnd']]],
      ['label', 'sEnd'], ['end', 'sela'],
      ['label', 'oWay'],
      ['interro', 'otto'],
      ['room', 'hall', 'still'],
      ['show', 'sela', 'smile', 'r'],
      ['say', 'sela', 'smile', 'Inspector. She left me something, in the end. Lady Coyle. A book of letters. "For Sela, who learned them fastest."'],
      ['show', 'nadi', 'smile', 'l'],
      ['say', 'nadi', 'smile', 'Then read them out loud, the right way round.'],
      ['end', 'just']
    ]
  });
})();
