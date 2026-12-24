LEARN.data.a1u1l4 = {
  id: 'a1u1l4', title: 'Spelling aloud', goal: 'Spell your name and write down names other people spell. The speaking exam asks for exactly this.',
  words: [['Wie schreibt man das?', 'How do you spell that?'], ['Buchstabieren Sie bitte!', 'Please spell that!'], ['der Buchstabe', 'the letter'], ['der Name', 'the name'], ['der Vorname', 'the first name'], ['der Nachname', 'the surname'], ['Noch einmal, bitte.', 'Once more, please.'], ['Langsam, bitte.', 'Slowly, please.'], ['Stimmt das?', 'Is that right?'], ['Ja, das stimmt.', 'Yes, that’s right.']],
  steps: [
    { t: 'teach', by: 'lina', say: ['In the speaking exam you must spell a word aloud. Most letters sound close to English. Eight of them don’t.', 'Tap each line and copy me out loud. These are the ones that cost people points.'], board: [{ de: 'A, E, I', en: 'ah, ay, ee. German I sounds like English E' }, { de: 'J, V, W', en: 'yot, fow, vay' }, { de: 'Z, Y', en: 'tset, üpsilon' }]  },
    { t: 'rush', q: 'You hear it in your head: which letter is it?', lanes: ['E', 'I'], items: [['“ay” as in day', 0], ['“ee” as in see', 1], ['the last letter of Name', 0], ['the first letter of Italien', 1]], why: 'German E sounds like “ay”. German I sounds like “ee”.', card: { f: 'I', b: 'the letter that sounds like “ee”' } },
    { t: 'type', q: 'She spells a surname. Write it.', play: 'W, E, B, E, R.', w: 'mia', ans: ['Weber'], back: 'W-E-B-E-R', why: 'Weber, a very common German surname. W sounds like “vay”.' },
    { t: 'type', q: 'And this one?', play: 'K, L, E, I, N.', w: 'jonas', ans: ['Klein'], back: 'K-L-E-I-N', why: 'E then I: “ay”, “ee”. If you wrote Klien, that’s the trap.' },
    { t: 'teach', by: 'jonas', say: ['Three more things you’ll hear. [[Umlaut]] means the two dots. [[Eszett]] is the sharp s.', 'And for a double letter, people say [[Doppel]]. Double M is Doppel-M.'], board: [{ de: 'Ä, Ö, Ü', en: 'the three umlauts' }, { de: 'Eszett', en: 'the letter ß' }, { de: 'Doppel-M', en: 'mm' }] },
    { t: 'type', q: 'Listen for a double letter.', play: 'S, O, Doppel-M, E, R.', w: 'lina', ans: ['Sommer'], back: 'S-O-MM-E-R', why: 'Doppel-M means you write it twice: Sommer.' },
    { t: 'build', q: 'Ask how a word is spelled.', ans: 'Wie schreibt man das', extra: ['heißt', 'Sie'], full: 'Wie schreibt man das?', en: 'How do you spell that?', why: '“man” means people in general: how does one write that?' },
    { t: 'say', de: 'Wie schreibt man das?', en: 'How do you spell that?', w: 'lina', tip: '“sch” is English “sh”. “ei” is “eye”: “shrypt”.' },
    { t: 'fix', q: 'The hotel form. One word is wrong.', text: 'Mein Nachname ist Weber. Mein Vorname sind Mia.', at: 6, right: 'ist', full: 'Mein Nachname ist Weber. Mein Vorname ist Mia.', w: 'mia', why: 'One name, so “ist”. “sind” is for more than one, or for Sie.', card: { f: 'Mein Vorname ist Mia.', b: 'My first name is Mia.' } },
    { t: 'say', de: 'Noch einmal, bitte. Langsam!', en: 'Once more, please. Slowly!', w: 'jonas', tip: 'The “ch” in “noch” is ख़, from the throat.' },
    { t: 'live', place: 'hotel', who: 'brandt', name: 'Room 33', goal: 'It’s eight. The door of room 33 opens a crack. Find out who’s inside.', lost: 'Pst! Wie bitte?', nodes: {
      start: { de: 'Wer sind Sie? Wie ist Ihr Nachname?', en: 'Who are you? What’s your surname?', task: 'Tell her your surname: “Mein Nachname ist …”', model: 'Mein Nachname ist Klein.', tip: '“Mein Nachname ist …”', want: [{ re: /(mein (nach)?name ist|ich heisse|ich bin) \S+/, go: 'spell' }] },
      spell: { de: 'Wie schreibt man das? Buchstabieren Sie!', en: 'How’s that spelled? Spell it!', task: 'Spell it, letter by letter. Type the letters with spaces, or say them.', model: 'K L E I N', tip: 'At least three single letters, for example K L E I N.', vocab: ['ka el e i en a be ce de ef ge ha jot em o pe qu er es te u vau we ix zet'], want: [{ re: /^((doppel )?(\S{1,3}|zet|jot|vau|ypsilon) ){2,}\S+$/, go: 'fast' }] },
      fast: { de: 'Gut. Mein Name ist W, O, L, F.', en: 'Good. My name is W, O, L, F.', task: 'Too fast? Ask her to repeat it slowly.', model: 'Noch einmal, bitte. Langsam!', tip: '“Noch einmal, bitte.” In the exam you may ask this too.', want: [{ re: /noch ?(ein)?mal|langsam|wie bitte/, go: 'name', de: 'W. O. L. F.', en: 'W. O. L. F.' }] },
      name: { de: 'Also? Wie ist mein Name?', en: 'Well? What’s my name?', task: 'Tell her the name you heard.', model: 'Ihr Name ist Wolf.', tip: 'She spelled W-O-L-F. “Ihr Name ist …”', want: [{ re: /wolf/, go: 'end', prop: '🧥' }], trap: [{ re: /weiss/, de: 'Nein! Nicht Weiß!', en: 'No! Not Weiß!', tip: 'Listen to the letters: W-O-L-F.' }] },
      end: { de: 'Richtig. Und das hier ist Ihre Jacke!', en: 'Correct. And this here is your jacket!', end: 'You have your own jacket back.' } } }
  ],
  hook: { where: 'In the pocket of your own jacket, a last note:', de: 'Herr Weiß ist mein Vater. Kommen Sie morgen in den Kurs!', en: 'Mr Weiß is my father. Come to class tomorrow!' },
  alt: [
    { t: 'teach', by: 'jonas', say: ['Only two letters cause most mistakes. Let’s nail them.', 'German E is the sound in day. German I is the sound in see. Say them five times each before you go on.'], board: [{ de: 'E, E, E', en: 'as in day' }, { de: 'I, I, I', en: 'as in see' }] },
    { t: 'type', q: 'Write the word she spells.', play: 'T, E, E.', w: 'lina', ans: ['Tee'], back: 'T-E-E', why: 'Tee means tea.' },
    { t: 'type', q: 'And this one?', play: 'M, I, L, C, H.', w: 'mia', ans: ['Milch'], back: 'M-I-L-C-H', why: 'Milch means milk. I sounds like “ee”.' },
    { t: 'pick', q: 'She says “Doppel-S”. What do you write?', opts: ['ss', 'ß', 's'], a: 0, why: 'Doppel means double. ß has its own name: Eszett.', card: { f: 'Doppel-S', b: 'ss' } },
    { t: 'pick', q: 'You didn’t catch a name. What do you say?', opts: ['Noch einmal, bitte.', 'Ja, das stimmt.', 'Gute Nacht!'], a: 0, why: '“Noch einmal” means once more.', card: { f: 'Noch einmal, bitte.', b: 'Once more, please.' } },
    { t: 'build', q: 'Say: “My name is Klein.”', ans: 'Mein Name ist Klein', extra: ['bin', 'sind'], full: 'Mein Name ist Klein.', en: 'My name is Klein.', why: 'Mein Name ist …' }
  ]
};
