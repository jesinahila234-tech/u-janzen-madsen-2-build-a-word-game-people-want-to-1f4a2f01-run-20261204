// Boot and the one loop for Wordmeld.
//
// ?seed=N fixes the word draw. ?shot=start|play|end (with &seed=N) stages that
// scene instead of running the loop, paints it twice and sets
// window.__shotReady for a screenshot.
//
// Normal play: three screens (title / play / end). The loop only ticks the
// draining speed-bonus bar; round flow is event-driven, with a short pause
// after a resolved round before the next one appears.
import { ADVANCE_DELAY_MS, BEST_KEY, REVEAL_DELAY_MS } from './config.js';
import { createRandom } from './random.js';
import { createWorld, PHASE_END, PHASE_PLAY, PHASE_TITLE } from './world.js';
import { createInput } from './input.js';
import { createRenderer, SCREEN_END, SCREEN_PLAY, SCREEN_TITLE } from './render.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const status = document.getElementById('status');
const world = createWorld(createRandom(seed));
const renderer = createRenderer();

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

function announce(message) {
  status.textContent = message;
}

function runShot(name) {
  const scene = stageShot(name, world);
  let painted = 0;
  function paint() {
    renderer.render(world.state, scene.screen, scene.best, 0, scene.isNewBest ?? false);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  let screen = SCREEN_TITLE;
  let best = readBest();
  let isNewBest = false;
  let roundStart = performance.now();
  let advanceTimer = null;

  function elapsedMs() {
    return performance.now() - roundStart;
  }

  function draw() {
    renderer.render(world.state, screen, best, elapsedMs(), isNewBest);
  }

  function clearAdvance() {
    if (advanceTimer !== null) {
      clearTimeout(advanceTimer);
      advanceTimer = null;
    }
  }

  function scheduleAdvance(delayMs) {
    clearAdvance();
    advanceTimer = setTimeout(() => {
      advanceTimer = null;
      advance();
    }, delayMs);
  }

  function advance() {
    if (world.nextRound()) {
      screen = SCREEN_END;
      if (world.state.score > best) {
        best = world.state.score;
        isNewBest = true;
        saveBest(best);
      }
      announce(`Game over. Score ${world.state.score}.`);
    } else {
      roundStart = performance.now();
      announce(`Round ${world.state.roundIndex + 1}.`);
    }
    draw();
  }

  function startGame() {
    clearAdvance();
    world.startGame();
    isNewBest = false;
    screen = SCREEN_PLAY;
    roundStart = performance.now();
    announce('Playing. Type the blend word, then press Enter.');
    draw();
  }

  function onConfirm() {
    if (screen === SCREEN_TITLE || screen === SCREEN_END) {
      startGame();
      return;
    }
    if (screen !== SCREEN_PLAY) return;
    const result = world.submitGuess(elapsedMs());
    if (!result) return;
    if (result.correct) {
      announce(`Correct! Plus ${result.gain} points.`);
      scheduleAdvance(ADVANCE_DELAY_MS);
    } else if (result.outOfTries) {
      announce(world.state.feedback.text);
      scheduleAdvance(REVEAL_DELAY_MS);
    } else if (!result.short) {
      announce(world.state.feedback.text);
    }
    draw();
  }

  function onHint() {
    if (screen !== SCREEN_PLAY) return;
    if (world.useHint()) {
      announce(world.state.feedback.text);
      draw();
    }
  }

  createInput({
    onLetter: (letter) => {
      if (screen !== SCREEN_PLAY) return;
      if (world.typeLetter(letter)) draw();
    },
    onBackspace: () => {
      if (screen !== SCREEN_PLAY) return;
      if (world.backspace()) draw();
    },
    onConfirm,
    onHint,
    onStart: startGame,
    onNext: () => {
      if (screen === SCREEN_PLAY && world.state.roundResolved) {
        clearAdvance();
        advance();
      }
    },
  });

  // The speed-bonus bar drains in real time while a round is open.
  function tick() {
    if (screen === SCREEN_PLAY && !world.state.roundResolved) draw();
    requestAnimationFrame(tick);
  }

  announce('Wordmeld. Two words walk in, one word walks out. Press Enter or click Start Melding.');
  draw();
  requestAnimationFrame(tick);
}

if (shot) runShot(shot);
else runGame();
