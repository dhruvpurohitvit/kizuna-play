/* The Case Files, 1 to 10. A line starting with * is the line that proves it. */
window.CASEFILES = window.CASEFILES || { case: [], night: [] };
CASEFILES.case.push(
{ id: 'c01', t: 'The Last Cup of Chai', y: '2009', where: 'Mumbai',
  brief: 'Ramesh Kale, 58, had run the same chai stall outside Dadar station for thirty years. At 6:40 am a commuter found him behind the counter, cold, his steel flask still warm beside him.\nThe flask was laced with rat poison. The stall was the only thing he owned. And the land under it had just become very, very valuable.',
  docs: [
    ['📄 Police report', 'Dadar PS', ['Victim found 6:40 am by commuter, Mr. S. Pawar.', 'Cause of death: zinc phosphide (rat poison) in tea flask.', 'No forced entry. Stall shutter opened with the victim\'s own key.', 'Victim\'s keys found in his pocket. One spare key held by family.']],
    ['🗣️ Statement: Vinod Kale (nephew)', 'Recorded 11:00 am', ['I loved my uncle. He raised me when my father died.', 'I hadn\'t been to the stall for a week. I was in Kalyan all night, at home.', 'Yes, a builder offered money for the land. Uncle said no. I said no too.', 'I have the spare key, but it never leaves my house.'], 'He says "a week". Hold that thought.'],
    ['🗣️ Statement: Sushma Rane (rival stall)', 'Recorded 12:15 pm', ['Ramesh and I fought every morning about customers. Thirty years. It was our hobby.', 'I opened my stall at 6:30. His shutter was already half up, which was strange. He always opened at 6 sharp.', 'I would never hurt him. Who would I fight with now?']],
    ['🧾 Milk delivery book', 'Gokul Dairy', ['5:45 am — Shinde Hotel, 12 litres.', '5:58 am — Rane stall, 6 litres. Signed: S. Rane.', '*6:05 am — Kale stall, 8 litres. Vinod bhai took the can in, said uncle was resting.', '6:20 am — Station canteen, 20 litres.']],
    ['💷 Bank letter', 'Union Bank', ['To: Mr. Vinod Kale.', 'Your loan of ₹6,40,000 is now 90 days overdue.', 'If no payment is received by the 30th, legal recovery will begin.', 'We note you are named heir to property at Stall 14, Dadar West.']]
  ],
  sus: ['Vinod Kale | Nephew. Has the spare key. Inherits the stall. | 🧑', 'Sushma Rane | The rival stall across the lane, thirty years of arguments. | 👩', 'Builder\'s agent | Wanted the land. Was told no, twice. | 🧔'],
  cul: 0, why: ['Jealousy over customers', 'Debts. The land was worth a fortune, and he was the heir', 'The builder paid him to scare the old man'], wa: 1,
  hint: 'Who says they weren\'t there? / Check every delivery that morning. / The milkman met someone at 6:05.',
  end: 'Vinod Kale was drowning in a loan he had hidden from everyone. His uncle would never sell the stall. A dead man\'s will could.\nHe arrived before dawn with the spare key and stirred poison into the flask. Then the milkman came early, and Vinod did what any helpful nephew would do: he took the can in and said his uncle was resting.\nHe had not been there "for a week". He was there at 6:05.'
},
{ id: 'c02', t: 'Death at the Wedding Sangeet', y: '2014', where: 'Jaipur',
  brief: 'The night before her daughter\'s wedding, Kamla Mehra, 61, was found at the bottom of the haveli\'s back staircase. Two hundred guests, a dhol player, and fireworks at 10 pm.\nThe family say she slipped in her new heels. The cook says she never wore heels in her life.',
  docs: [
    ['📄 Police report', 'Jaipur PS', ['Body found 10:25 pm on back stairs leading to the kitchen.', 'Injuries: fall, plus a blow to the back of the head inconsistent with the stairs.', 'Victim\'s jewellery set (heirloom, est. ₹40 lakh) missing.', 'Fireworks display ran 10:00 to 10:15 pm. Loud enough to cover any noise.']],
    ['🗣️ Statement: Rohit Malhotra (groom\'s cousin)', 'Recorded 1:00 am', ['I was on the roof watching the fireworks the whole time, with everyone.', 'I never went near the kitchen side.', 'Aunty was a lovely woman. Terrible tragedy.']],
    ['🗣️ Statement: Bholaram (cook)', 'Recorded 1:30 am', ['Madam came to the kitchen at 9:55 to check the halwa. She wore flat juttis, always.', 'She said she was going up to lock the jewellery in the almirah before the fireworks.', 'I was frying puris the whole time. I heard nothing over the bangs.']],
    ['📸 Wedding photographer\'s log', 'Camera 2 timestamps', ['10:01 pm — Roof, group photo, bride\'s side. 34 people.', '10:04 pm — Roof, groom\'s side. Rohit Malhotra NOT in frame (cousins say he went for water).', '*10:09 pm — Back corridor near the almirah room. Man in cream sherwani, face turned away, carrying a red velvet box.', '10:14 pm — Roof, finale. Rohit Malhotra in frame, sherwani sleeve torn.']],
    ['💍 Jeweller\'s note', 'Johari Bazaar', ['10:40 am next day: young man tried to sell an antique kundan set.', 'Left when asked for ID.', 'Wore a cream sherwani jacket with a torn sleeve. Said it was "from a wedding".']]
  ],
  sus: ['Rohit Malhotra | Groom\'s cousin. Gambles. In a cream sherwani. | 🤵', 'Bholaram | The cook, twenty years in the family. | 👨‍🍳', 'Priya Mehra | The bride. Fought with her mother about the guest list. | 👰'],
  cul: 0, why: ['A family fight about the wedding', 'He went for the jewellery; she caught him at the almirah', 'An accident he tried to hide'], wa: 1,
  hint: 'Someone says they never left the roof. / The photographer kept timestamps. / Look at 10:04 and 10:09 together.',
  end: 'Rohit Malhotra owed money to men who do not send reminders. He knew the heirloom set would be locked away during the fireworks.\nKamla went up to lock it herself, and found him with the box in his hands. He pushed her. The fireworks swallowed everything.\nThe camera did not. At 10:09 a cream sherwani was in the back corridor, and at 10:14 its sleeve was torn.'
},
{ id: 'c03', t: 'The Locked Library', y: '1987', where: 'Shimla',
  brief: 'Professor Edwin Hale, 72, a retired historian, was found dead in his library at Ivy Lodge. Door locked from the inside. Window latched. A glass of brandy on the desk.\nThe doctor called it a heart attack. His housekeeper called the police. She said the professor had stopped drinking brandy in 1979.',
  docs: [
    ['📄 Police report', 'Shimla PS', ['Library locked from inside; key in the lock. Door forced by gardener at 8:10 am.', 'Window latched. Snow outside the window undisturbed.', 'Brandy glass contained digitalis (heart medicine), a lethal dose.', 'A second key to the library hangs in the hallway key box. It was present at 8:10 am.']],
    ['🗣️ Statement: Margaret Hale (niece)', 'Recorded 10:00 am', ['Uncle was frail. He took digitalis for his heart. He probably muddled his dose.', 'I went to bed at ten and slept through until the gardener shouted.', 'I am, I suppose, the heir. I didn\'t ask to be.']],
    ['🗣️ Statement: Mrs. D\'Souza (housekeeper)', 'Recorded 10:30 am', ['He gave up brandy in 1979 after his first attack. There was no brandy in the house.', 'At 11:30 pm I saw a light under Miss Margaret\'s door. She was awake.', '*The hallway key box was empty at midnight when I locked up. The library key was not on its hook.', 'In the morning, it was back on its hook.']],
    ['🧾 Chemist\'s ledger', 'Mall Road', ['12 Feb: Digitalis, 30 tablets, for Prof. E. Hale (collected by niece).', '14 Feb: Brandy, 1 bottle, small. Paid cash. Customer: young lady, English.', 'Note: customer asked for "the strongest".']],
    ['📜 Lawyer\'s letter', 'Hale & Pinto', ['Dear Professor, as requested we will attend Ivy Lodge on the 18th.', 'You wish to change your will and remove your niece as sole heir.', 'We will bring the papers for signature.']]
  ],
  sus: ['Margaret Hale | The niece and heir. About to be cut out of the will. | 👩‍🦰', 'Mrs. D\'Souza | Housekeeper of thirty years. Found the body. | 👵', 'Thomas (gardener) | Forced the door. Had a key to the house. | 🧑‍🌾'],
  cul: 0, why: ['He was about to change his will', 'She thought he was suffering and wanted to end it', 'An old family feud'], wa: 0,
  hint: 'A locked room needs a key. How many keys were there? / The housekeeper locked up at midnight. / What was missing from the key box, and when did it come back?',
  end: 'The lawyer was coming on the 18th. Margaret was going to lose everything.\nShe bought a small bottle of brandy, crushed her uncle\'s own heart tablets into it, and took the spare key from the hallway box. She locked the library behind her and slipped the key back on its hook before dawn.\nA perfect locked room. Except for the one person who checks the key box every night at midnight.'
},
{ id: 'c04', t: 'The Night Train to Goa', y: '2002', where: 'Konkan Railway',
  brief: 'Coach A1, the overnight express. At Ratnagiri, the ticket checker found businessman Sanjay Dhillon, 49, dead in his berth. Stabbed once, quietly, while the train was moving.\nThe compartment door was bolted from the inside. Four other passengers in the coach. Nobody heard anything over the rain.',
  docs: [
    ['📄 Railway police report', 'GRP Ratnagiri', ['Discovered 3:20 am at Ratnagiri halt.', 'Single stab wound. Time of death 1:30 to 2:30 am.', 'Victim\'s briefcase missing.', 'Only stops between 12:00 and 3:20 am: Chiplun, 1:52 am, two minutes.']],
    ['🗣️ Statement: Anita Shah (berth 3)', 'Recorded 4:00 am', ['I took a sleeping pill at midnight. I slept until the police woke me.', 'Mr. Dhillon was arguing on his phone at 11. Something about "the audit".']],
    ['🗣️ Statement: Karan Dhillon (brother, berth 4)', 'Recorded 4:20 am', ['We were travelling together to sign a deal in Goa.', 'I slept the whole way. I didn\'t even wake at Chiplun.', 'My brother had no enemies. Everyone liked him.']],
    ['🗣️ Statement: Mr. Fernandes (attendant)', 'Recorded 4:45 am', ['At Chiplun, 1:52, a man in a grey jacket got down from A1 with a briefcase.', '*He came back up two minutes later without it, just as the train moved. It was the brother. I gave him his blanket at 9 pm, I know his face.', 'I thought he was smoking. Many do.']],
    ['📑 Company audit memo', 'Dhillon Exports', ['Strictly private. To: Sanjay Dhillon.', '₹2.3 crore missing from the Goa account over three years.', 'All transfers authorised by: K. Dhillon.', 'Recommend police complaint after the Goa meeting.']]
  ],
  sus: ['Karan Dhillon | The brother, berth 4. Says he slept through. | 👨', 'Anita Shah | Berth 3. Heard the phone argument. | 👩', 'The man at Chiplun | A stranger in a grey jacket? | 🕴️'],
  cul: 0, why: ['A business rival hired him', 'His brother found out about the stolen money', 'A fight over their father\'s house'], wa: 1,
  hint: 'Someone left the train with a briefcase. / Who could the attendant recognise? / One brother says he never woke at Chiplun.',
  end: 'Sanjay had found the missing ₹2.3 crore, and every transfer had his brother\'s name on it. After Goa, he was going to the police.\nKaran waited until the rain was loudest, used the knife, and took the briefcase with the audit inside. At Chiplun he handed it to a waiting friend on the platform and climbed back aboard.\nHe slept through Chiplun, he said. The man who gave him his blanket says otherwise.'
},
{ id: 'c05', t: 'The Baker\'s Dozen', y: '2011', where: 'Pondicherry',
  brief: 'Every morning at 5, Antoine Moreau, 66, baked thirteen croissants: twelve for sale, one for himself. On Tuesday he was found face-down in the flour, his own croissant half-eaten.\nCyanide. The bakery was locked all night. Only three people had keys.',
  docs: [
    ['📄 Police report', 'Puducherry PS', ['Found 6:15 am by assistant Meena.', 'Cyanide in victim\'s personal croissant only. Other twelve clean.', 'Victim always marked his own croissant with an extra fold, known to staff.', 'Three keys: victim, assistant Meena, and son-in-law Paul.']],
    ['🗣️ Statement: Meena (assistant)', 'Recorded 8:00 am', ['I arrive at 6. The door was locked. I found him at 6:15.', 'Monsieur folded his own croissant twice. Only staff knew that.', 'Paul came on Sunday asking about the bakery papers. They shouted.']],
    ['🗣️ Statement: Paul D\'Cruz (son-in-law)', 'Recorded 9:00 am', ['I have a key, yes. I haven\'t used it in months.', 'I was asleep at home until 7. My wife will tell you.', 'I don\'t know anything about baking. I couldn\'t tell one croissant from another.']],
    ['🧪 Lab note', 'Forensic lab', ['Cyanide source: jeweller\'s gold-plating solution, not lab grade.', 'Flour dust on the bakery door handle: fingerprints of victim, Meena, and one partial unidentified.', '*Partial print matches: Paul D\'Cruz. Print sits on top of the victim\'s, so it was made after he locked up on Monday night.']],
    ['📒 Paul\'s business card', 'Found in his wallet', ['Paul D\'Cruz, Gold Plating & Polishing, White Town.', 'Back of card, handwritten: "bakery sale — 40L — sign before he changes mind"']]
  ],
  sus: ['Paul D\'Cruz | Son-in-law with a key and a gold-plating shop. | 👨', 'Meena | Assistant, found the body. | 👩', 'Louise Moreau | The daughter. Inherits the bakery. | 👱‍♀️'],
  cul: 0, why: ['He wanted to sell the bakery; Antoine refused', 'An old grudge from France', 'He was protecting his wife'], wa: 0,
  hint: 'Cyanide has to come from somewhere. / Who works with plating solution? / Fingerprints have an order. Whose print sits on top?',
  end: 'Paul had a buyer for the bakery at forty lakh. Antoine had said no, loudly, on Sunday.\nPaul knew about the thirteenth croissant from his wife. On Monday night he let himself in, injected the plating solution into the double-folded croissant, and locked up again.\nHe hadn\'t used the key in months, he said. His fingerprint was lying on top of a dead man\'s.'
},
{ id: 'c06', t: 'Silence at the Music School', y: '1995', where: 'Kolkata',
  brief: 'Pandit Haridas Ghosh, 70, sitar maestro, was found strangled with a sitar string in his practice room. His students were downstairs, playing a raga for an exam. Twelve students, one examiner, one hour, and nobody stopped playing.\nThe string was the highest one, the chikari. Only a sitarist would reach for that.',
  docs: [
    ['📄 Police report', 'Lalbazar', ['Time of death 4:00 to 4:40 pm.', 'Weapon: chikari string from victim\'s own sitar.', 'The practice room is directly above the exam hall. Only one staircase.']],
    ['📝 Exam schedule', 'Ghosh School of Music', ['3:30 Ensemble raga Yaman, all 12 students, 60 minutes, no breaks.', 'Examiner: Prof. Ruma Sen.', 'Solo slot 4:15 to 4:25: Arnab Dey (sitar).']],
    ['🗣️ Statement: Prof. Ruma Sen (examiner)', 'Recorded 6:30 pm', ['All twelve students played the full hour. I marked each one.', 'Arnab\'s solo at 4:15 was oddly plain. Out of character. And his hands were shaking.', 'The tabla player, Debu, stepped out at 4:05 for water. Two minutes.']],
    ['🗣️ Statement: Arnab Dey (senior student)', 'Recorded 7:00 pm', ['Guruji was my god. He was choosing his successor next week.', 'I played my solo and stayed in the hall the whole hour.', 'Debu hated Guruji. He was dropped from the concert tour.']],
    ['🎙️ Exam tape recorder log', 'Examiner\'s cassette', ['Side A recorded continuously 3:30 to 4:30.', 'Debu\'s tabla drops out 4:05 to 4:07, then returns.', '*4:15 to 4:25 "Arnab\'s solo": the sitar on tape is Guruji\'s own 1962 recording of Yaman, same scratch at 4:19. A cassette was playing, not a person.', 'Arnab\'s name card found later by the cassette player in the wings.']]
  ],
  sus: ['Arnab Dey | Senior student, hoped to be named successor. | 🧑', 'Debu Pal | Tabla player, dropped from the tour. | 👦', 'Prof. Ruma Sen | Examiner and old rival. | 👩‍🏫'],
  cul: 0, why: ['He learnt he would not be named successor', 'Money from the music school', 'Revenge for being dropped from the tour'], wa: 0,
  hint: 'Debu was gone two minutes. Enough? / Listen to the tape. Who was really playing at 4:15? / A recording with a scratch is not a person.',
  end: 'Guruji had told Arnab, privately, that the successor would be someone else. Arnab had given him twenty years.\nDuring his ten-minute solo he pressed play on an old cassette of Guruji himself playing Yaman, slipped upstairs and used the string only a sitarist would think of.\nIt was the perfect alibi: a whole hall heard him play. They heard his teacher instead, scratch and all.'
},
{ id: 'c07', t: 'The Houseboat', y: '2006', where: 'Alleppey',
  brief: 'A honeymoon cruise on the backwaters. At dawn, the houseboat cook found tour operator Jacob Mathew, 45, floating face-down beside the boat.\nThe police said he was drunk and fell. His wife said he couldn\'t swim and never went near the edge. On board that night: a newly married couple, the cook, and the boat\'s owner.',
  docs: [
    ['📄 Police report', 'Alappuzha PS', ['Body recovered 6:10 am. Drowning.', 'Blood alcohol: low. Bruise on the back of the neck.', 'Boat anchored in mid-lake from 9 pm. No other boats nearby.']],
    ['🗣️ Statement: Biju (cook)', 'Recorded 9:00 am', ['I slept in the kitchen at the back from 10:30.', 'At midnight I heard Jacob sir and the owner arguing on deck about "the money from the Germans".', 'The honeymoon couple were in their cabin. I heard music from their room all night.']],
    ['🗣️ Statement: George Varghese (owner)', 'Recorded 9:30 am', ['Jacob and I were partners. We argued, partners always argue.', 'I went to sleep at 11. I never went on deck after that.', 'He must have gone out to smoke and slipped.']],
    ['🛶 Boat\'s night log', 'Kept by the owner', ['9:00 pm anchored.', '11:00 pm all lights off. G.V.', '*00:40 am "Engine started, moved 200 m to deeper water, anchored again. G.V." (signed in the owner\'s hand)', '6:00 am cook awake.']],
    ['💶 Bank transfer', 'Federal Bank', ['From: Kessler Tours, Munich. €38,000 deposit for the season.', 'Paid into: personal account of George Varghese.', 'Not into the partnership account.']]
  ],
  sus: ['George Varghese | Boat owner and Jacob\'s partner. | 🧔', 'Biju | The cook. Heard the argument. | 👨‍🍳', 'The honeymoon couple | Strangers, in their cabin all night. | 💑'],
  cul: 0, why: ['A fight over a woman', 'Jacob found out he had pocketed the Germans\' deposit', 'An accident; he panicked'], wa: 1,
  hint: 'Someone says they never went on deck after 11. / Boats keep logs. / Why move a boat at 00:40, into deeper water?',
  end: 'The German company had paid €38,000. George kept every euro. Jacob found out, and at midnight he said so.\nGeorge hit him from behind, rolled him over the rail, and moved the boat into deep water so he would not be found until morning. Then, out of thirty years of habit, he wrote it in the log.\nHe never went on deck after 11, he said. His own handwriting said 00:40.'
},
{ id: 'c08', t: 'The Painted Alibi', y: '2018', where: 'London',
  brief: 'Gallery owner Celia Ward, 54, was found dead in her Notting Hill gallery on the night of a sold-out exhibition. Hit with a bronze bust.\nThe artist, the buyer and the assistant all say they were somewhere else. One of them has a photo to prove it.',
  docs: [
    ['📄 Police report', 'Met Police', ['Found 11:55 pm by assistant. Time of death 10:30 to 11:15 pm.', 'Weapon: bronze bust "Mother", 4 kg.', 'The headline painting, "Blue Window", is missing. Insured for £900,000.']],
    ['🗣️ Statement: Leo Hart (artist)', 'Recorded 1:00 am', ['I left at 10 to celebrate. Here, look, a selfie at the Rose & Crown pub at 10:50. Time stamp right there.', 'Celia and I fought about money. She took sixty per cent. Art is a business.', 'I would never touch "Mother". I made it for my own mother.']],
    ['🗣️ Statement: Priya Nair (assistant)', 'Recorded 1:30 am', ['I went home at 10:15 and came back at 11:50 because I forgot my keys.', 'The back door was open. "Blue Window" was gone.', 'Leo wanted "Blue Window" back. He said Celia sold it too cheap.']],
    ['📱 Photo analysis', 'Digital forensics', ['Leo\'s selfie: time stamp 10:50 pm, Rose & Crown.', 'Phone\'s clock had been set manually 45 minutes ahead (automatic time off).', '*Real time of the selfie: 10:05 pm. The pub\'s CCTV shows Leo leaving at 10:12 and returning at 11:20, carrying a long flat parcel.']],
    ['🧾 Storage unit record', 'Big Yellow, W10', ['Unit 114, rented by L. Hart.', 'Access logged 11:04 pm.', 'Item later recovered: "Blue Window", oil on canvas.']]
  ],
  sus: ['Leo Hart | The artist, with a pub selfie. | 👨‍🎨', 'Priya Nair | Assistant, found the body. | 👩', 'Mr. Okafor | The buyer, who paid £900,000. | 🧑🏿'],
  cul: 0, why: ['He wanted his painting back and she caught him', 'Jealousy over another artist', 'The buyer paid him to do it'], wa: 0,
  hint: 'Alibis can be manufactured. / Phones only know the time you tell them. / Look at the photo analysis.',
  end: 'Leo believed Celia had sold his best painting too cheaply. He went back to take it. She was still there.\nOne swing with the bust he had made for his mother, a drive to his storage unit, and back to the pub with a selfie already waiting, its clock pushed forward forty-five minutes.\nPhones keep time. They also keep a record of who changed it.'
},
{ id: 'c09', t: 'The Cricket Club Dinner', y: '1999', where: 'Chennai',
  brief: 'The annual dinner at the Marina Cricket Club. Club president K. Raghunathan, 63, collapsed during the toast. His glass of rose milk was poisoned.\nThe glasses were poured in the kitchen and carried out on one tray. Someone knew exactly which glass he would take.',
  docs: [
    ['📄 Police report', 'Mylapore PS', ['Poison: oleander seed extract in victim\'s glass only.', 'Victim was diabetic. His glass was the only sugar-free one, marked with a mint leaf.', 'Ten glasses on one tray, carried by waiter Selvam.']],
    ['🗣️ Statement: Selvam (waiter)', 'Recorded 11:00 pm', ['The secretary, Mr. Iyer, told me to put a mint leaf on sir\'s glass so he could find it.', 'I carried the tray straight from the kitchen. Nobody touched it.', 'Except… Mr. Iyer stopped me at the door to straighten the leaf. Just a second.']],
    ['🗣️ Statement: V. Iyer (club secretary)', 'Recorded 11:30 pm', ['I arranged the mint leaf because I care about the president\'s health.', 'I never touched the tray. I was at the head table the whole time.', 'The vice-captain, Arun, was furious about being dropped from the team. Ask him.']],
    ['📒 Club accounts', 'Audit, March 1999', ['Club funds: ₹14 lakh unaccounted for.', 'Cheques signed by the secretary, countersigned "K.R.", but the president\'s signature looks traced.', 'Audit to be presented by the president at the AGM next week.']],
    ['🗣️ Statement: Arun Prakash (vice-captain)', 'Recorded midnight', ['Yes, I was angry. I was dropped. I said things.', 'I was at the far table with the team. Twenty people saw me.', '*I saw Iyer at the kitchen door. He took something from his pocket and put his fingers over the glass with the mint leaf. I thought he was fixing it.']]
  ],
  sus: ['V. Iyer | Club secretary. Arranged the mint leaf. | 👨‍💼', 'Arun Prakash | Vice-captain, dropped from the team. | 🏏', 'Selvam | The waiter who carried the tray. | 🤵'],
  cul: 0, why: ['He was dropped from the team', 'The president\'s audit would expose the missing ₹14 lakh', 'A family quarrel over land'], wa: 1,
  hint: 'Who made the deadly glass easy to find? / The waiter was stopped at the door. / One witness saw what happened at the door.',
  end: 'Fourteen lakh rupees had slipped out of the club account, signed by the secretary, with the president\'s signature traced underneath. At next week\'s AGM, Raghunathan would read the audit aloud.\nIyer marked the sugar-free glass with a mint leaf "for his health", then stopped the waiter at the door to make sure the leaf was in place.\nHe never touched the tray, he said. The angriest man in the room was the one watching him do it.'
},
{ id: 'c10', t: 'Snowbound at Hotel Alpenrose', y: '1979', where: 'Zermatt',
  brief: 'An avalanche closed the only road. Twelve guests and staff, one hotel, no police for three days. On the second night, the hotel\'s owner, Mrs. Heidi Brunner, 70, was found dead in the wine cellar.\nThe cellar door had been locked from the outside. There was only one key, and she kept it on a ribbon round her neck. The ribbon was still there. The key was not.',
  docs: [
    ['📄 Report of the hotel doctor', 'Written by Dr. Lenz, guest', ['Death between 9 pm and midnight. Struck on the head, then left in the cold.', 'Cellar key missing from the ribbon. Ribbon cut cleanly with a sharp blade.', 'Cellar holds the hotel\'s rare wines, valued at 300,000 francs.']],
    ['🗣️ Statement: Karl Brunner (son, chef)', 'Written', ['Mother and I argued about selling the hotel. She refused.', 'I was in the kitchen all evening making the fondue. Ask anyone.', 'The sommelier, Rolf, had been stealing wine. Mother knew.']],
    ['🗣️ Statement: Rolf Weber (sommelier)', 'Written', ['I took two bottles once, years ago. She forgave me.', 'I was playing cards in the lounge with three guests from 9 until 1.', 'Karl went down to the cellar at 10 for kirsch for the fondue. He was gone twenty minutes.']],
    ['🗣️ Guests\' card game', 'Score sheet', ['Players: Rolf, Herr Maier, Mrs. Okafor, Dr. Lenz.', 'Hands recorded every 10 minutes, 9:00 pm to 1:00 am, no gaps.', 'Rolf won seven hands. Dr. Lenz complains he cheats.']],
    ['🧀 Kitchen inventory', 'Kept by Karl', ['Fondue for 12 served at 10:40 pm.', '*Kirsch for fondue: "taken from the cellar, 10:05 pm". The only key was round Mother\'s neck.', 'Boning knife missing from rack, found later in the snow under the kitchen window.']]
  ],
  sus: ['Karl Brunner | Son and chef. Wanted to sell the hotel. | 👨‍🍳', 'Rolf Weber | Sommelier, once stole wine. | 🍷', 'Dr. Lenz | A guest who arrived alone. | 👨‍⚕️'],
  cul: 0, why: ['She caught him stealing wine', 'She refused to sell the hotel he wanted to sell', 'An old wartime secret'], wa: 1,
  hint: 'There was only one key. / Someone took something from the cellar that night. / How do you get kirsch from a locked cellar without the key?',
  end: 'Karl wanted to sell the hotel and walk away from the mountain. His mother would sooner die. So he arranged it.\nAt 10 he went to fetch kirsch, cut the key from her ribbon in the cellar, struck her and locked her in the cold. He wrote "kirsch taken from the cellar, 10:05" in his inventory, the way a careful chef does.\nThe only key to that cellar was round his mother\'s neck. And he had been inside.'
}
);
