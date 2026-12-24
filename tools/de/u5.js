L(1,'Rooms and things','Name the rooms of a home and what’s in them.','brandt|The caretaker|Das ist die Küche.|This is the kitchen.|KÜCHE',
'die Wohnung|the flat~das Zimmer|the room~die Küche|the kitchen~das Bad|the bathroom~das Schlafzimmer|the bedroom~das Wohnzimmer|the living room~der Balkon|the balcony~das Bett|the bed~der Schrank|the wardrobe~das Sofa|the sofa~der Kühlschrank|the fridge~das Fenster|the window',[
S('Cologne. The caretaker shows you a flat. Karl looked at it last week.','brandt:Das ist das Wohnzimmer. Und hier ist die Küche.|This is the living room. And here is the kitchen.~leo:Wo ist das Bad?|Where is the bathroom?~brandt:Das Bad ist neben dem Schlafzimmer.|The bathroom is next to the bedroom.','How many rooms did you hear?','four~three~two','Wohnzimmer, Küche, Bad, Schlafzimmer.'),
T('jonas','German builds long words like a train. [[schlafen]] plus [[Zimmer]] is [[Schlafzimmer]], the bedroom. [[wohnen]] plus [[Zimmer]] is [[Wohnzimmer]].~The last carriage decides the article. [[Das Zimmer]], so everything with [[Zimmer]] at the end is [[das]].','schlafen + *das* Zimmer → *das* Schlafzimmer|bedroom~kühl + *der* Schrank → *der* Kühlschrank|fridge'),
R('Where does it belong?','Küche~Schlafzimmer','der Kühlschrank>0~das Bett>1~der Herd>0~der Kleiderschrank>1~die Tasse>0~das Kissen>1','der Herd is the cooker, das Kissen is the pillow.','der Herd|the cooker'),
P('das Kind + das Zimmer = ?','das Kinderzimmer~der Kinderzimmer~die Kindzimmer','The last part decides: das Zimmer.','das Kinderzimmer|the children’s room'),
C('Where are they right now?','mia:Balkon:Ich bin auf dem Balkon. Die Sonne scheint!~jonas:Küche:Ich koche gerade Suppe.~brandt:Bad:Moment! Ich dusche.','Schlafzimmer','Nobody but Mia said the room. You worked it out from the verb!','Ich bin auf dem Balkon.|I’m on the balcony.'),
F('A flat advert. One word is wrong.','Die Wohnung hat drei Zimmer und einen Balkon.',6,'ein','haben + der word → einen Balkon.'),
B('Meine Wohnung hat zwei Zimmer.','My flat has two rooms.','haben Zimmers','das Zimmer, die Zimmer: no change in the plural.'),
Z('Die Küche ist klein, aber das Wohnzimmer ist groß.','The kitchen is small, but the living room is big.','“Küche” has the soft “ch”. “groß” rhymes with “dose” in English, with a sharp s.'),
V('home','brandt','The caretaker','You’re pretending to look for a flat. Ask about the rooms.','Wie bitte?',[
['Guten Tag! Sie suchen eine Wohnung?|Hello! You’re looking for a flat?','Yes. Say it in a full sentence.','Ja, ich suche eine Wohnung.',/ich suche (eine )?\S+/,'“Ja, ich suche eine Wohnung.”',[[/ein wohnung/,'Eine Wohnung!|Eine Wohnung!','die Wohnung → eine.'],[/^ja/,'Ein Zimmer? Eine Wohnung?|A room? A flat?','Whole sentence: “Ich suche …”']]],
['Diese hier hat zwei Zimmer. Haben Sie Fragen?|This one has two rooms. Do you have questions?','Ask where the kitchen is.','Wo ist die Küche?',/wo ist (die )?küche/,'“Wo ist die Küche?”',[[/(der|das) küche/,'Die Küche!|Die Küche!','Ends in -e: die.']],'🍳'],
['Hier, bitte. Und da ist das Bad.|Here you go. And there is the bathroom.','Ask if the flat has a balcony.','Hat die Wohnung einen Balkon?',/(hat .*|gibt es |haben sie )(einen )balkon/,'“Hat die Wohnung einen Balkon?”',[[/ein balkon/,'Einen Balkon, ja!|Einen Balkon, yes!','der Balkon → einen.']],'🌇'],
['Leider nein. Der alte Koch wollte auch einen Balkon!|Sadly not. The old cook wanted a balcony too!','Karl was here! And he wants a balcony.']])
],'On the kitchen table lies a cut-out advert:|Suche ruhige Wohnung mit Balkon. Karl W.|Looking for a quiet flat with a balcony. Karl W.',[
T('lina','Walk through your own home and name each room out loud. [[die Küche, das Bad, das Schlafzimmer.]] Tomorrow morning, do it again.','die Küche|kitchen~das Bad|bathroom~der Balkon|balcony'),
P('You sleep in the …','Schlafzimmer~Wohnzimmer~Bad','schlafen = to sleep.','das Schlafzimmer|the bedroom'),
P('“___ Kühlschrank ist leer.”','Der~Die~Das','der Schrank → der Kühlschrank.','der Kühlschrank|the fridge'),
Y('the window','das Fenster','das Fenster, die Fenster.'),
B('Wo ist das Bad?','Where is the bathroom?','die Wer','das Bad.')]);

L(2,'Big, small, bright','Describe a home with adjectives and their opposites.','mia|Three flats, one choice|Wie ist die Wohnung?|What’s the flat like?|HELL',
'groß|big~klein|small~hell|bright~dunkel|dark~laut|loud~ruhig|quiet~neu|new~alt|old~schön|beautiful~hässlich|ugly~sehr|very~zu|too',[
C('What does each of them say about their flat?','mia:hell:Meine Wohnung ist klein, aber sehr hell.~jonas:laut:Mein Zimmer ist leider sehr laut.~brandt:ruhig:Bei uns ist es ganz ruhig.','dunkel','After “ist”, the adjective never changes.','Die Wohnung ist sehr hell.|The flat is very bright.'),
T('lina','Good news. After [[ist]], an adjective has no ending at all. [[Der Tisch ist alt. Die Lampe ist alt. Das Buch ist alt.]]~Learn them in pairs of opposites, like two sides of a coin: [[groß, klein. Hell, dunkel. Laut, ruhig.]]','Das Zimmer ist *hell*.|The room is bright.~Das Zimmer ist *zu* dunkel.|The room is too dark.~Es ist *nicht* sehr groß.|It’s not very big.'),
R('Good or bad for a flat?','good~bad','hell>0~laut>1~ruhig>0~zu dunkel>1~sehr schön>0~zu klein>1~hässlich>1','zu + adjective is usually a complaint.','zu klein|too small'),
P('The opposite of “alt” for a house is …','neu~jung~klein','A house is neu. Only people and animals are jung.','neu|new'),
P('“Die Wohnung ist zu teuer.” What does it mean?','It costs more than they want.~It’s very cheap.~It costs a lot, and they want it.','zu = too. sehr = very.','Die Miete ist zu hoch.|The rent is too high.'),
F('Mia writes about the flat. One word is wrong.','Das Zimmer ist klein, aber schön.',3,'kleine','After “ist” there’s no ending: klein.'),
D('Die Küche ist neu, aber das Bad ist sehr alt.','The kitchen is new, but the bathroom is very old.','A comma before “aber”.'),
Z('Das Schlafzimmer ist ruhig und sehr schön.','The bedroom is quiet and very beautiful.','“ruhig” ends like “ich”: ROO-ikh. In “schön”, round your lips.'),
V('home','mia','Mia, on a video call','You’ve just seen a flat. Mia wants every detail.','Was? Das Internet ist so schlecht.',[
['Und? Wie ist die Wohnung?|So? What’s the flat like?','Say it’s small but bright.','Sie ist klein, aber hell.',/klein.*hell|hell.*klein/,'“Sie ist klein, aber hell.”',[[/klein/,'Oh. Ist sie auch dunkel?|Oh. Is it dark too?','Add “aber hell”.'],[/hell/,'Und groß?|And big?','Say it’s small too: “klein, aber hell”.']],'🔆'],
['Klein ist okay. Ist es dort laut?|Small is fine. Is it loud there?','No, it’s very quiet.','Nein, es ist sehr ruhig.',/ruhig|nicht laut|leise/,'“Es ist sehr ruhig.”',null,'🤫'],
['Und die Küche?|And the kitchen?','It’s old, but beautiful.','Die Küche ist alt, aber schön.',/alt.*schön|schön.*alt/,'“Die Küche ist alt, aber schön.”',[[/alte|schöne/,'Alt. Schön. Ohne „e“!|Alt. Schön. Without “e”!','No ending after “ist”.'],[/alt/,'Alt … und hässlich?|Old … and ugly?','Add “aber schön”.']],'✨'],
['Das klingt gut! Was kostet sie?|That sounds good! What does it cost?','You can sell a flat in German, or warn somebody off one.']])
],'A voice message from Mia. Behind her, somebody is talking:|Die Wohnung in der Mondstraße ist hell und hat einen Balkon!|The flat in Mondstraße is bright and has a balcony!',[
T('jonas','Say them like a ping-pong ball, left and right. [[groß, klein]]. [[hell, dunkel]]. [[laut, ruhig]]. [[neu, alt]].','groß ↔ klein|big, small~hell ↔ dunkel|bright, dark~laut ↔ ruhig|loud, quiet'),
P('The opposite of “hell” is …','dunkel~laut~klein','hell, dunkel.','dunkel|dark'),
P('Which sentence is correct?','Das Haus ist alt.~Das Haus ist altes.~Das Haus ist alte.','No ending after “ist”.','Das Haus ist alt.|The house is old.'),
Y('The room is quiet.','Das Zimmer ist ruhig.','das Zimmer.'),
B('Die Wohnung ist zu laut.','The flat is too loud.','sehr laute','zu = too.')]);

L(3,'There is, there are','Say what a place has with es gibt, and ask about it.','leo|What is in the street?|Gibt es hier einen Supermarkt?|Is there a supermarket here?|ES GIBT',
'Es gibt …|There is, there are …~der Supermarkt|the supermarket~der Park|the park~die Apotheke|the pharmacy~die Schule|the school~der Garten|the garden~der Keller|the cellar~die Waschmaschine|the washing machine~viele Geschäfte|many shops~in der Nähe|nearby~hier|here~dort|there',[
S('Mondstraße, Cologne. Leo asks a woman in the street.','leo:Entschuldigung, gibt es hier einen Supermarkt?|Excuse me, is there a supermarket here?~brandt:Ja, dort. Und es gibt auch eine Bäckerei.|Yes, over there. And there’s a bakery too.~leo:Super. Gibt es auch einen Park?|Great. Is there a park too?~brandt:Nein, leider nicht.|No, unfortunately not.','What does the street not have?','a park~a bakery~a supermarket','leider nicht = no.'),
T('jonas','[[Es gibt]] means there is and there are. One form for everything. Isn’t that nice?~After it, der words change, just like when you order: [[Es gibt einen Park.]] And for none: [[Es gibt keinen Park.]]','Es gibt *einen* Park.|There is a park.~Es gibt *eine* Schule.|There is a school.~Es gibt *viele* Cafés.|There are many cafés.'),
R('“Es gibt …”','einen~eine~ein','Park (der)>0~Schule (die)>1~Kino (das)>2~Garten (der)>0~Apotheke (die)>1~Café (das)>2~Keller (der)>0','Only der words: einen.','Es gibt einen Garten.|There is a garden.'),
P('“Es ist” or “es gibt”? You want to say “There’s a bank here.”','Es gibt hier eine Bank.~Es ist hier eine Bank.~Es hat hier eine Bank.','To say something exists: es gibt.','Es gibt hier eine Bank.|There’s a bank here.'),
F('A tenant writes an email. One word is wrong.','Gibt es im Haus eine Waschmaschine?',0,'Gebt','es → gibt, always.','leo'),
B('Gibt es hier in der Nähe eine Apotheke?','Is there a pharmacy near here?','einen ist','die Apotheke → eine.','Ask: “Is there a pharmacy near here?”'),
D('In der Mondstraße gibt es viele Cafés.','There are many cafés in Mondstraße.','Place first, verb second: gibt es.','brandt'),
Z('Gibt es hier einen Supermarkt in der Nähe?','Is there a supermarket near here?','“gibt” sounds like “geept”, with a p. “Nähe” is NAY-uh.'),
V('street','brandt','A woman with a dog','You’re looking for the flat with the balcony. Ask about the area first.','Wie bitte? Der Hund ist so laut.',[
['Guten Tag! Suchen Sie etwas?|Hello! Are you looking for something?','Ask if there’s a café here.','Gibt es hier ein Café?',/gibt es .*(café|cafe)/,'“Gibt es hier ein Café?”',[[/ist (hier|das|da) .*cafe/,'Gibt es …?|Is there …?','Ask with “Gibt es …?”'],[/ich suche .*cafe/,'Ah! Fragen Sie doch: Gibt es …?|Ah! You could ask: Gibt es …?','Practise “Gibt es hier ein Café?”']],'☕'],
['Ja, dort an der Ecke. Wohnen Sie hier?|Yes, there on the corner. Do you live here?','No. Ask whether there’s a free flat here.','Nein. Gibt es hier eine Wohnung?',/gibt es .*wohnung/,'“Gibt es hier eine Wohnung?”',[[/nein/,'Ach so. Und?|I see. And?','Ask about a flat: “Gibt es …?”']],'🏠'],
['Ja! Im Haus Nummer neun, mit Balkon.|Yes! In number nine, with a balcony.','Ask if there’s a garden too.','Gibt es auch einen Garten?',/(gibt es|hat) .*einen (kleinen )?garten/,'“Gibt es auch einen Garten?”',[[/(ein|eine) garten/,'Einen Garten, ja.|Einen Garten, yes.','der Garten → einen.']],'🌳'],
['Nein, aber einen Koch! Der alte Mann kocht für das ganze Haus.|No, but there’s a cook! The old man cooks for the whole house.','One little phrase, and you found the right house.']])
],'On the door of number nine there’s a list of names:|K. Weiß, dritter Stock. Bitte nicht klingeln!|K. Weiß, third floor. Please don’t ring!',[
T('lina','Look around you and count. [[Es gibt einen Tisch. Es gibt eine Lampe. Es gibt zwei Fenster.]] It’s always [[gibt]], never anything else.','Es gibt ein Bett.|There’s a bed.~Es gibt zwei Fenster.|There are two windows.'),
P('“Es ___ hier zwei Schulen.”','gibt~geben~sind','es gibt, even for many.','Es gibt zwei Schulen.|There are two schools.'),
P('“Es gibt ___ Park.” (none)','keinen~kein~nicht','der Park → keinen.','Es gibt keinen Park.|There’s no park.'),
Y('There is a garden.','Es gibt einen Garten.','der Garten → einen.'),
B('Gibt es hier ein Kino?','Is there a cinema here?','einen ist','das Kino → ein.')]);

L(4,'Looking for a flat','Understand an advert, phone the landlord and ask the right questions.','jonas|The advert|Ist die Wohnung noch frei?|Is the flat still available?|ZU MIETEN',
'die Miete|the rent~mieten|to rent~der Vermieter|the landlord~die Vermieterin|the landlady~die Anzeige|the advert~frei|free, available~der Quadratmeter|the square metre~im Erdgeschoss|on the ground floor~im dritten Stock|on the third floor~möbliert|furnished~die Nebenkosten|the extra costs~ab sofort|from now on',[
S('Herr Schneider reads you an advert from the newspaper.','jonas:Zwei Zimmer, fünfzig Quadratmeter, dritter Stock.|Two rooms, fifty square metres, third floor.~leo:Wie hoch ist die Miete?|How much is the rent?~jonas:Sechshundert Euro, plus Nebenkosten.|Six hundred euros, plus extra costs.','Is anything else to pay besides 600 euros?','yes, the extra costs~no, that’s everything~yes, for the furniture','Nebenkosten: heating, water and so on.'),
T('jonas','Adverts are written in code. [[Zi.]] is Zimmer. [[qm]] is Quadratmeter. [[NK]] is Nebenkosten.~And [[warm]] doesn’t mean cosy. [[Warmmiete]] means the heating is included. [[Kaltmiete]] means it isn’t.','2 Zi., 50 qm, 3. OG|two rooms, 50 m², third floor~Die Miete ist *kalt* 600 Euro.|600 euros without heating~Die Miete ist *warm* 750 Euro.|750 euros with heating'),
K('What’s the rent?','Die Miete ist siebenhundertfünfzig Euro.','750','siebenhundert + fünfzig.','jonas','siebenhundertfünfzig|750'),
R('Good question for a landlord, or not?','good~odd','Wie hoch ist die Miete?>0~Wie heißt Ihr Hund?>1~Ist die Wohnung noch frei?>0~Gibt es einen Balkon?>0~Essen Sie gern Fisch?>1~Wann kann ich sie sehen?>0~Haben Sie Geburtstag?>1','These four questions are all you need.','Ist die Wohnung noch frei?|Is the flat still free?'),
P('“Warmmiete 800 €” means …','heating is included~it is a sunny flat~heating costs extra','warm = with heating.','die Warmmiete|rent including heating'),
F('An email to a landlady. One word is wrong.','Ich suche eine Wohnung mit zwei Zimmern.',2,'ein','die Wohnung → eine.','leo'),
D('Ist die Wohnung noch frei?','Is the flat still available?','noch frei = still free.','jonas'),
Z('Wie hoch ist die Miete?','How much is the rent?','“hoch” has the hard “ch” from the throat, like clearing it softly.'),
V('home','brandt','The landlady, on the phone','A free flat in the same house as Karl! Get an appointment.','Hallo? Ich höre Sie schlecht.',[
['Krüger, guten Tag.|Krüger, hello.','Say hello, and ask if the flat is still free.','Guten Tag! Ist die Wohnung noch frei?',/ist (die |ihre )?wohnung noch frei/,'“Ist die Wohnung noch frei?”',[[/frei/,'Was ist frei?|What’s free?','Full question: “Ist die Wohnung noch frei?”'],[/hallo|guten tag/,'Ja? Bitte?|Yes? Hello?','Now ask your question.']],'📞'],
['Ja, sie ist noch frei. Haben Sie Fragen?|Yes, it’s still available. Any questions?','Ask about the rent.','Wie hoch ist die Miete?',/(wie hoch|wie viel|was) .*(miete|kostet)|miete/,'“Wie hoch ist die Miete?” or “Was kostet die Wohnung?”'],
['Fünfhundertachtzig, warm.|Five hundred and eighty, heating included.','Good! Ask when you can see it.','Wann kann ich die Wohnung sehen?',/wann kann ich .*sehen/,'“Wann kann ich die Wohnung sehen?”',[[/kann ich sehen die/,'… die Wohnung sehen!|… die Wohnung sehen!','“sehen” goes to the end.'],[/wann/,'Wann … was?|When … what?','“Wann kann ich die Wohnung sehen?”']],'🔑'],
['Morgen um fünf. Aber leise! Der Koch schläft am Tag.|Tomorrow at five. But quietly! The cook sleeps during the day.','A real viewing appointment. Many Berliners dream of that.']])
],'You find Karl’s own advert on the notice board:|Koche für Sie! Billig und gut. Karl, dritter Stock.|I’ll cook for you! Cheap and good. Karl, third floor.',[
T('lina','Four questions, four fingers. Is it free? How much? How big? When can I see it? Learn them by heart, and you’re ready to phone.','Ist sie noch frei?|Is it still free?~Wie hoch ist die Miete?|How much is the rent?~Wie groß ist sie?|How big is it?'),
P('“im Erdgeschoss” is …','on the ground floor~in the cellar~on the third floor','die Erde = the ground, the earth.','im Erdgeschoss|on the ground floor'),
P('“möbliert” means there is …','furniture in it~a garden~no rent','die Möbel = furniture.','möbliert|furnished'),
Y('I’m looking for a room.','Ich suche ein Zimmer.','das Zimmer → ein.'),
B('Wie groß ist die Wohnung?','How big is the flat?','hoch der','Wie groß = how big.')]);

L(5,'House rules','Boss round: read a sign, ring the right bell and talk to the neighbours.','theo|Boss: the third floor|Wer ist da?|Who’s there?|HAUSORDNUNG',
'die Hausordnung|the house rules~die Treppe|the stairs~die Tür|the door~klingeln|to ring the bell~der Müll|the rubbish~das Fahrrad|the bicycle~leise|quiet, quietly~Ruhe!|Quiet!~bitte nicht|please don’t~zwischen zehn und sechs|between ten and six~verboten|forbidden~erlaubt|allowed',[
S('A sign in the hallway. Mia reads it out.','mia:Keine Musik nach zehn Uhr. Keine Fahrräder im Haus.|No music after ten. No bicycles in the house.~leo:Und Hunde?|And dogs?~mia:Hunde sind erlaubt. Aber bitte leise!|Dogs are allowed. But quiet, please!','What is allowed?','dogs~bicycles~music at midnight','erlaubt = allowed.'),
T('lina','When Germans tell strangers what to do, they put the verb first and add [[Sie]]. [[Klingeln Sie bitte!]] Please ring.~For don’t, just add [[nicht]]. [[Klingeln Sie bitte nicht!]] With a friend you simply drop everything: [[Komm! Mach die Tür zu!]]','Kommen *Sie* bitte!|Please come! (polite)~Komm!|Come! (friend)~Rauchen Sie bitte *nicht*!|Please don’t smoke!'),
R('To a friend or to a stranger?','friend~stranger','Komm!>0~Kommen Sie!>1~Warten Sie bitte!>1~Warte!>0~Sei leise!>0~Seien Sie leise!>1','“Sie” after the verb is the polite form.','Warten Sie bitte!|Please wait!'),
R('erlaubt or verboten?','erlaubt~verboten','Hier dürfen Sie parken.>0~Rauchen verboten!>1~Hunde sind willkommen.>0~Bitte keine Fahrräder.>1~Nicht klingeln!>1~Kinder dürfen hier spielen.>0','keine and nicht: not allowed.','Rauchen verboten!|No smoking!'),
F('A note on the rubbish bin. One word is wrong.','Bitte bringen Sie den Müll in den Keller.',3,'der','der Müll → den Müll.','brandt'),
B('Bitte klingeln Sie nicht nach zehn Uhr.','Please don’t ring after ten o’clock.','kein vor','verb + Sie + nicht.'),
D('Machen Sie bitte die Musik leise!','Turn the music down, please!','Verb first, then Sie.','jonas'),
Z('Entschuldigung, machen Sie bitte die Tür auf!','Excuse me, please open the door!','“aufmachen” splits: machen … auf. “Tür” has the ü from “fünf”.'),
V('home','theo','A voice behind the door','Boss round. Third floor, the door with no nameplate. Be polite. He doesn’t trust you.','Was? Gehen Sie weg!',[
['Ruhe! Es ist drei Uhr. Wer ist da?|Quiet! It’s three o’clock. Who’s there?','Apologise and say your name.','Entschuldigung! Ich heiße Leo.',/(entschuldigung|tut mir leid|verzeihung).*(ich (heiße|bin)|mein name)|(ich (heiße|bin)|mein name) \S+.*(entschuldigung|leid)/,'“Entschuldigung! Ich heiße …”',[[/ich (heiße|bin)|mein name/,'Und warum so laut?|And why so loud?','Say sorry first: “Entschuldigung!”'],[/entschuldigung|leid/,'Und Ihr Name?|And your name?','Add “Ich heiße …”.']]],
['Den Namen kenne ich nicht. Was möchten Sie?|I don’t know that name. What do you want?','Ask him to open the door, politely.','Bitte machen Sie die Tür auf.',/(machen sie .*auf|öffnen sie|können sie .*(aufmachen|öffnen))/,'“Machen Sie bitte die Tür auf!”',[[/mach (die|bitte)/,'Mach? Sind wir Freunde?|Mach? Are we friends?','Polite: “Machen Sie …”'],[/machen sie/,'Die Tür … was?|The door … what?','aufmachen: finish with “auf”.']],'🚪','machen sie öffnen'],
['Nein. Ich suche keine Freunde. Haben Sie Hunger?|No. I’m not looking for friends. Are you hungry?','Surprise! Say yes.','Ja, ich habe Hunger.',/(ich habe|sehr|großen) .*hunger|^ja/,'“Ja, ich habe Hunger.”',[[/ich bin hunger/,'Sie haben Hunger!|You HAVE hunger!','ich habe Hunger, ich bin hungrig.']],'🍲'],
['Suppe steht vor der Tür. Essen Sie, und gehen Sie dann. Bitte.|There’s soup outside the door. Eat, and then go. Please.','You talked to Karl Weiß. Through a door, but still.']])
],'Under the soup bowl, a napkin:|Sagen Sie meinem Bruder: Ich bin nicht böse. Ich habe Angst.|Tell my brother: I am not angry. I am afraid.',[
T('jonas','Take the normal sentence: [[Sie kommen]]. Turn it around: [[Kommen Sie!]] Done. That’s the polite command.','Sie warten. → Warten *Sie*!|Wait!~Sie öffnen die Tür. → Öffnen *Sie* die Tür!|Open the door!'),
P('Polite: “Please wait!”','Warten Sie bitte!~Sie bitte warten!~Warte Sie bitte!','Verb first, then Sie.','Warten Sie bitte!|Please wait!'),
P('“verboten” means …','not allowed~free~loud','erlaubt is the opposite.','verboten|forbidden'),
Y('Quiet, please!','Ruhe, bitte!','die Ruhe = silence, calm.'),
B('Kommen Sie bitte in die Küche.','Please come into the kitchen.','Komm der','Verb first, then Sie.')]);
