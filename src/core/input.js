// Keyboard input collection for player controls.
// Implemented in later prompts.
export class Input {
  constructor() {
    this.keys = new Set();
  }

  bind() {}

  unbind() {}

  isDown(key) {
    return this.keys.has(key);
  }
}
