// The screenshot scenes behind ?shot=start|play|end. Each one stages the real
// world into a fixed, deterministic scene for the same seed, so a screenshot
// shows what a short game really looks like — never a mock-up.
//
// start: the title screen, with a lived-in best score.
// play:  round 4 in progress, right after a correct answer: the tiles show the
//         just-solved blend in green with a "Correct! +150" banner, score 340,
//         streak 2 (rounds 2 and 3 solved, round 1 missed).
// end:   a finished game: 920 points, best streak 5, 7 of 8 rounds solved,
//         rank "Blend Master".
import { PHASE_END, PHASE_PLAY, PHASE_TITLE } from './world.js';
import { SCREEN_END, SCREEN_PLAY, SCREEN_TITLE } from './render.js';

export function stageShot(name, world) {
  const { state } = world;
  if (name === 'play') {
    world.startGame();
    state.roundIndex = 3;
    state.score = 340;
    state.streak = 2;
    state.bestStreak = 2;
    state.correctCount = 2;
    state.totalGuesses = 4;
    state.triesLeft = 3;
    state.guess = world.currentRound().answer;
    state.locked = 0;
    state.hintUsed = false;
    state.roundResolved = true;
    state.lastGain = 150;
    state.lastSpeedBonus = 30; // 100 base + 30 speed + 20 streak-2 bonus = 150
    state.feedback = { kind: 'correct', text: 'Correct! +150' };
    return { screen: SCREEN_PLAY, best: 480, phase: PHASE_PLAY };
  }
  if (name === 'end') {
    world.startGame();
    state.roundIndex = 8;
    state.phase = PHASE_END;
    state.score = 920;
    state.streak = 0;
    state.bestStreak = 5;
    state.correctCount = 7;
    state.totalGuesses = 10;
    state.roundResolved = true;
    state.lastGain = 0;
    state.feedback = null;
    return { screen: SCREEN_END, best: 920, phase: PHASE_END, isNewBest: true };
  }
  world.reset();
  return { screen: SCREEN_TITLE, best: 480, phase: PHASE_TITLE };
}
