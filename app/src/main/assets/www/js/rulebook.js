/* RB: the illustrated "How to play" rule books.
   RB.open(id) opens a swipeable book. RB.button(id, parentEl) adds a "?" button. RB.first(id) opens it once, the first time. */
(function () {
  'use strict';
  var RB = window.RB = {};
  function cd(r, s, o) { /* tiny card picture: r rank text, s suit, o options */ o = o || {}; var red = s === '♥' || s === '♦';
    return '<span class="rbc' + (o.down ? ' dn' : '') + (o.hl ? ' hl' : '') + '" style="' + (o.style || '') + '">' + (o.down ? '' : '<b style="color:' + (red ? '#d6204e' : '#1d1a2e') + '">' + r + '<i>' + s + '</i></b>') + '</span>'; }
  function row() { return '<div class="rbrow">' + [].slice.call(arguments).join('') + '</div>'; }
  function col(cards) { return '<div class="rbcol">' + cards.join('') + '</div>'; }
  function arrow(t) { return '<span class="rbar">' + (t || '→') + '</span>'; }
  function chip(e, t) { return '<span class="rbchip"><i>' + e + '</i>' + t + '</span>'; }
  function grid(n, cells) { var h = '<div class="rbgrid" style="grid-template-columns:repeat(' + n + ',1fr)">'; cells.forEach(function (c) { h += '<span class="' + (c[1] || '') + '">' + (c[0] || '') + '</span>'; }); return h + '</div>'; }

  var BOOKS = {
    klondike: { n: 'Klondike', em: '🂡', pages: [
      { t: 'The goal', b: '<p>Move all 52 cards up to the <b>four foundations</b> at the top, one pile per suit, from <b>Ace up to King</b>.</p>' + row(cd('A', '♥'), cd('2', '♥'), cd('3', '♥'), arrow('…'), cd('K', '♥')) },
      { t: 'The table', b: '<p>Seven columns. Only the bottom card of each is face up. The rest of the deck sits in the <b>stock</b> (top left).</p>' + row(col([cd('', '', { down: 1 }), cd('', '', { down: 1 }), cd('9', '♣')]), col([cd('', '', { down: 1 }), cd('Q', '♦')]), col([cd('4', '♠')])) },
      { t: 'Building down', b: '<p>In the columns, build <b>down by one</b>, <b>alternating red and black</b>. A black 8 can go on a red 9.</p>' + row(col([cd('9', '♥'), cd('8', '♠', { hl: 1 }), cd('7', '♦')])) + '<p class="mut">You can move a whole run of face-up cards together.</p>' },
      { t: 'Empty columns', b: '<p>Only a <b>King</b> (or a run starting with a King) can go into an empty column.</p>' + row(cd('K', '♣', { hl: 1 }), arrow(), '<span class="rbc empty"></span>') },
      { t: 'The stock', b: '<p>Tap the stock to turn cards onto the waste. Play the top waste card anywhere it fits. Choose <b>Draw 1</b> (easier) or <b>Draw 3</b> (classic) on the menu.</p><p>When the stock runs out, tap it to turn the waste back over.</p>' },
      { t: 'Smart moves', b: '<p><b>Tap</b> a card and it jumps to the best place. <b>Drag</b> to choose yourself. <b>Undo</b> takes back a move. <b>Hint</b> shows a good move.</p><p>When every card is face up, the game finishes itself.</p>' },
      { t: 'Tips', b: '<ul><li>Turn over face-down cards first. They hide the cards you need.</li><li>Empty a column only if a King is ready to fill it.</li><li>Don\'t rush low cards to the foundations if you still need them to build on.</li></ul>' },
      { t: 'Stars', b: '<p>Win in fewer moves for more stars: ⭐⭐⭐ under 120 moves, ⭐⭐ under 200.</p>' }
    ] },
    freecell: { n: 'FreeCell', em: '🗃️', pages: [
      { t: 'The goal', b: '<p>Build all four suits up to the foundations, <b>Ace to King</b>. Every card starts face up. Almost every deal can be won with careful play.</p>' },
      { t: 'The table', b: '<p>Eight columns, four <b>free cells</b> (top left) and four <b>foundations</b> (top right).</p>' + row('<span class="rbc empty">free</span>', '<span class="rbc empty">free</span>', arrow('·'), cd('A', '♠'), cd('A', '♥')) },
      { t: 'Moving cards', b: '<p>Build columns <b>down by one, alternating colours</b>. Each free cell holds one card for a while.</p>' + row(col([cd('6', '♦'), cd('5', '♣', { hl: 1 })])) },
      { t: 'Moving runs', b: '<p>You can move a run of cards at once if you have enough empty space: <b>more free cells and empty columns let you move longer runs</b>.</p><p class="mut">2 empty free cells = a run of 3. Add an empty column and it doubles.</p>' },
      { t: 'Tips', b: '<ul><li>Keep free cells empty. Each one you fill makes you weaker.</li><li>Free the Aces and 2s early.</li><li>An empty column is worth more than a free cell.</li></ul>' },
      { t: 'Stars', b: '<p>⭐⭐⭐ in 90 moves or fewer, ⭐⭐ in 140.</p>' }
    ] },
    spider: { n: 'Spider', em: '🕷️', pages: [
      { t: 'The goal', b: '<p>Make <b>8 complete runs from King down to Ace in the same suit</b>. Each full run flies off the table by itself.</p>' + row(cd('K', '♠'), cd('Q', '♠'), cd('J', '♠'), arrow('…'), cd('A', '♠')) },
      { t: 'Suits', b: '<p>Choose <b>1 suit</b> (gentle), <b>2 suits</b> or <b>4 suits</b> (expert) on the menu.</p>' },
      { t: 'Moving', b: '<p>Put any card on a card <b>one higher</b>, any suit. But you can only move a group together if it\'s <b>all one suit</b> and in order.</p>' + row(col([cd('9', '♥'), cd('8', '♠', { hl: 1 })])) + '<p class="mut">An 8 of spades fits on any 9.</p>' },
      { t: 'Dealing', b: '<p>Tap the stock to deal <b>one new card onto every column</b>. You can deal 5 times. Every column must have at least one card first.</p>' },
      { t: 'Tips', b: '<ul><li>Build in one suit whenever you can.</li><li>Empty columns are gold: use them to sort runs.</li><li>Deal only when you\'re stuck.</li></ul>' },
      { t: 'Stars', b: '<p>⭐⭐⭐ in 130 moves or fewer, ⭐⭐ in 220.</p>' }
    ] },
    summit: { n: 'Summit', em: '⛰️', pages: [
      { t: 'The goal', b: '<p>Clear the three <b>peaks</b> of cards.</p>' },
      { t: 'Playing', b: '<p>Tap an open card that is <b>one higher or one lower</b> than the card on the pile. Suits don\'t matter.</p>' + row(cd('7', '♣'), arrow('→ pile'), cd('8', '♦', { hl: 1 }), '<span class="rbar">or</span>', cd('6', '♠', { hl: 1 })) },
      { t: 'Wrap around', b: '<p>In the early levels <b>King and Ace connect</b>, so a King can go on an Ace and an Ace on a King. Later the wrap goes away.</p>' },
      { t: 'Stuck?', b: '<p>Tap the <b>stock</b> to flip a new card onto the pile. Early levels also give you <b>🃏 wild cards</b> that match anything. Save them for long streaks.</p>' },
      { t: 'Streaks', b: '<p>Every card in a row without using the stock grows your <b>streak</b> and your score.</p><ul><li>Plan a long chain before you tap.</li><li>Clear cards that free others first.</li></ul>' },
      { t: 'Stars', b: '<p>Stars come from the cards left in the stock when you win: 8 or more for ⭐⭐⭐, 3 or more for ⭐⭐.</p>' }
    ] },
    sugar: { n: 'Sugarlight', em: '🍬', pages: [
      { t: 'Matching', b: '<p><b>Swipe</b> two sweets next to each other to swap them. Line up <b>3 or more</b> of the same kind to pop them.</p>' + grid(5, [['🍓'], ['🍓'], ['🍋', 'hl'], ['🍓'], ['🫐']]) },
      { t: 'The goal', b: '<p>Each level has a goal shown at the top, with a limited number of moves:</p><ul><li>🎯 <b>Score</b> enough points</li><li>🍬 <b>Collect</b> a number of certain sweets</li><li>❄️ <b>Frost</b>: match on frosted cells to melt them</li><li>📦 <b>Crates</b>: match next to them to break them</li><li>🌱 <b>Seeds</b>: bring them down to the bottom</li></ul>' },
      { t: 'Special sweets', b: '<ul><li><b>4 in a row</b> → a <b>striped</b> sweet that clears a whole row or column</li><li><b>L or T shape</b> → a <b>bomb</b> that bursts the area around it</li><li><b>5 in a row</b> → a <b>prism</b> that clears every sweet of one colour</li></ul><p>Swap two specials together for a giant combo.</p>' },
      { t: 'Helpers', b: '<p>🔨 The <b>hammer</b> smashes any single sweet. 🔀 If no moves are left, the board shuffles itself.</p>' },
      { t: 'Stars and tips', b: '<p>Stars come from your score. Leftover moves turn into bonus points when you win.</p><ul><li>Match near the bottom for chain reactions.</li><li>Build specials before you need them.</li></ul>' }
    ] },
    blocks: { n: 'Block Bloom', em: '🧱', pages: [
      { t: 'Classic', b: '<p><b>Drag</b> one of the three pieces onto the 8×8 board. Fill a <b>whole row or column</b> to clear it.</p>' + grid(8, [['', 'f'], ['', 'f'], ['', 'f'], ['', 'f'], ['', 'f'], ['', 'f'], ['', 'f'], ['', 'hl']]) + '<p>You get three new pieces when all three are used. The game ends when nothing fits.</p>' },
      { t: 'Combos', b: '<p>Clearing several lines at once, or clearing on moves in a row, scores big <b>combo</b> bonuses. A ghost shows where your piece will land and lights up lines it will finish.</p>' },
      { t: 'Journey', b: '<p>500 gardens with <b>🌸 flowers hidden in the board</b>. Clear the row or column a flower sits in to free it. Free them all to win. Fewer moves earn more stars.</p>' },
      { t: 'Drop', b: '<p>Pieces fall from the top. <b>Swipe</b> or use ◀ ▶ to slide, <b>tap</b> or ⟳ to turn, ▼ to drop faster and ⤓ to drop instantly. Fill rows to clear them. It speeds up every 10 lines.</p>' },
      { t: 'Tips', b: '<ul><li>Keep a 3×3 space free for the big square.</li><li>Fill edges and corners first.</li><li>In Drop, keep the stack flat and leave one column open for long pieces.</li></ul>' }
    ] },
    lantern: { n: 'Lanternfield', em: '🏮', pages: [
      { t: 'The goal', b: '<p>The <b>Murk</b> creeps in from the right. Plant defenders on the lawn to stop them reaching your lanterns on the left. Survive every wave to win.</p>' },
      { t: 'Glow', b: '<p>Planting costs <b>✨ glow</b>. Glow drifts down from the sky and comes from Glowcaps. <b>Tap</b> the glowing motes to collect them.</p>' },
      { t: 'Planting', b: '<p>Tap a defender card at the top, then tap a square on the lawn. Each card needs a moment to recharge after use.</p><p class="mut">Early levels have one lane, then three, then all five.</p>' },
      { t: 'Defenders', b: '<ul><li><b>Glowcap</b>: makes glow</li><li><b>Thornspitter</b>: shoots down its lane</li><li><b>Bramblewall</b>: a tough wall</li><li><b>Ember Bulb</b>: bursts and burns everything nearby</li><li><b>Frost Lily</b>: slows the Murk</li><li><b>Root Spike</b>: hurts anything walking over it</li><li><b>Twin Thorn</b>, <b>Chime Bell</b>, <b>Sun Orchid</b>, <b>Starburst Gourd</b>, <b>Willow Warden</b>, <b>Gust Fern</b>, <b>Moth Lantern</b>, <b>Sunbeam Lotus</b> unlock as you go</li></ul>' },
      { t: 'Tips', b: '<ul><li>Plant 2–3 Glowcaps early. Glow wins wars.</li><li>Walls in front of shooters buy time.</li><li>Fast Fogrunners and jumping Leapers need extra care.</li><li>Before each level, pick defenders that suit the Murk you\'ll face.</li></ul>' }
    ] },
    water: { n: 'Potion Sort', em: '🧪', pages: [
      { t: 'The goal', b: '<p>Sort the potions so that <b>every bottle holds only one colour</b>.</p>' },
      { t: 'Pouring', b: '<p>Tap a bottle, then tap another to pour. You can only pour onto the <b>same colour</b> or into an <b>empty bottle</b>, and only if there\'s room.</p>' + row('<span class="rbtube"><i style="background:#ff6a8a"></i><i style="background:#5ab0ff"></i></span>', arrow(), '<span class="rbtube"><i style="background:#5ab0ff"></i></span>') },
      { t: 'Help', b: '<p><b>↶ Undo</b> takes back pours. <b>＋ Tube</b> adds one extra empty bottle once per level.</p>' },
      { t: 'Tips', b: '<ul><li>Keep one bottle empty as long as you can.</li><li>Finish one colour at a time.</li><li>Look at what\'s hiding at the bottom before you pour.</li></ul>' }
    ] },
    sudoku: { n: 'Sudoku', em: '🔢', pages: [
      { t: 'The goal', b: '<p>Fill the 9×9 grid so every <b>row</b>, every <b>column</b> and every <b>3×3 box</b> has the numbers <b>1 to 9</b> exactly once.</p>' },
      { t: 'Playing', b: '<p>Tap a square, then tap a number. Wrong numbers show in red and count as a mistake.</p>' },
      { t: 'Notes', b: '<p>Turn on <b>✏️ Notes</b> to write small possible numbers in a square. Notes are how experts solve hard puzzles.</p>' },
      { t: 'Help', b: '<p><b>Hint</b> fills one square for you. <b>Erase</b> clears a square. <b>Undo</b> takes back a step. Fewer mistakes and hints earn more stars.</p>' },
      { t: 'Tips', b: '<ul><li>Look for the number that appears most and find where it\'s missing.</li><li>If a box has only one empty square, it\'s easy.</li><li>If a number can only go in one square of a row, place it.</li></ul>' }
    ] },
    namepuz: { n: 'Name Puzzles', em: '🔍', pages: [
      { t: 'Word search', b: '<p>Find every word in the list. <b>Drag across</b> the letters in a straight line: across, down or diagonal, forwards or backwards.</p>' },
      { t: 'Unscramble', b: '<p>Read the clue and rebuild the word from the jumbled letters. Tap letters in order. Tap <b>a clue</b> for help.</p>' },
      { t: 'Sliding picture', b: '<p>Slide the tiles into the empty space until the picture is whole again.</p><ul><li>Solve the top row first, then the left column.</li><li>Then the rest is a smaller puzzle.</li></ul>' }
    ] },
    duel: { n: 'Duel Table', em: '🎲', pages: [
      { t: 'Two players, one phone', b: '<p>Sit face to face, or play against the phone. Wins are counted for each player.</p>' },
      { t: 'Four in a Row', b: '<p>Take turns dropping a disc into a column. It falls to the lowest free space. <b>Line up four</b> across, down or diagonally to win.</p><ul><li>Take the middle column early.</li><li>Block your opponent\'s threes.</li></ul>' },
      { t: 'Dots & Boxes', b: '<p>Take turns drawing a line between two dots. Draw the <b>fourth side of a box</b> and it\'s yours, and you <b>go again</b>. Most boxes wins.</p><ul><li>Don\'t draw the third side of a box.</li><li>At the end, give away the smallest chain.</li></ul>' },
      { t: 'Quick Draw', b: '<p>Each player has their own half of the screen. Wait… when it says <b>GO</b>, tap your side as fast as you can. Tap too early and the point goes to the other player.</p>' }
    ] }
  };
  BOOKS.cards = { n: 'Solitaire Club', em: '🃏', multi: ['klondike', 'freecell', 'spider', 'summit'] };
  RB.books = BOOKS;

  var css = document.createElement('style');
  css.textContent = '.rbook{position:fixed;inset:0;z-index:95;display:flex;align-items:flex-end;justify-content:center;background:rgba(10,6,20,.6);animation:rbf .2s}' +
    '@keyframes rbf{from{opacity:0}}' +
    '.rbook .bk{width:100%;max-width:520px;height:min(86vh,720px);background:#fffaf2;color:#2a1d36;border-radius:28px 28px 0 0;display:flex;flex-direction:column;animation:rbu .3s cubic-bezier(.2,.9,.3,1.1);overflow:hidden}' +
    '@keyframes rbu{from{transform:translateY(40%)}}' +
    '.rbook .hd{display:flex;align-items:center;gap:10px;padding:16px 16px 8px}.rbook .hd b{font:700 21px Fredoka,sans-serif;flex:1}.rbook .hd .em{font-size:28px}' +
    '.rbook .x{width:42px;height:42px;border-radius:14px;background:#f0e6ef;font-size:18px;font-weight:800;color:#2a1d36}' +
    '.rbook .tabs{display:flex;gap:6px;padding:0 14px 6px;overflow-x:auto;touch-action:pan-x;flex:none}.rbook .tabs button{flex:none;padding:7px 12px;border-radius:999px;background:#f2e8f2;font:600 14px Fredoka;color:#2a1d36}.rbook .tabs button.on{background:#2a1d36;color:#fff}' +
    '.rbook .pgs{flex:1;display:flex;overflow-x:auto;scroll-snap-type:x mandatory;touch-action:pan-x pan-y;scrollbar-width:none}.rbook .pgs::-webkit-scrollbar{display:none}' +
    '.rbook .pg{flex:none;width:100%;scroll-snap-align:start;overflow-y:auto;touch-action:pan-y pan-x;padding:6px 22px 20px;box-sizing:border-box}' +
    '.rbook .pg h3{font:700 24px Fredoka,sans-serif;margin:8px 0 6px}.rbook .pg p,.rbook .pg li{font:400 17px/1.55 Figtree,sans-serif}.rbook .pg ul{padding-left:20px;margin:6px 0}.rbook .pg .mut{opacity:.65;font-size:15px}' +
    '.rbook .ft{display:flex;align-items:center;gap:10px;padding:10px 16px calc(var(--sab,0px) + 14px);border-top:1px solid #0000000f}.rbook .ft button{min-width:96px;min-height:48px;border-radius:16px;font:700 16px Fredoka;background:#f0e6ef;color:#2a1d36}.rbook .ft button.go{background:var(--main,#ff6a9a);color:#fff}.rbook .dots{flex:1;display:flex;gap:6px;justify-content:center}.rbook .dots i{width:8px;height:8px;border-radius:50%;background:#2a1d3626}.rbook .dots i.on{background:#2a1d36;width:20px;border-radius:4px}' +
    '.rbrow{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;margin:14px 0}.rbcol{display:flex;flex-direction:column}.rbcol .rbc+.rbc{margin-top:-46px}' +
    '.rbc{width:46px;height:64px;border-radius:7px;background:#fff;border:1.5px solid #2a1d3633;box-shadow:0 3px 8px #0002;display:inline-flex;padding:3px 5px;box-sizing:border-box;font:800 19px Fredoka,sans-serif;line-height:1}.rbc i{font-style:normal;display:block;font-size:16px}' +
    '.rbc.dn{background:repeating-linear-gradient(45deg,#7a5cff,#7a5cff 5px,#9a80ff 5px,#9a80ff 10px)}.rbc.hl{box-shadow:0 0 0 3px #ffb020,0 3px 8px #0002}.rbc.empty{border-style:dashed;background:transparent;box-shadow:none;align-items:center;justify-content:center;font-size:11px;opacity:.6}' +
    '.rbar{font:700 18px Fredoka;opacity:.6}.rbchip{display:inline-flex;gap:6px;align-items:center;background:#f2e8f2;border-radius:999px;padding:6px 10px;margin:3px;font-weight:700}' +
    '.rbgrid{display:grid;gap:3px;max-width:300px;margin:12px auto}.rbgrid span{aspect-ratio:1;border-radius:7px;background:#ece2ee;display:grid;place-items:center;font-size:22px}.rbgrid span.f{background:#7c8cff}.rbgrid span.hl{background:#ffb020;box-shadow:0 0 0 2px #fff inset}' +
    '.rbtube{display:inline-flex;flex-direction:column-reverse;width:30px;height:84px;border:2.5px solid #2a1d36aa;border-top:none;border-radius:0 0 14px 14px;overflow:hidden;padding:2px;gap:2px}.rbtube i{height:18px;border-radius:3px}' +
    '.rbq{min-width:40px;height:40px;border-radius:14px;font-weight:800;font-size:18px;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.3);color:inherit;flex:none}';
  document.head.appendChild(css);

  RB.open = function (id, sub) {
    var B = BOOKS[id]; if (!B) return; if (window.VOICE) VOICE.stop();
    var ids = B.multi || [id], cur = sub && ids.indexOf(sub) >= 0 ? sub : ids[0];
    var el = document.createElement('div'); el.className = 'rbook';
    el.innerHTML = '<div class="bk"><div class="hd"><span class="em"></span><b></b><button class="x" aria-label="Close">✕</button></div>' + (B.multi ? '<div class="tabs"></div>' : '') + '<div class="pgs"></div><div class="ft"><button class="pv">‹ Back</button><div class="dots"></div><button class="nx go">Next ›</button></div></div>';
    document.body.appendChild(el);
    var pgs = el.querySelector('.pgs'), dots = el.querySelector('.dots'), rm = window.G ? G.pushBack(function () { close(true); }) : null;
    function close(fromBack) { if (!fromBack && rm) rm(); el.remove(); }
    el.querySelector('.x').onclick = function () { close(); };
    el.addEventListener('click', function (e) { if (e.target === el) close(); });
    function render() {
      var b = BOOKS[cur]; el.querySelector('.hd .em').textContent = b.em; el.querySelector('.hd b').textContent = 'How to play · ' + b.n;
      pgs.innerHTML = b.pages.map(function (p) { return '<section class="pg"><h3>' + p.t + '</h3>' + p.b + '</section>'; }).join('');
      dots.innerHTML = b.pages.map(function () { return '<i></i>'; }).join(''); pgs.scrollLeft = 0; upd();
      if (B.multi) el.querySelector('.tabs').innerHTML = ids.map(function (k) { return '<button data-k="' + k + '" class="' + (k === cur ? 'on' : '') + '">' + BOOKS[k].em + ' ' + BOOKS[k].n + '</button>'; }).join('');
      if (B.multi) [].forEach.call(el.querySelectorAll('.tabs button'), function (t) { t.onclick = function () { cur = t.dataset.k; render(); }; });
    }
    function idx() { return Math.round(pgs.scrollLeft / Math.max(1, pgs.clientWidth)); }
    function upd() { var i = idx(), n = BOOKS[cur].pages.length; [].forEach.call(dots.children, function (d, k) { d.classList.toggle('on', k === i); }); el.querySelector('.pv').style.visibility = i ? 'visible' : 'hidden'; el.querySelector('.nx').textContent = i >= n - 1 ? 'Got it ✓' : 'Next ›'; }
    pgs.addEventListener('scroll', function () { requestAnimationFrame(upd); });
    el.querySelector('.pv').onclick = function () { pgs.scrollTo({ left: (idx() - 1) * pgs.clientWidth, behavior: 'smooth' }); };
    el.querySelector('.nx').onclick = function () { var i = idx(); if (i >= BOOKS[cur].pages.length - 1) return close(); pgs.scrollTo({ left: (i + 1) * pgs.clientWidth, behavior: 'smooth' }); };
    render(); return el;
  };
  RB.first = function (id, sub) { if (!window.G) return; var seen = G.load('rb_seen', {}), k = sub || id; if (seen[k]) return; seen[k] = 1; G.save('rb_seen', seen); setTimeout(function () { RB.open(id, sub); }, 700); };
  RB.button = function (id, parent, sub) { var b = document.createElement('button'); b.className = 'rbq'; b.setAttribute('aria-label', 'How to play'); b.textContent = '?'; b.onclick = function (e) { e.stopPropagation(); if (window.G) G.sfx('tap'); RB.open(id, typeof sub === 'function' ? sub() : sub); }; (parent || document.body).appendChild(b); return b; };
  /* a floating "?" for pages without a top bar */
  RB.float = function (id, sub) { var b = RB.button(id, document.body, sub); b.style.cssText += ';position:fixed;z-index:45;right:12px;top:calc(var(--sat,0px) + 10px);background:rgba(20,10,40,.45);color:#fff;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)'; return b; };
})();
/* RB.attach(id, sub): put "?" in the page's top bar (or float it), and open the book the first time */
(function () {
  RB.attach = function (id, sub, opts) {
    opts = opts || {};
    function go() {
      var bar = document.querySelector('header.bar'), b;
      if (bar && !opts.float) { b = RB.button(id, null, sub); var v = bar.querySelector('.vchip'); bar.insertBefore(b, v || null); }
      else { b = RB.float(id, sub); if (opts.top) b.style.top = opts.top; }
      /* level maps: sit in the map's own header, beside the stars */
      if (opts.float) setInterval(function () { var h = document.querySelector('.lvhead'), t = h && h.querySelector('.lvtot'); if (h && t && b.parentNode !== h) { h.insertBefore(b, t); b.style.position = 'static'; b.style.marginRight = '8px'; } else if (!h && b.parentNode !== document.body) { document.body.appendChild(b); b.style.position = 'fixed'; b.style.marginRight = ''; } }, 400);
      if (!opts.noFirst) RB.first(id, typeof sub === 'function' ? sub() : sub);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(go, 50); }); else setTimeout(go, 50);
  };
})();
