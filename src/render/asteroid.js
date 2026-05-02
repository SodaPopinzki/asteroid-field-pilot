import { FG_COLOR, TAU, VECTOR_LINE_WIDTH } from '../config.js';

export function drawAsteroid(ctx, asteroid) {
  ctx.save();
  ctx.translate(asteroid.x, asteroid.y);
  ctx.rotate(asteroid.rotation);

  ctx.beginPath();
  asteroid.shape.forEach((radius, index) => {
    const angle = (index / asteroid.shape.length) * TAU;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;

    if (index === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  });

  ctx.closePath();
  ctx.strokeStyle = FG_COLOR;
  ctx.lineWidth = VECTOR_LINE_WIDTH;
  ctx.stroke();
  ctx.restore();
}
