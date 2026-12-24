/* Cold Case: The Paper Crane Murders. Two detectives, three cold cases, one town that kept a secret. */
(function () {
  var HER = S.P.her, HIS = S.P.his;
  var E = ADV.create({ id: 'case', bg: 0x0e1016, fog: [0x0e1016, 18, 60], camDist: 4.6, camH: 1.4, pitch: 0.22, speed: 4, autoCam: 0.6, lookUp: 0.5, shoulder: 0.3, camMaxY: 3.6,
    bounds: [-5, -5, 5, 5],
    voices: { 'Marta Kell': 'woman', 'Ivo Brandt': 'old', 'Dane Collier': 'villain', 'Julian Pryce': 'man', 'Nora Voss': 'woman', 'Father Abel': 'old', 'Leo Hale': 'villain', 'Ingrid Sorensen': 'woman', 'Bram Ostrow': 'man', 'Narrator': 'narrator' },
    look: { hairStyle: 'pony', hair: 0x2a1a12, top: 0xf4f0ea, longSleeve: true, jacket: 0xb08a5a, jacketIn: 0xf4f0ea, bottom: 0x1e1e26, shoe: 0x2a1a12, boots: true, belt: 0x5a3a20, lip: 0x9a3040 } });
  if (!E) return;
  var T = THREE, P = SM.P, G = SM.G, M = SM.M, F = E.flags, scene = E.scene, pl = E.player;
  F.found = F.found || {}; F.asked = F.asked || {};

  scene.add(new T.HemisphereLight(0xc8d0e8, 0x3a3038, 1.05)); scene.add(new T.AmbientLight(0x404050, 0.5));

  /* ---------- documentary cards ---------- */
  var css = document.createElement('style'); css.textContent =
    '#docu{position:fixed;inset:0;z-index:70;background:#050506;color:#e8e4dc;display:none;flex-direction:column;justify-content:center;padding:34px 30px;font-family:"Courier New",monospace;overflow:hidden}' +
    '#docu.on{display:flex}#docu:before{content:"";position:absolute;inset:-50%;background:repeating-radial-gradient(circle at 30% 30%,rgba(255,255,255,.035) 0 1px,transparent 1px 3px);animation:grain .35s steps(3) infinite;pointer-events:none}' +
    '@keyframes grain{0%{transform:translate(0,0)}33%{transform:translate(-3%,2%)}66%{transform:translate(2%,-3%)}}' +
    '#docu .tag{font-size:11px;letter-spacing:.3em;color:#c84040;margin-bottom:14px;text-transform:uppercase}#docu h2{font-family:var(--serif);font-weight:400;font-size:30px;line-height:1.15;margin:0 0 16px;color:#fff}' +
    '#docu p{font-size:15.5px;line-height:1.65;margin:0;min-height:5em;white-space:pre-wrap}#docu .tap{position:absolute;bottom:calc(var(--sab) + 26px);left:0;right:0;text-align:center;font-size:12px;opacity:.5;letter-spacing:.2em}' +
    '#docu .rec{position:absolute;top:calc(var(--sat) + 18px);right:22px;font-size:12px;color:#e04040;letter-spacing:.15em}#docu .rec:before{content:"● ";animation:blink 1s steps(2) infinite}@keyframes blink{50%{opacity:0}}' +
    '.ev{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin:10px 0}.ev div{background:#fff8e8;border-radius:6px;padding:8px;font-size:12.5px;line-height:1.35;box-shadow:0 2px 6px rgba(0,0,0,.25);transform:rotate(var(--r));color:#2a2220}.ev b{display:block;font-size:13px;margin-bottom:3px}' +
    '.acc{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.acc button{flex:1 1 45%;padding:11px 8px;border-radius:14px;background:var(--paper2);font-weight:700;color:var(--ink);font-size:13.5px}.acc button.on{background:var(--deep);color:#fff}';
  document.head.appendChild(css);
  var docuEl = document.createElement('div'); docuEl.id = 'docu'; docuEl.innerHTML = '<div class="rec">ARCHIVE</div><div class="tag"></div><h2></h2><p></p><div class="tap">TAP TO CONTINUE</div>'; document.body.appendChild(docuEl);
  function docu(tag, title, lines, cb) {
    var i = 0, typing = null, full = '';
    docuEl.querySelector('.tag').textContent = tag; docuEl.querySelector('h2').textContent = S.t(title); docuEl.classList.add('on'); E.locked = true;
    var pEl = docuEl.querySelector('p');
    function show() {
      full = S.t(lines[i]); var k = 0; pEl.textContent = ''; S.say(full, 'narrator'); S.tone(70, 0.4, 'sine', 0.15);
      clearInterval(typing); typing = setInterval(function () { k += 2; pEl.textContent = full.slice(0, k); if (k >= full.length) { clearInterval(typing); typing = null; } }, 30);
    }
    docuEl.onclick = function () {
      if (typing) { clearInterval(typing); typing = null; pEl.textContent = full; return; }
      i++; if (i < lines.length) { show(); return; }
      docuEl.onclick = null; S.hush(); E.fade(function () { docuEl.classList.remove('on'); E.locked = false; cb && cb(); }, 500);
    };
    show();
  }

  /* ---------- the cases ---------- */
  var CASES = [
    { id: 'light', at: new T.Vector3(0, 0, 0), year: '1996', title: 'Case One: The Keeper\'s Light',
      intro: ['Wrenmouth is a seaside town of four thousand people, one lighthouse, and three deaths that nobody was ever charged for.',
        'On the night of the twelfth of November, 1996, assistant lighthouse keeper Tomas Reyes, thirty-four, was found at the bottom of the lighthouse stairs.',
        'The case was closed in nineteen hours. Ruled: an accident. A fall in the dark.',
        'One detail never made it into the official report. On the third step, someone had left a small, perfectly folded paper crane.',
        'Thirty years later, two detectives from the Cold Case Unit have reopened the file. Detective {her}. Detective {his}.',
        'This is what they found.'],
      clues: [
        { id: 'log', e: '📓', n: 'Keeper\'s logbook', p: [-3.6, 0.95, -3.2], note: 'Last entry 11:40 pm: "Visitor. M." in a different pen.', say: [{ who: '{her}', text: 'Last entry, 11:40 pm. "Visitor. M." Different ink, different hand. Someone else wrote this.' }, { who: '{his}', text: 'M. Marta Kell was his girlfriend. Funny how that never made the report.' }] },
        { id: 'watch', e: '⌚', n: 'Broken pocket watch', p: [1.8, 0.05, 1.4], note: 'Found under his body. Glass cracked, stopped at 11:52 pm.', say: [{ who: '{his}', text: 'Stopped at 11:52. If he fell, he fell twelve minutes after "M" signed in.' }, { who: '{her}', text: 'Twelve minutes is a long goodbye. Or a short argument.' }] },
        { id: 'cups', e: '☕', n: 'Two coffee cups', p: [3.4, 0.95, -2.6], note: 'Two cups. One has a wine-red lipstick print. Both cold.', say: [{ who: '{her}', text: 'Two cups. One with lipstick. Marta was here, she drank coffee with him, and she wasn\'t hiding it.' }, { who: '{his}', text: 'People who plan a murder don\'t usually leave their lipstick on the evidence.' }] },
        { id: 'boot', e: '👢', n: 'Muddy boot print', p: [0.4, 0.05, 4.2], note: 'A large print with a chevron sole: a deck boot, the kind fishermen wear. Too big for Marta.', say: [{ who: '{her}', text: 'Chevron sole. Size twelve, maybe thirteen. That\'s a fisherman\'s deck boot.' }, { who: '{his}', text: 'And it\'s pointing in, not out. Someone came in after the rain started.' }] },
        { id: 'storm', e: '⚓', n: 'Harbour storm notice', p: [4.4, 1.5, 1.6], note: 'Harbour notice, 12 Nov 1996: "Gale warning. ALL boats to remain docked."', say: [{ who: '{his}', text: 'Gale warning that night. Every boat in Wrenmouth was tied up in the harbour.' }, { who: '{her}', text: 'So anyone who says they were out at sea is lying to us.' }] }
      ],
      suspects: [
        { n: 'Marta Kell', p: [-3.4, 0, 2.6], look: { hairStyle: 'wavy', hair: 0x6a2a1a, top: 0x6a1a2a, longSleeve: true, bottom: 0x2a2a34, lip: 0x8a1a2a, skin: 0xf0c8a8, earrings: 0xe0b040 },
          lines: [{ who: 'Marta Kell', text: 'Yes, I was there. I signed the book. I always signed it, Tomas thought it was funny.' }, { who: 'Marta Kell', text: 'We had coffee. We fought about his debts. I left at quarter to midnight and he was alive and furious and still mine.' }, { who: 'Marta Kell', text: 'On the path down I saw a man coming up from the harbour. Big. Head down. I thought he was a ghost. I never told anyone. Nobody asked.' }] },
        { n: 'Ivo Brandt', p: [3.4, 0, 3.2], look: { male: true, hairStyle: 'buzz', hair: 0xd0d0d0, beard: 0xd0d0d0, top: 0x2a3a5a, longSleeve: true, bottom: 0x3a3a3a, skin: 0xe0b090 },
          lines: [{ who: 'Ivo Brandt', text: 'I was the keeper. Thirty-one years. I was asleep in the cottage. I am ashamed of that every day.' }, { who: 'Ivo Brandt', text: 'Tomas owed money. To the wrong man. Dane Collier. Everyone knew. The police knew.' }] },
        { n: 'Dane Collier', p: [-4, 0, -0.6], look: { male: true, hairStyle: 'short', hair: 0x4a3a2a, beard: 0x4a3a2a, top: 0x3a4a3a, jacket: 0xd0a020, jacketIn: 0x3a4a3a, bottom: 0x2a2a2a, boots: true, shoe: 0x1a1a1a, skin: 0xd8a080 },
          lines: [{ who: 'Dane Collier', text: 'Reyes owed me. So what. Lots of people owed me.' }, { who: 'Dane Collier', text: 'That night? I was out on the boat. All night. Ask anyone.' }, { who: '{his}', text: 'Nice boots, Mr. Collier.' }, { who: 'Dane Collier', text: '…They\'re just boots.' }] }
      ],
      culprit: 'Dane Collier', proof: ['boot', 'storm'],
      solved: ['Dane Collier came to the lighthouse at 11:50 to collect a debt. Tomas couldn\'t pay. One push on a wet iron stair, and Collier walked home in the rain.', 'He claimed he was at sea. Every boat in Wrenmouth was tied up that night. His boots were waiting by the door.'],
      word: 'BOAT', bounds: [-5, -5, 5, 5] },
    { id: 'book', at: new T.Vector3(100, 0, 0), year: '1999', title: 'Case Two: Chapter Eleven',
      intro: ['Three years later. March, 1999.', 'Eleanor Voss, sixty-one, ran the only bookshop in Wrenmouth. She was found at her desk on a Friday morning, a cold cup of tea beside her, the door locked from the inside.',
        'The coroner said heart failure. The family asked for a second opinion. The request was lost.', 'Inside a first edition on her desk, folded between pages two hundred and two hundred and one: a paper crane.'],
      clues: [
        { id: 'tea', e: '🫖', n: 'The teapot', p: [-1.2, 1.05, -2.2], note: 'Faint bitter almond smell. Cyanide. The old toxicology was never run.', say: [{ who: '{his}', text: 'Smell that. Bitter almonds. That isn\'t a heart attack, that\'s cyanide.' }, { who: '{her}', text: 'Someone sat across from her, poured her tea, and waited.' }] },
        { id: 'diary', e: '📅', n: 'Appointment diary', p: [1.2, 1.05, -2.3], note: 'Thursday: "J. returns the first edition. 8 pm. Must tell him."', say: [{ who: '{her}', text: '"J. returns the first edition. Must tell him." Tell him what?' }, { who: '{his}', text: 'Whatever it was, it was worth killing over.' }] },
        { id: 'first', e: '📕', n: 'The "first edition"', p: [0, 1.05, -2.2], note: 'The author\'s signature is forged: the ink is modern ballpoint. Worth £40,000 if real. Worth nothing as it is.', say: [{ who: '{her}', text: 'The signature\'s in ballpoint. The author died in 1931. Ballpoints weren\'t sold here until the fifties.' }, { who: '{his}', text: 'A forgery. She found out. That\'s what she had to tell him.' }] },
        { id: 'receipt', e: '🧾', n: 'Pharmacy receipt', p: [-4.2, 1.0, 1.2], note: 'Rat poison, signed "N. Voss". But the signature doesn\'t match Nora\'s letters.', say: [{ who: '{his}', text: 'Rat poison, signed by Nora Voss. The niece. The one who inherits.' }, { who: '{her}', text: 'Except Nora writes her N with a loop. This N is a straight line. Someone wanted us to find this.' }] },
        { id: 'latch', e: '🪟', n: 'Back window latch', p: [4.5, 1.5, -1.5], note: 'The "locked room": the window latch was pried from outside and pushed back.', say: [{ who: '{her}', text: 'Pry marks on the outside. The locked room was never locked. Somebody left through the window.' }, { who: '{his}', text: 'Locked doors don\'t keep people in. They keep stories in.' }] }
      ],
      suspects: [
        { n: 'Julian Pryce', p: [3.3, 0, 2.2], look: { male: true, hairStyle: 'side', hair: 0x8a6a4a, top: 0xf0e8d8, jacket: 0x5a3a2a, jacketIn: 0xf0e8d8, tie: 0x2a4a3a, bottom: 0x5a3a2a, glasses: 0x8a6a2a, skin: 0xf0c8a8 },
          lines: [{ who: 'Julian Pryce', text: 'I deal in rare books. Eleanor was a client and, I like to think, a friend.' }, { who: 'Julian Pryce', text: 'Thursday? No, no. I never went. I cancelled. I was in the city.' }, { who: '{her}', text: 'Her diary says "J. returns the first edition."' }, { who: 'Julian Pryce', text: 'Lots of people start with J, Detective.' }] },
        { n: 'Nora Voss', p: [-3.2, 0, 2.6], look: { hairStyle: 'bob', hair: 0x1a1a1a, top: 0x8ab0c8, longSleeve: true, bottom: 0x2a2a34, bottomType: 'skirt', skin: 0xf4d8c0 },
          lines: [{ who: 'Nora Voss', text: 'Everyone thought I did it. The niece. The money. I couldn\'t even walk down the high street.' }, { who: 'Nora Voss', text: 'I\'ve never bought rat poison in my life. I have a cat. I would sooner die.' }] },
        { n: 'Father Abel', p: [0.4, 0, 3.6], look: { male: true, hairStyle: 'buzz', hair: 0xb0b0b0, top: 0x1a1a1a, longSleeve: true, bottom: 0x1a1a1a, glasses: 0xb0b0b0, skin: 0xe8c0a0 },
          lines: [{ who: 'Father Abel', text: 'Eleanor told me on Wednesday that one of her books was "a lie with a cover on it". She was very upset.' }, { who: 'Father Abel', text: 'I saw a dealer\'s car outside the shop on Thursday night. Green. Expensive. I am not a man who notices cars, Detective. I noticed that one.' }] }
      ],
      culprit: 'Julian Pryce', proof: ['first', 'diary'],
      solved: ['Julian Pryce had sold Eleanor a forged first edition. She found out and asked him to come on Thursday night, so she could give him one chance to make it right.', 'He poured the tea. He planted the receipt. He climbed out of the window and drove his green car home, and for twenty-seven years, he got to keep his good name.'],
      word: 'WINDOW', bounds: [95, -3.2, 105, 4.2] },
    { id: 'hymn', at: new T.Vector3(200, 0, 0), year: '2003', title: 'Case Three: The Last Hymn',
      intro: ['July, 2003. Clara Hale, forty, choir mistress at St. Brigid\'s, was pulled from the harbour at dawn.', 'Ruled: suicide. Her husband, Sergeant Leo Hale, signed the report himself.', 'He was also the officer who closed the first two cases.', 'Clara folded paper cranes for the children in her choir. Every year she folded a thousand of them.',
        'The detectives have now unfolded the cranes from the first two crime scenes. Inside each one, a single word in pencil. BOAT. WINDOW.', 'Clara knew. She left the answers at every scene. She was waiting for somebody to look.'],
      clues: [
        { id: 'music', e: '🎼', n: 'Clara\'s sheet music', p: [-3.2, 1.0, -3.5], note: 'Pencilled under the last hymn: "Tomorrow I tell them everything. God forgive me for waiting."', say: [{ who: '{her}', text: '"Tomorrow I tell them everything." She was going to talk. She died that night.' }, { who: '{his}', text: 'She wasn\'t trying to die. She was trying to be brave.' }] },
        { id: 'files', e: '🗂️', n: 'The closed case files', p: [3.4, 1.0, -3.4], note: 'Cases one and two, both stamped ACCIDENT within a day. Both signed: Sgt. L. Hale.', say: [{ who: '{his}', text: 'Both cases. Closed in under a day. Same signature.' }, { who: '{her}', text: 'Nobody is that fast unless they already know the answer they want.' }] },
        { id: 'ledger', e: '💷', n: 'Cash ledger', p: [4.2, 1.0, 2.6], note: 'Found in Leo\'s old car: payments marked "D.C." and "J.P." in late 1996 and 1999.', say: [{ who: '{her}', text: 'D.C. Dane Collier. J.P. Julian Pryce. He was paid to look away.' }, { who: '{his}', text: 'He didn\'t just close the cases. He sold them.' }] },
        { id: 'signout', e: '🕘', n: 'Station sign-out log', p: [-4.2, 1.0, 2.4], note: 'Leo claimed he worked the night shift. The log says he signed out at 9:04 pm.', say: [{ who: '{his}', text: 'His alibi was the night shift. He signed out at four minutes past nine.' }, { who: '{her}', text: 'And Clara left choir practice at nine thirty.' }] },
        { id: 'crane', e: '🕊️', n: 'The third crane', p: [0, 0.6, 4.4], note: 'Tied to a pier post with choir ribbon. Inside, in pencil: LEO.', say: [{ who: '{her}', text: 'She tied it here, where she knew she\'d be found. Inside: LEO.' }, { who: '{his}', text: 'Even at the end, she was still trying to tell somebody the truth.' }] }
      ],
      suspects: [
        { n: 'Leo Hale', p: [2.8, 0, 3.2], look: { male: true, hairStyle: 'short', hair: 0x9a9a9a, top: 0xe8e8e8, jacket: 0x22304e, jacketIn: 0xe8e8e8, tie: 0x1a1a1a, bottom: 0x22304e, skin: 0xe0b090 },
          lines: [{ who: 'Leo Hale', text: 'I loved my wife. I don\'t appreciate two children from the city digging her up for a television programme.' }, { who: 'Leo Hale', text: 'I was on duty all night. It\'s in the records. Clara was… troubled. She heard things in that choir. Confessions. It weighed on her.' }, { who: '{his}', text: 'What kind of things, Sergeant?' }, { who: 'Leo Hale', text: '…Nothing that matters now.' }] },
        { n: 'Ingrid Sorensen', p: [-2.8, 0, 3.4], look: { hairStyle: 'braids', hair: 0xe0c080, top: 0xc8a0b8, longSleeve: true, dress: 0x6a5a8a, dressLen: 'long', skin: 0xf4dcc8 },
          lines: [{ who: 'Ingrid Sorensen', text: 'Clara was my sister. She was afraid of Leo for years and she never said it out loud. She folded cranes instead. She said her hands needed somewhere to put the fear.' }, { who: 'Ingrid Sorensen', text: 'She called me that night. She said, "Tomorrow, Ingrid. I\'m finally going to be brave."' }] },
        { n: 'Bram Ostrow', p: [0, 0, -3.8], look: { male: true, hairStyle: 'curly', hair: 0x2a1a12, top: 0x5a6a4a, longSleeve: true, bottom: 0x3a3a3a, glasses: 0x1a1a1a, skin: 0xb88060 },
          lines: [{ who: 'Bram Ostrow', text: 'I play piano for the choir. That night Clara left at half past nine. A car was waiting for her. A police car.' }, { who: 'Bram Ostrow', text: 'I told the officer who took my statement. He wrote nothing down. It was Leo.' }] }
      ],
      culprit: 'Leo Hale', proof: ['signout', 'ledger', 'crane'],
      solved: ['Sergeant Leo Hale took money from two killers and buried their crimes as accidents. His wife heard the truth in a church full of confessions and folded it, word by word, into paper.', 'The night she decided to be brave, he signed out at four minutes past nine and waited for her outside the church.', 'Twenty-three years later, two detectives finally read her cranes.'],
      word: '', bounds: [195, -4.6, 205, 4.6] }
  ];

  /* ---------- build sets ---------- */
  function wallTex(base, fn) { return SM.tex(256, 256, function (g) { g.fillStyle = base; g.fillRect(0, 0, 256, 256); fn && fn(g); }); }
  function lamp(x, y, z, c, I, d) { var l = new T.PointLight(c, I, d || 12, 1.6); l.position.set(x, y, z); scene.add(l); var gl = E.glow(c, 1.4); gl.position.set(x, y, z); scene.add(gl); return l; }
  // case 1: lighthouse base
  (function () {
    var o = CASES[0].at;
    var stone = wallTex('#6a6a70', function (g) { for (var y = 0; y < 16; y++) for (var x = 0; x < 8; x++) { g.fillStyle = 'hsl(220,6%,' + (30 + Math.random() * 14) + '%)'; g.fillRect(x * 32 + (y % 2) * 16, y * 16, 30, 14); } }); stone.wrapS = stone.wrapT = T.RepeatWrapping; stone.repeat.set(6, 3);
    var wall = new T.Mesh(new T.CylinderGeometry(7, 7, 9, 24, 1, true), new T.MeshLambertMaterial({ map: stone, side: T.BackSide })); wall.position.set(o.x, 4.5, o.z); scene.add(wall);
    P(G.circle, 0x4a4448, 7, [o.x, 0.01, o.z], [-Math.PI / 2, 0, 0]); P(G.circle, 0x2a2a30, 7, [o.x, 9, o.z], [Math.PI / 2, 0, 0]);
    P(G.cyl, 0x3a3a40, [0.5, 9, 0.5], [o.x, 4.5, o.z]); E.collider(o.x - 0.7, 0, o.z - 0.7, o.x + 0.7, 9, o.z + 0.7);
    for (var k = 0; k < 26; k++) { var a = k * 0.42, h = 0.3 + k * 0.32; var st = P(G.box, 0x2a2a2e, [1.8, 0.08, 0.7], [o.x + Math.cos(a) * 1.3, h, o.z + Math.sin(a) * 1.3], [0, -a, 0]); }
    P(G.box, 0x5a4030, [2.2, 0.1, 1.2], [o.x - 3.6, 0.85, o.z - 3.2]); P(G.box, 0x3a2a20, [0.1, 0.85, 0.1], [o.x - 4.5, 0.42, o.z - 3.6]); P(G.box, 0x3a2a20, [0.1, 0.85, 0.1], [o.x - 2.7, 0.42, o.z - 2.8]); E.collider(o.x - 4.7, 0, o.z - 3.8, o.x - 2.5, 0.9, o.z - 2.6);
    P(G.cyl, 0x5a4030, [0.8, 0.08, 0.8], [o.x + 3.4, 0.85, o.z - 2.6]); P(G.cyl, 0x3a2a20, [0.08, 0.85, 0.08], [o.x + 3.4, 0.42, o.z - 2.6]); E.collider(o.x + 2.7, 0, o.z - 3.3, o.x + 4.1, 0.9, o.z - 1.9);
    P(G.box, 0xe8e0c8, [0.5, 0.04, 0.35], [o.x - 3.6, 0.92, o.z - 3.2]);
    [-0.2, 0.2].forEach(function (dx) { P(G.cyl, 0xf0ece4, [0.06, 0.1, 0.06], [o.x + 3.4 + dx, 0.94, o.z - 2.6]); }); P(G.circle, 0x8a1a2a, 0.02, [o.x + 3.17, 0.97, o.z - 2.6], [0, Math.PI / 2 + 0.3, 0]);
    P(G.box, 0xf0e8d0, [0.05, 0.7, 0.5], [o.x + 4.55, 1.5, o.z + 1.6]);
    P(G.box, 0x3a2a1a, [0.42, 0.02, 0.2], [o.x + 0.4, 0.02, o.z + 4.2]); P(G.box, 0x3a2a1a, [0.3, 0.02, 0.2], [o.x + 0.75, 0.02, o.z + 3.7]);
    P(G.cyl, 0xd0b060, [0.07, 0.015, 0.07], [o.x + 1.8, 0.02, o.z + 1.4]);
    P(G.box, 0x3a2a1a, [1.6, 2.6, 0.2], [o.x, 1.3, o.z + 6.6]);
    lamp(o.x - 3, 2.6, o.z - 2, 0xffc080, 1.6); lamp(o.x + 3, 3, o.z + 2, 0xa8c0ff, 1.1);
    var beam = new T.Mesh(new T.ConeGeometry(2, 12, 16, 1, true), new T.MeshBasicMaterial({ color: 0xfff0c0, transparent: true, opacity: 0.05, side: T.DoubleSide, depthWrite: false })); beam.position.set(o.x, 8.5, o.z); beam.rotation.z = Math.PI / 2; scene.add(beam);
    E.update(function (dt, t) { beam.rotation.y = t * 0.5; });
  })();
  // case 2: bookshop
  (function () {
    var o = CASES[1].at, wood = wallTex('#5a3a28', function (g) { for (var y = 0; y < 256; y += 32) { g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, y, 256, 2); } }); wood.wrapS = wood.wrapT = T.RepeatWrapping; wood.repeat.set(4, 4);
    P(G.box, new T.MeshLambertMaterial({ map: wood }), [14, 0.1, 11], [o.x, -0.05, o.z + 0.5]);
    P(G.box, 0x6a4a5a, [14, 5, 0.2], [o.x, 2.5, o.z - 4.2]); P(G.box, 0x6a4a5a, [14, 5, 0.2], [o.x, 2.5, o.z + 5.2]); P(G.box, 0x6a4a5a, [0.2, 5, 11], [o.x - 6, 2.5, o.z + 0.5]); P(G.box, 0x6a4a5a, [0.2, 5, 11], [o.x + 6, 2.5, o.z + 0.5]); P(G.box, 0x2a2026, [14, 0.2, 11], [o.x, 5, o.z + 0.5]);
    var cols = [0x8a2a2a, 0x2a4a6a, 0x3a5a3a, 0xc8a060, 0x5a3a6a, 0xe8d8c0];
    [[-5.7, 0, 0], [5.7, 0, 0], [0, -3.9, 1]].forEach(function (s) {
      for (var r = 0; r < 4; r++) for (var b = 0; b < 14; b++) {
        var along = -3.2 + b * 0.48, hgt = 0.5 + r * 1.0;
        if (s[2]) P(G.box, cols[(b + r * 3) % 6], [0.36, 0.7 + Math.random() * 0.15, 0.5], [o.x + along * 1.7, hgt, o.z + s[1]]);
        else P(G.box, cols[(b * 7 + r) % 6], [0.5, 0.7 + Math.random() * 0.15, 0.36], [o.x + s[0], hgt, o.z + along + 0.8]);
      }
    });
    P(G.box, 0x4a2a1a, [3.6, 0.1, 1.4], [o.x, 0.95, o.z - 2.2]); P(G.box, 0x3a2216, [3.4, 0.9, 1.2], [o.x, 0.45, o.z - 2.2]); E.collider(o.x - 1.8, 0, o.z - 2.9, o.x + 1.8, 1, o.z - 1.5);
    P(G.sph, 0xf0ece4, [0.16, 0.13, 0.16], [o.x - 1.2, 1.13, o.z - 2.2]); P(G.box, 0x8a1a1a, [0.3, 0.06, 0.4], [o.x, 1.03, o.z - 2.2]); P(G.box, 0x3a4a6a, [0.3, 0.05, 0.4], [o.x + 1.2, 1.03, o.z - 2.3]);
    P(G.box, 0x6a5040, [1.2, 0.08, 0.6], [o.x - 4.2, 0.9, o.z + 1.2]); E.collider(o.x - 4.8, 0, o.z + 0.9, o.x - 3.6, 0.95, o.z + 1.5);
    P(G.box, M(0x2a3a5a, { emissive: 0x1a2a40 }), [0.1, 1.4, 1.6], [o.x + 5.88, 1.6, o.z - 1.5]);
    var lg = lamp(o.x, 3.6, o.z - 1.5, 0xffc88a, 1.2, 14); lamp(o.x, 3.6, o.z + 3, 0xffb070, 0.6, 10);
    var g = E.glow(0xfff0c0, 0.25); g.position.set(o.x - 1.2, 1.4, o.z - 2.2); scene.add(g);
  })();
  // case 3: the harbour at night, in the rain
  (function () {
    var o = CASES[2].at;
    P(G.box, 0x4a3a2e, [11, 0.2, 10], [o.x, -0.1, o.z]); for (var k = -5; k <= 5; k += 0.5) P(G.box, 0x3a2a20, [0.04, 0.21, 10], [o.x + k, -0.1, o.z]);
    var sea = P(G.box, M(0x0a1a2a, { emissive: 0x050a14 }), [200, 0.1, 200], [o.x, -1.2, o.z]);
    [[-5.2, -4.6], [5.2, -4.6], [-5.2, 4.6], [5.2, 4.6], [0, 4.6]].forEach(function (p) { P(G.cyl, 0x2a2018, [0.18, 2.2, 0.18], [o.x + p[0], 0.2, o.z + p[1]]); });
    P(G.box, 0x6a6a70, [9, 6, 0.6], [o.x, 3, o.z - 5.2]); P(G.box, M(0xffd890, { emissive: 0xc08040 }), [1.2, 2.2, 0.05], [o.x - 2.5, 2.5, o.z - 4.88]); P(G.box, M(0xffd890, { emissive: 0xc08040 }), [1.2, 2.2, 0.05], [o.x + 2.5, 2.5, o.z - 4.88]);
    P(G.cone, 0x5a5a60, [1.2, 3, 1.2], [o.x, 7.5, o.z - 5.2]);
    P(G.box, 0x5a4030, [1.6, 0.08, 0.8], [o.x - 3.2, 0.9, o.z - 3.5]); P(G.box, 0x5a4030, [1.6, 0.08, 0.8], [o.x + 3.4, 0.9, o.z - 3.4]);
    E.collider(o.x - 4, 0, o.z - 3.9, o.x - 2.4, 0.95, o.z - 3.1); E.collider(o.x + 2.6, 0, o.z - 3.8, o.x + 4.2, 0.95, o.z - 3);
    // Leo's old police car
    P(G.box, 0x1a2440, [1.6, 0.6, 3.2], [o.x + 4.6, 0.5, o.z + 2]); P(G.box, 0x1a2440, [1.4, 0.5, 1.8], [o.x + 4.6, 1.05, o.z + 2.1]); P(G.box, M(0xff3030, { emissive: 0xaa0000 }), [0.3, 0.12, 0.2], [o.x + 4.6, 1.36, o.z + 2.1]);
    E.collider(o.x + 3.8, 0, o.z + 0.4, o.x + 5.4, 1.3, o.z + 3.6);
    P(G.box, 0xe8e0d0, [0.6, 0.04, 0.4], [o.x - 4.2, 0.96, o.z + 2.4]); P(G.box, 0x6a5040, [1.2, 0.08, 0.7], [o.x - 4.2, 0.9, o.z + 2.4]); E.collider(o.x - 4.8, 0, o.z + 2, o.x - 3.6, 0.95, o.z + 2.8);
    var crane = new T.Mesh(new T.ConeGeometry(0.12, 0.2, 4), M(0xf4f0e8)); crane.position.set(o.x, 0.75, o.z + 4.45); crane.rotation.x = Math.PI / 2; scene.add(crane);
    lamp(o.x - 4.5, 3, o.z + 0.5, 0xffd8a0, 0.9, 10); lamp(o.x + 2, 3.2, o.z + 4.5, 0x8ab0ff, 0.6, 10);
    var rp = [], N = 700; for (k = 0; k < N; k++) rp.push(o.x + (Math.random() - 0.5) * 22, Math.random() * 12, o.z + (Math.random() - 0.5) * 22);
    var rg = new T.BufferGeometry(); rg.setAttribute('position', new T.Float32BufferAttribute(rp, 3));
    var rain = new T.Points(rg, new T.PointsMaterial({ color: 0xa0b8e0, size: 0.06, transparent: true, opacity: 0.6 })); scene.add(rain);
    E.update(function (dt) { if (F.cur !== 2) return; var a = rg.attributes.position.array; for (var i = 1; i < a.length; i += 3) { a[i] -= 14 * dt; if (a[i] < 0) a[i] += 12; } rg.attributes.position.needsUpdate = true; });
  })();

  /* ---------- people ---------- */
  var HIM = HUMAN({ male: true, hairStyle: 'side', hair: 0x1a120c, top: 0xd8d8e0, longSleeve: true, jacket: 0x2a2a34, jacketIn: 0xd8d8e0, tie: 0x6a1428, bottom: 0x2a2a34, shoe: 0x1a1a1a });
  scene.add(HIM);
  E.update(function (dt) {
    if (E.camOverride) return;
    var tx = pl.pos.x + Math.sin(pl.yaw + 2.5) * 1.6, tz = pl.pos.z + Math.cos(pl.yaw + 2.5) * 1.6;
    var b = E.cfg.bounds; if (b) { tx = S.clamp(tx, b[0], b[2]); tz = S.clamp(tz, b[1], b[3]); }
    var dx = tx - HIM.position.x, dz = tz - HIM.position.z, L = Math.hypot(dx, dz), sp = 0;
    if (L > 6) { HIM.position.set(tx, 0, tz); }
    else if (L > 0.5) { sp = Math.min(L * 2.4, 5); HIM.position.x += dx / L * sp * dt; HIM.position.z += dz / L * sp * dt; HIM.rotation.y = Math.atan2(dx, dz); }
    else HIM.rotation.y += (Math.atan2(pl.pos.x - HIM.position.x, pl.pos.z - HIM.position.z) - HIM.rotation.y) * Math.min(1, dt * 3);
    E.animate(HIM, dt, sp, false);
  });
  var people = [];
  CASES.forEach(function (c, ci) {
    c.suspects.forEach(function (s) {
      var g = HUMAN(s.look); g.position.set(c.at.x + s.p[0], 0, c.at.z + s.p[2]); g.rotation.y = Math.atan2(-s.p[0], -s.p[2]); scene.add(g); s.g = g; people.push(g);
      E.collider(g.position.x - 0.3, 0, g.position.z - 0.3, g.position.x + 0.3, 1.8, g.position.z + 0.3, { cam: false });
      E.interact({ pos: [g.position.x, 1.2, g.position.z], r: 2, label: 'Question 🗣️', when: function () { return F.cur === ci && F.phase === 'talk' && !asked(ci, s.n); }, use: function () { question(ci, s); } });
      E.interact({ pos: [g.position.x, 1.2, g.position.z], r: 2, label: 'Talk', marker: false, when: function () { return F.cur === ci && F.phase !== 'talk'; }, use: function () {
        E.say(F.phase === 'clues' ? [{ who: s.n, text: 'You can ask me whatever you like, Detective. When you\'ve finished looking around.' }] : [{ who: s.n, text: 'I\'ve told you everything I know.' }]);
      } });
    });
    c.clues.forEach(function (cl) {
      var mk = E.glow(0xffe8a0, 0.7); mk.position.set(c.at.x + cl.p[0], cl.p[1] + 0.25, c.at.z + cl.p[2]); scene.add(mk); cl.mk = mk;
      E.interact({ pos: [c.at.x + cl.p[0], cl.p[1] + 0.2, c.at.z + cl.p[2]], r: 1.9, label: 'Examine 🔍', marker: false, when: function () { return F.cur === ci && F.phase === 'clues' && !found(ci, cl.id); }, use: function () { examine(ci, cl); } });
    });
  });
  E.update(function (dt, t) {
    people.forEach(function (g) { E.animate(g, dt, 0, false); });
    CASES.forEach(function (c, ci) { c.clues.forEach(function (cl, k) { cl.mk.visible = F.cur === ci && F.phase === 'clues' && !found(ci, cl.id); cl.mk.material.opacity = 0.5 + Math.sin(t * 4 + k) * 0.35; cl.mk.scale.setScalar(0.6 + Math.sin(t * 4 + k) * 0.12); }); });
  });
  function found(ci, id) { return !!(F.found[ci] && F.found[ci][id]); }
  function asked(ci, n) { return !!(F.asked[ci] && F.asked[ci][n]); }
  function nFound(ci) { return Object.keys(F.found[ci] || {}).length; }
  function nAsked(ci) { return Object.keys(F.asked[ci] || {}).length; }

  /* ---------- the investigation loop ---------- */
  var boardPos = [new T.Vector3(0, 0, -4.4), new T.Vector3(100, 0, -3.1), new T.Vector3(200, 0, -2.4)];
  CASES.forEach(function (c, ci) {
    var bp = boardPos[ci], bg = new T.Group(); bg.position.set(bp.x + (ci === 0 ? 2.4 : ci === 1 ? -3 : 0), 0, bp.z + (ci === 0 ? 0.6 : ci === 1 ? -0.9 : 0.2)); scene.add(bg);
    P(G.box, 0x8a6a4a, [1.4, 1, 0.06], [0, 1.5, 0], null, bg); P(G.box, 0x3a2a1a, [0.06, 1.5, 0.06], [-0.5, 0.75, -0.1], [0.15, 0, 0], bg); P(G.box, 0x3a2a1a, [0.06, 1.5, 0.06], [0.5, 0.75, -0.1], [0.15, 0, 0], bg);
    for (var k = 0; k < 6; k++) P(G.box, [0xf4f0e0, 0xf0e0c0, 0xffffff][k % 3], [0.28, 0.22, 0.01], [-0.45 + (k % 3) * 0.45, 1.7 - Math.floor(k / 3) * 0.4, 0.04], [0, 0, (Math.random() - 0.5) * 0.3], bg);
    P(G.box, 0xc0182e, [1.1, 0.012, 0.012], [0, 1.5, 0.05], [0, 0, 0.3], bg); P(G.box, 0xc0182e, [1.1, 0.012, 0.012], [0, 1.5, 0.05], [0, 0, -0.35], bg);
    c.board = bg.position;
    E.collider(bg.position.x - 0.7, 0, bg.position.z - 0.25, bg.position.x + 0.7, 2, bg.position.z + 0.15, { cam: false });
    E.interact({ pos: [bg.position.x, 1.5, bg.position.z + 0.2], r: 2, label: 'Evidence board 📌', when: function () { return F.cur === ci; }, use: function () { board(ci); } });
  });

  function setGoal() {
    var ci = F.cur, c = CASES[ci]; if (c == null) return;
    if (F.phase === 'clues') E.goal('🔍 Search the scene: ' + nFound(ci) + '/' + c.clues.length + ' clues (follow the glints)');
    else if (F.phase === 'talk') E.goal('🗣️ Question the suspects: ' + nAsked(ci) + '/' + c.suspects.length);
    else if (F.phase === 'accuse') E.goal('📌 Go to the evidence board and name the killer');
  }
  E.target = function () {
    var ci = F.cur, c = CASES[ci]; if (!c) return null;
    var best = null, bd = 1e9;
    function consider(x, z) { var d = Math.hypot(x - pl.pos.x, z - pl.pos.z); if (d < bd) { bd = d; best = new T.Vector3(x, 0, z); } }
    if (F.phase === 'clues') c.clues.forEach(function (cl) { if (!found(ci, cl.id)) consider(c.at.x + cl.p[0], c.at.z + cl.p[2]); });
    else if (F.phase === 'talk') c.suspects.forEach(function (s) { if (!asked(ci, s.n)) consider(s.g.position.x + (pl.pos.x - s.g.position.x) * 0.2, s.g.position.z + (pl.pos.z - s.g.position.z) * 0.2); });
    else if (F.phase === 'accuse') consider(c.board.x, c.board.z + 1.1);
    return best;
  };
  E.cfg.arrive = 1.3;

  function examine(ci, cl) {
    F.found[ci] = F.found[ci] || {}; F.found[ci][cl.id] = 1; E.save();
    S.tone(520, 0.12, 'triangle', 0.2); E.flash('rgba(255,255,255,.25)', 300);
    E.toast(cl.e + '  Evidence: ' + cl.n, 2000);
    E.say(cl.say, function () {
      var c = CASES[ci];
      if (nFound(ci) >= c.clues.length) {
        F.phase = 'talk'; E.save();
        E.say([{ who: '{his}', text: 'That\'s everything this room has to say. Now let\'s hear what the people have to say.' }, { who: '{her}', text: 'And which of them is lying.' }], setGoal);
      }
      setGoal();
    });
  }
  function question(ci, s) {
    F.asked[ci] = F.asked[ci] || {}; F.asked[ci][s.n] = 1; E.save();
        E.say(s.lines, function () {
      var c = CASES[ci];
      if (nAsked(ci) >= c.suspects.length) {
        F.phase = 'accuse'; E.save();
        E.say([{ who: '{his}', text: 'Okay, partner. We\'ve heard them all. Board?' }, { who: '{her}', text: 'Board.' }], setGoal);
      }
      setGoal();
    });
  }
  function evCards(ci) {
    var c = CASES[ci];
    return '<div class="ev">' + c.clues.filter(function (cl) { return found(ci, cl.id); }).map(function (cl, k) { return '<div style="--r:' + ((k % 2 ? 1 : -1) * (0.6 + k * 0.3)) + 'deg"><b>' + cl.e + ' ' + cl.n + '</b>' + cl.note + '</div>'; }).join('') + '</div>';
  }
  function board(ci) {
    var c = CASES[ci];
    if (F.phase !== 'accuse') {
      var el = E.panel('<h3>📌 ' + S.te(c.title) + '</h3>' + (nFound(ci) ? evCards(ci) : '<p>Nothing pinned yet. Search the scene for glinting clues.</p>') + '<p style="opacity:.7;font-size:13px">' + (F.phase === 'clues' ? 'Find every clue first.' : 'Now question everyone in the room.') + '</p><button class="btn" id="bk" style="width:100%">Back to work</button>');
      el.querySelector('#bk').onclick = function () { E.closePanel(); }; return;
    }
    var who = null, ev = [];
    var html = '<h3>📌 Who killed them?</h3>' + evCards(ci) + '<p style="margin:10px 0 4px"><b>1. The killer</b></p><div class="acc" id="aw">' + c.suspects.map(function (s) { return '<button data-n="' + s.n + '">' + s.n + '</button>'; }).join('') + '</div>' +
      '<p style="margin:10px 0 4px"><b>2. The proof</b> (pick the evidence that breaks their story)</p><div class="acc" id="ae">' + c.clues.map(function (cl) { return '<button data-i="' + cl.id + '">' + cl.e + ' ' + cl.n + '</button>'; }).join('') + '</div><button class="btn" id="ago" style="width:100%;margin-top:10px">Make the accusation</button>';
    var el = E.panel(html);
    Array.prototype.forEach.call(el.querySelectorAll('#aw button'), function (b) { b.onclick = function () { who = b.dataset.n; Array.prototype.forEach.call(el.querySelectorAll('#aw button'), function (x) { x.classList.toggle('on', x === b); }); S.pop(); }; });
    Array.prototype.forEach.call(el.querySelectorAll('#ae button'), function (b) { b.onclick = function () { var i = b.dataset.i, k = ev.indexOf(i); if (k >= 0) ev.splice(k, 1); else ev.push(i); b.classList.toggle('on', k < 0); S.pop(); }; });
    el.querySelector('#ago').onclick = function () {
      if (!who || !ev.length) { E.toast('Pick a suspect and at least one piece of evidence'); return; }
      E.closePanel();
      var goodWho = who === c.culprit, goodEv = ev.some(function (i) { return c.proof.indexOf(i) >= 0; });
      if (goodWho && goodEv) { solved(ci); return; }
      F.misses = (F.misses || 0) + 1; E.save();
      var hint = !goodWho ? (ci === 0 ? 'Someone came in from the rain in big boots. Who wears boots like that? And who says they were at sea?' : ci === 1 ? '"J. returns the first edition." And that first edition is a fake. Who sold it to her?' : 'Who signed every report? And whose alibi falls apart in the station log?')
        : 'Right person, I think. But that evidence won\'t hold up. What actually proves they lied?';
      S.tone(150, 0.4, 'sawtooth', 0.15);
      E.say([{ who: '{his}', text: 'Hang on. ' + hint }, { who: '{his}', text: 'Take your time. I\'ve got all night. I\'d spend it with you anyway.' }]);
    };
  }
  function solved(ci) {
    var c = CASES[ci]; E.music(null); S.chime(0, 6, 0.1);
    var who = c.suspects.filter(function (s) { return s.n === c.culprit; })[0];
    E.say([{ who: '{her}', text: c.culprit + '. ' + (ci === 0 ? 'You said you were at sea. Every boat in Wrenmouth was docked that night, and your boots walked right into that lighthouse.' : ci === 1 ? 'She found out your first edition was a fake. You came on Thursday, you poured her tea, and you climbed out of the window.' : 'You signed out at 9:04. You took their money. And your wife left your name in a paper crane, because she knew one day someone would finally listen.') },
      { who: c.culprit, text: ci === 0 ? '…It was a push. One push. He was going to tell everyone I was the one running the boats at night.' : ci === 1 ? 'She was going to ruin me. Over a book. Over a signature.' : 'You don\'t understand. She was going to take everything. My badge. My name. She was going to…' },
      { who: '{his}', text: ci === 2 ? 'She was going to tell the truth, Sergeant. That\'s all. You can say it out loud now. We\'re recording.' : 'Save it for the interview room.' }
    ], function () {
      F.done = F.done || {}; F.done[ci] = 1; E.save();
      if (ci < 2) docu('CASE CLOSED · ' + c.year, c.title.replace(/^Case \w+: /, ''), c.solved.concat(['Detective {her} unfolded the paper crane from the scene. Inside, written in pencil, one word: ' + c.word + '.']), function () { loadCase(ci + 1, true); });
      else docu('CASE CLOSED · 2003', 'The Last Hymn', c.solved.concat(['Dane Collier, Julian Pryce and Leo Hale were arrested within the same week. Three families finally have answers.', 'The Cold Case Unit has closed all three files. On the wall of their office there are now a thousand paper cranes. Nobody remembers who started bringing them in.']), finale);
    });
  }
  function finale() {
    E.camOverride = function (cam) { cam.position.set(pl.pos.x + 2.4, 1.6, pl.pos.z + 3.2); cam.lookAt(pl.pos.x - 0.4, 1.2, pl.pos.z); };
    HIM.position.set(pl.pos.x - 0.9, 0, pl.pos.z); HIM.rotation.y = Math.PI / 2; pl.yaw = -Math.PI / 2; E.music('dream');
    E.say([
      { who: '{his}', text: 'Can I tell you something, partner? Off the record?' },
      { who: '{her}', text: 'We\'re always off the record.' },
      { who: '{his}', text: 'I\'ve read a thousand case files. I know how people lie, and how they hide, and how they leave. I know what fear looks like in handwriting.' },
      { who: '{his}', text: 'And then there\'s you. You\'re the one person I\'ve never had to investigate. You\'ve told me the truth my whole life, even when I didn\'t want to hear it. Do you know how rare that is?' },
      { who: '{his}', text: 'Clara folded cranes because she had nobody to say it to. You\'ll never need a single paper crane. Whatever it is, the good, the ugly, the three-in-the-morning stuff, you say it to me. I\'ll be listening. That\'s a promise, not a statement.' }
    ], function () {
      E.end({ title: 'Case Closed', story: ['Three cold cases. Three families with answers. One sergeant in handcuffs, and a thousand paper cranes on an office wall.', 'Detectives {her} and {his} closed the Paper Crane Murders in a single week. Nobody at the station has figured out how they work so well together.', 'Everybody else has.'],
        line: 'Thirty years of lies in this town, and you found the truth in a week. I\'m not surprised. You\'ve always been able to see straight through me.' });
    });
  }

  function loadCase(ci, fresh) {
    F.cur = ci; var c = CASES[ci];
    if (fresh || !F.phase) F.phase = 'clues';
    E.save(); E.camOverride = null;
    E.cfg.bounds = c.bounds;
    var sp = ci === 0 ? [0, 4] : ci === 1 ? [100, 3.6] : [200, 4];
    E.place(sp[0], 0, sp[1], Math.PI); HIM.position.set(sp[0] + 1.2, 0, sp[1] + 0.6);
    scene.background.set(ci === 2 ? 0x06080e : 0x0e1016); scene.fog.color.set(ci === 2 ? 0x06080e : 0x0e1016);
    E.music(ci === 2 ? 'eerie' : 'mystery', 0.07); setGoal();
    if (fresh) E.wait(0.6, function () {
      E.say(ci === 0 ? [{ who: '{his}', text: 'Home sweet crime scene. You take the left, I\'ll take the right?' }, { who: '{her}', text: 'You always take the right.' }, { who: '{his}', text: 'Because then I get to watch you work. Look for anything that glints. Tap 🧭 if you get lost.' }]
        : ci === 1 ? [{ who: '{her}', text: 'Smells like old paper.' }, { who: '{his}', text: 'Smells like a locked room that wasn\'t. Let\'s see what she left us.' }]
          : [{ who: '{his}', text: 'This is where they found her.' }, { who: '{her}', text: 'Then this is where we start.' }, { who: '{his}', text: 'Stay close. It\'s slippery. And… I just want you close.' }]);
    });
  }

  /* ---------- start ---------- */
  E.intro({ title: 'Cold Case', sub: 'The Paper Crane Murders · a true-crime story (that never happened)', text: [
    'Three deaths in one small seaside town. All ruled accidents. All closed too fast. At every scene, a folded paper crane.',
    'You are Detective {her}. Your partner is Detective {his}. Search each scene, question the suspects, then pin the truth on the evidence board.',
    'Glinting things are clues. The 🧭 button walks you to the next one. Nobody can rush you, and you can\'t fail. You can only get it wrong and try again.'
  ], begin: 'Open the file' }, function (fresh) {
    E.start();
    if (fresh) { F.found = {}; F.asked = {}; F.cur = 0; F.phase = 'clues'; F.done = {}; }
    F.ch = 1; E.save();
    var ci = F.cur || 0;
    if (fresh || !F.seenIntro) { F.seenIntro = 1; E.save(); docu('COLD CASE UNIT · FILE 1 OF 3 · ' + CASES[0].year, CASES[0].title, CASES[0].intro, function () { loadCase(0, true); }); }
    else loadCase(ci, F.phase === 'clues' && nFound(ci) === 0);
  });
  // intros for cases two and three play when they load
  var _load = loadCase;
  loadCase = function (ci, fresh) {
    if (fresh && ci > 0 && !F['intro' + ci]) { F['intro' + ci] = 1; E.save(); docu('COLD CASE UNIT · FILE ' + (ci + 1) + ' OF 3 · ' + CASES[ci].year, CASES[ci].title, CASES[ci].intro, function () { _load(ci, true); }); return; }
    _load(ci, fresh);
  };
  window.__case = { F: F, CASES: CASES, examine: examine, question: question, board: board, solved: solved, loadCase: function (i, f) { loadCase(i, f); } };
})();
