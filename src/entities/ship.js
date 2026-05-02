import {
  CANVAS_H,
  CANVAS_W,
  FIRE_COOLDOWN_BASE,
  SHIP_DRAG,
  SHIP_MAX_SPEED,
  SHIP_RADIUS,
  SHIP_THRUST,
  SHIP_TURN_SPEED,
} from '../config.js';
import { Bullet } from './bullet.js';
import { integrate } from '../systems/physics.js';

export class Ship {
  constructor() {
    this.reset();
  }

  reset(now = 0, invulnerableSeconds = 0) {
    this.x = CANVAS_W / 2;
    this.y = CANVAS_H / 2;
    this.vx = 0;
    this.vy = 0;
    this.rotation = -Math.PI / 2;
    this.alive = true;
    this.invulnerableUntil = now + invulnerableSeconds;
    this.fireCooldown = 0;
    this.fireRequest = null;
  }

  update(dt, input) {
    this.fireRequest = null;

    if (!this.alive) return;

    if (input.isDown('ArrowLeft') || input.isDown('a')) {
      this.rotation -= SHIP_TURN_SPEED * dt;
    }

    if (input.isDown('ArrowRight') || input.isDown('d')) {
      this.rotation += SHIP_TURN_SPEED * dt;
    }

    if (input.isDown('ArrowUp') || input.isDown('w')) {
      const dx = Math.cos(this.rotation);
      const dy = Math.sin(this.rotation);
      this.vx += dx * SHIP_THRUST * dt;
      this.vy += dy * SHIP_THRUST * dt;
    }

    this.vx *= SHIP_DRAG ** (dt * 60);
    this.vy *= SHIP_DRAG ** (dt * 60);

    const speed = Math.hypot(this.vx, this.vy);
    if (speed > SHIP_MAX_SPEED) {
      const scale = SHIP_MAX_SPEED / speed;
      this.vx *= scale;
      this.vy *= scale;
    }

    this.fireCooldown = Math.max(0, this.fireCooldown - dt);

    if ((input.isDown(' ') || input.wasPressed(' ')) && this.fireCooldown === 0) {
      this.fireRequest = this.fire();
      this.fireCooldown = FIRE_COOLDOWN_BASE;
    }

    integrate(this, dt);
  }

  fire() {
    const dx = Math.cos(this.rotation);
    const dy = Math.sin(this.rotation);

    return new Bullet(
      this.x + dx * SHIP_RADIUS,
      this.y + dy * SHIP_RADIUS,
      dx,
      dy,
      this.vx,
      this.vy,
    );
  }

  consumeFireRequest() {
    const bullet = this.fireRequest;
    this.fireRequest = null;
    return bullet;
  }

  isInvulnerable(now) {
    return now < this.invulnerableUntil;
  }

  getRadius() {
    return SHIP_RADIUS;
  }
}
