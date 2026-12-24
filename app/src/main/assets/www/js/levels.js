/* LV: the shared level map + level sheets for the 67Games arcade.
   A winding path of 20 levels per world, 1000 levels in all, with stars, worlds and a line of lore each. */
(function () {
  var LV = window.LV = {};
  var css = document.createElement('style');
  css.textContent =
    '.lvmap{position:fixed;inset:0;z-index:40;display:flex;flex-direction:column;background:#120a22;transition:opacity .25s}' +
    '.lvmap.off{opacity:0;pointer-events:none}' +
    '.lvart{position:absolute;inset:0;width:100%;height:100%;opacity:.38;pointer-events:none}.lvhead,.lvworld,.lvscroll,.lvfoot{position:relative;z-index:1}' +
    '.lvhead{padding:calc(var(--sat,0px) + 10px) 14px 8px;display:flex;align-items:center;gap:10px;position:relative;z-index:2}' +
    '.lvhead h2{margin:0;font:700 21px Fredoka,sans-serif;color:#fff;flex:1;text-shadow:0 2px 10px rgba(0,0,0,.35)}' +
    '.lvhead .ib{width:42px;height:42px;border-radius:14px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.1);color:#fff;font-size:20px}' +
    '.lvtot{font:600 14px Fredoka;color:#ffe27a;background:rgba(0,0,0,.25);padding:6px 10px;border-radius:12px}' +
    '.lvworld{text-align:center;padding:8px 18px 14px;position:relative;z-index:2;background:linear-gradient(rgba(18,10,34,.82) 70%,rgba(18,10,34,0));text-shadow:0 1px 6px #000}' +
    '.lvworld b{display:block;font:700 18px "Young Serif",serif;color:#fff;letter-spacing:.3px}' +
    '.lvworld i{display:block;font:400 13.5px/1.35 Figtree;color:rgba(255,255,255,.78);margin-top:3px;font-style:normal}' +
    '.lvscroll{flex:1;overflow-y:auto;overflow-x:hidden;position:relative;-webkit-overflow-scrolling:touch}' +
    '.lvpath{position:relative;margin:0 auto;max-width:440px}' +
    '.lvpath svg{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}' +
    '.lvn{position:absolute;width:62px;height:62px;margin:-31px 0 0 -31px;border-radius:50%;border:0;font:700 20px Fredoka;color:#fff;' +
    'background:radial-gradient(circle at 35% 30%,#fff8 0,#fff0 38%),linear-gradient(160deg,var(--a),var(--b));box-shadow:0 6px 0 rgba(0,0,0,.28),0 10px 24px rgba(0,0,0,.35),inset 0 -4px 8px rgba(0,0,0,.18);transition:transform .15s}' +
    '.lvn:active{transform:scale(.92)}' +
    '.lvn.lock{background:linear-gradient(160deg,#5b5470,#3a344c);color:rgba(255,255,255,.45);box-shadow:0 5px 0 rgba(0,0,0,.3)}' +
    '.lvn.cur{animation:lvp 1.4s ease-in-out infinite;box-shadow:0 6px 0 rgba(0,0,0,.28),0 0 0 6px rgba(255,255,255,.25),0 0 30px var(--a)}' +
    '@keyframes lvp{50%{transform:scale(1.09)}}' +
    '.lvn .s{position:absolute;left:50%;bottom:-17px;transform:translateX(-50%);font-size:13px;letter-spacing:-1px;white-space:nowrap;text-shadow:0 1px 3px #000}' +
    '.lvn.boss{width:76px;height:76px;margin:-38px 0 0 -38px;font-size:22px}' +
    '.lvdeco{position:absolute;font-size:30px;opacity:.85;pointer-events:none;filter:drop-shadow(0 4px 6px rgba(0,0,0,.3))}' +
    '.lvfoot{display:flex;gap:8px;padding:8px 12px calc(var(--sab,0px) + 12px);position:relative;z-index:2}' +
    '.lvfoot .btn{flex:1;min-height:48px}' +
    '.lvsheet{position:fixed;inset:0;z-index:60;display:flex;align-items:flex-end;justify-content:center;background:rgba(8,4,18,.55);animation:lvf .2s}' +
    '@keyframes lvf{from{opacity:0}}' +
    '.lvsheet .bx{width:100%;max-width:460px;background:linear-gradient(180deg,#2a1c4a,#1a1030);border-radius:28px 28px 0 0;padding:22px 20px calc(var(--sab,0px) + 20px);color:#fff;text-align:center;animation:lvu .32s cubic-bezier(.2,1.3,.4,1);border:1px solid rgba(255,255,255,.12);border-bottom:0}' +
    '@keyframes lvu{from{transform:translateY(60%)}}' +
    '.lvsheet h3{margin:0 0 4px;font:700 26px Fredoka}' +
    '.lvsheet .big{font-size:44px;letter-spacing:4px;margin:6px 0}' +
    '.lvsheet .big .o{opacity:.25;filter:grayscale(1)}' +
    '.lvsheet p{margin:6px 0 14px;color:rgba(255,255,255,.8);font:400 15px/1.4 Figtree}' +
    '.lvsheet .goals{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:10px 0 16px}' +
    '.lvsheet .goal{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12);border-radius:16px;padding:10px 14px;font:600 16px Fredoka;min-width:74px}' +
    '.lvsheet .goal span{display:block;font-size:30px;line-height:1.2}' +
    '.lvsheet .btns{display:flex;flex-direction:column;gap:9px}' +
    '.lvsheet .btn{min-height:54px;font-size:17px}' +
    '.lvsheet .lore{font:italic 400 14.5px/1.45 "Playfair Display",serif;color:#f3e6ff;background:rgba(255,255,255,.06);border-radius:16px;padding:12px 14px;margin:6px 0 14px;text-align:left}';
  document.head.appendChild(css);

  LV.data = function (id) { return G.load(id, { lv: 1, st: {} }); };
  LV.record = function (id, L, stars) {
    var d = LV.data(id); d.st[L] = Math.max(d.st[L] || 0, stars); if (stars > 0 && L + 1 > d.lv) d.lv = L + 1; G.save(id, d); return d;
  };
  LV.totalStars = function (id) { var d = LV.data(id), n = 0; for (var k in d.st) n += d.st[k]; return n; };
  LV.starStr = function (n, max) { var s = ''; for (var i = 0; i < (max || 3); i++) s += i < n ? '⭐' : '<span class="o">⭐</span>'; return s; };

  LV.sheet = function (html, btns, opts) {
    opts = opts || {};
    var m = G.h('<div class="lvsheet"><div class="bx">' + html + '<div class="btns"></div></div></div>');
    var bx = m.querySelector('.btns');
    var rm = G.pushBack(function () { close(); if (opts.onBack) opts.onBack(); });
    function close() { rm(); m.remove(); }
    btns.forEach(function (b) {
      var e = G.h('<button class="btn ' + (b.c || 'ghost') + ' wide">' + b.t + '</button>');
      e.onclick = function () { G.sfx('tap'); close(); b.f && b.f(); };
      bx.appendChild(e);
    });
    if (opts.dismiss) m.addEventListener('click', function (e) { if (e.target === m) { close(); opts.onBack && opts.onBack(); } });
    document.body.appendChild(m); m.close = close; return m;
  };

  /* o: {id, title, max, per, worlds:[{n, lore, a, b, bg, deco:[..]}], onPlay(L), onBack, boss(L)} */
  LV.map = function (o) {
    var per = o.per || 20, max = o.max || 1000, el = G.h('<div class="lvmap off"></div>'), page = 0;
    document.body.appendChild(el);
    var art = null; if (window.NAMEBG) NAMEBG.paint({ sugar: 'plum', lantern: 'rhone', blocks: 'wave' }[o.id] || 'starry', NAMEBG.of(G.C), { w: Math.min(innerWidth, 900) * 2, h: innerHeight * 2, line: 17 }).then(function (c) { art = c; c.className = 'lvart'; el.insertBefore(c, el.firstChild); });
    function world(p) { return o.worlds[p % o.worlds.length]; }
    function render() {
      var d = LV.data(o.id), w = world(page), from = page * per + 1, to = Math.min(max, from + per - 1);
      el.style.background = w.bg || ('linear-gradient(180deg,' + w.a + ',' + w.b + ')');
      var vw = Math.min(innerWidth, 440), rowH = 96, H = (to - from + 1) * rowH + 140, pts = [];
      for (var L = from; L <= to; L++) {
        var i = L - from, y = H - 80 - i * rowH, x = vw / 2 + Math.sin(i * 0.9 + page) * (vw * 0.3);
        pts.push([x, y, L]);
      }
      var path = 'M' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' L');
      var html = '<div class="lvhead"><button class="ib" id="lvb">←</button><h2>' + G.esc(o.title) + '</h2><span class="lvtot">⭐ ' + LV.totalStars(o.id) + '</span></div>' +
        '<div class="lvworld" id="lvj" role="button" aria-label="Go to a level"><b>' + G.esc((page + 1) + '. ' + w.n) + ' <small style="font:600 13px Figtree;white-space:nowrap">· Go to level ▾</small></b><i>' + G.esc(w.lore || '') + '</i></div>' +
        '<div class="lvscroll"><div class="lvpath" style="height:' + H + 'px"><svg viewBox="0 0 ' + vw + ' ' + H + '" preserveAspectRatio="none"><path d="' + path + '" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 22"/></svg>';
      var deco = w.deco || [];
      for (var k = 0; k < 7 && deco.length; k++) {
        var dy = 60 + k * (H - 120) / 7, dx = (k % 2 ? vw * 0.1 : vw * 0.86) + Math.sin(k * 3.1) * 14;
        html += '<span class="lvdeco" style="left:' + dx + 'px;top:' + dy + 'px">' + deco[k % deco.length] + '</span>';
      }
      pts.forEach(function (p) {
        var L = p[2], st = d.st[L] || 0, boss = o.boss ? o.boss(L) : (L % per === 0);
        html += '<button class="lvn' + (L === d.lv ? ' cur' : '') + (boss ? ' boss' : '') + '" data-l="' + L + '" style="left:' + p[0] + 'px;top:' + p[1] + 'px;--a:' + (w.a2 || '#ffb36b') + ';--b:' + (w.b2 || '#d1456f') + '">' + (boss ? '👑' : L) +
          (st ? '<span class="s">' + '⭐'.repeat(st) + '</span>' : '') + '</button>';
      });
      html += '</div></div><div class="lvfoot"><button class="btn ghost" id="lvp">◀ World</button><button class="btn mint" id="lvc">Play ' + Math.min(d.lv, max) + '</button><button class="btn ghost" id="lvx">World ▶</button></div>';
      el.innerHTML = html; if (art) el.insertBefore(art, el.firstChild);
      el.querySelector('#lvb').onclick = function () { G.sfx('tap'); if (o.onBack) o.onBack(); else G.backOrHome(G.pageHome); };
      el.querySelector('#lvj').onclick = function () {
        G.sfx('tap'); var s = LV.sheet('<h3>Go to level</h3><p>Every level is open. Pick any from 1 to ' + max + '.</p><input class="in" id="lvi" type="number" inputmode="numeric" min="1" max="' + max + '" placeholder="Level number" style="text-align:center;font-size:20px;margin-bottom:14px">',
          [{ t: 'Show it on the map', c: 'mint', f: function () { var L = Math.round(+inp.value); if (!(L >= 1 && L <= max)) { G.toast('Type a number from 1 to ' + max); return; } page = Math.floor((L - 1) / per); render(); setTimeout(function () { var b = el.querySelector('.lvn[data-l="' + L + '"]'), sc = el.querySelector('.lvscroll'); sc.scrollTop = b.offsetTop - sc.clientHeight / 2; b.classList.add('cur'); }, 30); } }], { dismiss: true }), inp = s.querySelector('#lvi');
      };
      el.querySelector('#lvp').onclick = function () { if (page > 0) { page--; G.sfx('flip'); render(); } };
      el.querySelector('#lvx').onclick = function () { if ((page + 1) * per < max) { page++; G.sfx('flip'); render(); } else G.toast('That was the last world'); };
      el.querySelector('#lvc').onclick = function () { play(Math.min(LV.data(o.id).lv, max)); };
      el.querySelectorAll('.lvn').forEach(function (b) {
        b.onclick = function () { var L = +b.dataset.l; play(L); };
      });
      var cur = el.querySelector('.lvn.cur'), sc = el.querySelector('.lvscroll');
      setTimeout(function () { if (cur) sc.scrollTop = cur.offsetTop - sc.clientHeight / 2; else sc.scrollTop = sc.scrollHeight; }, 0);
    }
    function play(L) { G.sfx('tap'); api.hide(); o.onPlay(L); }
    var api = {
      el: el,
      show: function (L) {
        var d = LV.data(o.id); page = Math.floor(((L || Math.min(d.lv, max)) - 1) / per);
        render(); el.classList.remove('off'); api.open = true;
      },
      hide: function () { el.classList.add('off'); api.open = false; },
      world: function (L) { return world(Math.floor((L - 1) / per)); },
      worldIndex: function (L) { return Math.floor((L - 1) / per); }
    };
    return api;
  };
})();
