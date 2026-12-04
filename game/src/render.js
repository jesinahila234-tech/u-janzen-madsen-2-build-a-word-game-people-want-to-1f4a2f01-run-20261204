// DOM rendering for Wordmeld: paints `world.state` onto the three screens in
// index.html. No game rules live here — only what the player sees.
import { ROUNDS_PER_GAME, SPEED_WINDOW_MS, TRIES_PER_ROUND } from './config.js';
import { PHASE_END, PHASE_PLAY, PHASE_TITLE, rankFor, speedBonus } from './world.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_END = 'end';

const $ = (id) => document.getElementById(id);

export function createRenderer() {
  const screens = {
    [SCREEN_TITLE]: $('screen-title'),
    [SCREEN_PLAY]: $('screen-play'),
    [SCREEN_END]: $('screen-end'),
  };

  function showScreen(name) {
    for (const [key, el] of Object.entries(screens)) el.hidden = key !== name;
  }

  function renderTitle(best) {
    showScreen(SCREEN_TITLE);
    $('best-score').textContent = String(best);
  }

  function renderTiles(state) {
    const round = state.rounds[state.roundIndex];
    const tiles = $('tiles');
    tiles.innerHTML = '';
    tiles.classList.remove('shake');
    if (!round) return;
    const answer = round.answer;
    for (let i = 0; i < answer.length; i += 1) {
      const tile = document.createElement('span');
      tile.className = 'tile';
      const letter = state.guess[i] ?? '';
      tile.textContent = letter;
      if (letter) tile.classList.add('filled');
      if (i < state.locked) tile.classList.add('locked');
      if (state.roundResolved) {
        if (state.lastGain > 0) tile.classList.add('correct');
        else tile.classList.add('revealed');
      }
      tiles.appendChild(tile);
    }
    if (state.feedback && state.feedback.kind === 'wrong') {
      // Restart the shake animation on a fresh wrong guess.
      void tiles.offsetWidth;
      tiles.classList.add('shake');
    }
  }

  function renderTries(state) {
    const wrap = $('tries');
    wrap.innerHTML = '<span>Tries left</span>';
    for (let i = 0; i < TRIES_PER_ROUND; i += 1) {
      const dot = document.createElement('span');
      dot.className = 'dot' + (i < state.triesLeft ? '' : ' spent');
      wrap.appendChild(dot);
    }
  }

  /** `elapsedMs` drives the draining speed-bonus bar. */
  function renderPlay(state, elapsedMs) {
    showScreen(SCREEN_PLAY);
    const round = state.rounds[state.roundIndex];
    if (!round) return;
    $('round-label').textContent = `${state.roundIndex + 1}/${ROUNDS_PER_GAME}`;
    $('score-label').textContent = String(state.score);
    $('streak-count').textContent = String(state.streak);
    $('streak-label').classList.toggle('off', state.streak === 0);
    $('difficulty-label').textContent = round.difficulty;
    const bonus = state.roundResolved ? state.lastSpeedBonus : speedBonus(elapsedMs);
    $('speed-value').textContent = `+${bonus}`;
    $('speed-fill').style.width = `${Math.round((bonus / 50) * 100)}%`;
    $('word-a').textContent = round.a;
    $('word-b').textContent = round.b;
    renderTiles(state);
    const feedback = $('feedback');
    feedback.textContent = state.feedback ? state.feedback.text : 'Type the word they melt into!';
    feedback.className = `feedback ${state.feedback ? state.feedback.kind : 'info'}`;
    renderTries(state);
    $('hint-btn').disabled = state.roundResolved || state.hintUsed;
    $('submit-btn').disabled = state.roundResolved;
    $('next-btn').hidden = !state.roundResolved;
  }

  function renderEnd(state, isNewBest) {
    showScreen(SCREEN_END);
    $('rank-title').textContent = rankFor(state.score);
    $('final-score').textContent = String(state.score);
    $('new-best').hidden = !isNewBest;
    $('stat-streak').textContent = String(state.bestStreak);
    $('stat-solved').textContent = `${state.correctCount}/${ROUNDS_PER_GAME}`;
    $('stat-accuracy').textContent = `${Math.round((state.correctCount / ROUNDS_PER_GAME) * 100)}%`;
  }

  function render(state, screen, best, elapsedMs, isNewBest) {
    if (screen === SCREEN_TITLE) renderTitle(best);
    else if (screen === SCREEN_PLAY) renderPlay(state, elapsedMs);
    else if (screen === SCREEN_END) renderEnd(state, isNewBest);
  }

  return { render, renderTitle, renderPlay, renderEnd, showScreen };
}

export { PHASE_END, PHASE_PLAY, PHASE_TITLE, SPEED_WINDOW_MS };
