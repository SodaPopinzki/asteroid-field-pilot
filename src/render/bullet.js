import { ACCENT_COLOR } from '../config.js';

export function drawBullet(ctx, bullet) {
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineWidth = 2;
  ctx.strokeStyle = ACCENT_COLOR;
  ctx.shadowColor = ACCENT_COLOR;
  ctx.shadowBlur = 8;
  ctx.beginPath();
  ctx.moveTo(bullet.x - bullet.vx * 0.02, bullet.y - bullet.vy * 0.02);
  ctx.lineTo(bullet.x, bullet.y);
  ctx.stroke();

  const glow = ctx.createRadialGradient(bullet.x, bullet.y, 0, bullet.x, bullet.y, 6);
  glow.addColorStop(0, 'rgba(255, 204, 85, 0.7)');
  glow.addColorStop(1, 'rgba(255, 204, 85, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(bullet.x, bullet.y, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
