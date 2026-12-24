/* The Case Files, 31 to 40. */
CASEFILES.case.push(
{ id: 'c31', t: 'The Tiffin Box', y: '2015', where: 'Pune',
  brief: 'Software manager Aditya Kulkarni, 38, collapsed at his desk after lunch. He ate the same thing every day: dal-rice from a tiffin delivered by the city\'s famous dabbawalas.\nThe dabbawalas never make mistakes. So who opened his tiffin?',
  docs: [
    ['📄 Post-mortem', 'Sassoon Hospital', ['Poison: pesticide in the dal only.', 'Eaten about 1:15 pm.', 'Tiffin box: steel, three tiers, his initials scratched on the lid.']],
    ['🗣️ Statement: Shubha Kulkarni (wife)', 'Recorded', ['I packed it at 9 as always. The dabbawala collected it at 9:30.', 'Aditya had just reported his team lead, Nikhil, for faking project bills.']],
    ['🗣️ Statement: Dabbawala Tukaram', 'Recorded', ['Collected 9:30, Kothrud. Train to Shivajinagar. Delivered to the office desk at 12:45.', 'At the office reception a man in a blue shirt said "I\'ll take it to Aditya sir, I\'m going up". I said no, I always deliver to the desk. He followed me in the lift.']],
    ['📹 Office CCTV', 'Floor 6', ['12:45: tiffin placed on Aditya\'s desk. Aditya in a meeting until 1:10.', '*12:52: Nikhil Rao (blue shirt) at Aditya\'s desk, opens the tiffin, closes it again, walks away quickly.', '1:12: Aditya returns and eats.']],
    ['🗣️ Statement: Nikhil Rao (team lead)', 'Recorded', ['I was in the cafeteria all lunch.', 'Aditya\'s report was a misunderstanding. We\'d have cleared it up.']]
  ],
  sus: ['Shubha Kulkarni | Wife. Packed the tiffin. | 👩', 'Nikhil Rao | Team lead, reported for fake bills. | 👨‍💻', 'Tukaram | The dabbawala. | 🚲'],
  cul: 1, why: ['Aditya had reported him for faking project bills', 'A fight over a promotion', 'He wanted to marry Shubha'], wa: 0,
  hint: 'The dabbawalas don\'t make mistakes. So the tiffin arrived safely. / What happened after 12:45? / Office floors have cameras.',
  end: 'Aditya had reported Nikhil for billing clients for work nobody did. An inquiry would end his career.\nHe tried to take the tiffin at reception. The dabbawala refused, as dabbawalas do. So he waited until Aditya was in his meeting.\nThe wife packed the lunch, the dabbawala delivered it, and the camera on floor 6 watched the rest.'
},
{ id: 'c32', t: 'The Lady in the Lake', y: '1969', where: 'Nainital',
  brief: 'At dawn, the boatman found socialite Leela Kapoor, 35, drifting in a rowing boat on Naini Lake, dead. Her sequinned gown from last night\'s ball was still on.\nShe had told three people she was leaving her husband in the morning.',
  docs: [
    ['📄 Police surgeon', 'Nainital', ['Death about 1 am. Poisoned with arsenic in champagne.', 'Boat rented at 12:40 am by "a gentleman in a black dinner jacket and a red carnation".']],
    ['🗣️ Statement: Mr. Raj Kapoor (husband)', 'Recorded', ['I left the ball at midnight and went to bed. The hotel night porter saw me.', 'Leela was always dramatic. She talked about leaving me every year.']],
    ['🗣️ Statement: Major Dev Anand Sinha (friend)', 'Recorded', ['Leela and I were going to leave together for Bombay in the morning.', 'At 12:30 she said she had one last thing to "settle". She left with someone wearing a red carnation.', 'Half the men at the ball wore black dinner jackets.']],
    ['🌹 Florist\'s order', 'Mall Road Florist', ['Red carnations ordered for the ball: 1, for Mr. R. Kapoor.', 'White carnations: 40, for all other gentlemen.', '*Only one red carnation was sold that night.']],
    ['🛎️ Hotel night porter', 'Grand Hotel', ['Mr. Kapoor came in at midnight. Went upstairs.', 'At 12:25 I saw him go out again by the garden door, in his dinner jacket.', 'He came back at 1:40 with wet shoes.']]
  ],
  sus: ['Major Sinha | Her secret lover. | 🎖️', 'Mr. Raj Kapoor | Her husband. | 🤵', 'The boatman | Rented out the boat. | 🚣'],
  cul: 1, why: ['She was leaving him and taking half his fortune', 'A gambling debt to Major Sinha', 'Jealousy of another woman'], wa: 0,
  hint: 'Half the men wore black jackets. What made one man different? / Check the florist\'s order. / Then the night porter.',
  end: 'Leela was leaving at dawn with Major Sinha, and taking half of Raj Kapoor\'s fortune with her in the divorce.\nRaj went upstairs where the porter could see him, slipped out by the garden door, and invited his wife for "one last row on the lake" with a bottle of champagne.\nHe wore the only red carnation at the ball. He had ordered it himself, to match her lipstick.'
},
{ id: 'c33', t: 'The Glass Factory', y: '2001', where: 'Firozabad',
  brief: 'In Firozabad, the city of bangles, factory owner Salim Qureshi, 58, was found dead next to the glass furnace. Burns, a fall, and a broken ladder.\nAn accident in a dangerous place, the police said. But Salim had not climbed a ladder in twenty years: bad knees.',
  docs: [
    ['📄 Police report', 'Firozabad PS', ['Head wound from behind, then a fall.', 'Ladder rung sawn through and painted over.', 'Death between 10 pm and 11 pm, after the night shift left.']],
    ['🗣️ Statement: Farhan Qureshi (son)', 'Recorded', ['Abba never climbed ladders. Somebody wanted it to look like he did.', 'I was at my in-laws\' in Agra all night. Thirty people at a dinner.']],
    ['🗣️ Statement: Zubair (foreman)', 'Recorded', ['Seth ji asked me to stay late to check the furnace temperature. Then he sent me home at 9:30.', 'His business partner, Mr. Agarwal, came at 10 in a white car.']],
    ['📑 Partnership deed', 'Lawyer\'s copy', ['If either partner dies, the other partner buys the share at the 1990 value.', '1990 value: ₹8 lakh. Today\'s value: ₹3 crore.']],
    ['🚗 Toll plaza record', 'Agra–Firozabad road', ['White Maruti, registered to R. Agarwal, passed toward Firozabad at 9:48 pm.', '*Returned at 11:22 pm. Mr. Agarwal told police he was at home in Agra all evening.']]
  ],
  sus: ['Farhan Qureshi | The son, in Agra. | 🧑', 'Zubair | Foreman who stayed late. | 👷', 'Mr. Agarwal | Business partner. | 👨‍💼'],
  cul: 2, why: ['The partnership deed let him buy the business for almost nothing', 'A fight over workers\' pay', 'Revenge for an old insult'], wa: 0,
  hint: 'Who gains from the death? Read the deed. / Who says they never left Agra? / Toll plazas write down every car.',
  end: 'The partnership deed was written in 1990. If Salim died, Agarwal could buy his share for eight lakh rupees: a business worth three crore.\nHe drove from Agra, sawed a ladder rung to stage the accident, and struck Salim from behind by the furnace.\nHe was home all evening, he said. The toll plaza said 9:48 and 11:22.'
},
{ id: 'c34', t: 'The Second Twin', y: '1990', where: 'Goa',
  brief: 'Identical twins Maria and Rosa Fernandes, 30, ran a beach shack together. On Sunday, Maria was found dead on the rocks below the old fort.\nRosa says she was serving customers at the shack all afternoon. Forty tourists saw "Rosa". But which twin did they see?',
  docs: [
    ['📄 Police report', 'Calangute PS', ['Fall from the fort wall, about 3 pm.', 'Signs of a struggle on the wall: torn sleeve thread, green.', 'The twins\' grandmother\'s house, worth a lot, was left to "the twin who marries first". Maria was engaged.']],
    ['🗣️ Statement: Rosa Fernandes', 'Recorded', ['I was at the shack from 12 till 6. Ask anyone.', 'Maria went for a walk to the fort at 2. She liked to be alone there.', 'Of course I\'m happy for her engagement. Was. Was happy.']],
    ['🗣️ Statement: Customers', 'Several', ['"Rosa" served us at 2:30, and again at 4.', 'She was wearing a yellow dress. At 4 she\'d changed into a green one, and her left hand was bandaged.']],
    ['👗 Rosa\'s clothes', 'Shack store room', ['Green dress with a torn sleeve, matching the thread on the wall.', 'Yellow dress, worn, smells of the kitchen.']],
    ['📒 Shack order book', 'Written by whoever served', ['2:30 pm: 2 fish curry rice, table 4. Handwriting: right-slanted (Rosa).', '*2:50 to 3:40: no orders written at all. Next order 3:45, left-slanted handwriting (Maria\'s style), then right-slanted again from 4:10.', 'Maria was left-handed. Rosa is right-handed.']]
  ],
  sus: ['Maria\'s fiancé | A fisherman, quarrelled with Maria. | 🎣', 'Rosa Fernandes | The twin, "at the shack". | 👩', 'A tourist | Seen near the fort. | 🧳'],
  cul: 1, why: ['The house would go to whichever twin married first', 'Jealousy over the fiancé', 'A quarrel about the shack money'], wa: 0,
  hint: 'Two people with one face. / Who wrote the orders, and when? / Handwriting slants the way the hand does.',
  end: 'Their grandmother left the house to whichever twin married first. Maria was engaged.\nAt 2:50 Rosa left the shack, followed her sister to the fort and fought her on the wall. She came back in a green dress, her hand bandaged, and for half an hour nobody served the tables.\nForty tourists swore they saw Rosa all afternoon. They saw a face. The order book saw a hand.'
},
{ id: 'c35', t: 'The Opera Box', y: '1911', where: 'Paris',
  brief: 'On opening night at the Opéra, banker Henri Duval, 60, was found dead in box 5 at the end of Act II. A small wound behind the ear, almost invisible.\nThe box door was watched the whole time by an usher. Nobody went in. Nobody came out.',
  docs: [
    ['📄 Police doctor', 'Paris', ['Wound from a long hatpin, behind the ear.', 'Death during Act II, while the orchestra played loudest.']],
    ['🗣️ Statement: the usher', 'Recorded', ['Nobody entered box 5 during Act II. I stood at the door the whole act.', 'Madame Duval left box 5 at the interval before Act II, saying she felt faint, and sat in box 6 with her sister.']],
    ['🗣️ Statement: Madame Claire Duval', 'Recorded', ['I felt faint and sat with my sister next door. I never went back until the end.', 'Henri had many enemies. Bankers do.']],
    ['📐 Theatre plan', 'Opéra architect', ['*Boxes 5 and 6 share a velvet partition at the front rail. A person leaning over can reach the next seat.', 'Henri\'s seat was against the partition.']],
    ['👒 Hatpin', 'Recovered from box 6 carpet', ['Long steel hatpin, 22 cm, tip cleaned. Pearl head.', 'Madame Duval\'s hat, checked at the cloakroom at the end of the night, was missing its pearl hatpin.', 'A letter in Henri\'s pocket: "I know about the young violinist. Tomorrow you leave my house with nothing."']]
  ],
  sus: ['A rival banker | Sitting in box 9. | 🎩', 'Madame Claire Duval | His wife, "faint" in box 6. | 👒', 'The usher | Never left the door. | 🧑'],
  cul: 1, why: ['He had discovered her affair and was throwing her out with nothing', 'A bank fraud gone wrong', 'Her sister\'s debts'], wa: 0,
  hint: 'Nobody went through the door. Is the door the only way? / Look at the theatre plan. / What was missing from her hat?',
  end: 'Henri had found out about the young violinist, and in the morning his wife would leave his house with nothing.\nShe moved to her sister\'s box, next to her husband\'s seat, and when the orchestra was loudest she leaned over the velvet partition.\nThe usher was telling the truth. Nobody went through the door.'
},
{ id: 'c36', t: 'The Cyber Café', y: '2004', where: 'Bangalore',
  brief: 'Hacker-turned-security-expert Kiran Hegde, 26, was found dead at terminal 12 of a 24-hour cyber café in Koramangala. Electric shock from a "faulty" keyboard.\nHe was about to present a report to a bank showing how someone inside had stolen ₹3 crore.',
  docs: [
    ['📄 Electrical inspector', 'BESCOM', ['Keyboard at terminal 12 had been rewired to mains power. Deliberate.', 'Only terminal 12 was changed. Kiran always used terminal 12.']],
    ['🗣️ Statement: Manoj (café owner)', 'Recorded', ['Kiran came every night at 11. Terminal 12, by the window.', 'A man came at 9 pm and asked to "fix" terminal 12. He said he was from the bank\'s IT team.']],
    ['🗣️ Statement: Ashwin Menon (bank IT head)', 'Recorded', ['Yes, I hired Kiran to find the leak. I wanted him to succeed.', 'I was at home all evening. I didn\'t send anyone to any café.']],
    ['💻 Terminal 12 login history', 'Café server', ['9:04 pm: admin login, user "amenon".', '*9:06 pm: USB device "ASHWIN-MENON-BANK" connected. Files deleted: kiran_report_draft.doc.', '11:02 pm: Kiran logs in.']],
    ['🏦 Bank transfer trail', 'Kiran\'s notes', ['Stolen money routed through 14 accounts.', 'Every transfer approved with an IT-head override code.']]
  ],
  sus: ['Manoj | The café owner. | 🧑', 'Ashwin Menon | The bank\'s IT head. | 👨‍💻', 'A rival hacker | Kiran had enemies online. | 🦹'],
  cul: 1, why: ['Kiran\'s report would show the theft was his', 'Professional jealousy', 'A debt to the café owner'], wa: 0,
  hint: 'Who sent the "IT man"? / Computers keep a list of everything plugged in. / The USB stick had a name.',
  end: 'Ashwin Menon hired the best young expert in the city to find the thief. He expected him to fail. He didn\'t.\nAt 9 pm Menon went to the café himself, deleted the draft report and rewired the keyboard on the terminal Kiran always used.\nA careful hacker would have used a nameless USB stick. Menon used his own.'
},
{ id: 'c37', t: 'The Bride\'s Father', y: '1997', where: 'Lucknow',
  brief: 'The morning after his daughter\'s wedding, retired judge Shamsher Singh, 68, was found dead in his study. His glasses were broken. On his desk: an unsigned letter withdrawing the dowry gifts promised to the groom\'s family.\nThe groom\'s family had left at dawn.',
  docs: [
    ['📄 Police report', 'Hazratganj PS', ['Blow to the head with a brass paperweight. Death about 5 am.', 'Study window open, mud on the sill from outside.', 'A size 9 shoe print in the mud.']],
    ['🗣️ Statement: Vikas (groom)', 'Recorded', ['My family left at 6 am with my wife. My father-in-law was alive at 4:30, he blessed us.', 'Dowry? We never asked for dowry. That is against the law.']],
    ['🗣️ Statement: Kunwar Pratap (groom\'s father)', 'Recorded', ['I slept in the car from 4 am. I never went near the house.', 'The judge promised us a car and a flat. A promise is a promise.']],
    ['👞 Shoe sizes', 'Recorded by police', ['Vikas: size 8. Kunwar Pratap: size 9. Judge\'s servant: size 7.', 'Kunwar Pratap\'s shoes cleaned, but mud found in the eyelets.']],
    ['📝 The judge\'s diary', 'Last entry, 4:45 am', ['Kunwar Pratap came to the window demanding the car and flat. I said no, the law is the law, and I will report it.', '*"He said, if you report us, your daughter will pay for it. I have written to the police. I will post it today."']]
  ],
  sus: ['Vikas | The groom. | 🤵', 'Kunwar Pratap | The groom\'s father. | 👨‍🦳', 'The servant | Was in the kitchen. | 🧑‍🍳'],
  cul: 1, why: ['The judge refused the dowry and was going to report it', 'To steal the wedding jewellery', 'An old court case'], wa: 0,
  hint: 'Someone came in through the window. / Shoe sizes. / The judge wrote one last thing at 4:45.',
  end: 'Kunwar Pratap expected a car and a flat for his son\'s marriage. The judge refused, and said he would report the demand, which is a crime.\nAt dawn Pratap climbed through the study window, argued, and hit him with the paperweight. Then he waited in his car to leave with the bride.\nThe judge spent forty years writing judgements. He wrote his last one at 4:45 in the morning.'
},
{ id: 'c38', t: 'The Mountain Hut', y: '2017', where: 'Himachal',
  brief: 'Four friends trekked to a remote hut at 4,000 metres. Snow closed the pass. On the second morning, trek leader Rohan Bhalla, 33, was found dead outside the hut, frozen.\nThe others said he went out to check the weather in the night and got lost. He had led thirty treks. He did not get lost twenty metres from a door.',
  docs: [
    ['📄 Rescue doctor', 'Manali', ['Hypothermia. Also: a heavy dose of sleeping pills in his blood.', 'Rohan\'s boots were inside the hut. He was found in socks.']],
    ['🗣️ Statement: Tanya (friend)', 'Recorded', ['We all slept from 9. I woke at 6 and he was gone.', 'Rohan had found out Karan stole money from the trek company they owned together.']],
    ['🗣️ Statement: Karan (friend, co-owner)', 'Recorded', ['We argued about money, yes, but we were best friends.', 'I made everyone hot chocolate before bed. Rohan had two cups.', 'I slept the whole night. I didn\'t hear a thing.']],
    ['🗣️ Statement: Dev (friend)', 'Recorded', ['I woke at 2 am. The door was open, the cold was terrible.', '*I saw Karan dragging something heavy outside in his own head torch light. I thought it was the firewood sack. I was half asleep.']],
    ['💊 Medicine bag', 'Searched', ['Karan\'s bag: sleeping pills prescribed for altitude insomnia. Strip of 10, 6 missing.', 'Hot chocolate tin: traces of the same drug.']]
  ],
  sus: ['Tanya | Friend on the trek. | 👩', 'Karan | Co-owner of the trek company. Made the hot chocolate. | 🧔', 'Dev | Woke up at 2 am. | 🧑'],
  cul: 1, why: ['Rohan found out he was stealing from their company', 'An argument about the route', 'Jealousy over Tanya'], wa: 0,
  hint: 'A trek leader doesn\'t walk into the snow in his socks. / Who made the drinks? / Dev saw something at 2 am.',
  end: 'Karan had been stealing from the company he and Rohan built together. On the trek, Rohan told him he knew.\nKaran put his sleeping pills into the hot chocolate. At 2 am he dragged his best friend out into the snow without his boots and closed the door.\nThe mountain did the rest. A half-asleep friend saw the beginning.'
},
{ id: 'c39', t: 'The Wax Museum', y: '2009', where: 'Lonavala',
  brief: 'Night watchman Ganesh Pawar, 55, was found dead in the wax museum\'s Hall of Leaders. A wax figure had been knocked over.\nThe museum\'s most valuable piece, a gold-thread costume worth ₹60 lakh, was missing from its figure. The figure was still standing, now wearing a copy.',
  docs: [
    ['📄 Police report', 'Lonavala PS', ['Watchman hit with a heavy object around midnight.', 'Alarm system switched off at 11:52 pm with the correct code.', 'Costume copy made by a professional tailor.']],
    ['🗣️ Statement: Mrs. Sushila Rane (curator)', 'Recorded', ['Only three people know the alarm code: me, the owner, and the sculptor, Mr. Lele.', 'I was in Pune for a wedding. Here are the photos.']],
    ['🗣️ Statement: Mr. Vinay Lele (sculptor)', 'Recorded', ['I made every figure in this museum. I love them like children.', 'I was at home asleep all night.', 'The owner has been losing money. Insurance pays for theft.']],
    ['🧵 Tailor\'s workshop', 'Raided by police', ['Copy of the costume made to order, paid in cash.', '*Measurements on the order slip: exact measurements of the wax figure, including a 2 cm wax shoulder repair only the sculptor knew about.', 'Order collected by "a man with wax under his fingernails".']],
    ['💰 Owner\'s insurance', 'United Insurance', ['Costume insured for ₹60 lakh.', 'Owner made no claim; he is in hospital in Mumbai since last week.']]
  ],
  sus: ['Mrs. Sushila Rane | The curator, at a wedding. | 👩', 'Mr. Vinay Lele | The sculptor. | 👨‍🎨', 'The owner | In hospital, losing money. | 🧓'],
  cul: 1, why: ['To sell the costume to a private collector', 'Insurance money', 'Revenge on the owner for unpaid fees'], wa: 0,
  hint: 'Who knew the code? / The tailor needed measurements. / Who knew about the wax repair?',
  end: 'Mr. Lele had not been paid for two years. A collector in Dubai offered him sixty lakh for the costume he had once dressed his figure in.\nHe had a copy made, using measurements only the sculptor knew, switched off the alarm with the code, and was caught by the watchman with the costume in his arms.\nHe knew every inch of that figure. So did his tailor\'s order book.'
},
{ id: 'c40', t: 'The Taxi Driver', y: '1983', where: 'Bombay',
  brief: 'Taxi driver Iqbal Shaikh, 40, was found shot in his black-and-yellow Fiat on Marine Drive at 2 am. Wallet still in his pocket. Not a robbery.\nHis meter was still running. It tells a story, if you know how to read it.',
  docs: [
    ['📄 Police report', 'Colaba PS', ['Shot once from the back seat.', 'Meter showing a fare from Bandra: 22 km.', 'Time of death about 1:40 am.']],
    ['🗣️ Statement: Shabnam Shaikh (wife)', 'Recorded', ['Iqbal saw something last week. A hit-and-run at Bandra. He said the car was a white Mercedes.', 'He went to the police station to report the number plate. They told him to come back on Monday.']],
    ['🗣️ Statement: Mr. Dinesh Malhotra (businessman)', 'Recorded', ['I own a white Mercedes, so do a hundred people.', 'That night I was at a party at the Taj until 3 am.']],
    ['🚖 Taxi meter tape', 'Printed log', ['Fare started 1:12 am, Bandra Bandstand.', '*Fare started from the stand outside Dinesh Malhotra\'s bungalow, Carter Road.', 'Fare stopped 1:38 am at Marine Drive.']],
    ['🍸 Taj hotel', 'Party records', ['Mr. Malhotra arrived 10 pm.', 'Left at 12:50 am, returned at 2:20 am. "Said he went to fetch a gift."', 'Doorman: he came back by taxi, alone, a different one.']]
  ],
  sus: ['Shabnam Shaikh | His wife. | 👩', 'Dinesh Malhotra | Owner of a white Mercedes. | 🕴️', 'A robber | Marine Drive at night. | 🦹'],
  cul: 1, why: ['Iqbal could identify him as the hit-and-run driver', 'A quarrel over the fare', 'An old rivalry'], wa: 0,
  hint: 'Not a robbery. So why? / A meter records where the fare began. / The Taj party has a gap.',
  end: 'A week earlier, Dinesh Malhotra ran over a man at Bandra in his white Mercedes and drove away. A taxi driver saw his number plate.\nMalhotra left the Taj party, went home, took Iqbal\'s taxi from the stand outside his own house, and shot him on Marine Drive.\nThe meter started counting the moment he got in, and it started outside his gate.'
}
);
