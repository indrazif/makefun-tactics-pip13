# Ronda Kampung: Lawan Maling Motor 🛵🌙

[![make.fun · best-turn-based-tactics-game-20261213-1600](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/indrazif/makefun-tactics-pip13/rank.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/indrazif/makefun-tactics-pip13/reward.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)

Turn-based tactics in a kampung alley at night. Lead three named night-watch
residents — **Pak RT** (kentongan), **Bang Jago** (flashlight), and
**Mbak Sari** (thrown sandal, range 3) — against three waves of motorbike
thieves who want the motorbike parked at the ronda post. The final wave is
led by boss **Bang Gondrong**.

## How to play

- Click a resident → green tiles show where they can move → click a tile.
- After moving, click a thief in the red frame to attack (floating damage,
  critical hits). Click the resident again to end their turn early.
- When all three residents have acted, the thieves move automatically —
  they rush the motorbike or fight whoever blocks them.
- **Win:** drive off all thieves in 3 waves before the motorbike is stolen.
- **Lose:** motorbike HP reaches 0, or all residents fall.
- Residents heal +16 HP between waves. Dialogue between waves.

## Run

Open `game/index.html` in a browser (single file, no assets, no network),
or stage the dossier with `node main.ts` (Node 22+).

## Repo layout

- `game/index.html` — the whole game (canvas, inline CSS/JS)
- `main.ts` — hand-in script: copies `game/` + `screenshots/` to the output
  folder and writes `dossier.json` via `vendor/makefun-game.ts`
- `screenshots/` — 4 judge screenshots (`?shot=1..4` scenes in the game)
