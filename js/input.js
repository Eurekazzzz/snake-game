const KEY_MAP = {
  ArrowUp: [0, -1], w: [0, -1], W: [0, -1],
  ArrowDown: [0, 1],  s: [0, 1],  S: [0, 1],
  ArrowLeft: [-1, 0], a: [-1, 0], A: [-1, 0],
  ArrowRight: [1, 0], d: [1, 0],  D: [1, 0],
};

export function bindInput(game, callbacks) {
  document.addEventListener('keydown', (e) => {
    const mapping = KEY_MAP[e.key];
    if (mapping) {
      game.setDirection(mapping[0], mapping[1]);
      return;
    }

    if (e.key === ' ') {
      e.preventDefault();
      if (!game.running) {
        callbacks.onStart();
      } else {
        game.paused = !game.paused;
      }
    }
  });
}
