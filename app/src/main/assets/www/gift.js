window.GIFT = null;
/* Web (iPhone/Safari): a gift opens from its private link, https://<site>/#g=<key>.
   The part after # never leaves the phone, so the key is not sent to any server. */
(function () {
  if (window.G67) return;
  try {
    var k = 'g67_webgift', v = null, m = location.hash.match(/[#&]g=([A-Za-z0-9_-]+)/);
    if (m) {
      var b = m[1].replace(/-/g, '+').replace(/_/g, '/'); while (b.length % 4) b += '=';
      v = JSON.parse(decodeURIComponent(escape(atob(b))));
      if (v && v.id) { localStorage.setItem(k, JSON.stringify(v)); try { history.replaceState(null, '', location.pathname); } catch (e) { } }
    } else v = JSON.parse(localStorage.getItem(k) || 'null');
    if (v && v.id && v.pass) { window.GIFT = { id: v.id, pass: v.pass, owner: v.owner, cfg: { rev: 0 } }; window.GIFT_WEB = true; }
  } catch (e) { }
})();
