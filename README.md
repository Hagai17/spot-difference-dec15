[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Hagai17/spot-difference-dec15/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Hagai17/spot-difference-dec15/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

# Twinlight Harbor — Spot the Difference

Two pictures, one lie in every lantern. **Twinlight Harbor** is a complete
spot-the-difference voyage in four hand-painted chapters, drawn entirely with
canvas shapes — no images, no libraries, no network:

1. **Lantern Harbor** (dusk) — 9 differences among lighthouse bands, sail
   stripes, a wandering dock cat and a moon that changes shape.
2. **Clockwork Market** (noon) — 10 differences: a clock telling a new time,
   a vanished bunting flag, apples that became oranges, a flipped signpost.
3. **Coral Observatory** (deep) — 10 differences on a reef with a turtle, a
   treasure chest, a pearl that goes missing and a seahorse that turns around.
4. **Starlight Conservatory** (night) — 10 differences under a glass dome:
   a ringless planet, an owl in a hat, a comet that was not there before.

## How to play

- Click a difference in **either** picture. Found differences get a green
  ring and check on both panels; the counter always shows how many remain.
- Five hearts and a countdown clock per chapter. A wrong click costs a heart
  and five seconds; the unfound differences are circled in violet if you lose.
- Streaks multiply your score up to ×5. Finishing early earns a time bonus
  and a 1–3 star rating per chapter.
- **H** spends one of three hints (a pulsing dashed ring, −150 points).
- **Z** toggles a 2.1× magnifier lens that follows your mouse.
- **P** pauses, **R** restarts the chapter, **1–4** jump between chapters,
  and the arrow keys plus **Enter** mark differences from the keyboard.
- Achievements (First Lantern, Unaided Eye, Flawless Frame, Twinlight
  Keeper…) unlock as you clear chapters, with synthesized WebAudio chimes.

## Run it

```sh
node serve.ts          # serves game/ at http://localhost:8080
```

Or open `game/index.html` through any static file server. It plays offline
in desktop Chrome with keyboard and mouse.

Screenshot scenes are staged deterministically with
`?shot=cover|market|coral|win&seed=15` (see `shots.json` and
`game/src/shots.js`); the four frames in `screenshots/` are real renders of
those states.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/`
to the output directory and writes `dossier.json` with the kit's
`vendor/makefun-game.ts`. Running it twice writes identical bytes.

## Layout

- `game/src/scene-*.js` — one painter per chapter, each with its difference list
- `game/src/differences.js` — hit-testing and remaining-count engine
- `game/src/scoring.js` — streak multiplier, time bonus, stars, achievements
- `game/src/render.js` / `hud.js` — twin panels, rings, hint pulse, zoom lens, HUD
- `game/src/main.js` — state machine, timer, lives, hints, main loop
- `game/src/primitives.js` — shared canvas drawing helpers
