import { COMBO_MAX, COMBO_WINDOW } from '../config.js';

export class ComboTracker {
  constructor() {
    this.value = 1;
    this.timer = 0;
    this.maxValue = 1;
    this.lastIncrementAt = -Infinity;
  }

  update(dt) {
    this.timer += dt;

    if (this.timer > COMBO_WINDOW) {
      this.value = 1;
    }
  }

  onHit(state) {
    this.value = Math.min(this.value + 1, COMBO_MAX);
    this.maxValue = Math.max(this.maxValue, this.value);
    this.timer = 0;
    this.lastIncrementAt = state.now;
  }

  reset() {
    this.value = 1;
    this.timer = 0;
  }
}
