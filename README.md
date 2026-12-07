# The Last Ferry at Brinewick

![make.fun bounty](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)
![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/Bozet404/best-point-and-click-game-20261206-2000/rank.svg)
![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/Bozet404/best-point-and-click-game-20261206-2000/reward.svg)

An original point and click tale built for the [make.fun](https://make.fun/bounty/best-point-and-click-game-20261206-2000) bounty "Make the best point and click game".

Fog is swallowing Brinewick harbour, and the last ferry — with Wren's brother aboard — is feeling its way home with no light to steer by and no bell to listen for. The pier lantern is dry, the tide bell has lost its clapper to a thieving gull, its rope is frayed to a whisker, and the boathouse is locked. The only witness to all of it is Captain Brine, harbour cat, keeper of every secret worth a fish.

## How to play

Open `game/index.html` in a desktop browser — no network, no build step. Or serve the folder with any static file server.

- **Click** a hotspot and Wren walks there and acts. Hovering names what will answer back.
- **Verbs**: Walk, Look, Talk, Use (keys 1–4). Talking to Captain Brine opens dialogue choices; he remembers what you did.
- **Inventory**: click an object in Wren's satchel, then click where it belongs. Look + object reads its story.
- **Keyboard**: A/D or arrow keys walk, Tab cycles hotspots, Enter interacts, H hint, M sound, R restart, Esc puts an object away.
- **Hint** button always knows the next step, so nobody is stuck in the fog.

The puzzle is solved from the story, not by combining everything with everything: ask the cat, bribe the gull, mend the bell, light the lantern, ring the ferry home.

## Layout

- `game/index.html` — the stage, dialogue bar, verb buttons and inventory strip
- `game/src/story-data.js` — items, scenes and hotspots
- `game/src/paint-scenes.js` — the painted pier, boathouse and roof, drawn fresh each frame so the world answers the story
- `game/src/paint-actors.js` — Wren, Captain Brine and the gull
- `game/src/audio.js` — harbour sounds from oscillators and filtered noise, no audio files
- `game/src/game.js` — engine, dialogue, inventory and puzzle logic
- `main.ts` — hands the game, screenshots and dossier in, using `vendor/makefun-game.ts` from the kit
- `screenshots/` — real renders of the game in a browser

MIT licensed. Every name, place, drawing and sound is original to this entry.
