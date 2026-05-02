import {
  ASTEROID_SPEED_MAX,
  ASTEROID_SPEED_MIN,
  ASTEROID_WAVE_SCALE,
  CANVAS_H,
  CANVAS_W,
  WAVE_LARGE_GROWTH,
  WAVE_START_LARGE,
} from '../config.js';
import { Asteroid } from '../entities/asteroid.js';

export class WaveManager {
  constructor() {
    this.wave = 0;
    this.transitioning = false;
    this.transitionTimer = 0;
  }

  start(state) {
    this.wave = 1;
    this.transitioning = false;
    this.transitionTimer = 0;
    this.spawnLarge(WAVE_START_LARGE, state);
  }

  update(dt, state) {
    if (state.asteroids.every((asteroid) => !asteroid.alive) && !this.transitioning) {
      this.transitioning = true;
      this.transitionTimer = 2.0;
    }

    if (!this.transitioning) return;

    this.transitionTimer -= dt;

    if (this.transitionTimer <= 0) {
      this.wave += 1;
      this.transitioning = false;
      this.transitionTimer = 0;
      this.spawnLarge(WAVE_START_LARGE + (this.wave - 1) * WAVE_LARGE_GROWTH, state);
    }
  }

  spawnLarge(count, state) {
    const scale = Math.min(ASTEROID_WAVE_SCALE ** (this.wave - 1), 2.4);

    for (let i = 0; i < count; i += 1) {
      const position = this.randomPerimeterPosition(state.ship);
      const angle = Math.random() * Math.PI * 2;
      const speed = randomRange(ASTEROID_SPEED_MIN, ASTEROID_SPEED_MAX) * scale;

      state.asteroids.push(
        new Asteroid({
          size: 'large',
          x: position.x,
          y: position.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
        }),
      );
    }
  }

  randomPerimeterPosition(ship) {
    for (let attempt = 0; attempt < 20; attempt += 1) {
      const side = Math.floor(Math.random() * 4);
      const margin = 32;
      const position =
        side === 0
          ? { x: Math.random() * CANVAS_W, y: margin }
          : side === 1
            ? { x: CANVAS_W - margin, y: Math.random() * CANVAS_H }
            : side === 2
              ? { x: Math.random() * CANVAS_W, y: CANVAS_H - margin }
              : { x: margin, y: Math.random() * CANVAS_H };

      if (Math.hypot(position.x - ship.x, position.y - ship.y) >= 100) {
        return position;
      }
    }

    return { x: 40, y: 40 };
  }
}

function randomRange(min, max) {
  return min + Math.random() * (max - min);
}
