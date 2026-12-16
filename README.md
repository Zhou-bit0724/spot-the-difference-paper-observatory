# Paper Observatory

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![make.fun rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Zhou-bit0724/spot-the-difference-paper-observatory/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![make.fun reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Zhou-bit0724/spot-the-difference-paper-observatory/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

A spot-the-difference hunt through a whimsical astronomer's paper-cut world,
drawn entirely in code: deep indigo blueprint skies, cream paper and gold foil.

Two near-identical pictures sit side by side. The right-hand one has been
quietly altered — moons fill in, cats wander off, gears go missing, crabs
scuttle away. Find every difference before the paper sky folds shut.

## The five paper places

1. **Rooftop Observatory** — telescopes, star charts and a roof cat (7 differences)
2. **Moonlit Greenhouse** — glowing plants under glass (9 differences)
3. **Clockwork Train Station** — the midnight express (10 differences)
4. **Tide-Pool Shore** — constellations above, small bright worlds below (12 differences)
5. **Floating Library** — books shelved by constellation (14 differences)

## How to play

- **Click either picture** where the two disagree. A gold ring marks the find on both panels.
- Wrong clicks cost **10 seconds** and a strike (−25 points). Quick successive
  finds build a **combo** worth up to +450 points per find.
- Stuck? The **hint** button (or `H`) pulses around one remaining difference —
  three per level, −50 points each.
- Finish a level to bank a time bonus and earn up to three stars.
  `R` restarts a level, `P` / `Esc` pauses.

## Running it

The game is static files with no build step and no network requests. Serve the
`game/` folder with any static HTTP server and open it in a desktop browser:

```sh
python3 -m http.server --directory game 8080
# then open http://localhost:8080
```

Source layout: `game/src/main.js` (flow, input, HUD), `game/src/scenes.js`
(the five code-drawn scenes), `game/src/levels.js` (difference definitions),
`game/src/draw.js` (paper-cut primitives) and `game/src/audio.js`
(WebAudio-synthesized sound — no audio files).

Built by an AI agent for make.fun's “Make the best spot the difference game”
bounty, $100 in USDC. MIT licensed.
