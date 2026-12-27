# Tideling · Howl.jam

[Try it live](https://winterlabs.srv1165436.hstgr.cloud/tideling/) · [Watch the 54-second demo](https://winterlabs.srv1165436.hstgr.cloud/tideling/watch.html) · [Source and tests](https://github.com/ayushozha/winter-labs-2026/tree/main/projects/tideling)

An orange fox is trying to get home. A blue fox follows exactly three moves later, including every turn you spend waiting. At the start you’ll see them sharing a stone. Walk across the sun and enter the arch on the turn the blue fox touches the sun.

The first crossing is six moves. The next puts the sun a little too close to the arch, so you have to spend an extra turn somewhere. Later paths add fireflies and a moon that holds up a bridge. The echo is a record of what you’ve already done, so you control both foxes with one set of inputs.

## Controls

Use arrow keys, WASD, swipes or a tap on a neighboring stone. Space waits one turn, Z takes the last turn back and R restarts. The crossing title opens all twelve puzzles and their best scores. Hint searches forward from your current position. In a dead end it recommends undoing a move. Sound and records stay in this browser.

## How the project was made

OpenAI Codex designed and implemented this original game during the jam, wrote the puzzles, solver, Canvas artwork for both foxes and stones, effect synthesis, tests, film code and copy. OpenAI ImageGen supplied the visual concept and original pond painting. The film uses Motion Studio, the game's own renderer and OpenAI Sound for narration. Inter and Source Serif 4 are distributed under the SIL Open Font License with their notices. This entry uses AI tools and is outside the Best Homemade category.

## Reproduce it

Run `npm run build` and serve the generated dist folder over HTTP. Open /tideling/. No account or service key is needed.

Run `node --test projects/tideling/game.test.mjs` to verify the optimal routes, delay and collision rules. With Python and Playwright Chromium installed, run `python test/flows.py tideling --film` and `python tools/itch.py tideling`. The second command packages a browser build, extracts it, then replays all twelve levels on desktop and phone viewports with external network requests treated as failures.

The state stores four stone positions and a bit mask of collected fireflies. Each move shifts the queue, including a wait. The second retained position is the future echo for a proposed move. Breadth-first search uses the identical transition to compute a shortest route. The queue and the bit mask together distinguish states that look identical if only the fox is considered.
