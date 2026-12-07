// Story data for The Last Ferry at Brinewick: the objects Wren can carry,
// the three painted places she can stand in, and every hotspot that answers
// a click. Puzzle logic lives in game.js; this file only describes the world.

export const ITEMS = {
  tideChart: {
    name: 'tide chart',
    blurb: 'A chart of Brinewick harbour, inked by Wren herself. Two notes in the margin: "lantern lit" and "bell rung", both underlined twice.',
    icon: '<svg viewBox="0 0 48 48"><rect x="7" y="10" width="34" height="28" rx="3" fill="#e8d9b0" stroke="#8a6d3b" stroke-width="2"/><path d="M12 30c6-8 10 2 16-6 3-4 6-3 8-1" fill="none" stroke="#1d6e7e" stroke-width="2.4"/><circle cx="34" cy="17" r="3" fill="#c0392b"/><path d="M12 17h10M12 22h7" stroke="#8a6d3b" stroke-width="2"/></svg>',
  },
  brassWhistle: {
    name: 'brass whistle',
    blurb: 'The harbourmaster\'s whistle. One blast means "mind the ropes"; two means "gulls, clear off". Captain Brine hates it personally.',
    icon: '<svg viewBox="0 0 48 48"><path d="M4 20h22l6 6c6 1 10 5 10 10 0 6-5 10-11 10S20 42 20 36c0-3 1-5 3-7H4z" fill="#e0a83c" stroke="#8a5d14" stroke-width="2"/><circle cx="31" cy="36" r="4.5" fill="#8a5d14"/><rect x="14" y="15" width="9" height="7" rx="2" fill="#f6cf7d" stroke="#8a5d14" stroke-width="1.6"/><path d="M36 8l3-3M41 13l4-1" stroke="#f6cf7d" stroke-width="2.4" stroke-linecap="round"/></svg>',
  },
  saltedFish: {
    name: 'salted fish',
    blurb: 'A very serious salted herring. To a gull, this is a wedding feast. To Captain Brine, it is back rent.',
    icon: '<svg viewBox="0 0 48 48"><path d="M6 24c8-9 20-12 30-6l6-6-2 12 2 12-6-6c-10 6-22 3-30-6z" fill="#9fb8c4" stroke="#4a6b7a" stroke-width="2"/><circle cx="15" cy="21" r="2.4" fill="#16222e"/><path d="M22 16c3 5 3 11 0 16" fill="none" stroke="#4a6b7a" stroke-width="2"/></svg>',
  },
  ironKey: {
    name: 'iron key',
    blurb: 'A heavy iron key, smelling of fish and secrets. It fits exactly one lock in Brinewick, and Wren knows which.',
    icon: '<svg viewBox="0 0 48 48"><circle cx="15" cy="24" r="9" fill="none" stroke="#b9c4cc" stroke-width="4.5"/><path d="M23 24h17M34 24v8M40 24v6" stroke="#b9c4cc" stroke-width="4.5" stroke-linecap="round"/></svg>',
  },
  oilFlask: {
    name: 'flask of lamp oil',
    blurb: 'Whale-free, gull-free, guaranteed to burn through the thickest Brinewick fog. The label says so, in Wren\'s handwriting.',
    icon: '<svg viewBox="0 0 48 48"><path d="M20 6h8v8l5 7v17a4 4 0 0 1-4 4H19a4 4 0 0 1-4-4V21l5-7z" fill="#7a4a21" stroke="#4a2c10" stroke-width="2"/><path d="M15 28h18v10a4 4 0 0 1-4 4H19a4 4 0 0 1-4-4z" fill="#e0a83c"/><rect x="19" y="3" width="10" height="5" rx="1.5" fill="#c9b896"/></svg>',
  },
  coiledRope: {
    name: 'coiled rope',
    blurb: 'Good tarred rope, coiled the way the harbourmaster taught her: over, under, and never mind the gulls watching.',
    icon: '<svg viewBox="0 0 48 48"><circle cx="24" cy="26" r="15" fill="none" stroke="#c9a86a" stroke-width="5"/><circle cx="24" cy="26" r="8" fill="none" stroke="#a9854c" stroke-width="4.5"/><path d="M36 14c4-4 7-3 8 1" fill="none" stroke="#c9a86a" stroke-width="4" stroke-linecap="round"/></svg>',
  },
  bellClapper: {
    name: 'bell clapper',
    blurb: 'The tide bell\'s iron heart, warm from a gull\'s nest. Without it the bell only sighs; with it, the whole harbour listens.',
    icon: '<svg viewBox="0 0 48 48"><path d="M24 5v14" stroke="#8a6d3b" stroke-width="4" stroke-linecap="round"/><circle cx="24" cy="31" r="12" fill="#5a6b76" stroke="#2e3d47" stroke-width="2.5"/><path d="M17 25c2-3 5-5 8-5" fill="none" stroke="#d7e3ea" stroke-width="3" stroke-linecap="round"/></svg>',
  },
};

// Hotspot rectangles are in canvas coordinates (1280 x 540). `stand` is where
// Wren walks to before she acts, so every click answers with footsteps first.
export const SCENES = {
  pier: {
    title: 'Brinewick Pier, dusk',
    floorY: 486,
    spawnX: 430,
    hotspots: [
      { id: 'lantern', name: 'pier lantern', x: 96, y: 150, w: 110, h: 330, stand: 215 },
      { id: 'barrel', name: 'fish barrel', x: 262, y: 356, w: 104, h: 128, stand: 385 },
      { id: 'crates', name: 'harbour crates', x: 452, y: 330, w: 150, h: 154, stand: 470 },
      { id: 'boathouseDoor', name: 'boathouse door', x: 668, y: 268, w: 104, h: 216, stand: 700 },
      { id: 'cat', name: 'Captain Brine', x: 842, y: 322, w: 128, h: 150, stand: 820 },
      { id: 'bell', name: 'tide bell', x: 1052, y: 128, w: 168, h: 356, stand: 1040 },
    ],
  },
  boathouse: {
    title: 'Inside the boathouse',
    floorY: 492,
    spawnX: 300,
    hotspots: [
      { id: 'stove', name: 'iron stove', x: 120, y: 282, w: 150, h: 202, stand: 300 },
      { id: 'workbench', name: 'workbench', x: 420, y: 300, w: 300, h: 184, stand: 560 },
      { id: 'shelf', name: 'bottle shelf', x: 790, y: 168, w: 220, h: 130, stand: 880 },
      { id: 'ladder', name: 'ladder to the roof', x: 1072, y: 96, w: 110, h: 388, stand: 1060 },
      { id: 'doorBack', name: 'door to the pier', x: 24, y: 300, w: 84, h: 184, stand: 140 },
    ],
  },
  roof: {
    title: 'The boathouse roof',
    floorY: 452,
    spawnX: 1080,
    hotspots: [
      { id: 'chimney', name: 'chimney', x: 150, y: 210, w: 130, h: 240, stand: 320 },
      { id: 'nest', name: 'gull nest', x: 520, y: 300, w: 240, h: 150, stand: 600 },
      { id: 'harbourView', name: 'the foggy harbour', x: 830, y: 90, w: 330, h: 240, stand: 920 },
      { id: 'ladderDown', name: 'ladder down', x: 1108, y: 300, w: 104, h: 190, stand: 1090 },
    ],
  },
};

export const OPENING_LINE =
  'Fog\'s coming in thick as porridge. If the lantern stays dark and the tide bell stays silent, the last ferry will sail right past Brinewick — with my brother aboard.';
