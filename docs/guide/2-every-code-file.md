# Every code file explained

Guide 2 of 3. This is a reference book: look up a file, read what it does, and see how it works. It covers all 276 code files, about 36,980 lines without the libraries.

## How to read this guide

Each entry shows the path, the number of lines, which pages load the file, what it is for and, where it helps, how it works. The names at the end are the main functions, collected from the code automatically. Use your editor's search to jump to one.

`www/` is short for `app/src/main/assets/www/`, `java/` for the Java folder and `res/` for Android resources.

**A good order for beginners:** `js/core.js`, `js/games.js`, `js/look.js`, then one small game (`js/quick/park.js` with `js/quick/rules.js`), then `js/learn/memory.js`. After that, open whatever interests you.

**Some lines are very long.** The code was written to be small, so several steps can sit on one line. An editor's "format document" command makes them easy to read.

## The Android app (Java)

The phone app is a thin shell. It shows web pages stored inside the app and gives them a few powers a web page does not have: building an app, saving files, recording and speaking.

#### java/MainActivity.java

*672 lines*

The one and only Android screen. It opens a full-screen WebView, serves the app's own files to it, and exposes the native functions the pages call as `G67`.

**How it works.** Pages load from a made-up https address handled by `WebViewAssetLoader`, so web features that need a secure origin (such as encryption) work offline. For each file it first looks in the downloaded update folder, then in the installed app. Any request that is not a bundled file or one of three Google database and sign-in hosts gets a 404. `applyStagedOta()` runs before the page opens: it moves a finished update into place, counts launch attempts, and goes back to the previous version if two launches in a row did not report success. The inner class `Bridge` holds the functions JavaScript can call.

<sub>Main functions: `onCreate`, `pushInsets`, `onSaveInstanceState`, `onWindowFocusChanged`, `onBackPressed`, `onPause`, `onResume`, `onDestroy`, `speech`, `micReady`, `onRequestPermissionsResult`, `mime`, `otaDir`, `rmrf`, `readText`, `writeText`, `voiceEvent`, `applyStagedOta`, `unzipTo`, `giftDir`, `giftResult`, `buildGiftAsync`, `onActivityResult`, `jsCall`, `canMakeGifts`, `buildGift`, `saveGift`, `saveImage`, `shareImage`, `shareText`, `shareGift`, `speak`, `speakLine`, `speakAs`, `recStart`, `recCancel` and 10 more</sub>

#### java/GiftBuilder.java

*401 lines*

Builds a complete, signed gift app on the phone, with no computer and no server.

**How it works.** It copies the installed app file by file, drops the old signature, replaces `gift.js` with the new gift's settings, changes the package name inside the binary manifest, changes the app's visible name in `resources.arsc`, then signs the result with a key made on that phone. The new package name must have the same length as the old one, so the bytes can be swapped without rebuilding the binary file. Files over 8 MB (the speech model) are copied straight through and never held in memory. `buildWeb` makes a zip for iPhone in the same spirit.

<sub>Main functions: `GiftBuilder`, `collect`, `build`, `buildWeb`, `webPut`, `patchManifest`, `resValue`, `patchLabel`, `fitUtf8`, `cesuUnits`, `cesu8`, `replaceAll`, `indexOf`, `put`, `copyBig`, `alignExtra`, `readAll`, `write`, `flush`, `close`, `loadOrCreateKey`, `readFile`, `writeFile`, `selfSignedCert`, `genTime`, `oid`, `seq`, `set`, `concat`, `tlv`</sub>

#### java/Speech.java

*95 lines*

Records one spoken line and runs the German speech model on it, offline.

**How it works.** It records at 16 kHz, refuses clips that are too short, too quiet or distorted, cuts silence from both ends, runs a wav2vec2 network through ONNX Runtime, and gives the letter probabilities to `Aligner`. If anything goes wrong it returns "not sure" with a reason, never a wrong mark.

<sub>Main functions: `model`, `wav`</sub>

#### java/Aligner.java

*73 lines*

Turns letter probabilities into a fair score for each word.

**How it works.** It lines the wanted sentence up with the sound (Viterbi alignment over CTC output), then measures for every word how much better some other letters would explain the same sound. That difference is called the gap. It uses no Android classes, so it can be tested on a computer. Guide 3 walks through it.

<sub>Main functions: `Aligner`, `logSoftmax`, `best`, `free`, `split`, `score`</sub>

## Android build files and settings



#### build.gradle

*2 lines*

Names the Android Gradle plugin version for the whole project.

#### settings.gradle

*8 lines*

Says where libraries may be downloaded from and that the project has one module, `app`.

#### gradle.properties

*4 lines*

Gives Gradle 3 GB of memory and switches on AndroidX.

#### gradle/wrapper/gradle-wrapper.properties

*8 lines*

Fixes the exact Gradle version, so every computer builds with the same one.

#### app/build.gradle

*49 lines*

The app's build recipe: app id, Android versions, signing, shrinking and the four libraries it uses (webkit, core, apksig, ONNX Runtime).

**How it works.** Signing details are read from `keystore/keystore.properties`, which is never committed. Without that file the build still works but the result is unsigned. Web files, sounds and the model are stored uncompressed so they open faster.

#### app/proguard-rules.pro

*6 lines*

Tells the shrinker which classes to keep, mainly those reached by name, such as the bridge methods called from JavaScript.

#### app/src/main/AndroidManifest.xml

*41 lines*

Declares the single screen and the permissions: vibrate, internet, network state and microphone.

**How it works.** Backups are off, so gift settings are not copied to a cloud backup. A `FileProvider` allows sharing a finished gift without opening the app's storage to other apps.

#### res/drawable/splash.xml

*6 lines*

The picture shown for a moment while the app starts.

#### res/mipmap-anydpi-v26/ic_launcher.xml

*6 lines*

Joins the background and foreground layers into the app icon.

#### res/raw/keep.xml

*3 lines*

Stops the resource shrinker from removing things that are only used by name.

#### res/values/colors.xml

*6 lines*

The few colours Android itself needs before the page loads.

#### res/values/strings.xml

*6 lines*

The app's name, plus a spare label. `GiftBuilder` rewrites the spare one with the gift's own name.

#### res/values/themes.xml

*10 lines*

A full-screen dark theme with no title bar.

#### res/values-v31/themes.xml

*11 lines*

The same theme with the Android 12+ splash screen settings.

#### res/xml/file_paths.xml

*3 lines*

Lists the one folder that finished gifts may be shared from.

## The two main pages



#### www/index.html

*463 lines*

The Maker: sign in, see your gifts, create or edit one, preview it, build it and send updates. Inside a gift app it steps aside and opens Home.

**How it works.** The setup is a series of steps (who it is for, how close you are, look, words, games, "made for them"). Every choice goes into one plain object called `cfg`. "Try it" opens the real game with that object, so what you see is what they get. Saving encrypts `cfg` and uploads it. The page also imports `.pack` files, signs them and points chosen gifts at them.

<sub>Main functions: `paintBg`, `setBar`, `backTo`, `clearBack`, `page`, `signin`, `dash`, `settings`, `wizard`, `gchips`, `levels`, `ages`, `stopLive`, `madeStep`, `tryIt`, `gamesList`, `lookStep`, `wordsStep`, `madeSum`, `cleanWords`, `show`, `sample`, `detail`, `updates`, `selfInfo`, `installHere`, `pickTargets`, `tog`</sub>

#### www/home.html

*445 lines*

What the person who receives the gift sees first: a greeting, one featured item, "made for them", "continue playing" and tabs for each kind of game.

**How it works.** It reads the gift through `G.C`, then asks `LOOK` and `G.gameOn` what to show. It has two looks, a paper-and-petals one for personal gifts and a plain one for games only. It also shows the "right now" suggestion and quietly checks for new settings.

<sub>Main functions: `icon`, `open`, `render`, `dot`, `now`, `ghead`, `needWordArt`, `js`, `hero`, `still`, `made`, `youTab`, `tabs`, `setTab`, `webHint`, `exit`, `showStaged`</sub>

#### www/gift.js

*16 lines · loaded by 47 pages*

The gift's identity. Empty (`null`) in the Maker. `GiftBuilder` replaces this file inside each gift app.

**How it works.** On iPhone, where there is no app to rebuild, it reads the id and password from the part of the private link after `#`. Browsers do not send that part to the server.

## The shared core

These files are used by nearly every page. Read them first.

#### www/js/core.js

*166 lines · loaded by 47 pages*

The toolbox, `G`: saving and loading, safe text, seeded random numbers, sound effects, the back button, dialogs, toasts, confetti and the gift profile.

**How it works.** `G.C` is the current gift (first a preview, then a saved update, then the baked-in gift, then plain settings). `G.t` fills in placeholders like `{name}`. `G.rng(text)` gives the same "random" numbers for the same text, which is how level 57 is the same level on every phone. `G.gameOn` decides whether a game is shown. Sounds are made in code with WebAudio, so there are no sound files to load.

<sub>Main functions: `G.load`, `G.save`, `G.esc`, `G.h`, `G.rng`, `G.hash`, `G.pick`, `G.shuffle`, `G.vib`, `ctx`, `tone`, `noise`, `G.sfx`, `G.pushBack`, `G.home`, `G.go`, `G.backOrHome`, `G.bar`, `G.ver`, `G.whatsNew`, `G.sky`, `G.toast`, `G.modal`, `close`, `G.ask`, `G.confetti`, `G.previewing`, `G.cfg`, `G.name`, `G.t`, `G.gameOn`, `G.gameIn`</sub>

#### www/js/games.js

*67 lines · loaded by home.html, index.html*

The register of every game: id, name, one-line description, category, page address, cover and who it suits.

**How it works.** Add a line here and the game shows up in the Maker, on Home and in the right tab.

#### www/js/cloud.js

*324 lines · loaded by home.html, index.html*

Accounts, encryption, uploads and updates. The most security-sensitive web file.

**How it works.** Each gift is locked with AES-256-GCM, using a key stretched from its own password by PBKDF2. The database receives only the scrambled bytes, a random id and a version number. Updates are signed with Ed25519, and the gift app checks both the fingerprint (SHA-256) and the signature before installing. It speaks to Firestore by plain HTTPS, with no Firebase library.

<sub>Main functions: `b64`, `unb64`, `hex`, `C.rand`, `C.sha256`, `pbkdf2`, `aesKey`, `seal`, `open`, `C.giftKey`, `val`, `fields`, `plain`, `req`, `C.get`, `C.put`, `C.acct`, `C.signedIn`, `authCall`, `C.token`, `C.signIn`, `C.signOut`, `C.gifts`, `vaultId`, `C.pullVault`, `C.pushVault`, `C.newGift`, `C.storeLocal`, `C.removeGift`, `C.pushGift`, `C.webLink`, `C.giftJs`, `C.readPack`, `C.publishPack`, `C.sendPackTo`, `next` and 10 more</sub>

#### www/js/fbconfig.example.js

*4 lines*

A template for your own Firebase settings. Copy it to `fbconfig.js`. The real file is ignored by git.

#### www/js/ver.js

*2 lines · loaded by home.html*

The version number, author name and release notes. `make_pack.py` writes it.

#### www/js/look.js

*101 lines · loaded by 29 pages*

Decides how a gift looks and which personal features exist for each relationship.

**How it works.** `L.mode` reduces 13 relationships to five modes: games, partner, family, crush and friendly. `L.allow` is the single place that says whether, for example, coupons or letters may appear. Colours are written to CSS variables, so every page changes at once.

<sub>Main functions: `L.get`, `L.P`, `L.F`, `mix`, `L.apply`, `L.mode`, `L.allow`, `L.whispers`, `L.whisper`, `L.fits`</sub>

#### www/js/tone.js

*110 lines · loaded by 17 pages*

Relationship types, six levels of warmth, and the short lines the app says when you win, lose or open it.

**How it works.** Every type has a maximum warmth, so an acquaintance can never receive a romantic line. Lines are general on purpose. They never claim a memory.

<sub>Main functions: `T.type`, `T.suggest`, `T.me`, `T.line`, `T.daily`, `T.words`</sub>

#### www/js/made.js

*35 lines · loaded by home.html, index.html*

The list of "made for them" items, whom each one fits, and which are on for this gift.

<sub>Main functions: `mode`, `nm`, `M.fit`, `M.start`, `M.demo`, `M.on`, `M.art`</sub>

#### www/js/readymade.js

*22 lines · loaded by games/foryou.html, index.html*

Ready-written letters, "open when" notes, coupons and jar lines for each pairing, which the sender can edit. Generated by `tools/gen_ready.js`, so change the sources instead of this file.

<sub>Main functions: `who`, `R.fill`, `R.call`, `R.set`</sub>

#### www/js/lovewords.js

*126 lines · loaded by 8 pages*

One source for every word the flower, Word Match and gardens may say.

**How it works.** `L.ctx` works out who sends, who receives, their ages and the warmth. `L.phrases` picks the right column of each language row, because many languages change with gender and age. `L.message` gives each of 22,000 petals its own sentence by stepping through the combinations with a large odd jump (7919), so neighbours differ and nothing repeats.

<sub>Main functions: `repl`, `L.ctx`, `L.modes`, `side`, `partner`, `fam`, `L.phrases`, `L.message`, `low`, `L.title`, `L.speak`</sub>

#### www/data/lw.js

*398 lines · loaded by 8 pages*

The phrases themselves, language by language, with a column for each pairing of sender and receiver. Data only, read by `lovewords.js`.

#### www/js/famwords.js

*3 lines · loaded by games/foryou.html*

Family phrases in many languages, split by elder or younger and by gender. Data only.

#### www/js/levels.js

*127 lines · loaded by games/blocks.html, games/lantern.html, games/sugar.html*

The scrolling level map and the start and result sheets shared by the games with many levels, plus star saving.

**How it works.** Worlds have their own colours and scenery. Only the worlds near the screen are drawn, so a 1,000-level map stays light.

<sub>Main functions: `LV.data`, `LV.record`, `LV.totalStars`, `LV.starStr`, `LV.sheet`, `close`, `LV.map`, `world`, `render`, `play`</sub>

#### www/js/rulebook.js

*163 lines · loaded by 8 pages*

The in-game rule books. One floating button, with short pages and small drawings for each game.

<sub>Main functions: `cd`, `row`, `col`, `arrow`, `chip`, `grid`, `RB.open`, `close`, `render`, `idx`, `upd`, `RB.first`, `RB.button`, `RB.float`, `RB.attach`, `go`</sub>

#### www/js/now.js

*36 lines · loaded by home.html*

The "right now" suggestion. A small model that learns which game you open at which time.

**How it works.** Five clues, five weights and a softmax. It tests itself against a plain "most played" list on your own history and says nothing unless it is ahead. Guide 3 has the details and an honest table of results.

<sub>Main functions: `bucket`, `wknd`, `fresh`, `feat`, `rank`, `top`, `learn`, `back`, `better`, `pick`</sub>

#### www/js/voice.js

*62 lines · loaded by games/museum.html, games/world3d.html*

Reads text aloud through the phone's own voice or the browser's.

**How it works.** It splits text into sentences, remembers where it is, and can pause and continue. It chooses a voice by language.

<sub>Main functions: `split`, `pickWeb`, `words`, `next`, `done`, `V.say`, `V.stop`, `V.pause`, `V.resume`, `V.speaking`, `V.lines`, `V.index`</sub>

#### www/js/deepzoom.js

*91 lines · loaded by 8 pages*

One camera for every 3D scene that can be explored: drag to turn, pinch toward the exact spot under your fingers, double tap to fly there.

**How it works.** It finds the 3D point under the middle of your fingers and keeps that point still while the distance changes. When a tap hits something, the turning point moves to that depth, so you circle what you are looking at.

<sub>Main functions: `max`, `cl`, `ease`, `basis`, `Z.eye`, `size`, `under`, `anchor`, `scaleAt`, `settle`, `mid`, `hitAt`, `up`, `Z.dive`, `Z.flyTo`, `Z.home`, `Z.zoomBy`, `Z.busy`, `Z.flying`, `Z.isFar`, `Z.update`</sub>

#### www/js/g3d.js

*220 lines · loaded by games/lantern.html, games/sugar.html*

A small 3D kit on top of three.js: a stage with lights, soft tweens, glossy materials, rounded boxes, glow sprites and sparks.

**How it works.** Tweens can be awaited, so a game can write "move, then clear, then fall" as three lines.

<sub>Main functions: `G3.tween`, `get`, `G3.wait`, `G3.tweenP`, `G3.killTweens`, `G3.busy`, `G3.step`, `G3.env`, `panel`, `G3.glossy`, `G3.matte`, `G3.roundBox`, `G3.canvasTex`, `G3.textSprite`, `G3.stage`, `size`, `loop`, `G3.gradientBg`, `dot`, `G3.sparks`, `G3.noise2`, `f`, `gr`</sub>

## Kizuna Isles, the creature adventure

The rules are kept apart from the drawing. `kzcore.js` can play a full battle with no screen, which is how the test bot plays thousands of them.

#### www/js/kzcore.js

*331 lines · loaded by games/kizuna.html*

All the rules: 16 types, 144 moves, 500 species, levels, battles, charming and the 15 islands.

**How it works.** Species are generated from a fixed seed at start-up, so the file stays small and every phone gets the same 500. `KZ.turn` plays one turn and returns a list of events such as "move", "faint" or "level". The page only has to act them out.

<sub>Main functions: `rng`, `pick`, `KZ.effAll`, `KZ.move`, `KZ.tmove`, `cap`, `mixc`, `KZ.learnset`, `KZ.stat`, `KZ.xpFor`, `KZ.make`, `KZ.recalc`, `KZ.heal`, `KZ.battle`, `KZ.nobuff`, `mult`, `KZ.damage`, `KZ.cur`, `KZ.aiMove`, `KZ.turn`, `speed`, `KZ.settle`, `KZ.giveXp`, `KZ.evolve`, `KZ.habitat`, `KZ.wild`, `KZ.guardian`, `KZ.STARTERS`</sub>

#### www/js/kzmodel.js

*240 lines · loaded by games/kizuna.html*

Draws every creature and trainer in 3D from a short recipe (body plan, colours, ears, tail, horns, wings).

**How it works.** Simple shapes are joined and shaded in flat steps like a cartoon, with a dark outline made by drawing a slightly larger copy inside out.

<sub>Main functions: `gradMap`, `M.toon`, `ink`, `part`, `cone`, `cyl`, `eyeT`, `eye`, `M.creature`, `legs`, `earsOn`, `hornsOn`, `maneOn`, `tailOn`, `wingsOn`, `face`, `spotsOn`, `M.trainer`, `M.snap`</sub>

#### www/js/kzmeta.js

*85 lines · loaded by games/kizuna.html*

Trainer titles, tournament cups and rival teams.

<sub>Main functions: `M.rank`, `M.cupRounds`, `M.team`, `M.lore`</sub>

#### www/js/kzlore.js

*90 lines · loaded by games/kizuna.html*

Story notes and island legends found while exploring. Text only.

#### www/js/kzstory.js

*123 lines · loaded by games/kizuna.html*

The main story, scene by scene, with choices.

#### www/games/kizuna.html

*1,393 lines*

The game itself: walking the islands, talking, battles, shops, the creature book and saving.

**How it works.** `buildIsle` makes an island from its theme: ground from smooth noise, a winding path, trees, a town, a shrine and grass patches where wild creatures appear. Battles send the player's choice to `KZ.turn` and play back the events one by one with cameras and particles.

<sub>Main functions: `fresh`, `P`, `save`, `hud`, `lead`, `dexCount`, `flash`, `fade`, `banner`, `tween`, `wait`, `Particles`, `skyTex`, `mixc`, `npcSpec`, `whoSpec`, `talk`, `closeDlg`, `ask`, `checkRank`, `karma`, `pathX`, `makeH`, `G3noise`, `tree`, `torii`, `house`, `shrine`, `excl`, `buildIsle`, `grassAt`, `blob`, `addNpc`, `spawnWild`, `disposeScene`, `mv` and 96 more</sub>

## Sugarlight, the match-3



#### www/js/m3core.js

*424 lines · loaded by games/sugar.html*

The rules of the match-3 with no drawing: level design, swapping, chain reactions, falling, specials, hints and stars.

**How it works.** `M3.spec(level)` designs a level from its number. `M3.move` returns the steps to animate. If no move is left, the board shuffles itself until there is one.

<sub>Main functions: `rng`, `M3.spec`, `cellOk`, `mirror`, `M3.create`, `newTile`, `topCell`, `kAt`, `pickNoMatch`, `count`, `M3.clone`, `M3.progress`, `M3.won`, `M3.starsFor`, `movable`, `adj`, `swapRaw`, `M3.validMoves`, `isGood`, `lineAt`, `hasMove`, `M3.move`, `M3.settle`, `allTiles`, `key`, `addHit`, `mostColor`, `comboHits`, `lineHit`, `findGroups`, `cascade`, `clearStep`, `resolveFall`, `mv`, `canFillFromAbove`, `countSeeds` and 4 more</sub>

#### www/js/m3moves.js

*2 lines · loaded by games/sugar.html*

A table with the number of moves for each of the 1,000 levels, measured by a bot (`tools/m3bot.js`).

#### www/games/sugar.html

*494 lines*

The 3D board, sweets, effects, touch input and level flow. It animates the steps the core returns, one at a time.

<sub>Main functions: `makeTile`, `makeIcons`, `snap`, `pos`, `clearView`, `fit`, `build`, `addTile`, `setFrost`, `setCrate`, `setLock`, `goalHTML`, `fmt`, `hud`, `popText`, `play`, `stepAnim`, `tileAt`, `beam`, `bar`, `ring`, `fade`, `cellFrom`, `setSel`, `tryMove`, `after`, `useHammer`, `M3.smash`, `showHint`, `clearHint`, `goalText`, `tip`, `start`, `intro`, `toMap`, `finish` and 2 more</sub>

## Lanternfield, the lane defence



#### www/js/ldcore.js

*279 lines · loaded by games/lantern.html*

The rules: 14 defenders, 11 kinds of Murk, waves, shots, lanterns, and a bot that can play.

**How it works.** `LD.step(g, dt)` moves the whole battle forward by a slice of time and records events for the page to draw.

<sub>Main functions: `rng`, `LD.spec`, `pick`, `LD.create`, `LD.canPlant`, `LD.plant`, `LD.dig`, `LD.collect`, `spawnEnemy`, `damage`, `front`, `LD.step`, `lastPlantCol`, `firstPlantCol`, `LD.progress`, `LD.stars`, `LD.botLoadout`, `LD.botAct`, `dps`, `has`, `tryPlant`, `LD.simulate`</sub>

#### www/js/ldmult.js

*2 lines · loaded by games/lantern.html*

How strong each level's waves are, measured by the bot and then made 15% easier.

#### www/js/ldlore.js

*68 lines · loaded by games/lantern.html*

World names, short story lines and tips.

#### www/games/lantern.html

*516 lines*

The 3D field, models, tray, shovel, weather and level flow.

<sub>Main functions: `W`, `buildField`, `lampPost`, `spiritLantern`, `eyes`, `glowEyes`, `leaves`, `glowSprite`, `makeDef`, `blob`, `tendrils`, `makeEnemy`, `makeIcons`, `snap`, `clearActors`, `addMote`, `removeMote`, `handle`, `flash`, `dissolve`, `ringFx`, `beamFx`, `fireCart`, `banner`, `bar`, `hud`, `buildTray`, `setDig`, `setGhost`, `actFor`, `pre`, `loadout`, `body`, `wire`, `begin`, `guard` and 4 more</sub>

## Block and table games



#### www/games/blocks.html

*289 lines*

Block Bloom, with three ways to play: Classic, a 500-garden Journey, and a falling-blocks Drop mode.

**How it works.** `anyFit` checks whether any piece in the tray can still go anywhere. That decides when a game is over. In Drop mode a piece waits a moment before it locks, so there is time to slide it.

<sub>Main functions: `save`, `rnd`, `size`, `shade`, `rr`, `tile`, `hubText`, `burst`, `pop`, `fx`, `wt`, `pickShape`, `fits`, `anyFit`, `deal`, `layout`, `trayPos`, `startPlace`, `hudText`, `place`, `stuck`, `endPlace`, `finishJourney`, `drawPlace`, `pickTray`, `moveDrag`, `nextShape`, `dLayout`, `dFits`, `spawn`, `startDrop`, `dHud`, `rotate`, `shift`, `soft`, `hard` and 9 more</sub>

#### www/games/cards.html

*548 lines*

Four solitaires on one engine: Klondike, FreeCell, Spider and Summit.

**How it works.** The engine handles dealing, dragging, undo and automatic moves. Each game only supplies its own rules for what may be picked up and where it may go. Undo stores a copy of the card positions before each move.

<sub>Main functions: `menu`, `levels`, `draw`, `mkCard`, `deck`, `pile`, `sizeSlots`, `styleCard`, `layout`, `move`, `snap`, `undo`, `flipTops`, `top`, `endDrag`, `glow`, `autoMove`, `rank`, `settle`, `autoFinish`, `hint`, `save`, `win`, `clear`, `exitGame`, `start`, `alt`, `foundOk`, `seqAlt`, `SETUP.klondike`, `SETUP.freecell`, `maxRun`, `isSorted`, `SETUP.spider`, `run`, `SETUP.summit` and 4 more</sub>

#### www/games/sudoku.html

*165 lines*

1,000 sudokus made on the phone. Every one has exactly one answer.

**How it works.** It fills a grid by trial and backtracking, then removes numbers in mirrored pairs. After each removal it counts answers and puts the pair back if there would be more than one. Clues go from 44 at level 1 to about 24.

<sub>Main functions: `fill`, `ok`, `go`, `count`, `cand`, `make`, `start`, `diff`, `push`, `put`, `peers`, `draw`, `unitDone`, `completeUnit`, `save`, `check`, `menu`, `drawM`</sub>

#### www/games/water.html

*224 lines*

Potion Sort. Pour colours between tubes until each tube holds one colour.

**How it works.** Each level is a random mix that a search has already solved, so none is impossible. The search ignores the order of the tubes, which saves it from checking the same position many times.

<sub>Main functions: `resize`, `spec`, `make`, `canPour`, `pour`, `solvable`, `key`, `done`, `dfs`, `place`, `tubePath`, `drawTube`, `shade`, `frame`, `ease`, `hitTube`, `afterPour`, `save`, `start`, `win`, `menu`, `draw`</sub>

#### www/games/duel.html

*234 lines*

Games for two on one phone: Four in a Row, Dots & Boxes and a reflex game. The first two can also be played against the phone.

**How it works.** The Four in a Row opponent looks several moves ahead with minimax and skips branches that cannot change the result.

<sub>Main functions: `save`, `inGame`, `menu`, `names`, `header`, `result`, `c4`, `hd`, `rowFor`, `drop`, `line`, `score`, `mm`, `ai`, `dots`, `draw`, `sides`, `adj`, `play`, `allMoves`, `tap`, `paint`, `round`, `hit`, `msg`</sub>

#### www/games/match.html

*50 lines*

Word Match. Find pairs of phrases and what they mean, using words that suit the person.

<sub>Main functions: `deal`, `r`, `stat`, `flip`, `end`</sub>

#### www/js/pickup.js

*57 lines · loaded by games/pickup.html*

Pick up!: catch the good things, avoid the wrong ones. Drawing, speed and score.

<sub>Main functions: `size`, `rr`, `el`, `hand`, `heart`, `back`, `guy`, `item`, `spawn`, `pop`, `bub`, `miss`, `hud`, `frame`, `play`, `end`</sub>

#### www/games/pickup.html

*15 lines*

The page that loads `pickup.js`.

## Quick games

Eight short games that share one frame. The five puzzles share their rules with the program that makes and proves the levels.

#### www/js/quick/quick.js

*49 lines · loaded by 8 pages*

The frame: start and end sheets, level map, best scores, lives and small helpers.

<sub>Main functions: `el`, `Q.make`, `Q.best`, `Q.save`, `Q.count`, `goals`, `next`, `card`, `run`, `map`, `Q.hud`, `Q.lives`, `Q.flash`, `Q.over`, `Q.done`, `Q.canvas`, `Q.spr`, `Q.rr`</sub>

#### www/js/quick/scene.js

*12 lines · loaded by games/crowd.html, games/roofs.html*

A shared 3D stage with a sky, a light and shadows.

<sub>Main functions: `Q.stage`, `size`</sub>

#### www/js/quick/rules.js

*58 lines · loaded by games/bolts.html, games/crowd.html, games/park.html, games/pins.html, games/tower.html*

The rules and solvers for the five puzzles. The game and `tools/gen_quick.js` load this same file, so a level the solver finished can be finished by a player.

#### www/js/quick/pins.js

*53 lines · loaded by games/pins.html*

Pull the Pin. Pull pins in the right order so gold reaches the hero and lava does not.

<sub>Main functions: `room`, `size`, `lay`, `paint`, `door`, `make`, `settle`, `pull`, `mid`, `puff`, `react`, `R.solve2`, `el`, `hero`, `beast`, `draw`, `start`</sub>

#### www/js/quick/tower.js

*48 lines · loaded by games/tower.html*

Tower of Numbers. Beat smaller numbers, add them to yours, and grow.

<sub>Main functions: `size`, `tx`, `home`, `el`, `num`, `hero`, `foe`, `eyes`, `glow`, `lab`, `draw`, `burst`, `go`, `hud`, `start`</sub>

#### www/js/quick/crowd.js

*40 lines · loaded by games/crowd.html*

Crowd Run. Choose the gate that leaves you with the bigger crowd.

<sub>Main functions: `person`, `mesh`, `build`, `lbl`, `gate`, `cloud`, `setN`, `tagN`, `start`, `put`, `pack`, `tick`, `lose`</sub>

#### www/js/quick/park.js

*37 lines · loaded by games/park.html*

Car Park. Slide cars out of the way so the red one can leave.

<sub>Main functions: `size`, `el`, `paint`, `sh`, `car`, `draw`, `hud`, `won`, `put`, `start`</sub>

#### www/js/quick/bolts.js

*29 lines · loaded by games/bolts.html*

Nuts & Bolts. Move bolts so the planks fall.

<sub>Main functions: `size`, `at`, `el`, `sh`, `paint`, `plank`, `bolt`, `draw`, `hud`, `mv`, `start`</sub>

#### www/js/quick/roofs.js

*64 lines · loaded by games/roofs.html*

Rooftop Run. A 3D runner over rooftops: change lane, jump, slide.

**How it works.** Obstacles come in rows that are removed once they pass behind the camera. Speed grows slowly.

<sub>Main functions: `box`, `mat`, `roof`, `ball`, `thing`, `city`, `cityMove`, `lanterns`, `hero`, `arc`, `row`, `speed`, `reset`, `hud`, `hurt`, `end`, `act`, `pose`</sub>

#### www/js/quick/skies.js

*48 lines · loaded by games/skies.html*

Paper Skies. A flying shooter made of folded-paper shapes.

<sub>Main functions: `fold`, `sh`, `el`, `dragon`, `size`, `cloud`, `add`, `wave`, `burst`, `hud`, `hurt`, `draw`, `kill`</sub>

#### www/js/quick/slice.js

*56 lines · loaded by games/slice.html*

Slice. Cut flying fruit with a finger.

**How it works.** A cut counts when the line between two finger positions passes through the fruit's circle. The two halves keep the angle of the cut.

<sub>Main functions: `ball`, `mix`, `skin`, `face`, `size`, `toss`, `wave`, `juice`, `cut`, `move`, `hud`, `end`, `draw`, `bee`, `ln`</sub>

#### www/games/pins.html

*9 lines*

Page for Pull the Pin.

#### www/games/tower.html

*9 lines*

Page for Tower of Numbers.

#### www/games/crowd.html

*11 lines*

Page for Crowd Run.

#### www/games/park.html

*9 lines*

Page for Car Park.

#### www/games/bolts.html

*9 lines*

Page for Nuts & Bolts.

#### www/games/roofs.html

*11 lines*

Page for Rooftop Run.

#### www/games/skies.html

*9 lines*

Page for Paper Skies.

#### www/games/slice.html

*9 lines*

Page for Slice.

#### www/data/quick/pins.js

*2 lines · loaded by games/pins.html*

80 levels for Pull the Pin. Made by `gen_quick.js`.

#### www/data/quick/tower.js

*2 lines · loaded by games/tower.html*

80 levels for Tower of Numbers.

#### www/data/quick/crowd.js

*2 lines · loaded by games/crowd.html*

60 levels for Crowd Run.

#### www/data/quick/park.js

*2 lines · loaded by games/park.html*

100 levels for Car Park.

#### www/data/quick/bolts.js

*2 lines · loaded by games/bolts.html*

80 levels for Nuts & Bolts. The first seven are gentle ones from `gen_bolts_easy.js`.

## Battles: animals, king and sea



#### www/js/arena/logic.js

*113 lines · loaded by games/arena.html*

How two animals fight, with no drawing. The place, time, weather and one "clever find" change their numbers.

**How it works.** `L.fit` turns an animal plus the conditions into fighting numbers and writes down why. `L.step` moves the fight forward. `L.odds` runs many quick fights to estimate the chances, and `L.reasons` turns the notes into a sentence after the fight.

<sub>Main functions: `a`, `L.fit`, `rng`, `cl`, `L.start`, `set`, `push`, `land`, `L.step`, `L.quick`, `L.odds`, `L.reasons`</sub>

#### www/js/arena/beasts.js

*64 lines · loaded by games/arena.html, games/sea.html*

3D models of animals and of mythical beasts such as the hydra and the minotaur.

<sub>Main functions: `tube`, `dots`, `mane`, `B.lion`, `B.bear`, `B.rhino`, `B.wolf`, `B.cheetah`, `B.bull`, `B.croc`, `B.gorilla`, `B.eagle`, `B.get`, `B.nemean`, `B.hydra`, `B.minotaur`, `B.cerberus`, `B.crown`</sub>

#### www/js/arena/view.js

*71 lines · loaded by games/arena.html*

The arena scene: ground, trees, weather, camera, dust and animation poses.

<sub>Main functions: `V.size`, `soft`, `tree`, `V.build`, `V.add`, `V.puff`, `V.wave`, `V.shake`, `V.pose`, `V.look`, `V.frame`, `V.bolt`</sub>

#### www/js/arena/arena.js

*64 lines · loaded by games/arena.html*

Animal Arena: choose two animals and the conditions, guess, watch, and read why it ended that way.

<sub>Main functions: `gone`, `env`, `save`, `scene`, `mk`, `chips`, `fname`, `setup`, `draw`, `finds`, `call`, `fight`, `over`, `events`, `result`, `loop`</sub>

#### www/js/arena/king.js

*104 lines · loaded by games/arena.html*

King of the Beasts: you play a lion through trials based on old myths, with strikes, dodges and a roar.

<sub>Main functions: `hearts`, `tale`, `start`, `pre`, `stage`, `crown`, `fight`, `mv`, `draw`, `strike`, `dodge`, `roar`, `hurt`, `good`, `finish`, `after`, `hitP`, `ai`, `song`, `sing`, `hydra`, `hydraPose`, `line`, `spot`, `clear`, `player`, `target`, `blow`, `loop`</sub>

#### www/js/arena/sea.js

*132 lines · loaded by games/sea.html*

Heir of the Sea: an original story about a child of the sea, with swimming, light, a trident and two bosses.

<sub>Main functions: `size`, `world`, `person`, `trident`, `makeHero`, `swimPose`, `puff`, `ring`, `tale`, `menu`, `chip`, `pre`, `stage`, `jelly`, `boss`, `play`, `mv`, `draw`, `dash`, `light`, `call`, `orb`, `hurt`, `finish`, `after`, `choice`, `ending`, `boss2`, `spot`, `god`, `strike`, `step`, `loop`</sub>

#### www/games/arena.html

*16 lines*

Page for the arena and, with `?m=king`, for King of the Beasts.

#### www/games/sea.html

*15 lines*

Page for Heir of the Sea.

## Mysteries



#### www/js/casegen.js

*205 lines · loaded by games/cases.html*

Writes a fair murder case from a number. The same number always gives the same case.

**How it works.** It picks a place, a victim, suspects and one of five ways the culprit's story can fail. Innocent people's stories are backed up by another document. The culprit's story is broken by exactly one record. Guide 3 explains it.

<sub>Main functions: `fmt`, `CG.make`, `title`, `cap`, `knowsLine`, `motiveLine`, `motiveEnd`</sub>

#### www/games/casebook.html

*66 lines*

Watch Casebook: 1,000 cases made by `casegen.js`.

#### www/games/cases.html

*318 lines*

Case Files: hand-written cases read as documents. To solve one you name who, why, and the line that proves it.

<sub>Main functions: `at`, `save`, `nSolved`, `stars`, `rank`, `drawList`, `quip`, `openCase`, `leaveCase`, `closeCase`, `tabsList`, `drawTabs`, `ord`, `clean`, `drawDoc`, `updN`, `lineText`, `keyId`, `openSheet`, `closeSheet`, `pick`, `solved`, `docu`, `show`, `finish`</sub>

#### www/js/cases/night.js

*178 lines · loaded by games/cases.html*

Twelve Night Files about unexplained events.

#### www/js/mfscene.js

*69 lines · loaded by games/files.html*

Paints the backgrounds and mood of the anime-style cases.

#### www/games/files.html

*343 lines*

One engine for Midnight Detectives, The Pale Signal and Alien Files: scenes, clues, interviews, a notebook and an accusation.

**How it works.** In an interview you present a clue against a statement. The game checks it against the clue the writer marked as the contradiction. Saves are shared and case ids never change, so old progress survives updates.

<sub>Main functions: `save`, `spec`, `pic`, `P`, `menu`, `recap`, `hero`, `grad`, `glow`, `man`, `show`, `type`, `open`, `scene`, `hud`, `tip`, `bar`, `pickClue`, `sheet`, `notebook`, `paintBg`, `setPor`, `say`, `talk`, `leave`, `menuQ`, `present`, `react`, `intro`, `cap`, `pickLine`, `wait`, `proof`, `judge`, `solved`, `after` and 1 more</sub>

#### www/js/anime.js

*336 lines · loaded by games/files.html, games/kizuna.html, games/villa.html*

Draws original anime-style portraits as SVG from a short description: hair, eyes, mood and outfit.

<sub>Main functions: `rng`, `hx`, `mix`, `dk`, `lt`, `lock`, `hairParts`, `bodyPath`, `outfitSVG`, `fill`, `eye`, `mouth`, `build`, `A.portrait`, `draw`, `breathe`, `A.dataURL`</sub>

#### www/js/face.js

*153 lines · loaded by games/casebook.html, games/saga.html*

Softer painted portraits that blink and move their lips, used by the narrated story.

<sub>Main functions: `shade`, `F.svg`, `eye`, `brow`, `F.portrait`, `draw`, `blinkLoop`, `P.set`, `P.talk`, `P.stop`, `P.kill`, `F.toCanvas`</sub>

#### www/js/story.js

*428 lines · loaded by games/casebook.html, games/saga.html*

A story engine: dialogue, choices, evidence, puzzles, chapters, saving and recorded voices.

**How it works.** A chapter is a list of steps such as say, ask, show or puzzle. The engine runs them in order, and choices jump to a label. Each line's sound file is found from a fingerprint of the speaker and text.

<sub>Main functions: `fnv`, `E.lineId`, `wait`, `tapOnce`, `save`, `esc`, `E.start`, `menuMain`, `begin`, `run`, `label`, `seq`, `cond`, `step`, `showP`, `hideP`, `hideBox`, `playVoice`, `say`, `chapter`, `fx`, `gainEv`, `bigCard`, `evList`, `sheet`, `close`, `notebook`, `menu`, `codex`, `onPick`, `hud`, `investigate`, `interro`, `pickEv`, `board`, `cipher` and 3 more</sub>

#### www/js/scene3d.js

*223 lines · loaded by games/casebook.html, games/files.html, games/saga.html*

3D rooms for the story, with things to find and hints.

<sub>Main functions: `gradMap`, `mat`, `outline`, `shadeHex`, `sparkTex`, `dotTex`, `wallTex`, `X.create`, `add`, `S.load`, `S.mode`, `S.found`, `S.showClues`, `S.hint`, `S.lookAt`, `S.setView`, `S.water`, `S.drift`, `xy`, `onDown`, `onMove`, `onUp`, `resize`, `ease`, `S.pause`, `loop`, `S.dispose`</sub>

#### www/story/book1.js

*477 lines · loaded by games/casebook.html, games/saga.html*

The Salt Ledger, book one: the complete script.

#### www/story/cases.js

*366 lines · loaded by games/casebook.html*

Three shorter cases for the same engine.

<sub>Main functions: `cast`</sub>

#### www/games/saga.html

*35 lines*

The page that runs The Salt Ledger.

#### www/audio/b1/index.js

*1 lines · loaded by games/saga.html*

List of recorded lines for book one, so the engine knows which exist.

#### www/audio/c1/index.js

*1 lines · loaded by games/casebook.html*

Recorded lines for story case 1.

#### www/audio/c2/index.js

*1 lines · loaded by games/casebook.html*

Recorded lines for story case 2.

#### www/audio/c3/index.js

*1 lines · loaded by games/casebook.html*

Recorded lines for story case 3.

#### www/js/cases/c1.js

*145 lines · loaded by games/cases.html*

 Hand-written cases for Case Files.

**How it works.** A case is data: documents, suspects, reasons, hints and an ending. A line that starts with `*` is the proof.

#### www/js/cases/c2.js

*144 lines · loaded by games/cases.html*

The Case Files, 11 to 20. Hand-written cases for Case Files.

#### www/js/cases/c3.js

*144 lines · loaded by games/cases.html*

The Case Files, 21 to 30. Hand-written cases for Case Files.

#### www/js/cases/c4.js

*144 lines · loaded by games/cases.html*

The Case Files, 31 to 40. Hand-written cases for Case Files.

#### www/js/cases/c5.js

*146 lines · loaded by games/cases.html*

The Case Files, 41 to 50. The last three are one story. Hand-written cases for Case Files.

#### www/js/mf/m1.js

*323 lines · loaded by games/files.html*

Murder Files I · Small Hours (1–20) Twenty detective cases.

**How it works.** Each case lists its scene, clues, people with statements, contradictions, hints and the solution.

#### www/js/mf/m2.js

*324 lines · loaded by games/files.html*

Murder Files II · Old Money (21–40) Twenty detective cases.

#### www/js/mf/m3.js

*325 lines · loaded by games/files.html*

Murder Files III · Blood and Stage (41–60) Twenty detective cases.

#### www/js/mf/m4.js

*324 lines · loaded by games/files.html*

Murder Files IV · Cold Water (61–80) Twenty detective cases.

#### www/js/mf/m5.js

*324 lines · loaded by games/files.html*

Murder Files V · The Last Room (81–100) Twenty detective cases.

#### www/js/mf/x1.js

*344 lines · loaded by games/files.html*

The Pale Signal I · The First Light (1–20). Bureau 9: the office that files what cannot be filed. Twenty strange cases.

**How it works.** Each case lists its scene, clues, people with statements, contradictions, hints and the solution.

#### www/js/mf/x2.js

*344 lines · loaded by games/files.html*

The Pale Signal II · Static (21–40) Twenty strange cases.

#### www/js/mf/x3.js

*344 lines · loaded by games/files.html*

The Pale Signal III · The Garden (41–60) Twenty strange cases.

#### www/js/mf/x4.js

*344 lines · loaded by games/files.html*

The Pale Signal IV · Meridian (61–80) Twenty strange cases.

#### www/js/mf/x5.js

*344 lines · loaded by games/files.html*

The Pale Signal V · The Pale Signal (81–100) Twenty strange cases.

## Moonlit Villa



#### www/games/villa.html

*470 lines*

A dating-show story for partners: a short season told day by day, with original characters, choices that change how each person feels.

**How it works.** Every character has a score for you. Challenges, dates and choices raise or lower it, and pairings and endings are decided from those scores.

<sub>Main functions: `fresh`, `save`, `C`, `nm`, `stage`, `emo`, `say`, `A`, `lines`, `choose`, `floatTxt`, `addAff`, `title`, `hud`, `nextBeat`, `playBeat`, `pickSpark`, `sheet`, `thumb`, `pickPerson`, `creator`, `host`, `recouple`, `quiz`, `heartRush`, `dumped`, `ending`, `run`, `guard`, `start`</sub>

#### www/js/villacast.js

*36 lines · loaded by games/villa.html*

The characters: names, looks and personalities.

#### www/js/villaarcs.js

*146 lines · loaded by games/villa.html*

Each character's own story, beat by beat.

#### www/js/villabg.js

*154 lines · loaded by games/villa.html*

Paints the villa, the sea, palms, lights and stars.

<sub>Main functions: `rng`, `grad`, `glow`, `palm`, `lights`, `sea`, `stars`, `villa`, `pool`, `V.start`, `size`, `frame`</sub>

## Art and flowers



#### www/js/flower.js

*586 lines · loaded by games/flower.html, index.html*

22,000 Little Words: a sunflower, rose, tulip, bouquet, heart and name made of readable words.

**How it works.** All words live in one picture (an atlas). Every petal is the same tiny rectangle drawn 22,000 times by the graphics chip, each with its own position and word. Shapes melt into each other because the chip is given both positions and mixes them. When frames get slow, the resolution drops one step.

<sub>Main functions: `lerp`, `clamp`, `ease`, `rgb`, `rnd`, `hex`, `mixc`, `pack`, `norm`, `Builder`, `headXf`, `headDir`, `leafPoints`, `genSunflower`, `genRose`, `xf`, `stemLine`, `cupHead`, `roseHead`, `discHead`, `strapLeaf`, `genTulip`, `genBouquet`, `genScatter`, `inside`, `genName`, `mount`, `rows`, `atlas`, `putAtlas`, `langs`, `comp`, `link`, `buf`, `bind`, `unbind` and 30 more</sub>

#### www/games/flower.html

*62 lines*

Page for the flower: loading, buttons, captions and reading aloud.

<sub>Main functions: `ui`, `num`, `shut`, `fallback`, `hint`</sub>

#### www/js/wordart.js

*232 lines · loaded by games/wordart.html*

Famous paintings redrawn from thousands of small words or one name.

**How it works.** It reads the colour of the painting at each point and places a word there in that colour, row by row. Brighter parts come slightly forward, and a shader adds slow swirls.

<sub>Main functions: `hex3`, `mount`, `add`, `attr`, `under`, `loadImg`, `painting`, `words`, `setSide`, `build`, `info`, `go`, `fit`, `toward`, `up`, `tap`, `frame`, `clean`</sub>

#### www/games/wordart.html

*51 lines*

Page for Written in Love and Painted in Your Name.

#### www/js/namebg.js

*69 lines · loaded by 11 pages*

Makes the name paintings used behind menus, keeps them, and can share or save them.

<sub>Main functions: `N.clean`, `N.of`, `img`, `N.paint`, `N.set`, `N.story`, `N.share`, `N.save`</sub>

#### www/js/living.js

*107 lines · loaded by games/living.html, games/petals3d.html*

Living Paintings: old masterpieces that move gently.

**How it works.** A small shader bends the picture with waves and swirls that are only strong in chosen parts, such as sky or water. Snow, embers or petals are drawn on top.

<sub>Main functions: `L.mount`, `sh`, `v3`, `size`, `np`, `parts`, `frame`, `L.today`</sub>

#### www/games/living.html

*56 lines*

Page for Living Paintings.

<sub>Main functions: `show`</sub>

#### www/games/art.html

*161 lines*

Petal Gallery: four scenes made of words on a flat canvas.

<sub>Main functions: `resize`, `start`, `word`, `petal`, `starry`, `field`, `ground`, `lilies`, `wave`</sub>

#### www/games/bloom.html

*221 lines*

Bloom Studio: a 3D rose bouquet, a blossom tree and a name written in stars.

<sub>Main functions: `wordSprite`, `pointsMat`, `look`, `clear`, `bouquet`, `tree`, `stars`, `sample`, `caption`, `go`, `loop`</sub>

#### www/js/petals.js

*63 lines · loaded by games/foryou.html*

Falling petals that gather into a phrase.

<sub>Main functions: `P.mount`, `targets`, `wrap`, `size`, `sprite`, `petal`, `frame`</sub>

#### www/games/petals3d.html

*153 lines*

Petal Museum: paintings, monuments and words built from 3D petals that scatter and return.

<sub>Main functions: `size`, `fill`, `painting`, `monument`, `words`, `setTarget`, `show`, `scatter`, `fit`, `frame`</sub>

#### www/js/monuments.js

*153 lines · loaded by games/petals3d.html, games/world3d.html*

Twelve landmarks as simple 3D shapes, plus evenly spread points on their surface for the petals.

<sub>Main functions: `M`, `add`, `box`, `cyl`, `sph`, `cone`, `beam`, `V`, `B.eiffel`, `B.taj`, `B.giza`, `B.colosseum`, `B.bigben`, `B.pisa`, `B.liberty`, `B.opera`, `B.wall`, `hy`, `B.pagoda`, `B.goldengate`, `B.indiagate`, `MON.build`, `MON.sample`</sub>

#### www/js/mangadraw.js

*296 lines · loaded by games/manga.html*

The drawing kit for Manga Studio: characters, scenes, tones, speech bubbles, effects and panel layouts.

<sub>Main functions: `ln`, `ell`, `shade`, `MD.char`, `drawBody`, `eyeOpen`, `arcEye`, `heart`, `face`, `hairFront`, `rnd`, `MD.scene`, `grad`, `cloud`, `tree`, `MD.tone`, `wrap`, `MD.bubble`, `MD.mark`, `MD.sfx`, `grid`, `MD.panelPoly`, `MD.bbox`, `MD.inPoly`, `MD.itemSize`, `MD.drawItem`, `MD.renderPage`</sub>

#### www/games/manga.html

*333 lines*

Manga Studio: library, editor, character maker, reader and picture export.

**How it works.** A page is saved as data (panels and items), not as an image. Everything stays editable, and `MD.renderPage` draws the final picture at any size.

<sub>Main functions: `persist`, `el`, `uid`, `show`, `P`, `ch`, `bu`, `sf`, `mk`, `newBook`, `thumb`, `renderLib`, `bookMenu`, `sheet`, `close`, `askText`, `rename`, `page`, `panels`, `panel`, `item`, `openEd`, `title`, `layoutEd`, `save`, `draw`, `setTab`, `op`, `fillRow`, `add`, `ibar`, `editText`, `maker`, `prev`, `chips`, `toPage` and 8 more</sub>

#### www/games/foryou.html

*155 lines*

Letters, open-when notes, a happy jar, coupons, star wish and worry pop. Letters appear exactly as the sender wrote them.

<sub>Main functions: `fill`, `bank`, `read`, `paper`, `letters`, `opens`, `sz`, `bs`, `drift`</sub>

## The Grand Gallery



#### www/games/museum.html

*447 lines*

A 3D museum: lobby, wings, halls to walk, a close viewer, and stories to read or hear.

**How it works.** Only pictures near you are loaded, and far ones are released. A picture that is not bundled is replaced by a painted placeholder with the right label.

<sub>Main functions: `save`, `placeholder`, `wrap`, `has`, `src`, `thumb`, `imgTag`, `show`, `seenN`, `lobby`, `card`, `bindCards`, `wing`, `initGL`, `canvasTex`, `floorTex`, `wallTex`, `glowTex`, `hall`, `stop`, `loadNear`, `updPlate`, `go`, `loop`, `controls`, `openView`, `setView`, `fit`, `apply`, `animTo`, `nav`, `fillReader`, `taleOf`, `taleCards`, `openReader`, `closeReader` and 2 more</sub>

#### www/js/tale.js

*22 lines · loaded by games/museum.html*

Plays a painting's story: the camera moves to a detail while the text is spoken.

<sub>Main functions: `hush`, `T.open`, `shut`, `speak`, `show`, `decide`</sub>

#### www/data/arttales.js

*44 lines · loaded by games/museum.html*

Eight stories with the picture area each sentence is about.

#### www/js/art/have.js

*2 lines · loaded by games/museum.html*

Which paintings are bundled, with their width and height.

#### www/js/art/a0.js

*23 lines · loaded by games/museum.html*

Starts the museum list: the names and short texts of the wings, and the `ART.add` helper the other files use.

<sub>Main functions: `ART.wing`, `ART.add`</sub>

#### www/js/art/a1.js

*70 lines · loaded by games/museum.html*

Paintings by 21 artists, with titles, dates, places and short notes. Among them: Giotto di Bondone, Jan van Eyck, Fra Angelico, Paolo Uccello, Piero della Francesca, Andrea Mantegna.

#### www/js/art/a2.js

*72 lines · loaded by games/museum.html*

Paintings by 21 artists, with titles, dates, places and short notes. Among them: Caravaggio, Artemisia Gentileschi, Peter Paul Rubens, Diego Velázquez, Francisco de Zurbarán, Rembrandt van Rijn.

#### www/js/art/a3.js

*54 lines · loaded by games/museum.html*

Paintings by 18 artists, with titles, dates, places and short notes. Among them: Antoine Watteau, Jean-Honoré Fragonard, François Boucher, Jean-Siméon Chardin, Canaletto, Giovanni Battista Tiepolo.

#### www/js/art/a4.js

*50 lines · loaded by games/museum.html*

Paintings by 16 artists, with titles, dates, places and short notes. Among them: J. M. W. Turner, John Constable, Caspar David Friedrich, Théodore Géricault, Eugène Delacroix, William Blake.

#### www/js/art/a5.js

*71 lines · loaded by games/museum.html*

Paintings by 24 artists, with titles, dates, places and short notes. Among them: Gustave Courbet, Jean-François Millet, Jean-Baptiste-Camille Corot, Rosa Bonheur, Édouard Manet, Ilya Repin.

#### www/js/art/a6.js

*62 lines · loaded by games/museum.html*

Paintings by 18 artists, with titles, dates, places and short notes. Among them: Claude Monet, Pierre-Auguste Renoir, Edgar Degas, Camille Pissarro, Alfred Sisley, Berthe Morisot.

#### www/js/art/a7.js

*57 lines · loaded by games/museum.html*

Paintings by 13 artists, with titles, dates, places and short notes. Among them: Vincent van Gogh, Paul Cézanne, Paul Gauguin, Georges Seurat, Paul Signac, Henri de Toulouse-Lautrec.

#### www/js/art/a8.js

*58 lines · loaded by games/museum.html*

Paintings by 19 artists, with titles, dates, places and short notes. Among them: Gustav Klimt, Edvard Munch, Egon Schiele, Gustave Moreau, Odilon Redon, Pierre Puvis de Chavannes.

#### www/js/art/a9.js

*64 lines · loaded by games/museum.html*

Paintings by 22 artists, with titles, dates, places and short notes. Among them: Henri Matisse, Wassily Kandinsky, Piet Mondrian, Paul Klee, Amedeo Modigliani, Franz Marc.

#### www/js/art/a10.js

*67 lines · loaded by games/museum.html*

Paintings by 27 artists, with titles, dates, places and short notes. Among them: Katsushika Hokusai, Utagawa Hiroshige, Kitagawa Utamaro, Tōshūsai Sharaku, Utagawa Kuniyoshi, Itō Jakuchū.

#### www/js/art/a11.js

*54 lines · loaded by games/museum.html*

Paintings by 19 artists, with titles, dates, places and short notes. Among them: Raja Ravi Varma, Amrita Sher-Gil, Abanindranath Tagore, Ustad Mansur, Abu’l Hasan, Bichitr.

#### www/js/art/a12.js

*74 lines · loaded by games/museum.html*

Paintings by 35 artists, with titles, dates, places and short notes. Among them: Emanuel Leutze, Gilbert Stuart, Edward Hicks, George Caleb Bingham, Fitz Henry Lane, Martin Johnson Heade.

#### www/js/art/a13.js

*76 lines · loaded by games/museum.html*

Paintings by 32 artists, with titles, dates, places and short notes. Among them: Leonardo da Vinci, Sandro Botticelli, Giovanni Bellini, Rogier van der Weyden, Caravaggio, Rembrandt van Rijn.

## Travel, sky and gardens



#### www/games/world3d.html

*335 lines*

Around the World: a globe with a little plane and 12 places to visit in 3D.

**How it works.** In a city you walk with a joystick, collect things, talk to the guide and earn a passport stamp. While the guide tells the story, the camera circles the monument.

<sub>Main functions: `stamps`, `ppText`, `size`, `ll`, `placePlane`, `pinsHTML`, `pick`, `fly`, `globeFrame`, `under`, `chibi`, `land`, `buildCity`, `setNight`, `tk`, `uiCity`, `drawTasks`, `toGlobe`, `card`, `jm`, `two`, `zoomAt`, `lift`, `hush`, `story`, `end`, `speak`, `show`, `decide`, `quiz`, `ask`, `emojiSprite`, `startGame`, `endGame`, `cityFrame`, `frame`</sub>

#### www/data/tours.js

*89 lines · loaded by games/world3d.html*

The 12 guides' stories, questions and answers.

#### www/data/places.js

*122 lines · loaded by games/passport.html*

106 places with facts, quiz questions and recipes for World Passport.

#### www/js/passport.js

*109 lines · loaded by games/passport.html*

World Passport: read about a place, take a small quiz, get the stamp.

<sub>Main functions: `save`, `count`, `all`, `title`, `open`, `draw`, `pop`, `back`, `find`, `one`, `paint`, `tile`, `tiles`, `home`, `region`, `place`, `others`, `quiz`, `ask`, `end`, `stamp`, `book`, `album`, `kitchen`, `next`, `go`, `frame`, `person`, `safari`</sub>

#### www/js/poster.js

*153 lines · loaded by games/passport.html*

Draws a travel poster for each place in code, so no photos are needed.

<sub>Main functions: `rnd`, `hash`, `r`, `p`, `c`, `e`, `arch`, `l`, `q`, `f`, `onion`, `palm`, `tree`, `pine`, `win`, `peak`, `water`, `flowers`</sub>

#### www/js/safari.js

*80 lines · loaded by games/passport.html*

Meet an animal in the passport: take its photo when it comes near.

<sub>Main functions: `script`, `libs`, `start`, `begin`, `put`, `L_`, `need`, `line`, `turn`, `live`, `step`, `aim`, `photo`, `stop`, `bind`, `setZ`</sub>

#### www/games/passport.html

*14 lines*

Page for World Passport.

#### www/js/stargazer.js

*136 lines · loaded by games/stars.html*

Stargazer: eight space photos you can fly into, and the real night sky above a chosen city.

**How it works.** Each photo becomes hundreds of thousands of points. Depth is estimated from brightness and smooth noise, so it is art, not measurement. The sky uses real star positions, turned to match the place and time.

<sub>Main functions: `size`, `rnd`, `noise`, `build`, `home`, `pickCloud`, `place`, `dirRD`, `hue`, `buildSky`, `gal`, `label`, `when`, `turn`, `nameStars`, `aimName`, `skyView`, `ray`, `zoomSky`, `aim`, `tapSky`, `conOf`, `star`, `con`, `mid`, `upS`, `shut`, `card`, `about`, `pickCity`, `labels`, `setMode`, `save`, `loop`, `flyStop`</sub>

#### www/data/stars.js

*4 lines · loaded by games/stars.html*

Star positions, brightness and colours, with constellation lines and city coordinates.

#### www/games/stars.html

*34 lines*

Page for Stargazer.

## Mind tools



#### www/js/mind.js

*150 lines · loaded by games/mind.html*

Mind Galaxy: a private diary shown as a glowing mind and as a tree that grows a fruit for each day.

**How it works.** Entries are encrypted with a key made from the PIN (PBKDF2, 150,000 rounds, AES-256-GCM). It locks when you leave the app. A forgotten PIN cannot be recovered.

<sub>Main functions: `mood`, `b64`, `ub64`, `derive`, `seal`, `open`, `persist`, `lockScreen`, `dots`, `full`, `bad`, `unlocked`, `size`, `hf`, `dayKey`, `days`, `dayMood`, `long`, `nz`, `surf`, `buildMind`, `tint`, `shell`, `thoughts`, `buildTree`, `lathe`, `fruits`, `clear`, `build`, `say`, `pick`, `mk`, `homeOf`, `go`, `sheet`, `editor` and 4 more</sub>

#### www/js/feel.js

*22 lines · loaded by games/mind.html*

Suggests a feeling for an entry from its words, and learns from your corrections. "Not happy" is understood as the opposite of happy.

<sub>Main functions: `words`, `guess`, `learn`</sub>

#### www/games/mind.html

*28 lines*

Page for Mind Galaxy.

#### www/js/untangle.js

*72 lines · loaded by games/untangle.html*

Untangle: sort facts from guesses, list options, weigh them by what matters, choose one small step, and look back later.

**How it works.** The weights are 3, 2 and 1 for your three priorities. It also tells you if a different first priority would change the answer.

<sub>Main functions: `low`, `save`, `day`, `split`, `rope`, `paint`, `line`, `on`, `adder`, `next`, `weigh`, `review`, `home`, `card`, `old`, `draw`</sub>

#### www/games/untangle.html

*9 lines*

Page for Untangle.

## German Together



#### www/learn/german.html

*79 lines*

The course home: journey, lessons, checklist, notes and exams.

<sub>Main functions: `xp`, `openLesson`, `row`, `hub`, `done8`, `sheet`, `revise`, `journal`, `notes`</sub>

#### www/js/learn/core.js

*98 lines · loaded by learn/german.html*

Progress, days practised, playing recorded lines, and the drawn teachers.

**How it works.** A recording is found by a fingerprint of voice, language and text. If one is missing, the phone's own voice reads the line so the lesson never goes silent.

<sub>Main functions: `L.init`, `L.save`, `L.today`, `L.day`, `L.streak`, `L.hash`, `L.who`, `L.me`, `L.mine`, `L.cast`, `L.voice`, `L.clip`, `L.plain`, `L.rich`, `load`, `L.stop`, `talk`, `L.play`, `phone`, `L.wait`, `L.avatar`, `L.fade`, `L.readiness`</sub>

#### www/js/learn/player.js

*174 lines · loaded by learn/german.html*

Runs a lesson step by step and marks answers.

**How it works.** Only a first, unaided, correct answer counts. Right words with a small spelling slip count as "nearly". Steps can be repeated.

<sub>Main functions: `norm`, `loose`, `L.check`, `shuffle`, `btn`, `footer`, `esc`, `L.open`, `shut`, `leave`, `arm`, `run`, `tally`, `keep`, `mark`, `open1`, `head`, `go`, `next`, `show`, `name`, `list`, `judge`, `spk`, `input`, `finish`</sub>

#### www/js/learn/play.js

*151 lines · loaded by learn/german.html*

The playable steps: live conversations, dialogue duels, sorting under time, matching and clocks.

**How it works.** A conversation is a small map of moments. Each has patterns it understands, and each pattern leads to the next moment. Several different answers can be right.

<sub>Main functions: `esc`, `dist`, `L.snap`, `S.live`, `dots`, `mood`, `speak`, `node`, `said`, `stuck`, `typing`, `send`, `S.duel`, `bars`, `end`, `round`, `play`, `arm`, `typed`, `score`, `hit`, `L.duelFor`, `put`, `S.dial`, `lab`, `sent`, `word`, `quiz`, `ask`, `pick`, `S.rush`, `nxt`, `fr`, `S.fix`, `S.keypad`, `S.tags` and 2 more</sub>

#### www/js/learn/speak.js

*76 lines · loaded by learn/german.html*

The talk button and the judging of spoken lines: clear, unclear or wrong, with a tip for hard German sounds.

<sub>Main functions: `P.can`, `P.words`, `P.judge`, `P.tip`, `P.start`, `P.stop`, `P.old`, `P.any`, `P.cancel`, `P.help`, `P.button`, `set`, `secs`, `open`, `stop`, `quiet`, `P.check`, `shut`</sub>

#### www/js/learn/srs.js

*25 lines · loaded by learn/german.html*

The notes journal: cards come back just before you would forget them.

<sub>Main functions: `J.add`, `J.due`, `mem`, `J.grade`, `J.chance`, `J.model`, `J.all`</sub>

#### www/js/learn/memory.js

*29 lines · loaded by learn/german.html*

The model that learns how you forget. Twenty-eight lines, explained fully in guide 3.

<sub>Main functions: `sig`, `M.fresh`, `M.x`, `dot`, `M.p`, `M.learn`, `M.on`, `M.next`</sub>

#### www/js/learn/exam.js

*52 lines · loaded by learn/german.html*

Runs the listening exam. The clock never stops and each clip plays only as often as in the real layout.

<sub>Main functions: `X.a1`, `X.lines`, `X.run`, `save`, `opts`, `items`, `count`, `roll`, `start`, `finish`, `X.review`</sub>

#### www/data/de/a1/index.js

*16 lines · loaded by learn/german.html*

The course outline: 12 units with 5 lessons each.

#### www/data/de/a1/exams.js

*138 lines · loaded by learn/german.html*

The original mock exam papers. Not made or approved by the Goethe-Institut.

#### www/data/de/a1/m1h.js

*27 lines · loaded by learn/german.html*

The listening part of mock exam 1.

#### www/data/de/a1/u1l1.js

*42 lines · loaded by learn/german.html*

Unit 1, “Hallo!”: lesson 1, Your name.

**How it works.** A lesson is a list of steps such as teach, pick, build, type, say and live, plus a second set of questions for a repeat.

#### www/data/de/a1/u1l2.js

*30 lines · loaded by learn/german.html*

Unit 1, “Hallo!”: lesson 2, Where you’re from.

#### www/data/de/a1/u1l3.js

*32 lines · loaded by learn/german.html*

Unit 1, “Hallo!”: lesson 3, Numbers and phone.

#### www/data/de/a1/u1l4.js

*32 lines · loaded by learn/german.html*

Unit 1, “Hallo!”: lesson 4, Spelling aloud.

#### www/data/de/a1/u1l5.js

*29 lines · loaded by learn/german.html*

Unit 1, “Hallo!”: lesson 5, Meet the class.

#### www/data/de/a1/u2.js

*7 lines · loaded by learn/german.html*

Unit 2, “People”: Family, He, she, they, Age and job, der, die, das, My and your.

#### www/data/de/a1/u3.js

*7 lines · loaded by learn/german.html*

Unit 3, “Food and drink”: Order a coffee, At the market, I like, I don’t like, In the restaurant, Prices.

#### www/data/de/a1/u4.js

*7 lines · loaded by learn/german.html*

Unit 4, “My day”: Clock times, Days and dates, Daily routine, Verbs that split, Making plans.

#### www/data/de/a1/u5.js

*7 lines · loaded by learn/german.html*

Unit 5, “Home”: Rooms and things, Big, small, bright, There is, there are, Looking for a flat, House rules.

#### www/data/de/a1/u6.js

*7 lines · loaded by learn/german.html*

Unit 6, “Around town”: Places in town, Asking the way, Bus and train, In, on, next to, At the station.

#### www/data/de/a1/u7.js

*7 lines · loaded by learn/german.html*

Unit 7, “Shopping”: Clothes, Sizes and colours, This one, which one, At the till, Taking things back.

#### www/data/de/a1/u8.js

*7 lines · loaded by learn/german.html*

Unit 8, “Can, must, want”: I can, I must, I’d like to, Allowed or not, Polite requests.

#### www/data/de/a1/u9.js

*7 lines · loaded by learn/german.html*

Unit 9, “Health”: The body, What hurts, At the doctor, Appointments by phone, Good advice.

#### www/data/de/a1/u10.js

*7 lines · loaded by learn/german.html*

Unit 10, “Work and learning”: Jobs, A normal work day, In the course, Filling in forms, Short e-mails.

#### www/data/de/a1/u11.js

*7 lines · loaded by learn/german.html*

Unit 11, “Yesterday”: I was, I had, What I did, Where I went, A weekend story, Postcards.

**How it works.** A lesson is a list of steps such as teach, pick, build, type, say and live, plus a second set of questions for a repeat.

#### www/data/de/a1/u12.js

*7 lines · loaded by learn/german.html*

Unit 12, “Exam workshop”: Listening tactics, Reading tactics, The form and the message, Asking and answering, Requests with cards.

#### www/js/learn/exam2.js

*109 lines · loaded by learn/german.html*

Reading, writing and speaking papers and the final total. Writing and speaking marks are estimates, and the app says so.

<sub>Main functions: `X.slips`, `X.markMsg`, `X.markAsk`, `X.markAns`, `X.markIntro`, `record`, `X.review`, `X.run`, `paper`, `save`, `count`, `finish`, `tick`, `X.said`, `speak`, `arm`, `show`, `page`, `row`, `X.sec`, `X.of`, `X.grade`, `X.cleared`, `X.full`</sub>

## The adventures

These came from an earlier app and keep their own small library, `S`. A bridge file connects it to the gift.

#### www/adv/index.html

*135 lines*

One page for Halloway House, The Red Thread, Cold Case and Date Night. `?g=` chooses which.

#### www/adv/common.js

*190 lines · loaded by adv/index.html, adv/meadow.html, adv/puzzles.html, adv/starship.html, adv/world.html*

The older toolbox: saving, sounds made in code, music, voice, toasts and the home button.

<sub>Main functions: `S.load`, `S.save`, `S.found`, `S.saveFound`, `S.vibrate`, `S.audio`, `S.tone`, `S.note`, `S.chime`, `S.pop`, `S.thud`, `S.voiceOn`, `S.say`, `S.hush`, `S.music`, `f`, `tone`, `sched`, `S.speak`, `S.pushBack`, `S.goHome`, `pause`, `resume`, `S.toast`, `S.hideToast`, `S.homeButton`, `S.makeFps`, `S.clamp`, `S.lerp`, `S.ease`, `S.shuffle`</sub>

#### www/adv/kpbridge.js

*47 lines · loaded by adv/index.html, adv/meadow.html, adv/puzzles.html, adv/starship.html, adv/world.html*

Connects the older adventures to the current gift: names, relation, colours and wording rules.

<sub>Main functions: `SB`, `KP.fix`</sub>

#### www/adv/profile.js

*201 lines · loaded by adv/index.html, adv/meadow.html, adv/puzzles.html, adv/starship.html, adv/world.html*

Turns the gift into a simple profile and fills names into text.

<sub>Main functions: `readProfile`, `S.saveProfile`, `S.t`, `S.esc`, `S.te`, `hex2rgb`, `rgb2hex`, `mix`, `S.applyPalette`</sub>

#### www/adv/kpwords.js

*15 lines · loaded by adv/index.html, adv/meadow.html, adv/puzzles.html, adv/starship.html, adv/world.html*

Chooses the praise and ending lines allowed for this gift.

<sub>Main functions: `WORDS.ending`, `WORDS.praise`</sub>

#### www/adv/js/words_her.js

*344 lines*

Lines for partners.

<sub>Main functions: `W.ending`, `W.daily`, `W.praise`, `W.nameLetters`</sub>

#### www/adv/js/words_fam.js

*939 lines*

Lines for family, in four packs: mother, father, older and younger.

<sub>Main functions: `PACKS.mom`, `PACKS.dad`, `PACKS.big`, `PACKS.little`, `W.ending`, `W.daily`, `W.praise`, `W.nameLetters`</sub>

#### www/adv/js/worldwords.js

*32 lines · loaded by adv/world.html*

The words hidden in the gardens.

<sub>Main functions: `W.line`</sub>

#### www/adv/js/data.js

*303 lines · loaded by adv/meadow.html, adv/world.html*

Short phrases in many languages with their speech codes.

<sub>Main functions: `famInfo`, `pickCol`</sub>

#### www/adv/js/adv/engine.js

*460 lines · loaded by adv/index.html*

A small 3D adventure engine: walking, walls, things to use, goals, hearts, items and a guiding light.

**How it works.** Each frame it moves the player, pushes them out of walls, finds the nearest thing to use, and updates the camera. A game supplies its rooms and its story.

<sub>Main functions: `create`, `E.flags`, `E.save`, `E.reset`, `resize`, `E.human`, `E.animate`, `E.place`, `E.collider`, `E.box`, `E.uncollide`, `E.glow`, `E.interact`, `findNear`, `E.goal`, `E.give`, `E.has`, `E.take`, `drawInv`, `E.useHearts`, `drawHearts`, `E.hurt`, `E.heal`, `E.toast`, `E.flash`, `E.fade`, `bindBtn`, `E.button`, `doAct`, `E.voiceFor`, `E.say`, `next`, `endDlg`, `E.choose`, `E.talking`, `E.panel` and 28 more</sub>

#### www/adv/js/adv/haunt.js

*499 lines*

Halloway House: a ghost story with hiding, a chase and more than one ending.

<sub>Main functions: `paper`, `wall`, `doorGlow`, `candle`, `plight`, `textBoard`, `ghostAt`, `farWp`, `nearWp`, `scream`, `jumpscare`, `caught`, `E.onDown`, `checkpoint`, `lightBtn`, `setGoal`, `wp`, `E.target`, `after`, `finale`, `E.camOverride`, `choose`, `endingLetter`, `endingVeil`, `free`</sub>

#### www/adv/js/adv/myth.js

*469 lines*

The Red Thread: floating islands, lanterns, riddles and a bridge of magpies.

<sub>Main functions: `island`, `groundY`, `bridge`, `pavilion`, `threadTarget`, `E.target`, `spawnWisp`, `killWisp`, `strike`, `respawn`, `E.onDown`, `gate`, `knot`, `untie`, `setLit`, `lightLantern`, `key`, `id`, `wall`, `guardian`, `ask`, `openRiver`, `birdSlot`, `callMagpie`, `buildBridge`, `finale`, `restore`</sub>

#### www/adv/js/adv/case.js

*360 lines*

Cold Case: walk the scene, collect evidence, question people and name the culprit.

<sub>Main functions: `docu`, `show`, `wallTex`, `lamp`, `found`, `asked`, `nFound`, `nAsked`, `setGoal`, `E.target`, `consider`, `examine`, `question`, `evCards`, `board`, `solved`, `finale`, `E.camOverride`, `loadCase`</sub>

#### www/adv/js/adv/date.js

*504 lines*

Date Night: visit the shops to dress up, choose a place, then go on the date.

<sub>Main functions: `D`, `Dx`, `stripes`, `shop`, `buildHim`, `rebuildHer`, `it`, `enterShop`, `drawSheet`, `pickItem`, `leaveShop`, `badges`, `nextShop`, `ready`, `updateGoal`, `E.target`, `score`, `meet`, `mini`, `loop`, `startDate`, `E.camOverride`, `choice`, `ending`</sub>

#### www/adv/js/human.js

*127 lines · loaded by adv/index.html, adv/world.html, games/crowd.html, games/roofs.html, games/sea.html*

3D people with faces that blink and change expression.

<sub>Main functions: `geo`, `shade`, `H`, `limb`, `shadowMat`, `H.express`, `H.blink`</sub>

#### www/adv/js/models.js

*619 lines · loaded by 7 pages*

3D animals and fish for the zoo and aquarium.

<sub>Main functions: `M`, `P`, `tex`, `stripes`, `spots`, `eyes`, `quad`, `ringTail`, `A.capybara`, `A.raccoon`, `A.elephant`, `A.giraffe`, `A.lion`, `A.tiger`, `A.zebra`, `A.redpanda`, `A.panda`, `A.koala`, `A.flamingo`, `A.peacock`, `A.hippo`, `A.rabbit`, `A.hedgehog`, `A.penguin`, `S2.fish`, `S2.clownfish`, `S2.bluetang`, `S2.angelfish`, `S2.puffer`, `S2.seahorse`, `S2.turtle`, `S2.jelly`, `S2.octopus`, `S2.shark`, `S2.whale`, `S2.dolphin` and 35 more</sub>

#### www/adv/js/plus.js

*147 lines · loaded by adv/world.html, games/arena.html, games/crowd.html, games/mind.html, games/roofs.html, games/sea.html*

Better graphics for the gardens: sky, grass, shadows, sun shafts, and merging small shapes so the phone draws fewer objects.

<sub>Main functions: `has`, `X.skin`, `X.skinAll`, `X.sky`, `X.grass`, `X.surface`, `X.shaft`, `X.fuse`, `X.fuseEach`, `sheet`, `X.puff`, `rnd`, `shaded`, `limb`, `X.brain`, `X.tubes`, `X.rock`, `X.fan`, `X.frond`, `X.setup`, `X.grassCount`, `X.sun`, `X.shadows`, `X.look`, `X.slower`, `X.render`</sub>

#### www/adv/world.html

*99 lines*

Page for the gardens, aquarium and zoo.

#### www/adv/js/world.js

*961 lines · loaded by adv/world.html*

Builds the three places, 55 things to find, feeding, planting and walking.

<sub>Main functions: `kpWorld`, `G0`, `tint`, `favFirst`, `rank`, `resize`, `burstHearts`, `updHearts`, `skyDome`, `groundTex`, `pathMat`, `addWords`, `addLetters`, `addItem`, `buildGarden`, `letterPoints`, `plantFlower`, `dress`, `buildAquarium`, `swim`, `feedFish`, `buildZoo`, `tossSnack`, `camApply`, `applyShift`, `joyMove`, `joyEnd`, `free`, `spot`, `dolly`, `pinchTo`, `zoomAt`, `wide`, `rayFrom`, `findTagged`, `lookEnd` and 25 more</sub>

#### www/adv/js/quests.js

*115 lines · loaded by adv/world.html*

Quests, the Ferris wheel ride and scuba diving, for two people together.

<sub>Main functions: `save`, `item`, `human`, `pet`, `mate`, `show`, `hide`, `b`, `on`, `menu`, `looks`, `page`, `done`, `bud`, `buildBud`, `check`, `sit`, `startRide`, `stopRide`, `diver`, `petDiver`, `startDive`, `stopDive`, `bub`, `swimmer`</sub>

#### www/adv/meadow.html

*77 lines*

Page for Your Favourite Place.

#### www/adv/js/meadow.js

*305 lines · loaded by adv/meadow.html*

A meadow with a raccoon, a capybara and a penguin, flowers to pick and hidden notes.

<sub>Main functions: `kpFav`, `animalFn`, `resize`, `save`, `addOrange`, `addPebble`, `flyTo`, `camApply`, `rCount`, `updChips`, `plural`, `hintFor`, `showMsg`, `closeMsg`, `openNote`, `checkDone`, `pluck`, `raccoonTap`, `capyTap`, `penguinTap`, `letterTap`, `tag`, `tap`, `bloomAt`, `frame`</sub>

#### www/adv/puzzles.html

*227 lines*

Name Puzzles: word search, letter scramble and a sliding picture, using their name.

<sub>Main functions: `up`, `show`, `enter`, `solvedOne`, `doneLine`, `hub`, `wordSearch`, `wl`, `cellAt`, `line`, `paintSel`, `scramble`, `draw`, `check`, `art`, `slider`, `S.onBackFallback`</sub>

#### www/adv/starship.html

*441 lines*

Starship Lantern: eight short missions with story and mini-games.

<sub>Main functions: `vlayout`, `drawShip`, `planet`, `drawView`, `loop`, `who`, `type`, `next`, `play`, `endEp`, `menu`, `mgSize`, `startGame`, `starsBg`, `mkStars`, `S.onBackFallback`</sub>

## Styles



#### www/css/app.css

*140 lines · loaded by 42 pages*

The main look: colours as variables, bars, cards, forms, dialogs and the level map.

#### www/css/made.css

*47 lines · loaded by 7 pages*

Soft paper, serif titles and handwriting for "made for them".

#### www/css/learn.css

*128 lines · loaded by learn/german.html*

The warm evening classroom look.

#### www/css/quick.css

*15 lines · loaded by 8 pages*

The frame of the quick games.

#### www/css/arena.css

*29 lines · loaded by games/arena.html, games/sea.html*

Sheets and thumb controls for the battles.

#### www/css/mind.css

*18 lines · loaded by games/mind.html*

Mind Galaxy.

#### www/css/passport.css

*51 lines · loaded by games/passport.html*

World Passport's paper look.

#### www/css/story.css

*162 lines · loaded by games/casebook.html, games/saga.html*

The story engine's stage, portraits and dialogue.

#### www/css/untangle.css

*20 lines · loaded by games/untangle.html*

Untangle.

#### www/adv/common.css

*62 lines · loaded by adv/index.html, adv/meadow.html, adv/puzzles.html, adv/starship.html, adv/world.html*

The adventures' shared look.

## Tools for the maker of the app

These run on a computer, not in the app.

#### tools/make_pack.py

*26 lines*

Makes an update file (`.pack`) from the web folder and writes the version number. Sounds and pictures that every installed app already has are left out.

#### tools/make_web.py

*61 lines*

Makes the iPhone website, with an offline cache and a home-screen icon.

#### tools/make_voice.py

*95 lines*

Records every German line with a voice model, then listens back with a speech recogniser. A clip is kept only if the right words are heard.

<sub>Main functions: `init`, `norm`, `say`, `trim`, `hear`, `clear`, `letter`, `spelled`, `one`, `one_`, `save`</sub>

#### tools/gop.py

*36 lines*

The word-gap score in Python, used by the voice maker. It follows the same idea as `Aligner.java`.

<sub>Main functions: `__init__`, `lp`, `free`, `words`</sub>

#### tools/learn_lines.js

*29 lines*

Collects every line the course speaks, for the voice maker.

#### tools/make_lessons.js

*26 lines*

Turns the short lesson notes in `tools/de/` into the finished lesson files.

#### tools/check_learn.js

*12 lines*

Checks all lessons: every model answer must pass its own exercise and every link must lead somewhere.

#### tools/check_words.js

*16 lines*

Checks 6,024 combinations of people and warmth for wrong or empty wording.

#### tools/check_now.js

*6 lines*

Tests the "right now" model on simulated people with different habits.

#### tools/gen_quick.js

*38 lines*

Makes the quick puzzle levels and proves each one with the solver. `check` tests them all again.

#### tools/gen_bolts_easy.js

*6 lines*

Makes the first gentle Nuts & Bolts levels.

#### tools/gen_ready.js

*46 lines*

Builds `readymade.js` from `tools/ready/`.

<sub>Main functions: `who`, `R.fill`, `R.call`, `R.set`</sub>

#### tools/ready/partner.js

*259 lines*

Source text for partners.

#### tools/ready/family.js

*183 lines*

Source text for family.

#### tools/ready/jars.js

*9 lines*

Source text for the happy jar.

#### tools/m3bot.js

*24 lines*

Plays Sugarlight levels to see how many moves they need.

<sub>Main functions: `play`</sub>

#### tools/m3table.js

*15 lines*

Turns those results into the moves table.

#### tools/ldbot.js

*15 lines*

Finds the strongest waves the Lanternfield bot can still beat.

<sub>Main functions: `ok`</sub>

#### tools/ldtable.js

*8 lines*

Turns those results into the strength table.

#### tools/kzbot.js

*28 lines*

Plays Kizuna Isles battles and progress to check the balance.

<sub>Main functions: `best`, `bestSwap`, `fight`</sub>

#### tools/docs/build.js

*65 lines*

Builds these three guides as PDFs, and stops if any code file has no explanation.

<sub>Main functions: `walk`, `names`, `html`</sub>

#### tools/docs/files.txt

*542 lines*

The explanations you are reading now.

#### tools/docs/style.css

*24 lines*

The look of the PDFs.

#### tools/de/u2.js

*110 lines*

Short notes for unit 2, “People”. `make_lessons.js` turns them into the lesson file.

#### tools/de/u3.js

*113 lines*

Short notes for unit 3, “Food and drink”. `make_lessons.js` turns them into the lesson file.

#### tools/de/u4.js

*111 lines*

Short notes for unit 4, “My day”. `make_lessons.js` turns them into the lesson file.

#### tools/de/u5.js

*110 lines*

Short notes for unit 5, “Home”. `make_lessons.js` turns them into the lesson file.

#### tools/de/u6.js

*111 lines*

Short notes for unit 6, “Around town”. `make_lessons.js` turns them into the lesson file.

#### tools/de/u7.js

*112 lines*

Short notes for unit 7, “Shopping”. `make_lessons.js` turns them into the lesson file.

#### tools/de/u8.js

*111 lines*

Short notes for unit 8, “Can, must, want”. `make_lessons.js` turns them into the lesson file.

#### tools/de/u9.js

*112 lines*

Short notes for unit 9, “Health”. `make_lessons.js` turns them into the lesson file.

#### tools/de/u10.js

*113 lines*

Short notes for unit 10, “Work and learning”. `make_lessons.js` turns them into the lesson file.

#### tools/de/u11.js

*113 lines*

Short notes for unit 11, “Yesterday”. `make_lessons.js` turns them into the lesson file.

#### tools/de/u12.js

*120 lines*

Short notes for unit 12, “Exam workshop”. `make_lessons.js` turns them into the lesson file.

## Libraries by other people

Not written for this project. See the credits in the README.

#### www/lib/three.min.js

*7 lines · loaded by 19 pages*

three.js r128, the 3D library used by most scenes.

#### www/lib/three188/three188.min.js

*4,579 lines · loaded by games/arena.html, games/crowd.html, games/mind.html, games/roofs.html, games/sea.html*

three.js r188, used where newer lighting is worth it.

#### www/lib/nacl.min.js

*1 lines · loaded by home.html, index.html*

TweetNaCl, used to sign updates and check signatures.
