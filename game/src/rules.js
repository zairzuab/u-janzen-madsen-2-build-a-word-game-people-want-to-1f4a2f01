// Game rules and scoring are kept independent from the DOM. A route has a fixed chain of legal
// one-letter moves; wrong but legal guesses burn a lock pick and reveal additional intel.
import { VAULTS } from './data.js';
export const MAX_PICKS = 6;
export const RUN_LENGTH = 4;

function shuffle(items, random) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function createRun(random, fixedOrder = null) {
  const vaults = fixedOrder ? [...fixedOrder] : [1, 2, 3, 4].map((difficulty) => {
    const tier = VAULTS.filter((vault) => vault.difficulty === difficulty);
    return tier[Math.floor(random() * tier.length)];
  });
  const banks = new Map(vaults.map((vault) => [vault.id, shuffle([...vault.route.slice(1), ...vault.decoys], random)]));
  const run = { vaults, banks, index: 0, score: 0, bestChain: 0, solved: 0, current: null, history: [], last: null, ended: false };
  beginVault(run);
  return run;
}

export function beginVault(run) {
  const vault = run.vaults[run.index];
  run.current = { vault, currentWord: vault.cover, routeIndex: 0, guesses: 0, revealed: 0, solved: false, failed: false, history: [], wordBank: run.banks.get(vault.id) };
  run.last = { tone: 'neutral', title: 'A clean entry.', text: 'Change exactly one letter. Find the next word on the hidden route.' };
}

export function isOneLetterApart(a, b) {
  if (a.length !== b.length) return false;
  let changes = 0;
  for (let i = 0; i < a.length; i += 1) if (a[i] !== b[i]) changes += 1;
  return changes === 1;
}

export function submitGuess(run, rawGuess) {
  if (run.ended || run.current.solved || run.current.failed) return { ok: false, reason: 'That vault is closed.' };
  const guess = String(rawGuess).trim().toUpperCase();
  const vault = run.current.vault;
  const current = run.current.currentWord;
  if (!/^[A-Z]+$/.test(guess) || guess.length !== vault.cover.length) return { ok: false, reason: `Enter a ${vault.cover.length}-letter word.` };
  if (!isOneLetterApart(current, guess)) return { ok: false, reason: 'One letter at a time. Change exactly one letter from your current word.' };
  if (guess === current) return { ok: false, reason: 'You need to change one letter to move.' };
  if (!vault.route.includes(guess) && !vault.decoys.includes(guess)) return { ok: false, reason: 'That word is outside this vault’s word bank. Try a listed route word or a different one-letter move.' };

  run.current.guesses += 1;
  const nextWord = vault.route[run.current.routeIndex + 1];
  const correct = guess === nextWord;
  const entry = { word: guess, from: current, correct };
  run.current.history.push(entry);
  run.history.push({ vault: vault.id, ...entry });

  if (correct) {
    run.current.currentWord = guess;
    run.current.routeIndex += 1;
    const remainingPath = vault.route.length - 1 - run.current.routeIndex;
    const points = 50 + Math.max(0, 20 - (run.current.guesses - 1) * 5) + (run.current.revealed === 0 ? 25 : 0);
    run.score += points;
    run.current.revealed = Math.min(run.current.revealed, 2);
    if (guess === vault.answer) {
      run.current.solved = true;
      run.solved += 1;
      run.bestChain = Math.max(run.bestChain, vault.route.length - 1);
      const bonus = Math.max(0, 100 - run.current.guesses * 10 - run.current.revealed * 15);
      run.score += bonus;
      run.last = { tone: 'good', title: `Vault cracked · +${points + bonus} credits`, text: `You stole ${vault.answer}. ${run.current.guesses} move${run.current.guesses === 1 ? '' : 's'}; ${run.current.revealed} intel card${run.current.revealed === 1 ? '' : 's'} revealed.` };
    } else {
      run.last = { tone: 'good', title: `Clean move · +${points} credits`, text: `${guess} is on the route. ${remainingPath} move${remainingPath === 1 ? '' : 's'} to the word.` };
    }
    return { ok: true, correct: true, solved: run.current.solved, points };
  }

  run.current.revealed = Math.min(3, run.current.revealed + 1);
  const picksLeft = MAX_PICKS - run.current.guesses;
  const maybeFail = picksLeft === 0;
  if (maybeFail) {
    run.current.failed = true;
    run.last = { tone: 'bad', title: 'The alarm trips.', text: `The word was ${vault.answer}. The crew gets away, but the vault stays shut.` };
  } else {
    run.last = { tone: 'bad', title: 'Decoy word · pick burned', text: `${guess} fits the lock, but not this route. ${picksLeft} pick${picksLeft === 1 ? '' : 's'} left. New intel recovered.` };
  }
  return { ok: true, correct: false, failed: maybeFail, picksLeft };
}

export function revealIntel(run) {
  if (run.ended || run.current.solved || run.current.failed) return { ok: false, reason: 'No open vault to inspect.' };
  if (run.current.revealed >= 3) return { ok: false, reason: 'All intel is already exposed.' };
  const cost = 15 + run.current.revealed * 10;
  if (run.score < cost) return { ok: false, reason: `Need ${cost} credits for another intel card.` };
  run.score -= cost;
  run.current.revealed += 1;
  run.last = { tone: 'neutral', title: `Intel purchased · −${cost} credits`, text: 'The clue desk turns over a fresh card.' };
  return { ok: true, cost };
}

export function continueRun(run) {
  if (!run.current.solved && !run.current.failed) return false;
  if (run.index + 1 >= run.vaults.length) {
    run.ended = true;
    return false;
  }
  run.index += 1;
  beginVault(run);
  return true;
}

export function activeClue(run) {
  const vault = run.current.vault;
  return run.current.revealed >= 2 ? vault.intel : vault.clue;
}

export function getHints(run) {
  const vault = run.current.vault;
  const hints = [`Category: ${vault.category}.`, `Intel: ${vault.intel}`, `The route is ${vault.route.length - 1} move${vault.route.length === 2 ? '' : 's'} from the cover.`];
  return hints.slice(0, run.current.revealed);
}
