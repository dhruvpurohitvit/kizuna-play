/* The Case Files, 21 to 30. */
CASEFILES.case.push(
{ id: 'c21', t: 'The Tea Estate Manager', y: '1958', where: 'Darjeeling',
  brief: 'Tea estate manager Hugh Carrow, 48, was found shot in his bungalow on the night of the monsoon\'s first storm. His rifle lay beside him. The verdict: suicide.\nBut Hugh Carrow was left-handed, and the wound was on the right side of his head.',
  docs: [
    ['📄 Police surgeon', 'Darjeeling', ['Single shot, right temple, close range.', 'Victim strongly left-handed (wrote, ate and played polo left-handed).', 'Time of death about 10 pm, during heavy thunder.']],
    ['🗣️ Statement: Mrs. Ellen Carrow (wife)', 'Recorded', ['Hugh had been low for months. I was at the club playing bridge until midnight.', 'His assistant, Mr. Bose, had quarrelled with him about the workers\' wages.']],
    ['🗣️ Statement: Amit Bose (assistant manager)', 'Recorded', ['We argued, yes. He cut the pickers\' wages and I said it was wrong.', 'I was at the factory all night, the storm damaged the roof. Twenty workers were with me.', 'Mrs. Carrow left the club early. I saw her car on the estate road at a quarter to ten.']],
    ['🃏 Club bridge score card', 'Planters\' Club', ['Table 3: Mrs. Carrow and partners, rubbers at 8:30, 9:15.', '*Mrs. Carrow "left at 9:30 with a headache; Mrs. Hall took her place". Next rubber 10:40.', 'Note in the margin: "car lights back at 10:35".']],
    ['💌 Letter in Mrs. Carrow\'s handbag', 'Unsigned', ['"My darling E., when he is gone we can finally leave this hill together.', 'Burn this. — R."', 'R.: Major Ronald Hall, husband of the woman who took her place at bridge.']]
  ],
  sus: ['Amit Bose | Assistant manager, quarrelled about wages. | 👨', 'Mrs. Ellen Carrow | His wife, "at bridge". | 👩', 'Major Ronald Hall | A friend from the club. | 🎖️'],
  cul: 1, why: ['To be free to leave with the man she loved', 'A fight over the wages', 'Money from the estate'], wa: 0,
  hint: 'Would a left-handed man shoot himself on the right? / Check the bridge score card. / Who left at 9:30?',
  end: 'Ellen Carrow had fallen in love with Major Hall. Hugh would never let her go, and divorce in 1958 meant scandal.\nShe left the bridge table at 9:30 with a "headache", drove home under the thunder and used her husband\'s own rifle. Then she went back to finish the game.\nShe forgot one thing about a man she had lived with for twenty years: which hand he used.'
},
{ id: 'c22', t: 'The Antique Clock', y: '2005', where: 'Kolkata',
  brief: 'Antique dealer Bishnu Pal, 71, was found dead in his shop on College Street, under a fallen grandfather clock. It looked like an accident.\nThe clock had stopped at 3:15. The shop closes at 2 on Saturdays. What was he doing there at 3:15?',
  docs: [
    ['📄 Police report', 'Kolkata PS', ['Victim crushed by a 90 kg clock. Head injury inconsistent with the fall: two separate blows.', 'Clock stopped at 3:15, its glass broken.', 'Shop shutter pulled down but not locked.']],
    ['🗣️ Statement: Raju (shop boy)', 'Recorded', ['Babu closed at 2 and sent me home. He said he was waiting for a buyer for the clock.', 'The buyer phoned on Friday. A deep voice. He said his name was Mr. Sen.']],
    ['🗣️ Statement: Prakash Pal (son)', 'Recorded', ['I was at the Eden Gardens match all afternoon. Here\'s my ticket, gate 4, 1:30 pm.', 'Father and I had argued about money. He wouldn\'t lend me any.', 'The clock was worth more than the shop.']],
    ['🕰️ Clock mechanism', 'Clockmaker\'s examination', ['*The hands were moved by hand to 3:15 after the clock stopped; the mechanism had actually stopped at 1:48.', 'The pendulum had been unhooked before the clock fell.']],
    ['🏏 Stadium gate log', 'Eden Gardens', ['Gate 4: ticket 22817 (Prakash Pal) scanned 2:41 pm.', 'Not 1:30.']]
  ],
  sus: ['Mr. Sen | The mysterious buyer. | 🎩', 'Prakash Pal | The son, at the cricket. | 🧑', 'Raju | The shop boy. | 👦'],
  cul: 1, why: ['To steal the clock for a buyer', 'His father refused him money and the clock was worth a fortune', 'A long-held grudge from childhood'], wa: 1,
  hint: 'Clocks can be told what time to say. / When did the clock really stop? / When did the son really reach the stadium?',
  end: 'Prakash Pal owed money he could not pay. His father refused to sell the clock or lend him a rupee.\nAt 1:48 the argument ended with the clock on top of the old man. Prakash moved the hands to 3:15, when he would be at the match, and walked to Eden Gardens.\nThere was no Mr. Sen. Prakash had made that phone call himself, in his deepest voice.'
},
{ id: 'c23', t: 'The Yoga Retreat', y: '2019', where: 'Rishikesh',
  brief: 'At a silent meditation retreat by the Ganga, guru Swami Anandmay, 55, was found drowned in the ashram\'s lotus pond. Twenty guests had taken a vow of silence for ten days.\nNobody saw anything. Nobody said anything. But one of them wrote a note.',
  docs: [
    ['📄 Police report', 'Rishikesh PS', ['Drowned in 1 metre of water. Bruising on his shoulders: held down.', 'Death between 4 and 5 am, before morning meditation.', 'Ashram donation box (cash from foreign guests) empty.']],
    ['🗣️ Statement: Kavya (ashram manager)', 'Recorded', ['I sleep in the office. I heard nothing.', 'Swamiji found out last week that donations were missing. He said he would check the accounts himself after the retreat.', 'I handle all the donations.']],
    ['📝 Silent guest\'s note', 'Left at the gate', ['I am breaking my silence on paper only.', '*At 4:20 am I saw a woman in the white manager\'s shawl walk from the pond to the office, wet to the knees.', 'I am afraid. — Guest 14']],
    ['💳 Bank deposits', 'SBI Rishikesh', ['Ashram account: deposits fell by 60% this year.', 'Kavya\'s personal account: regular cash deposits every Monday.', 'Total this year: ₹11 lakh.']],
    ['👘 Laundry list', 'Ashram laundry', ['Thursday: manager\'s white shawl, wet and muddy at the hem, sent for washing at 6 am.']]
  ],
  sus: ['Guest 14 | Broke silence to leave a note. | 🧘', 'Kavya | Ashram manager. Handles the donations. | 👩', 'Ravi (driver) | Was sacked last month. | 🚗'],
  cul: 1, why: ['Swamiji was about to check the accounts she had been stealing from', 'A jealous devotee', 'She wanted to lead the ashram'], wa: 0,
  hint: 'Someone did break the silence. / Who handles the money? / Read Guest 14\'s note.',
  end: 'For a year Kavya had been depositing donations into her own account. After the retreat, the Swami was going to read the books himself.\nBefore dawn she asked him to come to the pond "to see something", and held him down in a metre of water.\nTwenty people had sworn not to speak. One of them found another way to say it.'
},
{ id: 'c24', t: 'The Missing Heir', y: '1936', where: 'Hyderabad',
  brief: 'Nawab Mir Asad Ali, 80, died at the palace after dinner. His heir was his grandson, Salim, who had disappeared five years earlier. The night before the funeral, a young man arrived saying he was Salim.\nTwo days later, the palace physician who examined him was found dead in the library.',
  docs: [
    ['📄 Palace physician\'s notebook', 'Dr. Habib, last entries', ['The young man claims to be Salim. Same height, same eyes.', '*"Salim broke his left arm falling from a horse at nine. I set it myself. This man\'s left arm has never been broken. The X-ray is clear."', '"I must tell the Begum tomorrow."']],
    ['🗣️ Statement: the claimant "Salim"', 'Recorded', ['I am Salim. I went abroad and lost my way. Now I have come home.', 'The doctor was old and confused. I barely spoke to him.', 'On the night he died I was in my room, reading.']],
    ['🗣️ Statement: Begum Sahiba (grandmother)', 'Recorded', ['I wanted so badly for it to be Salim.', 'The doctor asked to see me urgently. He died before he could.', 'Salim had a scar above his eyebrow. This boy says it faded.']],
    ['🗣️ Statement: Iqbal (library servant)', 'Recorded', ['At 11 pm I saw the young master go into the library with a candle.', 'The doctor was already inside, looking at photographs.', 'I heard shouting, then nothing.']],
    ['📸 X-ray plate', 'Taken by Dr. Habib', ['Left arm of the claimant: no old fracture.', 'Hospital record 1925: Salim Ali, left radius fractured, set by Dr. Habib.']]
  ],
  sus: ['The young man calling himself "Salim" | The returned heir. | 🤴', 'Begum Sahiba | The grandmother. | 👵', 'Iqbal | The library servant. | 🧑'],
  cul: 0, why: ['To protect his claim; the doctor had proved he was an impostor', 'Revenge for a family insult', 'To steal the doctor\'s papers'], wa: 0,
  hint: 'Bones remember. / Read the doctor\'s last entry. / Who went into the library at 11?',
  end: 'The young man was a clever actor from Bombay who had studied the family for a year. He knew everything about Salim except one old fracture.\nThe doctor who had set that bone found the arm had never been broken. "Salim" found him in the library that night and made sure he never told the Begum.\nHe learnt every story about Salim\'s childhood. The X-ray remembered the one he missed.'
},
{ id: 'c25', t: 'The Marathon', y: '2012', where: 'Mumbai',
  brief: 'At kilometre 30 of the Mumbai Marathon, amateur runner and pharma executive Neil D\'Mello, 44, collapsed and died. His heart was perfectly healthy.\nHis energy drink, handed to him by his team at the 25 km water station, contained a heart drug.',
  docs: [
    ['📄 Post-mortem', 'JJ Hospital', ['Overdose of a heart drug, taken 30 to 40 minutes before death.', 'Victim\'s sports bottle had his name in marker, filled by his support team.']],
    ['🗣️ Statement: Rhea D\'Mello (wife)', 'Recorded', ['I filled his bottles at home at 5 am. Three bottles, his blue mix.', 'His colleague Vikram was at the 25 km station to hand him bottle two.', 'Neil was about to be made CEO. Vikram expected that job.']],
    ['🗣️ Statement: Vikram Shah (colleague)', 'Recorded', ['I handed him the bottle at 25 km, straight from the cool box Rhea packed.', 'I never opened it. I congratulate him on the promotion, I mean, I did.', 'Rhea and Neil had been fighting. He told me he was leaving her.']],
    ['📸 Race photographer', 'Km 25 station', ['7:42 am: Vikram hands Neil a blue bottle.', '*7:40 am: Vikram crouched at the cool box, a small brown pharmacy bottle in his hand, bottle cap off.', 'Brown bottle later found in a roadside bin near km 25.']],
    ['🧾 Pharmacy record', 'Colaba Chemist', ['Prescription heart drug dispensed to: V. Shah (for his father).', 'Quantity: 60 tablets. Collected two days before the race.']]
  ],
  sus: ['Rhea D\'Mello | His wife. Filled the bottles. | 👩', 'Vikram Shah | Colleague who expected the CEO job. | 👨‍💼', 'A stranger in the crowd | Thousands of spectators. | 👥'],
  cul: 1, why: ['The CEO job he thought was his', 'Neil was leaving his wife', 'A betting scheme on the race'], wa: 0,
  hint: 'Two people had their hands on that bottle. / There was a photographer at km 25. / Look at 7:40, two minutes before the handover.',
  end: 'Vikram had waited eleven years for the top job. He made sure the wife who filled the bottles would be the first suspect, and even told the police they were fighting.\nAt 7:40, crouched over the cool box, he tipped his father\'s heart tablets into bottle two.\nIn a marathon, every runner is photographed. So is everyone who hands them a drink.'
},
{ id: 'c26', t: 'The Chess Champion', y: '1988', where: 'Moscow',
  brief: 'Grandmaster Pyotr Volkov, 39, collapsed during the final round of the national championship, two moves from victory. Poison in his water glass.\nThe hall was full. The glasses were poured by the arbiter. His opponent never left the board.',
  docs: [
    ['📄 Medical report', 'Moscow', ['Strychnine in the water glass on Volkov\'s side of the board.', 'Glass was refilled at move 38.']],
    ['📋 Arbiter\'s game log', 'Final round', ['Move 31: Volkov leaves the board for 4 minutes (bathroom).', 'Move 38: water refilled for both players by the arbiter, Mr. Orlov.', '*Move 39: opponent Anton Belov reaches across "to adjust the clock" and his hand passes over Volkov\'s glass. Logged as "irregular, warning issued".']],
    ['🗣️ Statement: Anton Belov (opponent)', 'Recorded', ['I never touched his glass. Never. I adjusted the clock, it was crooked.', 'I was losing. Everyone could see I was losing. It doesn\'t matter now.']],
    ['🗣️ Statement: Mr. Orlov (arbiter)', 'Recorded', ['I filled both glasses from the same jug. My own glass came from it too. I am fine.', 'Belov had bet heavily on himself through a friend. If he lost, he lost everything.']],
    ['💰 Betting slip', 'Found in Belov\'s jacket', ['Wager on: A. Belov to win the championship.', 'Amount: 20,000 roubles, borrowed.']]
  ],
  sus: ['Mr. Orlov | Arbiter, poured the water. | 🧑‍⚖️', 'Anton Belov | His opponent, losing the game. | ♟️', 'Volkov\'s coach | Was dismissed last month. | 👨'],
  cul: 1, why: ['He had bet everything on winning and was two moves from losing', 'An old rivalry from their school days', 'The state ordered it'], wa: 0,
  hint: 'The jug was clean. So the poison went in at the board. / Read the arbiter\'s log closely. / Move 39.',
  end: 'Belov had borrowed 20,000 roubles to bet on himself. At move 37 he saw he was lost.\nAt move 39 he reached across to "fix the clock", and a pinch of strychnine fell into the glass.\nIn chess, every move is written down. Even the illegal ones.'
},
{ id: 'c27', t: 'The Village Well', y: '1975', where: 'Rajasthan',
  brief: 'In the village of Bhimpura, the moneylender Seth Ganpatlal, 62, was found at the bottom of the dry village well. The village said he fell in at night.\nHe had lent money to almost everyone in Bhimpura. His ledger was missing.',
  docs: [
    ['📄 Police report', 'Tehsil PS', ['Fall into a 15 m dry well. Rope marks on his wrists.', 'Ledger missing from his house. His iron safe open, not forced.', 'Safe key kept on a thread around his neck; thread found cut.']],
    ['🗣️ Statement: Sarpanch Hari Singh', 'Recorded', ['Seth ji was not loved. Half the village owed him.', 'I owed him nothing. I paid him back last year.', 'The potter, Moti, owed him the most.']],
    ['🗣️ Statement: Moti (potter)', 'Recorded', ['I owed him four hundred rupees. That is a lot to a potter, not enough to kill for.', 'At midnight I saw the sarpanch\'s grandson carrying a lantern and a coil of rope towards the well.']],
    ['📕 Partial ledger page', 'Found burned in the sarpanch\'s chulha', ['Remaining words: "…Hari Singh, land of 12 bighas, mortgaged…', '*…not repaid. Land to pass to Seth Ganpatlal on Holi if unpaid."', 'Holi was two days after the murder.']],
    ['🧶 Rope', 'From the well', ['Rope with a blue cotton thread woven in: the type used on the sarpanch\'s bullock carts.']]
  ],
  sus: ['Moti | The potter, owed 400 rupees. | 🧑', 'Sarpanch Hari Singh | The village head. Says he paid back everything. | 👳', 'The sarpanch\'s grandson | Seen with a rope. | 👦'],
  cul: 1, why: ['To destroy the ledger and keep his land', 'A fight over the village water', 'Revenge for his son\'s debts'], wa: 0,
  hint: 'Someone says they paid everything back. / Ledgers burn, but not completely. / Look in the chulha.',
  end: 'The sarpanch had not paid his debt. He had mortgaged twelve bighas of land, and on Holi it would belong to the moneylender. The whole village would know.\nHe sent his grandson for rope, took the key from the old man\'s neck, and threw the ledger into his own kitchen fire.\nFire eats paper slowly at the edges. It left the one page that mattered.'
},
{ id: 'c28', t: 'The Film Set', y: '1993', where: 'Hyderabad',
  brief: 'On the set of a big Telugu action film, stuntman Ravi Teja Rao, 31, died when a "breakaway" glass window turned out to be real glass.\nThe props master swears he installed sugar glass. The cameras were rolling. Somebody swapped it.',
  docs: [
    ['📄 Police report', 'Ramoji Film City', ['Window panel was real tempered glass, not sugar glass.', 'Sugar-glass panel found intact behind a prop wall.', 'Swap took two people, or one strong person with a trolley.']],
    ['🗣️ Statement: Nagesh (props master)', 'Recorded', ['I put in sugar glass at 7 am. I checked it myself.', 'At lunch the set was empty for an hour. The lead actor\'s double, Suresh, stayed behind.']],
    ['🗣️ Statement: Suresh (body double)', 'Recorded', ['I stayed to rehearse. Alone, yes.', 'Ravi took my stunt. He was getting all the big stunts. But I wouldn\'t hurt him.']],
    ['🎥 Camera B footage', 'Behind-the-scenes crew', ['*12:40 pm: a man in a blue props-crew T-shirt wheels a trolley with a glass panel onto the set. He looks up: it\'s Suresh, wearing a borrowed props T-shirt.', '12:55 pm: same man leaves with the sugar-glass panel.']],
    ['📋 Stunt roster', 'Production office', ['Original: window stunt — Suresh.', 'Changed last week by the director: window stunt — Ravi.', 'Fee: ₹2 lakh, more than Suresh earned all year.']]
  ],
  sus: ['Nagesh | Props master who installed the glass. | 👷', 'Suresh | Body double who lost the stunt. | 🧑', 'The director | Changed the roster. | 🎬'],
  cul: 1, why: ['He lost the biggest stunt of his life to Ravi', 'Money from the insurance', 'Nagesh made a mistake'], wa: 0,
  hint: 'The set was empty at lunch, or was it? / The behind-the-scenes crew filmed everything. / 12:40 pm.',
  end: 'The window stunt was Suresh\'s until the director gave it to Ravi. Two lakh rupees and his name on screen, gone.\nAt lunch he borrowed a props crew T-shirt and swapped the sugar glass for real glass.\nHe forgot that a film set is the most photographed place on earth.'
},
{ id: 'c29', t: 'The Last Letter Home', y: '1944', where: 'Shillong',
  brief: 'Wartime. Army postal clerk Corporal Joseph Lyngdoh, 23, was found dead in the sorting room. Hundreds of soldiers\' letters were scattered on the floor.\nOne letter was missing. Its envelope was found in the stove.',
  docs: [
    ['📄 Military police', 'Shillong', ['Corporal Lyngdoh stabbed once with a letter opener.', 'Sorting room locked at 9 pm; key with the duty sergeant.', 'Burnt envelope addressed to Military Intelligence, Calcutta.']],
    ['🗣️ Statement: Sgt. Harold Price (duty sergeant)', 'Recorded', ['I locked up at 9. I was in the mess until midnight.', 'Lyngdoh was a good lad. He sometimes stayed late to finish the sorting.']],
    ['🗣️ Statement: Lt. Charles Mercer (censor officer)', 'Recorded', ['I read soldiers\' mail for security. I was in my quarters all night.', 'Lyngdoh came to me last week. He said a letter from the base was going to the enemy, hidden in a lonely-hearts letter.']],
    ['📮 Censor stamp register', 'Kept by Lt. Mercer', ['Every letter stamped "Passed by censor" with the officer\'s number.', '*Letters with code words passed by censor no. 7, Lt. Mercer, without a mark, eleven times in three months.', 'Corporal Lyngdoh had copied the list in pencil.']],
    ['🗝️ Key board', 'Guard room', ['Sorting room spare key signed out at 10:15 pm.', 'Signature: "C.M."']]
  ],
  sus: ['Sgt. Harold Price | Duty sergeant with the key. | 💂', 'Lt. Charles Mercer | Censor officer. | 🎖️', 'An enemy agent | Somewhere in Shillong. | 🕵️'],
  cul: 1, why: ['Lyngdoh had found out he was passing secrets out in the mail', 'A gambling debt', 'Jealousy over a nurse'], wa: 0,
  hint: 'Who reads every letter? / Look at the censor register. / Then check who signed for the spare key.',
  end: 'Lieutenant Mercer had been selling troop movements, hidden in love letters he stamped "passed" himself. The young postal clerk noticed the pattern and wrote a letter to Military Intelligence.\nMercer signed out the spare key at 10:15, found the letter in the outgoing bag, and found Lyngdoh still at his desk.\nThe letter burned. The pencil list Lyngdoh had copied did not.'
},
{ id: 'c30', t: 'The Spice Merchant', y: '2008', where: 'Kochi',
  brief: 'In Jew Town, Kochi, pepper trader Abraham Koder, 76, was found dead in his godown, buried under sacks of black pepper. The fan was off. It was 38 degrees.\nIt looked like the old stack collapsed. But the sacks at the bottom of the pile were the ones on top.',
  docs: [
    ['📄 Police report', 'Mattancherry PS', ['Death by suffocation under 40 sacks of pepper.', 'Sacks stamped with lot numbers. Lot 11 found under lot 3, though lot 11 arrived a week later.', 'Godown door locked from outside with a padlock.']],
    ['🗣️ Statement: Joseph (manager)', 'Recorded', ['I locked the godown at 6 pm. Mr. Koder was not inside, I am sure.', 'His grandson, Daniel, wants to sell the business to a big company.']],
    ['🗣️ Statement: Daniel Koder (grandson)', 'Recorded', ['I was in Ernakulam all evening, at a meeting with the buyers.', 'Grandfather and Joseph had a fight about stolen pepper last week.', 'I loved him. I wanted to sell, he didn\'t. That\'s not a reason to kill.']],
    ['📦 Lot register', 'Godown book', ['Lot 3: 40 sacks, arrived 2 March.', 'Lot 11: 40 sacks, arrived 9 March.', '*Lot 11, marked by Joseph: "Sold to local buyer, 9 March". Lot 11 was still in the godown, sold twice.']],
    ['🔑 Padlock', 'Locksmith', ['Godown padlock has only two keys.', 'One on the victim\'s key ring. One with the manager.']]
  ],
  sus: ['Daniel Koder | Grandson who wants to sell. | 🧑', 'Joseph | Godown manager for 20 years. | 👨', 'The big company | Wanted the business. | 🏢'],
  cul: 1, why: ['Mr. Koder had discovered he was selling pepper twice and pocketing the money', 'To force the sale of the business', 'Anger over his wages'], wa: 0,
  hint: 'Who could lock that door? / Read the lot register. / A sack can\'t be sold and still be in the godown.',
  end: 'Joseph had been selling the same pepper twice, once on paper and once for real, for years. Mr. Koder found lot 11 in the godown, marked as sold.\nAt 6 pm Joseph struck him, pulled down a stack of sacks on top of him, and padlocked the door with the only other key.\nThe old man spent sixty years counting pepper. In the end, so did the police.'
}
);
