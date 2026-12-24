/* The guide's mini stories for Around the World. s: spoken parts; ask: a decision asked after part `at`; then the story answers it.
   Legends are named as legends. Recorded clips: audio/tour/<id><part>.ogg */
window.TOURS = {
  eiffel: { t: 'The tower nobody wanted', w: 'f', s: [
    'Paris, 1887. The foundations are barely dug, and the city’s most famous artists sign a furious letter. They call the tower useless and monstrous, a giant black factory chimney.',
    'Gustave Eiffel builds it anyway. Eighteen thousand iron pieces arrive ready made, drilled to a fraction of a millimetre, and are joined with two and a half million rivets. It takes just over two years.',
    'It opens for the World’s Fair of 1889, the tallest thing people have ever built. But there is a catch. The permit lasts only twenty years. After that, the city may pull it down.',
    'So Eiffel makes the tower useful. He offers it to scientists, and then to the army, for radio. An aerial that high can hear messages from very far away.',
    'In 1914, the station up there picked up enemy messages as the war came close to Paris. The useless chimney had become too valuable to lose. And that is why it is still here.'],
    ask: { at: 2, q: 'Twenty years are almost up. How would you save the tower?', o: ['Give it a job nobody else can do', 'Paint it gold', 'Move it to another city'], a: 0 }, quiz: { q: 'What saved the tower after its permit?', o: ['Radio', 'A king', 'The artists'], a: 0 } },
  taj: { t: 'The promise in marble', w: 'm', s: [
    '1631. The emperor Shah Jahan is travelling with his army, and his wife Mumtaz Mahal is with him, as always. She dies giving birth to their fourteenth child.',
    'Court writers say his grief turned his hair grey. He orders a tomb like nothing on earth. Around twenty thousand people work on it, and white marble is hauled here from Makrana, in Rajasthan.',
    'Look at the four towers around the tomb. They lean outwards, very slightly. It is not a mistake.',
    'If an earthquake ever came, the towers would fall away from the tomb, and she would be safe. You may also hear that the emperor cut off the workers’ hands. Historians have found no evidence for it.',
    'Years later his own son took the throne and locked him in Agra Fort, across the river. From there he could see the Taj. He was buried beside her, slightly to one side. His is the one grave that breaks the perfect symmetry.'],
    ask: { at: 2, q: 'Why would a perfect builder make the towers lean outwards?', o: ['To make them look taller', 'So they would fall away from the tomb', 'The ground was soft'], a: 1 }, quiz: { q: 'What breaks the symmetry inside?', o: ['The emperor’s own grave', 'A broken window', 'A missing tower'], a: 0 } },
  giza: { t: 'The diary of Inspector Merer', w: 'm', s: [
    'For centuries people asked who built the Great Pyramid. Slaves? Giants? Then, in 2013, archaeologists at a harbour on the Red Sea found the oldest written papyri in the world.',
    'One of them is a work diary. It belongs to a man called Merer, who led a team of about forty boatmen, four and a half thousand years ago, in the time of King Khufu.',
    'His notes are wonderfully ordinary. Day by day, his crew loads white limestone at Tura, sails it down the Nile, spends the night, and goes back for more.',
    'That stone was for the smooth outer skin of the pyramid. Imagine it new, not brown and stepped, but gleaming white. Nearly all of that casing is gone, and much of it was reused in buildings in Cairo.',
    'And the builders? Near the pyramids we have found their bakeries, their homes and their tombs, placed close to the king’s own. They were Egyptians, fed and organised by the state. Merer simply went to work, and helped build a wonder.'],
    ask: { at: 1, q: 'You are Merer. How do you move heavy stone from Tura to Giza?', o: ['Drag it across the desert', 'Float it on the Nile', 'Roll it along the coast'], a: 1 }, quiz: { q: 'Who was Merer?', o: ['A pharaoh', 'A boat crew leader', 'A tomb robber'], a: 1 } },
  colosseum: { t: 'The fight with two winners', w: 'm', s: [
    'This was once a private lake. The emperor Nero had built himself a huge palace after the great fire. After his death, Vespasian drained the lake and gave the land back to the people, as an arena.',
    'His son Titus opens it in the year 80 with a hundred days of games. On one of those days, two gladiators walk out. Their names are Priscus and Verus.',
    'They fight, and they fight, and neither gives in. They are so evenly matched that the crowd begins to shout for both men to be spared. But the rule was clear. The fight goes on until one of them raises a finger.',
    'At last they surrender at the same moment. And Titus does something remarkable. He sends both of them the wooden sword of freedom, and calls both of them winners.',
    'The poet Martial wrote it down. It is the only detailed description of a gladiator fight that has survived. Two men, one arena, and nobody lost.'],
    ask: { at: 2, q: 'You are Titus, and neither man will lose. What do you do?', o: ['Make them fight on tomorrow', 'Free them both', 'Choose a winner yourself'], a: 1 }, quiz: { q: 'What stood here before the arena?', o: ['Nero’s lake', 'A market', 'A forest'], a: 0 } },
  bigben: { t: 'The bell that cracked twice', w: 'f', s: [
    'In 1834 the old Parliament burned down in a single night. The new one was to have the most accurate public clock in the world, and a bell to match.',
    'The first great bell was hung up for testing, and cracked. So it was broken up, melted, and cast again. The new bell weighed nearly fourteen tonnes. Sixteen horses pulled it across London, past cheering crowds.',
    'It rang over the city for the first time in July 1859. By September, it had cracked too. For several years the hours were struck on a smaller bell.',
    'The answer was simple. They turned the bell a little, so the hammer would strike a fresh spot, and they fitted a lighter hammer. The crack is still there. It is part of the sound you know.',
    'One more secret. The clock is kept on time with old pennies. Adding one penny to the pendulum makes the clock gain about two fifths of a second a day.'],
    ask: { at: 2, q: 'The bell has cracked again. What now?', o: ['Melt it a second time', 'Turn it and use a lighter hammer', 'Give up on the bell'], a: 1 }, quiz: { q: 'What helps keep the clock on time?', o: ['Old pennies', 'A computer', 'Bell ropes'], a: 0 } },
  pisa: { t: 'The mistake that took 800 years', w: 'm', s: [
    '1173. Pisa is rich, and it wants a bell tower to prove it. But the ground here is soft clay and sand, and the foundation is only about three metres deep.',
    'By the third floor, the tower is already sinking on one side. Then war breaks out, and the work stops for nearly a century. That pause saved it. The soil had time to settle under the weight.',
    'When the builders came back, they had a strange problem. How do you add new floors to a tower that is already leaning?',
    'They made the new floors taller on the low side, to pull it straight. So the tower is not only leaning. Look carefully. It is slightly curved, like a banana.',
    'By 1990 the lean had become dangerous, and the tower was closed. Engineers gently took soil out from under the high side, and it moved back by more than forty centimetres. They could have gone on. But who would visit the Straight Tower of Pisa?'],
    ask: { at: 2, q: 'You are the new builder. What would you try?', o: ['Make new floors taller on the low side', 'Push it with ropes', 'Knock it down'], a: 0 }, quiz: { q: 'What accidentally saved the tower?', o: ['A long pause in building', 'A stronger roof', 'An earthquake'], a: 0 } },
  liberty: { t: 'The gift with no place to stand', w: 'f', s: [
    'France wants to give America a birthday present, a colossal woman holding a light. The sculptor Bartholdi makes her skin from copper, about as thick as two coins. Inside, the skeleton is designed by Gustave Eiffel.',
    'There is one problem. France pays for the statue, but America must pay for the base she stands on. And the money runs out. By 1885 she is lying in more than two hundred crates.',
    'A newspaper owner called Joseph Pulitzer has an idea. He promises to print the name of every single person who gives money, however small the gift.',
    'More than a hundred and twenty thousand people give. Many send less than a dollar. Children send their pocket money. The base is finished, and in October 1886 she is unveiled.',
    'That day almost no women were allowed on the island. So a group of them hired a boat, sailed around the statue and gave their own speeches. Liberty was a woman, they said, in a country where women could not vote.'],
    ask: { at: 1, q: 'The money for the base has run out. How would you raise it?', o: ['Ask one millionaire', 'Print every giver’s name in the paper', 'Sell the torch'], a: 1 }, quiz: { q: 'Who designed her inner skeleton?', o: ['Gustave Eiffel', 'Joseph Pulitzer', 'Bartholdi'], a: 0 } },
  opera: { t: 'The man who never saw it finished', w: 'f', s: [
    '1957. A competition to design an opera house receives more than two hundred entries. The winner is a little-known Dane, Jørn Utzon. The story goes that one judge pulled his drawing from the rejected pile.',
    'His roof looks like sails, or shells. It is beautiful, and nobody knows how to build it. Every curve is different. For years, engineers try one shape after another.',
    'Then Utzon sees the answer. What if every shell were cut from the surface of the same ball, like pieces of orange peel?',
    'Now the parts could be made from the same moulds, again and again. The roof went up. But the costs kept climbing, and he quarrelled with a new government. In 1966 he resigned and left Australia.',
    'The Opera House opened in 1973. He was not there. Years later Sydney asked for his advice again and named a room after him. But Jørn Utzon died in 2008 without ever seeing the finished building with his own eyes.'],
    ask: { at: 1, q: 'Every curve is different and too costly to build. What is the trick?', o: ['Make the roof flat', 'Cut every shell from one ball', 'Use canvas'], a: 1 }, quiz: { q: 'Did Utzon ever see it finished?', o: ['Yes, at the opening', 'No, never', 'Yes, in 2004'], a: 1 } },
  wall: { t: 'Smoke, rice and stone', w: 'm', s: [
    'There is not one Great Wall. There are many, built by different dynasties over about two thousand years. Most of what visitors walk on today was built under the Ming.',
    'Imagine you are a guard in a watchtower, on a freezing morning. On the horizon you see riders. The nearest army is days away on foot. How do you warn them?',
    'Smoke by day, fire by night. One tower lights its signal, the next one sees it, and the message runs along the mountains faster than any horse.',
    'The Ming even had a code. The number of smoke columns and cannon shots told the army how many enemies were coming. And the bricks around you hold together partly thanks to sticky rice, mixed into the mortar.',
    'There is an old legend too. Meng Jiangnu walked to the wall with warm clothes for her husband, and learned that he had died building it. They say she wept so hard that part of the wall fell down. It is a legend, but many real people did die here.'],
    ask: { at: 1, q: 'Enemy riders! How do you warn an army days away?', o: ['Send a runner', 'Light a smoke signal', 'Shout'], a: 1 }, quiz: { q: 'What surprising thing is in the mortar?', o: ['Sticky rice', 'Honey', 'Sea salt'], a: 0 } },
  pagoda: { t: 'The tower that stood up again', w: 'f', s: [
    'This is the Yasaka Pagoda, forty six metres of wood. Tradition says that Prince Shotoku founded it more than fourteen hundred years ago, after a dream.',
    'A famous legend says that in the tenth century the pagoda began to lean, and people feared bad luck. A monk called Jozo prayed through the night, and in the morning it stood straight again.',
    'Fire was the real enemy. The pagoda burned down more than once. The one you see was rebuilt in 1440, by a shogun.',
    'Japan has many earthquakes, yet tall wooden pagodas hardly ever fall. The floors are stacked loosely, so they can slide and sway. A great central pillar helps to steady them.',
    'During the civil wars, a warlord who took Kyoto would fly his banner from this tower. Everyone in the city could look up and know who ruled. Today it only tells you that you are nearly home.'],
    ask: { at: 2, q: 'How would you build a wooden tower for a land of earthquakes?', o: ['Nail everything tight', 'Let the floors move', 'Make it very heavy'], a: 1 }, quiz: { q: 'When was this pagoda rebuilt?', o: ['1440', '1889', '589'], a: 0 } },
  goldengate: { t: 'The Halfway to Hell Club', w: 'm', s: [
    'People called it the bridge that could not be built. A strait more than a mile wide, with violent currents, thick fog and wind that could throw a man off his feet.',
    'In those days builders expected about one death for every million dollars spent. This bridge would cost thirty five million. The chief engineer, Joseph Strauss, wanted a better number.',
    'He made hard hats compulsory. And then he spent a small fortune on something almost never seen on a bridge before. It was a safety net, hung under the whole deck.',
    'Nineteen men fell, and the net caught them. They called themselves the Halfway to Hell Club. But in February 1937 a heavy platform broke loose and tore through the net. Ten men died that day.',
    'The bridge opened three months later. One man was left off the plaque. Charles Ellis had done much of the difficult mathematics, and Strauss had dismissed him. The bridge finally honoured him with a plaque in 2012.'],
    ask: { at: 1, q: 'You are the engineer. Where do you spend extra money?', o: ['Gold paint', 'A safety net', 'A faster lift'], a: 1 }, quiz: { q: 'Who was in the Halfway to Hell Club?', o: ['Men saved by the net', 'The bankers', 'The painters'], a: 0 } },
  indiagate: { t: 'The names on the arch', w: 'f', s: [
    'More than a million Indians served abroad in the First World War, in places as far away as France, Iraq and East Africa. Around seventy four thousand never came home.',
    'This arch was built to remember them. The foundation stone was laid in 1921, and it was finished ten years later. Come closer. The stone is covered in names, more than thirteen thousand of them.',
    'Look at the empty-looking canopy behind it. For years a statue of King George the Fifth stood there. After independence, people asked what should happen to him.',
    'He was moved to a park on the edge of the city in the 1960s, and the canopy stood empty for more than fifty years. In 2022 a statue of Subhas Chandra Bose, who fought for India’s freedom, was placed there.',
    'After the war of 1971, a flame was lit beneath the arch for soldiers with no known grave. It burned here for fifty years. In 2022 it was joined with the flame at the new National War Memorial, just a short walk away.'],
    ask: { at: 2, q: 'India is free. What should happen to the old king’s statue?', o: ['Move it to a park', 'Leave it for ever', 'Paint it'], a: 0 }, quiz: { q: 'What is carved all over the arch?', o: ['Soldiers’ names', 'Poems', 'A map'], a: 0 } }
};
