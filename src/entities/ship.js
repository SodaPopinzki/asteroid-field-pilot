import {
  CANVAS_H,
  CANVAS_W,
  HALF_PI,
  KEYBOARD_DRAG_FPS_BASELINE,
  SHIP_DRAG,
  SHIP_MAX_SPEED,
  SHIP_RADIUS,
  SHIP_THRUST,
  SHIP_TURN_SPEED,
} from '../config.js';
import { wrap } from '../systems/physics.js';

export class Ship {
  constructor() {
    this.x = CANVAS_W / 2;
    this.y = CANVAS_H / 2;
    this.vx = 0;
    this.vy = 0;
    this.rotation = -HALF_PI;
    this.thrusting = false;
    this.alive = true;
    this.invulnerableUntil = 0;
    this.radius = SHIP_RADIUS;
  }

  update(dt, input) {
    if (input.isDown('ArrowLeft') || input.isDown('a')) {
      this.rotation -= SHIP_TURN_SPEED * dt;
    }

    if (input.isDown('ArrowRight') || input.isDown('d')) {
      this.rotation += SHIP_TURN_SPEED * dt;
    }

    this.thrusting = input.isDown('ArrowUp') || input.isDown('w');

    if (this.thrusting) {
      this.vx += Math.cos(this.rotation) * SHIP_THRUST * dt;
      this.vy += Math.sin(this.rotation) * SHIP_THRUST * dt;
    }

    const drag = Math.pow(SHIP_DRAG, dt * KEYBOARD_DRAG_FPS_BASELINE);
    this.vx *= drag;
    this.vy *= drag;

    const speed = Math.hypot(this.vx, this.vy);
    if (speed > SHIP_MAX_SPEED) {
      const scale = SHIP_MAX_SPEED / speed;
      this.vx *= scale;
      this.vy *= scale;
    }

    this.x += this.vx * dt;
    this.y += this.vy * dt;
    wrap(this);
  }

  getRadius() {
    return this.radius;
  }

  isInvulnerable(now) {
    return now < this.invulnerableUntil;
  }
}
