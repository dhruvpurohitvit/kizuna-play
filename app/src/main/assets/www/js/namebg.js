/* NAMEBG: famous paintings drawn only from one name, as a still picture.
   Used behind the menus and for the picture people save or share. Everything is drawn on the phone. */
(function () {
  'use strict';
  var N = window.NAMEBG = {}, imgs = {};
  N.ART = {
    starry: ['p256', 0.5, 'The Starry Night', 'Vincent van Gogh', 1.25], wave: ['p376', 0.26, 'The Great Wave', 'Katsushika Hokusai', 0.85],
    fog: ['p142', 0.5, 'Wanderer above the Sea of Fog', 'Caspar David Friedrich', 1], cafe: ['p258', 0.45, 'Café Terrace at Night', 'Vincent van Gogh', 1.1],
    kiss: ['p297', 0.5, 'The Kiss', 'Gustav Klimt', 1], irises: ['p265', 0.55, 'Irises', 'Vincent van Gogh', 1.05], rhone: ['p289', 0.45, 'Starry Night Over the Rhône', 'Vincent van Gogh', 1.35],
    mona: ['wmona', 0.5, 'Mona Lisa', 'Leonardo da Vinci', 1.2], pearl: ['wpearl', 0.55, 'Girl with a Pearl Earring', 'Johannes Vermeer', 1.1], plum: ['p383', 0.5, 'Plum Park in Kameido', 'Utagawa Hiroshige', 1]
  };
  var EMO = /[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu;
  N.clean = function (n) { n = String(n || '').replace(EMO, '').replace(/\s+/g, ' ').trim(); if (n.length > 14 && n.indexOf(' ') > 1) n = n.split(' ')[0]; return /[\p{L}\p{N}]/u.test(n) ? n.slice(0, 22) : ''; };
  /* the name on the paintings: theirs, else the sender's, else the app's */
  N.of = function (c) { c = c || G.C || {}; var t = c.to || {}, f = c.from || {}; return N.clean(t.nick) || N.clean(t.name) || N.clean(f.name) || 'Kizuna'; };
  N.root = /\/(games|adv|learn)\//.test(location.pathname) ? '../' : '';
  function img(id) { return imgs[id] || (imgs[id] = new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { delete imgs[id]; no(); }; i.src = N.root + 'art/' + id + '.jpg'; })); }
  /* paint one picture. o: {w, h, line (px), under} */
  N.paint = function (key, name, o) {
    var A = N.ART[key] || N.ART.starry; name = N.clean(name) || 'Kizuna';
    return Promise.all([img(A[0]), document.fonts && document.fonts.load ? Promise.all(['700 20px Fredoka', '700 20px "Playfair Display"', '700 20px "Dancing Script"'].map(function (f) { return document.fonts.load(f, name).catch(function () { }); })) : 0]).then(function (r) {
      var im = r[0], W = o.w, H = o.h, L = o.line || 9, cv = document.createElement('canvas'), x = cv.getContext('2d'), m = document.createElement('canvas'), y = m.getContext('2d');
      cv.width = m.width = W; cv.height = m.height = H;
      var s = Math.max(W / im.width, H / im.height) * 1.02, dw = im.width * s, dh = im.height * s, dx = Math.max(W - dw, Math.min(0, W / 2 - dw * A[1])), dy = (H - dh) / 2;
      var F = ['700 ' + L * 1.12 + 'px Fredoka,sans-serif', '700 ' + L * 1.12 + 'px "Playfair Display",serif', '700 ' + L * 1.22 + 'px "Dancing Script",cursive'];
      y.fillStyle = '#fff'; y.textBaseline = 'middle';
      for (var i = 0; i * L < H + L; i++) { y.font = F[i % 3]; var tw = Math.max(4, y.measureText(name + ' ').width), px = -((i * 0.618) % 1) * tw; for (; px < W; px += tw) y.fillText(name, px, (i + 0.5) * L); }
      y.globalCompositeOperation = 'source-in'; y.drawImage(im, dx, dy, dw, dh);
      x.fillStyle = '#05040b'; x.fillRect(0, 0, W, H); x.globalAlpha = o.under == null ? 0.42 : o.under; x.drawImage(im, dx, dy, dw, dh); x.globalAlpha = 1; x.drawImage(m, 0, 0);
      x.globalCompositeOperation = 'lighter'; x.globalAlpha = Math.max(0, 0.45 * A[4] - 0.1); x.drawImage(m, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
      return cv;
    });
  };
  /* put it behind the page; changing key cross-fades */
  var box = null, cur = '';
  N.set = function (key, name, dim) {
    if (!box) { box = document.createElement('div'); box.className = 'namebg'; box.setAttribute('aria-hidden', 'true'); document.body.insertBefore(box, document.body.firstChild); document.body.classList.add('hasbg'); }
    var id = key + '|' + name; box.style.setProperty('--dim', dim == null ? 0.62 : dim); if (id === cur) return; cur = id;
    var q = Math.min(2, window.devicePixelRatio || 1);
    N.paint(key, name, { w: Math.round(innerWidth * q), h: Math.round(Math.max(innerHeight, 560) * q), line: 8.5 * q }).then(function (cv) {
      if (cur !== id) return; var old = box.querySelectorAll('canvas'); box.appendChild(cv); requestAnimationFrame(function () { requestAnimationFrame(function () { cv.className = 'on'; }); });
      setTimeout(function () { old.forEach(function (o) { o.width = 1; o.remove(); }); }, 700);
    }).catch(function () { });
  };
  /* tall story picture, 1080 x 1920 */
  N.story = function (key, name) {
    return N.paint(key, name, { w: 1080, h: 1920, line: 17, under: 0.4 }).then(function (cv) {
      var x = cv.getContext('2d'), g = x.createLinearGradient(0, 1420, 0, 1920), A = N.ART[key]; g.addColorStop(0, 'rgba(5,4,11,0)'); g.addColorStop(1, 'rgba(5,4,11,.92)'); x.fillStyle = g; x.fillRect(0, 1420, 1080, 500);
      x.textAlign = 'center'; x.fillStyle = '#fff'; var fs = 120; do { x.font = '500 ' + fs + 'px "Playfair Display",serif'; fs -= 6; } while (x.measureText(name).width > 940 && fs > 40); x.fillText(name, 540, 1720);
      x.font = '500 34px Figtree,sans-serif'; x.globalAlpha = 0.85; x.fillText(A[2] + ', painted in one name', 540, 1785); x.globalAlpha = 1; return cv;
    });
  };
  N.share = function (key, name) {
    G.toast('Painting your picture…'); return N.story(key, name).then(function (cv) {
      return N.save(cv, 'painted-in-your-name-' + key);
    });
  };
  /* save or share any picture */
  N.save = function (cv, file) {
      var url = cv.toDataURL('image/jpeg', 0.92), n = window.G67;
      if (n && n.saveImage) { cv = cv.toDataURL('image/png'); var ok = false; try { ok = n.saveImage(cv.split(',')[1], file); } catch (e) { } G.toast(ok ? 'Saved to your Photos (Pictures › Kizuna Play) ✓' : 'Could not save the picture.'); return; }
      fetch(url).then(function (r) { return r.blob(); }).then(function (b) {
        var f = new File([b], file + '.jpg', { type: 'image/jpeg' });
        if (navigator.canShare && navigator.canShare({ files: [f] })) return navigator.share({ files: [f] }).catch(function () { });
        var a = document.createElement('a'); a.href = url; a.download = file + '.jpg'; document.body.appendChild(a); a.click(); a.remove(); G.toast('Saved ✓');
      });
  };
})();
