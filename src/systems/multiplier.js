// Combo multiplier state and timeout management.
// Implemented in Prompt 3.
export class Multiplier {
  constructor() {
    this.value = 1;
  }

  update(dt) {}

  registerHit() {}

  reset() {
    this.value = 1;
  }
}
