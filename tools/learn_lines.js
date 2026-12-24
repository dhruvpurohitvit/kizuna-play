/* Lists every line the learning apps speak: {id, who, lang, text}. Usage: node tools/learn_lines.js de > lines.json */
const fs = require('fs'), path = require('path'), vm = require('vm'), R = path.join(__dirname, '../app/src/main/assets/www'), course = process.argv[2] || 'de';
const c = { window: null, console, Math, String, Date, setTimeout, G: { esc: s => s, load() { }, save() { } } }; c.window = c; vm.createContext(c);
if (course === 'tour') { c.window = c; vm.runInContext(fs.readFileSync(R + '/data/tours.js', 'utf8'), c); const o = []; Object.entries(c.TOURS).forEach(([k, t]) => t.s.forEach((x, i) => o.push({ id: k + i, who: t.w === 'm' ? 'theo' : 'clara', voice: t.w, lang: 'en', text: x }))); vm.runInContext(fs.readFileSync(R + '/data/arttales.js', 'utf8'), c); c.ARTTALES.forEach(t => t.s.forEach((x, i) => o.push({ id: 'art_' + t.id + i, who: t.w === 'm' ? 'theo' : 'clara', voice: t.w, lang: 'en', text: x[0] }))); process.stdout.write(JSON.stringify(o)); return; }
const run = f => vm.runInContext(fs.readFileSync(f, 'utf8'), c, { filename: f });
run(R + '/js/learn/core.js'); run(R + '/js/learn/exam.js'); vm.runInContext('LEARN._k = {}', c); run(R + '/js/learn/exam2.js');
(function walk(d) { fs.readdirSync(d).sort().forEach(f => { const p = path.join(d, f); fs.statSync(p).isDirectory() ? walk(p) : /\.js$/.test(f) && run(p); }); })(R + '/data/' + course);
const L = c.LEARN, out = {}, add = (w, l, t) => { const id = L.clip(w, l, t); if (out[id] && out[id].text !== t) throw Error('clash ' + t); out[id] = { id, who: w, voice: L.voice(w), lang: l, text: t }; };
Object.values(L.data).forEach(d => {
  if (d.p2) { c.EXAM.said(d).forEach(t => add('brandt', 'de', t)); return; } if (d.skill === 'lesen' || d.form) return;
  if (d.parts) { c.EXAM.lines(d).forEach(x => add(...x)); return; } if (!d.steps) return;
  if (d.hook) add('weiss', 'de', d.hook.de);
  d.words.forEach(w => add('lina', 'de', w[0]));
  d.steps.concat(d.alt).forEach(s => {
    const card = (f) => f && add('lina', 'de', f);
    if (s.lines && s.t !== 'tags') s.lines.forEach(l => add(l.w, 'de', l.de));
    if (s.say) s.say.forEach(t => add(s.by, 'en', t)); if (s.board) s.board.forEach(b => add(s.by, 'de', b.de.replace(/\*/g, '')));
    if (s.play && s.t !== 'keypad') add(s.w || 'lina', 'de', s.play); if (s.full) card(s.full); if (s.t === 'say') { if (/\bLeo\b/.test(s.de)) { add('mia', 'de', s.de.replace('Leo', 'Lily')); } add(s.w || 'jonas', 'de', s.de); card(s.de); } if (s.t === 'type') card(s.ans[0]); if (s.card) card(s.card.f);
    if (s.t === 'live') Object.values(s.nodes).forEach(n => { add(s.who, 'de', n.de); (n.want || []).concat(n.trap || []).forEach(x => { if (x.de) add(s.who, 'de', x.de); }); if (n.model) card(n.model); });
    if (s.t === 'live') add(s.who, 'de', s.lost || 'Wie bitte?');
    if (s.t === 'dial') s.people.forEach(p => add(s.w || 'lina', 'de', p[0] + ' ' + s.stem + p[1] + (s.rest ? ' ' + s.rest : '')));
    if (s.t === 'fix') add(s.w || 'lina', 'de', s.full);
    if (s.t === 'keypad') { add(s.w || 'lina', 'de', s.play); }
    if (s.t === 'tags') s.lines.forEach(l => add(l.w, 'de', l.de));
    if (s.parts) s.parts.forEach(p => { if (p.hear) add(s.other, 'de', p.hear); card(p.model); });
  });
});
process.stdout.write(JSON.stringify(Object.values(out), null, 1));
