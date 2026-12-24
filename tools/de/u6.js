L(1,'Places in town','Name the places in a town and say where you’re going.','mia|A map of Cologne|Wohin gehst du?|Where are you going?|STADTPLAN',
'die Stadt|the city, town~der Bahnhof|the station~die Bank|the bank~die Post|the post office~das Museum|the museum~die Kirche|the church~das Krankenhaus|the hospital~das Rathaus|the town hall~die Bibliothek|the library~der Platz|the square~Wohin gehst du?|Where are you going?~Ich gehe zum Bahnhof.|I’m going to the station.',[
C('Where are the three of them going?','mia:Bibliothek:Ich brauche ein Buch. Ich gehe zur Bibliothek.~leo:Post:Ich habe einen Brief. Ich gehe zur Post.~brandt:Bahnhof:Mein Zug kommt gleich. Ich gehe zum Bahnhof.','Museum','zum or zur? You’ll see in a moment.','Ich gehe zur Post.|I’m going to the post office.'),
T('jonas','To go to a place in town, use [[zu]]. It melts together with the article.~For der and das words: [[zum]]. For die words: [[zur]]. An m for the men, an r for the ladies.','der Bahnhof → *zum* Bahnhof|to the station~das Museum → *zum* Museum|to the museum~die Post → *zur* Post|to the post office'),
R('zum or zur?','zum~zur','Bahnhof (der)>0~Bank (die)>1~Museum (das)>0~Kirche (die)>1~Rathaus (das)>0~Apotheke (die)>1~Park (der)>0','die → zur. Everything else → zum.','Ich gehe zur Bank.|I’m going to the bank.'),
P('You need stamps. Where do you go?','zur Post~zur Bank~zum Museum','die Briefmarke = the stamp.','die Briefmarke|the stamp'),
P('And money?','zur Bank~zur Kirche~zum Bahnhof','die Bank is also a bench in the park!','zur Bank|to the bank'),
F('Leo sends a text. One word is wrong.','Ich gehe jetzt zum Bahnhof.',3,'zur','der Bahnhof → zum.','leo'),
B('Wie komme ich zum Krankenhaus?','How do I get to the hospital?','zur gehst','das Krankenhaus → zum.','Ask: “How do I get to the hospital?”'),
Z('Entschuldigung, wie komme ich zur Bibliothek?','Excuse me, how do I get to the library?','Bib-lee-o-TAKE: the stress is at the end.'),
V('street','mia','Mia','You split up to look for Karl’s old friends. Plan it.','Was? Hier fahren so viele Autos.',[
['Okay, wir suchen zusammen. Wohin gehst du zuerst?|Okay, let’s search together. Where are you going first?','You’re going to the station.','Ich gehe zum Bahnhof.',/zum bahnhof/,'“Ich gehe zum Bahnhof.”',[[/zur bahnhof/,'Der Bahnhof … zum!|Der Bahnhof … zum!','der → zum.'],[/(in|nach|zu) (den |der )?bahnhof/,'Zum!|Zum!','To a place in town: zum / zur.']],'🚉'],
['Gut. Ich gehe zum Museum. Und dann?|Good. I’m going to the museum. And then?','Then to the library. Start with “Dann”.','Dann gehe ich zur Bibliothek.',/dann gehe ich zur bibliothek/,'“Dann gehe ich zur Bibliothek.”',[[/dann ich/,'Dann gehe ich …|Dann gehe ich …','Verb in second place.'],[/zum bibliothek/,'Die Bibliothek … zur!|Die Bibliothek … zur!','die → zur.']],'📚'],
['Und wo treffen wir uns?|And where do we meet?','At the café, at five.','Um fünf im Café.',/(um fünf.*cafe|cafe.*um fünf)/,'“Um fünf im Café.”',[[/cafe/,'Und wann?|And when?','Add the time: “um fünf”.'],[/um fünf/,'Und wo?|And where?','Add the place: “im Café”.']],'☕'],
['Perfekt. Bis später!|Perfect. See you later!','You can plan a walk through any German town.']])
],'At the library, a book is reserved in your name. Inside:|Karl kocht jeden Dienstag in der Kirche. Für alle.|Karl cooks in the church every Tuesday. For everybody.',[
T('lina','Two doors. On the first it says [[zum]], for der and das. On the second [[zur]], only for die.','*zum* Park, *zum* Kino|der, das~*zur* Schule, *zur* Kirche|die'),
P('“Ich gehe ___ Schule.”','zur~zum~zu','die Schule → zur.','zur Schule|to school'),
P('Books live in the …','Bibliothek~Post~Kirche','die Bibliothek = library.','die Bibliothek|the library'),
Y('I’m going to the bank.','Ich gehe zur Bank.','die Bank → zur.'),
B('Ich gehe heute zum Museum.','I’m going to the museum today.','zur ins','das Museum → zum.')]);

L(2,'Asking the way','Ask for directions and follow them: left, right, straight on.','jonas|Lost in the old town|Wie komme ich zum Dom?|How do I get to the cathedral?|LINKS RECHTS',
'links|left~rechts|right~geradeaus|straight on~die Straße|the street~die Kreuzung|the crossroads~die Ampel|the traffic light~die erste Straße links|the first street on the left~weit|far~nah|near~der Weg|the way~Ich bin fremd hier.|I’m a stranger here.~zu Fuß|on foot',[
S('Leo asks a man on the corner.','leo:Entschuldigung, wie komme ich zum Dom?|Excuse me, how do I get to the cathedral?~jonas:Gehen Sie geradeaus und dann die zweite Straße links.|Go straight on and then take the second street on the left.~leo:Ist es weit?|Is it far?~jonas:Nein, fünf Minuten zu Fuß.|No, five minutes on foot.','Where does Leo turn?','second street on the left~first street on the left~second street on the right','die zweite Straße links.'),
T('jonas','People don’t give you every word, so catch three things. Direction: [[links, rechts, geradeaus]]. Number: [[die erste, die zweite, die dritte]]. Landmark: [[an der Ampel, an der Kreuzung]].~And repeat it back. [[Also geradeaus, dann links?]] That wins you time and shows you understood.','Gehen Sie *geradeaus*.|Go straight on.~Nehmen Sie die *erste* Straße *rechts*.|Take the first street on the right.~*An der Ampel* links.|Left at the traffic light.'),
R('Which way?','← links~rechts →','die erste links>0~an der Ampel rechts>1~dann nach links>0~auf der rechten Seite>1~gleich links>0~die zweite rechts>1','Say it with your hand while you listen.','auf der rechten Seite|on the right-hand side'),
P('Listen. Where is the bank?','right at the traffic light~left at the traffic light~straight on','an der Ampel rechts.','An der Ampel rechts.|Right at the traffic light.','Gehen Sie geradeaus bis zur Ampel und dann rechts.','brandt'),
P('One more. How do you get there?','first left, then second right~first right, then second left~second left, then first right','erste links, zweite rechts.','die zweite Straße rechts|the second street on the right','Nehmen Sie die erste Straße links und dann die zweite rechts.','jonas'),
F('Directions on a napkin. One word is wrong.','Gehen Sie hier geradeaus und dann links.',0,'Geht','Polite command: Gehen Sie.','brandt'),
B('Ist es weit zu Fuß?','Is it far on foot?','nah mit','zu Fuß = on foot.'),
Z('Entschuldigung, wie komme ich zum Bahnhof?','Excuse me, how do I get to the station?','Put the stress on BAHN: BAHN-hohf.'),
V('street','brandt','A woman at the bus stop','Find the church where Karl cooks. Check that you understood.','Wie bitte?',[
['Ja, bitte? Kann ich helfen?|Yes? Can I help?','Ask the way to the church.','Wie komme ich zur Kirche?',/wie komme ich zur kirche|wo ist die kirche/,'“Wie komme ich zur Kirche?”',[[/zum kirche/,'Zur Kirche!|Zur Kirche!','die Kirche → zur.']],'⛪'],
['Gehen Sie geradeaus und dann die erste Straße rechts.|Go straight on, then take the first street on the right.','Repeat it to be sure: “Also geradeaus und …?”','Also geradeaus und dann rechts?',/geradeaus.*rechts/,'“Also geradeaus und dann rechts?”',[[/links/,'Nein! Rechts!|No! Right!','She said rechts.'],[/rechts/,'Zuerst geradeaus!|Straight on first!','Repeat both parts.']],'➡️'],
['Genau. An der Ampel ist die Kirche.|Exactly. The church is at the traffic light.','Ask if it’s far.','Ist es weit?',/weit|wie lange/,'“Ist es weit?”',null,'🚦'],
['Nur drei Minuten. Riechen Sie die Suppe?|Only three minutes. Can you smell the soup?','You can get lost anywhere now, and get back again.']])
],'Chalk arrows on the church steps, and one sentence:|Links ist die Küche. Rechts ist die Vergangenheit.|On the left is the kitchen. On the right is the past.',[
T('lina','Stand up! Point left and say [[links]]. Point right: [[rechts]]. Point ahead: [[geradeaus]]. Your body remembers better than your head.','links|left~rechts|right~geradeaus|straight on'),
P('“geradeaus” means …','straight on~turn round~at the corner','Not left, not right.','geradeaus|straight on'),
P('“die dritte Straße links”','third street on the left~first street on the left~third street on the right','drei → dritte.','die dritte Straße links|the third street on the left'),
Y('Is it far?','Ist es weit?','weit = far.'),
B('Nehmen Sie die erste Straße links.','Take the first street on the left.','eins Nimm','die erste Straße.')]);

L(3,'Bus and train','Say how you travel and change at the right station.','leo|Line 9|Womit fährst du?|How are you travelling?|LINIE 9',
'der Bus|the bus~der Zug|the train~die U-Bahn|the underground~das Auto|the car~das Fahrrad|the bicycle~das Flugzeug|the plane~fahren|to go, drive~umsteigen|to change (trains)~aussteigen|to get off~einsteigen|to get on~die Haltestelle|the stop~mit dem Bus|by bus',[
S('At the bus stop.','mia:Fährst du mit dem Auto?|Are you going by car?~leo:Nein, ich fahre mit der U-Bahn.|No, I’m taking the underground.~mia:Dann musst du am Rathaus umsteigen.|Then you have to change at the town hall.','What must Leo do at the town hall?','change lines~get off and walk~buy a ticket','umsteigen = to change.'),
T('jonas','For transport, use [[mit]]. After [[mit]], the article changes. [[der]] and [[das]] become [[dem]]. [[die]] becomes [[der]].~Yes, die becomes der. I’m sorry. Learn three examples and you’re safe: [[mit dem Bus, mit dem Auto, mit der Bahn]].','der Bus → mit *dem* Bus|by bus~das Auto → mit *dem* Auto|by car~die U-Bahn → mit *der* U-Bahn|by underground'),
R('mit dem or mit der?','mit dem~mit der','Bus (der)>0~U-Bahn (die)>1~Auto (das)>0~Zug (der)>0~Straßenbahn (die)>1~Fahrrad (das)>0','Only die words: mit der.','mit der Straßenbahn|by tram'),
I('“fahren” gets two dots for du and er.','','mit dem Bus','lina','ich:fahre:me~du:fährst:a friend~er:fährt:he~wir:fahren:we','a becomes ä for du and er: du fährst, er fährt.','Er fährt mit dem Bus.|He’s going by bus.'),
C('How do they get to work?','mia:Fahrrad:Ich fahre immer mit dem Fahrrad.~jonas:zu Fuß:Ich gehe zu Fuß. Ich wohne ganz nah.~brandt:Zug:Ich fahre mit dem Zug und lese.','Auto','fahren with wheels, gehen on foot.','Ich gehe zu Fuß.|I walk.'),
F('A travel tip from Paul. One word is wrong.','Du fährst mit der Bahn und steigst am Dom aus.',9,'um','aussteigen = to get off: steigst … aus.','leo'),
D('Wir fahren mit dem Zug nach Hamburg.','We’re going to Hamburg by train.','mit dem Zug, nach + city.'),
Z('Ich fahre mit der U-Bahn und steige am Rathaus um.','I take the underground and change at the town hall.','“U-Bahn” is OO-bahn. “umsteigen” splits, so say “um” clearly at the end.'),
V('street','mia','Mia','It’s Tuesday, and Karl cooks in the church at six. How do you get there?','Wie bitte?',[
['Womit fahren wir? Mit dem Auto?|How do we travel? By car?','No. Take the bus or the underground.','Nein, wir fahren mit dem Bus.',/mit (dem (bus|fahrrad|zug)|der (u bahn|u-bahn|bahn|straßenbahn))/,'“Wir fahren mit dem Bus.”',[[/mit (der|den) bus|mit bus/,'Mit dem Bus!|Mit dem Bus!','der Bus → mit dem.'],[/mit (dem|die) (u|bahn)/,'Mit der Bahn!|Mit der Bahn!','die Bahn → mit der.']],'🚌','u-bahn'],
['Gut. Wo steigen wir ein?|Good. Where do we get on?','At the station: “Am …”','Am Bahnhof.',/am bahnhof/,'“Am Bahnhof.”',[[/im bahnhof|bahnhof/,'Am Bahnhof!|Am Bahnhof!','am = an dem: at the station.']],'🚏'],
['Und müssen wir umsteigen?|And do we have to change?','Yes, at the cathedral: “am Dom”.','Ja, wir steigen am Dom um.',/am dom/,'“Ja, wir steigen am Dom um” or “Ja, am Dom”.',null,'🔁'],
['Alles klar. Schnell, der Bus kommt!|All clear. Quick, the bus is coming!','You’re ready for the Berlin underground at rush hour.']])
],'On the bus seat somebody left a ticket from 1989:|Köln nach Berlin. Einfach. Nicht benutzt.|Cologne to Berlin. One way. Not used.',[
T('lina','Learn only two pictures. A bus, [[mit dem]]. A Bahn, [[mit der]]. If it ends in Bahn, it’s [[mit der]].','mit *dem* Bus|by bus~mit *der* Bahn|by train'),
P('“Ich fahre ___ Fahrrad.”','mit dem~mit der~mit das','das Fahrrad → mit dem.','mit dem Fahrrad|by bike'),
P('“Du ___ nach Köln.”','fährst~fahrst~fahrt','a → ä.','Du fährst nach Köln.|You’re going to Cologne.'),
Y('by car','mit dem Auto','das Auto → dem.'),
B('Wo müssen wir umsteigen?','Where do we have to change?','um steigen','After “müssen”, the verb stays in one piece at the end.')]);

L(4,'In, on, next to','Say exactly where something is.','brandt|The church kitchen|Wo ist der Schlüssel?|Where is the key?|UNTER DEM TISCH',
'in|in~an|at, on (a wall)~auf|on, on top of~unter|under~über|above~neben|next to~zwischen|between~vor|in front of~hinter|behind~das Regal|the shelf~die Wand|the wall~die Ecke|the corner',[
C('Listen. Where is the cat?','mia:unter:Die Katze ist unter dem Tisch.~jonas:auf:Nein, sie ist auf dem Tisch!~brandt:hinter:Jetzt ist sie hinter der Tür.','neben','unter: under, auf: on, hinter: behind.','Die Katze ist unter dem Tisch.|The cat is under the table.'),
T('lina','When something is somewhere, and nothing moves, the article changes like after [[mit]]. [[Der Tisch]]: [[auf dem Tisch]]. [[Die Tür]]: [[hinter der Tür]].~And two short forms you’ll hear every day: [[in dem]] becomes [[im]], [[an dem]] becomes [[am]].','der Tisch → auf *dem* Tisch|on the table~die Tasche → in *der* Tasche|in the bag~das Regal → *im* Regal|on the shelf'),
R('Where is the ball?','on top~below','auf dem Stuhl>0~unter dem Bett>1~auf der Lampe>0~unter der Brücke>1~auf dem Schrank>0~unter dem Sofa>1','auf = touching the top.','auf dem Schrank|on top of the wardrobe'),
R('dem or der?','dem~der','auf … Tisch (der)>0~in … Tasche (die)>1~neben … Bett (das)>0~vor … Kirche (die)>1~unter … Stuhl (der)>0~an … Wand (die)>1','der, das → dem. die → der.','an der Wand|on the wall'),
P('The picture hangs on the wall.','Das Bild hängt an der Wand.~Das Bild hängt auf der Wand.~Das Bild hängt in der Wand.','Vertical surface: an.','Das Bild hängt an der Wand.|The picture hangs on the wall.'),
F('A note from Karl. One word is wrong.','Der Löffel ist in dem Schrank neben der Tür.',4,'den','der Schrank → in dem Schrank, because it doesn’t move.','jonas'),
B('Die Bank ist zwischen der Post und dem Kino.','The bank is between the post office and the cinema.','den das','die Post → der, das Kino → dem.'),
Z('Der Schlüssel ist unter dem Buch auf dem Tisch.','The key is under the book on the table.','“Schlüssel”: SHLU-ssel, with the ü from “fünf”.'),
V('cafe','brandt','A kitchen helper','In the church kitchen. You want to help, but everything has its place.','Wo? Was suchst du?',[
['Hallo! Hilfst du mit? Wo sind die Teller?|Hello! Are you helping? Where are the plates?','They’re in the cupboard: der Schrank.','Die Teller sind im Schrank.',/(im|in dem) schrank/,'“Im Schrank.”',[[/in (der|den) schrank/,'Im Schrank!|Im Schrank!','in dem → im.']],'🍽️'],
['Danke. Und das Brot?|Thanks. And the bread?','It’s on the table.','Das Brot ist auf dem Tisch.',/auf dem tisch/,'“Auf dem Tisch.”',[[/auf (der|den|das) tisch/,'Auf dem Tisch!|Auf dem Tisch!','der Tisch → dem.'],[/an dem|am tisch/,'Auf!|Auf!','On top = auf.']],'🍞'],
['Super. Und wo ist Karl?|Great. And where’s Karl?','You see him behind the door: die Tür.','Er ist hinter der Tür.',/hinter der tür/,'“Hinter der Tür.”',[[/hinter (dem|die|den) tür/,'Hinter der Tür!|Hinter der Tür!','die Tür → der.']],'🚪'],
['Karl! Komm! Hier ist jemand für dich!|Karl! Come on! There’s somebody here for you!','Every little word in its place. And Karl can’t hide any more.']])
],'Karl’s apron hangs on a hook. In the pocket:|Neben der Kirche ist ein Garten. Fünf Minuten. Allein.|Next to the church is a garden. Five minutes. Alone.',[
T('jonas','Take a cup and a book. Put the cup [[auf]] the book, [[neben]] the book, [[hinter]] the book. Say it every time.','auf *dem* Buch|on the book~neben *dem* Buch|next to the book~hinter *dem* Buch|behind the book'),
P('“Die Schuhe sind ___ Bett.” (under)','unter dem~auf dem~unter der','das Bett → unter dem.','unter dem Bett|under the bed'),
P('“im” is short for …','in dem~in der~in den','in dem → im.','im Haus|in the house'),
Y('on the table','auf dem Tisch','der Tisch → dem.'),
B('Das Auto steht vor dem Haus.','The car is in front of the house.','das der','das Haus → vor dem Haus.')]);

L(5,'At the station','Boss round: buy a ticket, understand announcements and catch the train.','jonas|Boss: platform change|Hin und zurück?|Return?|GLEIS 7',
'die Fahrkarte|the ticket~das Gleis|the platform, track~der Fahrplan|the timetable~die Abfahrt|the departure~die Ankunft|the arrival~hin und zurück|return~einfach|one way~die Verspätung|the delay~der nächste Zug|the next train~der Koffer|the suitcase~Von welchem Gleis?|From which platform?~pünktlich|on time',[
S('At the ticket desk in Cologne.','leo:Zwei Fahrkarten nach Berlin, bitte.|Two tickets to Berlin, please.~jonas:Einfach oder hin und zurück?|One way or return?~leo:Einfach, bitte. Wann fährt der nächste Zug?|One way, please. When’s the next train?~jonas:Um elf Uhr zehn, von Gleis sieben.|At ten past eleven, from platform seven.','Which ticket does Leo want?','two, one way~two, return~one, return','einfach = one way.'),
T('jonas','Announcements are terrible, everywhere in the world. So don’t try to understand everything. Hunt for numbers: the time and the [[Gleis]].~Three alarm words: [[Verspätung]], the train is late. [[heute von Gleis]], the platform has changed. [[fällt aus]], it’s cancelled. Then you ask.','Der Zug hat zehn Minuten *Verspätung*.|The train is ten minutes late.~*Heute von Gleis* acht.|Today from platform eight.~Der Zug *fällt* heute *aus*.|The train is cancelled today.'),
K('Which platform?','Der Zug nach Berlin fährt heute von Gleis vierzehn.','14','heute von Gleis 14.','brandt','heute von Gleis vierzehn|today from platform fourteen'),
K('How many minutes late is it?','Der Zug aus Hamburg hat fünfundzwanzig Minuten Verspätung.','25','fünf-und-zwanzig.','jonas','fünfundzwanzig Minuten Verspätung|a 25-minute delay'),
R('Good news or bad news?','good~bad','Der Zug ist pünktlich.>0~Der Zug fällt aus.>1~Zwanzig Minuten Verspätung.>1~Der Zug steht auf Gleis zwei.>0~Der nächste Zug kommt in drei Stunden.>1~Sie haben noch viel Zeit.>0','pünktlich is the most beautiful word at a German station.','Der Zug ist pünktlich.|The train is on time.'),
F('A message from Leo. One word is wrong.','Unser Zug fährt um elf Uhr ab.',2,'fahrt','der Zug → er fährt … ab.','leo'),
B('Von welchem Gleis fährt der Zug ab?','Which platform does the train leave from?','Wo Bahnhof','abfahren → fährt … ab.','Ask: “Which platform does the train leave from?”'),
Z('Eine Fahrkarte nach Berlin, hin und zurück, bitte.','A return ticket to Berlin, please.','“zurück” is tsoo-RUECK, with a short ü.'),
V('station','jonas','The man at the ticket desk','Boss round. Buy a ticket to Berlin for Karl. The train leaves in ten minutes.','Lauter, bitte! Der Zug ist so laut!',[
['Guten Tag! Wohin möchten Sie?|Hello! Where would you like to go?','One ticket to Berlin, please.','Eine Fahrkarte nach Berlin, bitte.',/(fahrkarte|ticket).*nach berlin|nach berlin/,'“Eine Fahrkarte nach Berlin, bitte.”',[[/(in|zu|zur) berlin/,'Nach Berlin.|To Berlin.','To a city = nach.']],'🎫'],
['Einfach oder hin und zurück?|One way or return?','Karl is only going there: one way.','Einfach, bitte.',/einfach/,'“Einfach, bitte.”',[[/hin und zurück/,'Hin und zurück? Wirklich?|Return? Really?','One way is “einfach”.']]],
['Neunundsiebzig Euro. Der Zug fährt gleich!|Seventy-nine euros. The train is leaving soon!','Ask which platform.','Von welchem Gleis?',/welche(m|s|n)? gleis|wo .*(gleis|zug)/,'“Von welchem Gleis?”',null,'🚆'],
['Heute von Gleis neun! Schnell!|Today from platform nine! Quick!','Ask one last thing: is the train on time?','Ist der Zug pünktlich?',/pünktlich|verspätung/,'“Ist der Zug pünktlich?”',[[/zeit/,'Pünktlich?|On time?','On time = pünktlich.']],'⏱️'],
['In Deutschland? Natürlich! Fast immer.|In Germany? Of course! Almost always.','Ticket, platform, train. You got Karl a seat to his brother.']])
],'The seat next to you stays empty. Karl’s voice, on the phone:|Es tut mir leid. Ich bin noch nicht bereit.|I’m sorry. I am not ready yet.',[
T('lina','Play detective. In every announcement find just two things: the number after [[Uhr]] and the number after [[Gleis]]. Ignore the rest.','um elf *Uhr* zehn|at 11:10~von *Gleis* sieben|from platform 7'),
P('“Der Zug hat Verspätung.”','The train is late.~The train is full.~The train is early.','spät = late.','Der Zug hat Verspätung.|The train is delayed.'),
K('Which platform?','Heute von Gleis zwölf.','12','zwölf = 12.','mia','Gleis zwölf|platform twelve'),
P('There and back again is …','hin und zurück~einfach~pünktlich','hin = there, zurück = back.','hin und zurück|return'),
B('Wann fährt der nächste Zug?','When does the next train leave?','Wo fahren','der Zug → fährt.')]);
