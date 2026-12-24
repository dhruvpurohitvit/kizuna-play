L(1,'Family','Name the people in a family and ask who is who in a photo.','mia|The photo on your desk|Wer ist das?|Who is that?|FAMILIE',
'die Familie|the family~die Mutter|the mother~der Vater|the father~die Eltern|the parents~der Bruder|the brother~die Schwester|the sister~der Sohn|the son~die Tochter|the daughter~das Kind|the child~die Großeltern|the grandparents~Wer ist das?|Who is that?',[
S('Mia picks up the old photo from your desk.','mia:Wer ist das?|Who is that?~leo:Das ist Herr Weiß. Und das ist seine Mutter.|That’s Mr Weiß. And that’s his mother.~mia:Und der Mann hier?|And the man here?~leo:Das ist sein Bruder. Er heißt Karl.|That’s his brother. His name is Karl.','Who is Karl?','Herr Weiß’s brother~Herr Weiß’s father~Mia’s brother','“Bruder” sounds almost like “brother”.'),
T('lina','You already know half of the family. [[Mutter]], [[Vater]], [[Bruder]], [[Schwester]]: say them slowly and you hear English.~Now the pairs. Boy and girl, father and mother. Learn them as couples, they stay in your head longer.','die Mutter, der Vater|mother, father~die Schwester, der Bruder|sister, brother~die Tochter, der Sohn|daughter, son'),
R('Man or woman?','der (man)~die (woman)','Mutter>1~Bruder>0~Tochter>1~Vater>0~Schwester>1~Sohn>0','In a family, der goes with men and die with women.','die Tochter|the daughter'),
C('Three people talk about their families. Who has what?','mia:zwei Brüder:Ich habe zwei Brüder.~leo:eine Schwester:Ich habe eine Schwester. Sie heißt Emma.~brandt:drei Kinder:Ich habe drei Kinder.','keine Kinder','“Ich habe” is “I have”. Two brothers: Brüder, with ü.','Ich habe eine Schwester.|I have a sister.'),
P('Your mother and your father together are your …','Eltern~Kinder~Großeltern','die Eltern is always plural.','die Eltern|the parents'),
D('Das ist meine Mutter.','This is my mother.','Nouns always take a capital: Mutter.'),
B('Das ist mein Bruder.','That’s my brother.','meine Schwester','mein for a man, meine for a woman.'),
Z('Ich habe eine Schwester und einen Bruder.','I have a sister and a brother.','Say “sch” like “sh”. The end of “Schwester” is a soft “uh”, not a hard R.'),
V('school','mia','Mia','Mia wants to know everything about your family. Any answer is fine, as long as it’s German.','Wie bitte?',[
['Hast du Geschwister?|Do you have brothers and sisters?','Tell her about a brother or a sister, or say you have none.','Ich habe eine Schwester.',/ich habe (eine?n?|zwei|drei|vier|keine) \S+/,'“Ich habe eine Schwester”, “einen Bruder” or “keine Geschwister”.',[[/ich bin/,'Du bist … eine Schwester?|You are … a sister?','To have is “haben”: ich habe.']],'','bruder brüder schwestern geschwister keine einen'],
['Schön! Und wie heißt deine Mutter?|Nice! And what’s your mother’s name?','Say her name. Start with “Meine Mutter heißt …” or “Sie heißt …”.','Meine Mutter heißt Anna.',/(mutter|sie|mama) (heißt|ist) \S+/,'“Meine Mutter heißt …”',[[/heiße|heißen/,'Deine Mutter … heißt!|Your mother … heißt!','She → -t: sie heißt.']],'❤️'],
['Und wer ist das hier, auf dem Foto?|And who is this here, in the photo?','It’s Karl, Herr Weiß’s brother. Say who he is: “Das ist …”','Das ist Karl. Er ist der Bruder von Herrn Weiß.',/(das|er) ist .*(karl|bruder)/,'“Das ist Karl” or “Das ist der Bruder”.',[[/sie ist/,'Sie? Das ist ein Mann!|She? That’s a man!','A man is “er”.']]],
['Karl? Den Namen kenne ich nicht …|Karl? I don’t know that name …','You can now walk through any family photo.']])
],'Under the photo, a line in pencil:|Mein Bruder Karl. Wo bist du?|My brother Karl. Where are you?',[
T('jonas','Draw a small tree. At the top the [[Großeltern]], in the middle the [[Eltern]], at the bottom the [[Kinder]].','die Großeltern|grandparents~die Eltern|parents~die Kinder|children'),
P('Who is “die Tochter”?','the daughter~the sister~the mother','Tochter and daughter come from the same old word.','die Tochter|the daughter'),
R('Which generation?','parents~children','der Vater>0~die Tochter>1~der Sohn>1~die Mutter>0~das Kind>1~die Eltern>0','Vater and Mutter are the Eltern. Sohn and Tochter are the Kinder.','der Sohn|the son'),
Y('I have a sister.','Ich habe eine Schwester.','haben: ich habe.'),
B('Wer ist das?','Who is that?','Was bist','Wer = who. Was = what.')]);

L(2,'He, she, they','Talk about several people at once and pick er, sie or sie without thinking.','jonas|Two neighbours|Kennen Sie die Nachbarn?|Do you know the neighbours?|NACHBARN',
'er|he~sie|she, they~wir|we~ihr|you (several friends)~der Nachbar|the neighbour (man)~die Nachbarin|the neighbour (woman)~die Leute|the people~zusammen|together~verheiratet|married~Sie sind verheiratet.|They are married.~Wir sind Freunde.|We are friends.',[
S('Herr Schneider, the man from the hotel desk, knows everyone in the house.','jonas:Das sind Anna und Paul. Sie wohnen in Zimmer neun.|These are Anna and Paul. They live in room nine.~leo:Sind sie verheiratet?|Are they married?~jonas:Nein! Sie sind Geschwister.|No! They are brother and sister.','What are Anna and Paul?','brother and sister~a married couple~two students','Geschwister = brothers and sisters.'),
I('The verb “sein”, to be. Tap everyone.','','hier','lina','ich:bin:me~du:bist:a friend~er:ist:he~wir:sind:we~ihr:seid:you two','sein is wild. Learn it like a song: ich bin, du bist, er ist, wir sind, ihr seid, sie sind.','wir sind|we are'),
T('jonas','One small word, three jobs. [[sie]] can be she, [[sie]] can be they, and with a capital, [[Sie]] is you, polite.~The verb tells you. [[Sie wohnt]] is she. [[Sie wohnen]] is they. Always listen to the end of the verb.','Sie wohn*t* hier.|she lives here~Sie wohn*en* hier.|they live here'),
R('She or they? Watch the verb.','she~they','Sie wohnt hier.>0~Sie wohnen hier.>1~Sie sind nett.>1~Sie ist nett.>0~Sie kommen aus Wien.>1~Sie kommt aus Wien.>0~Sie lernt Deutsch.>0','-t or “ist” is she. -en or “sind” is they.','Sie wohnen hier.|They live here.'),
F('Paul writes about himself and Anna. One word is wrong.','Wir sind Geschwister und wohnen zusammen.',1,'seid','wir → sind. “seid” goes with ihr.','leo'),
D('Anna und Paul sind meine Nachbarn.','Anna and Paul are my neighbours.','Two people → sind.','jonas'),
B('Seid ihr verheiratet?','Are you two married?','Bist sind','ihr is “you” for several friends: ihr seid.'),
Z('Wir sind Freunde und wohnen zusammen.','We are friends and live together.','“wir” sounds like “veer”. German W is an English V.'),
V('hotel','jonas','Herr Schneider','He is curious about your neighbours. Explain who lives there.','Wie bitte? Langsam, bitte.',[
['Wer sind die zwei Leute in Zimmer neun?|Who are the two people in room nine?','They are Anna and Paul. Use “Das sind …”.','Das sind Anna und Paul.',/(das|sie) sind .*(anna|paul)/,'Two people: “Das sind …”.',[[/das ist/,'Ist? Das sind zwei!|Is? There are two of them!','One person: das ist. Two people: das sind.']],'','anna paul'],
['Sind sie verheiratet?|Are they married?','No. They are brother and sister.','Nein, sie sind Geschwister.',/sie sind (geschwister|nicht verheiratet)|geschwister/,'“Nein, sie sind Geschwister.”',[[/sie ist/,'Sie ist? Wer?|She is? Who?','Several people: sie sind.']],'','geschwister nicht'],
['Ach so! Und Sie und Mia? Sind Sie zusammen?|I see! And you and Mia? Are you together?','Answer for both of you: you are friends.','Wir sind Freunde.',/wir sind (nur )?(\S+ )?freunde|wir sind nicht zusammen/,'we = wir, with “sind”.',[[/wir (seid|bin|ist)/,'Wir … sind!|We … sind!','wir → sind.']],'😊','freunde'],
['Natürlich, natürlich … Freunde.|Of course, of course … friends.','He doesn’t believe you, but your grammar was perfect.']])
],'Herr Schneider gives you a letter from pigeonhole 33:|Karl und ich, wir sind Zwillinge. Aber er schreibt nicht.|Karl and I are twins. But he does not write.',[
T('lina','Count the people. One man: [[er]]. One woman: [[sie]]. More than one: [[sie]] again, but the verb gets longer.','er wohn*t*|one man~sie wohn*en*|several people'),
P('“Mia und Leo ___ im Kurs.”','sind~ist~seid','Two people: sind.','Sie sind im Kurs.|They are in the course.'),
P('You talk to two friends. Which is right?','Wo wohnt ihr?~Wo wohnst du?~Wo wohnen sie?','Several friends are “ihr”, and ihr takes -t.','Wo wohnt ihr?|Where do you (two) live?'),
Y('We are friends.','Wir sind Freunde.','wir → sind.'),
B('Sie sind verheiratet.','They are married.','ist seid','They → sind.')]);

L(3,'Age and job','Say how old people are and what they do for a living.','brandt|Who does what?|Was sind Sie von Beruf?|What is your job?|BERUF',
'der Beruf|the job, profession~Was sind Sie von Beruf?|What do you do? (polite)~Was machst du?|What do you do? (friend)~der Arzt|the doctor (man)~die Ärztin|the doctor (woman)~der Student|the student (man)~die Studentin|the student (woman)~der Verkäufer|the shop assistant~der Koch|the cook~arbeiten|to work~Wie alt ist er?|How old is he?~das Jahr|the year',[
C('Mia’s friends say what they do. Pin the right job on each one.','mia:Studentin:Ich bin Studentin. Ich lerne viel.~jonas:Koch:Ich bin Koch. Ich arbeite im Hotel.~brandt:Ärztin:Ich bin Ärztin und arbeite in Berlin.','Lehrer','No “a” in German: Ich bin Koch, not “ein Koch”.','Ich bin Studentin.|I’m a student. (woman)'),
T('jonas','Two surprises. First: no little word before a job. Not I am a cook, just [[Ich bin Koch]].~Second: women usually add [[in]]. [[Der Student, die Studentin.]] Sometimes a vowel changes too: [[der Arzt, die Ärztin]].','Ich bin Koch.|I’m a cook.~der Student, die Student*in*|man, woman~der Arzt, die *Ä*rzt*in*|man, woman'),
I('“arbeiten” needs an extra e. Can you hear it?','arbeit','im Hotel','lina','ich:e:me~du:est:a friend~er:et:he~wir:en:we','Stems that end in t or d add an e so you can say them: du arbeitest, er arbeitet.','Er arbeitet im Hotel.|He works in the hotel.'),
R('A man or a woman?','man~woman','Lehrerin>1~Koch>0~Ärztin>1~Verkäufer>0~Studentin>1~Arzt>0~Verkäuferin>1','-in at the end is a woman.','die Verkäuferin|the shop assistant (woman)'),
K('How old is Frau Brandt’s son? Type the number.','Mein Sohn ist neunzehn Jahre alt.','19','neunzehn = 19. Listen for -zehn.','brandt','Er ist neunzehn Jahre alt.|He is nineteen years old.'),
F('Paul writes about Anna. One word is wrong.','Anna ist Lehrerin und arbeitet in Köln.',4,'arbeite','sie → arbeitet.','leo'),
B('Was sind Sie von Beruf?','What do you do? (polite)','bist Wie','Literally “What are you by profession?”'),
Z('Ich bin Student und arbeite im Café.','I’m a student and work in a café.','“Student”: say “shtoo-DENT”. A woman says “Studentin”.'),
V('office','brandt','Frau Brandt','She needs your details for the course list.','Noch einmal, bitte.',[
['Wie alt sind Sie, bitte?|How old are you, please?','Say your age.','Ich bin zwanzig Jahre alt.',/ich bin \S+/,'“Ich bin … Jahre alt.”',[[/ich habe/,'Haben? Nein, sein!|Have? No, to be!','Age uses “sein”: Ich bin zwanzig.']],'','neunzehn einundzwanzig dreißig vierzig fünfundzwanzig'],
['Und was sind Sie von Beruf?|And what do you do?','Say your job, or that you’re a student.','Ich bin Student.',/ich bin (?!(ein|eine) )\S+|ich arbeite (als|bei|in|im) \S+/,'No “ein”: “Ich bin Student” or “Ich bin Lehrerin”.',[[/ich bin (ein|eine) /,'Ohne „ein“, bitte!|Without “ein”, please!','Jobs take no “ein”: Ich bin Student.']],'📝','studentin lehrer lehrerin koch arzt ärztin ingenieur verkäufer'],
['Und Ihr Nachbar Paul? Was macht er?|And your neighbour Paul? What does he do?','Paul is a cook. Tell her.','Er ist Koch.',/(er|paul) (ist|arbeitet als) koch/,'“Er ist Koch.”',[[/ein koch/,'Ohne „ein“!|Without “ein”!','Er ist Koch.'],[/ich bin/,'Sie? Ich frage nach Paul.|You? I’m asking about Paul.','he = er: Er ist …']]],
['Koch? Wie der Bruder von Herrn Weiß!|A cook? Just like Mr Weiß’s brother!','A clue: Karl was a cook.']])
],'Frau Brandt whispers as you leave:|Karl Weiß ist Koch. Er ist jetzt sechzig Jahre alt.|Karl Weiß is a cook. He is sixty years old now.',[
T('lina','Think of a name badge. It only shows the job: [[Koch]]. That is how Germans say it: [[Ich bin Koch.]]','Ich bin Lehrerin.|I’m a teacher.~Er ist Arzt.|He’s a doctor.'),
P('Which one is right?','Sie ist Ärztin.~Sie ist eine Arzt.~Sie hat Ärztin.','No article before a job, and -in for a woman.','Sie ist Ärztin.|She is a doctor.'),
K('How old is he?','Er ist einunddreißig Jahre alt.','31','ein-und-dreißig: 1 and 30.','jonas','einunddreißig|31'),
Y('I work in Berlin.','Ich arbeite in Berlin.','ich → arbeite.'),
B('Wie alt ist er?','How old is he?','sind Wer','Wie alt = how old.')]);

L(4,'der, die, das','Learn how to guess the gender of a noun, and always learn it with its article.','lina|Three coloured boxes|Der, die oder das?|Der, die or das?|DERDIEDAS',
'der Tisch|the table~die Lampe|the lamp~das Buch|the book~der Stuhl|the chair~die Tasche|the bag~das Handy|the mobile phone~der Schlüssel|the key~die Uhr|the clock, watch~das Foto|the photo~ein Buch|a book~eine Lampe|a lamp',[
T('lina','Every German noun lives in one of three boxes: [[der]], [[die]] or [[das]]. The box isn’t logical. A table is not a man.~So never learn just [[Tisch]]. Learn [[der Tisch]], as if it were one word. That saves you years.','*der* Tisch|the table~*die* Lampe|the lamp~*das* Buch|the book'),
C('Listen to what each person is looking for.','mia:die Tasche:Wo ist die Tasche?~jonas:der Schlüssel:Wo ist der Schlüssel?~brandt:das Handy:Wo ist das Handy?','die Uhr','der Schlüssel, die Tasche, das Handy. Learn the pair, not the word.','der Schlüssel|the key'),
R('Many words that end in -e are die.','die~not die','Lampe>0~Tisch>1~Tasche>0~Buch>1~Straße>0~Stuhl>1~Schule>0','A noun ending in -e is die about nine times out of ten.','die Tasche|the bag'),
P('What about the word “Mädchen”, girl?','das Mädchen~die Mädchen~der Mädchen','Everything ending in -chen is das, even a girl.','das Mädchen|the girl'),
R('ein or eine?','ein~eine','Tisch (der)>0~Lampe (die)>1~Buch (das)>0~Uhr (die)>1~Handy (das)>0~Tasche (die)>1','der and das words take ein. die words take eine.','eine Uhr|a clock'),
F('Mia labels things in the classroom. One word is wrong.','Das ist ein Buch und das ist eine Lampe.',7,'ein','die Lampe → eine Lampe.'),
D('Der Schlüssel ist in der Tasche.','The key is in the bag.','Two capitals: Schlüssel and Tasche.','jonas'),
Z('Das ist der Tisch und das ist die Lampe.','That’s the table and that’s the lamp.','“der” is “dair”, “die” is “dee”. Keep them clearly different.'),
V('school','lina','Lina','She holds things up. Name each one with its article.','Hm? Noch einmal, mit Artikel.',[
['Was ist das? 📖|What is this? 📖','Name the book: “Das ist ein …”','Das ist ein Buch.',/(ein|das) buch/,'das Buch → ein Buch.',[[/eine buch|der buch|die buch/,'Das Buch!|Das Buch!','Buch is a das word: das Buch, ein Buch.']],'📖'],
['Gut! Und das? 💡|Good! And this? 💡','Name the lamp.','Das ist eine Lampe.',/(eine|die) lampe/,'die Lampe → eine Lampe.',[[/(ein|der|das) lampe/,'Endet auf „e“ …|It ends in “e” …','Ends in -e, so die Lampe, eine Lampe.']],'💡'],
['Und das hier? 🔑|And this one? 🔑','Name the key.','Das ist ein Schlüssel.',/(ein|der) schlüssel/,'der Schlüssel → ein Schlüssel.',[[/(eine|die|das) schlüssel/,'Der Schlüssel!|Der Schlüssel!','Schlüssel is a der word.']],'🔑'],
['Perfekt! Der Schlüssel ist für dich.|Perfect! The key is for you.','She really gives you the key. What does it open?']])
],'A tag hangs from the key:|Der Tisch in Zimmer dreiunddreißig. Das Buch unter der Lampe.|The table in room thirty-three. The book under the lamp.',[
T('jonas','Use three colours. Blue for [[der]], red for [[die]], green for [[das]]. Paint the word in your head: a blue table, a red lamp, a green book.','der Stuhl|blue~die Uhr|red~das Foto|green'),
P('Which article? “___ Lampe”','die~der~das','Ends in -e: die.','die Lampe|the lamp'),
P('“Das ist ___ Handy.”','ein~eine~der','das Handy → ein Handy.','ein Handy|a mobile phone'),
Y('the book','das Buch','Always with its article.'),
R('der, or not?','der~not der','Tisch>0~Uhr>1~Stuhl>0~Foto>1~Schlüssel>0~Tasche>1','der Tisch, der Stuhl, der Schlüssel.','der Stuhl|the chair')]);

L(5,'My and your','Boss round: talk about your own family and things with mein, dein, sein and ihr.','weiss|Boss: the man in the photo|Wer sind Sie?|Who are you?|MEIN',
'mein Vater|my father~meine Mutter|my mother~dein Name|your name (friend)~Ihr Name|your name (polite)~sein Bruder|his brother~ihre Schwester|her sister~unsere Eltern|our parents~die Oma|grandma~der Opa|grandpa~der Freund|the friend (man)~die Freundin|the friend (woman)',[
S('Room 33. Under the lamp sits an old man with a book.','weiss:Guten Abend. Mein Name ist Weiß.|Good evening. My name is Weiß.~leo:Sie sind Herr Weiß! Ist das Ihre Familie?|You are Mr Weiß! Is this your family?~weiss:Ja. Das ist meine Mutter. Und das ist mein Bruder Karl.|Yes. That’s my mother. And that’s my brother Karl.','Why does he say “meine Mutter” but “mein Bruder”?','Mutter is a die word~Mutter is older~Bruder is plural','die words get an -e: meine Mutter.'),
T('jonas','[[mein]] works exactly like [[ein]]. If you say [[eine Lampe]], you say [[meine Lampe]].~The others follow: [[dein]], yours. [[sein]], his. [[ihr]], hers. And polite [[Ihr]] with a capital.','mein Vater, mein*e* Mutter|my~sein Vater, sein*e* Mutter|his~ihr Vater, ihr*e* Mutter|her'),
R('mein or meine?','mein~meine','Vater>0~Mutter>1~Buch>0~Schwester>1~Eltern>1~Handy>0~Freundin>1','die words and plurals take meine.','meine Eltern|my parents'),
R('his or her?','his~her','sein Bruder>0~ihr Bruder>1~seine Tasche>0~ihre Tasche>1~ihr Handy>1~sein Handy>0','sein = his. ihr = her.','ihre Tasche|her bag'),
F('Leo writes about Mia. One word is wrong.','Mia kommt aus Köln und ihr Vater ist Koch.',5,'sein','Mia is a woman, so it’s ihr Vater.','leo'),
D('Meine Schwester und ihr Mann wohnen in Wien.','My sister and her husband live in Vienna.','ihr Mann = her husband.'),
B('Ist das deine Freundin?','Is that your friend?','dein sein','die Freundin → deine.'),
Z('Das ist mein Vater und das ist meine Mutter.','That’s my father and that’s my mother.','“mein” rhymes with “mine”. In “meine”, the last e is a soft “uh”.'),
V('hotel','weiss','Herr Weiß','Boss round. The old man finally talks. Be polite and use Sie.','Wie bitte? Ich höre nicht gut.',[
['Guten Abend. Wie ist Ihr Name?|Good evening. What’s your name?','Say it with “Mein Name ist …”.','Mein Name ist Leo.',/mein name ist \S+|ich (heiße|bin) \S+/,'der Name → mein Name.',[[/meine name/,'Mein Name, ohne „e“.|Mein Name, without “e”.','der Name → mein Name.']]],
['Freut mich. Erzählen Sie! Wer ist in Ihrer Familie?|Pleased to meet you. Tell me! Who is in your family?','Name one person with “mein” or “meine”.','Mein Vater heißt Thomas.',/(mein (vater|bruder|opa|sohn|mann|freund)|meine (mutter|schwester|oma|tochter|frau|eltern|familie|freundin|großeltern|geschwister))/,'“Mein Vater …” or “Meine Schwester …”.',[[/mein (mutter|schwester|oma|tochter|frau|eltern)/,'Meine! Mit „e“.|Meine! With an “e”.','die words and plurals: meine.'],[/meine (vater|bruder|opa|sohn|mann)/,'Mein, bitte.|Mein, please.','der words: mein.']],'❤️','mutter schwester bruder oma opa eltern meine'],
['Schön. Haben Sie eine Frage?|Nice. Do you have a question?','Ask where his brother lives. Remember: polite “Ihr”.','Wo wohnt Ihr Bruder?',/wo (wohnt|ist|lebt) (ihr bruder|karl)/,'“Wo wohnt Ihr Bruder?”',[[/dein bruder/,'Dein? Wir sind nicht per Du.|Dein? We’re not on first-name terms.','Polite your = Ihr.'],[/mein bruder/,'Ihr Bruder?|Your brother?','your (polite) = Ihr.']],'🔎'],
['Das weiß ich nicht. Bitte, suchen Sie Karl!|I don’t know. Please look for Karl!','Now you have a mission: find Karl Weiß.']])
],'Herr Weiß gives you his book. A page is marked:|Café Mond. Unser Tisch, jeden Montag.|Café Mond. Our table, every Monday.',[
T('lina','Put a hand on your chest: [[mein]]. Point at a friend: [[dein]]. Point at him over there: [[sein]]. Point at her: [[ihr]].','mein Handy|my phone~dein Handy|your phone~sein Handy|his phone~ihr Handy|her phone'),
P('“Das ist Mia. ___ Bruder heißt Paul.”','Ihr~Sein~Mein','Mia is she, so ihr.','ihr Bruder|her brother'),
P('Which is correct?','meine Oma~mein Oma~mein Schwester','die Oma → meine Oma.','meine Oma|my grandma'),
Y('my father','mein Vater','der Vater → mein.'),
B('Wie ist Ihr Name?','What is your name? (polite)','deine ihr','Polite Ihr has a capital.')]);
