import { FG_COLOR } from '../config.js';

export function drawAsteroid(ctx, asteroid) {
  const radius = asteroid.getRadius();

  ctx.save();
  ctx.translate(asteroid.x, asteroid.y);
  ctx.rotate(asteroid.rotation);
  ctx.strokeStyle = FG_COLOR;
  ctx.lineWidth = 2;
  ctx.shadowColor = 'rgba(232, 238, 247, 0.4)';
  ctx.shadowBlur = 8;
  ctx.beginPath();

  asteroid.shape.forEach((scale, index) => {
    const angle = (index / asteroid.shape.length) * Math.PI * 2;
    const x = Math.cos(angle) * radius * scale;
    const y = Math.sin(angle) * radius * scale;

    if (index === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  });

  ctx.closePath();
  ctx.stroke();
  ctx.restore();
}
