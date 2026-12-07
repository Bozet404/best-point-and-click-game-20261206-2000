// The Last Ferry at Brinewick — engine and puzzle.
// Wren must light the pier lantern and ring the tide bell before the fog
// swallows the last ferry. The bell has lost its clapper to a gull, its rope
// has frayed, the lantern is dry, and the only witness is a cat with rank.

import { ITEMS, SCENES, OPENING_LINE } from './story-data.js';
import { paintPier, paintBoathouse, paintRoof } from './paint-scenes.js';
import { paintWren, paintCaptainBrine, paintGull } from './paint-actors.js';
import * as sfx from './audio.js';

const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');
const speakerEl = document.getElementById('speaker');
const lineEl = document.getElementById('line');
const choicesEl = document.getElementById('choices');
const inventoryEl = document.getElementById('inventory');
const objectiveEl = document.getElementById('objective');
const cursorLabel = document.getElementById('cursor-label');
const selectedNote = document.getElementById('selected-note');
const endingVeil = document.getElementById('ending-veil');
const endingText = document.getElementById('ending-text');
const soundBtn = document.getElementById('btn-sound');

const VERB_WORDS = { walk: 'Walk to', look: 'Look at', talk: 'Talk to', use: 'Use' };

function freshState() {
  return {
    scene: 'pier',
    verb: 'use',
    inventory: ['tideChart', 'brassWhistle'],
    selected: null,
    flags: {
      talkedCat: false, askedClapper: false, askedDoor: false, askedCaptain: false,
      whistledCat: false, gotFish: false, gotKey: false, gotOil: false,
      doorOpen: false, gotRope: false, gullFed: false, gotClapper: false,
      lanternLit: false, ropeFixed: false, clapperFixed: false, bellWarned: false,
    },
    catMood: 'calm',
    bellSwing: 0,
    ending: false,
    finished: false,
  };
}

let state = freshState();
const wren = { x: SCENES.pier.spawnX, y: SCENES.pier.floorY, facing: 1, walking: false, targetX: null, onArrive: null };
let hoverHotspot = null;
let focusIndex = -1;
let keysHeld = new Set();
let startedAt = performance.now();

function say(speaker, line) {
  speakerEl.textContent = speaker;
  lineEl.textContent = line;
  choicesEl.innerHTML = '';
}

function offerChoices(choices) {
  choicesEl.innerHTML = '';
  for (const choice of choices) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'choice';
    btn.textContent = choice.text;
    btn.addEventListener('click', () => {
      sfx.startAmbience();
      sfx.playClick();
      choice.act();
    });
    choicesEl.appendChild(btn);
  }
}

function has(item) {
  return state.inventory.includes(item);
}

function give(item) {
  if (!has(item)) state.inventory.push(item);
  renderInventory();
  sfx.playPickup();
}

function take(item) {
  state.inventory = state.inventory.filter((i) => i !== item);
  if (state.selected === item) state.selected = null;
  renderInventory();
}

function renderInventory() {
  inventoryEl.innerHTML = '';
  for (let i = 0; i < 8; i++) {
    const item = state.inventory[i];
    const slot = document.createElement('div');
    slot.className = 'slot' + (item ? ' filled' : '') + (item && state.selected === item ? ' selected' : '');
    if (item) {
      slot.innerHTML = ITEMS[item].icon;
      slot.title = ITEMS[item].name;
      slot.dataset.item = item;
      slot.addEventListener('click', () => clickInventory(item));
    }
    inventoryEl.appendChild(slot);
  }
  selectedNote.textContent = state.selected
    ? `Holding the ${ITEMS[state.selected].name} — now click where it belongs.`
    : '';
}

function clickInventory(item) {
  sfx.startAmbience();
  if (state.verb === 'look') {
    say('Wren', ITEMS[item].blurb);
    return;
  }
  if (item === 'tideChart' && state.selected !== item && state.verb === 'use') {
    // A first click on the chart reads it; a second picks it up to show around.
    say('Wren', ITEMS[item].blurb);
  }
  state.selected = state.selected === item ? null : item;
  sfx.playClick();
  renderInventory();
}

function setVerb(verb) {
  state.verb = verb;
  document.querySelectorAll('.verb').forEach((b) => b.classList.toggle('active', b.dataset.verb === verb));
}

function updateObjective() {
  const f = state.flags;
  let text;
  if (state.finished) text = 'The last ferry is home. Brinewick can sleep.';
  else if (f.lanternLit && f.ropeFixed && f.clapperFixed) text = 'Lantern lit, bell mended. Ring the tide bell, Wren!';
  else if (f.lanternLit) text = 'The lantern burns. Now mend the tide bell: it needs its clapper and a sound rope.';
  else if (f.ropeFixed && f.clapperFixed) text = 'The bell is mended. It still needs the lantern lit beside it.';
  else text = 'Light the pier lantern and ring the tide bell before the fog takes the last ferry.';
  objectiveEl.textContent = text;
}

function walkTo(x, onArrive) {
  const clamped = Math.max(60, Math.min(1220, x));
  wren.targetX = clamped;
  wren.onArrive = onArrive || null;
  wren.facing = clamped >= wren.x ? 1 : -1;
  wren.walking = Math.abs(clamped - wren.x) > 4;
  if (!wren.walking && wren.onArrive) {
    const act = wren.onArrive;
    wren.onArrive = null;
    act();
  }
}

function goToScene(scene, spawnX, line) {
  state.scene = scene;
  wren.x = spawnX ?? SCENES[scene].spawnX;
  wren.y = SCENES[scene].floorY;
  wren.targetX = null;
  wren.walking = false;
  wren.onArrive = null;
  hoverHotspot = null;
  focusIndex = -1;
  if (line) say('Wren', line);
}

function hotspotAt(x, y) {
  return SCENES[state.scene].hotspots.find(
    (h) => x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h,
  ) || null;
}

function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * 1280,
    y: ((event.clientY - rect.top) / rect.height) * 540,
    px: event.clientX - rect.left,
    py: event.clientY - rect.top,
  };
}

function verbPhrase(hotspot) {
  if (state.selected) return `Use ${ITEMS[state.selected].name} on ${hotspot.name}`;
  return `${VERB_WORDS[state.verb]} ${hotspot.name}`;
}

canvas.addEventListener('mousemove', (event) => {
  const p = canvasPoint(event);
  hoverHotspot = hotspotAt(p.x, p.y);
  canvas.style.cursor = hoverHotspot ? 'pointer' : 'crosshair';
  if (hoverHotspot) {
    cursorLabel.textContent = verbPhrase(hoverHotspot);
    cursorLabel.style.left = `${p.px}px`;
    cursorLabel.style.top = `${p.py}px`;
    cursorLabel.style.opacity = '1';
  } else {
    cursorLabel.style.opacity = '0';
  }
});
canvas.addEventListener('mouseleave', () => {
  hoverHotspot = null;
  cursorLabel.style.opacity = '0';
});
canvas.addEventListener('click', (event) => {
  sfx.startAmbience();
  const p = canvasPoint(event);
  const hotspot = hotspotAt(p.x, p.y);
  if (state.finished) return;
  if (hotspot) {
    walkTo(hotspot.stand, () => interact(hotspot));
  } else {
    state.selected = null;
    renderInventory();
    walkTo(p.x);
  }
});

function interact(hotspot) {
  if (state.selected) {
    useItemOn(state.selected, hotspot);
    return;
  }
  const verb = state.verb;
  const id = hotspot.id;
  if (verb === 'look') return lookAt(id);
  if (verb === 'talk') return talkTo(id);
  if (verb === 'walk') return walkInto(id);
  return useHotspot(id);
}

function walkInto(id) {
  if (id === 'boathouseDoor') return useHotspot(id);
  if (id === 'ladder' || id === 'ladderDown' || id === 'doorBack') return useHotspot(id);
  say('Wren', 'Close enough to admire it. Now, hands or eyes?');
}

function lookAt(id) {
  const f = state.flags;
  const lines = {
    lantern: f.lanternLit
      ? 'Burning steady and gold. Somewhere in that fog, a helmsman just smiled.'
      : 'The pier lantern, dry as a sermon. It wants lamp oil, and soon.',
    barrel: 'Salted herring, packed tight. Captain Brine calls this barrel "the treasury".',
    crates: 'Harbour stores: rope ends, paint, and whatever the harbourmaster swore he labelled.',
    boathouseDoor: f.doorOpen
      ? 'Open. Inside smells of tar, tea and a hundred mended nets.'
      : 'Locked, with the harbourmaster\'s best padlock. The key is kept somewhere "safe", which in Brinewick means "odd".',
    cat: 'Captain Brine: harbour cat, terror of gulls, keeper of every secret worth a fish.',
    bell: f.clapperFixed && f.ropeFixed
      ? 'The tide bell, whole again. One good pull and the whole harbour will know it.'
      : `The tide bell. ${f.clapperFixed ? 'Its clapper is back.' : 'Its clapper is missing — the bell can only sigh.'} ${f.ropeFixed ? 'The rope is sound.' : 'Its rope is frayed to a whisker.'}`,
    stove: 'The boathouse stove, ticking as it cools. Someone left a kettle on, optimistic as ever.',
    workbench: f.gotRope
      ? 'Tools, tar, and a bench scarred by forty years of honest work.'
      : 'Tools, tar — and a coil of good rope, exactly the length a bell would want.',
    shelf: 'Bottles of things that cure, clean, or quietly explode. Wren reads labels from a respectful distance.',
    ladder: 'Up to the roof, where the gulls hold their parliament.',
    doorBack: 'Back out to the pier, the fog, and the job.',
    chimney: 'Warm brick, woodsmoke, and a view of nothing but fog in every direction.',
    nest: f.gotClapper
      ? 'An empty nest of twigs, string and stolen shiny things. The clapper is safe in my satchel now.'
      : 'A gull\'s nest built of twigs and theft. Something iron glints in the middle of it.',
    harbourView: 'Fog, water, and — if Wren squints — the last ferry feeling its way home without a light to steer by.',
    ladderDown: 'Down to the boathouse, and mind the third rung. It has opinions.',
  };
  say('Wren', lines[id] || 'Worth a look, certainly.');
}

function talkTo(id) {
  if (id === 'cat') return talkToCat();
  if (id === 'nest') {
    sfx.playGullCry();
    say('Wren', 'I said "excuse me" in my best harbour voice. The gull said something unprintable.');
    return;
  }
  const lines = {
    lantern: '"Hang in there," Wren tells the lantern. It says nothing, which for a lantern is agreement.',
    barrel: 'The barrel keeps its counsel. Barrels are famous for it.',
    crates: '"Any oil in there?" The crates decline to answer, so Wren will have to look properly.',
    boathouseDoor: '"Open up." The padlock remains unmoved by rhetoric.',
    bell: '"Soon," Wren promises the bell. "You\'ll sing tonight."',
    stove: 'The stove ticks. Wren chooses to hear encouragement.',
    workbench: 'The workbench has heard every harbour secret since before Wren was born. It shares none.',
    shelf: 'Wren does not talk to bottles. That way lies a reputation.',
    ladder: '"Roof," Wren says. The ladder, wisely, says nothing back.',
    doorBack: 'No time for speeches. The fog is not waiting.',
    chimney: 'The chimney puffs a small grey reply.',
    harbourView: '"Come home," Wren calls into the fog. Somewhere out there, a horn answers — faint, and getting fainter.',
    ladderDown: '"Down we go." The ladder creaks in what might be agreement.',
  };
  say('Wren', lines[id] || 'No answer. Fair enough.');
}

function talkToCat() {
  const f = state.flags;
  sfx.playCatMeow(state.catMood === 'annoyed');
  if (!f.talkedCat) {
    f.talkedCat = true;
    say('Captain Brine', f.whistledCat
      ? 'First the whistle, now conversation. Your manners are improving, apprentice. Ask, then.'
      : 'Evening, apprentice. You have the look of a girl whose bell has lost its voice and whose lantern has lost its dinner.');
  } else if (f.lanternLit && f.ropeFixed && f.clapperFixed) {
    say('Captain Brine', 'Light lit, bell mended, fog beaten. Ring it, Wren. I shall pretend I supervised.');
    return;
  } else {
    say('Captain Brine', 'Still here, still magnificent. What else does the harbour require of me?');
  }
  const choices = [];
  if (!f.askedClapper) {
    choices.push({
      text: '"Where is the bell\'s clapper?"',
      act: () => {
        f.askedClapper = true;
        say('Captain Brine', 'Stolen. The big gull on the boathouse roof collects shiny iron the way you collect worries. It sits in her nest, and she does not share. Gulls, however, can be bribed. Fish, apprentice. Fish.');
      },
    });
  }
  if (!f.askedDoor) {
    choices.push({
      text: '"The boathouse door is locked."',
      act: () => {
        f.askedDoor = true;
        say('Captain Brine', 'The harbourmaster hides the key in the fish barrel, under the herring. "Safe", he calls it. I call it seasoning. Mind you bring me my rent while you are in there.');
      },
    });
  }
  if (!f.askedCaptain) {
    choices.push({
      text: '"Are you really a captain?"',
      act: () => {
        f.askedCaptain = true;
        state.catMood = 'pleased';
        say('Captain Brine', 'I have commanded this pier for nine years, survived three harbourmasters, and never once fallen in. The rank is earned, apprentice.');
      },
    });
  }
  choices.push({
    text: '"Back to work, then."',
    act: () => say('Captain Brine', 'Quite right. The fog will not wait, and neither will I. I shall be here, being essential.'),
  });
  offerChoices(choices);
}

function useHotspot(id) {
  const f = state.flags;
  switch (id) {
    case 'cat':
      return talkToCat();
    case 'barrel': {
      if (!f.gotFish) {
        f.gotFish = true;
        give('saltedFish');
        say('Wren', 'One salted herring, liberated from the treasury. Something iron glints underneath the rest…');
      } else if (!f.gotKey && f.askedDoor) {
        f.gotKey = true;
        give('ironKey');
        say('Wren', 'Under the herring, exactly where Captain Brine said: the boathouse key. Seasoned, but sound.');
      } else if (!f.gotKey) {
        say('Wren', 'More herring, and something iron glinting below. I should ask Captain Brine what the harbourmaster hides in here.');
      } else {
        say('Wren', 'Just herring now. The treasury is spent.');
      }
      return;
    }
    case 'crates': {
      if (!f.gotOil) {
        f.gotOil = true;
        give('oilFlask');
        say('Wren', 'Behind the paint tins: a flask of lamp oil, labelled in my own hand. Past Wren was thoughtful.');
      } else {
        say('Wren', 'Rope ends and paint. Nothing the fog cares about.');
      }
      return;
    }
    case 'lantern': {
      if (f.lanternLit) say('Wren', 'Lit and lovely. Now the bell.');
      else if (has('oilFlask')) say('Wren', 'I have the oil — I should use the flask on the lantern properly.');
      else say('Wren', 'Dry as a bone. Lamp oil first; the harbour crates are where stores live.');
      return;
    }
    case 'boathouseDoor': {
      if (f.doorOpen) {
        goToScene('boathouse', 300, 'Inside, out of the fog. Tar, tea, and tools.');
      } else if (has('ironKey')) {
        say('Wren', 'Key in hand. Use it on the padlock, Wren, before the fog gets ideas.');
      } else {
        sfx.playClick();
        say('Wren', 'Locked fast. The key is hidden somewhere odd, and Captain Brine knows where.');
      }
      return;
    }
    case 'bell':
      return ringBell();
    case 'workbench': {
      if (!f.gotRope) {
        f.gotRope = true;
        give('coiledRope');
        say('Wren', 'A coil of good tarred rope. The tide bell is getting its voice back, one piece at a time.');
      } else {
        say('Wren', 'Hammer, tar, twine. The bench has given what it can.');
      }
      return;
    }
    case 'stove':
      say('Wren', 'Warm hands, briefly. The kettle can wait; the ferry cannot.');
      return;
    case 'shelf':
      say('Wren', 'Cure, cleaner, and one bottle labelled only with a skull and a wink. Not tonight.');
      return;
    case 'ladder':
      goToScene('roof', 1080, 'The roof. Fog below, gulls above, and something iron glinting in that nest.');
      return;
    case 'doorBack':
      goToScene('pier', 700, 'Back on the pier. The fog has opinions, but so does Wren.');
      return;
    case 'ladderDown':
      goToScene('boathouse', 1060, 'Down again, third rung and all.');
      return;
    case 'nest': {
      if (f.gotClapper) {
        say('Wren', 'Empty but for twigs and one very smug feather.');
      } else if (f.gullFed) {
        f.gotClapper = true;
        give('bellClapper');
        say('Wren', 'While Her Majesty dines: the bell clapper, warm from the nest. Got you.');
      } else {
        sfx.playGullCry();
        say('Wren', 'The gull spreads her wings over the nest like a landlord. Bare hands will not do; a bribe might.');
      }
      return;
    }
    case 'chimney':
      say('Wren', 'Warm brick. A fine place to think, a poor place to hide from fog.');
      return;
    case 'harbourView':
      sfx.playFogHorn();
      say('Wren', 'There — the ferry horn, faint in the fog. It is listening for the bell and looking for the light.');
      return;
    default:
      say('Wren', 'Nothing happens, but it happens with conviction.');
  }
}

function ringBell() {
  const f = state.flags;
  if (!f.clapperFixed) {
    sfx.playClick();
    say('Wren', 'Wren shakes the bell. It sighs, tongueless. No clapper, no voice — Captain Brine knows where it went.');
    return;
  }
  if (!f.ropeFixed) {
    say('Wren', 'The clapper is back, but the frayed rope stub is too short to pull. The bell needs a sound rope.');
    return;
  }
  state.bellSwing = 1;
  if (!f.lanternLit) {
    sfx.playBellToll(2);
    f.bellWarned = true;
    say('Captain Brine', 'A fine voice, apprentice — but a ferry cannot steer by sound alone in this soup. Light the lantern, then ring her home.');
    return;
  }
  finishGame();
}

function finishGame() {
  state.finished = true;
  state.ending = true;
  state.bellSwing = 1;
  sfx.playBellToll(4);
  setTimeout(() => sfx.playFogHorn(), 1400);
  say('Wren', 'Lantern lit, bell singing — there she is! The last ferry is turning for home!');
  updateObjective();
  const minutes = Math.max(1, Math.round((performance.now() - startedAt) / 60000));
  endingText.textContent =
    `The ferry slides out of the fog toward the lantern's gold, bell-notes rolling over the water. ` +
    `Captain Brine inspects the catch, finds it acceptable, and allows Wren one (1) nod of respect. ` +
    `Brinewick is safe for another night — and it took you about ${minutes} minute${minutes === 1 ? '' : 's'}.`;
  setTimeout(() => {
    endingVeil.style.display = 'flex';
  }, 2200);
}

function useItemOn(item, hotspot) {
  const f = state.flags;
  const id = hotspot.id;
  const done = (speaker, line) => {
    state.selected = null;
    renderInventory();
    say(speaker, line);
    updateObjective();
  };
  if (item === 'ironKey' && id === 'boathouseDoor') {
    if (f.doorOpen) return done('Wren', 'Already open. Even the padlock has given up.');
    f.doorOpen = true;
    sfx.playUnlock();
    return done('Wren', 'The key turns with a fishy clunk. The boathouse is open.');
  }
  if (item === 'oilFlask' && id === 'lantern') {
    if (f.lanternLit) return done('Wren', 'It is lit. More oil would just be showing off.');
    f.lanternLit = true;
    take('oilFlask');
    sfx.playLanternLight();
    return done('Wren', 'Oil in, wick trimmed, flame caught — the pier lantern blooms gold against the fog.');
  }
  if (item === 'saltedFish' && id === 'nest') {
    if (f.gullFed) return done('Wren', 'She is still working on the first herring. Greed has limits, even for gulls.');
    f.gullFed = true;
    take('saltedFish');
    sfx.playGullCry();
    return done('Wren', 'One salted herring, presented with ceremony. The gull abandons the nest for the feast, as royalty does.');
  }
  if (item === 'saltedFish' && id === 'cat') {
    state.catMood = 'pleased';
    sfx.playCatMeow(false);
    return done('Captain Brine', 'My rent, offered early. Tempting — but that herring is your bribe for the gull, apprentice. I have standards, and a second barrel.');
  }
  if (item === 'coiledRope' && id === 'bell') {
    if (f.ropeFixed) return done('Wren', 'The new rope is already on, and singing-ready.');
    f.ropeFixed = true;
    take('coiledRope');
    sfx.playPickup();
    return done('Wren', 'Old frayed stub off, new rope on, knot dressed the harbour way. The bell can be pulled again.');
  }
  if (item === 'bellClapper' && id === 'bell') {
    if (f.clapperFixed) return done('Wren', 'Its heart is already home.');
    f.clapperFixed = true;
    take('bellClapper');
    sfx.playBellToll(1);
    return done('Wren', 'The clapper clicks into its cradle and the bell gives one soft, surprised note. Nearly there.');
  }
  if (item === 'brassWhistle' && id === 'cat') {
    f.whistledCat = true;
    state.catMood = 'annoyed';
    sfx.playWhistle();
    setTimeout(() => sfx.playCatMeow(true), 700);
    return done('Captain Brine', 'Two blasts. At me. Apprentice, I invented "clear off", and I am not clearing anywhere.');
  }
  if (item === 'brassWhistle' && id === 'nest') {
    sfx.playWhistle();
    setTimeout(() => sfx.playGullCry(), 500);
    return done('Wren', 'Two blasts! The gull startles, circles once… and lands back on the nest, offended. Noise is not a bribe.');
  }
  if (item === 'brassWhistle') {
    sfx.playWhistle();
    return done('Wren', 'Two blasts roll over the harbour. Somewhere, ropes are minded.');
  }
  if (item === 'tideChart' && id === 'cat') {
    return done('Captain Brine', 'Your chart is upside down, apprentice. The notes, however, are correct: lantern lit, bell rung. In that order of importance, both.');
  }
  if (item === 'tideChart') {
    return done('Wren', ITEMS.tideChart.blurb);
  }
  const quips = [
    `The ${ITEMS[item].name} and the ${hotspot.name} regard each other. Nothing is agreed.`,
    `Wren considers the ${ITEMS[item].name}, considers the ${hotspot.name}, and thinks better of it.`,
    `That is not what the ${ITEMS[item].name} is for, and the ${hotspot.name} knows it.`,
  ];
  return done('Wren', quips[Math.floor(Math.random() * quips.length)]);
}

function currentHint() {
  const f = state.flags;
  if (state.finished) return 'The ferry is home. Put your feet up, apprentice.';
  if (!f.talkedCat) return 'Talk to Captain Brine on his bollard. He knows where everything in Brinewick has got to.';
  if (!f.gotOil && !f.lanternLit) return 'Lamp oil lives with the harbour stores. Search the crates on the pier.';
  if (!f.lanternLit) return 'Use the flask of lamp oil on the pier lantern.';
  if (!f.askedDoor && !f.doorOpen) return 'Ask Captain Brine about the locked boathouse door.';
  if (!f.gotKey && !f.doorOpen) return 'The boathouse key hides in the fish barrel, under the herring. Search the barrel again.';
  if (!f.doorOpen) return 'Use the iron key on the boathouse door.';
  if (!f.gotRope && !f.ropeFixed) return 'Inside the boathouse, take the coiled rope from the workbench.';
  if (!f.gotFish && !f.gullFed && !f.gotClapper) return 'A gull can be bribed. There is a salted herring in the fish barrel.';
  if (!f.gullFed && !f.gotClapper) return 'Climb the boathouse ladder to the roof, and offer the salted fish to the gull nest.';
  if (!f.gotClapper && !f.clapperFixed) return 'The gull is feasting. Take the clapper from the nest.';
  if (!f.ropeFixed) return 'Use the coiled rope on the tide bell.';
  if (!f.clapperFixed) return 'Use the bell clapper on the tide bell.';
  return 'Everything is mended and lit. Use the tide bell, Wren — ring the ferry home.';
}

function restart() {
  state = freshState();
  startedAt = performance.now();
  endingVeil.style.display = 'none';
  setVerb('use');
  goToScene('pier', SCENES.pier.spawnX);
  renderInventory();
  updateObjective();
  say('Wren', OPENING_LINE);
}

document.querySelectorAll('.verb').forEach((btn) => {
  btn.addEventListener('click', () => {
    sfx.startAmbience();
    sfx.playClick();
    setVerb(btn.dataset.verb);
  });
});
document.getElementById('btn-hint').addEventListener('click', () => {
  sfx.startAmbience();
  sfx.playClick();
  say('Hint', currentHint());
});
document.getElementById('btn-restart').addEventListener('click', () => {
  sfx.startAmbience();
  sfx.playClick();
  restart();
});
document.getElementById('play-again').addEventListener('click', () => {
  sfx.playClick();
  restart();
});
soundBtn.addEventListener('click', () => {
  sfx.startAmbience();
  const muted = sfx.setMuted(!sfx.isMuted());
  soundBtn.textContent = muted ? 'Sound: off' : 'Sound: on';
  if (!muted) sfx.playClick();
});

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (['arrowleft', 'arrowright', 'a', 'd'].includes(key)) keysHeld.add(key);
  if (key === '1') setVerb('walk');
  if (key === '2') setVerb('look');
  if (key === '3') setVerb('talk');
  if (key === '4') setVerb('use');
  if (key === 'h') say('Hint', currentHint());
  if (key === 'm') soundBtn.click();
  if (key === 'r') restart();
  if (key === 'escape') {
    state.selected = null;
    renderInventory();
    choicesEl.innerHTML = '';
  }
  if (key === 'tab') {
    event.preventDefault();
    const spots = SCENES[state.scene].hotspots;
    focusIndex = (focusIndex + 1) % spots.length;
    hoverHotspot = spots[focusIndex];
    say('Wren', `${verbPhrase(hoverHotspot)} — press Enter.`);
  }
  if (key === 'enter' && hoverHotspot && !state.finished) {
    const spot = hoverHotspot;
    walkTo(spot.stand, () => interact(spot));
  }
});
window.addEventListener('keyup', (event) => keysHeld.delete(event.key.toLowerCase()));

function paintHotspotMarkers(t) {
  for (const h of SCENES[state.scene].hotspots) {
    const cx = h.x + h.w / 2;
    const cy = h.y + 16;
    const pulse = 0.55 + 0.45 * Math.sin(t * 2.6 + cx * 0.02);
    ctx.save();
    ctx.globalAlpha = 0.35 + 0.4 * pulse;
    ctx.fillStyle = '#f6cf7d';
    ctx.translate(cx, cy);
    ctx.rotate(Math.PI / 4);
    const s = 5 + pulse * 2;
    ctx.fillRect(-s / 2, -s / 2, s, s);
    ctx.restore();
  }
  if (hoverHotspot) {
    ctx.save();
    ctx.strokeStyle = 'rgba(246,207,125,0.9)';
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 7]);
    ctx.beginPath();
    ctx.roundRect(hoverHotspot.x, hoverHotspot.y, hoverHotspot.w, hoverHotspot.h, 14);
    ctx.stroke();
    ctx.restore();
  }
}

function frame(now) {
  const t = now / 1000;
  if (keysHeld.has('arrowleft') || keysHeld.has('a')) {
    wren.x = Math.max(60, wren.x - 4.2);
    wren.facing = -1;
    wren.walking = true;
    wren.targetX = null;
  } else if (keysHeld.has('arrowright') || keysHeld.has('d')) {
    wren.x = Math.min(1220, wren.x + 4.2);
    wren.facing = 1;
    wren.walking = true;
    wren.targetX = null;
  } else if (wren.targetX !== null) {
    const dx = wren.targetX - wren.x;
    const step = Math.sign(dx) * Math.min(Math.abs(dx), 5.2);
    wren.x += step;
    wren.walking = Math.abs(dx) > 4;
    if (!wren.walking) {
      wren.targetX = null;
      if (wren.onArrive) {
        const act = wren.onArrive;
        wren.onArrive = null;
        act();
      }
    }
  } else {
    wren.walking = false;
  }
  if (state.bellSwing > 0) state.bellSwing = Math.max(0, state.bellSwing - 0.0035);

  if (state.scene === 'pier') paintPier(ctx, t, state);
  else if (state.scene === 'boathouse') paintBoathouse(ctx, t, state.flags);
  else paintRoof(ctx, t, state.flags);

  if (state.scene === 'pier') paintCaptainBrine(ctx, t, 906, 436, state.catMood);
  if (state.scene === 'roof') {
    if (state.flags.gullFed) paintGull(ctx, t, 790, 424, true);
    else paintGull(ctx, t, 640, 396, false);
  }
  paintWren(ctx, t, wren);
  if (!state.finished) paintHotspotMarkers(t);
  requestAnimationFrame(frame);
}

setVerb('use');
renderInventory();
updateObjective();
say('Wren', OPENING_LINE);
requestAnimationFrame(frame);

// A small window for play-testing: the state the screenshots were taken in.
window.__brinewick = { get state() { return state; }, get wren() { return wren; } };
