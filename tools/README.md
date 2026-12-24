# Tools

These run on a computer. None of them is part of the app.

**Check**
```bash
node tools/check_words.js        # wording for every kind of person
node tools/check_learn.js        # German lessons
node tools/gen_quick.js check    # all 400 quick puzzle levels
node tools/check_now.js          # the "right now" model against a simple list
```

**Build**
```bash
python3 tools/make_pack.py 21 "Title" "What is new"   # update file
python3 tools/make_web.py                             # iPhone website
node tools/gen_ready.js                               # ready-written letters
```

**Balance the games:** `m3bot.js` then `m3table.js` (Sugarlight), `ldbot.js` then `ldtable.js` (Lanternfield), `kzbot.js` (Kizuna Isles).

**German:** write notes in `de/`, run `make_lessons.js`, then `check_learn.js`, then `make_voice.py` (needs the voice and speech models, which are not in this repository).

**The guides:** `npm i marked@12 playwright`, then `node tools/docs/build.js`. It stops if a code file has no explanation in `docs/files.txt`.
