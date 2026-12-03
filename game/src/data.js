// Original word ladders used by the game's twelve fictional vault files. Every step changes one
// letter and each decoy is a real alternative word reachable somewhere on its own vault's route.
export const VAULTS = [
  { id: 'amber-room', difficulty: 4, cover: 'COLD', answer: 'WARM', route: ['COLD', 'CORD', 'CARD', 'WARD', 'WARM'], clue: 'A room that remembers sunlight after the door shuts.', category: 'ATMOSPHERE', intel: 'Think temperature, not weather.', decoys: ['BOLD', 'WORD'] },
  { id: 'signal-ghost', difficulty: 4, cover: 'MINT', answer: 'WIDE', route: ['MINT', 'MIND', 'WIND', 'WINE', 'WIDE'], clue: 'A broadcast can travel here without getting louder.', category: 'SPACE', intel: 'The final word is a measure of room.', decoys: ['MINE', 'MIST'] },
  { id: 'paper-trail', difficulty: 4, cover: 'BARK', answer: 'BOLD', route: ['BARK', 'BANK', 'BAND', 'BOND', 'BOLD'], clue: 'The mark left by someone who acts first.', category: 'CHARACTER', intel: 'Courage is the cleanest disguise.', decoys: ['BARN', 'BEND'] },
  { id: 'blueprint', difficulty: 4, cover: 'TONE', answer: 'CURE', route: ['TONE', 'TUNE', 'TUBE', 'CUBE', 'CURE'], clue: 'A small fix with an outsized reputation.', category: 'REMEDY', intel: 'The vault is hiding an answer, not a doctor.', decoys: ['BONE', 'TONS', 'TONY'] },
  { id: 'night-market', difficulty: 3, cover: 'SCARE', answer: 'SCORE', route: ['SCARE', 'SHARE', 'SHORE', 'SCORE'], clue: 'What the crew leaves behind when the job is clean.', category: 'MUSIC', intel: 'Listen for the last word, not the loudest one.', decoys: ['SNARE', 'SPARE', 'STORE'] },
  { id: 'false-bottom', difficulty: 1, cover: 'FLAME', answer: 'FLARE', route: ['FLAME', 'FLARE'], clue: 'A sudden signal that turns a secret visible.', category: 'SIGNAL', intel: 'The answer is bright, brief, and impossible to miss.', decoys: ['FLAKE', 'FRAME'] },
  { id: 'quiet-engine', difficulty: 2, cover: 'BRING', answer: 'BRICK', route: ['BRING', 'BRINK', 'BRICK'], clue: 'A tiny unit that can build a whole hiding place.', category: 'MATERIAL', intel: 'Heavy answer. Small footprint.', decoys: ['BRINE'] },
  { id: 'red-thread', difficulty: 3, cover: 'TRACK', answer: 'CRANE', route: ['TRACK', 'CRACK', 'CRANK', 'CRANE'], clue: 'It can lift a secret or stand still and watch.', category: 'MOTION', intel: 'A machine and a bird share the same alias.', decoys: ['TRICK', 'TRACE'] },
  { id: 'glass-key', difficulty: 1, cover: 'HEART', answer: 'HEARD', route: ['HEART', 'HEARD'], clue: 'The evidence is no longer invisible once it reaches you.', category: 'SIGNAL', intel: 'Sometimes the quickest route is the bravest.', decoys: ['HEARS'] },
  { id: 'paper-moon', difficulty: 2, cover: 'SHINE', answer: 'SHORE', route: ['SHINE', 'SHIRE', 'SHORE'], clue: 'Where a long journey finally puts its feet down.', category: 'DESTINATION', intel: 'Follow the edge of the water.', decoys: ['SHONE', 'SHARE'] },
  { id: 'locksmith', difficulty: 1, cover: 'MOUSE', answer: 'HOUSE', route: ['MOUSE', 'HOUSE'], clue: 'A place becomes a home when the lock clicks.', category: 'SHELTER', intel: 'The first letter is the only thing you need to steal.', decoys: ['MOOSE'] },
  { id: 'last-light', difficulty: 4, cover: 'GRAIN', answer: 'BRAWN', route: ['GRAIN', 'GROIN', 'GROWN', 'BROWN', 'BRAWN'], clue: 'The quiet strength that shows up when a job turns physical.', category: 'STRENGTH', intel: 'The final word means muscle and nerve.', decoys: ['BRAIN', 'TRAIN', 'GRAIL'] },
];

export const ALL_WORDS = new Set(VAULTS.flatMap((vault) => [...vault.route, ...vault.decoys]));
