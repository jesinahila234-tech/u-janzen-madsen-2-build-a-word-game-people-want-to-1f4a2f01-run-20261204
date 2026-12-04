[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/jesinahila234-tech/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01-run-20261204/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/jesinahila234-tech/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01-run-20261204/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# Wordmeld — the blend-word game

Two words walk in. One word walks out. Each round shows two source words
(SMOKE + FOG) and you type the single real word they fuse into (SMOG) —
a portmanteau. Eight rounds per game: rounds 1–3 easy, 4–6 medium, 7–8 hard,
drawn from a verified bank of 36 genuine blends and shuffled with a seeded
RNG, so `?seed=1` always deals the same game.

## Scoring

- 100 points per correct blend
- Speed bonus up to +50, draining over 20 seconds
- Streak bonus +10 per current streak
- 3 tries per round; after the 2nd wrong guess the first letter is revealed
  free; a Hint button reveals it early for −25 points
- After 3 wrong tries the answer is revealed and the round scores 0
- End screen shows final score, best streak, rounds solved, accuracy, and a
  rank title (Apprentice Melder / Wordsmith / Blend Master / Word Alchemist)

## Controls

- Type letters to fill the answer tiles, **Enter** to submit, **Backspace** to edit
- Mouse: **Check** submits, **Hint** reveals the first letter (−25), **Next**
  advances after a resolved round, **Start Melding** / **Play Again** start a game

## How to run

```sh
node serve.ts
```

Then open http://localhost:8080 in a browser. No build step, no libraries,
no network requests — plain static files under `game/` (index.html + ES
modules in `game/src/`).

## Screenshot scenes

`?shot=start&seed=1` title screen, `?shot=play&seed=1` round 4 in progress
just after a correct answer, `?shot=end&seed=1` final results screen.

## Source layout

- `game/src/config.js` — tuning knobs + the verified word bank
- `game/src/random.js` — seeded RNG (mulberry32) + shuffle
- `game/src/world.js` — game state and rules (no DOM)
- `game/src/render.js` — DOM rendering of the three screens
- `game/src/input.js` — keyboard and mouse input
- `game/src/shots.js` — `?shot=` scene staging for screenshots
- `game/src/style.css` — the word-laboratory theme
- `game/src/main.js` — bootstrap + game loop

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
