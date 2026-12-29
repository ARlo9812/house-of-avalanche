# HOUSE OF AVALANCHE — the house cracks and tilts under every stone

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/ARlo9812/house-of-avalanche/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/ARlo9812/house-of-avalanche/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

A complete curling game for the make.fun bounty "Make the best curling game"
(https://make.fun/bounty/best-curling-game-20261228-2125), playable offline in a
desktop browser from `game/index.html`. No network requests, no libraries; all
art is drawn in code on a frozen lake at dusk under the aurora.

**The twist:** the house sits on a frozen lake that cracks and tilts under
every hard takeout. Each smash tips the ice toward the impact, and tilt
gravity drags the whole pack of stones at once — one hit can slide five
rival stones off the button, or drag your own shot stone in. The tilt meter
and spreading cracks are always on screen, and the sheet itself leans.

**The match:** 4 ends, 8 stones a side per end, hammer rules, end scoring by
closest stone. You aim with the mouse, charge weight by holding, set spin
with A/D, and sweep with SPACE to stretch a draw and hold its line. Four
rival skips form a ladder (keys 1–4) with readable intent — draw, guard,
takeout — chosen from who holds shot stone, tightening as you climb.

Run locally: `node serve.ts`, open http://localhost:8080.
Hand in: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` writes the
game, screenshots and dossier to `out/`.

MIT licensed.
