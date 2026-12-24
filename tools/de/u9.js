L(1,'The body','Name the parts of the body.','brandt|Room 12, hospital|Wo ist der Patient?|Where is the patient?|KÖRPER',
'der Kopf|the head~das Auge|the eye~das Ohr|the ear~die Nase|the nose~der Mund|the mouth~der Arm|the arm~die Hand|the hand~der Bauch|the belly~das Bein|the leg~der Fuß|the foot~der Rücken|the back~das Herz|the heart',[
S('Anna’s phone rings. It’s the hospital in Cologne.','brandt:Frau Berg? Karl Weiß ist bei uns im Krankenhaus.|Ms Berg? Karl Weiß is here with us in hospital.~mia:Oh nein! Was hat er?|Oh no! What’s wrong with him?~brandt:Sein Bein ist gebrochen. Aber sein Kopf ist okay.|His leg is broken. But his head is fine.','What’s broken?','his leg~his head~his arm','das Bein = the leg. Not the bone!'),
T('lina','Touch your head and say [[Kopf]]. Touch your nose, [[Nase]]. Your hand, [[Hand]]. Half of these words are cousins of the English ones.~And the pairs: [[das Auge, die Augen]]. [[das Ohr, die Ohren]]. [[der Fuß, die Füße]].','das Auge, die Auge*n*|eye, eyes~das Ohr, die Ohr*en*|ear, ears~der Fuß, die F*ü*ß*e*|foot, feet'),
R('How many do you have?','one~two','die Nase>0~das Ohr>1~der Mund>0~der Arm>1~das Bein>1~der Kopf>0~das Auge>1','Learn the plural of everything you have two of.','die Augen|the eyes'),
P('What do you use for listening?','die Ohren~die Augen~die Füße','hören = to hear.','die Ohren|the ears'),
C('A yoga class. What should each one move?','brandt:Arme:Und jetzt die Arme nach oben!~jonas:Kopf:Drehen Sie bitte den Kopf nach links.~mia:Füße:Die Füße bleiben am Boden.','Hände','nach oben = up, am Boden = on the floor.','die Arme nach oben|arms up'),
F('A child describes a monster. One word is wrong.','Das Monster hat drei Augen und zehn Füße.',4,'Auge','Three of them → Augen.'),
B('Mein Rücken ist sehr müde.','My back is very tired.','Meine sind','der Rücken → mein.'),
Z('Der Kopf, die Nase, der Mund und die Ohren.','The head, the nose, the mouth and the ears.','“Kopf”: say the p and the f together at the end.'),
V('doctor','brandt','The nurse','Karl’s on a list of three patients. Tell her which one he is.','Moment, bitte. Wie war das?',[
['Guten Tag! Wen suchen Sie?|Hello! Who are you looking for?','You’re looking for Karl Weiß.','Ich suche Karl Weiß.',/(suche|möchte zu|zu) .*(karl|weiß)|karl weiß/,'“Ich suche Karl Weiß.”',null,'🏥'],
['Hier sind drei Männer. Was ist gebrochen?|There are three men here. What is broken?','His leg.','Sein Bein ist gebrochen.',/(sein|das) bein/,'“Sein Bein ist gebrochen.”',[[/seine bein/,'Sein Bein!|Sein Bein!','das Bein → sein.'],[/mein bein/,'Ihr Bein? Oder sein Bein?|Your leg? Or his leg?','his = sein.']],'🦵'],
['Und wie sieht er aus? Welche Farbe haben seine Augen?|And what does he look like? What colour are his eyes?','Pick a colour: “Seine Augen sind …”','Seine Augen sind blau.',/augen sind (blau|braun|grün|grau)|blau|braun|grün|grau/,'“Seine Augen sind blau.”',null,'👁️','braun grün grau'],
['Ah, der Koch! Zimmer zwölf. Er isst nichts. Unser Essen ist ihm zu schlecht!|Ah, the cook! Room twelve. He won’t eat. Our food isn’t good enough for him!','Head to toe in German.']])
],'On Karl’s plaster cast somebody has written:|Gute Besserung! Deine Küche braucht dich.|Get well soon! Your kitchen needs you.',[
T('jonas','Play it every morning in the shower. Wash and name: [[der Kopf, der Arm, die Hand, das Bein, der Fuß]].','der Arm, die Arme|arm, arms~das Bein, die Beine|leg, legs'),
P('“das Bein” is …','the leg~the bone~the bean','der Knochen is the bone.','das Bein|the leg'),
P('Two … “Meine ___ sind kalt.”','Füße~Fuß~Fuße','der Fuß, die Füße.','Meine Füße sind kalt.|My feet are cold.'),
Y('the hand','die Hand','die Hand, die Hände.'),
B('Seine Augen sind grün.','His eyes are green.','Sein Auge','Plural → seine, sind.')]);

L(2,'What hurts','Say what hurts and how you feel.','theo|The bad patient|Was tut weh?|What hurts?|AUA!',
'Mein Kopf tut weh.|My head hurts.~die Schmerzen|the pain~Kopfschmerzen|a headache~das Fieber|the fever~der Husten|the cough~die Erkältung|the cold~krank|ill~gesund|healthy~Mir ist schlecht.|I feel sick.~Mir geht es gut.|I’m fine.~Was ist los?|What’s the matter?~Gute Besserung!|Get well soon!',[
S('Room twelve. For the first time, you see his face.','leo:Guten Tag, Herr Weiß. Wie geht es Ihnen?|Hello, Mr Weiß. How are you?~theo:Schlecht. Mein Bein tut weh. Und das Essen hier auch!|Bad. My leg hurts. And so does the food here!~leo:Haben Sie Fieber?|Do you have a fever?~theo:Nein. Nur Hunger.|No. Only hunger.','What’s Karl’s real problem?','He’s hungry and his leg hurts.~He has a fever.~He has a cold.','weh tun = to hurt.'),
T('jonas','Two ways to complain. One: the part plus [[tut weh]]. [[Mein Kopf tut weh.]] For two parts: [[Meine Füße tun weh.]]~Two: glue the part to [[Schmerzen]]. [[Ich habe Kopfschmerzen, Bauchschmerzen, Rückenschmerzen.]]','Mein Kopf *tut* weh.|My head hurts.~Meine Augen *tun* weh.|My eyes hurt.~Ich habe *Kopf*schmerzen.|I have a headache.'),
R('tut weh or tun weh?','tut weh~tun weh','Mein Bauch …>0~Meine Füße …>1~Mein Rücken …>0~Meine Augen …>1~Mein Ohr …>0~Meine Beine …>1','One part tut, several parts tun.','Meine Füße tun weh.|My feet hurt.'),
C('Three people cancel their yoga class. Why?','mia:Kopfschmerzen:Mein Kopf tut so weh.~jonas:Fieber:Ich habe neununddreißig Grad!~brandt:Husten:Entschuldigung, ich kann nicht … ich huste den ganzen Tag.','Rückenschmerzen','39 degrees is Fieber.','Ich habe Fieber.|I have a fever.'),
P('Your friend is ill. What do you wish them?','Gute Besserung!~Guten Appetit!~Gute Reise!','besser = better.','Gute Besserung!|Get well soon!'),
F('A message to the teacher. One word is wrong.','Ich kann nicht kommen, ich bin krank.',6,'habe','krank sein: ich bin krank.','leo'),
B('Mir geht es heute nicht so gut.','I’m not so well today.','Ich schlecht','“Mir geht es …”, never “ich bin gut”.'),
Z('Ich habe Kopfschmerzen und mein Hals tut weh.','I have a headache and my throat hurts.','“Schmerzen” starts with “shm”. “weh” is just “vay”.'),
V('doctor','theo','Karl Weiß','He’s grumpy, but this is your chance. Be kind.','Was? Sprechen Sie deutlich!',[
['Sie schon wieder. Was wollen Sie?|You again. What do you want?','Ask how he is. Politely.','Wie geht es Ihnen?',/wie geht es ihnen|wie gehts ihnen|wie geht es dem bein/,'“Wie geht es Ihnen?”',[[/wie geht es dir|wie gehts/,'Dir? Wir kennen uns nicht!|Dir? We don’t know each other!','Polite: “Wie geht es Ihnen?”']]],
['Schlecht! Alles tut weh!|Bad! Everything hurts!','Ask what exactly hurts.','Was tut weh?',/(was|wo) tut .*weh/,'“Was tut weh?”',[[/tun/,'Was TUT weh?|Was TUT weh?','“was” is singular: tut.']],'🤕'],
['Das Bein. Und … das Herz. Aber das ist egal.|My leg. And … my heart. But never mind.','Wish him well.','Gute Besserung!',/gute besserung|besserung/,'“Gute Besserung!”',null,'❤️‍🩹'],
['Danke. Sie sind sehr geduldig. Wie mein Bruder.|Thanks. You’re very patient. Like my brother.','He said “mein Bruder” himself. That’s progress.']])
],'On the bedside table lies the envelope. Unopened. Karl wrote on it:|Noch nicht. Ich habe Angst vor diesem Brief.|Not yet. I am afraid of this letter.',[
T('lina','Put your hand on the place that hurts and say it: [[Mein Bauch tut weh. Mein Rücken tut weh.]] Even without another word, a doctor will understand.','Mein Bauch tut *weh*.|My stomach hurts.~Meine Ohren tun *weh*.|My ears hurt.'),
P('“Ich habe Bauchschmerzen.”','My stomach hurts.~My back hurts.~I’m hungry.','der Bauch = belly.','Ich habe Bauchschmerzen.|I have a stomach ache.'),
P('“Wie geht’s?” You feel great. You say:','Mir geht es gut.~Ich bin gut.~Ich gehe gut.','“Ich bin gut” means you’re good at something.','Mir geht es gut.|I’m fine.'),
Y('My head hurts.','Mein Kopf tut weh.','der Kopf → mein.'),
B('Hast du Fieber?','Do you have a fever?','Bist die','haben + Fieber, no article.')]);

L(3,'At the doctor','Explain your problem to a doctor and understand the instructions.','brandt|The doctor’s questions|Seit wann haben Sie das?|How long have you had this?|PRAXIS',
'der Arzt|the doctor (man)~die Praxis|the doctor’s surgery~die Krankenkasse|the health insurance~das Rezept|the prescription~das Medikament|the medicine~die Tablette|the tablet~dreimal am Tag|three times a day~seit gestern|since yesterday~seit zwei Tagen|for two days~nach dem Essen|after meals~vor dem Schlafen|before sleeping~allergisch gegen|allergic to',[
S('Now you’ve caught something too. At the doctor’s.','brandt:Was fehlt Ihnen?|What’s wrong?~leo:Ich habe Halsschmerzen und Husten.|I have a sore throat and a cough.~brandt:Seit wann?|Since when?~leo:Seit drei Tagen.|For three days.','“Was fehlt Ihnen?” literally asks “What are you missing?” It means …','What’s wrong with you?~What have you lost?~Who is missing?','A doctor’s favourite question.'),
T('jonas','English says I have had a cough for three days. German uses the simple present and [[seit]]. [[Ich habe seit drei Tagen Husten.]] It’s still true, so it’s present.~After [[seit]], days get an n: [[seit zwei Tagen]], [[seit einer Woche]].','*seit* gestern|since yesterday~*seit* drei Tag*en*|for three days~*seit* ein*er* Woche|for a week'),
P('Listen to the doctor. How often do you take the tablets?','three times a day, after meals~twice a day, after meals~three times a day, before meals','dreimal = three times, nach = after.','dreimal am Tag|three times a day','Nehmen Sie die Tabletten dreimal am Tag, immer nach dem Essen.','brandt'),
R('What does the doctor say?','do it~don’t do it','Trinken Sie viel Tee.>0~Rauchen Sie nicht.>1~Bleiben Sie im Bett.>0~Nehmen Sie diese Tabletten.>0~Gehen Sie nicht zur Arbeit.>1~Machen Sie keinen Sport.>1','nicht and kein again. They save you a lot of trouble.','Bleiben Sie im Bett.|Stay in bed.'),
K('How many days off work do you get?','Ich schreibe Sie zehn Tage krank.','10','krankschreiben: the doctor signs you off work.','brandt','krankschreiben|to sign off sick'),
F('Leo fills in the form at the surgery. One word is wrong.','Ich habe seit zwei Tagen Fieber.',4,'Tage','seit zwei Tagen, with n.','leo'),
B('Ich bin allergisch gegen Nüsse.','I’m allergic to nuts.','habe mit','die Nuss, die Nüsse.'),
Z('Ich habe seit gestern Halsschmerzen.','I’ve had a sore throat since yesterday.','HALS-shmair-tsen. “seit” sounds like “zite”.'),
V('doctor','brandt','Dr. Sommer','Tell her what’s wrong. Like in the exam: what, since when, and one question.','Wie bitte? Sprechen Sie bitte lauter.',[
['Guten Morgen. Was fehlt Ihnen?|Good morning. What’s wrong?','Name two problems.','Ich habe Husten und Fieber.',/(husten|fieber|schmerzen|erkältung|tut weh|schnupfen|schlecht).*(husten|fieber|schmerzen|erkältung|tut weh|schnupfen|schlecht)/,'“Ich habe Husten und Fieber.”',[[/husten|fieber|schmerzen|weh|schnupfen/,'Noch etwas?|Anything else?','She wants two things: “… und …”.']],'🤒','kopfschmerzen halsschmerzen schnupfen'],
['Seit wann haben Sie das?|How long have you had it?','Answer with “seit”.','Seit drei Tagen.',/seit \S+/,'“Seit drei Tagen.”',[[/tage|gestern|woche/,'Seit …?|Since …?','Start with “seit”.']],'📅','zwei vier gestern einer woche tagen'],
['Ich gebe Ihnen Tabletten. Sind Sie allergisch?|I’ll give you tablets. Are you allergic?','No, you aren’t.','Nein, ich bin nicht allergisch.',/nein|nicht/,'“Nein, ich bin nicht allergisch.”',null,'💊'],
['Gut. Hier ist Ihr Rezept.|Good. Here’s your prescription.','Ask how often you must take the tablets.','Wie oft muss ich die Tabletten nehmen?',/wie oft|wie viele|wann .*nehmen/,'“Wie oft muss ich die Tabletten nehmen?”',null,'📄'],
['Zweimal am Tag, nach dem Essen. Gute Besserung!|Twice a day, after meals. Get well soon!','You survived a whole doctor’s visit in German.']])
],'In the waiting room, a woman in a blue jacket smiles at you:|Karl ist auch hier? Dann bleibe ich.|Karl is here too? Then I’ll stay.',[
T('lina','Three questions, always the same order. What? [[Husten.]] Since when? [[Seit Montag.]] How bad? [[Sehr stark.]]','seit Montag|since Monday~seit einer Woche|for a week~seit zwei Tagen|for two days'),
P('“zweimal am Tag”','twice a day~every second day~two o’clock','-mal = times.','zweimal am Tag|twice a day'),
P('The doctor writes it, the pharmacy reads it.','das Rezept~die Speisekarte~der Fahrplan','das Rezept is also a recipe!','das Rezept|the prescription, recipe'),
Y('since yesterday','seit gestern','seit = since.'),
B('Ich habe seit Montag Husten.','I’ve had a cough since Monday.','bin am','seit + day.')]);

L(4,'Appointments by phone','Make, move and cancel an appointment on the phone.','brandt|The practice line|Praxis Doktor Sommer, guten Tag!|Dr Sommer’s surgery, hello!|TERMIN',
'einen Termin machen|to make an appointment~absagen|to cancel~verschieben|to postpone~der Notfall|the emergency~dringend|urgent~Passt es Ihnen am Montag?|Does Monday suit you?~vormittags|in the mornings~nachmittags|in the afternoons~frei haben|to be free, have a slot~Auf Wiederhören!|Goodbye! (phone)~die Sprechstunde|the surgery hours~besetzt|engaged, busy',[
S('Leo phones the surgery.','brandt:Praxis Doktor Sommer, guten Tag!|Dr Sommer’s surgery, hello!~leo:Guten Tag, ich möchte einen Termin machen.|Hello, I’d like to make an appointment.~brandt:Passt es Ihnen am Donnerstag um zehn?|Does Thursday at ten suit you?~leo:Vormittags muss ich arbeiten. Geht es auch nachmittags?|I have to work in the mornings. Would the afternoon be possible?','What does Leo want?','an afternoon appointment~a morning appointment~to cancel','nachmittags = in the afternoon.'),
T('jonas','The phone is hard, because you can’t see hands or faces. So prepare three lines before you dial.~What you want: [[Ich möchte einen Termin.]] When you can: [[Am besten nachmittags.]] And the end: not [[Auf Wiedersehen]], but [[Auf Wiederhören]]. You don’t see each other, you hear each other.','Ich möchte einen Termin *machen*.|make an appointment~Ich möchte den Termin *absagen*.|cancel~Ich möchte den Termin *verschieben*.|postpone'),
R('Cancel or move it?','cancel~move','Ich kann leider nicht kommen.>0~Geht es auch am Freitag?>1~Ich muss den Termin absagen.>0~Können wir das verschieben?>1~Haben Sie später noch etwas frei?>1~Ich brauche den Termin nicht mehr.>0','absagen: finished. verschieben: a new time.','Ich muss den Termin absagen.|I have to cancel the appointment.'),
P('Listen to the machine. When is the surgery open on Fridays?','from 8 to 12~from 8 to 6~closed all day','freitags nur bis zwölf.','die Sprechstunde|the surgery hours','Unsere Sprechstunde ist Montag bis Donnerstag von acht bis achtzehn Uhr, freitags nur von acht bis zwölf Uhr.','brandt'),
K('The machine gives an emergency number. Type it.','Im Notfall wählen Sie bitte eins eins zwei.','112','112 is the emergency number in all of Europe.','jonas','der Notfall|the emergency'),
F('An email to the surgery. One word is wrong.','Ich möchte meinen Termin am Montag absagen.',2,'mein','der Termin → meinen.','leo'),
B('Haben Sie am Mittwoch noch etwas frei?','Do you still have anything free on Wednesday?','im einen','etwas frei = a free slot.'),
Z('Ich möchte bitte einen Termin machen.','I’d like to make an appointment, please.','“Termin” is ter-MEEN, stress at the end.'),
V('office','brandt','The receptionist','She’s fast and has two phones. You need an appointment for Karl, in the afternoon.','Hallo? Sind Sie noch da?',[
['Praxis Doktor Sommer, guten Tag!|Dr Sommer’s surgery, hello!','Greet her and say you’d like an appointment.','Guten Tag, ich möchte einen Termin machen.',/(möchte|brauche|hätte gern) .*termin/,'“Ich möchte einen Termin machen.”',[[/ein termin/,'Einen Termin, gern.|Einen Termin, gladly.','der Termin → einen.'],[/guten tag|hallo/,'Ja, guten Tag. Und?|Yes, hello. And?','Say why you’re calling.']],'📞'],
['Morgen um neun?|Tomorrow at nine?','That doesn’t work. Ask for the afternoon.','Das geht leider nicht. Geht es auch nachmittags?',/nachmittag/,'“Geht es auch nachmittags?”',[[/nicht|nein|leider/,'Wann passt es Ihnen?|When would suit you?','Offer something: “nachmittags”.']],'🌤️'],
['Dann am Donnerstag um Viertel nach drei.|Then Thursday at quarter past three.','Repeat it to be sure.','Donnerstag um Viertel nach drei, das passt gut.',/donnerstag.*(viertel nach drei|15|fünfzehn)|(viertel nach drei|15|fünfzehn).*donnerstag/,'“Donnerstag um Viertel nach drei.”',[[/viertel nach drei|passt/,'Und welcher Tag?|And which day?','Repeat day and time.'],[/viertel vor/,'Nach drei, nicht vor!|Past three, not to!','She said Viertel NACH drei.']],'🗓️'],
['Genau. Auf Wiederhören!|Exactly. Goodbye!','Say goodbye, the phone way.','Vielen Dank, auf Wiederhören!',/wiederhören/,'“Auf Wiederhören!”',[[/wiedersehen|tschüss/,'Wir sehen uns doch gar nicht!|But we can’t even see each other!','On the phone: Auf Wiederhören.']],'👋'],
['Tut, tut, tut …|Beep, beep, beep …','Phone calls in German: the final fear, gone.']])
],'In the appointment book, on the line below Karl’s name:|Anna Berg, fünfzehn Uhr dreißig. Zufall?|Anna Berg, 3.30 pm. Coincidence?',[
T('lina','Three verbs for your diary. [[machen]]: a new one. [[verschieben]]: another time. [[absagen]]: no more.','einen Termin *machen*|make~einen Termin *verschieben*|move~einen Termin *absagen*|cancel'),
P('How do you say goodbye on the phone?','Auf Wiederhören!~Auf Wiedersehen!~Willkommen!','hören = to hear.','Auf Wiederhören!|Goodbye! (phone)'),
P('“dringend” means …','urgent~cheap~late','Es ist dringend! = It’s urgent!','dringend|urgent'),
Y('I need an appointment.','Ich brauche einen Termin.','der Termin → einen.'),
B('Passt es Ihnen am Dienstag?','Does Tuesday suit you?','Sie im','es passt mir, es passt Ihnen.')]);

L(5,'Good advice','Boss round: tell people what they should do, with sollen and commands.','theo|Boss: the stubborn cook|Was soll ich machen?|What should I do?|RAT',
'sollen|should, to be supposed to~du sollst|you should~der Rat|the advice~Sport machen|to do sport~viel Wasser trinken|to drink a lot of water~weniger|less~mehr|more~sich ausruhen|to rest~gesund essen|to eat healthily~Pass auf dich auf!|Take care of yourself!~vorsichtig|careful~Keine Sorge!|Don’t worry!',[
S('The doctor has just left Karl’s room.','leo:Was hat die Ärztin gesagt?|What did the doctor say?~theo:Ich soll viel schlafen und nicht kochen. Nicht kochen!|I should sleep a lot and not cook. Not cook!~leo:Und was machen Sie?|And what are you doing?~theo:Ich schreibe Rezepte.|I’m writing recipes.','Does Karl follow the doctor’s advice?','Not really. He’s working on recipes.~Yes, he’s asleep.~Yes, but he’s bored.','Ich soll = somebody told me to.'),
T('jonas','[[sollen]] means somebody else has an opinion about your life. [[Ich soll mehr schlafen]]: the doctor says so.~To give advice to a friend, use the short command. Take [[du trinkst]], cut off [[du]] and [[st]]: [[Trink mehr Wasser!]]','Ich *soll* viel schlafen.|I’m supposed to sleep a lot.~*Trink* mehr Wasser!|Drink more water!~*Iss* weniger Zucker!|Eat less sugar!'),
I('One more helper verb, the easiest.','soll','mehr schlafen','lina','ich::me~du:st:a friend~er::he~wir:en:we','ich soll, er soll: no ending. No vowel change at all.','Du sollst mehr schlafen.|You should sleep more.'),
R('Good advice for a sick friend?','good~bad','Trink viel Tee!>0~Geh in die Disco!>1~Bleib im Bett!>0~Arbeite mehr!>1~Ruf den Arzt an!>0~Iss nur Schokolade!>1','Friend commands: no du, no -st.','Bleib im Bett!|Stay in bed!'),
P('Your friend works too much. You say:','Arbeite weniger!~Arbeitest weniger!~Arbeiten du weniger!','arbeiten keeps its e: Arbeite!','Arbeite weniger!|Work less!'),
F('A recipe for good health. One word is wrong.','Du sollst mehr Obst und Gemüse essen.',1,'soll','du → sollst.'),
B('Trink bitte nicht so viel Kaffee!','Please don’t drink so much coffee!','Trinkst viele','Command: Trink!'),
Z('Du sollst viel trinken und dich ausruhen.','You should drink a lot and rest.','“sollst”: say all the letters at the end, l-s-t.'),
V('doctor','theo','Karl Weiß','Boss round. He wants to leave the hospital tonight. Change his mind. He now lets you say du!','Nein, nein, nein!',[
['Ich gehe heute nach Hause! Und sag bitte du zu mir.|I’m going home today! And please call me du.','No! Tell him to stay in bed.','Bleib im Bett!',/bleib .*(bett|hier|krankenhaus)|du sollst .*bleiben|du musst .*bleiben/,'“Bleib im Bett!”',[[/bleiben sie/,'Du! Ich habe „du“ gesagt.|Du! I said “du”.','To a friend: “Bleib!”'],[/bleibst/,'Bleib!|Bleib!','Cut off -st: Bleib!']],'🛏️'],
['Hier ist es langweilig. Was soll ich denn machen?|It’s boring here. What am I supposed to do?','Give him an idea: read, sleep, write, call somebody …','Lies ein Buch!',/(lies|schlaf|schreib|ruf|hör|trink|iss|sieh|mach|spiel|du sollst|du kannst)/,'“Lies ein Buch!” or “Schreib einen Brief!”',[[/lese|lesen/,'Lies!|Lies!','lesen is special: Lies!']],'📖','lies schreib ruf schlaf brief'],
['Hm. Und dieser Brief von meinem Bruder? Was meinst du?|Hm. And this letter from my brother? What do you think?','Tell him to read it: “Lies …”','Lies den Brief!',/(lies|öffne|mach) .*brief|du sollst .*(lesen|öffnen)/,'“Lies den Brief!”',[[/der brief/,'Den Brief?|Den Brief?','der Brief → den.']],'✉️'],
['Vielleicht. Aber erst muss ich wissen: Was machst du eigentlich beruflich?|Maybe. But first I need to know: what do you actually do for a living?','He stays in bed, calls you du and thinks about the letter. Boss defeated.']])
],'At night a nurse finds Karl in the hospital kitchen. She writes:|Patient Weiß kocht wieder. Die Suppe ist sehr gut.|Patient Weiß is cooking again. The soup is very good.',[
T('lina','Say it like a good friend. [[Schlaf gut! Iss etwas! Trink Tee!]] One verb is enough, and the tone does the rest.','Schlaf gut!|Sleep well!~Ruf mich an!|Call me!~Komm gut nach Hause!|Get home safely!'),
P('“Ich soll weniger arbeiten.” Who had the idea?','somebody else, like a doctor~I did~nobody','sollen = other people’s wishes.','Ich soll weniger arbeiten.|I’m supposed to work less.'),
P('The friend command for “kommen” is …','Komm!~Kommst!~Kommen!','No du, no -st.','Komm!|Come!'),
Y('Drink more water!','Trink mehr Wasser!','To a friend: Trink!'),
B('Du sollst mehr schlafen.','You should sleep more.','soll schläfst','du sollst, schlafen at the end.')]);
