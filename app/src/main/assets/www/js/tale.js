/* A narrated story over a picture that slowly moves to the detail being talked about. TALE.open(story, imageUrl) */
(function () {
  'use strict';
  var T = window.TALE = {}, au = null;
  function hush() { if (au) { au.onended = au.onerror = null; au.pause(); au = null; } if (window.VOICE) VOICE.stop(); }
  T.open = function (S, src) {
    hush(); var i = 0, open = true, mute = G.load('tourmute', 0), el = G.h('<div class="tales"><div class="tpic"><img alt=""></div><div class="tale"><div class="tb"><i></i></div><div class="th"><small></small><button class="tm" aria-label="Voice on or off"></button><button class="tx" aria-label="Close story">✕</button></div><p></p><div class="to"></div><div class="tn"><button class="btn ghost bk">Back</button><button class="btn nx">Next</button></div></div></div>'), q = function (s) { return el.querySelector(s); };
    q('small').textContent = S.n; q('img').src = src; document.body.appendChild(el); q('.tm').textContent = mute ? '🔇' : '🔊';
    var rm = G.pushBack(function () { shut(true); return true; }), P = q('p'), O = q('.to'), nx = q('.nx'), bk = q('.bk');
    function shut(b) { open = false; hush(); if (!b) rm(); el.remove(); }
    function speak() { hush(); if (mute) return; var my = i, a = au = new Audio('../audio/tour/art_' + S.id + i + '.ogg'), f = 0; function fb() { if (f || !open || my !== i) return; f = 1; VOICE.say(S.s[my][0], { gender: S.w }); } a.onerror = fb; var r = a.play(); if (r) r.catch(function (e) { if (e.name === 'NotSupportedError') fb(); }); }
    function show() { var x = S.s[i]; P.textContent = x[0]; O.style.display = 'none'; O.innerHTML = ''; nx.style.display = ''; nx.textContent = i === S.s.length - 1 ? 'Finish' : 'Next'; bk.style.visibility = i ? '' : 'hidden'; q('.tb i').style.width = (i + 1) / S.s.length * 100 + '%';
      q('img').style.transformOrigin = x[1] * 100 + '% ' + x[2] * 100 + '%'; q('img').style.transform = 'scale(' + x[3] + ')'; speak(); }
    function decide() { hush(); var A = S.ask; P.textContent = A.q; O.style.display = 'grid'; nx.style.display = 'none'; bk.style.visibility = ''; O.innerHTML = A.o.map(function (o) { return '<button>' + G.esc(o) + '</button>'; }).join('');
      G.$$('button', O).forEach(function (b, k) { b.onclick = function () { if (O.dataset.d) return; O.dataset.d = 1; b.classList.add(k === A.a ? 'right' : 'wrong'); O.children[A.a].classList.add('right'); G.sfx(k === A.a ? 'win' : 'tap'); setTimeout(function () { delete O.dataset.d; if (open) { i++; show(); } }, 1100); }; }); }
    nx.onclick = function () { G.sfx('tap'); if (i >= S.s.length - 1) { var d = G.load('arttales', {}); d[S.id] = 1; G.save('arttales', d); return shut(); } if (i === S.ask.at) return decide(); i++; show(); };
    bk.onclick = function () { G.sfx('tap'); if (O.style.display === 'grid') return show(); if (i) { i--; show(); } };
    q('.tx').onclick = function () { shut(); }; q('.tm').onclick = function () { mute = mute ? 0 : 1; G.save('tourmute', mute); this.textContent = mute ? '🔇' : '🔊'; mute ? hush() : speak(); }; show();
  };
  document.addEventListener('visibilitychange', function () { if (document.hidden) hush(); });
})();
