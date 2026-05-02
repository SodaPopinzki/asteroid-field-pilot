import { ASTEROID_RADIUS } from '../config.js';

// Asteroid: size tiers, jagged polygon shape, and drift.
// Implemented in Prompt 2.
export class Asteroid {
  constructor(size = 'large') {
    this.size = size;
  }

  update(dt) {}

  getRadius() {
    return ASTEROID_RADIUS[this.size];
  }
}
