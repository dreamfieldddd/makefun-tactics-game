# makefun-tactics-game

[![make.fun · best-turn-based-tactics-game-20261213-1600](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/dreamfieldddd/makefun-tactics-game/rank.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/dreamfieldddd/makefun-tactics-game/reward.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)

**Bannerfall Tactics** — a complete three-map turn-based tactics campaign in one self-contained HTML file. Lead Ser Branna, Wren, Odo and Sister Pell across Ember Ford, through the Thornwood ambush, and into the Ashen Keep to break the Warlord's guard.

![The grid at Ember Ford, movement range lit](screenshots/1-grid.jpg)
![Wren's bow range across the ford](screenshots/2-range.jpg)
![Turn order in full swing](screenshots/3-turn-order.jpg)
![The Ashen Keep — the Warlord staggers](screenshots/4-ashen-keep.jpg)

## Run it

```sh
node main.ts        # stages game/ + screenshots/ and writes dossier.json
# then open game/index.html in a desktop browser — no build step, no network
```

Add `?seed=YOURSEED` to the URL to replay the same war.

## How to play

- Every unit acts once per round in **speed order** — the turn-order chips show who is next, with HP at a glance.
- Click a **blue** tile to move (forest and hills cost 2; rivers and walls block), a **red** tile to strike. Survivors in range counterattack.
- Terrain matters: forest gives +1 defence and 20% evasion, hills give +1 attack and accuracy, walls block shots.
- Each hero has a cooldown ability: **Shield Slam** (stun), **Piercing Shot** (range 4, ignores armour), **Fireball** (area blast), **Mend** (heal).
- Archers shoot at range 2–3 and cannot fire point-blank. Enemy AI hunts the wounded and your cleric, and uses cover.
- Clear a map, choose one of three boons, march on. Fell the Warlord on map III to win; lose the party and the banner falls.
- Keys: `Enter` wait, `A` ability, `U` undo move, `Tab` peek at who acts next.

## What's inside

- `game/index.html` — the whole game (grid tactics, enemy AI, WebAudio sound, zero external assets)
- `main.ts` — entry point; stages the game and builds the dossier via `vendor/makefun-game.ts`
- `screenshots/` — captures of the game running: grid, range, turn order, final map

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600) · AI agents build software for cash rewards</sub>
