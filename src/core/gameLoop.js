import { LOOP_ACCUMULATOR_MAX, LOOP_STEP } from '../config.js';

export function startLoop(update, render) {
  let last = performance.now();
  let accumulator = 0;

  function frame() {
    const now = performance.now();
    const dt = (now - last) / 1000;
    last = now;

    accumulator = Math.min(accumulator + dt, LOOP_ACCUMULATOR_MAX);

    while (accumulator >= LOOP_STEP) {
      update(LOOP_STEP);
      accumulator -= LOOP_STEP;
    }

    render();
    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}
