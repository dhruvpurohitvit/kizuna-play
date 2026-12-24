/* The Endless Casebook: case N is built from a seed, always the same case for the same N.
   Every case is fair: the guilty person tells one story that one record in the file contradicts.
   Everyone else's story is backed up somewhere in the file. Realistic fiction: invented people only. */
(function () {
  var CG = window.CASEGEN = {};
  var FIRST = ['Aarav', 'Meera', 'Kabir', 'Isha', 'Rohan', 'Tara', 'Vikram', 'Anaya', 'Dev', 'Kiara', 'Arjun', 'Zoya', 'Nikhil', 'Rhea', 'Samir', 'Leela', 'Omar', 'Priya', 'Farhan', 'Nadia',
    'Daniel', 'Clara', 'Marcus', 'Elena', 'Hugo', 'Ines', 'Felix', 'Greta', 'Luca', 'Maya', 'Noah', 'Olivia', 'Theo', 'Sofia', 'Jonas', 'Amelie', 'Rafael', 'Lena', 'Kenji', 'Yuki',
    'Ji-ho', 'Mina', 'Tomas', 'Freya', 'Idris', 'Amara', 'Kwame', 'Zara', 'Mateo', 'Lucia', 'Arthur', 'Iris', 'Victor', 'June', 'Elias', 'Nora', 'Caleb', 'Hana', 'Rafi', 'Sana'];
  var LAST = ['Mehta', 'Rao', 'Kapoor', 'Iyer', 'Banerjee', 'Shetty', 'Malhotra', 'Desai', 'Khan', 'Sethi', 'Pillai', 'Chopra', 'Joshi', 'Nair', 'Bose', 'Varma', 'Hale', 'Moreau', 'Fischer',
    'Rossi', 'Novak', 'Lindqvist', 'Okafor', 'Mensah', 'Silva', 'Duarte', 'Tanaka', 'Sato', 'Park', 'Kowalski', 'Byrne', 'Walsh', 'Grant', 'Ashford', 'Pereira', 'Haddad', 'Nakamura', 'Vance', 'Cole', 'Frost'];
  var PLACES = [
    { n: 'the Larkspur Hotel', s: 'Larkspur', city: 'Shimla', rooms: ['the library', 'the terrace', 'the wine cellar', 'Room 214'], staff: 'night manager', exit: 'the service door', log: 'Keycard log', bar: 'the hotel bar' },
    { n: 'the Blue Lantern jazz club', s: 'Blue Lantern', city: 'Kolkata', rooms: ['the green room', 'the office', 'the back stairs', 'the stage wing'], staff: 'bartender', exit: 'the alley door', log: 'Stage door sign-in sheet', bar: 'the front bar' },
    { n: 'the Hartwell Museum', s: 'Hartwell', city: 'Edinburgh', rooms: ['the Egyptian gallery', 'the archive', 'the restoration lab', 'the east stairwell'], staff: 'night guard', exit: 'the loading bay', log: 'Security door log', bar: 'the members’ café' },
    { ride: 'ferry', n: 'Seabreak Ferry Terminal', s: 'Seabreak', city: 'Goa', rooms: ['the ticket office', 'the upper deck', 'the cargo hold', 'the captain’s cabin'], staff: 'deckhand', exit: 'the gangway', log: 'Boarding scan log', bar: 'the snack bar' },
    { ride: 'ferry', n: 'the Monsoon Room restaurant', s: 'Monsoon Room', city: 'Mumbai', rooms: ['the kitchen', 'the private dining room', 'the cold store', 'the rooftop'], staff: 'head waiter', exit: 'the kitchen door', log: 'Staff clock-in system', bar: 'the cocktail bar' },
    { n: 'Pemberton & Daughters bookshop', s: 'Pemberton’s', city: 'Oxford', rooms: ['the rare books room', 'the stockroom', 'the reading nook', 'the attic office'], staff: 'shop assistant', exit: 'the side passage', log: 'Alarm panel log', bar: 'the pub across the road' },
    { n: 'Studio 9 film set', s: 'Studio 9', city: 'Hyderabad', rooms: ['the make-up trailer', 'the prop store', 'Stage B', 'the producer’s cabin'], staff: 'runner', exit: 'Gate 2', log: 'Gate 2 vehicle log', bar: 'the canteen' },
    { n: 'the Alder Ridge ski lodge', s: 'Alder Ridge', city: 'Gulmarg', rooms: ['the boot room', 'the lounge', 'the sauna', 'the owner’s suite'], staff: 'lodge keeper', exit: 'the boot room door', log: 'Lodge door log', bar: 'the fireside bar' },
    { n: 'the Vantage auction house', s: 'Vantage', city: 'Geneva', rooms: ['the viewing room', 'the vault', 'the catalogue office', 'the courtyard'], staff: 'porter', exit: 'the courier entrance', log: 'Vault access log', bar: 'the champagne lounge' },
    { ride: 'ferry', n: 'Kestrel Point lighthouse inn', s: 'Kestrel Point', city: 'Cornwall', rooms: ['the lamp room', 'the snug', 'the cellar', 'the cliff path'], staff: 'innkeeper', exit: 'the back gate', log: 'Back gate camera', bar: 'the snug bar' },
    { n: 'the Orient Star night train', s: 'Orient Star', city: 'between Delhi and Jaipur', rooms: ['Carriage C', 'the dining car', 'the luggage van', 'Cabin 7'], staff: 'carriage attendant', exit: 'the vestibule door', log: 'Cabin door lock log', bar: 'the dining car' },
    { n: 'Hollis Recording Studios', s: 'Hollis Studios', city: 'London', rooms: ['Studio A', 'the control room', 'the tape vault', 'the roof'], staff: 'sound engineer', exit: 'the fire exit', log: 'Studio booking & door log', bar: 'the lounge' },
    { n: 'the Gulmohar Tea Estate bungalow', s: 'Gulmohar', city: 'Darjeeling', rooms: ['the study', 'the drying shed', 'the veranda', 'the guest wing'], staff: 'estate manager', exit: 'the garden gate', log: 'Estate gate register', bar: 'the club house' },
    { n: 'Northfield University chemistry block', s: 'Northfield', city: 'Bengaluru', rooms: ['Lab 3', 'the professor’s office', 'the chemical store', 'the stairwell'], staff: 'lab technician', exit: 'the north stairs', log: 'Swipe card records', bar: 'the campus café' },
    { ride: 'ferry', n: 'the Coral Bay wedding resort', s: 'Coral Bay', city: 'Udaipur', rooms: ['the bridal suite', 'the boathouse', 'the spa', 'the lakeside lawn'], staff: 'event planner', exit: 'the jetty', log: 'Boathouse padlock log', bar: 'the lakeside bar' }
  ];
  var CRIMES = [
    { k: 'poison', t: ['The Last Toast', 'A Bitter Cup', 'Sweet Poison', 'The Final Glass', 'Nightcap'], how: 'poisoned', cause: 'cyanide in a glass of wine', weapon: 'wine glass', secret: 'the poison was in the wine' },
    { k: 'blow', t: ['The Brass Bookend', 'Heavy Silence', 'A Blow in the Dark', 'The Paperweight', 'Struck Down'], how: 'struck from behind', cause: 'a single blow with a heavy brass ornament', weapon: 'brass ornament', secret: 'the weapon was the brass ornament' },
    { k: 'fall', t: ['The Long Drop', 'Edge of Night', 'The Railing', 'Below the Balcony', 'Last Step'], how: 'pushed', cause: 'a fall that bruises show was a push', weapon: 'railing', secret: 'there were grip bruises on the arms' },
    { k: 'theft', t: ['The Missing Sapphire', 'Empty Velvet', 'The Vanishing Diamond', 'A Stolen Star', 'Glass Case'], how: 'robbed', cause: 'a sapphire necklace taken from a locked case', weapon: 'spare key', secret: 'the case was opened with a key, not forced', theft: 1 },
    { k: 'smother', t: ['A Quiet Pillow', 'Sleep Tight', 'The Still Room', 'Soft Hands', 'Lights Out'], how: 'smothered', cause: 'suffocation with a cushion', weapon: 'cushion', secret: 'the cushion had lipstick and fibres on it' },
    { k: 'sabotage', t: ['The Cut Wire', 'Short Circuit', 'Brake Point', 'Faulty Rope', 'Loose Bolt'], how: 'killed by a sabotaged lift cable', cause: 'a cable cut almost through with a hacksaw', weapon: 'hacksaw', secret: 'the cable was cut with a hacksaw' }
  ];
  var ROLES = ['business partner', 'younger brother', 'stepdaughter', 'personal assistant', 'old school friend', 'ex-husband', 'ex-wife', 'nephew', 'niece', 'accountant', 'rival', 'neighbour', 'lawyer', 'chef', 'agent', 'tenant', 'cousin', 'protégé'];
  var MOTIVES = [
    ['Money: deep debts, and the victim’s will names them', 'bank', 'debt'],
    ['To stop the victim exposing their fraud', 'email', 'fraud'],
    ['Revenge for being fired and humiliated', 'letter', 'fired'],
    ['Jealousy: the victim was seeing their partner', 'messages', 'affair'],
    ['To take control of the business', 'contract', 'control'],
    ['To keep a secret: the victim knew about a hit-and-run', 'note', 'secret'],
    ['Inheritance: the victim was about to change the will', 'lawyer', 'will'],
    ['Blackmail: the victim was blackmailing them', 'bank2', 'blackmail'],
    ['To steal the credit for the victim’s work', 'draft', 'credit'],
    ['An old grudge over a sold family house', 'deed', 'grudge']
  ];
  var EMO = ['🧑', '🧑‍🦱', '🧑‍🦰', '🧑‍🦳', '🧑‍🦲', '👤', '🧑‍💼', '🧑‍🎨', '🧑‍🍳', '🧑‍🔬'];
  var YEARS = ['1987', '1994', '1999', '2003', '2008', '2011', '2014', '2016', '2018', '2019', '2021', '2022', '2023'];

  function fmt(m) { m = ((m % 1440) + 1440) % 1440; var h = Math.floor(m / 60), mm = m % 60, ap = h >= 12 ? 'pm' : 'am', hh = h % 12 || 12; return hh + ':' + (mm < 10 ? '0' : '') + mm + ' ' + ap; }

  CG.count = 1000;
  CG.make = function (n) {
    var r = G.rng('casebook:' + n), pick = function (a) { return a[Math.floor(r() * a.length)]; };
    var P = pick(PLACES), C = pick(CRIMES), yr = pick(YEARS);
    var nSus = n <= 30 ? 3 : n <= 200 ? 4 : 5;
    var used = {}, person = function () { var f, l; do { f = pick(FIRST); l = pick(LAST); } while (used[f] || used[l]); used[f] = used[l] = 1; return { f: f, l: l, full: f + ' ' + l, em: pick(EMO) }; };
    var V = person(); V.age = 38 + Math.floor(r() * 35); V.job = pick(['owner of ' + P.n, 'a retired judge', 'a celebrated novelist', 'a gem dealer', 'a film producer', 'a surgeon', 'a tea baron', 'an art collector', 'a famous chef', 'a property developer']);
    var sus = []; var roles = G.shuffle(ROLES.slice(), r), mot = G.shuffle(MOTIVES.slice(), r);
    for (var i = 0; i < nSus; i++) { var s = person(); s.role = roles[i]; s.mot = mot[i]; sus.push(s); }
    var cul = Math.floor(r() * nSus), K = sus[cul];
    var room = pick(P.rooms), start = (20 + Math.floor(r() * 4)) * 60 + Math.floor(r() * 4) * 15, end = start + 45 + Math.floor(r() * 3) * 15; // the window
    var crimeAt = start + 10 + Math.floor(r() * (end - start - 20) / 5) * 5;
    var patterns = n <= 15 ? ['log', 'witness', 'timetable'] : ['log', 'witness', 'timetable', 'knows', 'photo'];
    var pat = pick(patterns);
    var witness = person(); witness.role = P.staff;
    var ride = P.ride || 'train', docs = [], lines;

    /* ---- police report ---- */
    var found = end + 10 + Math.floor(r() * 4) * 5;
    lines = [
      (C.theft ? 'Theft reported ' : 'Victim found ') + fmt(found) + ' in ' + room + ' by the ' + P.staff + ', ' + witness.full + '.',
      C.theft ? 'Item: ' + C.cause + '. Owner: ' + V.full + '.' : 'Cause: ' + C.cause + '.',
      'Time window, from the evidence: ' + fmt(start) + ' to ' + fmt(end) + '.',
      'No sign of a break-in. Whoever did this knew the building.'
    ];
    if (pat === 'knows') lines.push('Detail held back from everyone, including the family: ' + C.secret + '.');
    else lines.push(pick(['The room was tidy. Too tidy.', 'A chair had been moved, then moved back.', 'The window was latched from the inside.', 'A faint smell of cologne lingered.']));
    docs.push(['📄 Police report', P.city + ' police', lines]);

    /* ---- statements. Innocent people tell the truth and something in the file backs them up. ---- */
    var alibiPlaces = [['in ' + P.bar, 'bar'], ['at home', 'away'], ['in the car park', 'seen'], ['at a dinner in town', 'away'], ['on a phone call in the lobby', 'seen'], ['at the cinema', 'away'], ['on a video call upstairs', 'seen'], ['in the gym', 'seen'], ['in the garden', 'seen']];
    var backups = []; // record lines that confirm innocent people
    var logLines = [];
    sus.forEach(function (s, i) {
      var st = [], guilty = i === cul;
      var A = guilty ? (pat === 'timetable' ? ['on the ' + ride + ' home', 'away'] : pat === 'witness' ? alibiPlaces[0] : pat === 'log' ? pick([alibiPlaces[1], alibiPlaces[3], alibiPlaces[5]]) : pick(alibiPlaces)) : alibiPlaces[(i * 2 + n) % alibiPlaces.length];
      var ap = A[0];
      s.alibi = ap;
      st.push(pick(['I came for the evening at ' + V.f + '’s invitation.', 'I’ve known ' + V.f + ' for ' + (3 + Math.floor(r() * 20)) + ' years.', 'I was there for the anniversary dinner.', V.f + ' asked me to come and talk business.']));
      var leave = start - 20 - Math.floor(r() * 4) * 5;
      if (guilty) {
        if (pat === 'log') { st.push('I left through the front at ' + fmt(leave) + '. After that I was ' + ap + '. I never came back.'); logLines.push([leave, fmt(leave) + ' — Front door — ' + s.f[0] + '. ' + s.l + ' (out)']); }
        if (pat === 'witness') { st.push('From ' + fmt(start - 15) + ' I was in ' + P.bar + ' with ' + witness.full + ', the ' + witness.role + '. Ask them.'); }
        if (pat === 'timetable') { st.push('I caught the ' + fmt(start + 15) + ' ' + ride + ' home. I was ' + (ride === 'ferry' ? 'on the water' : 'halfway home') + ' when it happened.'); }
        if (pat === 'knows') { st.push('I was ' + ap + ' the whole time.'); st.push('*' + knowsLine(C, V)); }
        if (pat === 'photo') { st.push('I was at ' + pick(['my sister’s birthday', 'a friend’s engagement', 'a work dinner']) + ' across town until midnight.'); }
        st.push(pick(['Yes, we argued sometimes. Everyone argues.', 'I had no reason to hurt anyone.', 'I want whoever did this caught.', 'I’m shocked. Truly.']));
      } else {
        var t = start + 5 + Math.floor(r() * 6) * 5;
        if (A[1] === 'bar') { st.push('I spent the evening ' + ap + '. The ' + P.staff + ' served me twice.'); backups.push({ d: 'witness', l: 'Served ' + s.full + ' at ' + fmt(t) + ' and again at ' + fmt(t + 30) + '. Never left ' + P.bar + '.' }); }
        else if (A[1] === 'away') { st.push('I left at ' + fmt(leave) + '. After that I was ' + ap + '. You can check.'); logLines.push([leave, fmt(leave) + ' — Front door — ' + s.f[0] + '. ' + s.l + ' (out)']); backups.push({ d: 'receipt', l: pick(['Taxi receipt', 'Ticket stub', 'Card payment']) + ': ' + s.full + ', ' + fmt(t) + ', across town.' }); }
        else { st.push('I was ' + ap + ' from about ' + fmt(start - 10) + '. Someone must have seen me.'); backups.push({ d: 'witness', l: 'I saw ' + s.full + ' ' + ap + ' around ' + fmt(t) + '. They were there a good while.' }); }
        st.push(pick(['I’ll admit ' + V.f + ' and I had our differences.', 'I didn’t always like ' + V.f + ', but this? No.', 'I owe ' + V.f + ' money. That’s no secret.', V.f + ' could be cruel. But I wouldn’t.']));
      }
      docs.push(['🗣️ Statement: ' + s.full + ' (' + s.role + ')', 'Recorded ' + fmt(found + 40 + i * 20), st, guilty && n <= 40 ? 'Listen to what they’re sure about.' : null]);
    });

    /* ---- the record that breaks the guilty story ---- */
    var keyDoc = null;
    if (pat === 'log' || pat === 'photo' || logLines.length) {
      var L = logLines.slice();
      L.push([start - 50, fmt(start - 50) + ' — Front door — staff changeover']);
      L.push([end + 30, fmt(end + 30) + ' — ' + cap(P.exit) + ' — ' + witness.f[0] + '. ' + witness.l + ' (' + P.staff + ')']);
      if (pat === 'log') L.push([crimeAt - 4, '*' + fmt(crimeAt - 4) + ' — ' + cap(P.exit) + ' — ' + K.f[0] + '. ' + K.l + ' (in)']);
      L.sort(function (a, b) { return a[0] - b[0]; });
      docs.push(['🔑 ' + P.log, P.n, L.map(function (x) { return x[1]; }), n <= 40 && pat === 'log' ? 'Logs don’t forget.' : null]);
    }
    var wl = backups.filter(function (b) { return b.d === 'witness'; }).map(function (b) { return b.l; });
    if (pat === 'witness') wl.splice(Math.floor(r() * (wl.length + 1)), 0, '*' + K.full + '? Never came to ' + P.bar + '. Not once all night. I’d remember.');
    if (wl.length) docs.push(['🗣️ Statement: ' + witness.full + ' (' + P.staff + ')', 'Recorded ' + fmt(found + 20), wl.concat([pick(['I just want to go home.', 'I’ve worked here ' + (2 + Math.floor(r() * 15)) + ' years. Nothing like this.', 'It was a quiet night. Until it wasn’t.'])])]);
    var rl = backups.filter(function (b) { return b.d === 'receipt'; }).map(function (b) { return b.l; });
    if (rl.length) docs.push(['🧾 Receipts & tickets', 'Collected', rl]);
    if (pat === 'timetable') docs.push(ride === 'ferry' ? ['⛴️ Harbour notice board', 'That night', [fmt(start - 75) + ' sailing — departed on time.', '*' + fmt(start + 15) + ' sailing — CANCELLED, heavy fog. No boats left the harbour until 6:00 am.', 'Passengers were offered rooms at the terminal hotel.']]
      : ['🚆 Station notice board', 'That night', [fmt(start - 75) + ' service — departed on time.', '*' + fmt(start + 15) + ' service — CANCELLED, signal failure. No trains left until 5:40 am.', 'Replacement buses ran from 11:30 pm.']]);
    if (pat === 'photo') docs.push(['📱 ' + K.f + '’s public posts', 'Screenshot', ['Story: “Best night ever 🥳” — posted 8:05 pm.', '*Photo posted ' + fmt(crimeAt + 8) + ' — location tag: ' + P.n + ' car park.', 'Story: “Home, exhausted” — posted 12:40 am.']]);

    /* ---- motives: the guilty one's is real, two others look bad too ---- */
    var mdoc = [];
    mdoc.push(motiveLine(K, V, r));
    sus.forEach(function (s, i) { if (i !== cul && mdoc.length < 3) mdoc.push(motiveLine(s, V, r)); });
    G.shuffle(mdoc, r);
    docs.push(['🗃️ Background check', 'Desk research', mdoc]);

    // shuffle the middle docs a little, keep the police report first
    var head = docs.shift(); G.shuffle(docs, r); docs.unshift(head);

    var whys = [K.mot[0]], others = sus.filter(function (s, i) { return i !== cul; });
    for (i = 0; i < 2 && i < others.length; i++) whys.push(others[i].mot[0]);
    var order = G.shuffle([0, 1, 2].slice(0, whys.length), r), why = order.map(function (k) { return whys[k]; }), wa = order.indexOf(0);

    var hints = {
      log: 'Who says they were long gone? / Every door remembers who came in. / Read the ' + P.log.toLowerCase() + ' line by line.',
      witness: 'Somebody names a person who can vouch for them. / Ask the person they named. / The ' + P.staff + ' remembers who sat with them. Or didn’t.',
      timetable: 'Someone’s alibi depends on a ' + ride + '. / Did every ' + ride + ' leave that night? / Check the notice board.',
      knows: 'Read the police report’s last line. / Someone knows a detail nobody was told. / Which statement mentions how it was done?',
      photo: 'Someone was “across town”. / People post everything. / Check the time and place on the posts.'
    }[pat];
    var verb = C.theft ? 'took the necklace' : 'killed ' + V.f;
    var proof = { log: 'the door log caught their card coming back in at ' + fmt(crimeAt - 4), witness: 'the ' + P.staff + ' they named swore they never came to ' + P.bar, timetable: 'the ' + ride + ' they swore they were on never left', knows: 'they knew ' + C.secret + ', a detail never told to anyone', photo: 'their own photo put them in the car park at ' + fmt(crimeAt + 8) }[pat];
    var endT = K.full + ' ' + verb + '.\n' + motiveEnd(K, V) + '\nThey built a careful story. But ' + proof + '.\n' + pick(['When the file was laid out in front of them, they stopped talking and asked for a lawyer.', 'They confessed before the second cup of tea went cold.', 'They held out for three days. Then they told it all.', 'The rest was paperwork.']);

    function title() {
      var base = pick(C.t), noun = { poison: ['Poison', 'Toast', 'Last Glass'], blow: ['Bookend', 'Blow', 'Silence'], fall: ['Fall', 'Drop', 'Balcony'], theft: ['Sapphire', 'Empty Case', 'Heist'], smother: ['Pillow', 'Quiet', 'Long Sleep'], sabotage: ['Cable', 'Wire', 'Accident'] }[C.k];
      var k = Math.floor(r() * 4);
      return k === 0 ? base : k === 1 ? 'The ' + P.s + ' ' + pick(noun) : k === 2 ? pick(noun) + ' at ' + P.s : base + ', ' + P.s;
    }
    return {
      id: 'g' + n, t: title(), y: yr, where: P.city, gen: 1,
      brief: (C.theft ? 'A night at ' + P.n + ' ended with a locked case and nothing inside it. ' + V.full + ', ' + V.job + ', had invited ' + nSus + ' people. One of them is lying.' : V.full + ', ' + V.age + ', ' + V.job + ', was found in ' + room + ' at ' + P.n + '. ' + cap(C.how) + '.') +
        '\n' + nSus + ' people had a reason. Only one had the chance. Every story but one checks out somewhere in this file.',
      docs: docs,
      sus: sus.map(function (s) { return s.full + ' | ' + cap(s.role) + ' of ' + V.f + '. Says they were ' + s.alibi + '. | ' + s.em; }),
      cul: cul, why: why, wa: wa, hint: hints, end: endT
    };
  };
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function knowsLine(C, V) {
    return {
      poison: 'Who would put poison in someone’s wine? It’s monstrous.',
      blow: 'To hit someone with that brass thing, from behind? Cowardly.',
      fall: 'The bruises on ' + V.f + '’s arms, I can’t stop thinking about them.',
      theft: 'They had a key, didn’t they? That case wasn’t forced.',
      smother: 'A cushion. Over the face. I feel sick.',
      sabotage: 'Someone took a hacksaw to that cable. Think about that.'
    }[C.k];
  }
  function motiveLine(s, V, r) {
    var k = s.mot[2];
    return {
      debt: 'Bank: ' + s.full + ' is ' + (4 + Math.floor(r() * 30)) + ' lakh in arrears. ' + V.f + '’s will names them for a large share.',
      fraud: 'Email from ' + V.f + ' to the auditors, unsent: “I’ve found what ' + s.f + ' has been doing with the accounts.”',
      fired: 'HR file: ' + s.full + ' dismissed by ' + V.f + ' in front of the whole staff, two weeks ago.',
      affair: 'Messages: ' + s.full + '’s partner and ' + V.f + ', meeting in secret for months.',
      control: 'Draft contract: with ' + V.f + ' gone, ' + s.full + ' gets full control of the company.',
      secret: 'Note in ' + V.f + '’s diary: “' + s.f + ' — the accident on the hill road. I know.”',
      will: 'Lawyer’s diary: ' + V.f + ' booked to cut ' + s.full + ' out of the will, Monday morning.',
      blackmail: 'Bank: monthly transfers from ' + s.full + ' to ' + V.f + ', for two years.',
      credit: 'Unpublished draft by ' + V.f + '. A copy found in ' + s.full + '’s bag, with ' + s.f + '’s name on the cover.',
      grudge: 'Property deed: ' + V.f + ' bought the ' + s.l + ' family house cheap, the year they lost everything.'
    }[k];
  }
  function motiveEnd(s, V) {
    return {
      debt: 'The debts were closing in, and the will was the only way out.', fraud: 'One email to the auditors would have ended everything they had built on lies.',
      fired: 'Being fired in front of everyone was something they could not swallow.', affair: 'They had read the messages. They had not slept since.',
      control: 'With ' + V.f + ' gone, the business was theirs.', secret: V.f + ' knew about the night on the hill road. That knowledge was a life sentence.',
      will: 'On Monday the will would change. It had to be Sunday.', blackmail: 'Two years of payments. They decided there would not be a third.',
      credit: 'The work would make a career. They wanted it to be theirs.', grudge: 'An old house, an old wound, and a long memory.'
    }[s.mot[2]];
  }
})();
