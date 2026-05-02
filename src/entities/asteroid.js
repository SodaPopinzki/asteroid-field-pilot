import { ASTEROID_RADIUS, ASTEROID_SIZES } from '../config.js';
import { integrate } from '../systems/physics.js';

export class Asteroid {
  constructor({
    size = 'large',
    x = 0,
    y = 0,
    vx = 0,
    vy = 0,
    rotation = Math.random() * Math.PI * 2,
    spin = (Math.random() - 0.5) * 1.2,
    seed = Math.random(),
  } = {}) {
    this.size = size;
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.rotation = rotation;
    this.spin = spin;
    this.seed = seed;
    this.alive = true;
    this.shape = this.createShape();
  }

  update(dt) {
    integrate(this, dt);
    this.rotation += this.spin * dt;
  }

  split() {
    const sizeIndex = ASTEROID_SIZES.indexOf(this.size);
    const nextSize = ASTEROID_SIZES[sizeIndex + 1];

    if (!nextSize) return [];

    const baseAngle = Math.atan2(this.vy, this.vx) || Math.random() * Math.PI * 2;
    const baseSpeed = Math.max(60, Math.hypot(this.vx, this.vy) * 1.15);

    return [-0.75, 0.75].map((offset, index) => {
      const angle = baseAngle + offset;
      const speed = baseSpeed + index * 18;

      return new Asteroid({
        size: nextSize,
        x: this.x,
        y: this.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
      });
    });
  }

  getRadius() {
    return ASTEROID_RADIUS[this.size];
  }

  createShape() {
    const points = [];
    const count = this.size === 'large' ? 13 : this.size === 'medium' ? 10 : 8;

    for (let i = 0; i < count; i += 1) {
      const wobble = Math.sin((i + 1) * 12.9898 + this.seed * 78.233) * 0.18;
      points.push(0.82 + Math.abs(wobble));
    }

    return points;
  }
}
