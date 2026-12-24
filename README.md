# Kizuna Play

**Created by [Dhruv](https://github.com/dhruvpurohitvit)** · sole author

A gift app for Android and iPhone (web). One person sets it up in the **Maker** for someone they care about — a partner, a parent, a sibling, a friend — and the whole app adapts to who it is for: colours, favourite flower, which games appear, and (only for partners and family) personal words.

Everything is built with plain JavaScript, Canvas and three.js inside a small Android WebView shell. No game engine, no frameworks.

**[▶ Watch the 35-second reel](docs/media/KizunaPlay-reel.mp4)** (open it, then press play or download)

<a href="docs/media/KizunaPlay-reel.mp4"><img src="docs/media/KizunaPlay-reel-cover.jpg" width="260" alt="Kizuna Play reel cover"></a>

## Read how it was made

| Guide | What you will learn |
|---|---|
| **[1. How it works](docs/pdf/1-how-it-works.pdf)** | The parts, how a gift is made, privacy, updates, setup, how to change things |
| **[2. Every code file explained](docs/pdf/2-every-code-file.pdf)** | What each of the code files does, how it works and its main functions |
| **[3. The logic behind it](docs/pdf/3-the-logic.pdf)** | Battle maths, fair levels, solvers, pronunciation, learning models, 22,000 petals |

The same guides as web pages are in [docs/guide](docs/guide). Short tours: [the app folder](app/README.md) · [the tools](tools/README.md) · [the docs](docs/README.md).

<p>
<img src="docs/made-for-them.jpg" width="190"> <img src="docs/flower.jpg" width="190"> <img src="docs/letters.jpg" width="190"> <img src="docs/mind.jpg" width="190">
<img src="docs/sea.jpg" width="190"> <img src="docs/king.jpg" width="190"> <img src="docs/stars.jpg" width="190"> <img src="docs/untangle.jpg" width="190">
<img src="docs/home.jpg" width="190"> <img src="docs/german.jpg" width="190"> <img src="docs/checklist.jpg" width="190"> <img src="docs/exam.jpg" width="190">
<img src="docs/gallery-story.jpg" width="190"> <img src="docs/world-story.jpg" width="190"> <img src="docs/manga-editor.jpg" width="190"> <img src="docs/block-bloom.jpg" width="190">
</p>

![Architecture](docs/architecture.svg)

## Case study

**The problem.** Most digital gifts are generic, and the personal ones ask you to hand private words to a company. Kizuna Play builds a complete app for one person, and its server only ever holds encrypted bytes.

**What was hard**
- **The right words for the right person.** One sentence changes with who sends it, who reads it, the relationship and sometimes the grammar of the language. All wording now comes from a single source, and a script checks every combination (6,024 word sets) for love words where they don't belong, wrong gender, empty lines and unfilled placeholders.
- **22,000 readable petals on a phone.** They are drawn as instances from a text atlas, with a camera that zooms toward your fingers and a quality step that lowers resolution when frames slow down.
- **Updating without an app store.** Packs are signed, staged, and rolled back if the new version fails to start.

**What went wrong**
- An older update pack once replaced a newer built-in version. Versions are now compared before anything is installed.
- Family adventures were written for one pairing, so other people got wrong lines. That led to the single wording source and its checks.
- Early family texts claimed memories nobody had shared. They were replaced with lines that are true for anyone, or that the sender writes.

**What I learned.** Write the checker before the content, test as the person who receives it, and let a simple rule win when a model doesn't beat it.

## Machine learning, on the phone

- **Pronunciation check.** A German wav2vec2 model runs offline through ONNX Runtime. Instead of comparing transcripts, the app scores each expected word against the best alternative the model hears. A small gap is clear, a large one is a mistake, and anything between is reported as unsure and never marked wrong. Recordings are not saved or sent.
- **Memory model.** An online logistic regression learns from every flashcard answer (times seen, misses, days since, word length) and predicts the chance of still knowing a word. It takes over from the fixed schedule only after 30 answers and only if it predicts better than that schedule. In a simulation of three learner types, a fast forgetter knew 83.5% of words after 90 days instead of 81.9%, and the other two were unchanged.

- **"Right now" suggestion.** A small model on the phone learns which game suits the time of day and suggests one, with the reason. In simulation it beat a "most played" list for people with a daily rhythm (29.5% against 18.0% correct) and was about one point worse for people with one favourite or no pattern. It can be switched off, and nothing leaves the phone.

## What's inside

**Made for them** (the sender chooses what is included)
- **22,000 Little Words**: a 3D flower made of phrases or just a name, readable petal by petal
- **Gardens, Aquarium & Zoo** with 55 things to find, quests, a Ferris wheel and scuba diving
- **Stargazer**: eight nebulae and galaxies built from Hubble and Webb photos (the depth is an artistic estimate) and the real night sky
- **World Passport**, Word Match and Pick up!, plus letters, open-when notes, a happy jar and worry pop with editable starting text for each relationship

**Useful tools**
- **Mind Galaxy**: a PIN-locked, encrypted diary shown as a glowing mind and a memory tree
- **Untangle**: separates facts from guesses, weighs options by what matters to you, and checks back later

**Quick games**: Slice, Paper Skies, Rooftop Run, Crowd Run, Pull the Pin, Tower of Numbers, Car Park, Nuts & Bolts. A solver finished all 400 puzzle levels.

**Battles**: Heir of the Sea, King of the Beasts and an animal arena

**Games**
- **Kizuna Isles**: creature-collecting RPG across 15 islands, with a story, battles, a dex, shops and a bond "burst" move
- **Sugarlight**: 3D match-3, 1000 levels
- **Lanternfield**: lane-defence strategy, 1000 levels
- **Block Bloom**: block puzzle with Classic, 500 Journey gardens and a falling-blocks Drop mode
- **Midnight Detectives, Alien Files, The Pale Signal, Case Files**: hand-written mystery cases, with 2D and 3D scenes
- **German Together**: a role-playing A1 course. Talk to characters out loud, retry any step, tick off a checklist, and sit three full mock exams in the official layout. All 12 chapters (60 lessons) are open and voiced; listening and reading are marked exactly, writing and speaking are labelled estimates
- Cards, Sudoku, water sort, two-player table games and more

**Adventures**
- 3D **Around the World**: fly a plane to 12 landmarks, hear a narrated story at each and fill a passport
- Haunted house, myth quest, starship, gardens

**Art**
- **The Grand Gallery**: 3D museum with 529 paintings and eight narrated, zooming stories
- **Painted in Your Name**: famous paintings redrawn from thousands of copies of one name (WebGL instancing), also used as the look of the whole app
- **Manga Studio**: make your own manga with panel layouts, original characters, bubbles, effects and screentones, then save pages as pictures
- Living paintings and petal art

**Platform**
- Android shell (Java) with an over-the-air update system: signed update packs, staged install, rollback
- Maker app that builds a personalised gift APK on the phone (GiftBuilder + apksig)
- End-to-end encrypted gift settings: Firebase only stores encrypted bytes
- An iPhone version as an installable web app

## Project layout

```
app/src/main/java/...      Android shell, native bridge, gift builder
app/src/main/assets/www/   the whole app (HTML/JS/CSS)
  games/                   one HTML file per game
  adv/                     adventures
  js/                      shared code (core, look, levels, 3D kit, drawing kits)
  lib/                     three.js (r128 and r188)
docs/                      guides (PDF and Markdown), pictures, reel
tools/                     update-pack and web builders, checkers, test bots
```

## Building

1. Copy `app/src/main/assets/www/js/fbconfig.example.js` to `fbconfig.js` and add your own Firebase web app values (Auth + Firestore).
2. To sign release builds, put your keystore in `keystore/` along with a `keystore.properties` (`storeFile`, `storePassword`, `keyAlias`, `keyPassword`). Both are git-ignored. Without them the release build is unsigned.
3. `./gradlew assembleRelease`
4. Update pack: `python3 tools/make_pack.py <version> "<title>" "<notes>"` · iPhone build: `python3 tools/make_web.py`

The speech model and native libraries are too large for this repository. Without them the app still builds and lessons fall back to typing.

## Credits

Voices were generated with Supertonic (OpenRAIL-M). Speech recognition: wav2vec2-base-german-cv9 by Oliver Guhr (MIT), ONNX Runtime (MIT). The mock exams are original and not made or approved by the Goethe-Institut.

Space photographs: NASA, ESA, CSA and STScI, credited beside each scene. Star list: HYG Database by David Nash (CC BY-SA 4.0). Constellation lines: d3-celestial by Olaf Frohn (BSD 3-Clause).

Paintings are public-domain images from Wikimedia Commons. three.js is MIT-licensed. Fonts are under the SIL Open Font License. All characters, stories and game designs are original.

Made by Dhruv.
