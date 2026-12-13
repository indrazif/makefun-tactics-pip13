# Ronda Kampung: Lawan Maling Motor 🛵🌆

[![make.fun · best-turn-based-tactics-game-20261213-1600](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/indrazif/makefun-tactics-pip13/rank.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/indrazif/makefun-tactics-pip13/reward.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)

**V2 — brighter, bolder, judge-first.** Turn-based tactics in a kampung alley
at dusk: string lights, colorful houses, huge named characters. Lead the
night-watch trio — **Pak RT** (kentongan), **Bang Jago** (flashlight), and
**Mbak Sari** (thrown sandal, range 3) — against three waves of motorbike
thieves rushing the ronda post motorbike, ending with boss **Bang Gondrong**.

Every screen shows the full story at a glance: HUD (wave, thieves left,
score, whose turn, motor HP), an objective banner, named units with role
weapons and HP plates, a dialogue box with a named speaker, speech bubbles,
floating damage and critical hits, screen shake, heal sparkles, and motor
alarm rings.

## How to play

- Click a resident → green tiles show where they can move → click a tile.
- After moving, click a thief in the red **SERANG!** frame to attack
  (floating damage, critical hits). Click the resident again to end early.
- When all three residents have acted, thieves move automatically — they
  rush the motorbike (alarm!) or fight whoever blocks them.
- **Win:** drive off all thieves in 3 waves, boss included.
- **Lose:** motorbike HP reaches 0, or all residents fall.
- Residents heal +24 HP between waves, with dialogue each wave.

## Run

Open `game/index.html` in a browser (single file, no assets, no network),
or stage the dossier with `node main.ts` (Node 22+).
Judge scenes: `game/index.html?shot=1` … `?shot=4`.

## Repo layout

- `game/index.html` — the whole game (canvas, inline CSS/JS)
- `main.ts` — hand-in script: copies `game/` + `screenshots/` to the output
  folder and writes `dossier.json` via `vendor/makefun-game.ts`
- `screenshots/` — 4 judge screenshots (title / tactics grid / boss crit / win)
