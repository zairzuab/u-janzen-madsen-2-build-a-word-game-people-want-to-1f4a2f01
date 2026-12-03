# WORD HEIST — Steal the Word
[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/zairzuab/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/zairzuab/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

WORD HEIST is a four-vault word-ladder caper. Each case starts with a cover word and hides a target word behind a route of one-letter moves. The player must follow the route using the crew’s small word bank: every move changes exactly one letter, and a legal decoy burns one of six lock picks while revealing another piece of intel.

## Rules

- Change exactly one letter per move.
- Choose a word from the current vault’s word bank, then press Enter or Move.
- The correct route is hidden; a legal decoy is valid but costs a pick.
- Six incorrect moves trigger the alarm and burn the vault.
- Clean moves earn credits. Fewer guesses and fewer intel cards used earn a bigger solve bonus.
- A run contains four vaults, with rising heat and a local best score saved in this browser.

## Controls

Type a word and press Enter, or tap a highlighted word-bank chip and press Move. Buy intel when you need a nudge. Press Escape to return to the hideout.

## Central mechanic

This is not a definition quiz: it is a route heist. The player sees a clue for the final word but must physically travel through a hidden chain of real words, balancing the safe path against tempting one-letter decoys. The route stays readable as it is stolen, so each move gives feedback and builds a satisfying chain.

## Run locally

Node 22+ is required for the hand-in script. To play the static game:

    node serve.ts --port 8080

Then open http://127.0.0.1:8080/ in desktop Chrome. The game has no build step, backend, external assets, fonts, or network requests.

For deterministic screenshots:

    http://127.0.0.1:8080/?shot=howto&seed=1
    http://127.0.0.1:8080/?shot=play&seed=1
    http://127.0.0.1:8080/?shot=end&seed=1
