export class Input {
  constructor() {
    this.keys = new Set();
    this.previous = new Set();
    this.pressed = new Set();
    this.boundHandlers = null;
  }

  bind() {
    if (this.boundHandlers) return;

    const keydown = (event) => {
      const key = normalizeKey(event.key);
      this.keys.add(key);
      this.pressed.add(key);

      if ([' ', 'ArrowUp', 'ArrowLeft', 'ArrowRight'].includes(event.key)) {
        event.preventDefault();
      }
    };

    const keyup = (event) => {
      const key = normalizeKey(event.key);
      this.keys.delete(key);
    };

    window.addEventListener('keydown', keydown);
    window.addEventListener('keyup', keyup);
    this.boundHandlers = { keydown, keyup };
  }

  unbind() {
    if (!this.boundHandlers) return;

    window.removeEventListener('keydown', this.boundHandlers.keydown);
    window.removeEventListener('keyup', this.boundHandlers.keyup);
    this.boundHandlers = null;
    this.keys.clear();
    this.previous.clear();
    this.pressed.clear();
  }

  update() {
    this.previous = new Set(this.keys);
    this.pressed.clear();
  }

  isDown(key) {
    const normalized = normalizeKey(key);
    return this.keys.has(normalized);
  }

  wasPressed(key) {
    const normalized = normalizeKey(key);
    return this.pressed.has(normalized) || (this.keys.has(normalized) && !this.previous.has(normalized));
  }
}

function normalizeKey(key) {
  if (key === 'Space') return ' ';
  return key.length === 1 ? key.toLowerCase() : key;
}
