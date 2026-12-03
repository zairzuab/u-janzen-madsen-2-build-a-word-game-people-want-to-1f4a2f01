// App lifecycle, screen transitions and replay. The query-string scenes use the same rules and
// actions as a human run; they merely submit a deterministic series of legal words for screenshots.
import { VAULTS } from './data.js';
import { continueRun, createRun, revealIntel, submitGuess } from './rules.js';
import { endScreen, howToScreen, playScreen, startScreen, announcement } from './render.js';
import { bindControls } from './input.js';
import { createRandom, readBest, saveBest } from './storage.js';

const root = document.getElementById('app');
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
const seedValue = Number.parseInt(params.get('seed') || '1', 10);
const random = createRandom(Number.isInteger(seedValue) ? seedValue : 1);
const previousBest = readBest();
let best = previousBest;
let run = null;
let scene = 'start';

function draw() {
  if (scene === 'start') root.innerHTML = startScreen(best);
  else if (scene === 'howto') root.innerHTML = howToScreen(best);
  else if (scene === 'play') root.innerHTML = playScreen(run, best);
  else root.innerHTML = endScreen(run, best, previousBest);
  if (shot) {
    document.body.dataset.scene = scene;
    window.__shotReady = true;
  }
}

function startRun() {
  run = createRun(random);
  scene = 'play';
  draw();
  root.querySelector('#guess')?.focus();
  announcement('The heist is on. Change one letter at a time.');
}

function onGuess(value) {
  const result = submitGuess(run, value);
  if (!result.ok) {
    run.last = { tone: 'bad', title: 'Invalid move', text: result.reason };
  } else if (result.correct && result.solved) {
    announcement(`Vault cracked. ${run.current.vault.answer} stolen.`);
  } else if (!result.correct) {
    announcement(`Decoy. ${result.picksLeft ?? 0} picks remain.`);
  }
  draw();
  if (!run.current.solved && !run.current.failed) root.querySelector('#guess')?.focus();
}

function onAction(action) {
  if (action === 'start' || action === 'replay') return startRun();
  if (action === 'howto') {
    scene = 'howto';
    draw();
    return;
  }
  if (action === 'home') {
    if (scene !== 'start' && !shot) {
      scene = 'start';
      draw();
      announcement('Returned to the hideout.');
    }
    return;
  }
  if (action === 'intel' && scene === 'play') {
    const result = revealIntel(run);
    if (!result.ok) run.last = { tone: 'bad', title: 'Intel unavailable', text: result.reason };
    draw();
    return;
  }
  if (action === 'continue' && scene === 'play') {
    if (continueRun(run)) {
      draw();
      root.querySelector('#guess')?.focus();
    } else {
      scene = 'end';
      best = Math.max(best, run.score);
      saveBest(best);
      draw();
      announcement(`Case closed. ${run.solved} vaults cracked for ${run.score} credits. Local best ${best}.`);
    }
  }
}

function onPickWord(word) {
  if (scene !== 'play' || run.current.solved || run.current.failed) return;
  const input = root.querySelector('#guess');
  if (!input) return;
  input.value = word;
  input.focus();
}

bindControls(root, { action: onAction, guess: onGuess, pickWord: onPickWord });

function playRouteWords(vault) {
  for (let i = 1; i < vault.route.length; i += 1) submitGuess(run, vault.route[i]);
}

function shotScene(name) {
  if (name === 'howto') {
    scene = 'howto';
    draw();
  } else if (name === 'play') {
        run = createRun(random, [VAULTS[5], VAULTS[6], VAULTS[4], VAULTS[0]]);
    scene = 'play';
    playRouteWords(run.vaults[0]);
    continueRun(run);
    submitGuess(run, run.current.vault.decoys[0]);
    draw();
  } else if (name === 'end') {
        run = createRun(random, [VAULTS[5], VAULTS[6], VAULTS[4], VAULTS[0]]);
    for (let i = 0; i < run.vaults.length; i += 1) {
      playRouteWords(run.current.vault);
      if (i < run.vaults.length - 1) continueRun(run);
    }
    run.ended = true;
    scene = 'end';
    best = Math.max(best, run.score);
    draw();
  }
}

if (shot) shotScene(shot);
else draw();
