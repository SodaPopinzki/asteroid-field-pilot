const PREVENT_DEFAULT_KEYS = new Set(['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' ']);

export class InputSystem {
  constructor() {
    this.keys = new Set();
    this.pressed = new Set();
    this.handleKeyDown = this.handleKeyDown.bind(this);
    this.handleKeyUp = this.handleKeyUp.bind(this);
  }

  attach() {
    document.addEventListener('keydown', this.handleKeyDown);
    document.addEventListener('keyup', this.handleKeyUp);
  }

  detach() {
    document.removeEventListener('keydown', this.handleKeyDown);
    document.removeEventListener('keyup', this.handleKeyUp);
    this.keys.clear();
    this.pressed.clear();
  }

  isDown(key) {
    return this.keys.has(key.toLowerCase());
  }

  wasPressed(key) {
    const normalizedKey = key.toLowerCase();
    const wasPressed = this.pressed.has(normalizedKey);

    if (wasPressed) {
      this.pressed.delete(normalizedKey);
    }

    return wasPressed;
  }

  handleKeyDown(event) {
    const key = event.key.toLowerCase();

    if (PREVENT_DEFAULT_KEYS.has(key)) {
      event.preventDefault();
    }

    if (!this.keys.has(key)) {
      this.pressed.add(key);
    }

    this.keys.add(key);
  }

  handleKeyUp(event) {
    const key = event.key.toLowerCase();

    if (PREVENT_DEFAULT_KEYS.has(key)) {
      event.preventDefault();
    }

    this.keys.delete(key);
  }
}
