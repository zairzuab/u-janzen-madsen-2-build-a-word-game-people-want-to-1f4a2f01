// Best score uses the browser's local storage only. A failed write (private browsing) never blocks play.
export const BEST_KEY = 'word-heist.local-best.v1';
export function readBest() {
  try { return Number.parseInt(localStorage.getItem(BEST_KEY) || '0', 10) || 0; } catch { return 0; }
}
export function saveBest(score) {
  try { if (score > readBest()) localStorage.setItem(BEST_KEY, String(score)); } catch { /* best stays session-local */ }
}
export function createRandom(seed) {
  let value = seed >>> 0;
  return () => {
    value += 0x6D2B79F5;
    let t = value;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
