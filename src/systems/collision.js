import { circlesOverlap } from './physics.js';

export function bulletsVsAsteroids(bullets, asteroids) {
  const hits = [];
  const usedBullets = new Set();
  const usedAsteroids = new Set();

  for (const bullet of bullets) {
    if (!bullet.alive || usedBullets.has(bullet)) continue;

    for (const asteroid of asteroids) {
      if (!asteroid.alive || usedAsteroids.has(asteroid)) continue;

      if (circlesOverlap(bullet, asteroid)) {
        hits.push({ bullet, asteroid });
        usedBullets.add(bullet);
        usedAsteroids.add(asteroid);
        break;
      }
    }
  }

  return hits;
}

export function shipVsAsteroids(ship, asteroids, now) {
  if (!ship.alive || ship.isInvulnerable(now)) return null;

  return asteroids.find((asteroid) => asteroid.alive && circlesOverlap(ship, asteroid)) ?? null;
}
