import { BULLET_LIFETIME, BULLET_RADIUS, BULLET_SPEED } from '../config.js';
import { integrate } from '../systems/physics.js';

export class Bullet {
  constructor(x, y, dx, dy, ownerVx = 0, ownerVy = 0) {
    this.x = x;
    this.y = y;
    this.vx = dx * BULLET_SPEED + ownerVx;
    this.vy = dy * BULLET_SPEED + ownerVy;
    this.lifetime = BULLET_LIFETIME;
    this.alive = true;
  }

  update(dt) {
    integrate(this, dt);
    this.lifetime -= dt;

    if (this.lifetime <= 0) {
      this.alive = false;
    }
  }

  getRadius() {
    return BULLET_RADIUS;
  }
}
