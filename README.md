# Ironline

[![best-turn-based-tactics-game-20261213-1600](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/WuYuanJie-211/ironline-20261214/rank.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/WuYuanJie-211/ironline-20261214/reward.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600)

**Hold the bridge. Break the Breach.** Ironline is a turn-based tactics game on a
10×7 battlefield split by a river: forests, hills, ruins and one narrow bridge with a
gold star at its heart. You command **The Line** (blue) — Knight, Lancer, Archer, Medic
and Pyromancer — against **The Breach** (red), an AI that hunts your weakest unit and
fights for the crossing. Win by routing every Breach unit, or by ending four player
phases on the bridge star. Lose if your whole squad falls or turn 15 ends. Three maps,
one campaign, score carries.

Every defender **counterattacks** at half damage when the attacker is inside its range
band — the forecast panel shows the trade before you commit.

## How to play

- Click a blue unit to select it. Blue dots are its move range (terrain costs apply);
  red-ringed enemies can be attacked right now, with a yellow sight-line to each target
  and a forecast of damage and counter-damage.
- Click a blue dot to move, then click a red-ringed enemy to attack — or a green-crossed
  ally to heal (Medic). Each unit acts once per turn.
- **End Turn** (or press `E`) hands over to the Breach. `Esc` deselects.
- Score = damage your units deal (including counterattacks and splash, after all
  reductions) + 100 per kill.

## Units

| Unit | Side | HP | Move | Range | Dmg | Speed | Trait |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Knight | Line | 44 | 3 | 1 | 12 | 5 | Aura: adjacent Line allies take 3 less damage (min 1) |
| Lancer | Line | 30 | 5 | 1 | 10 | 8 | Charge: +4 damage after moving 3+ tiles |
| Archer | Line | 24 | 3 | 2–3 | 9 | 6 | Longbow band; +2 damage from a hill |
| Medic | Line | 26 | 4 | 1 | 4 | 7 | Heal: restore 14 HP to an ally within 2 tiles |
| Pyromancer | Line | 24 | 3 | 1–2 | 8 | 6 | Splash: enemies beside the target take 4 |
| Brute | Breach | 48 | 3 | 1 | 14 | 4 | +4 damage against units on a hill |
| Stalker | Breach | 22 | 6 | 1 | 9 | 9 | First strike: first attack deals +6 |
| Raider | Breach | 28 | 5 | 1 | 10 | 8 | After attacking without moving, may move 2 |
| Hexer | Breach | 22 | 3 | 2–4 | 8 | 6 | Long hex band; ruins block its sight |
| Marauder | Breach | 34 | 4 | 1 | 11 | 5 | +3 damage against wounded targets |

## Terrain

| Terrain | Effect |
| --- | --- |
| Plains / Road | Move cost 1, no cover |
| Forest | Move cost 2; ranged damage against a unit in the forest −3 |
| Hill | Enter cost 2; ranged damage from the hill +2; melee against a unit on the hill −2 |
| River | Impassable — cross at the bridge |
| Bridge / Star | Move cost 1; end four player phases on the star to win |
| Ruins | Impassable; blocks movement and ranged line of sight |

All damage reductions stack but a hit always deals at least 1.

## Campaign

Map 1 *The Crossing* is 3v3. Map 2 *The Ford* fields the full squads (5v5) at the
bridge. Map 3 *Last Stand* adds a second Stalker (5v6). Score accumulates across
maps; retrying a map restores the score you entered it with.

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
