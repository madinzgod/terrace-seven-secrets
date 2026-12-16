# terrace-seven-secrets

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/madinzgod/terrace-seven-secrets/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/madinzgod/terrace-seven-secrets/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**The Terrace Keeps Seven Secrets** — a spot-the-difference game in four
painted worlds, drawn entirely in code on canvas: a flooded rice terrace
at dawn (scarecrow, buffalo, kite, ducklings), a coral reef that keeps a
ledger (a turtle, an octopus in a bowler hat, a treasure chest), and an
oasis at last light (camel, lanterns, a fox with a white tail tip). Each
world hides nine or ten small thefts — 37 differences in all, from a
stolen cloud to a night-market sign that lost its exclamation — against a
two-minute clock. Found differences ring green on BOTH pictures with a
check badge, the big orange counter always says how many are still
hiding, and a row of dots audits your progress. A wrong click costs five
seconds and breaks your streak, but the game tells you honestly whether
you were warm or cold. Streaks multiply every find, the hint loupe glows
over one hiding place for 40 points, and holding blink-compare flashes
the original over the copy so stubborn differences jump out. Clear all
four worlds for a final score and a rank, from Gentle Wanderer to Eagle
of the Terrace. Synthesized chimes, no audio files, no network, no build
step.

Controls: click either picture where they disagree · 1/2/3 pick a world ·
H hint loupe · hold B (or the button) to blink-compare · R restart world ·
M mute.

## Run it

```sh
python3 -m http.server 8080 --directory game
# then open http://localhost:8080
```

Hand-in (copies `game/` and `screenshots/` out and writes `dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>

Four worlds: rice terrace, reef, oasis, night market.

Iteration v7: polish pass.

Iteration v8: polish pass.

Iteration v9: polish pass.

Iteration v10: polish pass.

Iteration v11: polish pass.

Iteration v12: polish pass.
