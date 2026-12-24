L(1,'Clock times','Ask what time it is and understand any answer, even “halb neun”.','weiss|Friday, nine o’clock|Wie spät ist es?|What time is it?|9 UHR',
'die Uhr|the clock~Wie spät ist es?|What time is it?~Es ist neun Uhr.|It’s nine o’clock.~halb neun|half past eight~Viertel nach acht|quarter past eight~Viertel vor neun|quarter to nine~zehn nach zwei|ten past two~um neun Uhr|at nine o’clock~die Minute|the minute~die Stunde|the hour~früh|early~spät|late',[
S('Leo runs up the stairs. Is he late?','leo:Entschuldigung! Wie spät ist es?|Sorry! What time is it?~weiss:Es ist halb neun.|It’s half past eight.~leo:Halb neun? Oh, gut. Ich bin zu früh!|Half past eight? Oh, good. I’m too early!','The meeting is at nine. What time is it now?','8:30~9:30~9:00','halb neun is half way TO nine: 8:30!'),
T('jonas','This is the trap everybody falls into. [[Halb neun]] is not half past nine. It’s half past eight.~Think: the ninth hour is half full. Germans look forward to the next hour.','*halb* neun|8:30~*Viertel nach* acht|8:15~*Viertel vor* neun|8:45'),
R('Which clock is right?','8:30~9:30','halb neun>0~halb zehn>1~acht Uhr dreißig>0~neun Uhr dreißig>1~halb neun>0~halb zehn>1','halb looks forward: halb zehn = 9:30.','halb zehn|9:30'),
K('Type the time as four digits. 8:15 is 0815.','Es ist Viertel nach acht.','0815','Viertel nach = quarter past.','lina','Viertel nach acht|8:15'),
K('At the station they use 24 hours.','Der Zug kommt um siebzehn Uhr zweiundvierzig.','1742','zwei-und-vierzig = 42.','jonas','siebzehn Uhr zweiundvierzig|17:42'),
P('It’s 7:45. What do you say?','Viertel vor acht~Viertel nach acht~halb acht','vor = before, nach = after.','Viertel vor acht|7:45'),
D('Es ist zehn nach zwei.','It’s ten past two.','nach = past.'),
Z('Wie spät ist es? Es ist halb sieben.','What time is it? It’s half past six.','“spät” is “shpayt”. In “halb”, the b sounds like a p.'),
V('hotel','weiss','Herr Weiß','He has no watch and trusts nobody’s phone. Tell him the times.','Wie bitte? Sprechen Sie lauter.',[
['Guten Morgen! Wie spät ist es?|Good morning! What time is it?','It’s 8:30. Say it with “halb”.','Es ist halb neun.',/halb neun|(acht|8) uhr (dreißig|30)/,'8:30 = halb neun.',[[/halb acht/,'Halb acht? So früh?|Half past seven? So early?','halb acht is 7:30. For 8:30, say halb neun.']],'🕣'],
['Gut. Wann kommt der Zug nach Köln?|Good. When does the train to Cologne leave?','At 10:15. Start with “um”.','Um Viertel nach zehn.',/um (viertel nach zehn|(zehn|10) uhr (fünfzehn|15))/,'“Um Viertel nach zehn.”',[[/viertel nach|zehn uhr/,'Um …?|At …?','At a time = um.'],[/viertel vor/,'Vor? Oder nach?|To? Or past?','10:15 is after ten: nach.']],'🚆'],
['Oh! Ist das früh oder spät?|Oh! Is that early or late?','Your opinion: early or late?','Das ist früh.',/(früh|spät)/,'“Das ist früh.”'],
['Ich bin alt. Heute fahre ich nicht. Aber Sie!|I am old. I’m not going today. But you are!','You will never miss a German train because of “halb”.']])
],'He gives you an old pocket watch. Inside the lid:|Für meinen Bruder. Halb neun, immer halb neun.|For my brother. Half past eight, always half past eight.',[
T('lina','Imagine filling a glass. At eight o’clock the glass for nine is empty. At half past eight, it’s half full: [[halb neun]].','halb eins|12:30~halb vier|3:30'),
P('What time is “halb vier”?','3:30~4:30~4:00','Half way to four.','halb vier|3:30'),
K('Four digits, please.','Es ist zwölf Uhr zwanzig.','1220','zwölf Uhr zwanzig = 12:20.','mia','zwölf Uhr zwanzig|12:20'),
Y('It’s nine o’clock.','Es ist neun Uhr.','Uhr without an ending.'),
B('Wie spät ist es?','What time is it?','Wer Uhr','Literally: how late is it?')]);

L(2,'Days and dates','Use the days, months and dates: am Montag, im Mai, am dritten Juni.','mia|Whose birthday is it?|Wann hast du Geburtstag?|When is your birthday?|3. MAI',
'der Montag|Monday~der Mittwoch|Wednesday~der Samstag|Saturday~der Monat|the month~heute|today~morgen|tomorrow~die Woche|the week~das Wochenende|the weekend~der Geburtstag|the birthday~Wann hast du Geburtstag?|When is your birthday? (friend)~am dritten Mai|on the third of May~im Sommer|in summer',[
C('When does everyone have time?','mia:Montag:Ich habe am Montag Zeit.~leo:Mittwoch:Montag? Nein. Aber am Mittwoch, ja.~jonas:Samstag:Ich arbeite viel. Nur am Samstag habe ich frei.','Sonntag','am + day.','am Mittwoch|on Wednesday'),
T('lina','Three little words handle all of time. [[um]] for the clock, [[am]] for the day, [[im]] for the month and the season.~For dates, add [[-ten]] to the number: [[am vierten Mai]]. Three are special: [[am ersten, am dritten, am siebten]].','*um* neun Uhr|at nine~*am* Montag|on Monday~*im* Mai|in May~*am* vier*ten* Mai|on the 4th of May'),
R('um, am or im?','um~am~im','Freitag>1~acht Uhr>0~Juli>2~Winter>2~Wochenende>1~halb drei>0~dritten Mai>1','Clock: um. Day: am. Month and season: im.','im Winter|in winter'),
P('Today is Monday. Tomorrow is …','Dienstag~Donnerstag~Sonntag','Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag.','der Dienstag|Tuesday'),
P('What date do you hear?','7. Juli~17. Juli~7. Juni','siebten = 7th. And Juli is July.','am siebten Juli|on the 7th of July','Mein Geburtstag ist am siebten Juli.','mia'),
F('Mia writes an invitation. One word is wrong.','Am Samstag um acht Uhr mache ich eine Party.',0,'Im','A day takes am.'),
B('Am Montag habe ich keine Zeit.','On Monday I have no time.','Im kein','When the day comes first, the verb still stays second: Am Montag habe ich …'),
Z('Ich habe am ersten Januar Geburtstag.','My birthday is on the first of January.','“Januar” starts like “yes”: YAH-noo-ar.'),
V('party','mia','Mia','She’s filling in her birthday calendar.','Wie bitte?',[
['Wann hast du Geburtstag?|When is your birthday?','Say the month: “Im …”, or the date: “Am …”.','Im Mai.',/(im|am) .*(januar|februar|märz|april|mai|juni|juli|august|september|oktober|november|dezember)|am \S+(ten)/,'“Im Mai” or “Am dritten Mai”.',[[/januar|februar|märz|april|mai|juni|juli|august|september|oktober|november|dezember/,'Im …?|In …?','A month takes im, a date takes am.']],'🎂','januar februar märz april juni juli august september oktober november dezember am dritten ersten'],
['Schön! Ich mache eine Party. Hast du am Samstag Zeit?|Nice! I’m having a party. Are you free on Saturday?','Say yes, and ask what time.','Ja! Um wie viel Uhr?',/um wie viel uhr|wann/,'“Um wie viel Uhr?” or “Wann?”',[[/ja/,'Super! Möchtest du noch etwas wissen?|Great! Anything else you want to know?','Ask: “Wann?”']]],
['Um acht. Und was machst du am Sonntag?|At eight. And what are you doing on Sunday?','You’re going to Cologne. “Am Sonntag …”','Am Sonntag fahre ich nach Köln.',/(am sonntag fahre ich|ich fahre( am sonntag)?) nach köln/,'“Am Sonntag fahre ich nach Köln.”',[[/am sonntag ich/,'Am Sonntag fahre ich …|Am Sonntag fahre ich …','Verb in second place.'],[/ (zu|in) köln/,'Nach Köln!|Nach Köln!','To a city = nach.']],'🚄'],
['Nach Köln? Zu Karl? Am dritten Mai haben die Zwillinge Geburtstag!|To Cologne? To Karl? The twins’ birthday is on the third of May!','Your calendar works in German now.']])
],'In Herr Weiß’s diary, one day is circled in red:|Dritter Mai. Unser Geburtstag. Karl kommt nicht.|Third of May. Our birthday. Karl isn’t coming.',[
T('jonas','From small to big: [[um]] the clock, [[am]] the day, [[im]] the month. U, A, I.','um acht|at eight~am Freitag|on Friday~im August|in August'),
P('“___ Sommer fahre ich nach Italien.”','Im~Am~Um','Seasons take im.','im Sommer|in summer'),
P('The day after Wednesday is …','Donnerstag~Dienstag~Freitag','Mittwoch, Donnerstag, Freitag.','der Donnerstag|Thursday'),
Y('on Monday','am Montag','Days take am.'),
B('Heute ist der vierte Juni.','Today is the fourth of June.','am vierten','Naming the date: der vierte. Saying when: am vierten.')]);

L(3,'Daily routine','Describe your day from morning to night, with the verb always in second place.','leo|A day in Berlin|Was machst du den ganzen Tag?|What do you do all day?|MEIN TAG',
'der Morgen|the morning~der Mittag|midday~der Abend|the evening~die Nacht|the night~frühstücken|to have breakfast~duschen|to have a shower~schlafen|to sleep~nach Hause gehen|to go home~immer|always~oft|often~manchmal|sometimes~nie|never',[
S('Leo tells Mia about his day.','mia:Was machst du am Morgen?|What do you do in the morning?~leo:Zuerst dusche ich. Dann frühstücke ich.|First I have a shower. Then I have breakfast.~mia:Und am Abend?|And in the evening?~leo:Am Abend koche ich manchmal.|In the evening I sometimes cook.','What does Leo do first?','He has a shower.~He has breakfast.~He cooks.','zuerst = first, dann = then.'),
T('jonas','Here is the golden rule of German. The verb stands in second place. Always.~You can start with me, or with the time, or with the place. The verb doesn’t move. [[Ich koche am Abend. Am Abend koche ich.]]','Ich *koche* am Abend.|I cook in the evening.~Am Abend *koche* ich.|In the evening I cook.~Dann *gehe* ich nach Hause.|Then I go home.'),
R('Right or wrong word order?','right~wrong','Am Morgen dusche ich.>0~Am Morgen ich dusche.>1~Dann esse ich.>0~Heute ich arbeite.>1~Heute arbeite ich.>0~Dann ich schlafe.>1','Whatever comes first, the verb is second.','Heute arbeite ich.|I’m working today.'),
R('How often? More than half the days, or less?','often~rarely','immer>0~nie>1~oft>0~manchmal>1~jeden Tag>0~fast nie>1','immer, oft, manchmal, nie: always, often, sometimes, never.','manchmal|sometimes'),
B('Um sieben frühstücke ich.','At seven I have breakfast.','am frühstückt','Time first, verb second, then “ich”.'),
F('Paul describes his evening. One word is wrong.','Er schläft nie vor Mitternacht.',1,'schlaft','schlafen: ich schlafe, er schläft, with two dots.','leo'),
D('Am Abend gehe ich oft spazieren.','In the evening I often go for a walk.','Verb second: gehe.'),
Z('Zuerst dusche ich, dann frühstücke ich.','First I have a shower, then I have breakfast.','“zuerst” is tsoo-AIRST. “frühstücke” has two ü sounds.'),
V('home','leo','Your flatmate','You share a flat now. He wants to know your rhythm.','Hä? Was?',[
['Wann frühstückst du?|When do you have breakfast?','Say a time: “Um … frühstücke ich” or “Ich frühstücke um …”.','Ich frühstücke um acht.',/frühstücke .*um|um .*frühstücke/,'“Ich frühstücke um acht.”',[[/frühstückst/,'Ich frühstücke …|Ich frühstücke …','ich → -e.'],[/^um/,'Um acht … was?|At eight … what?','Use a whole sentence.']],'🥐','sieben neun zehn halb'],
['Ich dusche immer um halb acht. Und du?|I always shower at half past seven. And you?','Say when you have a shower.','Ich dusche am Abend.',/dusche/,'“Ich dusche am Abend.”',null,'🚿'],
['Super! Was machst du am Abend?|Great! What do you do in the evening?','Start with “Am Abend” and keep the verb second.','Am Abend koche ich.',/am abend (?!ich)\S+ ich/,'“Am Abend koche ich.”',[[/am abend ich/,'Am Abend … koche ich!|Am Abend … koche ich!','The verb must be second.'],[/^ich/,'Und mit „Am Abend“ vorne?|And with “Am Abend” first?','Start the sentence with “Am Abend”.']],'🍳','lerne lese gehe arbeite'],
['Perfekt! Du kochst, ich esse.|Perfect! You cook, I eat.','You described a whole day. Verb second, every time.']])
],'Your flatmate shows you an old radio schedule:|Jeden Abend um acht. Karl kocht im Radio!|Every evening at eight. Karl cooks on the radio!',[
T('lina','Think of a bench with places. The verb sits in place two and never moves. Everybody else can change places.','Ich *lerne* heute.|I’m studying today.~Heute *lerne* ich.|Today I’m studying.'),
P('Which one is correct?','Morgen arbeite ich.~Morgen ich arbeite.~Morgen arbeiten ich.','Verb second.','Morgen arbeite ich.|I’m working tomorrow.'),
P('“nie” means …','never~always~often','immer 100%, nie 0%.','nie|never'),
Y('I always have breakfast.','Ich frühstücke immer.','immer comes after the verb.'),
B('Dann gehe ich nach Hause.','Then I go home.','ich gehen zu','dann, verb, ich.')]);

L(4,'Verbs that split','Use verbs like aufstehen and anrufen: the first part jumps to the end.','lina|The scissors|Wann stehst du auf?|When do you get up?|AUF/STEHEN',
'aufstehen|to get up~anrufen|to phone, call~einkaufen|to go shopping~fernsehen|to watch TV~anfangen|to begin~abholen|to pick up~mitkommen|to come along~aufräumen|to tidy up~Ich stehe um sieben auf.|I get up at seven.~Ich rufe dich an.|I’ll call you.~Kommst du mit?|Are you coming along?',[
T('lina','Some German verbs come with scissors. [[aufstehen]], to get up. In a sentence you cut it in two.~The verb stays in second place. The little part flies to the very end: [[Ich stehe um sieben Uhr auf.]]','*auf*stehen → Ich stehe um sieben *auf*.|I get up at seven.~*an*rufen → Ich rufe dich *an*.|I’ll call you.~*ein*kaufen → Wir kaufen heute *ein*.|We’re shopping today.'),
S('Mia is on the phone, early in the morning.','mia:Wann stehst du auf?|When do you get up?~leo:Ich stehe um zehn auf.|I get up at ten.~mia:Um zehn? Der Kurs fängt um neun an!|At ten? The course starts at nine!','What’s the problem?','Leo will be late for the course.~The course is cancelled.~Mia is still asleep.','anfangen: Der Kurs fängt … an.'),
R('Which little word is missing at the end?','auf~an~ein','Ich stehe um acht …>0~Ich rufe Mia …>1~Wir kaufen im Supermarkt …>2~Der Film fängt um acht …>1~Räumst du das Zimmer …?>0~Kaufst du heute …?>2','aufstehen, aufräumen, anrufen, anfangen, einkaufen.','Ich rufe Mia an.|I’ll call Mia.'),
I('Listen for the end of the sentence.','steh','um sieben auf','jonas','ich:e:me~du:st:a friend~er:t:he~wir:en:we','The verb changes as usual. “auf” just waits at the end.','Er steht um sieben auf.|He gets up at seven.'),
B('Kommst du heute Abend mit?','Are you coming along tonight?','mitkommen Kommt','mitkommen → Kommst du … mit?'),
F('A note on the fridge. One word is wrong.','Ich kaufe heute Milch und Brot ein.',6,'auf','einkaufen, so “ein” goes to the end.','leo'),
D('Ich rufe dich morgen an.','I’ll call you tomorrow.','anrufen → rufe … an.'),
Z('Der Kurs fängt um neun Uhr an.','The course starts at nine o’clock.','“fängt”: like “fengt”. End clearly on “an”, the listener is waiting for it.'),
V('home','mia','Mia, on the phone','She wants to know if you’re coming to the station on Sunday.','Hallo? Hörst du mich?',[
['Guten Morgen! Wann stehst du am Sonntag auf?|Good morning! When do you get up on Sunday?','Say a time. Don’t forget the end of the verb!','Ich stehe um acht auf.',/ich stehe .*auf$|um .* stehe ich auf$/,'“Ich stehe um … auf.”',[[/aufstehe/,'Ich stehe … auf!|Ich stehe … auf!','Cut the verb: stehe … auf.'],[/stehe/,'Du stehst … wo?|You’re standing … where?','Without “auf” you’re just standing. Put it at the end.']],'⏰','sieben neun sechs halb'],
['Gut. Der Zug ist um zehn. Holst du mich ab?|Good. The train is at ten. Will you pick me up?','Say yes: “Ja, ich hole dich … ab.”','Ja, ich hole dich um neun ab.',/hole dich .*ab$|hole dich ab/,'“Ich hole dich um neun ab.”',[[/abhole/,'Ich hole dich ab!|Ich hole dich ab!','abholen → hole … ab.'],[/hole/,'Du holst … was?|You’re fetching … what?','Finish with “ab”.']],'🚗'],
['Super! Kommt Paul auch mit?|Great! Is Paul coming too?','No, he’s watching TV.','Nein, er sieht fern.',/(er|paul) (sieht .*fern|kommt nicht mit)|nein/,'fernsehen → er sieht fern.',[[/fernsieht/,'Er sieht fern!|Er sieht fern!','Cut it: sieht … fern.']],'📺'],
['Typisch Paul! Bis Sonntag!|Typical Paul! See you Sunday!','You handled three split verbs on the phone.']])
],'A missed call. On the voicemail, a man’s voice:|Hier ist Karl. Bitte rufen Sie mich nicht an.|This is Karl. Please do not call me.',[
T('jonas','Two hands. In the left hand the verb, in the right hand the little word. Everything else goes in between. [[Ich rufe … an.]]','Ich *rufe* heute meine Mutter *an*.|I’m calling my mother today.'),
P('“einkaufen”: which is right?','Ich kaufe heute ein.~Ich einkaufe heute.~Ich kaufe ein heute.','“ein” goes to the very end.','Ich kaufe heute ein.|I’m going shopping today.'),
P('“Der Film fängt um acht ___.”','an~auf~ab','anfangen.','Der Film fängt um acht an.|The film starts at eight.'),
Y('I get up at six.','Ich stehe um sechs auf.','auf at the end.'),
B('Wir sehen heute Abend fern.','We’re watching TV tonight.','fernsehen sieht','fernsehen → sehen … fern.')]);

L(5,'Making plans','Boss round: suggest something, say no nicely and agree on a time and place.','mia|Boss: the difficult appointment|Hast du am Sonntag Zeit?|Are you free on Sunday?|SONNTAG',
'der Termin|the appointment~Hast du Zeit?|Do you have time?~Das passt gut.|That works well.~Das geht leider nicht.|That doesn’t work, unfortunately.~Wollen wir ins Kino gehen?|Shall we go to the cinema?~das Kino|the cinema~Gute Idee!|Good idea!~Treffen wir uns um acht?|Shall we meet at eight?~vielleicht|maybe~leider|unfortunately~Bis dann!|See you then!',[
S('Two people, one calendar.','mia:Wollen wir am Freitag ins Kino gehen?|Shall we go to the cinema on Friday?~leo:Am Freitag kann ich leider nicht.|I can’t on Friday, unfortunately.~mia:Und am Samstag?|And on Saturday?~leo:Ja, das passt gut!|Yes, that works well!','When are they going?','on Saturday~on Friday~not at all','leider nicht = a friendly no. Das passt = yes.'),
T('lina','Here’s how to say no without hurting anyone. Start with [[leider]], then offer something else: [[Leider nicht. Aber am Samstag habe ich Zeit.]]~And to suggest something, use [[Wollen wir]]. It’s like shall we. The second verb goes to the end.','Am Freitag kann ich *leider* nicht.|Unfortunately I can’t on Friday.~*Wollen wir* ins Kino *gehen*?|Shall we go to the cinema?'),
R('Yes or no?','yes~no','Das passt gut.>0~Leider nicht.>1~Gute Idee!>0~Da habe ich keine Zeit.>1~Ja, gern!>0~Das geht nicht.>1~Super, bis dann!>0','leider, kein and nicht are your warning signs.','Das passt gut.|That works well.'),
C('Three people answer the same invitation. When can each one come?','mia:um acht:Um sieben geht nicht. Aber um acht passt gut.~leo:um halb sieben:Um acht? Leider nicht. Ich kann um halb sieben.~jonas:am Sonntag:Heute habe ich keine Zeit. Am Sonntag vielleicht?','um sieben','The first time you hear is often the wrong one. Wait for “aber”.','Um acht passt gut.|Eight works well.'),
B('Hast du am Sonntag Zeit?','Are you free on Sunday?','um Habe','Yes/no question: verb first.'),
F('An answer to an invitation. One word is wrong.','Leider habe ich am Freitag keine Zeit.',5,'nicht','Zeit is a noun: keine Zeit.','leo'),
D('Treffen wir uns um halb acht am Kino?','Shall we meet at half past seven at the cinema?','halb acht = 7:30.','jonas'),
Z('Leider habe ich am Montag keine Zeit.','Unfortunately I don’t have time on Monday.','“leider” rhymes with “rider”. “Zeit” starts with “ts”.'),
V('street','mia','Mia','Boss round. Find a time together. Sunday morning is impossible for you.','Wie bitte?',[
['Hallo! Wollen wir am Sonntag zusammen nach Köln fahren?|Hi! Shall we go to Cologne together on Sunday?','Great idea! Ask what time.','Gute Idee! Um wie viel Uhr?',/um wie viel uhr|wann/,'“Gute Idee! Wann?”',[[/ja|gut|gern/,'Und deine Frage?|And your question?','Ask for the time: “Um wie viel Uhr?”']]],
['Um acht Uhr morgens?|At eight in the morning?','No! Say it nicely with “leider”.','Um acht kann ich leider nicht.',/leider/,'“Leider nicht” or “Das geht leider nicht”.',[[/nein|nicht/,'Oh. So direkt?|Oh. So direct?','Add “leider” to sound friendly.']]],
['Kein Problem. Wann hast du Zeit?|No problem. When are you free?','Suggest a later time: “Um … habe ich Zeit.”','Um elf habe ich Zeit.',/um (?!acht)\S+/,'“Um elf habe ich Zeit.”',[[/um acht/,'Acht geht doch nicht!|But eight doesn’t work!','Pick a later time.'],[/um \S+ ich habe/,'Um elf habe ich …|Um elf habe ich …','Verb second.']],'🗓️','zehn zwölf elf eins zwei halb viertel'],
['Das passt! Und wo treffen wir uns?|That works! And where shall we meet?','Name a place: “Am Bahnhof” or “Im Café”.','Am Bahnhof.',/(am|im|vor|bei|in) .*\S+/,'“Am Bahnhof” or “Im Café Mond”.',null,'📍','bahnhof café kino mond'],
['Super. Bis dann! Köln, wir kommen!|Great. See you then! Cologne, here we come!','Agreeing on a plan like this comes up again in the A2 speaking exam.']])
],'On the platform, a cleaner hands you an envelope:|Karl wohnt nicht im Hotel. Er sucht eine Wohnung.|Karl doesn’t live in the hotel. He is looking for a flat.',[
T('jonas','A plan is like ping-pong. One suggests, the other says [[Das passt]] or [[Leider nicht]], then suggests something new. Keep the ball in play.','Hast du *am* Montag Zeit?|Are you free on Monday?~Leider nicht. *Aber* am Dienstag!|Sadly not. But on Tuesday!'),
P('A friendly no is …','Leider habe ich keine Zeit.~Nein, ich will nicht.~Ich habe nicht Zeit.','leider + keine Zeit.','Leider habe ich keine Zeit.|Unfortunately I have no time.'),
P('“Das passt gut” means …','That works well.~That is a pity.~That is late.','passen = to fit.','Das passt mir gut.|That suits me well.'),
Y('Good idea!','Gute Idee!','die Idee → gute Idee.'),
B('Wollen wir heute kochen?','Shall we cook today?','gehen Will','Wollen wir + verb at the end.')]);
