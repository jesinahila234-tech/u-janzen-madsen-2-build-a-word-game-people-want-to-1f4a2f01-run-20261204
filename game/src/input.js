// Keyboard and mouse input for Wordmeld. Translates key presses and button
// clicks into plain callbacks; the game logic lives in world.js.
export const ACTION_CONFIRM = 1;

export function createInput(actions) {
  function onKeyDown(event) {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.key === 'Enter') {
      event.preventDefault();
      actions.onConfirm();
    } else if (event.key === 'Backspace') {
      event.preventDefault();
      actions.onBackspace();
    } else if (/^[a-zA-Z]$/.test(event.key)) {
      actions.onLetter(event.key.toUpperCase());
    }
  }

  function bind(id, handler) {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', handler);
  }

  document.addEventListener('keydown', onKeyDown);
  bind('start-btn', actions.onStart);
  bind('again-btn', actions.onStart);
  bind('submit-btn', actions.onConfirm);
  bind('hint-btn', actions.onHint);
  bind('next-btn', actions.onNext);

  return {
    destroy() {
      document.removeEventListener('keydown', onKeyDown);
    },
  };
}
