/* 67Games cloud: sign-in, end-to-end encrypted gift settings, signed game packs, and the quiet updater.
   Firebase sees only scrambled bytes: every gift is locked with its own password before it leaves the phone. */
(function () {
  var FB = window.FB_CONFIG || { key: '', project: '' }; /* set in js/fbconfig.js (not in git) */
  var DB = 'https://firestore.googleapis.com/v1/projects/' + FB.project + '/databases/(default)/documents/';
  var AUTH = 'https://identitytoolkit.googleapis.com/v1/accounts:';
  var C = window.CLOUD = {};
  var enc = new TextEncoder(), dec = new TextDecoder();
  var subtle = window.crypto && crypto.subtle;

  /* ---------- bytes ---------- */
  function b64(u8) { var s = '', i, n = 0x8000; for (i = 0; i < u8.length; i += n) s += String.fromCharCode.apply(null, u8.subarray(i, i + n)); return btoa(s); }
  function unb64(s) { var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function hex(u8) { return Array.prototype.map.call(u8, function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }
  C.b64 = b64; C.unb64 = unb64;
  C.rand = function (n, abc) { abc = abc || 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; var r = crypto.getRandomValues(new Uint8Array(n)), s = ''; for (var i = 0; i < n; i++) s += abc[r[i] % abc.length]; return s; };
  C.sha256 = function (u8) { return subtle.digest('SHA-256', u8).then(function (h) { return hex(new Uint8Array(h)); }); };

  function pbkdf2(secret, salt, iters, bits) {
    return subtle.importKey('raw', enc.encode(secret), 'PBKDF2', false, ['deriveBits']).then(function (k) {
      return subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(salt), iterations: iters }, k, bits);
    }).then(function (b) { return new Uint8Array(b); });
  }
  function aesKey(raw) { return subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt', 'decrypt']); }
  function seal(raw, obj) {
    var iv = crypto.getRandomValues(new Uint8Array(12));
    return aesKey(raw).then(function (k) { return subtle.encrypt({ name: 'AES-GCM', iv: iv }, k, enc.encode(JSON.stringify(obj))); })
      .then(function (ct) { return { ct: b64(new Uint8Array(ct)), iv: b64(iv) }; });
  }
  function open(raw, ct, iv) {
    return aesKey(raw).then(function (k) { return subtle.decrypt({ name: 'AES-GCM', iv: unb64(iv) }, k, unb64(ct)); })
      .then(function (pt) { return JSON.parse(dec.decode(pt)); });
  }
  C.giftKey = function (id, pass) { return pbkdf2(pass, 'g67-gift:' + id, 120000, 256); };

  /* ---------- Firestore over plain HTTPS ---------- */
  function val(v) {
    if (typeof v === 'number') return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
    if (typeof v === 'boolean') return { booleanValue: v };
    return { stringValue: String(v) };
  }
  function fields(o) { var f = {}; Object.keys(o).forEach(function (k) { f[k] = val(o[k]); }); return { fields: f }; }
  function plain(doc) {
    var o = {}, f = (doc && doc.fields) || {};
    Object.keys(f).forEach(function (k) { var v = f[k]; o[k] = v.stringValue != null ? v.stringValue : v.integerValue != null ? +v.integerValue : v.doubleValue != null ? v.doubleValue : v.booleanValue; });
    return o;
  }
  function req(method, path, body, auth) {
    var h = { 'Content-Type': 'application/json' };
    var p = auth ? C.token().then(function (t) { h.Authorization = 'Bearer ' + t; }) : Promise.resolve();
    return p.then(function () {
      return fetch(DB + path + (path.indexOf('?') < 0 ? '?' : '&') + 'key=' + FB.key, { method: method, headers: h, body: body ? JSON.stringify(body) : undefined });
    }).then(function (r) {
      if (r.status === 404) return null;
      return r.json().then(function (j) {
        if (!r.ok) { var e = new Error((j.error && j.error.message) || ('HTTP ' + r.status)); e.status = r.status; throw e; }
        return j;
      });
    });
  }
  C.get = function (path) { return req('GET', path).then(function (d) { return d ? plain(d) : null; }); };
  C.put = function (path, obj, extra) { return req('PATCH', path + (extra || ''), fields(obj), true); };

  /* ---------- the maker's account ---------- */
  var S = G.load('acct', null); // { uid, email, idToken, refresh, exp, seed, vault, pub }
  C.acct = function () { return S; };
  C.signedIn = function () { return !!(S && S.uid && S.seed); };
  function authCall(kind, email, pass) {
    return fetch(AUTH + kind + '?key=' + FB.key, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: email, password: pass, returnSecureToken: true }) })
      .then(function (r) { return r.json(); }).then(function (j) {
        if (j.error) {
          var m = j.error.message || 'Sign-in failed';
          var nice = { EMAIL_EXISTS: 'That email already has an account. Tap "I have an account".', EMAIL_NOT_FOUND: 'No account with that email yet.', INVALID_PASSWORD: 'Wrong password.', INVALID_LOGIN_CREDENTIALS: 'Email or password is wrong.', INVALID_EMAIL: 'That email doesn’t look right.', OPERATION_NOT_ALLOWED: 'Email sign-in is switched off in Firebase (Authentication → Email/Password).' };
          throw new Error(nice[m.split(' ')[0]] || (m.indexOf('WEAK_PASSWORD') === 0 ? 'Use at least 8 characters.' : m));
        }
        return j;
      });
  }
  C.token = function () {
    if (!S) return Promise.reject(new Error('Not signed in'));
    if (S.idToken && Date.now() < S.exp - 60000) return Promise.resolve(S.idToken);
    return fetch('https://securetoken.googleapis.com/v1/token?key=' + FB.key, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(S.refresh) })
      .then(function (r) { return r.json(); }).then(function (j) {
        if (!j.id_token) throw new Error('Please sign in again');
        S.idToken = j.id_token; S.refresh = j.refresh_token; S.exp = Date.now() + (+j.expires_in) * 1000; G.save('acct', S);
        return S.idToken;
      });
  };
  /* Your signing key and vault key come from your password, so a new phone with the same password gets the same keys. */
  C.signIn = function (email, pass, create) {
    if (pass.length < 8) return Promise.reject(new Error('Use at least 8 characters.'));
    var j;
    return authCall(create ? 'signUp' : 'signInWithPassword', email, pass).then(function (x) {
      j = x; return pbkdf2(pass, 'g67-owner:' + j.localId, 210000, 512);
    }).then(function (bits) {
      var seed = bits.slice(0, 32), kp = nacl.sign.keyPair.fromSeed(seed);
      S = { uid: j.localId, email: j.email, idToken: j.idToken, refresh: j.refreshToken, exp: Date.now() + (+j.expiresIn) * 1000, seed: b64(seed), vault: b64(bits.slice(32)), pub: b64(kp.publicKey) };
      G.save('acct', S);
      return C.get('meta/owner');
    }).then(function (own) {
      if (!own) return C.put('meta/owner', { uid: S.uid, pub: S.pub, at: Date.now() }, '?currentDocument.exists=false').then(function () { return 'owner'; });
      if (own.uid !== S.uid) { var e = new Error('This app is already owned by another account. Sign in with that one.'); C.signOut(); throw e; }
      return 'owner';
    }).then(function () { return C.pullVault(); });
  };
  C.signOut = function () { S = null; G.save('acct', null); };

  /* ---------- your gift list, kept in an encrypted vault ---------- */
  C.gifts = function () { return G.load('gifts', []); };
  function vaultId() { return 'v_' + S.uid.slice(0, 10); }
  C.pullVault = function () {
    return req('GET', 'gifts/' + vaultId()).then(function (d) {
      if (!d) return C.gifts();
      var o = plain(d);
      return open(unb64(S.vault), o.ct, o.iv).then(function (v) {
        var local = C.gifts(), map = {};
        local.concat(v.gifts || []).forEach(function (g) { if (!map[g.id] || (g.cfg.rev || 0) > (map[g.id].cfg.rev || 0)) map[g.id] = g; });
        var all = Object.keys(map).map(function (k) { return map[k]; }).sort(function (a, b) { return (b.at || 0) - (a.at || 0); });
        G.save('gifts', all); G.save('packs', v.packs || G.load('packs', []));
        return all;
      });
    });
  };
  C.pushVault = function () {
    return seal(unb64(S.vault), { gifts: C.gifts(), packs: G.load('packs', []) }).then(function (s) { return C.put('gifts/' + vaultId(), { ct: s.ct, iv: s.iv, rev: Date.now() }); });
  };

  C.newGift = function (cfg) {
    var g = { id: C.rand(16, 'abcdefghijkmnpqrstuvwxyz23456789'), pass: C.rand(4) + '-' + C.rand(4), at: Date.now(), cfg: cfg };
    g.cfg.rev = 1; g.cfg.gid = g.id;
    var list = C.gifts(); list.unshift(g); G.save('gifts', list);
    return g;
  };
  C.storeLocal = function (g) { var list = C.gifts().map(function (x) { return x.id === g.id ? g : x; }); G.save('gifts', list); };
  C.removeGift = function (id) { G.save('gifts', C.gifts().filter(function (g) { return g.id !== id; })); return C.pushVault(); };

  /* Push = lock this gift's settings with its password and upload. Only that gift's app can read it. */
  C.pushGift = function (g) {
    g.cfg.rev = (g.cfg.rev || 0) + 1; g.cfg.gid = g.id; g.pushed = Date.now();
    C.storeLocal(g);
    return C.giftKey(g.id, g.pass).then(function (k) { return seal(k, g.cfg); })
      .then(function (s) { return C.put('gifts/' + g.id, { ct: s.ct, iv: s.iv, rev: g.cfg.rev }); })
      .then(function () { return C.pushVault(); });
  };
  /* What gets baked into the gift APK */
  C.WEB = 'https://' + FB.project + '.web.app/';
  C.webLink = function (g) {
    var j = JSON.stringify({ id: g.id, pass: g.pass, owner: S.pub });
    return C.WEB + '#g=' + btoa(unescape(encodeURIComponent(j))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  };
  C.giftJs = function (g) {
    return 'window.GIFT = ' + JSON.stringify({ id: g.id, pass: g.pass, owner: S.pub, cfg: g.cfg }) + ';\n';
  };

  /* ---------- game packs ----------
     A .pack file is JSON: { id, ver, title, notes, zip: base64 }.
     Your phone signs it with your key, uploads it in pieces, then points the chosen gifts at it. */
  var CHUNK = 900000;
  C.readPack = function (file) {
    return file.text().then(function (t) {
      var p = JSON.parse(t);
      if (!p.id || !p.ver || !p.zip) throw new Error('That is not a Kizuna Play pack.');
      return p;
    });
  };
  C.publishPack = function (p, onProgress) {
    var bytes = unb64(p.zip), n = Math.ceil(p.zip.length / CHUNK), pid = p.id + '_' + p.ver, sha;
    return C.sha256(bytes).then(function (h) {
      sha = h;
      var sig = b64(nacl.sign.detached(enc.encode(p.id + '|' + p.ver + '|' + sha), nacl.sign.keyPair.fromSeed(unb64(S.seed)).secretKey));
      var i = 0;
      function next() {
        if (i >= n) return Promise.resolve();
        var part = p.zip.slice(i * CHUNK, (i + 1) * CHUNK);
        return C.put('packs/' + pid + '/chunks/' + i, { d: part }).then(function () { i++; onProgress && onProgress(i / n); return next(); });
      }
      return next().then(function () {
        return C.put('packs/' + pid, { id: p.id, ver: p.ver, sha: sha, n: n, size: bytes.length, title: p.title || '', at: Date.now() });
      }).then(function () {
        var info = { id: p.id, ver: p.ver, sha: sha, sig: sig, n: n, title: p.title || ('Update ' + p.ver), notes: p.notes || '', size: bytes.length, at: Date.now() };
        var packs = G.load('packs', []).filter(function (x) { return !(x.id === p.id && x.ver === p.ver); }); packs.unshift(info); G.save('packs', packs);
        return info;
      });
    });
  };
  C.sendPackTo = function (info, giftIds) {
    var all = C.gifts().filter(function (g) { return giftIds.indexOf(g.id) >= 0; }), i = 0;
    function next() {
      if (i >= all.length) return Promise.resolve(all.length);
      var g = all[i++]; g.cfg.pack = { id: info.id, ver: info.ver, sha: info.sha, sig: info.sig, n: info.n, title: info.title };
      return C.pushGift(g).then(next);
    }
    return next();
  };

  /* ---------- inside a gift app: the updater ----------
     New words and settings arrive at once. A game pack shows an update card:
     it downloads by itself on Wi-Fi or mobile data, shows progress,
     and ends with a Restart button. */
  C.check = function (opts) {
    opts = opts || {};
    var GF = window.GIFT; if (!GF || !subtle) return Promise.resolve(null);
    var N = G.native, cfg;
    return C.get('gifts/' + GF.id).then(function (d) {
      if (!d) return null;
      var have = G.load('cfg', null), haveRev = Math.max((have && have.rev) || 0, GF.cfg.rev || 0);
      if (d.rev <= haveRev && !opts.force) { cfg = have || GF.cfg; return 'same'; }
      return C.giftKey(GF.id, GF.pass).then(function (k) { return open(k, d.ct, d.iv); }).then(function (c) {
        cfg = c; G.save('cfg', c); G.C = c; return 'new';
      });
    }).then(function (state) {
      if (!cfg || !cfg.pack || !N || !N.stagePack) return state;
      var info = {}; try { info = JSON.parse(N.otaInfo()); } catch (e) { }
      var cur = info.current, st = info.staged, rb = info.rolledBack, pk = cfg.pack;
      C.packState = { have: cur && cur.ver, want: pk.ver };
      /* an app can be newer than the last package that was sent: never go back to an older one */
      if (!cur && parseFloat(window.KP_VER) >= pk.ver) { C.packState.ok = 1; return state; }
      if (cur && cur.id === pk.id && cur.ver >= pk.ver) { C.packState.ok = 1; return state; }
      if (st && st.id === pk.id && st.ver >= pk.ver) { setTimeout(function () { ui(pk).ready(); }, 600); return state; }
      var failedBefore = rb && rb.id === pk.id && rb.ver === pk.ver;
      setTimeout(function () { C.offer(pk, GF.owner, failedBefore); }, 900);
      return state;
    }).catch(function () { return null; });
  };

  /* the update card / screen (inline styles so it looks right on any version of the app) */
  var box = null;
  function ui(pk) {
    if (!box) {
      box = document.createElement('div');
      box.style.cssText = 'position:fixed;inset:0;z-index:200;display:flex;align-items:flex-end;justify-content:center;background:rgba(5,4,15,.55);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);font-family:Figtree,system-ui,sans-serif;color:#f4f1ff';
      document.body.appendChild(box);
    }
    var mb = Math.max(1, Math.round(pk.n * CHUNK * 0.75 / 1048576));
    function card(html) {
      box.innerHTML = '<div style="width:min(480px,100%);margin:0 12px calc(env(safe-area-inset-bottom) + 14px);padding:22px;border-radius:26px;background:linear-gradient(160deg,#241c58,#141030);border:1px solid rgba(255,255,255,.14);box-shadow:0 20px 50px -10px rgba(0,0,0,.7)">' + html + '</div>';
    }
    function btn(id, t, main) { return '<button id="' + id + '" style="width:100%;min-height:52px;margin-top:10px;border:0;border-radius:16px;font:700 16px Figtree,system-ui;color:' + (main ? '#16112e;background:linear-gradient(135deg,#ffd35c,#ff8a5c)' : '#f4f1ff;background:rgba(255,255,255,.08)') + '">' + t + '</button>'; }
    var head = '<div style="display:flex;gap:12px;align-items:center;margin-bottom:6px"><div style="font-size:34px">🎁</div><div><div style="font:600 19px Fredoka,Figtree,system-ui">' + G.esc(pk.title || 'New games and fixes') + '</div><div style="font-size:13px;opacity:.7">Update · about ' + mb + ' MB</div></div></div>';
    return {
      offer: function (onGo, wifi, failed) {
        card(head + '<p style="margin:10px 0 4px;font-size:14.5px;opacity:.85">' + (failed ? 'The last try did not finish. Try once more?' : (wifi || true ? 'Downloading…' : 'You are on mobile data. Download now, or wait for Wi-Fi.')) + '</p>' + btn('kgo', '⬇ Download update', 1) + btn('klater', 'Later'));
        box.querySelector('#kgo').onclick = onGo; box.querySelector('#klater').onclick = function () { box.remove(); box = null; };
      },
      prog: function (i, n) {
        var pc = Math.round(i / n * 100);
        if (!box.querySelector('#kbar')) card(head + '<p style="margin:10px 0 12px;font-size:14.5px;opacity:.85" id="kmsg">Downloading… keep the app open on this screen.</p><div style="height:10px;border-radius:10px;background:rgba(255,255,255,.1);overflow:hidden"><div id="kbar" style="height:100%;width:0;border-radius:10px;background:linear-gradient(90deg,#ff7aa8,#ffb43a);transition:width .3s"></div></div><div id="kpc" style="text-align:right;font-size:13px;opacity:.7;margin-top:6px"></div>');
        box.querySelector('#kbar').style.width = pc + '%'; box.querySelector('#kpc').textContent = pc + '%';
      },
      msg: function (t) { var m = box && box.querySelector('#kmsg'); if (m) m.textContent = t; },
      ready: function () {
        card(head + '<p style="margin:10px 0 4px;font-size:14.5px;opacity:.85">✅ Update downloaded. Restart to start playing it.</p>' + btn('kgo', 'Restart now', 1) + btn('klater', 'Later'));
        box.querySelector('#kgo').onclick = function () { G.native.restart(); }; box.querySelector('#klater').onclick = function () { box.remove(); box = null; };
      },
      fail: function (onGo) {
        card(head + '<p style="margin:10px 0 4px;font-size:14.5px;opacity:.85">The download stopped. Check the internet connection and try again.</p>' + btn('kgo', 'Try again', 1) + btn('klater', 'Later'));
        box.querySelector('#kgo').onclick = onGo; box.querySelector('#klater').onclick = function () { box.remove(); box = null; };
      }
    };
  }
  var busy = false;
  C.offer = function (pk, owner, failed) {
    var N = G.native, U = ui(pk), wifi = !N.isWifi || N.isWifi();
    function go() {
      if (busy) return; busy = true; U.prog(0, pk.n);
      C.download(pk, owner, function (i) { U.prog(i, pk.n); if (i === pk.n) U.msg('Installing…'); }).then(function (ok) {
        busy = false; if (ok) U.ready(); else U.fail(go);
      });
    }
    if (!failed) go(); else U.offer(go, wifi, failed); /* downloads on Wi-Fi and mobile data alike */
  };

  /* streaming SHA-256, so the pack is never held in memory more than once */
  function Sha() {
    var K = [], H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19], buf = new Uint8Array(64), bl = 0, len = 0, w = new Int32Array(64);
    (function () { var n = 2, c = 0; while (c < 64) { var p = true; for (var f = 2; f * f <= n; f++) if (n % f === 0) { p = false; break; } if (p) { K[c++] = (Math.pow(n, 1 / 3) % 1) * 4294967296 | 0; } n++; } })();
    function blk(b) {
      for (var i = 0; i < 16; i++) w[i] = b[i * 4] << 24 | b[i * 4 + 1] << 16 | b[i * 4 + 2] << 8 | b[i * 4 + 3];
      for (i = 16; i < 64; i++) { var x = w[i - 15], y = w[i - 2]; w[i] = ((x >>> 7 | x << 25) ^ (x >>> 18 | x << 14) ^ x >>> 3) + w[i - 16] + ((y >>> 17 | y << 15) ^ (y >>> 19 | y << 13) ^ y >>> 10) + w[i - 7] | 0; }
      var a = H[0], b2 = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (i = 0; i < 64; i++) {
        var t1 = h + ((e >>> 6 | e << 26) ^ (e >>> 11 | e << 21) ^ (e >>> 25 | e << 7)) + (e & f ^ ~e & g) + K[i] + w[i] | 0;
        var t2 = ((a >>> 2 | a << 30) ^ (a >>> 13 | a << 19) ^ (a >>> 22 | a << 10)) + (a & b2 ^ a & c ^ b2 & c) | 0;
        h = g; g = f; f = e; e = d + t1 | 0; d = c; c = b2; b2 = a; a = t1 + t2 | 0;
      }
      H[0] = H[0] + a | 0; H[1] = H[1] + b2 | 0; H[2] = H[2] + c | 0; H[3] = H[3] + d | 0; H[4] = H[4] + e | 0; H[5] = H[5] + f | 0; H[6] = H[6] + g | 0; H[7] = H[7] + h | 0;
    }
    return {
      up: function (u) { len += u.length; for (var i = 0; i < u.length; i++) { buf[bl++] = u[i]; if (bl === 64) { blk(buf); bl = 0; } } },
      hex: function () {
        var bits = len * 8; buf[bl++] = 0x80; if (bl > 56) { while (bl < 64) buf[bl++] = 0; blk(buf); bl = 0; }
        while (bl < 56) buf[bl++] = 0; var hi = Math.floor(bits / 4294967296);
        buf[56] = hi >>> 24; buf[57] = hi >>> 16; buf[58] = hi >>> 8; buf[59] = hi; buf[60] = bits >>> 24; buf[61] = bits >>> 16; buf[62] = bits >>> 8; buf[63] = bits; blk(buf);
        return H.map(function (x) { return ('0000000' + (x >>> 0).toString(16)).slice(-8); }).join('');
      }
    };
  }
  C._sha = Sha;

  C.download = function (pk, ownerPub, onProg) {
    var pid = pk.id + '_' + pk.ver, parts = [], i = 0, sha = Sha();
    function get(k, tries) {
      return C.get('packs/' + pid + '/chunks/' + k).catch(function (e) { if (tries < 3) return new Promise(function (r) { setTimeout(r, 1500 * (tries + 1)); }).then(function () { return get(k, tries + 1); }); throw e; });
    }
    function next() {
      if (i >= pk.n) return Promise.resolve();
      return get(i, 0).then(function (c) {
        if (!c) throw new Error('missing');
        /* each piece is whole base64 (the piece size is a multiple of 4), so it is hashed on its own */
        sha.up(unb64(c.d)); parts.push(c.d); i++; if (onProg) onProg(i); return next();
      });
    }
    return next().then(function () {
      var h = sha.hex();
      if (h !== pk.sha) return false;
      if (!nacl.sign.detached.verify(enc.encode(pk.id + '|' + pk.ver + '|' + h), unb64(pk.sig), unb64(ownerPub))) return false;
      var z = parts.join(''); parts = null;
      return new Promise(function (r) { setTimeout(r, 50); }).then(function () {
        return !!G.native.stagePack(z, JSON.stringify({ id: pk.id, ver: pk.ver, title: pk.title || '', at: Date.now() }));
      });
    }).catch(function () { return false; });
  };
})();
