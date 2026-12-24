/* The Grand Gallery — data core. Each wing holds works: [title, year, museum, story, meaning, query?] */
window.ART = { wings: [], works: [] };
ART.wing = function (id, name, sub, col) { ART.wings.push({ id: id, n: name, sub: sub, col: col, list: [] }); };
ART.add = function (wing, artist, life, list) {
  var W = ART.wings.filter(function (w) { return w.id === wing; })[0];
  list.forEach(function (r) {
    var o = { id: 'p' + (ART.works.length + 1), w: wing, a: artist, l: life, t: r[0], y: r[1], m: r[2], s: r[3], i: r[4], q: r[5] || '' };
    ART.works.push(o); W.list.push(o);
  });
};
ART.wing('ren', 'Renaissance', 'Florence, Venice, Flanders · 1300–1600', '#7a4a1a');
ART.wing('bar', 'Baroque & Golden Age', 'Light out of darkness · 1600–1700', '#3a1a10');
ART.wing('enl', 'Rococo & Neoclassicism', 'Silk, reason and revolution · 1700–1820', '#4a3a5a');
ART.wing('rom', 'Romanticism', 'Storms, ruins and the sublime · 1790–1860', '#1a2a3a');
ART.wing('rea', 'Realism & the Academy', 'Truth, myth and the Pre-Raphaelites · 1840–1900', '#3a3020');
ART.wing('imp', 'Impressionism', 'Light, weather and modern life · 1860–1900', '#2a4a6a');
ART.wing('pim', 'Post-Impressionism', 'Colour as feeling · 1885–1910', '#5a3a10');
ART.wing('sym', 'Symbolism & Art Nouveau', 'Dreams, gold and the inner life · 1880–1920', '#4a3a0a');
ART.wing('mod', 'The Modern Room', 'Breaking the picture open · 1900–1945', '#1a1a2a');
ART.wing('eas', 'Japan, China & Korea', 'Ink, woodblock and the floating world', '#2a1a1a');
ART.wing('ind', 'India, Persia & the Ottomans', 'Miniatures, epics and early modern India', '#5a1a2a');
ART.wing('ame', 'The Americas', 'Wilderness, cities and new worlds', '#1a3a2a');
