import { CANVAS_H, CANVAS_W } from '../config.js';

export function wrap(entity) {
  if (entity.x < 0) {
    entity.x += CANVAS_W;
  } else if (entity.x > CANVAS_W) {
    entity.x -= CANVAS_W;
  }

  if (entity.y < 0) {
    entity.y += CANVAS_H;
  } else if (entity.y > CANVAS_H) {
    entity.y -= CANVAS_H;
  }

  return entity;
}

export function circleOverlap(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const combinedRadius = a.radius + b.radius;

  // TODO: Add wrap-aware overlap for edge collisions in Prompt 3.
  return dx * dx + dy * dy < combinedRadius * combinedRadius;
}
