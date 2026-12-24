/* Builds the three guides: docs/guide/*.md -> docs/pdf/*.pdf. Guide 2 is made from files.txt plus facts read from the code.
   It stops if a code file has no explanation, or if an explanation names a file that no longer exists.
   Needs: npm i marked@12 playwright (or NODE_PATH pointing to them).  node tools/docs/build.js */
const fs = require('fs'), path = require('path'), { marked } = require('marked'), { chromium } = require('playwright');
const ROOT = path.join(__dirname, '../..'), WWW = 'app/src/main/assets/www/', rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

/* ---------- facts from the code ---------- */
function walk(d) { return fs.readdirSync(path.join(ROOT, d), { withFileTypes: true }).flatMap(e => { const p = d ? d + '/' + e.name : e.name; return e.isDirectory() ? (/^(\.git|\.gradle|build|node_modules|docs|keystore)$/.test(e.name) && p !== 'tools/docs' ? [] : walk(p)) : [p]; }); }
const CODE = walk('').filter(f => /\.(js|html|css|java|py|gradle|xml|properties|pro)$/.test(f) || f === 'tools/docs/files.txt').filter(f => !/fbconfig\.js$/.test(f));
const pages = CODE.filter(f => f.startsWith(WWW) && f.endsWith('.html'));
const usedBy = {}; pages.forEach(p => { for (const m of rd(p).matchAll(/src="([^"]+\.js)[^"]*"|href="([^"]+\.css)"/g)) { const t = path.posix.normalize(path.posix.join(path.posix.dirname(p), m[1] || m[2])); (usedBy[t] = usedBy[t] || new Set()).add(p.slice(WWW.length)); } });
function names(f) {
  if (/\.min\.js$|data\/|\.(css|xml|gradle|properties|pro|txt)$/.test(f)) return []; const s = rd(f), out = new Set();
  const re = f.endsWith('.java') ? /^\s{4,8}(?:@\w+\s+)?(?:public|private|protected|static)[\w<>\[\], .]*?\s(\w+)\s*\([^;]*\)\s*(?:throws [\w, ]+)?\{/gm : f.endsWith('.py') ? /^\s*def (\w+)/gm : /^ {0,4}(?:async )?function (\w+)|^ {0,4}((?:[A-Z]\w*|root)\.\w+) = (?:async )?(?:function|\()/gm;
  for (const m of s.matchAll(re)) out.add(m[1] || m[2]); return [...out];
}

/* ---------- explanations: written ones, plus the numbered sets ---------- */
const chapters = []; let ch, cur;
rd('tools/docs/files.txt').split('\n').forEach(l => {
  if (l.startsWith('## ')) chapters.push(ch = { t: l.slice(3), intro: '', files: [] }), cur = null;
  else if (l.startsWith('@ ')) ch.files.push(cur = { f: l.slice(2).trim(), what: '', how: '' });
  else if (l.startsWith('> ')) cur.how += l.slice(2); else if (l.trim() && !l.startsWith('#')) cur ? cur.what += (cur.what ? ' ' : '') + l : ch && (ch.intro += (ch.intro ? ' ' : '') + l);
});
const add = (t, f, what, how) => chapters.find(c => c.t === t).files.push({ f, what, how: how || '' }), first = f => (rd(f).match(/\/\*\s*([^*]+?)\s*\*\//) || [, ''])[1];
const units = [...rd(WWW + 'data/de/a1/index.js').matchAll(/^\s+\['([^']+)', \[(.+)\]\]/gm)].map(m => [m[1], m[2].replace(/'/g, '')]);
const artists = f => [...new Set([...rd(f).matchAll(/ART\.add\('\w+', '([^']+)'/g)].map(m => m[1]))];
CODE.forEach(f => { let m;
  if (m = f.match(/js\/art\/a(\d+)\.js$/)) add('The Grand Gallery', f, m[1] === '0' ? 'Starts the museum list: the names and short texts of the wings, and the `ART.add` helper the other files use.' : 'Paintings by ' + artists(f).length + ' artists, with titles, dates, places and short notes. Among them: ' + artists(f).slice(0, 6).join(', ') + '.');
  else if (m = f.match(/js\/cases\/c(\d)\.js$/)) add('Mysteries', f, first(f) + ' Hand-written cases for Case Files.', m[1] === '1' ? 'A case is data: documents, suspects, reasons, hints and an ending. A line that starts with `*` is the proof.' : '');
  else if (m = f.match(/js\/mf\/([mx])(\d)\.js$/)) add('Mysteries', f, first(f) + (/[.)]$/.test(first(f)) ? '' : '.') + ' Twenty ' + (m[1] === 'm' ? 'detective' : 'strange') + ' cases.', m[2] === '1' ? 'Each case lists its scene, clues, people with statements, contradictions, hints and the solution.' : '');
  else if (m = f.match(/data\/de\/a1\/u(\d+)(?:l(\d))?\.js$/)) { const u = units[m[1] - 1]; add('German Together', f, 'Unit ' + m[1] + ', “' + u[0] + '”: ' + (m[2] ? 'lesson ' + m[2] + ', ' + u[1].split(/, (?=[A-Z]|der|I |He)/)[m[2] - 1] : u[1]) + '.', m[1] + (m[2] || '') === '11' ? 'A lesson is a list of steps such as teach, pick, build, type, say and live, plus a second set of questions for a repeat.' : ''); }
  else if (m = f.match(/tools\/de\/u(\d+)\.js$/)) add('Tools for the maker of the app', f, 'Short notes for unit ' + m[1] + ', “' + units[m[1] - 1][0] + '”. `make_lessons.js` turns them into the lesson file.');
});
const have = new Set(chapters.flatMap(c => c.files.map(x => x.f))), miss = CODE.filter(f => !have.has(f)), gone = [...have].filter(f => !fs.existsSync(path.join(ROOT, f)));
if (miss.length || gone.length) { console.error('Not explained:', miss, '\nNo longer there:', gone); process.exit(1); }
const nat = (a, b) => a.f.localeCompare(b.f, 'en', { numeric: true }); chapters.forEach(c => { const own = c.files.filter(x => !/(a\d+|c\d|[mx]\d|u\d+(l\d)?)\.js$/.test(x.f)), sets = c.files.filter(x => !own.includes(x)).sort(nat); c.files = own.concat(sets); });
const lines = f => rd(f).split('\n').length, short = f => f.replace(WWW, 'www/').replace('app/src/main/java/com/sixseven/app/', 'java/').replace('app/src/main/res/', 'res/');
const total = CODE.filter(f => !/\.min\.js$/.test(f)).reduce((a, f) => a + lines(f), 0);
let g2 = `# Every code file explained\n\nGuide 2 of 3. This is a reference book: look up a file, read what it does, and see how it works. It covers all ${CODE.length} code files, about ${total.toLocaleString('en')} lines without the libraries.\n\n## How to read this guide\n\nEach entry shows the path, the number of lines, which pages load the file, what it is for and, where it helps, how it works. The names at the end are the main functions, collected from the code automatically. Use your editor's search to jump to one.\n\n\`www/\` is short for \`${WWW}\`, \`java/\` for the Java folder and \`res/\` for Android resources.\n\n**A good order for beginners:** \`js/core.js\`, \`js/games.js\`, \`js/look.js\`, then one small game (\`js/quick/park.js\` with \`js/quick/rules.js\`), then \`js/learn/memory.js\`. After that, open whatever interests you.\n\n**Some lines are very long.** The code was written to be small, so several steps can sit on one line. An editor's "format document" command makes them easy to read.\n`;
chapters.forEach(c => { g2 += `\n## ${c.t}\n\n${c.intro}\n`; c.files.forEach(x => {
  const n = names(x.f), u = usedBy[x.f] ? [...usedBy[x.f]] : [], load = u.length > 6 ? `loaded by ${u.length} pages` : u.length ? 'loaded by ' + u.join(', ') : '';
  g2 += `\n#### ${short(x.f)}\n\n*${lines(x.f).toLocaleString('en')} lines${load ? ' · ' + load : ''}*\n\n${x.what}\n${x.how ? '\n**How it works.** ' + x.how + '\n' : ''}${n.length ? '\n<sub>Main functions: ' + n.slice(0, 36).map(k => '`' + k + '`').join(', ') + (n.length > 36 ? ` and ${n.length - 36} more` : '') + '</sub>\n' : ''}`; }); });
fs.writeFileSync(path.join(ROOT, 'docs/guide/2-every-code-file.md'), g2);

/* ---------- Markdown -> PDF ---------- */
const b64 = f => fs.readFileSync(path.join(ROOT, f)).toString('base64'), FONT = WWW + 'fonts/', face = fs.readdirSync(path.join(ROOT, FONT)).filter(f => /fredoka|figtree/i.test(f) && /woff2$/.test(f)).map(f => `@font-face{font-family:${/fredoka/i.test(f) ? 'Fredoka' : 'Figtree'};font-weight:${(f.match(/[-_](\d{3})[-_.]/) || [, '300 800'])[1]};src:url(data:font/woff2;base64,${b64(FONT + f)})}`).join('');
const BOOK = [['1-how-it-works', 'How Kizuna Play works', 'The whole app from above: parts, gifts, privacy, updates, and how to build and change it.', 'docs/flower.jpg'], ['2-every-code-file', 'Every code file explained', 'A reference book. What each file does, how it works, and its main functions.', 'docs/stars.jpg'], ['3-the-logic', 'The logic behind it', 'Battles, fair levels, solvers, pronunciation, learning models and 22,000 petals.', 'docs/sea.jpg']];
const slug = s => s.toLowerCase().replace(/[^\w]+/g, '-');
function html([file, title, sub, img], n) {
  const r = new marked.Renderer(), toc = [];
  r.heading = (t, d, raw) => { if (d === 2) toc.push([t, slug(raw)]); return `<h${d} id="${slug(raw)}">${t}</h${d}>`; };
  r.code = (c, lang) => lang === 'flow' ? '<div class="flow">' + c.split('\n').map(l => '<div>' + l.split(' -> ').map(x => '<b>' + esc(x.trim()) + '</b>').join('<i>→</i>') + '</div>').join('') + '</div>' : '<pre><code>' + esc(c) + '</code></pre>';
  let h = marked.parse(rd('docs/guide/' + file + '.md').replace(/^# .+\n/, ''), { renderer: r });
  h = h.replace(/(<h4[\s\S]*?)(?=<h4|<h2|$)/g, '<section class="f">$1</section>').replace(/<\/h4>\s*<p><em>([\s\S]*?)<\/em><\/p>/g, '</h4><div class="m">$1</div>').replace(/<p><sub>([\s\S]*?)<\/sub><\/p>/g, '<div class="fn">$1</div>');
  return `<!doctype html><html lang="en"><meta charset="utf-8"><title>${title}</title><style>${face}${rd('tools/docs/style.css')}</style><div class="cover"><img src="data:image/jpeg;base64,${b64(img)}"><div class="sh"></div><div class="in"><div class="k">Kizuna Play · Guide ${n + 1} of 3</div><h1>${title}</h1><p>${sub}</p><div class="k">By Dhruv</div></div></div><nav class="toc"><h2>In this guide</h2>${toc.map(t => `<a href="#${t[1]}"><span>${t[0]}</span></a>`).join('')}</nav><main>${h}</main></html>`;
}
(async () => {
  fs.mkdirSync(path.join(ROOT, 'docs/pdf'), { recursive: true }); const b = await chromium.launch();
  await Promise.all(BOOK.map(async (k, i) => { const p = await b.newPage(); await p.setContent(html(k, i), { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready);
    await p.pdf({ path: path.join(ROOT, 'docs/pdf', k[0] + '.pdf'), preferCSSPageSize: true, printBackground: true, outline: true, tagged: true, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: `<div style="font:8px sans-serif;color:#6d6483;width:100%;padding:0 16mm;display:flex;justify-content:space-between"><span>${k[1]}</span><span class="pageNumber"></span></div>` }); }));
  await b.close(); console.log(CODE.length, 'code files explained,', total, 'lines');
})();
