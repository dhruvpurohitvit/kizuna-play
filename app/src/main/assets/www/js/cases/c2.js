/* The Case Files, 11 to 20. */
CASEFILES.case.push(
{ id: 'c11', t: 'The Lighthouse Keeper\'s Log', y: '1964', where: 'Kanyakumari',
  brief: 'Assistant keeper Daniel Pereira, 29, was found at the foot of the lighthouse stairs at dawn. The head keeper says Daniel fell while climbing to change the lamp.\nBut the lamp had been changed. And the log book has a page torn out.',
  docs: [
    ['📄 Police report', 'Kanyakumari PS', ['Death around 2 am. Injuries from a fall of about 12 metres.', 'Lamp mantle changed during the night; old mantle on the gallery floor.', 'Page 47 torn from the keeper\'s log. Page 48 shows faint pencil impressions.']],
    ['🗣️ Statement: Victor Lobo (head keeper)', 'Recorded 9 am', ['I changed the lamp myself at 1:30 and went straight to bed.', 'Daniel must have climbed up to check my work. He was like that.', 'I have kept this light for 22 years. Nobody knows these stairs like me.']],
    ['🗣️ Statement: Fr. Thomas (parish priest)', 'Recorded 11 am', ['Daniel came to me last Sunday. He said he had seen boats unloading at night under the lighthouse, with the lamp turned off.', 'He said he would write it all in the log, so it would be official.', 'He was afraid of someone. He would not say who.']],
    ['🔍 Page 48 rubbing', 'Pencil impressions', ['From page 47, pressed through:', '"1:10 am. Lamp put out by V.L. again. Boat without lights at the rocks.', '*Boxes carried up the cliff path. V.L. paid by the men. I am writing this so it is on record. D.P."']],
    ['🧾 Customs notice', 'Tuticorin Customs', ['Smuggled gold landed on the Kanyakumari coast, 1963 to 64.', 'Suspected signal: "the lighthouse goes dark for twenty minutes".']]
  ],
  sus: ['Fr. Thomas | The priest Daniel confided in. | ✝️', 'Victor Lobo | Head keeper for 22 years. | 🧓', 'The boatmen | Smugglers who used the dark coast. | 🚣'],
  cul: 1, why: ['A quarrel over pay', 'Daniel wrote down that he turned the light off for smugglers', 'Daniel wanted his job'], wa: 1,
  hint: 'A missing page leaves a ghost behind. / Read the pencil impressions on page 48. / Who does "V.L." stand for?',
  end: 'For a year, Victor Lobo had turned off the great light for twenty minutes at a time, so smugglers could land gold on the rocks below. Daniel saw it, and wrote it down.\nVictor tore out the page and pushed him on the stairs. But Daniel pressed hard with his pencil. The light keeper had kept a record of himself.'
},
{ id: 'c12', t: 'Murder in the Mango Orchard', y: '2003', where: 'Ratnagiri',
  brief: 'Alphonso season. Orchard owner Shankar Desai, 66, was found under his oldest tree, hit with a harvesting pole. The day before, he had told his three children he was leaving the orchard to the workers\' cooperative.\nAll three children say they were nowhere near the orchard.',
  docs: [
    ['📄 Police report', 'Ratnagiri PS', ['Death between 5 and 7 am.', 'Weapon: bamboo harvesting pole with a net, found in the canal.', 'Red laterite mud on the victim\'s shirt. Mud like this only on the hill path to the east gate.']],
    ['🗣️ Statement: Meera Desai (daughter)', 'Recorded noon', ['I was furious about the will. Who wouldn\'t be?', 'I was in Mumbai. I came on the afternoon bus when I heard.', 'Here is my bus ticket from Mumbai, 1 pm.']],
    ['🗣️ Statement: Sunil Desai (elder son)', 'Recorded 1 pm', ['I was at the packing shed by the main road from 5 am, loading trucks. The drivers saw me.', 'Father and I had not spoken in a year.', 'My brother Ajit wanted the orchard more than anyone.']],
    ['🗣️ Statement: Ajit Desai (younger son)', 'Recorded 2 pm', ['I was asleep at home until 8. Ask my wife.', 'I loved my father. I didn\'t care about the will.', '*I came the usual way when they called me, along the canal road. My shoes are always muddy, I work on a farm.']],
    ['👟 Shoe examination', 'Forensic note', ['Sunil: white dust from the packing shed. No red mud.', 'Ajit: grey canal clay on soles, and fresh red laterite mud in the treads under it.', 'Meera: city sandals, clean.']]
  ],
  sus: ['Meera Desai | Daughter, came from Mumbai. | 👩', 'Sunil Desai | Elder son, at the packing shed. | 👨', 'Ajit Desai | Younger son, says he was asleep. | 🧑'],
  cul: 2, why: ['He had been promised the orchard and was about to lose it', 'His father found out about a gambling debt', 'An accident while they argued over mangoes'], wa: 0,
  hint: 'The red mud only comes from one path. / Mud has layers, like a story. / He says he only walked the canal road. What\'s under the canal clay?',
  end: 'Ajit had worked the orchard beside his father all his life. He had been promised it. Then, overnight, it was going to strangers.\nAt dawn he walked the hill path to the east gate, the red-mud path, and found his father under the oldest tree.\nAfterwards he came "the usual way" along the canal. The canal clay covered the red mud. It didn\'t remove it.'
},
{ id: 'c13', t: 'The Poisoned Pen', y: '1972', where: 'Oxford',
  brief: 'Crime novelist Dame Agatha Pell (no relation), 68, died at her writing desk, a fountain pen in her hand. Her last chapter was unfinished.\nThe ink was poisoned. Three people had been in the study that day: her secretary, her editor, and her nephew. One of them refilled the pen.',
  docs: [
    ['📄 Coroner\'s note', 'Oxford Coroner', ['Cause: thallium poisoning, slowly absorbed; she licked the nib, a lifelong habit.', 'The ink bottle on the desk is clean. Only the pen is poisoned.', 'Pen last refilled the morning of her death.']],
    ['🗣️ Statement: Miss Rose Kemp (secretary)', 'Recorded', ['I fill her pen every morning at nine. I did so that morning, from the bottle on the desk.', 'Dame Agatha had just changed her will to leave the house to a cats\' home.', 'Her nephew Simon visited at noon. He borrowed the pen to sign her birthday card.']],
    ['🗣️ Statement: Simon Pell (nephew)', 'Recorded', ['I signed the card, yes. I gave the pen straight back.', 'The cats\' home? I laughed. I don\'t need her money.']],
    ['🗣️ Statement: Mr. Hugo Lyle (editor)', 'Recorded', ['I came at three to collect chapter 30. She was writing it in front of me.', 'Rose was terribly upset. Agatha had told her that morning that her novel would never be published. Rose had written it secretly for years.', 'Simon owes money everywhere in Oxford.']],
    ['📖 The unfinished chapter', 'Desk, page 212', ['The detective noticed that the killer had only ever touched the pen at nine o\'clock in the morning…', '*Written in the margin, in a shaky hand: "Rose refilled it from a different bottle today. Blue-black, not royal blue. Why?"', 'The ink on the page changes colour from royal blue to blue-black at line one.']]
  ],
  sus: ['Simon Pell | The nephew. Signed a card with the pen. | 🧑', 'Mr. Hugo Lyle | Her editor of thirty years. | 👨‍💼', 'Miss Rose Kemp | Her secretary. Fills the pen every day. | 👩‍💼'],
  cul: 2, why: ['To inherit the house', 'Her own secret novel was rejected by the woman she served', 'Agatha had discovered she was stealing'], wa: 1,
  hint: 'The bottle on the desk is clean. So where did the poisoned ink come from? / Look at the colour of the ink. / The victim was a crime writer. She noticed.',
  end: 'For eleven years Rose had written a novel in secret, in the evenings, in Dame Agatha\'s house. That morning, the great writer read three pages and told her it would never be published.\nAt nine, Rose filled the pen from her own bottle. Blue-black. Agatha licked the nib all day, as she always did.\nShe was a crime writer to the end. She noticed the ink had changed colour, and she wrote it in the margin.'
},
{ id: 'c14', t: 'The Diwali Fire', y: '2010', where: 'Delhi',
  brief: 'On Diwali night, a fire gutted the back room of Gupta Textiles in Chandni Chowk. In the ashes: the body of the shop\'s accountant, Mohan Lal, 52.\nEveryone said a stray rocket came through the window. The window was closed. And Mohan Lal was dead before the fire started.',
  docs: [
    ['📄 Fire officer\'s report', 'Delhi Fire Service', ['Fire began 9:40 pm in the back office. Kerosene used as accelerant.', 'Window closed and barred. No rocket debris inside.', 'Victim had no smoke in his lungs: dead before the fire.']],
    ['🗣️ Statement: Rakesh Gupta (owner)', 'Recorded', ['I locked the shop at 8 and went home for Lakshmi puja. My whole family was there.', 'Mohan Lal must have come back for something. A rocket, a spark… terrible luck.', 'The shop is insured, yes. Every shop is insured.']],
    ['🗣️ Statement: Pinky (owner\'s daughter)', 'Recorded', ['Papa did the puja with us at 8:30.', 'Then he said he had to go and check the shop. He was gone from about 9:15 to 10.', 'He came back smelling of smoke. He said it was firecrackers.']],
    ['📒 Mohan Lal\'s diary', 'Found at his home', ['Gupta ji keeps two sets of books. I have kept both for nine years.', '*"Told Gupta ji today I am going to the tax office after Diwali. He said: come to the shop on Diwali night, we will settle everything."', 'I am afraid, but it is the right thing.']],
    ['⛽ Kerosene receipt', 'Found in shop van', ['Ration shop, Daryaganj. 10 litres kerosene. 6:50 pm, Diwali.', 'Paid by: R. Gupta.']]
  ],
  sus: ['Rakesh Gupta | Owner of the shop. Insured. | 👨‍💼', 'A stray rocket | The official explanation. | 🎆', 'Sharma (rival shop) | Has wanted the corner shop for years. | 👨'],
  cul: 0, why: ['The insurance money', 'Mohan Lal was about to tell the tax office about the second set of books', 'A fight over a festival bonus'], wa: 1,
  hint: 'Who told Mohan Lal to come to the shop that night? / Read the accountant\'s diary. / The kerosene was bought before the puja.',
  end: 'For nine years Mohan Lal had kept two sets of books, one for the tax office and one for the truth. He finally decided to be honest.\nRakesh Gupta asked him to come to the shop on Diwali night "to settle everything". He bought the kerosene on his way to the puja.\nOn the brightest night of the year he hoped one more fire would go unnoticed. Mohan Lal had written it all down, the way accountants do.'
},
{ id: 'c15', t: 'The Photograph on the Pier', y: '1984', where: 'Brighton',
  brief: 'Holiday photographer Alf Doyle, 61, was found under Brighton\'s West Pier with a camera strap round his neck. His last roll of film was missing from the camera.\nThe police found a second roll in his coat pocket, undeveloped. Develop it, and you might see who he photographed last.',
  docs: [
    ['📄 Police report', 'Sussex Police', ['Body found 7 am. Death around 11 pm previous night.', 'Strangled with his own camera strap.', 'Camera opened, film taken. Spare roll in inner pocket, exposed, undeveloped.']],
    ['🗣️ Statement: Mrs. Joan Doyle (wife)', 'Recorded', ['Alf took pictures of tourists on the pier and sold them the next day.', 'Last week he came home white as a sheet. He said he had photographed "something he shouldn\'t have".', 'He was going to take it to the newspapers.']],
    ['🗣️ Statement: Councillor Bryce', 'Recorded', ['I knew Mr. Doyle slightly. Everyone did.', 'I was at the Grand Hotel dinner all evening, from 8 until well after midnight.', 'I can\'t imagine what he could have photographed. Seagulls, I suppose.']],
    ['🎞️ Developed spare roll', 'Police darkroom', ['Frames 1 to 20: families, ice creams, a dog in sunglasses.', 'Frame 21: Councillor Bryce on the pier, handing an envelope to a builder from Harmon Construction. Dated the week before.', '*Frame 24, the last: the Councillor on the pier at night, coat collar up. The pier clock behind him reads 10:55.']],
    ['🗣️ Statement: Grand Hotel head waiter', 'Recorded', ['Councillor Bryce left the table at 10:30, said he needed air.', 'He returned at 11:20 with wet shoes and sand on his trousers.']]
  ],
  sus: ['A pickpocket | The pier had a gang of them that summer. | 🧢', 'Mrs. Joan Doyle | The wife. | 👵', 'Councillor Bryce | Local councillor with a dinner alibi. | 🎩'],
  cul: 2, why: ['A robbery gone wrong', 'Alf had photographed him taking a bribe', 'A jealous husband'], wa: 1,
  hint: 'He photographed "something he shouldn\'t have". / The spare roll was developed. / The last frame has a clock in it.',
  end: 'Alf Doyle had accidentally photographed Councillor Bryce taking an envelope from a builder. A pier redevelopment, a lot of money, and a careful man\'s career.\nBryce slipped away from his dinner, met Alf under the pier, took the film from the camera and the strap from his neck.\nHe didn\'t know photographers always carry a spare roll. Alf\'s last picture had the pier clock in it.'
},
{ id: 'c16', t: 'The Hill Station School', y: '1991', where: 'Ooty',
  brief: 'The headmaster of St. Columba\'s Boarding School, Mr. Desmond Frye, 59, was found dead in the chapel bell tower on the morning of Founders\' Day.\nThe bell rope had been cut. The chapel was locked all night. Two hundred boys asleep, five teachers awake.',
  docs: [
    ['📄 Police report', 'Ooty PS', ['Fall from the bell tower platform, around midnight.', 'Bell rope cut with a pocket knife. Clean cut.', 'Chapel key: one held by the headmaster, one by the chaplain, one by the bursar.']],
    ['🗣️ Statement: Rev. Paul Mathai (chaplain)', 'Recorded', ['My key never leaves my belt. I was asleep by ten.', 'The headmaster was going to announce something at Founders\' Day. He wouldn\'t say what.']],
    ['🗣️ Statement: Mr. Noel Gomes (bursar)', 'Recorded', ['I keep my key in the office safe. It was there in the morning.', 'I was doing the Founders\' Day accounts until 1 am. Alone, yes.', 'The headmaster and I were the best of friends.']],
    ['📑 Headmaster\'s speech', 'Found in his desk', ['"Founders\' Day 1991. Before we celebrate, a hard truth.', '*Over five years, more than thirty lakh rupees of donations have disappeared from the school accounts. I know who signed for them, and I have told the police."', 'He had not yet told the police.']],
    ['🔐 Office safe log', 'Mechanical counter', ['Safe opened: 11:42 pm. Closed: 12:31 am.', 'Only the bursar knows the combination.']]
  ],
  sus: ['Rev. Paul Mathai | Chaplain with a key on his belt. | ✝️', 'Mr. Noel Gomes | Bursar, keeps the accounts and a key in the safe. | 👨‍💼', 'A senior boy | Expelled last week. | 👦'],
  cul: 1, why: ['The headmaster was going to expose the missing donations', 'Revenge for an expulsion', 'A quarrel about a new chapel organ'], wa: 0,
  hint: 'Three keys. Where was each one that night? / Read the speech. / The safe has a counter.',
  end: 'Thirty lakh rupees of donations had gone into the bursar\'s pocket over five years. On Founders\' Day the headmaster was going to say so, in front of everyone.\nAt 11:42 the bursar took his chapel key from the safe and asked the headmaster to come and see "a problem with the bell". At 12:31 the key was back in the safe.\nThe safe has no memory of who opened it. It does count.'
},
{ id: 'c17', t: 'Death of a Food Critic', y: '2016', where: 'New York',
  brief: 'Food critic Lionel Marsh, 57, could close a restaurant with one review. On Friday he collapsed at table 7 at Saffron & Smoke, a new Indian restaurant in Brooklyn.\nHe had a severe peanut allergy. The kitchen swears there was no peanut in anything he ordered.',
  docs: [
    ['📄 Medical examiner', 'NYC OCME', ['Anaphylaxis. Peanut protein found in the mint chutney only.', 'The chutney recipe contains no peanuts.', 'Victim\'s epinephrine pen missing from his jacket.']],
    ['🗣️ Statement: Chef Anjali Rao (owner)', 'Recorded', ['Lionel had my allergy list a week in advance. I made a separate chutney for him.', 'His review of my last restaurant shut it down. I\'m not stupid enough to kill him in my own dining room.']],
    ['🗣️ Statement: Marco (waiter)', 'Recorded', ['I carried table 7\'s plate from the pass. Only chef touched it in the kitchen.', 'At the table his guest, Mr. Pryce, pushed the chutney bowl closer to him, then held his jacket while he went to wash his hands.', 'Mr. Pryce is opening a restaurant on the same street next month.']],
    ['🗣️ Statement: Gavin Pryce (guest)', 'Recorded', ['Lionel was a dear friend. I brought him here as a favour to the chef.', 'I never touched his food. I never touched his jacket.']],
    ['🧾 Bar receipt and CCTV', 'Saffron & Smoke', ['Table 7: chutney delivered 8:41 pm.', '*Camera 3, 8:44 pm: Pryce takes a small packet from his pocket and tips it over the chutney, then lifts the epinephrine pen from the jacket on the chair.', 'Packet later found in the bathroom bin: "Roasted peanut powder".']]
  ],
  sus: ['Chef Anjali Rao | Owner. Her last restaurant was ruined by his review. | 👩‍🍳', 'Marco | The waiter who carried the plate. | 🤵', 'Gavin Pryce | Dinner guest and rival restaurateur. | 🕴️'],
  cul: 2, why: ['To ruin the new restaurant and take its customers', 'Revenge for a bad review', 'He was in love with the chef'], wa: 0,
  hint: 'Who touched the jacket? / The restaurant has cameras. / 8:44 pm.',
  end: 'Gavin Pryce was opening on the same street next month. A critic dying of a peanut allergy in Saffron & Smoke would close it for good, and nobody would ever review it again.\nHe brought the peanut powder in his pocket and took the epinephrine pen from the jacket he so kindly held.\nThe chef was the obvious suspect. That was the whole point.'
},
{ id: 'c18', t: 'The Temple Bell', y: '1998', where: 'Madurai',
  brief: 'Every dawn, the temple\'s old priest, Venkatesh Sastri, 74, rang the great bell. On the morning of the festival, the bell did not ring. He was found in the inner courtyard, dead.\nThe temple\'s gold crown, used once a year for the festival, had been replaced with a gilded copy.',
  docs: [
    ['📄 Police report', 'Madurai PS', ['Death about 4:30 am. Blow to the head.', 'The festival crown in the strongroom is a copy: brass with gold leaf.', 'Strongroom opened with the real key; no damage.']],
    ['🗣️ Statement: Raghavan (temple trustee)', 'Recorded', ['I hold the strongroom key. I gave it to the priest at 4 am as always.', 'I went home and came back at 6 when there was no bell.', 'The young assistant priest, Kannan, has been seen with a goldsmith.']],
    ['🗣️ Statement: Kannan (assistant priest)', 'Recorded', ['Yes, I visited a goldsmith. My sister is getting married. I bought one bangle.', 'I sleep at the temple. At 4:15 I heard two voices in the courtyard: Sastri sir and Raghavan sir, arguing.']],
    ['🔨 Goldsmith\'s order book', 'South Masi Street', ['Kannan: one bangle, 8 grams. Paid.', '*Mr. Raghavan: "Exact copy of a temple crown, brass, gold leaf, from photographs. Urgent, before the festival." Paid in advance.', 'Collected two days before the festival.']],
    ['📸 Festival photo, 1997', 'Temple office', ['Crown on the deity: five emeralds and a ruby in the centre.', 'The crown in the strongroom now has green glass and red glass.']]
  ],
  sus: ['Kannan | Assistant priest who visited a goldsmith. | 🧑', 'Raghavan | Temple trustee with the key. | 👨‍🦳', 'A thief from outside | The gate was unlocked. | 🥷'],
  cul: 1, why: ['To sell the real crown; the priest noticed the copy', 'Jealousy over who would lead the festival', 'An old family feud'], wa: 0,
  hint: 'Two people visited the goldsmith. What did each one order? / Who held the key? / Read the order book carefully.',
  end: 'The trustee had already sold the real crown to a collector. He had a perfect copy made from last year\'s photographs and swapped it before dawn.\nBut the old priest had dressed the deity in that crown for fifty years. He held it once and knew.\nThe goldsmith did very good work. He also kept very good records.'
},
{ id: 'c19', t: 'Overboard', y: '2013', where: 'Arabian Sea',
  brief: 'A luxury cruise from Dubai to Kochi. On the third night, wealthy widow Mrs. Farida Khan, 70, went overboard from deck 9.\nThe captain called it an accident: an old woman, a rough sea, a low rail. Her granddaughter says Mrs. Khan was terrified of heights and never went on deck after dark.',
  docs: [
    ['📄 Ship security report', 'MV Silver Pearl', ['Fall reported 1:05 am by a passenger who heard a cry.', 'Deck 9 rail: 1.1 metres. An accidental fall is very unlikely.', 'Victim\'s cabin, 914: door left open. Jewellery box empty.']],
    ['🗣️ Statement: Zoya Khan (granddaughter)', 'Recorded', ['Nani never went on deck at night. Never.', 'Her new "companion", Mr. Rizvi, had been helping her with money. She was going to change her will to include him.', 'I was in the spa until midnight, then in my cabin.']],
    ['🗣️ Statement: Imran Rizvi (companion)', 'Recorded', ['I adored Farida. She asked me to walk her on deck for air at 12:45.', 'I went to get her shawl. When I came back, she was gone. I ran to my cabin to call for help.', 'The will? I didn\'t know anything about a will.']],
    ['🔑 Cabin key card log', 'Ship system', ['Cabin 914 (Mrs. Khan): opened 12:31 am with key card "RIZVI-C".', 'Cabin 921 (Mr. Rizvi): opened 12:58 am.', '*No key card opened cabin 914 between 12:31 and 1:05. Mrs. Khan\'s own card was used at 12:50 to open the deck 9 door, which is three floors up and needs a card.']],
    ['📝 Lawyer\'s email', 'Printed from victim\'s tablet', ['Dear Mrs. Khan, as you requested on Monday, we have REMOVED Mr. Rizvi from the draft will.', 'You expressed concern that he had taken money from your account without permission.']]
  ],
  sus: ['Imran Rizvi | Her new "companion". | 🧔', 'Zoya Khan | The granddaughter and main heir. | 👩', 'A crew member | Had access to every cabin. | 👷'],
  cul: 0, why: ['She had cut him out of the will and found the stolen money', 'Jealousy of the granddaughter', 'He wanted her jewellery to pay a debt'], wa: 0,
  hint: 'Was he really getting a shawl? / Doors on a ship keep a log. / Whose card opened the deck door, and who had it?',
  end: 'Mrs. Khan had found out that Imran Rizvi was stealing from her, and she had quietly cut him out of her will on Monday. He found the lawyer\'s email.\nHe took her card from her cabin, led her up to deck 9 "for air", and came back alone.\nShe never went on deck at night. Her granddaughter was right, and the ship\'s doors remembered.'
},
{ id: 'c20', t: 'The Last Broadcast', y: '1977', where: 'Bangalore',
  brief: 'Radio host Vasant Rao, 50, the voice of "Midnight Melodies", was found dead in studio B. The show was still on air: a long song was playing.\nAt 12:30 am, listeners heard him say "and now, a special song for someone special". Then he was never heard again.',
  docs: [
    ['📄 Police report', 'Bangalore PS', ['Death between 12:20 and 12:40 am. Strangled.', 'Studio door locked with a code. Only staff know the code.', 'Tape machine still running when police arrived at 1:15.']],
    ['🗣️ Statement: Usha Nair (producer)', 'Recorded', ['I was in the control room all night. I saw no one go in.', 'At 12:30 he did his link, then played the song, a seven-minute track.', 'Vasant was going to be replaced next month. By Sunil, his assistant.']],
    ['🗣️ Statement: Sunil Kumar (assistant)', 'Recorded', ['I was in the canteen from 12 to 1. The tea boy saw me.', 'Vasant was my mentor. I didn\'t want his job. Not like this.']],
    ['📼 Studio tape', 'Reel 3', ['12:00 to 12:20: live, Vasant\'s voice.', '*12:30 link: "And now, a special song for someone special." The same words, same breath and same cough are on the reel from the 3rd of March. A pre-recorded link was played.', 'The tape was started from the control room panel.']],
    ['🍵 Canteen tea boy', 'Statement', ['Sunil sir was here from midnight, yes, drinking tea.', 'Madam Usha came at 12:45 asking for water, hands shaking.']]
  ],
  sus: ['Sunil Kumar | Assistant, about to take over the show. | 🧑', 'Usha Nair | Producer, in the control room. | 👩', 'A fan | Wrote him letters every week. | ✉️'],
  cul: 1, why: ['She was going to be fired with him', 'A long, secret affair that ended badly', 'To give the job to Sunil'], wa: 1,
  hint: 'He spoke at 12:30… or did he? / Listen to the tape. / Who controls the tape from the control room?',
  end: 'Vasant and Usha had been together, secretly, for nine years. That week he ended it and went back to his wife.\nAt 12:20 she went into the studio, and when she came back to the control room she played an old recorded link from March to make the world believe he was still alive at 12:30.\nIt was a good alibi. But a man can\'t cough the same cough twice.'
}
);
