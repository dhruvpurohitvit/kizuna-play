L(1,'Clothes','Name what you wear and what you’re looking for.','mia|A present for Karl|Was trägst du?|What are you wearing?|KLEIDER',
'die Hose|the trousers~das Hemd|the shirt~das Kleid|the dress~der Rock|the skirt~der Pullover|the jumper~die Jacke|the jacket~der Mantel|the coat~die Schuhe|the shoes~der Hut|the hat~tragen|to wear, carry~anziehen|to put on~Was trägst du?|What are you wearing?',[
S('It’s cold. Karl only has a thin shirt.','mia:Karl braucht einen Mantel.|Karl needs a coat.~leo:Und warme Schuhe.|And warm shoes.~mia:Was trägt er gern?|What does he like to wear?~leo:Immer eine blaue Jacke. Wie auf dem Foto!|Always a blue jacket. Like in the photo!','What does Karl need?','a coat and shoes~a hat and a jacket~a shirt and trousers','der Mantel → einen Mantel.'),
T('lina','In English, trousers are a pair. In German they’re just one thing: [[die Hose]]. One pair, one [[Hose]].~The verb [[tragen]] means to wear and to carry. It changes its vowel: [[ich trage, du trägst, er trägt]].','*die Hose* ist neu.|The trousers are new.~Er *trägt* einen Mantel.|He’s wearing a coat.'),
C('Listen. Who is wearing what?','mia:Rock:Ich trage heute einen Rock.~jonas:Hemd:Ich trage immer ein Hemd.~brandt:Mantel:Mir ist kalt. Ich trage einen Mantel.','Kleid','Mir ist kalt = I’m cold.','Ich trage einen Rock.|I’m wearing a skirt.'),
R('Summer or winter?','summer~winter','der Mantel>1~die kurze Hose>0~die Mütze>1~das T-Shirt>0~die Handschuhe>1~die Sonnenbrille>0','die Handschuhe: “hand shoes” are gloves!','die Handschuhe|the gloves'),
R('“Ich trage …”','einen~eine~ein','Mantel (der)>0~Hose (die)>1~Hemd (das)>2~Hut (der)>0~Jacke (die)>1~Kleid (das)>2','Only der: einen.','Ich trage eine Jacke.|I’m wearing a jacket.'),
F('Leo describes the photo. One word is wrong.','Karl trägt eine Jacke und einen Hut.',1,'tragt','er trägt, with two dots.','leo'),
B('Ich ziehe heute den Pullover an.','I’m putting on the jumper today.','der auf','anziehen splits: ziehe … an.'),
Z('Er trägt eine Hose, ein Hemd und schwarze Schuhe.','He’s wearing trousers, a shirt and black shoes.','“Schuhe” is SHOO-uh. “schwarz” is “shvarts”.'),
V('shop','mia','Mia','You meet in front of the shop, but it’s crowded. Describe yourself on the phone.','Wo bist du? Ich sehe dich nicht!',[
['Hallo! Was trägst du heute?|Hi! What are you wearing today?','Say one thing you’re wearing.','Ich trage eine Jacke.',/ich (trage|habe) .*(jacke|hose|hemd|mantel|pullover|rock|kleid|hut|t shirt|schuhe|mütze)/,'“Ich trage eine Jacke.”',[[/ich trägt|ich trägst/,'Ich trage!|Ich trage!','ich → trage, no dots.']],'🧥','hose hemd mantel pullover rock kleid hut schuhe'],
['Ah, ich sehe dich! Was braucht Karl?|Ah, I see you! What does Karl need?','A coat and shoes.','Er braucht einen Mantel und Schuhe.',/einen mantel.*schuhe|schuhe.*einen mantel/,'“Er braucht einen Mantel und Schuhe.”',[[/ein mantel/,'Einen Mantel!|Einen Mantel!','der Mantel → einen.'],[/mantel/,'Und an den Füßen?|And on his feet?','Add “Schuhe”.'],[/schuhe/,'Und noch etwas Warmes?|And something else warm?','Add “einen Mantel”.']],'👞'],
['Und trägt er gern Hüte?|And does he like wearing hats?','Yes, he always wears a hat.','Ja, er trägt immer einen Hut.',/(er trägt|trägt er).*(hut|hüte)/,'“Er trägt immer einen Hut.”',[[/tragt/,'Er trägt!|Er trägt!','a → ä.']],'🎩'],
['Dann kaufen wir auch einen Hut. Komm!|Then let’s buy a hat too. Come on!','You can now find anybody in a crowd.']])
],'In the shop window, a blue jacket. The price tag says:|Reserviert für Anna.|Reserved for Anna.',[
T('jonas','Get dressed in German tomorrow morning. Every time you put something on, name it: [[die Hose, das Hemd, die Schuhe]].','die Hose|the trousers (one!)~die Schuhe|the shoes'),
P('“Er ___ einen Mantel.”','trägt~tragt~trage','a → ä for du and er.','Er trägt einen Mantel.|He’s wearing a coat.'),
P('You wear them on your feet.','die Schuhe~die Handschuhe~die Hosen','der Schuh, die Schuhe.','die Schuhe|the shoes'),
Y('the jacket','die Jacke','Ends in -e: die.'),
B('Ich trage gern Kleider.','I like wearing dresses.','trägst Kleid','das Kleid, die Kleider.')]);

L(2,'Sizes and colours','Ask for a colour and a size, and try things on.','brandt|The department store|Welche Größe haben Sie?|What size are you?|GRÖSSE M',
'rot|red~blau|blue~grün|green~gelb|yellow~schwarz|black~weiß|white~braun|brown~grau|grey~die Farbe|the colour~die Größe|the size~anprobieren|to try on~die Umkleidekabine|the changing room',[
C('Each of them has a favourite colour.','mia:gelb:Meine Lieblingsfarbe ist Gelb.~jonas:grau:Ich trage nur Grau.~leo:grün:Ich finde Grün sehr schön.','rot','Lieblings- in front of anything means favourite.','meine Lieblingsfarbe|my favourite colour'),
T('lina','Colours are easy after [[ist]]: [[Die Jacke ist blau.]] No ending.~In a shop, ask like this: [[Haben Sie das in Blau?]] and [[Haben Sie das in Größe achtunddreißig?]] Two sentences, and you can buy clothes anywhere in Germany.','Die Jacke ist *blau*.|The jacket is blue.~Haben Sie das *in Blau*?|Do you have that in blue?~Haben Sie das *in Größe M*?|Do you have that in size M?'),
R('Which is it?','light~dark','weiß>0~schwarz>1~gelb>0~dunkelblau>1~hellgrün>0~dunkelbraun>1','hell- and dunkel- work with every colour: hellblau, dunkelblau.','dunkelblau|dark blue'),
P('What colour is a lemon?','gelb~grün~blau','die Zitrone ist gelb.','gelb|yellow'),
K('What size does she want?','Ich brauche Größe vierundvierzig.','44','vier-und-vierzig.','brandt','Größe vierundvierzig|size 44'),
F('A message from Mia. One word is wrong.','Das Hemd ist schön, aber zu groß.',6,'große','After “ist”, no ending: groß.'),
B('Haben Sie die Hose in Schwarz?','Do you have the trousers in black?','an Hosen','in + colour, with a capital.'),
Z('Kann ich die Jacke anprobieren?','Can I try on the jacket?','AN-pro-bee-ren. The stress is on “an”.'),
V('shop','brandt','The shop assistant','Find a coat for Karl: size 52, and please not in yellow.','Entschuldigung, wie bitte?',[
['Guten Tag! Kann ich helfen?|Hello! Can I help you?','You’re looking for a coat.','Ich suche einen Mantel.',/(suche|brauche|möchte) einen mantel/,'“Ich suche einen Mantel.”',[[/ein mantel/,'Einen Mantel, gern!|Einen Mantel, gladly!','der Mantel → einen.']],'🧥'],
['Gern. Welche Größe?|Gladly. What size?','Size 52.','Größe zweiundfünfzig.',/(52|zweiundfünfzig)/,'“Größe zweiundfünfzig.”',[[/fünfundzwanzig|25/,'Fünfundzwanzig? Für ein Baby?|Twenty-five? For a baby?','52 = zwei-und-fünfzig.']],'📏','zweiundfünfzig'],
['Hier, in Gelb! Sehr modern.|Here, in yellow! Very modern.','Oh no. Ask for it in blue or black.','Haben Sie den Mantel in Blau?',/in (blau|schwarz|grau|braun|dunkelblau|grün)/,'“Haben Sie den Mantel in Blau?”',[[/blaue|schwarze/,'In Blau?|In blue?','in + colour, no ending: in Blau.'],[/blau|schwarz/,'In …?|In …?','“in Blau”.']],'💙','schwarz grau braun'],
['Ja, hier in Dunkelblau. Ein schöner Mantel!|Yes, here in dark blue. A beautiful coat!','Size, colour, done. And no yellow.']])
],'In the pocket of the display coat, somebody forgot a photo:|Anna und Karl, neunzehnhundertneunundachtzig.|Anna and Karl, 1989.',[
T('jonas','Take five things in your room and say their colours. [[Das Buch ist rot. Die Tasse ist weiß.]]','Die Tasse ist *weiß*.|The cup is white.~Der Stuhl ist *braun*.|The chair is brown.'),
P('“grün” is …','green~grey~brown','grau is grey.','grün|green'),
P('You want to know if it fits. You say:','Kann ich das anprobieren?~Kann ich das kaufen?~Kann ich das essen?','anprobieren = to try on.','Kann ich das anprobieren?|Can I try that on?'),
Y('The shirt is white.','Das Hemd ist weiß.','weiß with ß.'),
B('Welche Größe haben Sie?','What size are you?','Welcher bist','die Größe → welche.')]);

L(3,'This one, which one','Point at things and choose: dieser, diese, dieses and welcher, welche, welches.','mia|Too many hats|Welchen findest du besser?|Which one do you like better?|DIESER HIER',
'dieser Hut|this hat~diese Jacke|this jacket~dieses Hemd|this shirt~welcher?|which? (der)~welche?|which? (die)~welches?|which? (das)~Wie findest du …?|What do you think of …?~Ich finde ihn schön.|I think it’s nice. (der)~besser|better~gefallen|to please~Das gefällt mir.|I like that.~Das steht dir gut.|That suits you.',[
S('Two hats, no decision.','leo:Welcher Hut ist besser?|Which hat is better?~mia:Dieser hier. Er ist nicht so teuer.|This one here. It’s not so expensive.~leo:Aber gefällt er dir?|But do you like it?~mia:Ja, er gefällt mir sehr.|Yes, I like it a lot.','Why does Mia choose this hat?','It’s cheaper, and she likes it.~It’s bigger.~It’s the last one.','Er gefällt mir: it pleases me.'),
T('jonas','To point at something, take the last letter of the article. [[der Hut]]: [[dieser Hut]]. [[die Jacke]]: [[diese Jacke]]. [[das Hemd]]: [[dieses Hemd]].~The question works the same way: [[welcher, welche, welches]].','de*r* Hut → diese*r* Hut, welche*r* Hut?|this hat, which hat?~di*e* Jacke → dies*e* Jacke, welch*e* Jacke?|this jacket, which jacket?~da*s* Hemd → diese*s* Hemd, welche*s* Hemd?|this shirt, which shirt?'),
R('dieser, diese or dieses?','dieser~diese~dieses','… Hut (der)>0~… Hose (die)>1~… Kleid (das)>2~… Pullover (der)>0~… Schuhe (plural)>1~… Hemd (das)>2~… Farbe (die)>1','r, e, s: just like der, die, das.','diese Schuhe|these shoes'),
P('“___ Kleid gefällt dir?”','Welches~Welcher~Welche','das Kleid → welches.','Welches Kleid gefällt dir?|Which dress do you like?'),
P('You love the jacket. What do you say?','Die Jacke gefällt mir.~Ich gefalle die Jacke.~Die Jacke gefällt ich.','The jacket pleases me: gefällt mir.','Die Jacke gefällt mir.|I like the jacket.'),
F('A review in the shop. One word is wrong.','Dieses Hemd ist schön und sehr billig.',0,'Dieser','das Hemd → dieses.','leo'),
D('Welche Schuhe gefallen dir besser?','Which shoes do you like better?','Several shoes → gefallen.'),
Z('Diese Jacke gefällt mir sehr gut.','I like this jacket very much.','“gefällt”: ge-FELT.'),
V('shop','mia','Mia','She holds things up and wants an honest opinion.','Hallo? Hörst du zu?',[
['Schau mal! Wie findest du diesen Hut?|Look! What do you think of this hat?','Give your opinion: beautiful, ugly, too big …','Ich finde ihn sehr schön.',/(ich finde (ihn|den hut|das|diesen hut) .*\S+|er (gefällt mir|ist \S+))/,'“Ich finde ihn schön” or “Er gefällt mir”.',[[/ich finde (sie|es|er)/,'Der Hut … ihn!|Der Hut … ihn!','it (der) after “finde” = ihn.']],'🎩','gut hässlich klein groß nicht gefällt'],
['Und welche Jacke ist besser? Diese oder diese?|And which jacket is better? This one or this one?','Choose: “Diese hier”.','Diese hier ist besser.',/diese/,'“Diese hier ist besser.”',[[/dieser|dieses/,'Die Jacke … diese!|Die Jacke … diese!','die → diese.']],'👉'],
['Gut. Und das Hemd? Gefällt es dir?|Good. And the shirt? Do you like it?','Yes, you like it.','Ja, es gefällt mir.',/gefällt mir/,'“Ja, es gefällt mir.”',[[/ich gefalle/,'Du gefällst dir selbst?|You like yourself?','“ich gefalle” means people like me. Say “es gefällt mir”.']],'👕'],
['Super! Das alles steht Karl bestimmt gut.|Great! I’m sure all of this will suit Karl.','You can shop with a German friend and survive.']])
],'The assistant looks at the photo of Anna and says:|Diese Frau kenne ich! Sie kauft hier jeden Winter eine Jacke.|I know this woman! She buys a jacket here every winter.',[
T('lina','Copy the last letter, like a stamp. [[der]] gives you r, [[die]] gives you e, [[das]] gives you s.','diese*r* Mantel|der~dies*e* Hose|die~diese*s* Kleid|das'),
P('“___ Mantel ist warm.”','Dieser~Diese~Dieses','der Mantel → dieser.','Dieser Mantel ist warm.|This coat is warm.'),
P('“Das gefällt mir” means …','I like that.~That fell on me.~That is mine.','gefallen = to please.','Das gefällt mir.|I like that.'),
Y('this jacket','diese Jacke','die Jacke → diese.'),
B('Welches Hemd ist besser?','Which shirt is better?','Welcher gut','das Hemd → welches.')]);

L(4,'At the till','Pay, get a receipt, and be ready for every question at the till.','jonas|The queue|Haben Sie eine Kundenkarte?|Do you have a loyalty card?|KASSE 3',
'die Kasse|the till~der Kassenzettel|the receipt~die Tüte|the bag~das Kleingeld|the small change~die Kreditkarte|the credit card~das Geschenk|the present~einpacken|to wrap, pack~Brauchen Sie eine Tüte?|Do you need a bag?~Stimmt so.|Keep the change.~Sie bekommen zehn Euro zurück.|You get ten euros back.~die Schlange|the queue~der Kunde|the customer',[
S('Till number three. It’s going fast.','jonas:Haben Sie eine Kundenkarte?|Do you have a loyalty card?~mia:Nein.|No.~jonas:Brauchen Sie eine Tüte?|Do you need a bag?~mia:Ja, bitte. Und können Sie das einpacken? Es ist ein Geschenk.|Yes, please. And can you wrap it? It’s a present.','Why should he wrap it?','It’s a present.~It’s raining.~It’s broken.','das Geschenk = present. Careful: das Gift is poison!'),
T('lina','At the till everybody asks the same four things. Loyalty card? Bag? Cash or card? Receipt? Once you know the four, nothing can surprise you.~And one false friend: [[das Gift]] doesn’t mean gift. It means poison! A present is [[das Geschenk]].','Haben Sie eine Kundenkarte?|loyalty card?~Brauchen Sie eine Tüte?|bag?~Möchten Sie den Kassenzettel?|receipt?'),
R('Who says it, the cashier or you?','cashier~you','Brauchen Sie eine Tüte?>0~Stimmt so.>1~Bar oder mit Karte?>0~Können Sie das einpacken?>1~Sie bekommen zwei Euro zurück.>0~Kann ich mit Karte zahlen?>1','Know who says what, and you can guess the rest.','Kann ich mit Karte zahlen?|Can I pay by card?'),
K('You pay with a 100 euro note. How much do you get back?','Das macht achtundachtzig Euro. Sie bekommen zwölf Euro zurück.','12','She said it at the end: zwölf Euro zurück.','brandt','zurückbekommen|to get back'),
P('The bill is 9.50 and you give 10. “Keep the change” is …','Stimmt so.~Tut mir leid.~Zusammen, bitte.','stimmen = to be right. In cafés, not at the supermarket.','Stimmt so.|Keep the change.'),
F('A sign at the till. One word is wrong.','Hier können Sie nur mit Karte zahlen.',5,'bei','mit Karte = by card.','jonas'),
B('Können Sie das bitte einpacken?','Can you wrap that, please?','packen ein','After “können”, einpacken stays in one piece.'),
Z('Kann ich bitte den Kassenzettel haben?','Can I have the receipt, please?','KAS-sen-tset-tel. The z is “ts”.'),
V('shop','jonas','The cashier','There are nine people behind you. Four fast questions.','Bitte? Es warten viele Leute!',[
['Hallo! Haben Sie eine Kundenkarte?|Hello! Do you have a loyalty card?','You don’t.','Nein, leider nicht.',/nein|leider|keine/,'“Nein, leider nicht.”'],
['Brauchen Sie eine Tüte?|Do you need a bag?','Yes. And ask him to wrap it as a present.','Ja, bitte. Können Sie das einpacken? Es ist ein Geschenk.',/einpacken|geschenk/,'“Können Sie das einpacken?”',[[/gift/,'Gift?! Hilfe!|Poison?! Help!','das Gift = poison. A present is “das Geschenk”.'],[/ja|bitte/,'Gut. Noch etwas?|Good. Anything else?','Ask him to wrap it: “Können Sie das einpacken?”']],'🎁'],
['Kein Problem. Bar oder mit Karte?|No problem. Cash or card?','Choose.','Mit Karte, bitte.',/bar|karte/,'“Mit Karte, bitte.”',null,'💳'],
['Und möchten Sie den Kassenzettel?|And would you like the receipt?','Yes! You may have to take something back.','Ja, bitte.',/ja|gern|bitte/,'“Ja, bitte.”',null,'🧾'],
['Danke, schönen Tag noch! Der Nächste, bitte!|Thanks, have a nice day! Next, please!','Four questions in twenty seconds. The queue didn’t even notice you’re learning.']])
],'On the back of the receipt, the assistant wrote a number:|Annas Telefonnummer. Sagen Sie nicht, sie ist von mir!|Anna’s phone number. Don’t say it’s from me!',[
T('jonas','Practise the four answers aloud. [[Nein, danke. Ja, bitte. Mit Karte. Ja, gern.]] You don’t need long sentences at a till.','Ja, bitte.|Yes, please.~Nein, danke.|No, thanks.~Mit Karte.|By card.'),
P('“das Gift” means …','poison~present~gift card','A present is das Geschenk.','das Gift|the poison'),
P('Where do you pay?','an der Kasse~in der Tüte~am Gleis','die Kasse → an der Kasse.','an der Kasse|at the till'),
Y('Do you need a bag?','Brauchen Sie eine Tüte?','die Tüte → eine.'),
B('Es ist ein Geschenk.','It is a present.','eine Gift','das Geschenk → ein.')]);

L(5,'Taking things back','Boss round: something is broken or doesn’t fit. Explain it and get your money back.','brandt|Boss: customer service|Was ist das Problem?|What’s the problem?|UMTAUSCH',
'umtauschen|to exchange~zurückgeben|to give back~kaputt|broken~Es passt nicht.|It doesn’t fit.~zu groß|too big~zu eng|too tight~das Loch|the hole~der Fehler|the mistake, fault~das Geld zurück|the money back~gestern|yesterday~funktionieren|to work, function~Das funktioniert nicht.|That doesn’t work.',[
C('Three customers, three problems.','mia:zu klein:Die Schuhe passen nicht. Sie sind zu klein.~jonas:kaputt:Die Lampe ist kaputt. Sie funktioniert nicht.~brandt:falsche Farbe:Ich möchte Blau. Das hier ist Grün!','zu teuer','passen = to fit. funktionieren = to work.','Die Schuhe passen nicht.|The shoes don’t fit.'),
T('jonas','Three steps and you’ll win. One: what you want. [[Ich möchte das umtauschen.]] Two: why. [[Es ist kaputt.]] Three: the proof. [[Hier ist der Kassenzettel.]]~Notice [[möchte]]. The second verb goes to the very end, whole: [[umtauschen]].','Ich *möchte* die Hose *umtauschen*.|I’d like to exchange the trousers.~Sie *passt nicht*.|They don’t fit.~*Hier ist* der Kassenzettel.|Here’s the receipt.'),
R('Does it fit, or is it broken?','doesn’t fit~broken','zu eng>0~Es funktioniert nicht.>1~zu lang>0~Es hat ein Loch.>1~zu groß>0~Das Licht geht nicht an.>1','“geht nicht” also means it doesn’t work.','Es hat ein Loch.|It has a hole.'),
P('One thing: “Die Hose passt nicht.” Two shoes: “Die Schuhe ___ nicht.”','passen~passt~passe','Several → passen.','Die Schuhe passen gut.|The shoes fit well.'),
F('A complaint by email. One word is wrong.','Ich möchte mein Geld zurück.',2,'meine','das Geld → mein.','leo'),
B('Ich möchte die Jacke umtauschen.','I’d like to exchange the jacket.','tauschen um','After “möchte”, one piece, at the end.'),
D('Der Mantel ist zu groß und hat ein Loch.','The coat is too big and has a hole.','das Loch → ein Loch.','brandt'),
Z('Die Lampe ist kaputt. Ich möchte sie umtauschen.','The lamp is broken. I’d like to exchange it.','ka-PUT, with a short u. UM-tow-shen, “tow” as in “town”.'),
V('shop','brandt','Customer service','Boss round. Karl’s new coat has a hole. She has heard every excuse in the world.','Moment. Noch einmal, bitte.',[
['Der Nächste! Was kann ich für Sie tun?|Next! What can I do for you?','You want to exchange the coat.','Ich möchte den Mantel umtauschen.',/möchte (den|diesen) mantel .*(umtauschen|zurückgeben)|möchte (den|diesen) mantel (umtauschen|zurückgeben)/,'“Ich möchte den Mantel umtauschen.”',[[/der mantel|dieser mantel/,'Den Mantel?|Den Mantel?','möchte + der word → den.'],[/tausche/,'Sie möchten …?|You would like …?','“Ich möchte … umtauschen.”']],'🧥'],
['Aha. Und warum?|I see. And why?','It has a hole.','Er hat ein Loch.',/(hat|ist) .*loch|loch/,'“Er hat ein Loch.”',[[/kaputt/,'Kaputt? Wo?|Broken? Where?','Be exact: “Er hat ein Loch.”']],'🕳️'],
['Hm. Haben Sie den Kassenzettel?|Hm. Do you have the receipt?','Yes, here it is.','Ja, hier ist der Kassenzettel.',/(ja|hier)/,'“Ja, hier, bitte.”',null,'🧾'],
['Leider haben wir nur diesen Mantel. Und jetzt?|Unfortunately we only have this coat. Now what?','Ask for your money back.','Dann möchte ich mein Geld zurück.',/geld .*zurück|geld zurück/,'“Ich möchte mein Geld zurück.”',[[/meine geld/,'Mein Geld.|Mein Geld.','das Geld → mein.']],'💶'],
['Gut … Oder: dreißig Euro weniger, und ich repariere ihn!|All right … Or thirty euros off, and I’ll mend it!','You got more than your money back. You got a deal.']])
],'You dial Anna’s number. A woman’s voice:|Karl? Nein. Diesen Namen höre ich seit dreißig Jahren nicht mehr.|Karl? No. I haven’t heard that name in thirty years.',[
T('lina','Want, why, proof. Three fingers. [[Ich möchte das umtauschen. Es ist zu klein. Hier ist der Kassenzettel.]] Say it three times and you’re done.','Ich möchte das *umtauschen*.|want~Es ist *zu klein*.|why~Hier ist *der Kassenzettel*.|proof'),
P('“Es passt nicht.” What’s wrong?','the size~the colour~the price','passen = to fit.','Es passt nicht.|It doesn’t fit.'),
P('Which is right?','Ich möchte das zurückgeben.~Ich möchte zurückgeben das.~Ich zurückgeben das.','The verb goes to the end.','Ich möchte das zurückgeben.|I’d like to return that.'),
Y('The lamp is broken.','Die Lampe ist kaputt.','kaputt with two t.'),
B('Das ist mir zu eng.','That’s too tight for me.','groß bin','eng = tight.')]);
