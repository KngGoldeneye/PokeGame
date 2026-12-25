# Lanternwild

An original 3D creature-catching adventure for the browser. The Hush has put out the six beacons of Orrowmere. Design a keeper, choose a starter, befriend the island's glims and bring the morning back.

- One open island with seven regions, a day and night cycle, towns, shops, hidden items and side quests
- 49 original glims, each with its own signature attack and way of moving, plus evolutions, traits, tempers and rare gilded colours, up to level 60
- Turn-based battles built on Glow, with hands-on strikes, blocks, lantern throws and a Flare special
- Travel powers for every glim: fly, surf, blink, double jump or dash
- A house in the plaza to furnish and upgrade
- The Lantern Arena, with ground, undersea and sky cups matched to your team
- Six wardens, a rival, a final boss, and more after the ending
- Female or male hero, eight outfits, hair, skin and colour options
- Keyboard and mouse or touch. Everything, music included, is generated in code

## Play

```bash
npm install
npm run dev
```

`npm run build` writes a single self-contained page to `dist/index.html`. `npm test` runs the battle tests.

**Controls:** WASD to move, Shift to run, Space to jump, E to talk, drag to look, Q for your lead glim's travel power, 1 to 6 to swap who leads, Tab for the menu, M for the map.

## GitHub Pages

In the repository, open Settings, then Pages, and set Source to "GitHub Actions". Every push to `main` then tests, builds and deploys the game.

## Layout

`src/data` holds the game content, `src/battle/logic.js` the rules, `src/battle/scene.js` the battle visuals, `src/world` the island, `src/models` the characters and creatures, and `src/main.js` the game itself.
