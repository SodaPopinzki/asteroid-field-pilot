import { CANVAS_H, CANVAS_W } from '../config.js';

export function wrapPosition(entity) {
  if (entity.x < 0) entity.x += CANVAS_W;
  if (entity.x >= CANVAS_W) entity.x -= CANVAS_W;
  if (entity.y < 0) entity.y += CANVAS_H;
  if (entity.y >= CANVAS_H) entity.y -= CANVAS_H;

  return entity;
}

export function integrate(entity, dt) {
  entity.x += entity.vx * dt;
  entity.y += entity.vy * dt;
  wrapPosition(entity);

  return entity;
}

export function circlesOverlap(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const radius = a.getRadius() + b.getRadius();

  return dx * dx + dy * dy <= radius * radius;
}
