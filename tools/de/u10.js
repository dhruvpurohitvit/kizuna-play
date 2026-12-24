L(1,'Jobs','Talk about jobs, workplaces and what people do there.','theo|What do you do?|Wo arbeitest du?|Where do you work?|BERUFE',
'die Arbeit|the work~die Firma|the company~das Büro|the office~der Chef|the boss (man)~die Chefin|the boss (woman)~der Kollege|the colleague (man)~die Kollegin|the colleague (woman)~der Mechaniker|the mechanic~die Krankenschwester|the nurse~der Kellner|the waiter~verdienen|to earn~arbeitslos|unemployed',[
C('Listen to what they do, and guess their job.','mia:Krankenschwester:Ich helfe kranken Menschen. Oft auch in der Nacht.~jonas:Mechaniker:Ich repariere Autos.~brandt:Lehrerin:Ich arbeite in einer Schule. Ich habe viele Kinder!','Köchin','Nobody named the job. The verb and the place told you.','Ich repariere Autos.|I repair cars.'),
T('lina','Three little words for work. [[als]] plus your job: [[Ich arbeite als Kellner.]] [[bei]] plus the company: [[Ich arbeite bei Siemens.]] [[in]] plus the building: [[Ich arbeite in einem Büro.]]~With these three, you can describe any job, even if you don’t know its name.','Ich arbeite *als* Kellner.|as a waiter~Ich arbeite *bei* BMW.|at BMW (company)~Ich arbeite *im* Büro.|in the office'),
R('als, bei or im?','als~bei~im','… Verkäuferin>0~… Siemens>1~… Krankenhaus>2~… Koch>0~… Büro>2~… einer Firma>1','Job: als. Company: bei. Building: im.','Ich arbeite als Koch.|I work as a cook.'),
P('“Er ist arbeitslos.”','He has no job at the moment.~He works a lot.~He’s on holiday.','-los = without. arbeitslos, kostenlos.','kostenlos|free of charge'),
K('What does she earn an hour, in euros?','Ich verdiene achtzehn Euro pro Stunde.','18','pro Stunde = per hour.','mia','pro Stunde|per hour'),
F('Leo’s profile on a job website. One word is wrong.','Ich arbeite als Kellner in einem Café.',2,'wie','work AS something: als.','leo'),
B('Meine Chefin ist sehr nett.','My boss is very nice. (woman)','Mein Chef','die Chefin → meine.'),
Z('Ich arbeite als Verkäufer bei einer kleinen Firma.','I work as a shop assistant at a small company.','“Verkäufer” starts with an F sound: fair-KOY-fer.'),
V('doctor','theo','Karl Weiß','He wants to know who keeps visiting him. Tell him about your job, real or invented.','Hm? Wie bitte?',[
['Also, was machst du beruflich?|So, what do you do for a living?','Say it with “als” or “Ich bin …”.','Ich arbeite als Kellner.',/ich (arbeite als|bin) \S+/,'“Ich arbeite als …” or “Ich bin …”',[[/arbeite wie/,'Als!|Als!','As a … = als.']],'💼','kellner student studentin lehrer lehrerin verkäufer ingenieur'],
['Interessant. Und wo?|Interesting. And where?','Say the place: “in”, “im” or “bei”.','In einem Café in Berlin.',/(in|im|bei|an) .*\S+/,'“In einem Café” or “Bei einer Firma”.',null,'📍'],
['Wie sind deine Kollegen?|What are your colleagues like?','Say they’re nice.','Meine Kollegen sind nett.',/(sind|sehr) .*(nett|gut|super|toll|lustig|freundlich)/,'“Meine Kollegen sind nett.”',[[/ist nett/,'Ist? Nur einer?|Is? Only one?','Several colleagues → sind.']],'😊','lustig freundlich'],
['Gut. Kollegen sind wichtig. Ich brauche auch welche!|Good. Colleagues are important. I need some too!','Karl is planning something. You can hear it.']])
],'On Karl’s pillow, a drawing of a house with tables and lamps:|Restaurant Zwei Brüder. Mein alter Traum.|Restaurant Two Brothers. My old dream.',[
T('jonas','Describe your job in three steps: what, for whom, where. [[Ich arbeite als Lehrer, bei einer Sprachschule, in Köln.]]','*als* Lehrer|what~*bei* einer Schule|for whom~*in* Köln|where'),
P('“Ich arbeite ___ Kellnerin.”','als~bei~im','Job → als.','Ich arbeite als Kellnerin.|I work as a waitress.'),
P('The person who works with you is your …','Kollege~Chef~Kunde','der Kollege, die Kollegin.','der Kollege|the colleague'),
Y('I work in an office.',['Ich arbeite in einem Büro.','Ich arbeite im Büro.'],'das Büro → in einem Büro.'),
B('Wo arbeitest du?','Where do you work?','arbeite Wer','arbeiten: du arbeitest.')]);

L(2,'A normal work day','Describe a working day from start to finish, with times.','mia|From nine to five|Wann fängst du an?|When do you start?|FEIERABEND',
'anfangen|to start~aufhören|to stop~die Pause|the break~der Feierabend|the end of the working day~die Besprechung|the meeting~telefonieren|to be on the phone~eine E-Mail schreiben|to write an e-mail~der Drucker|the printer~von neun bis fünf|from nine to five~zuerst|first~danach|after that~zum Schluss|finally',[
S('Mia has a new job at Anna’s museum.','leo:Wie ist dein Tag im Museum?|What’s your day like at the museum?~mia:Ich fange um neun an. Zuerst schreibe ich E-Mails.|I start at nine. First I write e-mails.~leo:Und danach?|And after that?~mia:Danach zeige ich Kindern die Bilder. Um fünf habe ich Feierabend!|After that I show the paintings to children. At five I’m done!','What does Mia do after the e-mails?','She shows paintings to children.~She has a break.~She goes home.','der Feierabend: there’s no English word for that good feeling.'),
T('jonas','When you tell a story, you need four signposts. [[Zuerst, dann, danach, zum Schluss.]] First, then, after that, finally.~They take first place, so the verb comes right after them. [[Danach habe ich Pause.]] Never [[danach ich habe]].','*Zuerst* lese ich E-Mails.|First~*Dann* telefoniere ich.|Then~*Danach* mache ich Pause.|After that~*Zum Schluss* gehe ich nach Hause.|Finally'),
R('Morning or end of the day?','start~end','Ich fange an.>0~Ich habe Feierabend.>1~Zuerst trinke ich Kaffee.>0~Zum Schluss mache ich das Licht aus.>1~Ich höre um sechs auf.>1~Ich mache den Computer an.>0','anfangen / aufhören, anmachen / ausmachen.','Ich höre um sechs auf.|I finish at six.'),
P('“von neun bis fünf”','from nine to five~at nine or five~nine to five people','von … bis …','von neun bis fünf|from nine to five'),
F('A message from the boss. One word is wrong.','Die Besprechung fängt um zehn Uhr an.',2,'fangt','sie fängt … an, with two dots.','brandt'),
B('Danach habe ich eine Besprechung.','After that I have a meeting.','bin ein','danach, verb, ich.'),
D('Zuerst mache ich Kaffee, dann schreibe ich E-Mails.','First I make coffee, then I write e-mails.','Verb second, twice.'),
Z('Ich arbeite von neun bis fünf und mache um zwölf Pause.','I work from nine to five and have a break at twelve.','“Pause” is POW-zuh, with “ow” as in “cow”.'),
V('cafe','mia','Mia','First day over! She asks about yours. Tell the story in the right order.','Was? Erzähl noch mal!',[
['Hallo! Wann fängst du morgens an?|Hi! When do you start in the morning?','Say a time, and don’t lose the “an”.','Ich fange um acht an.',/fange .*an$/,'“Ich fange um acht an.”',[[/anfange/,'Ich fange … an!|Ich fange … an!','Cut the verb in two.'],[/fange/,'Du fängst … was?|You … what?','Finish with “an”.'],[/^um/,'Ganzer Satz, bitte!|Whole sentence, please!','“Ich fange um … an.”']],'⏰','neun sieben halb zehn'],
['Und was machst du zuerst?|And what do you do first?','Start with “Zuerst”.','Zuerst schreibe ich E-Mails.',/zuerst (?!ich)\S+ ich/,'“Zuerst schreibe ich E-Mails.”',[[/zuerst ich/,'Zuerst … schreibe ich!|Zuerst … schreibe ich!','Verb in second place.']],'📧','trinke lese mache telefoniere kaffee'],
['Und danach?|And after that?','One more thing, with “Danach”.','Danach habe ich eine Pause.',/danach (?!ich)\S+ ich/,'“Danach mache ich Pause.”',[[/danach ich/,'Danach … mache ich!|Danach … mache ich!','Verb in second place.']],'🥪','mache esse arbeite'],
['Und jetzt ist Feierabend! Prost!|And now the working day is over! Cheers!','You told a story in the right order. That’s real German.']])
],'In the museum’s cellar, Mia finds a box with a label:|Weiß und Berg, neunzehnhundertachtundachtzig. Bitte nicht wegwerfen!|Weiß and Berg, 1988. Please don’t throw away!',[
T('lina','Four fingers, four words. [[Zuerst, dann, danach, zum Schluss.]] Tell me how you make tea with them. It works for everything.','Zuerst *koche ich* Wasser.|First I boil water.~Dann *nehme ich* den Tee.|Then I take the tea.'),
P('“Feierabend” is …','the time after work~a public holiday~a party','Schönen Feierabend! = Have a nice evening!','Schönen Feierabend!|Enjoy your evening off!'),
P('Which is right?','Dann gehe ich nach Hause.~Dann ich gehe nach Hause.~Dann nach Hause ich gehe.','Verb second.','Dann gehe ich nach Hause.|Then I go home.'),
Y('First I drink coffee.','Zuerst trinke ich Kaffee.','Zuerst, verb, ich.'),
B('Ich höre um fünf Uhr auf.','I finish at five o’clock.','aufhöre an','aufhören → höre … auf.')]);

L(3,'In the course','Understand and use the language of the classroom.','brandt|Back at school|Haben Sie eine Frage?|Do you have a question?|KLASSE',
'die Aufgabe|the task~die Frage|the question~die Antwort|the answer~das Wort|the word~der Satz|the sentence~lesen|to read~schreiben|to write~hören|to listen~ankreuzen|to tick~ausfüllen|to fill in~verstehen|to understand~Was bedeutet das?|What does that mean?',[
S('Frau Wolf hands out a test.','brandt:Lesen Sie den Text und kreuzen Sie an: richtig oder falsch.|Read the text and tick: true or false.~leo:Entschuldigung, was bedeutet dieses Wort?|Excuse me, what does this word mean?~brandt:„Ankreuzen“? Machen Sie ein Kreuz. So!|“Ankreuzen”? Make a cross. Like this!','What should Leo do?','read and tick true or false~write a text~listen to a dialogue','das Kreuz = the cross. ankreuzen = to tick a box.'),
T('jonas','In the exam nobody translates the instructions for you. So these words must sit perfectly. [[Kreuzen Sie an]]: tick the box. [[Füllen Sie aus]]: fill in the form. [[Schreiben Sie]]: write.~And [[richtig]] or [[falsch]]: true or false. You’ll see those two on every single page.','Kreuzen Sie *an*!|Tick!~Füllen Sie das Formular *aus*!|Fill in the form!~*richtig* oder *falsch*?|true or false?'),
R('Which skill do you need?','read~listen~write','Lesen Sie den Text.>0~Schreiben Sie eine E-Mail.>2~Sie hören jeden Text zweimal.>1~Füllen Sie das Formular aus.>2~Sehen Sie die Anzeigen an.>0~Hören Sie die Ansage.>1','“zweimal” in Listening means you hear it twice.','Sie hören den Text zweimal.|You hear the text twice.'),
P('You don’t know a word. You ask:','Was bedeutet das?~Wie geht das?~Wo ist das?','bedeuten = to mean.','Was bedeutet das?|What does that mean?'),
P('How do you ask for a German word?','Wie heißt das auf Deutsch?~Wie bist das in Deutsch?~Was ist das nach Deutsch?','auf Deutsch, always “auf”.','Wie heißt das auf Deutsch?|What’s that in German?'),
F('On the whiteboard. One word is wrong.','Schreiben Sie bitte einen Satz mit diesem Wort.',3,'ein','der Satz → einen Satz.','brandt'),
B('Ich verstehe die Frage nicht.','I don’t understand the question.','kein verstehen','nicht at the end.'),
Z('Entschuldigung, ich habe eine Frage.','Excuse me, I have a question.','“Frage” is FRAH-guh. Say it before you’re lost, not after.'),
V('school','brandt','Frau Wolf','The practice test starts in a minute. Ask everything now. During the exam it’s too late.','Bitte? Ich verstehe Sie nicht.',[
['Haben Sie noch Fragen zum Test?|Any questions about the test?','Say you have a question.','Ja, ich habe eine Frage.',/ich habe .*frage/,'“Ich habe eine Frage.”',[[/ein frage/,'Eine Frage, gern!|Eine Frage, gladly!','die Frage → eine.']],'✋'],
['Gern. Was möchten Sie wissen?|Sure. What would you like to know?','Ask what “ankreuzen” means.','Was bedeutet „ankreuzen“?',/was (bedeutet|heißt|ist) .*ankreuzen/,'“Was bedeutet ankreuzen?”',null,'❎','ankreuzen'],
['Das ist ein Kreuz im Kästchen. Noch eine Frage?|That’s a cross in the box. Another question?','Ask how often you hear the text: “Wie oft …?”','Wie oft hören wir den Text?',/wie oft/,'“Wie oft hören wir den Text?”',null,'🎧'],
['Teil eins und drei hören Sie zweimal, Teil zwei nur einmal. Viel Erfolg!|You hear parts one and three twice, part two only once. Good luck!','Now the exam instructions are your friends. And that rule is the real one.']])
],'On the back of your test, in red ink:|Sehr gut! Mein Vater hatte recht. Sie finden Karl. A. Wolf|Very good! My father was right. You will find Karl. A. Wolf',[
T('lina','Five verbs for every classroom: [[lesen, hören, schreiben, sprechen, ankreuzen]]. Mime them once and you’ll never forget.','lesen|read~hören|listen~schreiben|write~ankreuzen|tick'),
P('“Füllen Sie das Formular aus!”','Fill in the form!~Tick the form!~Read the form!','ausfüllen = to fill in.','das Formular ausfüllen|to fill in the form'),
P('The opposite of “richtig” is …','falsch~nein~schlecht','richtig oder falsch.','falsch|wrong, false'),
Y('I don’t understand.',['Ich verstehe nicht.','Ich verstehe das nicht.'],'nicht at the end.'),
B('Können Sie das bitte buchstabieren?','Can you spell that, please?','buchstabiert den','Verb at the end.')]);

L(4,'Filling in forms','Fill in any form: name, address, date of birth, signature.','jonas|Paper Germany|Haben Sie Ihren Ausweis?|Do you have your ID?|FORMULAR A1',
'das Formular|the form~der Vorname|the first name~der Familienname|the surname~die Adresse|the address~die Postleitzahl|the postcode~das Geburtsdatum|the date of birth~der Geburtsort|the place of birth~die Staatsangehörigkeit|the nationality~ledig|single~die Unterschrift|the signature~der Ausweis|the ID card~männlich, weiblich|male, female',[
T('jonas','The first part of the writing exam is a form with five gaps. Five points, if you know the words.~The trap is the name. [[Name]] or [[Familienname]] is the surname. [[Vorname]] is the first name. Many people lose a point right there.','*Vor*name: Anna|first name~*Familien*name: Berg|surname~*Geburts*datum: dritter Mai 1964|date of birth'),
S('At the hospital reception. Karl needs a new form.','jonas:Wie ist sein Geburtsdatum?|What’s his date of birth?~leo:Der dritte Mai neunzehnhundertvierundsechzig.|The third of May 1964.~jonas:Und der Geburtsort?|And the place of birth?~leo:Berlin.|Berlin.','What goes in the box “Geburtsort”?','Berlin~3.5.1964~Weiß','der Ort = the place.'),
R('Which box does it go in?','Name~Adresse','Vorname>0~Postleitzahl>1~Familienname>0~Straße>1~Hausnummer>1~Nachname>0~Wohnort>1','Nachname = Familienname = surname.','der Wohnort|the place where you live'),
K('Type the postcode.','Die Postleitzahl ist fünf null sechs sechs sieben.','50667','German postcodes have five digits. 50667 is the centre of Cologne.','brandt','die Postleitzahl|the postcode'),
P('Anna isn’t married. On the form she ticks …','ledig~verheiratet~weiblich','ledig = single, geschieden = divorced.','ledig|single'),
P('At the bottom: “Unterschrift”. What do you do?','sign your name~write the date~tick a box','unterschreiben = to sign.','unterschreiben|to sign'),
F('A form with a mistake. One word is wrong.','Meine Adresse ist Mondstraße neun in Köln.',0,'Mein','die Adresse → meine.','leo'),
B('Bitte unterschreiben Sie hier.','Please sign here.','schreiben unter','unterschreiben does not split!'),
V('office','jonas','The man at counter four','Register Karl’s address. Without this form nothing exists in Germany.','Bitte noch einmal. Ich muss das schreiben.',[
['Der Nächste! Familienname?|Next! Surname?','Karl’s surname.','Weiß.',/weiß/,'“Weiß.”',[[/karl/,'Das ist der Vorname!|That’s the first name!','Familienname = surname: Weiß.']],'📝','weiß'],
['Vorname?|First name?','And now the other one.','Karl.',/karl/,'“Karl.”',[[/weiß/,'Das habe ich schon.|I already have that.','Vorname = first name.']],'📝'],
['Geburtsdatum?|Date of birth?','The third of May 1964. Day and month are enough.','Der dritte Mai.',/dritte(r|n)? (mai|fünfte)|3 5|3 mai/,'“Der dritte Mai.”',[[/mai drei|mai/,'Welcher Tag?|Which day?','“Der dritte Mai.”']],'🎂'],
['Und die Adresse?|And the address?','Mondstraße nine, Cologne.','Mondstraße neun in Köln.',/mondstraße (neun|9)/,'“Mondstraße neun.”',[[/neun mondstraße/,'Mondstraße neun!|Mondstraße neun!','In German the number comes after the street.']],'🏠','mondstraße'],
['Gut. Und hier bitte unterschreiben. Das macht zwölf Euro.|Good. And please sign here. That’s twelve euros.','You beat German paperwork. Nothing can stop you now.']]),
Z('Mein Familienname ist Weiß, W, E, I, Eszett.','My surname is Weiß, W, E, I, sharp S.','The letter ß is called “Eszett”. In capitals it often becomes SS.')
],'On the form, under “Familie”, Karl has written by himself:|Ein Bruder. Ich habe ihn dreißig Jahre nicht gesehen.|One brother. I haven’t seen him for thirty years.',[
T('lina','Read every form word backwards. [[Geburts-Ort]]: the [[Ort]], the place, of your [[Geburt]], your birth. [[Post-Leit-Zahl]]: the [[Zahl]], the number, for the post.','das Geburts*datum*|birth date~der Geburts*ort*|birth place~die Postleit*zahl*|post number'),
P('Mia Berg. Her Vorname is …','Mia~Berg~Mia Berg','vor = before: the name in front.','der Vorname|the first name'),
P('“Geburtsdatum: ___”','12.8.1999~Hamburg~verheiratet','das Datum = the date.','das Geburtsdatum|the date of birth'),
Y('the address','die Adresse','With dd? No: Adresse has one d and two s.'),
B('Was ist Ihr Geburtsort?','What is your place of birth?','Wer deine','der Ort → Ihr.')]);

L(5,'Short e-mails','Boss round: write a short message with greeting, three points and an ending.','mia|Boss: the invitation|Kannst du die E-Mail schreiben?|Can you write the e-mail?|LIEBE GRÜSSE',
'Liebe Anna,|Dear Anna, (to a woman)~Lieber Karl,|Dear Karl, (to a man)~Sehr geehrte Damen und Herren,|Dear Sir or Madam,~Viele Grüße|Best wishes~Mit freundlichen Grüßen|Yours sincerely~die Einladung|the invitation~einladen|to invite~antworten|to answer~der Betreff|the subject line~danke für|thank you for~Bis bald!|See you soon!',[
T('lina','The writing exam gives you three points and wants about thirty words. That’s only four or five short sentences.~It’s a sandwich. On top the greeting: [[Liebe Anna]] or [[Lieber Karl]]. At the bottom [[Viele Grüße]] and your name. In the middle, one sentence for each point.','*Liebe* Anna,|to a woman~*Lieber* Karl,|to a man~*Viele Grüße*|the ending'),
R('To a friend or to an office?','friend~office','Liebe Mia,>0~Sehr geehrte Frau Berg,>1~Viele Grüße>0~Mit freundlichen Grüßen>1~Lieber Paul,>0~Sehr geehrte Damen und Herren,>1','Never mix: friendly top, friendly bottom.','Sehr geehrte Frau Berg,|Dear Ms Berg,'),
R('Liebe or Lieber?','Liebe~Lieber','Anna>0~Karl>1~Mama>0~Papa>1~Mia und Paul>0~Herr Schneider>1','Several people take Liebe too.','Lieber Papa,|Dear Dad,'),
S('You and Mia write the invitation for the third of May.','mia:Liebe Anna, wir machen am dritten Mai eine Party.|Dear Anna, we’re having a party on the third of May.~leo:Sie beginnt um acht Uhr im Café Mond.|It starts at eight at Café Mond.~mia:Kannst du kommen? Bitte antworte bald!|Can you come? Please answer soon!','Which three points are in the message?','what, when and where, a question~price, food, music~name, age, address','Three points, three or four sentences. Exactly like the exam.'),
P('Your message must answer: “Why are you writing?” What’s a good first sentence?','Ich mache am Samstag eine Party.~Wie heißt du?~Tschüss!','Start with the reason.','Ich mache am Samstag eine Party.|I’m having a party on Saturday.'),
F('The end of an email. One word is wrong.','Ich lade dich herzlich zu meiner Party ein.',7,'an','einladen → lade … ein.'),
B('Vielen Dank für deine Einladung.','Thank you very much for your invitation.','dein mit','die Einladung → deine.'),
Y('See you soon! (at the end of a message)','Bis bald!','bald = soon.'),
V('home','mia','Mia, at the keyboard','Boss round. She types, you dictate. Karl must get this e-mail.','Moment, zu schnell!',[
['Okay, ich schreibe an Karl. Wie fange ich an?|OK, I’m writing to Karl. How do I start?','Dictate the greeting.','Lieber Karl',/lieber karl/,'“Lieber Karl,”',[[/liebe karl/,'Karl ist ein Mann!|Karl is a man!','To a man: Lieber.'],[/hallo karl|hallo/,'Ein bisschen schöner!|A bit nicer!','“Lieber Karl”']],'⌨️'],
['Und warum schreiben wir?|And why are we writing?','The party, on the third of May.','Wir machen am dritten Mai eine Party.',/(wir|ich) (machen|mache|feiern|haben) .*(party|geburtstag|fest)|am dritten mai .*(party|feiern|geburtstag)/,'“Wir machen am dritten Mai eine Party.”',[[/party/,'Und wann?|And when?','“am dritten Mai”']],'🎈'],
['Gut. Und was soll er tun?|Good. And what should he do?','Ask him to come, or to answer.','Kannst du kommen?',/(kannst|möchtest) du .*(kommen|antworten)|bitte (komm|antworte|antwort)|komm bitte/,'“Kannst du kommen?” or “Bitte antworte bald!”',[[/können sie/,'Karl und du, ihr sagt doch „du“.|But Karl and you say “du”.','“Kannst du kommen?”']],'❓'],
['Perfekt. Und der Schluss?|Perfect. And the ending?','A friendly ending.','Viele Grüße',/(viele|liebe|herzliche) grüße|bis bald/,'“Viele Grüße”',[[/mit freundlichen/,'Zu formell für einen Freund!|Too formal for a friend!','Friends get “Viele Grüße”.']],'💌'],
['Fertig! Ich drücke auf „Senden“ …|Done! I’m pressing “send” …','Greeting, three points, ending. That’s ten points in the exam.']])
],'One minute later, Mia’s phone buzzes:|Liebe Mia, ich komme nicht. Aber danke. Karl|Dear Mia, I’m not coming. But thank you. Karl',[
T('jonas','Learn one e-mail by heart and change the words. [[Liebe Anna, ich habe am Samstag Geburtstag. Kommst du? Viele Grüße.]] Done.','Liebe Anna,|greeting~ich habe am Samstag Geburtstag. Kommst du?|the points~Viele Grüße|ending'),
P('“___ Papa, danke für das Geschenk!”','Lieber~Liebe~Liebes','To a man: Lieber.','Lieber Papa,|Dear Dad,'),
P('How do you end a letter to an office?','Mit freundlichen Grüßen~Bis bald!~Liebe Grüße und Küsse','Formal top, formal bottom.','Mit freundlichen Grüßen|Yours sincerely'),
Y('Thank you for the invitation.',['Danke für die Einladung.','Vielen Dank für die Einladung.'],'für die Einladung.'),
B('Ich komme gern zu deiner Party.','I’d love to come to your party.','dein nach','zu + die Party → zu deiner Party.')]);
