L(1,'Order a coffee','Order something, ask for the bill and pay, all politely.','mia|Café Mond|Was möchten Sie?|What would you like?|CAFÉ MOND',
'der Kaffee|the coffee~der Tee|the tea~das Wasser|the water~der Kuchen|the cake~die Milch|the milk~der Zucker|the sugar~Ich möchte …|I would like …~Ich nehme …|I’ll take …~Zahlen, bitte!|The bill, please!~Das macht vier Euro.|That’s four euros.~mit|with~ohne|without',[
S('Café Mond. The waitress comes to the next table.','mia:Guten Tag! Was möchten Sie?|Hello! What would you like?~jonas:Ich möchte einen Kaffee, bitte.|I’d like a coffee, please.~mia:Mit Milch und Zucker?|With milk and sugar?~jonas:Mit Milch, ohne Zucker.|With milk, no sugar.','What does he get?','a coffee with milk~a black coffee~a coffee with sugar','mit = with, ohne = without.'),
T('lina','Say [[Ich möchte]] and everybody will like you. It means: I would like.~Now something small but important. The coffee is [[der Kaffee]]. When you order it, [[ein]] becomes [[einen]]. Only der words do that.','der Kaffee → ein*en* Kaffee|a coffee~die Cola → eine Cola|a cola~das Wasser → ein Wasser|a water'),
R('What do you say? “Ich möchte …”','einen~eine~ein','Kaffee (der)>0~Cola (die)>1~Wasser (das)>2~Tee (der)>0~Suppe (die)>1~Kuchen (der)>0~Bier (das)>2','Only der changes: einen.','Ich möchte einen Tee.|I’d like a tea.'),
C('Three guests order. Who gets what?','mia:Tee:Ich nehme einen Tee ohne Zucker.~leo:Kuchen:Ich möchte ein Stück Kuchen, bitte.~jonas:Wasser:Für mich nur ein Wasser.','Milch','Ich nehme, ich möchte, für mich: three ways to order.','Für mich ein Wasser, bitte.|A water for me, please.'),
F('Leo writes down his order. One word is wrong.','Ich möchte einen Kaffee und ein Wasser.',2,'ein','der Kaffee → einen Kaffee.','leo'),
B('Ich nehme einen Tee ohne Zucker.','I’ll take a tea without sugar.','ein mit','der Tee → einen Tee.'),
Z('Ich möchte einen Kaffee mit Milch, bitte.','I’d like a coffee with milk, please.','“möchte”: the ö is “ay” with round lips, and “ch” is a soft hiss, like a cat.'),
K('The waitress tells you the price. Type the euros.','Das macht siebzehn Euro.','17','siebzehn = 17. Not siebzig, that’s 70.','mia','Das macht siebzehn Euro.|That’s seventeen euros.'),
V('cafe','mia','The waitress','It’s Monday, in Café Mond. Order, and ask about Karl’s table.','Wie bitte? Es ist so voll heute.',[
['Guten Tag! Was möchten Sie trinken?|Hello! What would you like to drink?','Order a coffee or a tea.','Ich möchte einen Kaffee, bitte.',/(ich (möchte|nehme|hätte gern)|für mich) .*(einen (kaffee|tee|saft|kakao)|eine (cola|limo|milch|limonade)|ein (wasser|bier))|einen (kaffee|tee),? bitte/,'“Ich möchte einen Kaffee, bitte.”',[[/ein(e)? (kaffee|tee)/,'Einen Kaffee?|Einen Kaffee?','der Kaffee, der Tee → einen.'],[/ich will/,'„Will“? Sagt man nicht Hallo?|“Will”? No hello?','“Ich will” sounds rude. Use “Ich möchte”.']],'☕','tee wasser cola einen'],
['Gern. Mit Milch und Zucker?|Gladly. With milk and sugar?','Choose: with or without.','Mit Milch, ohne Zucker, bitte.',/(mit|ohne)/,'“Mit Milch” or “ohne Zucker”.'],
['Bitte schön. Möchten Sie auch etwas essen?|Here you are. Would you like something to eat too?','Say yes and order a piece of cake.','Ja, ein Stück Kuchen, bitte.',/kuchen/,'“Ein Stück Kuchen, bitte.”',null,'🍰'],
['So. Das macht sieben Euro.|Right. That’s seven euros.','Give her the money politely. “Hier, bitte” or “Bitte schön”.','Hier, bitte.',/bitte|hier|stimmt so|danke/,'“Hier, bitte.”',null,'💶'],
['Danke! Der Tisch am Fenster? Der ist jeden Montag für Herrn Weiß.|Thanks! The table by the window? It’s for Mr Weiß every Monday.','First order done. And Karl’s table is real.']])
],'Under the coffee cup, a receipt from 1989:|Zwei Kaffee, ein Kuchen. Danke, Karl!|Two coffees, one cake. Thank you, Karl!',[
T('jonas','Three boxes again, but now you are taking something. Only the der box changes. [[einen Kaffee, eine Suppe, ein Wasser]].','ein*en* Tee|der changes~eine Suppe|die stays~ein Bier|das stays'),
P('“Ich nehme ___ Tee.”','einen~ein~eine','der Tee → einen Tee.','Ich nehme einen Tee.|I’ll take a tea.'),
P('How do you ask for the bill?','Zahlen, bitte!~Willkommen!~Guten Appetit!','zahlen = to pay.','Zahlen, bitte!|The bill, please!'),
Y('without sugar','ohne Zucker','ohne = without.'),
B('Ich möchte ein Wasser, bitte.','I’d like a water, please.','einen mit','das Wasser → ein Wasser.')]);

L(2,'At the market','Buy fruit and vegetables by weight and number.','brandt|Saturday market|Was darf es sein?|What can I get you?|MARKT',
'der Apfel|the apple~die Äpfel|the apples~die Banane|the banana~die Tomate|the tomato~die Kartoffel|the potato~das Brot|the bread~das Ei|the egg~der Käse|the cheese~ein Kilo|a kilo~hundert Gramm|a hundred grams~frisch|fresh~Was darf es sein?|What can I get you?',[
C('Listen to three shoppers. What’s in each bag?','brandt:Äpfel:Ein Kilo Äpfel, bitte.~mia:Eier:Ich brauche zehn Eier.~jonas:Käse:Zweihundert Gramm Käse, bitte.','Bananen','ein Kilo, zehn, zweihundert Gramm: amounts come before the food.','Ich brauche zehn Eier.|I need ten eggs.'),
T('jonas','How do you make a German plural? There are several ways. Food in e often adds an n: [[eine Tomate, zwei Tomaten]].~Others change inside: [[ein Apfel, zwei Äpfel]]. So learn the plural together with the word. And the good news: in the plural, the article is always [[die]].','eine Tomate, zwei Tomate*n*|tomato, tomatoes~ein Apfel, zwei *Ä*pfel|apple, apples~ein Ei, zwei Ei*er*|egg, eggs'),
R('One or several?','one~several','Äpfel>1~Apfel>0~Eier>1~Tomate>0~Tomaten>1~Ei>0~Kartoffeln>1~Banane>0','Look for a new ending or two dots.','die Kartoffeln|the potatoes'),
K('How many grams does he want?','Dreihundertfünfzig Gramm Käse, bitte.','350','dreihundert + fünfzig.','jonas','dreihundertfünfzig|350'),
P('You want one kilo of tomatoes. What do you say?','Ein Kilo Tomaten, bitte.~Ein Kilo Tomate, bitte.~Ein Kilo von Tomaten, bitte.','Plural, and no word for “of”.','Ein Kilo Tomaten, bitte.|A kilo of tomatoes, please.'),
F('A shopping list. One word is wrong.','Ich brauche zwei Äpfel und ein Brot.',3,'Apfel','Two of them → Äpfel.'),
D('Die Tomaten sind heute sehr frisch.','The tomatoes are very fresh today.','die Tomaten, plural → sind.','brandt'),
Z('Ein Kilo Kartoffeln und sechs Eier, bitte.','A kilo of potatoes and six eggs, please.','“Eier” sounds like “EYE-uh”.'),
V('market','brandt','The market woman','Buy everything for a soup. She talks fast, but she’s friendly.','Was? Es ist so laut hier!',[
['Guten Morgen! Was darf es sein?|Good morning! What can I get you?','Ask for a kilo of tomatoes.','Ein Kilo Tomaten, bitte.',/(kilo|pfund|gramm|\d+|zwei|drei|vier|fünf|sechs) tomaten/,'“Ein Kilo Tomaten, bitte.”',[[/kilo tomate\b/,'Nur eine Tomate?|Just one tomato?','A kilo is several: Tomaten.']],'🍅'],
['Gern. Sonst noch etwas?|Gladly. Anything else?','Two more things: potatoes and apples, in any amount.','Ja, zwei Kilo Kartoffeln und vier Äpfel.',/(kartoffeln.*äpfel|äpfel.*kartoffeln)/,'Name both: Kartoffeln and Äpfel.',[[/apfel\b/,'Einen Apfel? Oder Äpfel?|One apple? Or apples?','Several: Äpfel.'],[/kartoffeln/,'Und die Äpfel?|And the apples?','You still need Äpfel.'],[/äpfel/,'Und die Kartoffeln?|And the potatoes?','You still need Kartoffeln.']],'🥔'],
['Ist das alles?|Is that everything?','Yes, that’s all. Ask what it costs.','Ja, das ist alles. Was kostet das?',/(was|wie viel) (kostet|macht|kosten)/,'“Was kostet das?”',[[/alles|ja/,'Gut. Haben Sie eine Frage?|Good. Do you have a question?','Now ask the price: “Was kostet das?”']]],
['Neun Euro. Kochen Sie Suppe? Wie Karl! Er war immer hier.|Nine euros. Are you making soup? Like Karl! He was always here.','You shopped like a local. And she knew Karl.']])
],'Between the potatoes there’s a recipe:|Karls Suppe. Vier Kartoffeln, zwei Tomaten und viel Zeit.|Karl’s soup. Four potatoes, two tomatoes and a lot of time.',[
T('lina','Picture two bags. In the small one, one thing: [[ein Apfel]]. In the big one, many: [[Äpfel]]. The big bag always says [[die]].','der Apfel, *die* Äpfel|apple, apples~das Ei, *die* Eier|egg, eggs'),
P('One Tomate, three …','Tomaten~Tomate~Tomater','-e words add -n.','die Tomaten|the tomatoes'),
P('What does “Sonst noch etwas?” mean?','Anything else?~How much is it?~Is it fresh?','You hear it in every shop.','Sonst noch etwas?|Anything else?'),
Y('two apples','zwei Äpfel','Apfel → Äpfel.'),
B('Ich brauche ein Kilo Kartoffeln.','I need a kilo of potatoes.','Kartoffel von','Amount first, then the food.')]);

L(3,'I like, I don’t like','Say what you like with gern, and say no with kein and nicht.','mia|The picky eater|Was isst du gern?|What do you like to eat?|GERN',
'essen|to eat~trinken|to drink~Ich esse gern Fisch.|I like eating fish.~Ich mag keinen Käse.|I don’t like cheese.~das Fleisch|the meat~der Fisch|the fish~das Gemüse|the vegetables~das Obst|the fruit~der Reis|the rice~lieber|rather, preferably~gar nicht|not at all~lecker|tasty',[
S('Mia plans a dinner for the whole class.','mia:Isst du gern Fisch?|Do you like fish?~leo:Nein, ich esse lieber Fleisch.|No, I prefer meat.~mia:Und trinkst du gern Tee?|And do you like tea?~leo:Ja, sehr gern!|Yes, very much!','What does Leo like?','meat and tea~fish and tea~only fish','gern = you like doing it. lieber = you prefer it.'),
T('lina','German has a lovely little word: [[gern]]. Put it behind the verb and you like doing it. [[Ich esse gern Fisch. Ich lerne gern.]]~Now the opposite. A thing gets [[kein]]: [[Ich esse kein Fleisch.]] Everything else gets [[nicht]]: [[Ich koche nicht gern.]]','Ich trinke *gern* Tee.|I like drinking tea.~Ich esse *kein* Fleisch.|I don’t eat meat.~Ich koche *nicht* gern.|I don’t like cooking.'),
R('nicht or kein?','nicht~kein','Das ist … gut.>0~Ich habe … Auto.>1~Ich trinke … Bier.>1~Ich komme … aus Wien.>0~Ich esse … Fleisch.>1~Ich koche … gern.>0','Before a noun without “der/die/das”: kein. Everywhere else: nicht.','Ich habe kein Auto.|I don’t have a car.'),
I('“essen” changes for du and er. Listen.','','gern Obst','lina','ich:esse:me~du:isst:a friend~er:isst:he~wir:essen:we','e becomes i: ich esse, du isst, er isst.','Du isst gern Obst.|You like eating fruit.'),
F('Paul fills in a form for the kitchen. One word is wrong.','Ich esse kein Fleisch und keinen Fisch.',2,'nicht','Fleisch is a noun: kein Fleisch.','leo'),
D('Er isst gern Gemüse, aber keinen Käse.','He likes vegetables, but not cheese.','der Käse → keinen Käse.'),
B('Ich trinke lieber Wasser.','I prefer water.','gern mag','lieber stands where gern stands.'),
Z('Ich esse gern Fisch, aber kein Fleisch.','I like fish, but I don’t eat meat.','“gern” is “gairn”. “Fleisch” ends in “sh”.'),
V('party','mia','Mia','She’s cooking for you tonight. Tell her the truth, politely.','Hm? Was sagst du?',[
['Was isst du gern?|What do you like to eat?','Name something you like, with “gern”.','Ich esse gern Reis mit Gemüse.',/ich esse (sehr )?gern \S+|ich mag \S+/,'“Ich esse gern …”',[[/gern esse/,'Fast! Ich esse gern …|Almost! Ich esse gern …','gern comes after the verb.'],[/ich esse/,'Isst du das gern?|Do you like eating that?','Add “gern”.']],'🍚','fisch obst fleisch kuchen suppe käse'],
['Lecker! Und was isst du nicht?|Tasty! And what don’t you eat?','Say one thing with “kein”, “keine” or “keinen”.','Ich esse kein Fleisch.',/kein(e|en)? \S+/,'“Ich esse kein …”',[[/nicht/,'Kein …|Kein …','Before a noun: kein, not nicht.']],'','fisch käse eier tomaten keinen keine'],
['Okay! Möchtest du Tee oder lieber Wasser?|Okay! Would you like tea, or water instead?','Choose with “lieber”.','Ich trinke lieber Wasser.',/lieber/,'“Ich trinke lieber Wasser” or “Lieber Tee, bitte”.',[[/wasser|tee/,'Trinkst du das lieber?|Do you prefer that?','Practise the new word: “lieber Wasser”.']],'🥤'],
['Super. Ich koche heute Karls Suppe. Guten Appetit!|Great. Today I’m making Karl’s soup. Enjoy your meal!','Now nobody will ever serve you liver by accident.']])
],'Mia found a photo in the cookbook. On the back:|Karl kocht nicht mehr hier. Fragen Sie im Restaurant Adler.|Karl doesn’t cook here any more. Ask at the Adler restaurant.',[
T('jonas','Think of [[gern]] as a smile. Put the smile right after the verb. Ich trinke, smile, Tee. [[Ich trinke gern Tee.]]','Ich lese *gern*.|I like reading.~Ich lese *nicht gern*.|I don’t like reading.'),
P('“I like cooking.”','Ich koche gern.~Ich gern koche.~Ich bin gern kochen.','Verb second, then gern.','Ich koche gern.|I like cooking.'),
P('“Ich habe ___ Hunger.” (der)','keinen~nicht~kein','der Hunger → keinen Hunger.','Ich habe keinen Hunger.|I’m not hungry.'),
Y('I don’t eat meat.','Ich esse kein Fleisch.','das Fleisch → kein Fleisch.'),
B('Trinkst du gern Kaffee?','Do you like coffee?','Trinke lieber','du → trinkst.')]);

L(4,'In the restaurant','Get a table, order from the menu and complain politely.','jonas|Restaurant Adler|Haben Sie reserviert?|Have you booked?|ADLER',
'die Speisekarte|the menu~der Tisch für zwei|the table for two~reservieren|to book~bestellen|to order~die Suppe|the soup~der Salat|the salad~das Hähnchen|the chicken~die Pommes|the chips~die Gabel|the fork~der Löffel|the spoon~das Messer|the knife~Die Suppe ist kalt.|The soup is cold.',[
S('Restaurant Adler, seven o’clock in the evening.','jonas:Guten Abend. Haben Sie reserviert?|Good evening. Have you booked?~mia:Ja, einen Tisch für zwei.|Yes, a table for two.~jonas:Kommen Sie bitte. Hier ist die Speisekarte.|Please come with me. Here is the menu.','What did Mia book?','a table for two~a table for three~a hotel room','Tisch für zwei = table for two.'),
T('lina','You know [[ein]] and [[einen]]. The word [[the]] does the same. [[Der Salat]] becomes [[den Salat]] when you order it.~[[Ich nehme den Salat]], [[die Suppe]], [[das Hähnchen]]. One letter, and you sound like you live here.','der Salat → Ich nehme d*en* Salat.|I’ll take the salad.~die Suppe → Ich nehme die Suppe.|I’ll take the soup.~das Hähnchen → Ich nehme das Hähnchen.|I’ll take the chicken.'),
R('“Ich nehme …”','den~die~das','Salat (der)>0~Suppe (die)>1~Hähnchen (das)>2~Fisch (der)>0~Pommes (plural)>1~Kuchen (der)>0~Eis (das)>2','Only der changes, to den.','Ich nehme den Fisch.|I’ll take the fish.'),
C('Something is wrong at every table. What’s missing?','brandt:Löffel:Entschuldigung! Ich habe keinen Löffel.~jonas:Messer:Ich brauche ein Messer, bitte.~mia:Gabel:Wo ist meine Gabel?','Speisekarte','der Löffel, die Gabel, das Messer: one of each!','Ich habe keinen Löffel.|I don’t have a spoon.'),
P('The soup is cold. What do you say?','Entschuldigung, die Suppe ist kalt.~Entschuldigung, ich bin kalt.~Entschuldigung, der Suppe ist kalt.','die Suppe. And “ich bin kalt” would mean you are a cold person!','Die Suppe ist kalt.|The soup is cold.'),
F('A guest writes a note to the kitchen. One word is wrong.','Ich nehme den Fisch mit Pommes.',2,'der','der Fisch → den Fisch after “nehmen”.','leo'),
D('Wir möchten bitte bestellen.','We would like to order, please.','möchten in second place, bestellen at the end.'),
Z('Entschuldigung, wir möchten bitte zahlen.','Excuse me, we’d like to pay, please.','Break it up: Ent-SHUL-di-gung.'),
V('cafe','jonas','The waiter at the Adler','Eat, complain a little, and ask for the cook.','Entschuldigung, wie bitte?',[
['Guten Abend. Haben Sie reserviert?|Good evening. Have you booked?','Yes, a table for two.','Ja, einen Tisch für zwei.',/tisch für (zwei|2)/,'“Einen Tisch für zwei.”',[[/tisch/,'Für wie viele Personen?|For how many people?','Add “für zwei”.']],'🪑'],
['Hier, bitte. Was möchten Sie essen?|Here you are. What would you like to eat?','Order the fish or the soup, with “den” or “die”.','Ich nehme den Fisch, bitte.',/(den (fisch|salat|kuchen)|die (suppe|pommes)|das (hähnchen|eis)|einen (fisch|salat)|eine suppe)/,'“Ich nehme den Fisch” or “die Suppe”.',[[/(der|die) fisch|der salat/,'Den!|Den!','der → den when you order it.']],'🐟'],
['Bitte schön. Ist alles gut?|Here you are. Is everything all right?','No! It’s cold. Tell him politely.','Entschuldigung, der Fisch ist kalt.',/(ist|sind) (leider |zu |sehr |ein bisschen )?kalt/,'“Der Fisch ist kalt.”',[[/ich bin kalt/,'Sie sind kalt? Oder der Fisch?|You are cold? Or the fish?','The food is cold: “… ist kalt”.']]],
['Oh, das tut mir leid! Möchten Sie den Koch sprechen?|Oh, I’m sorry! Would you like to speak to the cook?','Yes please. Ask if the cook is called Karl.','Ja, bitte. Heißt der Koch Karl?',/heißt (der koch|er) karl|(ist|kennen|arbeitet) .*karl/,'“Heißt der Koch Karl?”',[[/ja|bitte/,'Gut. Haben Sie noch eine Frage?|Good. Any other question?','Ask: “Heißt der Koch Karl?”']],'👨‍🍳'],
['Karl Weiß? Der arbeitet jetzt in Köln.|Karl Weiß? He works in Cologne now.','You can complain politely, which many people never learn.']])
],'The waiter slips you a card:|Karl Weiß, Koch. Hotel am Dom, Köln.|Karl Weiß, cook. Hotel am Dom, Cologne.',[
T('jonas','When you take, order, need or see a der thing, it gets an n. [[der Tisch: ich nehme den Tisch.]] An n for: I need it.','Ich sehe d*en* Koch.|I see the cook.~Ich brauche d*en* Löffel.|I need the spoon.'),
P('“Ich nehme ___ Salat.”','den~der~das','der Salat → den Salat.','Ich nehme den Salat.|I’ll take the salad.'),
P('What does the waiter bring first?','die Speisekarte~die Pommes~das Messer','die Speisekarte is the menu.','die Speisekarte|the menu'),
Y('I need a fork.','Ich brauche eine Gabel.','die Gabel → eine Gabel.'),
B('Haben Sie einen Tisch für zwei?','Do you have a table for two?','ein vier','der Tisch → einen Tisch.')]);

L(5,'Prices','Boss round: understand prices at full speed, compare them and pay.','brandt|Boss: the grumpy cashier|Zusammen oder getrennt?|Together or separately?|2 EURO 50',
'der Preis|the price~teuer|expensive~billig|cheap~das Geld|the money~Was kostet das?|What does that cost?~Wie viel kosten die Äpfel?|How much are the apples?~zusammen|together~getrennt|separately~bar|in cash~mit Karte|by card~das Angebot|the special offer~zu teuer|too expensive',[
T('jonas','Prices have one trick. You write two euros fifty with a comma, and you say the word [[Euro]] in the middle: [[zwei Euro fünfzig]].~And one thing: [[Was kostet das Brot]]. Several things: [[Was kosten die Äpfel]].','2,50 € → zwei Euro fünfzig|two euros fifty~Was kost*et* das Brot?|one thing~Was kost*en* die Äpfel?|several things'),
K('Type the price without the comma. 2,50 is 250.','Das kostet drei Euro neunundneunzig.','399','drei Euro neunundneunzig = 3,99 €.','brandt','drei Euro neunundneunzig|3,99 €'),
K('Again. Careful with the tens.','Zusammen macht das zwölf Euro fünfundsechzig.','1265','fünf-und-sechzig = 65, so 12,65 €.','jonas','zwölf Euro fünfundsechzig|12,65 €'),
R('kostet or kosten?','kostet~kosten','der Kaffee>0~die Eier>1~das Brot>0~die Bananen>1~der Käse>0~zwei Kuchen>1~die Milch>0','One thing kostet, several things kosten.','Was kosten die Eier?|How much are the eggs?'),
S('At the till in Café Mond.','brandt:Zusammen oder getrennt?|Together or separately?~leo:Getrennt, bitte. Was kostet mein Tee?|Separately, please. How much is my tea?~brandt:Zwei Euro achtzig. Bar oder mit Karte?|Two euros eighty. Cash or card?~leo:Mit Karte, bitte.|By card, please.','How does Leo pay?','only for himself, by card~for everyone, by card~only for himself, in cash','getrennt = everyone pays for themselves.'),
F('A sign at the market. One word is wrong.','Heute kosten die Tomaten nur einen Euro.',1,'kostet','die Tomaten are several: kosten.','brandt'),
D('Das ist zu teuer. Haben Sie ein Angebot?','That’s too expensive. Do you have an offer?','zu teuer = too expensive.','jonas'),
Z('Was kostet das zusammen?','What does that cost all together?','“zusammen” starts with “ts”: tsoo-ZAM-men.'),
V('shop','brandt','The cashier','Boss round. It’s one minute to eight and she wants to go home. Be quick and correct.','Lauter, bitte! Wir schließen gleich!',[
['Ja? Was möchten Sie?|Yes? What would you like?','You want bread and six eggs. Say it in one sentence.','Ich möchte ein Brot und sechs Eier.',/(brot.*(sechs|6) eier|(sechs|6) eier.*brot)/,'“Ein Brot und sechs Eier, bitte.”',[[/ei\b/,'Ein Ei? Oder sechs Eier?|One egg? Or six eggs?','ein Ei, sechs Eier.'],[/brot/,'Und weiter?|And?','Don’t forget “sechs Eier”.']],'🥚'],
['Das macht acht Euro vierzig.|That’s eight euros forty.','That’s a lot! Say it’s too expensive.','Oh, das ist zu teuer.',/(zu|sehr) teuer/,'“Das ist zu teuer.”',[[/viel teuer/,'Zu teuer?|Too expensive?','too = zu: zu teuer.']]],
['Das Brot von heute Morgen kostet nur einen Euro.|This morning’s bread is only one euro.','Good. Take it, and ask what it costs all together.','Gut, ich nehme das Brot. Was kostet das zusammen?',/(was|wie viel) (kostet|macht) .*zusammen|zusammen/,'“Was kostet das zusammen?”',[[/nehme/,'Und Ihre Frage?|And your question?','Ask: “Was kostet das zusammen?”']],'🍞'],
['Vier Euro zwanzig. Bar oder mit Karte?|Four euros twenty. Cash or card?','Choose one.','Mit Karte, bitte.',/bar|(mit )?karte/,'“Bar, bitte” or “Mit Karte, bitte”.',null,'💳'],
['Danke. Sie sprechen aber gut Deutsch! Schönen Abend.|Thanks. You speak good German! Have a nice evening.','A compliment from the grumpiest cashier in Berlin.']])
],'On the back of your receipt, in Herr Weiß’s handwriting:|Köln ist weit. Kommen Sie am Freitag um neun!|Cologne is far. Come on Friday at nine!',[
T('lina','Say the euros, say [[Euro]], say the cents. Never say comma. One euro twenty is [[ein Euro zwanzig]].','1,20 € → ein Euro zwanzig|one euro twenty~4,75 € → vier Euro fünfundsiebzig|four euros seventy-five'),
K('Type it without the comma.','Fünf Euro zwanzig.','520','5,20 €.','lina','fünf Euro zwanzig|5,20 €'),
P('“Was ___ die Bananen?”','kosten~kostet~koste','Several bananas: kosten.','Was kosten die Bananen?|How much are the bananas?'),
P('You pay with coins. You pay …','bar~mit Karte~getrennt','bar = in cash.','bar|in cash'),
B('Das ist sehr billig.','That is very cheap.','teuer sind','billig = cheap, teuer = expensive.')]);
