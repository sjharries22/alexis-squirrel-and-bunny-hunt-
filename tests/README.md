# Tests for ranger.html

These scripts open `ranger.html` in a headless browser (a browser with no window), play parts of the game through its test mode (`ranger.html#test`), print what happened, and save screenshots to `tests/out/`.

They do not touch `index.html`.

## Running

```sh
cd tests
npm install        # fetches d3, the one library the game loads
sh run-all.sh      # runs everything; each line should end "errors: []"
node whip.js       # or run one on its own to see its full output
```

Playwright (the tool that drives the browser) must already be installed. It is in Claude Code cloud sessions. Elsewhere: `npm install playwright && npx playwright install chromium`.

Nine scripts (`camera`, `fire-ants`, `hand-weapons`, `razor-hat`, `selfie`, `spear`, `stampede`, `tree`, `whip`) take an optional device name as the first argument, for example `node tree.js "iPad Pro 11 landscape"`. Their default is `iPhone 13 landscape`.

## What each one covers

| Script | Covers |
|---|---|
| `call-ins.js` | Every animal call-in finisher runs to the end, including the two-grizzly finisher (GRIZZLY CATCH) |
| `roger-finishers.js` | Roger's own finishers for fists, shovel, guns, chainsaw |
| `hand-weapons.js` | Bat, pickaxe, machete, whip: damage, reach, and their finishers |
| `whip.js` | Whip finisher (head hits the screen), from both sides |
| `spear.js` | Spear reach and damage, and its finisher (impaled, spear planted upright, body left standing on it), from both sides |
| `tree.js` | Tree finisher (impaled on a branch); second argument `K` uses kill-count mode's trees |
| `fire-ants.js` | Fire ant finisher on three poacher types |
| `scenery-kills.js` | All six scenery kills; first argument can be a list such as `tree,rock` |
| `quick-finishes.js` | Quick finishes during a hit chain, and when they apply |
| `razor-hat.js` | Razor hat super move |
| `stampede.js` | Stampede super move, including an empty screen |
| `harder-rules.js` | The 6-hits-in-a-row rule, meter fill rate, gun drop rate |
| `combat.js` | Jumping, knockdowns, barrels, guns, dynamite, losing a life |
| `flow.js` | Hit chains: Roger leaping from one poacher to the next |
| `gangs.js` | Poacher gangs taking turns, free finish every 20 hits |
| `waves.js` | Waves mode: waves growing, health back, upgrade pick every 3rd wave, boss on wave 5, end screen |
| `daily.js` | Daily hunt: today's twist on the title and in the run, two-minute clock, day streak |
| `bounty.js` | Bounties: progress, unlocks, starting weapon and outfit |
| `env-odds.js` | How often a finisher uses nearby scenery (30%, or 15% if the same kind as last time) |
| `selfie.js` | Gorilla selfie finisher (TROPHY SELFIE): head pulled off with the spine, the cut to the phone camera, the post with likes, and the camera view cleaned up afterwards, from both sides |
| `chain.js` | Finisher chains: Roger goes straight from one finisher into the next dizzy poacher in reach (also when the chain starts with the grizzly or the gorilla selfie finisher); a dizzy poacher too far away is left alone |
| `joystick.js` | Touch stick shows and moves Roger in every mode, and comes back after a lost finger-up, after the round ends with a finger down, and after play again |
| `combos.js` | Smoother movement (speeding up and slowing down), the glide on leaps, counters (perfect, double), hits on the beat versus mashing, style, a press during the cooldown still landing |
| `camera.js` | Close-up frames of long finishers: `node camera.js <device> <tag>` |

`sheet.py`, `sheet2.py` and `sheet3.py` join screenshots into one picture for a quick look. Run them from `tests/out/`; they need the Python library Pillow.

## Limits

These catch page errors and wrong game state. They do not check sound, a real phone, or whether something looks right: that still needs a person, or someone reading the screenshots.
- block.js: block button stops hits; a blocked swing auto-counters (+3 chain hits); jump button removed
