#!/usr/bin/env python3
"""Make a 67Games update pack: python3 tools/make_pack.py <ver> "<title>" "<notes>" [files...]
With no files, packs the whole www folder. Files are paths relative to app/src/main/assets/www.
The maker app signs it with the owner's key when it is imported, so this file is not secret."""
import sys, os, io, json, zipfile, base64
root = os.path.join(os.path.dirname(__file__), '..', 'app', 'src', 'main', 'assets', 'www')
ver, title, notes = int(sys.argv[1]), sys.argv[2], sys.argv[3]
files = sys.argv[4:]
import json as _j
open(os.path.join(root, 'js', 'ver.js'), 'w').write("window.KP_VER = '%d'; window.KP_BY = 'Big D'; window.KP_NOTES = %s;\n" % (ver, _j.dumps(sys.argv[3] if len(sys.argv) > 3 else '')))
if not files:
    files = [os.path.relpath(os.path.join(d, f), root) for d, _, fs in os.walk(root) for f in fs if f != 'gift.js']
    # Story recordings built into every app since v17 (same bytes) stay out; a page falls back to the built-in file.
    have = set(open(os.path.join(os.path.dirname(__file__), 'audio_in_app.txt')).read().split())
    # Same for pictures that are byte for byte the same in the v17 and 17.6 apps. A picture changed since then goes in.
    have |= set(open(os.path.join(os.path.dirname(__file__), 'pics_in_app.txt')).read().split())
    files = [f for f in files if f not in have]
buf = io.BytesIO()
with zipfile.ZipFile(buf, 'w', zipfile.ZIP_DEFLATED) as z:
    for f in sorted(files):
        if f == 'gift.js': continue
        z.write(os.path.join(root, f), f)
out = os.path.join(os.path.dirname(__file__), '..', 'deliver', 'KizunaPlay-update-v%d.pack' % ver)
json.dump({'id': 'g67core', 'ver': ver, 'title': title, 'notes': notes, 'zip': base64.b64encode(buf.getvalue()).decode()}, open(out, 'w'))
print(out, os.path.getsize(out), 'bytes,', len(files), 'files')
