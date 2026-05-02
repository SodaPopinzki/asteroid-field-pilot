import {
  ASTEROID_RADIUS,
  ASTEROID_ROTATION_SPEED_MAX,
  ASTEROID_ROTATION_SPEED_RANGE,
  ASTEROID_SHAPE_POINTS_MAX,
  ASTEROID_SHAPE_POINTS_MIN,
  ASTEROID_SHAPE_RADIUS_MAX,
  ASTEROID_SHAPE_RADIUS_MIN,
  ASTEROID_SIZES,
  ASTEROID_SPLIT_CHILDREN,
  ASTEROID_SPLIT_PARENT_SPEED_FLOOR,
  ASTEROID_SPLIT_SPEED_MAX,
  ASTEROID_SPLIT_SPEED_MIN,
  TAU,
} from '../config.js';
import { wrap } from '../systems/physics.js';

export class Asteroid {
  constructor(x, y, size, vx, vy) {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.size = size;
    this.radius = ASTEROID_RADIUS[size];
    this.rotation = Math.random() * TAU;
    this.rotationSpeed = Math.random() * ASTEROID_ROTATION_SPEED_RANGE - ASTEROID_ROTATION_SPEED_MAX;
    this.shape = createJaggedShape(this.radius);
    this.alive = true;
  }

  update(dt) {
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.rotation += this.rotationSpeed * dt;
    wrap(this);
  }

  getRadius() {
    return this.radius;
  }

  split() {
    const sizeIndex = ASTEROID_SIZES.indexOf(this.size);
    const nextSize = ASTEROID_SIZES[sizeIndex + 1];

    if (!nextSize) {
      return [];
    }

    const parentSpeed = Math.max(Math.hypot(this.vx, this.vy), ASTEROID_SPLIT_PARENT_SPEED_FLOOR);
    return Array.from({ length: ASTEROID_SPLIT_CHILDREN }, () => {
      const angle = Math.random() * TAU;
      const speed =
        parentSpeed *
        (ASTEROID_SPLIT_SPEED_MIN +
          Math.random() * (ASTEROID_SPLIT_SPEED_MAX - ASTEROID_SPLIT_SPEED_MIN));
      return new Asteroid(
        this.x,
        this.y,
        nextSize,
        Math.cos(angle) * speed,
        Math.sin(angle) * speed,
      );
    });
  }
}

function createJaggedShape(baseRadius) {
  const pointRange = ASTEROID_SHAPE_POINTS_MAX - ASTEROID_SHAPE_POINTS_MIN + 1;
  const pointCount = ASTEROID_SHAPE_POINTS_MIN + Math.floor(Math.random() * pointRange);
  const radiusRange = ASTEROID_SHAPE_RADIUS_MAX - ASTEROID_SHAPE_RADIUS_MIN;

  return Array.from(
    { length: pointCount },
    () => baseRadius * (ASTEROID_SHAPE_RADIUS_MIN + Math.random() * radiusRange),
  );
}
