// Game state and rules for Wordmeld. Pure logic: no DOM, no timers, no I/O.
// The UI calls these methods and renders `state`; tests and ?shot= staging
// drive the same methods, so a screenshot shows what real play produces.
import {
  BASE_POINTS,
  HINT_COST,
  MAX_SPEED_BONUS,
  RANKS,
  ROUND_PLAN,
  ROUNDS_PER_GAME,
  SPEED_WINDOW_MS,
  STREAK_BONUS,
  TRIES_PER_ROUND,
  WORDS,
} from './config.js';
import { shuffle } from './random.js';

export const PHASE_TITLE = 'title';
export const PHASE_PLAY = 'play';
export const PHASE_END = 'end';

export function rankFor(score) {
  for (const rank of RANKS) {
    if (score >= rank.min) return rank.title;
  }
  return RANKS[RANKS.length - 1].title;
}

/** Speed bonus left after `elapsedMs` of thinking: 50 at once, 0 after 20 s. */
export function speedBonus(elapsedMs) {
  return Math.round(MAX_SPEED_BONUS * Math.max(0, 1 - elapsedMs / SPEED_WINDOW_MS));
}

/** 3 easy + 3 medium + 2 hard, drawn with the seeded RNG, in difficulty order:
 * rounds 1-3 easy, 4-6 medium, 7-8 hard. Each tier is shuffled within itself. */
export function pickRounds(random) {
  const picked = [];
  for (const { difficulty, count } of ROUND_PLAN) {
    picked.push(
      ...shuffle(WORDS[difficulty], random)
        .slice(0, count)
        .map((word) => ({ ...word, difficulty })),
    );
  }
  return picked;
}

export function createWorld(random) {
  const state = {
    phase: PHASE_TITLE,
    rounds: [],
    roundIndex: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    correctCount: 0,
    totalGuesses: 0,
    triesLeft: TRIES_PER_ROUND,
    guess: '',
    /** Letters at the front the player cannot erase (hint / free reveal). */
    locked: 0,
    hintUsed: false,
    roundResolved: false,
    feedback: null, // { kind: 'info' | 'correct' | 'wrong' | 'reveal', text }
    lastGain: 0,
    /** Speed bonus banked by the last correct answer (shown frozen afterwards). */
    lastSpeedBonus: 0,
  };

  function setupRound() {
    state.triesLeft = TRIES_PER_ROUND;
    state.guess = '';
    state.locked = 0;
    state.hintUsed = false;
    state.roundResolved = false;
    state.feedback = null;
    state.lastGain = 0;
    state.lastSpeedBonus = 0;
  }

  function revealFirstLetter() {
    const answer = currentRound().answer;
    state.guess = answer[0] + state.guess.slice(1);
    state.locked = 1;
  }

  function currentRound() {
    return state.rounds[state.roundIndex];
  }

  function startGame() {
    state.phase = PHASE_PLAY;
    state.rounds = pickRounds(random);
    state.roundIndex = 0;
    state.score = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.correctCount = 0;
    state.totalGuesses = 0;
    setupRound();
  }

  function reset() {
    state.phase = PHASE_TITLE;
    state.rounds = [];
    state.roundIndex = 0;
    state.score = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.correctCount = 0;
    state.totalGuesses = 0;
    setupRound();
  }

  function typeLetter(letter) {
    if (state.phase !== PHASE_PLAY || state.roundResolved) return false;
    if (state.guess.length >= currentRound().answer.length) return false;
    if (!/^[A-Z]$/.test(letter)) return false;
    state.guess += letter;
    return true;
  }

  function backspace() {
    if (state.phase !== PHASE_PLAY || state.roundResolved) return false;
    if (state.guess.length <= state.locked) return false;
    state.guess = state.guess.slice(0, -1);
    return true;
  }

  /**
   * Submit the current guess. `elapsedMs` is how long this round has run, for
   * the speed bonus. Returns an event object, or null when nothing happened
   * (wrong length, already resolved, not playing).
   */
  function submitGuess(elapsedMs) {
    if (state.phase !== PHASE_PLAY || state.roundResolved) return null;
    const round = currentRound();
    if (state.guess.length !== round.answer.length) {
      state.feedback = { kind: 'info', text: `The blend has ${round.answer.length} letters — keep typing!` };
      return { correct: false, short: true };
    }
    state.totalGuesses += 1;
    if (state.guess === round.answer) {
      const bonus = speedBonus(elapsedMs);
      const gain = BASE_POINTS + bonus + STREAK_BONUS * (state.streak + 1);
      state.streak += 1;
      state.bestStreak = Math.max(state.bestStreak, state.streak);
      state.correctCount += 1;
      state.score += gain;
      state.lastGain = gain;
      state.lastSpeedBonus = bonus;
      state.roundResolved = true;
      state.feedback = { kind: 'correct', text: `Correct! +${gain}` };
      return { correct: true, gain };
    }
    state.triesLeft -= 1;
    state.streak = 0;
    if (state.triesLeft <= 0) {
      state.roundResolved = true;
      state.guess = round.answer;
      state.feedback = { kind: 'reveal', text: `Out of tries — it was ${round.answer}!` };
      return { correct: false, outOfTries: true };
    }
    if (state.triesLeft === 1) {
      revealFirstLetter();
      state.feedback = { kind: 'wrong', text: 'Not quite — first letter revealed, try again!' };
    } else {
      state.feedback = { kind: 'wrong', text: 'Not quite — try again!' };
    }
    return { correct: false, triesLeft: state.triesLeft };
  }

  /** Reveal the first letter for 25 points, once per round. */
  function useHint() {
    if (state.phase !== PHASE_PLAY || state.roundResolved || state.hintUsed) return false;
    state.hintUsed = true;
    state.score = Math.max(0, state.score - HINT_COST);
    revealFirstLetter();
    state.feedback = { kind: 'info', text: `Hint used (−${HINT_COST} pts): it starts with ${currentRound().answer[0]}` };
    return true;
  }

  /** Move on after a resolved round. Returns true when the game just ended. */
  function nextRound() {
    if (!state.roundResolved) return false;
    state.roundIndex += 1;
    if (state.roundIndex >= ROUNDS_PER_GAME) {
      state.phase = PHASE_END;
      return true;
    }
    setupRound();
    return false;
  }

  function accuracy() {
    return state.correctCount / ROUNDS_PER_GAME;
  }

  return {
    state,
    currentRound,
    startGame,
    reset,
    typeLetter,
    backspace,
    submitGuess,
    useHint,
    nextRound,
    accuracy,
  };
}
