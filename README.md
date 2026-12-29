# Iron Front: World War

A turn-based WW2 grand-strategy game for phone and desktop browsers, inspired by *World Conqueror 4*.
It is one self-contained HTML file: HTML5 Canvas and vanilla JavaScript, no frameworks and no external assets.
The only things loaded over the network are two Google Fonts.
All art, sound and music are generated in code.

## Play and install

- **Play:** open the GitHub Pages site for this repo (Settings → Pages; it serves `index.html` from `main`).
- **Install as an app:**
  - iPhone/iPad: open the site in Safari, tap Share, then **Add to Home Screen**.
  - Android: open the site in Chrome, tap ⋮, then **Install app**.
  - Once installed it runs full-screen and works offline.

`manifest.webmanifest`, `sw.js` (offline cache) and the icons make it installable.

## Folder layout

```
index.html             the playable game (built from src/ by build.sh; this is what Pages serves)
manifest.webmanifest   app manifest (name, icons, full-screen)
sw.js                  service worker: caches the game for offline play
icon-192.png, icon-512.png
build.sh               src/ → index.html
src/
  template.html        the game: HTML, CSS and all game logic (~1,800 lines of dense JS)
                       holds four placeholders that build.sh fills in:
                       /*SFX*/  /*SPRITES*/  /*MAPDATA*/  /*MOTION*/
  sfx.js               Web Audio sound effects, plus a music engine that harmonises public-domain
                       national tunes (God Save the King, La Marseillaise, …)
  sprites_base.js      nation styles (STYLES), flags, tanks, infantry, artillery, battleship,
                       sprite cache, unitSprite(), badges, general portraits
  towns.js             regional city art
  landmarks.js         landmark art for ~44 real cities
  hq.js                high-detail overrides (4x sprites, drop shadows); detailed London, Paris,
                       Berlin, Moscow, Washington, Sydney, Beijing
  ships.js             destroyer, submarine, cruiser and carrier art
  planes.js            fighter, bomber, transport, paratrooper, anti-tank gun, rocket truck,
                       super-heavy tank
  map.json             map data (see "Map data")
  motion.js              shared transitions engine: only watches the page, never touches game state or saves
  motion_ui.js           what moves in this game (menu, papers, drawer, counters); respects reduced motion
tools/                 map generators (Natural Earth → hex grid + vector coast) and the coastline fix
tests/                 Playwright smoke tests (python3 + playwright + chromium); they load ../index.html
```

## Build and test

```
./build.sh                                   # writes index.html
cd tests && python3 t10.py                   # save/load round trip (expects "match True", "code match True")
python3 t8.py GER                            # several AI turns playing Germany, reports errors
python3 t23.py                               # loads all 5 scenarios and plays one turn of each
python3 t25.py                               # buildings, atomic bomb, promotions, diplomacy, war record, winter
python3 t26.py                               # 30-turn soak test at fast AI speed (USSR/USA entry, late-war units)
```

The tests drive the game through debug hooks that template.html exposes on `window`:

- `__G()`: the full game state
- `__cam`: the camera
- `__kill`, `__gx`: kill a unit, give a unit experience
- `__reach`, `__nbrs`, `__unitAt`, `__cityAt`, `__tileT`, `__UT`, `__isEnemy`, `__bloc`, `__movOf`, `__sc`, `__wxAt`, `__LAND`, `__h2p`, `__dims`: thin wrappers over internal rules and map helpers
- `__SFX`: the sound engine

## Architecture (src/template.html sections)

| Section | What lives there |
|---|---|
| CONSTANTS | Terrain types (`TERR`, `CH` char→terrain). Blocs: `BLOCS` (A Allies, X Axis, S Comintern, N Neutral). `POWER_DEFS`/`POWERS`, `ACTIVE` (AI-played powers), `INCOME` per city tier. Unit table `UT`. Scenarios `SCEN`. `TECHS`, `GRADES` (recruit quality), `TMULT` (type-vs-type multipliers), `CITYMULT`. Generals data and `makeGeneral`. `AIR` missions, `BUILD` (city buildings). |
| HEX MATH | Odd-q flat-top hexes, `HS=30`. `key(c,r)=c*1000+r`. `wrapC` (the map wraps horizontally; `PERIOD` = world width in px). `nbrs`, `hdist` (wrap-aware), `h2p`/`p2h`. |
| STATIC MAP | `tiles[r][c] = {t, rg, k}`. `t` = terrain; `rg` = original region code; `k` = owning country after `MERGE` (British colonies fold into GBR). `LANDID` = landmass ids, used to limit capital surrender. Vector `Path2D`s: `LANDP`, `COASTP`, `BORDERP`… |
| STATE | `G` (see below), `newGame(player, scenarioId)`, `addUnit`, `kill`, `relocate`, stats/log helpers, promotions (`gainXp`, `rankUp`). |
| RULES | `isEnemy`/`allied`/`blocOf`, damage (`unitAtk`, `unitDef`, `estDmg`, `counterEst`), `morale` (encirclement → Chaos), movement (`stepCost` → `stepCost0`, `computeReach`), `targetsFrom`, `spawnHexes`, supply (`supplyMap`, `applySupply`), seasons (`seasonOf`, `wxAt`), `startTurn` (income, supply, war entry), `capture`, `checkVictory`. |
| ACTIONS | Animated `moveUnit`, `doAttack` (blitz for heavy tanks), `recruit`, generals. |
| FOG OF WAR | `visSet()` (cached; `G.visDirty`), `seen`, `hiddenU`. |
| AIR FORCE | Airfields, `airTargets`, `airMission` (strike/bomb/para/recon/nuke), plane animation, `aiAir`. |
| PLAYER INPUT | `onTap` state machine (appoint, air targeting, recruit placement, attack, move). `whyBlocked` explains invalid moves. |
| AI | `aiTurn` → `aiTech`, `aiRecruit` (also builds factories/forts), `aiAir`, `aiUnit` per unit (goal-seeking with attack evaluation). AI speed x1/x3/skip. |
| SAVE / LOAD | `snapshot()`/`restore()`, localStorage slots `ironfront-auto` and `ironfront-save`, base64 save codes. |
| UI | HUD, drawers/panels (unit, city, recruit cards, shipyard, airfield, buildings), modals (nations/diplomacy, research, generals, help, war record, game over), main menu (scenario, nation, fog toggle). |
| CAMERA & POINTER | Pan, pinch/scroll zoom, tap → `p2h` → `onTap`. |
| RENDER | Cached far-zoom layers. View buffer `vbuf`, redrawn when its key changes (camera, `mapVer`, weather, fog version). Hex terrain under a vector sea mask, country tints, weather overlay, fog overlay. Then cities, units, general tags, planes, particles and floating text, drawn once for each visible world copy (wraparound). |

### Game state `G`

- **Basics:** `turn` (turn 1 = Sep 1939; one month per turn), `cur`, `sc` (scenario id), `fog`, `wx` (season), `over`, `busy`, `started`.
- **Collections:** `units[]`, `cities[]`, `fac{power:{gold,ind,tech,tl{…tech levels}}}`, `gens{power:[generals]}`, `alive{}`.
- **War entry and war record:**
  - `dormant{p: entryTurn}`: USSR/Mongolia enter in turn 22 (Jun 1941), USA in turn 28 (Dec 1941). The power the player controls is never dormant.
  - `bloc{p: overrideBloc}`: the USSR joins the Allies on entry.
  - `stats{p:{k,l,c,r}}` (kills, losses, captures, recruits), `log[[turn,text,colour]]`, `recon[]`.
- **Unit:** `{id,type,f,c,r,k,hp,moved,attacked,blitz,attackedOnce,gen,lv,xp,oos}` plus render fields `px/py`.
- **City:** `{name,c,r,k,rg,owner,tier,hp,max,capital,rec,land,port,dock,air,sortie,reconT,b{fac,bar,fort,aa}}`.

### Rules summary

- **Units:**
  - Land: infantry, anti-tank gun, light tank, heavy tank, super-heavy tank (research), artillery, rocket artillery (research), paratroopers (air-dropped only).
  - Naval (built at ports): destroyer, submarine, cruiser, battleship, carrier.
  - Artillery and rockets can't fire after moving. Ranged attacks of 2 or more hexes get no counter-attack. Submarines only attack ships, and only destroyers can hit back at them.
- **Movement:**
  - A unit moves once per turn and can't move after attacking.
  - Moving next to an enemy ends the move.
  - No two units on one hex.
  - Land units can embark onto the sea (weak while afloat).
  - Heavy tanks can't enter mountains.
  - Snow and monsoon add +1 movement cost (the Soviets ignore snow).
- **Cities:** tiers 1–3 give gold, industry and tech. An enemy city's HP must reach 0 before a unit can move in and capture it. Taking a capital makes that country's cities on the same landmass surrender.
- **Supply:** a land unit more than 7 hexes from a friendly city, or cut off by enemy units, is out of supply. It loses 8% of max HP per turn and fights at 80%.
- **Victory:** in the full war, knock out every enemy power. In a scenario, the attacking bloc must hold every objective city before the turn limit runs out.

## Map data (src/map.json)

| Key | Contents |
|---|---|
| `terr` | 123 strings of 272 chars, one per hex row. Characters: `~` sea, `.` plains, `f` forest, `m` mountain, `d` desert, `t` tundra. |
| `ctry` | 123 strings of 272 chars. Each char indexes `codes` through the `SYM` alphabet; space means none. |
| `codes`, `countries` | Region codes, plus each region's name and faction. |
| `cities` | `[name, col, row, regionCode, tier, …]` |
| `vec` | Delta-encoded integer polylines: `land`, `coast`, `lakes`, `borders`, `hexb`. |

Source geography is Natural Earth 1:50m (public domain), Mercator projection, 272×123 hexes (33,456).
Modern countries are mapped to 1939 nations in genmap3.py (`MAP1939`, `OVERRIDE`).
To regenerate the map, clone Natural Earth and set NATURAL_EARTH to its geojson folder, run genmap3.py and genvec.py, then re-run `measure_coast.py` and `fix_coast.py` afterwards, or the coast mismatch bug comes back.

## Gotchas for whoever works on this next

- **Shared global scope:** all sprite files and the game share one global scope. A game function once collided with `wake()` in ships.js (it's now `wakePower`). Grep before adding a global name.
- **Hex keys** are `c*1000+r` numbers, not strings.
- **Wraparound:** column 0 is next to column 271. Always use `wrapC`/`hdist`, and when drawing near the seam pick the world copy (`±PERIOD`) closest to the camera.
- **Saves are positional arrays.** Append new fields at the end and default them in `restore()` so old saves keep loading (see how `xp`, `oos`, buildings and `recon` were added).
- **Cache invalidation:**
  - after changing tile ownership, set `tintDirty=true; mapVer++`;
  - after anything that changes what the player can see, set `G.visDirty=true`;
  - the view buffer key also includes `G.wx` and the fog version.
- **Neutral powers (bloc N) count as enemies to everyone**, but `airFoe(…, ai)` and the AI avoid attacking them. Dormant powers are at peace with everyone (`isEnemy` returns false).
- **Mobile first:** the UI is designed for a ~390 px-wide phone screen, and the drawer must stay scrollable (`touch-action: pan-y`).
- **Real people:** generals are real historical figures but are shown as uniform silhouettes, not faces.

## Feature history (roughly in order)

1. Hex world map → real countries → ~33k hexes → exact vector coastlines → horizontal wraparound.
2. Main menu with a nation pick; nation-specific unit sprites; city icons in the World Conqueror 4 style.
3. Enemy HP bars in red; saves, autosave and save codes.
4. WW2 styling, real generals with portraits, World Conqueror 4-style HUD, recruit quality grades.
5. Free general appointment; British colonies merged into the UK; general name tags.
6. Regional towns, real city landmarks, high-detail art, a proper Eiffel Tower.
7. Ports and shipyards with five ship classes.
8. Air force: air strikes, bombing raids, paratroopers.
9. Synthesised sound effects.
10. Music, campaigns/scenarios, promotions, diplomacy, supply, weather, buildings, fog of war, new units and the atomic bomb, war record.
11. Movement fixes: tiles now match the drawn coastline, and blocked moves are explained.
12. End-turn confirmation; more gold for the player on every difficulty.
13. Neutrals join the war on schedule, armistices, healing and reinforcement, oil, beachheads, fighter wings, smarter AI, difficulty levels.
14. Undo/redirect a move, NEXT unit, battle preview, unit list, 3 save slots, War Gazette newspaper, animations, tutorial, hot-seat, scenario editor, installable app (PWA).
15. Players can walk into undefended cities (the AI still has to breach them); artillery can move and fire; nation flags on units; the 1935–45 German flag.
16. National music for the major powers.

## Ideas not done yet

- An "undo last move" button.
- Merging or reinforcing damaged units, and unit healing in cities.
- Smarter AI: naval invasions, air superiority, using supply.
- A larger end-game victory screen with a map replay.
