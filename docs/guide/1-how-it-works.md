# How Kizuna Play works

Guide 1 of 3. This one explains the whole app from above: what the parts are, how a gift travels from one phone to another, how it is kept private, how updates arrive, and how to build and change it. Guide 2 explains every code file. Guide 3 explains the thinking inside the games and models.

You do not need to be an expert. New words are explained when they first appear, and there is a word list at the end.

## 1. The idea in one minute

One person, the **sender**, opens the app and answers a few questions about someone they care about. The app then builds a second app, just for that person, on the phone itself. The second app has their name on it, their colours, the games that suit them and, for a partner or family, personal words.

So there are two faces to the same code:

| | The Maker | A gift app |
|---|---|---|
| Who uses it | The sender | The person who receives it |
| First page | `index.html` | `home.html` |
| `gift.js` contains | `null` | An id, a password and the settings |
| Can build gifts | Yes | No |
| Can receive updates | From a newer app or a pack | Yes, from the sender |

There is no separate "gift version" of the code. The only differences are the contents of one small file, the app's name and its package id.

## 2. The parts

```flow
Android shell (Java) -> WebView -> Pages (HTML) -> Shared code (JS) -> Phone storage
Pages (HTML) -> cloud.js -> Encrypted bytes in Firestore
Pages (HTML) -> G67 bridge -> Build app / record / speak / save
```

**The shell** is four Java files. It opens a WebView, which is a browser without an address bar, and serves it the files stored in the app. It also gives the pages a set of native functions called `G67`, for things a web page cannot do.

**The pages** are plain HTML files, one for each game. No framework and no build step: the file you edit is the file that runs. Each page loads the shared scripts it needs with ordinary `<script>` tags.

**The shared code** lives in `js/`. The most important files are `core.js` (tools), `look.js` (who sees what), `tone.js` and `lovewords.js` (wording) and `cloud.js` (accounts and privacy).

**The data** sits in `data/`, `audio/` and `img/`.

### Why a WebView and plain JavaScript?

- The same files run on Android, on iPhone as a web app, and in a desktop browser for testing.
- An update only has to replace web files, so nobody reinstalls the app.
- Anyone who knows basic web pages can read any file.

The price is speed. A native 3D engine would be faster. The app answers with careful drawing (see "Keeping it smooth" below).

## 3. What happens when the app starts

1. Android opens `MainActivity`.
2. `applyStagedOta()` checks for an update that finished downloading last time and moves it into place.
3. The WebView loads `index.html` from an address that looks like a website but never leaves the phone. Web encryption only works on a secure (https) address, and this provides one offline.
4. `core.js` runs first on every page. It loads `ver.js`, finds the native bridge if there is one, and works out the current gift profile, `G.C`.
5. In a gift app, the page moves on to `home.html`.
6. When Home has loaded properly it calls `G67.bootOk()`. That tells the shell that the current version works.
7. In the background, the gift app asks whether new settings are waiting.

### How a file is found

When a page asks for `js/look.js`, the shell looks in two places, in this order:

```flow
Page asks for a file -> Update folder on the phone -> Files inside the installed app -> 404
```

An update can therefore contain only the files that changed.

### Where the gift profile comes from

`G.C` is filled from the first of these that exists:

1. a **preview** (the sender is trying the gift out),
2. the **newest settings** downloaded from the sender,
3. the settings **baked into** `gift.js`,
4. plain settings for the sender's own use.

Here is a shortened profile with made-up names:

```json
{
  "type": "gf",
  "tone": 4,
  "from": { "name": "Leo", "g": "m" },
  "to": { "name": "Lily", "g": "f", "nick": "Lily" },
  "games": ["kizuna", "sugar", "museum"],
  "made": ["flower", "wild", "stars"],
  "words": { "whisper": "Always you" },
  "rev": 3
}
```

## 4. Who sees what

This is the heart of the project. A sweet line for a partner would be wrong for a colleague, so three files decide, and every page asks them.

- `tone.js` has 13 relationship types. Each type has a **highest allowed warmth** from 0 (just the games) to 5 (romantic). Only partner types reach 5.
- `look.js` turns the type into a **mode**: games, partner, family, crush or friendly. `LOOK.allow('coupons')` answers yes or no for that mode. `LOOK.fits(game)` decides whether a game suits the person.
- `lovewords.js` chooses the actual words. Many languages change with the gender of the speaker or the listener, or with age, so each row has separate columns. If a form is unknown, that language is left out for that pair. The app never guesses.

At levels 0 and 1 a gift contains no love words at all: at most, the name.

`tools/check_words.js` tries every combination of relationship, sender, receiver, age, warmth and mode. The last run checked 6,024 sets with 0 problems.

## 5. Making a gift, step by step

```flow
Answer questions -> cfg object -> Preview -> Encrypt and upload -> Build app -> Share file
```

1. The setup screens in `index.html` fill one object, `cfg`.
2. `CLOUD.newGift` gives it a random 16-character id and a random password of 8 characters. These have nothing to do with the sender's own password.
3. `CLOUD.pushGift` encrypts `cfg` and uploads the scrambled result.
4. `CLOUD.giftJs` writes the text of the new `gift.js`.
5. `G67.buildGift(...)` hands it to Java, and `GiftBuilder` makes the app:

| Step | What | Why |
|---|---|---|
| Copy | Reads the installed app as a zip and copies each file | No download and no computer needed |
| Swap | Puts the new `gift.js` in | Makes it this person's gift |
| Rename | Changes the package id inside the binary manifest | Android then treats it as a different app |
| Label | Writes the gift's name into a reserved slot of exactly 48 characters | The name under the icon, without rebuilding the file |
| Align | Starts uncompressed files on set boundaries | Android requires this for some files, and it opens faster |
| Sign | Signs with a key made on this phone | Android refuses unsigned apps |

The new package id has the same length as the old one. A binary file stores the positions of its parts, so replacing text with text of equal length keeps every position right.

The package id is calculated from the name and the phone's key. If the sender rebuilds the gift for the same person, it gets the same id and installs over the old one with the saved games intact.

### iPhone

Apple does not allow installing app files this way, so an iPhone gift is a web page saved to the home screen. The private link looks like `https://…/#g=…`. The part after `#` holds the id and password, and browsers do not send that part to the server.

## 6. Privacy: what the server can and cannot see

The database is Firebase Firestore. Treat it as a locker room run by a stranger: it can hold a locked box but has no key.

| The server sees | The server never sees |
|---|---|
| A random gift id | Names, words, letters, photos |
| Scrambled bytes and a version number | The gift's password |
| The sender's sign-in email | What anyone plays |
| When a box was last changed | The diary, answers or recordings |

### How the lock works

**From password to key.** People and short codes do not make good keys. PBKDF2 mixes the password with a salt (extra text that is different for each gift) and repeats a hash 120,000 times. One try is quick. Billions of guesses are slow.

**Locking.** AES-256 in GCM mode does two jobs. It scrambles the content, and it adds a check value. If a single byte is changed on the way, opening fails. Each lock uses a new random 12-byte starting value, so the same settings never look the same twice.

```js
C.giftKey = function (id, pass) { return pbkdf2(pass, 'g67-gift:' + id, 120000, 256); };
```

### The sender's account

Signing in uses Firebase Authentication. The sender's password also creates two keys on the phone, with 210,000 repeats:

- a **vault key** that locks the sender's list of gifts, so the list can come back on a new phone,
- a **signing key** that proves an update really comes from the sender.

Neither key is uploaded. Only the public half of the signing key is. A person who forgets the password can reset the sign-in, but the old keys cannot be recalculated from a new password.

### Honest limits

- Anyone who has a gift's id and password, for example through the private iPhone link, can open that gift. Treat the link like a key.
- A gift app file contains its own password. Give the file only to the person it is for.
- Firebase itself receives the sender's email for sign-in and sees the internet address of each request.
- The code has not been checked by an outside security expert.

## 7. Updates

There are two kinds.

**New settings** (a new letter, another colour). The sender saves, the gift's number `rev` goes up by one, and the gift app notices a higher number, downloads the box and opens it.

**New games and fixes.** These come as a pack: a zip of web files.

```flow
.pack file -> Sender's phone signs it -> Upload in pieces -> Gift app downloads -> Check fingerprint and signature -> Staged -> Restart -> In use
```

1. `tools/make_pack.py` makes the pack on a computer.
2. The sender imports it. The phone works out its fingerprint (SHA-256) and signs `id|version|fingerprint` with Ed25519.
3. It uploads in pieces of 900,000 characters, because one database record may hold only about 1 MB.
4. The gift app downloads the pieces. It calculates the fingerprint as they arrive, so it never has to hold everything twice.
5. It checks that the fingerprint matches and that the signature belongs to the sender whose public key was baked in. If not, nothing is installed.
6. The files go into a "staged" folder. They are used from the next start.

### If an update is broken

The shell keeps the previous version and counts starts:

| Folder or file | Meaning |
|---|---|
| `ota/staged` | Downloaded, waiting for the next start |
| `ota/current` | In use |
| `ota/prev` | The version before |
| `ota/trial` | How many times the new version was started without reporting success |

Home reports success with `bootOk()`, which deletes `trial`. If the app has been started twice without that report, the next start brings back `prev` and remembers which version failed. When a newer app is installed by hand, all old update files are removed. Without that rule, an old pack could cover newer files, which did happen once during development.

### Why the size of a pack matters

`tools/audio_in_app.txt` and `pics_in_app.txt` list files that every installed app already contains. The pack maker leaves them out.

## 8. Keeping it smooth

- **Draw many things at once.** 22,000 petals are one drawing command, not 22,000 (instancing). Gardens merge small shapes into larger ones.
- **Draw fewer pixels when needed.** If frames take too long, the resolution drops a step.
- **Load only what is near.** Museum pictures, level maps and sky photos appear when needed and are released later.
- **Stop when nobody looks.** Scenes pause when the app goes to the background.
- **Keep rules and drawing apart.** The rules are quick to run, so chain reactions or battles are worked out at once and then shown at a pleasant speed.

## 9. Saving

Everything saved on the phone goes through `G.save(name, value)`. It writes text to the browser's local storage with `g67_` in front of the name. Some useful names:

| Name | What it holds |
|---|---|
| `g67_cfg` | The newest settings from the sender |
| `g67_gifts` | The sender's gifts (in the Maker) |
| `g67_acct` | Sign-in and keys (in the Maker) |
| `g67_learn_…` | German progress and notes |
| `g67_mind_v` | The diary, encrypted |
| `g67_now` | What the "right now" model has learned |

If the app's storage is cleared, saved games are gone. The gift itself comes back, because its settings are in `gift.js` and in the cloud.

## 10. Set it up yourself

You need Android Studio or the Android SDK, Java 17, Node.js and Python 3.

1. **Get the code** and open the folder.
2. **Create a Firebase project.** Turn on Authentication with email and password, and create a Firestore database.
3. **Write Firestore rules.** The app expects this: anyone may read one gift by its exact id, nobody may list all gifts, and only the owner may write. The paths are `meta/owner`, `gifts/{id}`, `packs/{id}` and `packs/{id}/chunks/{n}`. Do not leave the database in open test mode.
4. **Add your settings.** Copy `js/fbconfig.example.js` to `js/fbconfig.js` and fill in the web API key and project id.
5. **Create a signing key** if you want to install release builds. Put it in `keystore/` with a `keystore.properties` file. Both are ignored by git. Keep a copy somewhere safe: without it you cannot update the installed app.
6. **Build:** `./gradlew assembleRelease`

To work on a page without Android, serve the folder and open it in a browser:

```bash
cd app/src/main/assets/www
python3 -m http.server 8000
# then open http://localhost:8000/games/sugar.html
```

The German speech model and its native libraries are not in the repository because of their size. Without them the lessons work with typing.

## 11. How to change things

**Add a game**
1. Create `games/mygame.html`. Copy a small one, such as `games/pickup.html`, as a start.
2. Load `../js/core.js`, `look.js` and `tone.js` first, then your script.
3. Add one line to `js/games.js` with an id, name, category and address.
4. Add a cover picture to `img/cover/`.
5. Never change an id later. Saved games and gifts use it.

**Change some words:** edit `tone.js`, `data/lw.js` or the texts in `tools/ready/`, then run `node tools/check_words.js`.

**Add a German lesson:** write it in `tools/de/`, run `make_lessons.js`, then `check_learn.js`, then record it with `make_voice.py`.

**Send an update:** `python3 tools/make_pack.py 21 "Title" "What is new"`.

### The checks

| Command | What it proves |
|---|---|
| `node tools/check_words.js` | No love words in the wrong place and no empty lines |
| `node tools/check_learn.js` | Every model answer passes its own exercise |
| `node tools/gen_quick.js check` | All 400 quick puzzle levels can be solved |
| `node tools/check_now.js` | How the "right now" model compares with a simple list |

## 12. Word list

| Word | Meaning |
|---|---|
| APK | The file format of an Android app |
| Asset | A file packed inside the app |
| Bridge | Functions in Java that JavaScript may call |
| Encrypt | Scramble so that only a key can open it |
| Hash, fingerprint | A short code calculated from data. Change one letter and the code changes completely |
| Instancing | Drawing one shape many times with one command |
| OTA | "Over the air": an update that arrives inside the app |
| Seed | The starting number for random numbers. Same seed, same results |
| Shader | A small program that runs on the graphics chip |
| Sign | Add proof of who made something |
| WebView | A browser window inside an app |
