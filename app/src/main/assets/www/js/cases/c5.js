/* The Case Files, 41 to 50. The last three are one story. */
CASEFILES.case.push(
{ id: 'c41', t: 'The Saree Shop Fire Escape', y: '2007', where: 'Varanasi',
  brief: 'Silk weaver and shop owner Lakshmi Devi, 64, was found dead at the bottom of the iron fire escape behind her saree shop. Her famous gold-thread Banarasi sarees, each one a year of work, were gone from the safe.\nThe fire escape door can only be opened from inside.',
  docs: [
    ['📄 Police report', 'Varanasi PS', ['Fall from the second floor, about 10 pm.', 'Safe opened with the combination. Eleven sarees missing, worth ₹30 lakh.', 'Fire escape door opens only from inside.']],
    ['🗣️ Statement: Anil (nephew, shop manager)', 'Recorded', ['I locked the front at 8 and went to the ghats for the aarti.', 'Aunty kept the safe combination to herself. Even I didn\'t know it.', 'Her weaver, Bablu, was angry about his wages.']],
    ['🗣️ Statement: Bablu (weaver)', 'Recorded', ['Yes, I was angry. She paid me late. But she taught me everything.', 'I was weaving at home all night. My children were awake with me.']],
    ['🧾 Courier slip', 'Speed Courier, Godowlia', ['Parcel: "11 sarees, gift". Sent to: a boutique in Delhi.', '*Booked 10:40 pm by: Anil Kumar. Phone number: Anil\'s.', 'Value declared: ₹500.']],
    ['📓 Aunty\'s notebook', 'Found under the counter', ['Safe combination written on the inside cover, in case she forgot.', 'Note: "Anil has been looking at my notebook. Must hide it."']]
  ],
  sus: ['Bablu | Her weaver, owed wages. | 🧵', 'Anil | Nephew and shop manager. | 🧑', 'A burglar | Came up the fire escape? | 🥷'],
  cul: 1, why: ['To steal and sell the sarees', 'Anger about wages', 'She was going to sell the shop'], wa: 0,
  hint: 'The fire escape opens only from inside. / The combination was in her notebook. / Where did the sarees go?',
  end: 'Anil had found the safe combination in his aunt\'s notebook. A boutique in Delhi had promised him thirty lakh for eleven sarees.\nHe came back after the aarti, opened the safe, and was caught by his aunt. He pushed her from the fire escape and opened the door to fake a break-in.\nThen, at 10:40 pm, he posted the sarees, and gave the courier his own phone number.'
},
{ id: 'c42', t: 'The Zoo Keeper', y: '2014', where: 'Singapore',
  brief: 'Night keeper Lim Wei, 45, was found dead in the reptile house. Bitten by a king cobra. An accident, said the zoo.\nBut the cobra\'s enclosure was locked, and the snake was found in the keeper\'s locker room, far from its glass.',
  docs: [
    ['📄 Medical report', 'Singapore', ['Cobra bite to the hand. Death within 30 minutes.', 'Bite marks on the right hand, though Lim was found holding a snake hook in his right hand.']],
    ['🗣️ Statement: Dr. Tan (head of reptiles)', 'Recorded', ['Lim had reported that rare turtles were being stolen and sold abroad.', 'I was at home asleep. I don\'t have night access.']],
    ['🗣️ Statement: Marcus Goh (assistant keeper)', 'Recorded', ['I finished at 8 and went home.', 'Lim was careless with snakes. Everyone knew.']],
    ['🔐 Door access log', 'Reptile house', ['8:02 pm: card M.GOH exits.', '*10:47 pm: card M.GOH enters the back service door. 11:20 pm exits.', '11:30 pm: alarm, keeper down.']],
    ['🐢 Export papers', 'Found in Marcus Goh\'s car', ['Shipping box labelled "aquarium plants" to Hong Kong.', 'Inside: 12 endangered radiated tortoises.']]
  ],
  sus: ['Dr. Tan | Head of reptiles. | 👨‍🔬', 'Marcus Goh | Assistant keeper. | 🧑', 'A visitor | Hid after closing? | 👀'],
  cul: 1, why: ['Lim had reported the stolen turtles', 'Jealousy over a promotion', 'An argument about a mistake'], wa: 0,
  hint: 'Snakes don\'t open locked glass. / Who went home at 8, and did they stay home? / Read the access log.',
  end: 'Marcus Goh had been smuggling endangered tortoises to Hong Kong. Lim reported it. An inquiry was coming.\nAt 10:47 Marcus let himself in by the back door, took the cobra in a bag, and released it into the locker room where Lim changed every night.\nHe said he went home at 8. His own card said 10:47.'
},
{ id: 'c43', t: 'The Wedding Photographer', y: '2020', where: 'Udaipur',
  brief: 'A palace wedding by the lake. The morning after, wedding photographer Sameer Joshi, 29, was found drowned at the palace jetty. His camera\'s memory card was missing.\nHe had taken eight thousand photos. Something in one of them was worth killing for.',
  docs: [
    ['📄 Police report', 'Udaipur PS', ['Drowning, about 1 am. Bruise on the temple.', 'Memory card missing. Backup card found in his bag.']],
    ['🗣️ Statement: Ankit (second photographer)', 'Recorded', ['Sameer always shot on two cards at once. Copy on the second card.', 'At midnight he said, "I got something during the pheras. I need to show the groom\'s father."']],
    ['🗣️ Statement: Mr. Harish Oberoi (groom\'s father)', 'Recorded', ['I never spoke to the photographer. I went to bed at 11.', 'He was a nobody. Why would I talk to him?']],
    ['📸 Backup card, frame 6,104', 'During the pheras, 10:20 pm', ['Background, behind the mandap: the bride\'s uncle, Mr. Bhandari, takes a thick envelope from the groom\'s father.', '*Frame 6,105: Mr. Bhandari counts the cash. Frame 6,106: he looks straight at the camera.']],
    ['🛥️ Jetty boat log', 'Palace staff', ['12:50 am: Mr. Bhandari asks for the small boat "to look at the lake".', '1:15 am: boat returned, Mr. Bhandari\'s kurta wet to the elbow.']]
  ],
  sus: ['Mr. Harish Oberoi | Groom\'s father. | 👨‍🦳', 'Mr. Bhandari | Bride\'s uncle. | 🧔', 'Ankit | Second photographer. | 📷'],
  cul: 1, why: ['The photo proved he took a bribe to arrange the marriage', 'He wanted the wedding photos for himself', 'A quarrel about the photographer\'s fee'], wa: 0,
  hint: 'Photographers shoot on two cards. / Who is in the background of frame 6,104? / Who looked straight at the camera?',
  end: 'The groom\'s family had paid the bride\'s uncle to arrange the marriage, behind her parents\' backs. In the middle of the pheras, the photographer caught the envelope changing hands.\nMr. Bhandari saw the camera turn towards him. At 1 am he took the boat to the jetty where Sameer sat looking at his photos.\nHe threw the memory card into the lake. He didn\'t know about the second one.'
},
{ id: 'c44', t: 'Murder on the Ghat Road', y: '1986', where: 'Munnar',
  brief: 'A bus on the winding ghat road from Munnar stopped for tea at a hairpin bend. When it moved on, passenger Kurian Thomas, 50, a cardamom auctioneer, was not on it. He was found at the bottom of the slope.\nTwenty-eight passengers. Fifteen minutes of tea. One push.',
  docs: [
    ['📄 Police report', 'Devikulam PS', ['Fall of 40 metres. Bruising on the chest: pushed, not slipped.', 'Victim carried auction cash: ₹2 lakh. Found on him, untouched.']],
    ['🗣️ Statement: Conductor', 'Recorded', ['Tea stop 4:10 to 4:25. I counted 28 back on. I must have counted wrong.', 'Mr. Thomas sat with another auctioneer, Mr. Varghese. They argued about a cardamom lot.']],
    ['🗣️ Statement: Mr. Varghese (auctioneer)', 'Recorded', ['Kurian accused me of rigging the bids. Nonsense.', 'At the tea stop I was in the tea shop the whole time.']],
    ['🍵 Tea shop owner', 'Recorded', ['*Mr. Varghese bought two teas at 4:11. He took them outside to the edge, to the railing, where Kurian was standing.', 'He came back with one cup at 4:20, his hands shaking. The other cup was on the railing, full.']],
    ['📑 Auction records', 'Spices Board', ['Bids on lot 77 placed under three false names.', 'All three names registered from Mr. Varghese\'s office address.']]
  ],
  sus: ['The conductor | Counted the passengers. | 🎫', 'Mr. Varghese | Rival auctioneer. | 👨', 'A thief | The road is lonely. | 🦹'],
  cul: 1, why: ['Kurian was going to expose his rigged bids', 'To steal the ₹2 lakh', 'An old family feud'], wa: 0,
  hint: 'The cash was untouched. Not a thief. / Who was really "in the tea shop"? / Ask the tea shop owner.',
  end: 'Varghese had been rigging cardamom auctions with false names for years. Kurian found out and said he would tell the Spices Board in Kochi.\nAt the tea stop, Varghese carried two cups to the railing, a friendly gesture, and came back with one.\nThe tea shop owner noticed. Tea shop owners always know who paid for two.'
},
{ id: 'c45', t: 'The School Reunion', y: '2016', where: 'Dehradun',
  brief: 'Twenty-five years after they left school, eleven old classmates met for a reunion dinner. During the slideshow of old photos, lawyer Aman Sethi, 42, slumped over his plate.\nThe lights were off for nine minutes. Everyone was watching the screen. Nearly everyone.',
  docs: [
    ['📄 Post-mortem', 'Dehradun', ['Poison: aconite in his dessert glass.', 'Dessert glasses served before the slideshow. Glasses had name cards.']],
    ['🗣️ Statement: Neha (organiser)', 'Recorded', ['I made the name cards. Aman sat between Rahul and Pooja.', 'Rahul and Aman fought at school. Aman got Rahul expelled in class 12 for something Aman did.']],
    ['🗣️ Statement: Rahul Batra', 'Recorded', ['Yes, he got me expelled. My whole life changed. Twenty-five years ago.', 'I forgave him. I came to tell him that.', 'During the slideshow I was at the projector, changing slides. Ask anyone.']],
    ['🗣️ Statement: Pooja Iyer', 'Recorded', ['*Rahul was at the projector for the first five minutes. Then the slides started changing by themselves, on a timer, and I felt someone lean across me in the dark. He smelled of the projector, hot dust.']],
    ['🌿 Rahul\'s garden', 'Police search', ['Monkshood (aconite) plants in his greenhouse.', 'Labelled: "Do not touch. Poisonous."']]
  ],
  sus: ['Neha | The organiser. | 👩', 'Rahul Batra | Expelled because of Aman 25 years ago. | 🧑', 'Pooja Iyer | Sat next to Aman. | 👩‍💼'],
  cul: 1, why: ['Revenge for being expelled for something Aman did', 'A business deal gone wrong', 'Jealousy over Pooja'], wa: 0,
  hint: 'Who says they were at the projector all the time? / Slides can change by themselves. / Pooja felt something in the dark.',
  end: 'At seventeen, Rahul was expelled for something Aman did. His father never forgave him. His life went another way.\nAt the reunion he set the slides on a timer, crossed the dark room to Aman\'s glass, and came back to the projector before the lights came on.\nHe said he had come to forgive. He brought monkshood from his greenhouse.'
},
{ id: 'c46', t: 'The Cruise Magician', y: '2011', where: 'Mediterranean',
  brief: 'On a cruise ship, magician The Great Zoltan (real name Peter Novak, 52) did his famous "vanishing box" trick every night. On Thursday, his assistant climbed out of the box as always. Zoltan didn\'t come back on stage.\nHe was found inside the box\'s secret compartment, stabbed. The trick only works with two people who know the secret.',
  docs: [
    ['📄 Ship\'s doctor', 'MS Aurora', ['Stab wound, during the show, about 9:20 pm.', 'The secret compartment can only be opened from the stage trapdoor.']],
    ['🗣️ Statement: Elena (assistant)', 'Recorded', ['I climb in, he closes the box, I go down through the trapdoor, he takes my place. Then I climb out.', 'That night I went down, he climbed in above me, I came back up as usual. I never saw him again.', 'Peter was going to replace me with a younger assistant.']],
    ['🗣️ Statement: Ivan (stage manager)', 'Recorded', ['I work the trapdoor from below. I only open it on Elena\'s knock.', '*That night she knocked twice instead of three times. The trapdoor opened late, and she came down with her gloves off.']],
    ['🧤 Costume room', 'Search', ['Elena\'s white gloves, washed, still damp at 11 pm.', 'A thin stage knife missing from the props table.']],
    ['📝 New contract', 'Peter\'s cabin', ['Assistant from next season: Sofia M., age 22.', 'Elena\'s contract: terminated at the end of this cruise.']]
  ],
  sus: ['Ivan | Stage manager under the trapdoor. | 👨‍🔧', 'Elena | His assistant of 15 years. | 💃', 'A passenger | Saw every show. | 🧳'],
  cul: 1, why: ['He was replacing her with a younger assistant', 'To steal the trick', 'A debt to the stage manager'], wa: 0,
  hint: 'Only two people know the secret. / What was different about the knock? / Why wash gloves in the middle of a cruise?',
  end: 'After fifteen years, Peter was replacing Elena with a 22-year-old. He told her by contract, on a ship, in the middle of a cruise.\nInside the box, in the dark, for the few seconds when they changed places, she used a knife from the props table. Then she climbed out, smiling, and took her bow.\nThe stage manager noticed she knocked twice. In fifteen years, she had always knocked three times.'
},
{ id: 'c47', t: 'The Inheritance Game', y: '2022', where: 'Kodaikanal',
  brief: 'Millionaire puzzle-lover Edward Pinto, 80, invited his four heirs to his estate for one last game: "Solve my riddle, and the house is yours." On the second night he was found dead in his maze.\nThe riddle was never solved. Until now.',
  docs: [
    ['📄 Police report', 'Kodaikanal PS', ['Struck with a garden mallet inside the maze centre, about 11 pm.', 'Victim\'s hand clutched a torn card: "THE ANSWER IS".']],
    ['📜 The riddle', 'Given to each heir', ['"I have keys but open no locks. I have space but no room. You can enter, but you cannot go outside."', 'Answer: a keyboard. The will is hidden in the old typewriter.']],
    ['🗣️ Statement: Celine (granddaughter)', 'Recorded', ['I solved it at dinner. A keyboard! I told Grandpa quietly. He smiled.', 'I was in bed by ten.']],
    ['🗣️ Statement: Felix (nephew)', 'Recorded', ['I never solved it. Puzzles bore me.', 'I went for a walk at 10:30, near the maze. I heard Celine laughing.', 'I have debts, yes. Everyone knows that.']],
    ['⌨️ The typewriter', 'Study', ['The old typewriter case was forced open. The will was gone.', '*Fingerprints on the typewriter keys: Felix\'s. Felix told police he "never solved it, puzzles bore me".', 'Will later found torn in Felix\'s fireplace; it left the house to Celine.']]
  ],
  sus: ['Celine | Granddaughter. Solved the riddle at dinner. | 👩', 'Felix | Nephew with debts. | 🧑', 'Mrs. Pinto\'s sister | An old woman with a grudge. | 👵'],
  cul: 1, why: ['The will left everything to Celine; he wanted it destroyed', 'He lost the game in anger', 'He was protecting Celine'], wa: 0,
  hint: 'Who says they never solved it? / Where was the will hidden? / Whose fingerprints are on the keys?',
  end: 'Felix overheard Celine whisper the answer at dinner. He found the will in the typewriter, and read that the house went to her.\nThe old man caught him in the maze with the will in his pocket. Felix used a garden mallet.\nPuzzles bored him, he said. But he was the only one whose prints were on the answer.'
},
{ id: 'c48', t: 'The Whispering Gallery (Part 1)', y: '2024', where: 'Bijapur',
  brief: 'Gol Gumbaz, the tomb with the famous whispering gallery, where a whisper on one side can be heard on the other, 37 metres away. At closing time, tour guide Arif Khan, 38, was found dead on the gallery floor.\nThis case will take three files. Read everything. Something here is bigger than one murder.',
  docs: [
    ['📄 Police report', 'Vijayapura PS', ['Death 5:50 pm, just before closing. Pushed against the parapet; head injury.', 'In Arif\'s pocket: a page of numbers, "14-3-22-9", and a museum key that doesn\'t belong to Gol Gumbaz.']],
    ['🗣️ Statement: Guard Sayyed', 'Recorded', ['The last tour group left at 5:40. Only Arif and one tourist were left in the gallery.', 'The tourist was a woman in a red dupatta, with a camera. She left at 5:55, walking fast.']],
    ['🗣️ Statement: Nasreen (Arif\'s sister)', 'Recorded', ['Arif said he had found something "that could put a museum director in prison".', 'He said he would whisper it to the right person in the gallery, where nobody could record it.']],
    ['📸 Tourist\'s camera', 'Found in a bin outside', ['Red dupatta woman identified: journalist Farah Siddiqui, who had come to meet Arif.', '*Last video, 5:49 pm: Arif whispering across the gallery: "…the director, Mr. Rao, is selling the museum\'s pieces…" then a man\'s shadow behind him, and the camera falls.', 'Farah is missing.']],
    ['🔑 Museum key', 'Tag', ['"Archaeological Museum, Store Room B."', 'Director: Mr. K. Rao.']]
  ],
  sus: ['Farah Siddiqui | Journalist in the red dupatta. Missing. | 🧕', 'Mr. K. Rao | Museum director. | 👨‍💼', 'Guard Sayyed | The only guard on duty. | 💂'],
  cul: 1, why: ['Arif was about to expose him for selling museum treasures', 'He wanted the guide\'s job for his son', 'An argument about tourists'], wa: 0,
  hint: 'Whispers carry 37 metres. So does a camera\'s microphone. / Watch the last video. / Whose name did Arif whisper?',
  end: 'Arif Khan whispered one name across the gallery: Rao. The museum director heard it too. He had followed Arif up the stairs.\nThe camera fell. Farah ran, and threw it away so it would not be found on her. But she is missing.\nThe director has been arrested. He is not talking. File 49 begins with the numbers in Arif\'s pocket: 14-3-22-9.'
},
{ id: 'c49', t: 'Store Room B (Part 2)', y: '2024', where: 'Bijapur',
  brief: 'Mr. Rao is in a cell and says nothing. Journalist Farah Siddiqui is still missing. And Arif\'s numbers, 14-3-22-9, are not a phone number.\nTonight the two of you open Store Room B at the Archaeological Museum.',
  docs: [
    ['📦 Store Room B inventory', 'Museum ledger', ['Shelf 14, box 3: Chalukya bronze, "sent for cleaning".', 'Shelf 22, box 9: Adil Shahi manuscript, "sent for cleaning".', 'Nothing has ever come back from "cleaning". 61 objects in five years.']],
    ['🗣️ Statement: Mrs. Lata Rao (director\'s wife)', 'Recorded', ['My husband is innocent. He was framed.', 'I was at home all evening on the day of the murder.', 'Farah? I have never heard of her.']],
    ['🧾 Shipping company', 'Bijapur', ['"Handicrafts" crates sent to Dubai: 61 in five years.', 'Paid by: L. Rao.', 'Last crate booked yesterday, while her husband was in custody.']],
    ['📱 Farah\'s last message', 'To her editor', ['"I have the proof. Store Room B. The director is only half of it.', '*The wife signs for everything. If I disappear, look at the farmhouse on the Solapur road. It\'s in her name."', 'Sent 6:12 pm, the evening of the murder.']],
    ['🗝️ Store room log', 'Night guard', ['Store Room B opened: the night of the murder, 9 pm. Signature: "L. Rao, on behalf of the director."']]
  ],
  sus: ['Mr. K. Rao | The director, in custody. | 👨‍💼', 'Mrs. Lata Rao | The director\'s wife. | 👩‍🦳', 'The shipping agent | Sent the crates. | 🚚'],
  qw: 'Who is running the smuggling now, and holding Farah?', qy: 'Where is Farah?',
  cul: 1, why: ['In the museum store room', 'At the farmhouse on the Solapur road, in the wife\'s name', 'On a ship to Dubai'], wa: 1,
  hint: 'Someone is still sending crates while the director is in a cell. / Who signs for everything? / Farah told her editor where to look.',
  end: 'Mrs. Lata Rao signed every shipping slip and opened Store Room B herself the night of the murder. Her husband was the face. She was the business.\nAt dawn, police broke the lock on a farmhouse on the Solapur road. Farah Siddiqui was inside, alive, tied to a chair, furious, with her notebook still in her sock.\nOne question is left. Who actually pushed Arif? The director was downstairs at 5:49. File 50.'
},
{ id: 'c50', t: 'The Last Whisper (Part 3)', y: '2024', where: 'Bijapur',
  brief: 'The final file. Farah is safe. The Raos are in custody. But Mr. Rao was seen downstairs, at the Gol Gumbaz ticket office, at 5:49 pm, at the very moment Arif was pushed.\nSo the shadow on Farah\'s video belonged to someone else. Someone who was in the gallery all along.',
  docs: [
    ['📄 Ticket office', 'Gol Gumbaz', ['5:47 to 5:52 pm: Mr. Rao at the counter, arguing about a parking fine. Two staff confirm.']],
    ['🗣️ Statement: Farah Siddiqui', 'Recorded, hospital', ['There were three of us in the gallery: Arif, me, and the guard who walked behind Arif doing his rounds.', 'The shadow on my video was wearing a cap. Like a uniform cap.']],
    ['🗣️ Statement: Guard Sayyed (again)', 'Recorded', ['I was downstairs at the gate at 5:49. I told you before.', 'I have worked here 19 years. I am an honest man.']],
    ['💰 Bank records', 'Guard Sayyed', ['Monthly salary: ₹14,000.', '*Monthly deposit from "L. Rao": ₹50,000, for three years. Last deposit: the day after the murder, ₹5,00,000.']],
    ['📸 Farah\'s video, slowed down', 'Frame by frame', ['5:49:12: the shadow raises an arm. On the wrist, a steel watch with a cracked face.', 'Guard Sayyed was wearing a steel watch with a cracked face when first interviewed.']]
  ],
  sus: ['Mr. K. Rao | Downstairs at the ticket office. | 👨‍💼', 'Guard Sayyed | "At the gate", he says. | 💂', 'Mrs. Lata Rao | Paid everyone. | 👩‍🦳'],
  qw: 'Who pushed Arif?',
  cul: 1, why: ['He was paid by the Raos to protect the smuggling', 'A personal quarrel with Arif', 'An accident in the crowd'], wa: 0,
  hint: 'The director had an alibi. Who else was in the gallery? / Guards earn ₹14,000 a month. / Who paid him five lakh the day after?',
  end: 'For three years Guard Sayyed had been paid to look the other way while crates left the museum. On the day Arif decided to whisper the truth, the Raos paid him to do more than look away.\nThe watch with the cracked face, the cap, the deposit of five lakh rupees the next morning: the guard who "found the body" had made it.\nThree files, one gallery, and a whisper that carried a lot further than 37 metres. The Whispering Gallery case is closed. So is this cabinet. Fifty cases, {nick}. Every one solved by the two of us.'
}
);
