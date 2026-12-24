#!/usr/bin/env python3
"""Build the iPhone/Safari website for Kizuna Play: deliver/KizunaPlay-web.zip.
One site serves every gift; each gift opens from its own private link (#g=...)."""
import os, sys, zipfile, time, json
ROOT = os.path.dirname(os.path.abspath(__file__)) + '/..'
WWW = ROOT + '/app/src/main/assets/www'
OUT = ROOT + '/deliver/KizunaPlay-web.zip'
HEAD = ('<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">'
        '<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="apple-mobile-web-app-title" content="Kizuna Play">'
        '<meta name="theme-color" content="#0b0a1a"><meta name="robots" content="noindex,nofollow">'
        '<link rel="apple-touch-icon" href="/img/icon-180.png"><link rel="manifest" href="/manifest.webmanifest">'
        '<script>if("serviceWorker"in navigator&&location.protocol==="https:")navigator.serviceWorker.register("/sw.js").catch(function(){});</script>')
V = 'kp-' + str(int(time.time()))
SW = """/* Kizuna Play offline cache. Pages and code check the network first so updates arrive; pictures and sounds come from the cache. */
var V='%s';
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(V).then(function(c){return c.addAll(['/','/index.html','/home.html','/css/app.css','/js/core.js','/js/tone.js','/js/games.js','/js/cloud.js','/gift.js','/img/logo.svg']).catch(function(){});}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V;}).map(function(x){return caches.delete(x);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 var code=r.mode==='navigate'||/\\.(html|js|css|json)$/.test(new URL(r.url).pathname);
 function net(){return fetch(r).then(function(n){if(n.ok){var c=n.clone();caches.open(V).then(function(x){x.put(r,c);});}return n;});}
 e.respondWith(code?net().catch(function(){return caches.match(r,{ignoreSearch:true});}):caches.match(r,{ignoreSearch:true}).then(function(h){return h||net();}));});
""" % V
MAN = {"name": "Kizuna Play", "short_name": "Kizuna Play", "start_url": "/", "scope": "/", "display": "standalone", "orientation": "portrait",
       "background_color": "#0b0a1a", "theme_color": "#0b0a1a",
       "icons": [{"src": "/img/icon-180.png", "sizes": "180x180", "type": "image/png"}, {"src": "/img/icon-512.png", "sizes": "512x512", "type": "image/png"}]}
FIRE = {"hosting": {"public": "public", "ignore": ["firebase.json", "**/.*"],
        "headers": [{"source": "**", "headers": [{"key": "X-Robots-Tag", "value": "noindex, nofollow"}]},
                    {"source": "**/*.@(html|js|css)", "headers": [{"key": "Cache-Control", "value": "no-cache"}]},
                    {"source": "/sw.js", "headers": [{"key": "Cache-Control", "value": "no-cache"}]}]}}
GUIDE = """KIZUNA PLAY — iPhone / Safari website (one-time setup, about 5 minutes on a computer)

1. Install Node.js from nodejs.org (if you don't have it).
2. Open a terminal and run:   npm install -g firebase-tools
3. Run:   firebase login      (sign in with the Google account that owns the your-project Firebase project)
4. Unzip this file, open a terminal inside the unzipped folder, and run:
       firebase deploy --only hosting
5. Done. The site lives at https://your-project.web.app

Then, in the Kizuna Play app on your phone: open a gift → " iPhone · Safari link" → Send.
They tap the link on their iPhone, then Share → Add to Home Screen.

Pushes you make from the app reach the iPhone version too.
With every new update pack, make a new website zip too and run step 4 again with it.
"""
n = 0
with zipfile.ZipFile(OUT, 'w', zipfile.ZIP_DEFLATED) as z:
    for d, _, fs in os.walk(WWW):
        for f in fs:
            full = os.path.join(d, f); rel = os.path.relpath(full, WWW)
            data = open(full, 'rb').read()
            if f.endswith('.html'):
                h = data.decode('utf8'); i = h.find('<head>')
                if i >= 0: h = h[:i + 6] + HEAD + h[i + 6:]
                data = h.encode('utf8')
            z.writestr('public/' + rel, data); n += 1
    z.writestr('public/sw.js', SW); z.writestr('public/manifest.webmanifest', json.dumps(MAN))
    z.writestr('public/robots.txt', 'User-agent: *\nDisallow: /\n')
    z.writestr('firebase.json', json.dumps(FIRE, indent=2)); z.writestr('.firebaserc', json.dumps({"projects": {"default": "your-project"}}, indent=2))
    z.writestr('HOW-TO-PUT-IT-ONLINE.txt', GUIDE)
print(OUT, os.path.getsize(OUT), 'bytes,', n, 'files')
