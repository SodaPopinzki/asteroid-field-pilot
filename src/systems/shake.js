// Screen-shake controller for impact feedback.
// Implemented in Prompt 4.
export class Shake {
  constructor() {
    this.amount = 0;
  }

  update(dt) {}

  add(amount) {
    this.amount += amount;
  }
}
