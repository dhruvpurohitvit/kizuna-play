/* Guesses the feeling of a written entry on the phone. Starts from a small word list and learns from every correction the writer makes.
   It only fills in a suggestion; the writer always decides. */
window.FEEL = (function () {
  var W = {
    joy: 'happy glad fun laugh laughed laughing smile smiled excited great amazing won win celebrate party birthday best good awesome yay enjoyed proud delicious holiday finally passed',
    love: 'love loved miss missed hug hugged kiss family mom dad mum friend friends together sweet heart grateful thankful thanks kind caring cute dear brother sister partner',
    wonder: 'wonder idea ideas curious dream dreamt dreamed imagine learn learned learnt discover new stars sky space why how maybe someday future create read book inspired plan',
    calm: 'calm quiet peace peaceful slow walk walked tea rain relaxed rested breathe breath okay fine garden nature sunday nap soft easy still music bath',
    tired: 'tired exhausted sleepy sleep slept drained busy bored boring headache sick ill long deadline work overtime cold weak nothing late lazy',
    sad: 'sad cry cried crying lonely alone lost hurt hurts miss gone goodbye empty disappointed sorry failed fail regret broken died death unhappy down hopeless',
    storm: 'angry anger mad furious annoyed annoying hate hated stress stressed anxious anxiety worried worry scared afraid fear panic fight fought argued argument unfair pressure nervous frustrated shouting'
  }, base = {}; Object.keys(W).forEach(function (m) { W[m].split(' ').forEach(function (w) { (base[w] = base[w] || {})[m] = 1; }); });
  var NO = { not: 1, never: 1, no: 1, "don't": 1, "didn't": 1, "isn't": 1, "wasn't": 1, "can't": 1, without: 1 }, OPP = { joy: 'sad', calm: 'storm', love: 'sad', sad: 'calm', storm: 'calm', tired: 'calm' };
  function words(t) { return (t.toLowerCase().replace(/[’]/g, "'").match(/[\p{L}\p{M}']+/gu) || []); }
  /* → {id, p}: p is how sure it is, 0 to 1 */
  function guess(t, mem) { var s = {}, w = words(t), tot = 0; w.forEach(function (x, i) { var neg = NO[w[i - 1]] || NO[w[i - 2]], add = function (m, v) { if (neg && OPP[m]) { m = OPP[m]; v *= 0.7; } s[m] = (s[m] || 0) + v; tot += v; }; if (base[x]) Object.keys(base[x]).forEach(function (m) { add(m, 1); }); var L = mem && mem[x]; if (L) { var n = 0; Object.keys(L).forEach(function (m) { n += L[m]; }); Object.keys(L).forEach(function (m) { var v = (L[m] / n) * Math.min(1.6, n * 0.5) - 0.2; if (v > 0) { s[m] = (s[m] || 0) + v; tot += v; } }); } }); var b = null; Object.keys(s).forEach(function (m) { if (!b || s[m] > s[b]) b = m; }); return b ? { id: b, p: s[b] / (tot + 0.6) } : { id: null, p: 0 }; }
  /* remember which words went with the feeling that was chosen */
  function learn(t, m, mem) { var seen = {}; words(t).forEach(function (x) { if (x.length < 4 || seen[x]) return; seen[x] = 1; var L = mem[x] = mem[x] || {}; L[m] = (L[m] || 0) + 1; }); var k = Object.keys(mem); if (k.length > 1500) k.slice(0, 300).forEach(function (x) { delete mem[x]; }); return mem; }
  return { guess: guess, learn: learn };
})();
if (typeof module !== 'undefined') module.exports = window.FEEL;
