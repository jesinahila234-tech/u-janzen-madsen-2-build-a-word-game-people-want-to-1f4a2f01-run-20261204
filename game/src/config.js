// Tuning knobs and the verified word bank for Wordmeld.
//
// Every pair below is a real, attested portmanteau: the answer is the word two
// source words fuse into. Do not add invented blends here; a new pair must be
// a genuine blend word before it earns a place in this bank.
export const BEST_KEY = 'wordmeld-best';
export const ROUNDS_PER_GAME = 8;
export const TRIES_PER_ROUND = 3;
export const BASE_POINTS = 100;
export const MAX_SPEED_BONUS = 50;
export const SPEED_WINDOW_MS = 20000;
export const STREAK_BONUS = 10;
export const HINT_COST = 25;
/** How long the "Correct!" banner lingers before the next round appears. */
export const ADVANCE_DELAY_MS = 1800;
/** How long the revealed-answer banner lingers before the next round appears. */
export const REVEAL_DELAY_MS = 2400;

export const WORDS = {
  easy: [
    { a: 'SMOKE', b: 'FOG', answer: 'SMOG' },
    { a: 'BREAKFAST', b: 'LUNCH', answer: 'BRUNCH' },
    { a: 'SPOON', b: 'FORK', answer: 'SPORK' },
    { a: 'MOTOR', b: 'HOTEL', answer: 'MOTEL' },
    { a: 'WEB', b: 'LOG', answer: 'BLOG' },
    { a: 'HUNGRY', b: 'ANGRY', answer: 'HANGRY' },
    { a: 'STAY', b: 'VACATION', answer: 'STAYCATION' },
    { a: 'MOCK', b: 'COCKTAIL', answer: 'MOCKTAIL' },
  ],
  medium: [
    { a: 'FRIEND', b: 'ENEMY', answer: 'FRENEMY' },
    { a: 'BROTHER', b: 'ROMANCE', answer: 'BROMANCE' },
    { a: 'GIGANTIC', b: 'ENORMOUS', answer: 'GINORMOUS' },
    { a: 'CAMERA', b: 'RECORDER', answer: 'CAMCORDER' },
    { a: 'EDUCATION', b: 'ENTERTAINMENT', answer: 'EDUTAINMENT' },
    { a: 'INFORMATION', b: 'COMMERCIAL', answer: 'INFOMERCIAL' },
    { a: 'DOCUMENTARY', b: 'DRAMA', answer: 'DOCUDRAMA' },
    { a: 'TELEVISION', b: 'MARATHON', answer: 'TELETHON' },
    { a: 'HELICOPTER', b: 'AIRPORT', answer: 'HELIPORT' },
    { a: 'BREATH', b: 'ANALYZER', answer: 'BREATHALYZER' },
    { a: 'GLAMOROUS', b: 'CAMPING', answer: 'GLAMPING' },
    { a: 'PHONE', b: 'TABLET', answer: 'PHABLET' },
    { a: 'EMOTION', b: 'ICON', answer: 'EMOTICON' },
    { a: 'NET', b: 'ETIQUETTE', answer: 'NETIQUETTE' },
    { a: 'POD', b: 'BROADCAST', answer: 'PODCAST' },
    { a: 'WEB', b: 'SEMINAR', answer: 'WEBINAR' },
  ],
  hard: [
    { a: 'CHUCKLE', b: 'SNORT', answer: 'CHORTLE' },
    { a: 'AFFLUENCE', b: 'INFLUENZA', answer: 'AFFLUENZA' },
    { a: 'CYBERNETIC', b: 'ORGANISM', answer: 'CYBORG' },
    { a: 'MODULATOR', b: 'DEMODULATOR', answer: 'MODEM' },
    { a: 'PICTURE', b: 'ELEMENT', answer: 'PIXEL' },
    { a: 'GUESS', b: 'ESTIMATE', answer: 'GUESSTIMATE' },
    { a: 'HUGE', b: 'MONSTROUS', answer: 'HUMONGOUS' },
    { a: 'WORK', b: 'ALCOHOLIC', answer: 'WORKAHOLIC' },
    { a: 'SHOP', b: 'ALCOHOLIC', answer: 'SHOPAHOLIC' },
    { a: 'COCKER', b: 'POODLE', answer: 'COCKAPOO' },
    { a: 'LABRADOR', b: 'POODLE', answer: 'LABRADOODLE' },
    { a: 'SITUATION', b: 'COMEDY', answer: 'SITCOM' },
  ],
};

/** How many of each difficulty a game draws, in round order. */
export const ROUND_PLAN = [
  { difficulty: 'easy', count: 3 },
  { difficulty: 'medium', count: 3 },
  { difficulty: 'hard', count: 2 },
];

/** End-of-game titles, best first. */
export const RANKS = [
  { min: 1000, title: 'Word Alchemist' },
  { min: 600, title: 'Blend Master' },
  { min: 300, title: 'Wordsmith' },
  { min: 0, title: 'Apprentice Melder' },
];
