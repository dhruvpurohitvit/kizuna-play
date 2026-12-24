# The logic behind it

Guide 3 of 3. This guide opens the interesting parts: how battles are calculated, how levels are proven fair, how pronunciation is judged and how the small learning models work. Every formula and example here comes from the code in this repository.

Each section starts with the idea in plain words, then shows the steps. File names tell you where to look.

## 1. Two ideas used everywhere

### Random, but always the same

A computer's "random" numbers come from a formula. If you start the formula with the same number, the **seed**, you get the same list again. The app uses this everywhere: sudoku level 57 starts from the text `sudoku:57`, so it is the same puzzle on every phone, and nothing has to be stored.

```js
G.rng('sudoku:57')   // a function that returns 0..1, the same list every time
```

`G.hash` turns text into a number (FNV-1a), and `G.rng` turns that number into a list (mulberry32). These are fine for games but not for secrets. Keys and passwords use the phone's secure random source.

### Rules without pictures

The larger games have a "core" file that knows the rules and nothing about drawing. Given a move, it returns a list of events:

```flow
Player's move -> Core works out everything -> List of events -> Page plays them back
```

This has a big advantage. A bot can play the core thousands of times without a screen, so difficulty is measured instead of guessed.

## 2. Kizuna Isles: 500 creatures from one number

*Files: `kzcore.js`, `kzmodel.js`, `kizuna.html`*

### Making the species

The file does not contain 500 hand-written creatures. It builds them from the seed 4242 each time, in the same way:

1. Go through the 16 types in turn, and roll for a family of three stages (55%), two (33%) or one (12%), until there are 485. Fifteen fixed guardians bring the total to 500.
2. Give 42% of rolls a second type.
3. Choose a body plan that suits the type, then colours, ears, tail, horns and size. This recipe is called the **genome**.
4. Build a name from syllables that belong to the type, and add a different ending for each stage.
5. Share out strength points. The body plan leans the result: birds are fast, blobs are tough.

`kzmodel.js` reads the genome and builds a cartoon 3D model. No creature needs its own file.

### Strength at a level

```js
hp    = floor(2 * base * level / 100) + level + 10
other = floor(2 * base * level / 100) + 5
experience needed for a level = floor(0.8 * level * level * level)
```

### Damage

```js
base   = ((2 * level / 5 + 2) * power * attack / defence) / 50 + 2
damage = floor(base * sameType * effect * critical * luck)
```

| Part | Value |
|---|---|
| `sameType` | 1.5 if the attacker has the move's type |
| `effect` | 2, 1, 0.5 or 0 for each type of the target, multiplied |
| `critical` | 1.5 with a chance of 6.25% (30% for some moves) |
| `luck` | Between 0.85 and 1 |

**A real example.** Hoenpi (Flame, level 20, attack 31) uses Ember Nip (Flame, power 35) on Kikoko (Leaf, level 20, defence 31).

1. `2 * 20 / 5 + 2 = 10`
2. `10 * 35 * 31 / 31 / 50 + 2 = 9`
3. Same type: `9 * 1.5 = 13.5`. Flame beats Leaf: `13.5 * 2 = 27`
4. With luck, the result is between 22 and 26. Kikoko has 61 health, so it usually takes three hits.

### One turn

1. The enemy picks a move. It gives each move points for power, type and accuracy, adds a little chance, and takes the best. Healing only scores well when it is hurt.
2. The faster creature acts first. "Quick" moves come before others.
3. Sleep or stun may stop a creature from acting.
4. Accuracy is rolled, then damage, then side effects such as burning or draining.
5. Damage dealt and damage received both fill the **bond meter**. At 100 it unlocks a Kizuna Burst, a power-140 move of the creature's own type.
6. A guardian that drops below half health wakes up once: it heals 20%, shakes off its status, and gains attack and defence.
7. Burn takes 1/12 of full health and poison 1/8.

Creatures that did not fight still get half the experience, so nobody has to train the whole team one by one.

### Charming a wild creature

```js
a = (1 - 2/3 * health share) * rate * charm quality * status bonus / 255
```

Three shakes must succeed, each with a chance of the fourth root of `a`. Low health and sleep help a lot.

## 3. Sugarlight: fair match-3 levels

*Files: `m3core.js`, `m3bot.js`, `m3table.js`, `m3moves.js`*

### Designing level L

`M3.spec(L)` starts a random list from `L * 7919 + 13` and decides:

- the size: 7×7 at first, then 8×8, then 9×9,
- the number of colours: 4, later 5, later 6 (more colours means fewer lucky matches),
- the goal: score, collect, frost, crates or seeds, introduced one after another,
- the shape, always mirrored, so boards look tidy,
- a "tier" that rises from 0 to 1 by level 600 and controls how much is in the way,
- a **breather**: every tenth level after level 10 is lighter and has 4 extra moves.

### One swap

```flow
Swap -> Find lines of 3+ -> Clear -> Make specials -> Fall and refill -> Look again
```

The loop repeats until no line is left. Lines that share a tile are joined into one group, and the group's shape decides the reward:

| Shape | Reward |
|---|---|
| 4 in a row | Clears a line |
| L or T | Bursts the area around it |
| 5 in a row | Clears a whole colour |

Swapping two specials joins their powers. If no move is possible afterwards, the tiles are shuffled up to 50 times until there is no ready-made line and at least one move. If that fails, colours are changed.

Hints use a copy of the board: every possible swap is tried on the copy, and the best result is suggested.

### How many moves are fair?

1. A bot plays each level several times with unlimited moves and always takes the best-looking swap.
2. Sort its results and take the value three quarters of the way up, so a slightly unlucky run is still covered.
3. Multiply by 1.5 for early levels, falling to 1.2 later, add 2, and keep the answer between 12 and 40.

The result is the table in `m3moves.js`. It is based on a simple bot, not on real players.

## 4. Lanternfield: defending five lanes

*Files: `ldcore.js`, `ldbot.js`, `ldtable.js`, `ldmult.js`*

The field has 5 lanes and 9 plots. `LD.step(g, dt)` moves the world forward by a slice of time: arrivals, light, defenders, shots, then walking and biting.

### Building the waves

Every enemy has a price: a Shade costs 1, a Brute costs 8. A level has a budget:

```js
base   = 8 + 24 * (1 - e^(-L / 120)) + 0.045 * L
budget = base * multiplier
```

The curve rises quickly at the start, then slowly. Half the budget is spent on a steady trickle and half on waves announced by a flag. Every 20th level ends with a boss.

### Finding the multiplier

This is a **binary search**. Try the middle value. If the bot wins, try harder. If it loses, try easier. After 7 rounds the range is small enough.

1. A value counts as beatable only if the bot wins with **three** different seeds.
2. The game then uses 85% of that value, so players get some room.
3. The final number stays between 0.3 and 1.8.

One bot game of level 20 covers about four minutes of play and takes under a tenth of a second on a computer.

The bot works like a careful beginner. It compares the danger in each lane with the defence there, builds light first, strengthens the weakest lane and saves a bomb for enemies that come close.

## 5. Puzzles that are proven solvable

### Sudoku with exactly one answer

*File: `games/sudoku.html`*

1. Fill the grid. Put a number in the next cell. If nothing fits later, step back and try another. This is **backtracking**.
2. Remove a pair of opposite numbers.
3. Count the answers, but stop at two. If there are two, put the pair back.
4. Continue until the target is reached: `44 - 20 * min(1, (level - 1) / 700)` numbers left. Some puzzles stop earlier because nothing more can be removed.

When counting, the cell with the fewest possible numbers is tried first. That makes the search much faster.

### Potion Sort

*File: `games/water.html`*

Colours are shuffled into tubes, and a search tries to solve the level. If it cannot, the level is thrown away and mixed again. The search describes a position by its **sorted** list of tubes. Two positions that differ only in tube order are the same puzzle, so it checks far fewer.

### Five quick puzzles, 400 levels

*Files: `js/quick/rules.js`, `tools/gen_quick.js`*

The level maker and the game use the same rules file. Different puzzles need different ways of searching:

| Puzzle | Method | Why it fits |
|---|---|---|
| Pull the Pin | Try every order, remember results | Few pins. It also gives the chance that random pulling wins, which measures difficulty |
| Tower of Numbers | Best result for each set of beaten foes | The order matters, but only the set and your number count afterwards |
| Crowd Run | Keep the best 400 crowds after each gate | Exact answers are not needed, only good routes |
| Car Park | Breadth-first search | Finds the shortest answer |
| Nuts & Bolts | Breadth-first search | Finds the shortest answer |

**Breadth-first search** looks at everything one move away, then everything two moves away, and so on. The first answer it meets must be a shortest one. It remembers positions it has seen, so it never goes in circles.

**Tower of Numbers, in more detail.** With `n` foes there are `2^n` possible sets of beaten foes. For each set, keep only the **highest** number you could have. A higher number is never worse, so all other ways of getting there can be forgotten. In level 4 you start with 10, and the best route ends at 181.

## 6. A murder case from a number

*File: `js/casegen.js`*

A fair mystery needs a culprit who can be found from the papers alone. The generator starts with the solution and works outward:

1. From the case number, choose a place, a crime, a time window and 3 to 5 suspects with roles and motives.
2. Choose the culprit and one **pattern** for how their story breaks.
3. Write statements. Innocent people tell the truth, and another paper confirms it: a receipt, a door log or a witness.
4. Write the culprit's statement so that it sounds just as good.
5. Add one record that cannot be true at the same time.
6. Give two other people suspicious motives too, so the motive alone is not enough.
7. Shuffle the papers.

| Pattern | The claim | What breaks it |
|---|---|---|
| Log | "I left and never came back" | Their card opened a door |
| Witness | "Ask the bartender" | The bartender never saw them |
| Timetable | "I was on the 9:15 train" | That train was cancelled |
| Knows | "I was elsewhere" | They mention a detail only the culprit could know |
| Photo | "I was across town" | Their own post shows the place |

To close a case you name the person, the reason and the line that proves it. A lucky guess at the name is not enough.

## 7. Animals in the arena

*File: `js/arena/logic.js`*

Each animal has mass, speed, power, armour, stamina, temper, agility, night sight, tolerance of cold and heat, and a value for each kind of ground. `L.fit` adjusts these to the conditions, for example less speed in the snow for an animal that hates the cold.

Then the fight is played in small steps. Animals circle, charge, strike, dodge and tire. Size helps, but only gently: the weight ratio is raised to the power 0.13, so an animal ten times heavier hits about 1.35 times as hard.

Every adjustment also records a note such as "slid on the wet ground". At the end, the notes that mattered most become the explanation. This is a game with rough numbers, not a scientific prediction.

## 8. Judging pronunciation fairly

*Files: `Speech.java`, `Aligner.java`, `js/learn/speak.js`*

The simple way is to turn speech into text and compare. It is unfair: one unusual sound can change a whole word, and the learner does not know what went wrong. This app asks a better question: **how much better would other letters explain this sound?**

### Step 1: from sound to letter chances

The recording is cut into short moments. For each moment, the wav2vec2 model gives a chance for every letter, plus "blank", which means nothing new yet. We use the logarithm of each chance, because then we can add instead of multiply.

### Step 2: line up the sentence

We know which sentence was wanted. We need to know which moments belong to which letter. Put a blank between all letters:

```text
_ i _ c _ h _ | _ k _ o _ m _ m _ e _
```

At each moment you may stay on the same symbol, move to the next, or skip a blank (but not between two equal letters, or "mm" would become "m"). The **Viterbi** method finds the best path without trying them all. For each symbol it keeps only the best way to get there and a note of where it came from. At the end it follows the notes backwards.

### Step 3: the gap

For each word, over its moments:

```js
gap += log(chance of the best letter) - log(chance of the wanted letter)
```

If the wanted letter is always the best one, the gap is 0.

| Gap | Shown as |
|---|---|
| Under 1.5 | Clear |
| 1.5 to 3 | Unclear, never marked wrong |
| Over 3 | Not right yet, with a tip |

**A small run of the real code.** The wanted sentence is "ich komme". The input is made up, so the sizes only show the direction:

| Heard | Gap for "ich" | Gap for "komme" |
|---|---|---|
| ich komme | 0 | 0 |
| ik komme | 18 | 0 |
| ich kome | 0 | 9 |

Only the word that was off is marked.

### Step 4: when not to judge

If more than 70% of the words (in a line of at least three) look wrong, the learner probably said something else or there was noise. The app says so and asks for another try. Quiet, short or distorted clips are not judged either. Recordings are not saved or sent.

The model can still be wrong, more so with children's voices, strong accents or noisy rooms. It is practice help, not an exam result.

## 9. The memory model

*Files: `js/learn/srs.js`, `js/learn/memory.js`*

### The fixed plan

After each correct answer a card waits longer: 0, 1, 3, 7, 16, 35, then 80 days. A mistake sends it back to the start. This is simple and works well, but it treats everyone the same.

### The model that learns

**Logistic regression** adds up clues, each with a weight, and squeezes the sum into a chance between 0 and 1:

```js
z = w0*1 + w1*overdue + w2*misses + w3*level + w4*length + w5*timesSeen
chance = 1 / (1 + e^(-z))
```

After every answer the weights move a little:

```js
error = (1 if right, else 0) - chance
w[i] += rate * error * clue[i] - pull * (w[i] - start[i])
```

If the model said 90% and you were right, the error is small and little changes. If you were wrong, it changes a lot. The second part pulls the weights gently back to the starting values, so a few strange days cannot spoil them. The rate gets smaller over time.

### Choosing the day

The formula is turned around. Instead of "how likely after 7 days?", it asks "after how many days does the chance fall to 88%?".

### Three safety rules

1. It only takes over after 30 answers.
2. It must predict **this** learner better than the fixed plan. Each answer is scored **before** the model learns from it, so it cannot look good by remembering.
3. It may only bring a card back sooner: between 35% and 100% of the planned time.

**Example.** A made-up learner forgets every second card. After 40 answers the model is ahead of the fixed plan and shows a hard card after 5.6 days instead of 16.

In a simulation of 90 days, a fast forgetter knew 83.5% of words instead of 81.9%. Two other kinds of learner saw no change. That is a small gain, and it has not been measured with real people.

## 10. "Right now"

*Files: `js/now.js`, `tools/check_now.js`*

The question: which game would you like to open at this moment? For each game the model looks at five clues: how often lately (older visits count less, by half every 21 days), this time of day, weekday or weekend, what usually follows the last game, and how recently you played it.

**Softmax** turns the scores into chances that add up to 100%:

```js
chance(game) = e^score(game) / sum of e^score over all games
```

It keeps a running tally of its own hits and those of a plain "most played" list, and stays silent unless it is ahead after at least 14 visits.

The test simulates 60 people for each habit over 120 days:

| Habit | Model right | "Most played" right |
|---|---|---|
| Time of day | **29.5%** | 18.0% |
| Weekend | **25.7%** | 21.0% |
| One game after another | **18.2%** | 16.9% |
| Mixed | **24.2%** | 19.0% |
| One favourite | 55.9% | **56.9%** |
| No habit | 17.4% | **18.3%** |

It helps people with a rhythm. For the others a simple list is slightly better, which is why the model stays silent when it is behind.

## 11. 22,000 words that make a flower

*File: `js/flower.js`*

**One picture for all words.** Each phrase is drawn once into a large image, the atlas. A petal only needs to know which row to show.

**One shape, many copies.** With instancing, the graphics chip gets one rectangle and a list of 22,000 positions, directions, colours and sizes. It draws them all with one command.

**Where does each word go?** Sunflowers in nature place seeds at a turn of about 137.5°, the golden angle. No two directions line up, so there are no gaps. Petals are curved surfaces with points spread over them. The heart is filled by testing whether a point lies inside its outline. The name is drawn on a hidden canvas, and points are taken where there is ink.

**Changing shape.** The chip holds the position in shape A and in shape B and mixes them. Each word starts at a slightly different moment, so it looks like wind.

**No repeats.** Petal `i` gets message number `i * 7919 mod 22500`. Because 7919 shares no factor with 22500, the numbers cycle through all 22,500 before any repeats.

## 12. Zooming that feels right

*File: `js/deepzoom.js`*

Zooming usually goes to the middle of the screen. Here it goes to your fingers:

1. Find the 3D point under the middle of your fingers.
2. Change the distance by the ratio of the finger distances.
3. Move the target by `(1 - k)` of the way to that point, where `k` is the change in distance.

The point stays exactly under your fingers. If you touch an object, the turning centre moves to its depth, so dragging circles around that object. Near the outer limit the view drifts back to the middle, so nobody gets lost.

## 13. A photo becomes space

*File: `js/stargazer.js`*

1. Shrink the photo and read each pixel.
2. Skip nearly black pixels.
3. Turn each remaining pixel into a point of light in the same colour.
4. Estimate depth from brightness and smooth noise. A pixel much brighter than its neighbours is treated as a star and placed at a free depth.
5. Add larger, faint points for soft gas, and 900 distant stars all around.

A photo has no depth information, so the third dimension is an artistic guess, and the app says that.

The night sky is different. It uses a real star catalogue and turns it for the city's position and the time.

## 14. Voices that check themselves

*Files: `tools/make_voice.py`, `tools/gop.py`*

Thousands of German lines would be too many to check by ear every time. The recorder does this:

```flow
Text -> Voice model -> Cut silence -> Speech recogniser listens -> Same words? -> Keep
```

If the recogniser hears something else, it tries another take. Lines that keep failing are listed for a person. Letters that are spelled out are the hardest, so each letter is recorded in several ways and the clearest one is kept.

Every file name is a fingerprint of voice, language and text. If a text changes, its name changes, and an old recording can never play for a new sentence.

## 15. What to improve next

- Test difficulty with real players. Bots are only a start.
- Measure the memory model with real learners.
- Split the longest files (`kizuna.html`, `world.js`) into smaller ones, and break up very long lines.
- Add automatic checks that run on every change.
- Ask a security expert to review `cloud.js` and `GiftBuilder.java`.
