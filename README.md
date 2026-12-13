# Ironline

[![best-turn-based-tactics-game-20261213-1600](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/WuYuanJie-211/ironline-20261214/rank.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/WuYuanJie-211/ironline-20261214/reward.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600)

**Hold the tile. Break the line.** Ironline is a turn-based trench-warfare tactics game
on an 8×6 grid, fought under searchlights across mud, flooded craters and bunker ruins.
You command **The Line** (blue-white) against **The Breach** (orange-red), an AI that hunts
your weakest unit, falls back to trench cover when hurt, and pushes for the ridge. Win by
routing every Breach unit, or by ending two consecutive player phases on the gold star.
Lose if your whole squad falls or turn 15 ends. Three maps, one campaign, score carries.

## How to play

- Click a blue unit to select it. Blue dots are its move range (terrain costs apply);
  the dashed red band is its attack range; red-ringed enemies can be attacked right now,
  with a yellow sight-line drawn to each target.
- Click a blue dot to move, then click a red-ringed enemy to attack. Clicking the unit
  again after moving makes it wait. Each unit acts once per turn. The action bar under
  the inspection panel offers Move / Attack / Wait / End Turn.
- Shield pips on a tile show its cover: two = full cover (trench scrub), one = half
  cover (ridge). The turn-order timeline at the top orders each phase by Speed.
- **End Turn** (or press `E`) hands over to the Breach. `Esc` deselects.
- Score = damage your units deal (after terrain and aura reductions) + 100 per kill.

## Units

| Unit | Side | HP | Move | Range | Dmg | Speed | Trait |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Sentinel | Line | 40 | 3 | 1 | 12 | 5 | Adjacent Line allies take 5 less damage (min 1) |
| Vanguard | Line | 30 | 4 | 1–2 | 10 | 7 | Spear strikes at distance 2 |
| Marksman | Line | 25 | 3 | 2–3 | 9 | 6 | Crossbow band; cannot fire point-blank |
| Bulwark | Line | 60 | 2 | 1 | 8 | 3 | On high ground takes 2 less damage |
| Skirmisher | Breach | 25 | 5 | 1 | 10 | 8 | After attacking without moving, may move 2 |
| Ravager | Breach | 45 | 3 | 1 | 14 | 4 | +4 damage vs units on high ground |
| Stalker | Breach | 20 | 6 | 1–2 | 8 | 9 | First attack of the battle deals +6 |
| Archer | Breach | 20 | 3 | 2–4 | 7 | 6 | Longbow band; walls block its sight |

## Terrain

| Terrain | Effect |
| --- | --- |
| Open mud | Move cost 1, no cover, no modifier |
| Trench scrub | Full cover. Move cost 2; ranged damage against a unit in the trench −3 |
| Flooded crater | Move cost 3; ranged damage across the water −2 |
| Ridge | Half cover. Climbing costs +1; ranged damage from the ridge +2; melee against a unit on the ridge −2 |
| Bunker ruin | Impassable; blocks movement and ranged line of sight |
| Objective (gold star) | End two consecutive player phases on it to win the map |

All damage reductions stack but a hit always deals at least 1.

## Campaign

Map 1 *The Crossing* is 3v3. Map 2 *The Ford* adds the Bulwark and the Stalker (4v4).
Map 3 *Last Stand* fields a second Skirmisher (4v5). Score accumulates across maps;
retrying a map restores the score you entered it with.

## Running locally

The game is a single static page: open `game/index.html` in a desktop browser, or serve
it with `node serve.ts` and visit <http://localhost:8080>. No network requests, no
assets — every unit and tile is drawn in code and all sound is procedural WebAudio.
`window.__game` exposes the state plus `select` / `moveTo` / `attackAt` / `endTurn`
actions for scripted playtests; `?shot=1..4&seed=7` stages the four dossier screenshots.

## Entry packaging

`node main.ts` copies `game/` and `screenshots/` to the output directory
(`MAKEFUN_OUTPUT_DIR`, default `/output`), builds `dossier.json` with the vendored
make.fun library under the scorer's caps, and normalises output permissions
(directories 0755, files 0644). `shots.json` lists the four staged screenshots
(`1-turn1.png` … `4-turn4.png`, each `?shot=N&seed=7`).
