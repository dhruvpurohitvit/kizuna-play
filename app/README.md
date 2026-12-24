# The app folder

```
src/main/java/     Four Java files: the screen, the gift builder, the microphone, the word scorer
src/main/res/      Icon, app name, theme
src/main/assets/www/   The whole app as web pages
```

Inside `www/`:

| Folder | What is there |
|---|---|
| `index.html`, `home.html` | The Maker, and what the receiver sees first |
| `js/` | Shared code. Start with `core.js`, `games.js`, `look.js` |
| `js/quick/`, `js/arena/`, `js/learn/` | Quick games, battles, German course |
| `js/art/`, `js/cases/`, `js/mf/` | Paintings and mystery cases (data) |
| `games/` | One page for each game |
| `adv/` | The adventures, with their own small library |
| `learn/`, `data/`, `story/` | Course page, lists and levels, story scripts |
| `audio/`, `img/`, `fonts/` | Sounds, pictures, letters |
| `lib/` | three.js and TweetNaCl |

**The one rule to remember:** everything in `www/` is shipped to phones. Keep notes, keys and drafts out of it.

Every file is explained in [guide 2](../docs/guide/2-every-code-file.md).
