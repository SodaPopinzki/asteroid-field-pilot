import { ACCENT_COLOR, COMBO_COLOR, FG_COLOR, SHIP_RADIUS } from '../config.js';

export function drawShip(ctx, ship, now = 0) {
  ctx.save();
  ctx.translate(ship.x, ship.y);
  ctx.rotate(ship.rotation);

  if (ship.isInvulnerable(now)) {
    ctx.strokeStyle = COMBO_COLOR;
    ctx.globalAlpha = 0.35 + Math.sin(now * 20) * 0.15;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, SHIP_RADIUS + 8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  ctx.strokeStyle = FG_COLOR;
  ctx.lineWidth = 2;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(SHIP_RADIUS + 6, 0);
  ctx.lineTo(-SHIP_RADIUS, -SHIP_RADIUS * 0.8);
  ctx.lineTo(-SHIP_RADIUS * 0.55, 0);
  ctx.lineTo(-SHIP_RADIUS, SHIP_RADIUS * 0.8);
  ctx.closePath();
  ctx.stroke();

  ctx.strokeStyle = ACCENT_COLOR;
  ctx.shadowColor = ACCENT_COLOR;
  ctx.shadowBlur = 10;
  ctx.beginPath();
  ctx.moveTo(-SHIP_RADIUS * 0.55, 0);
  ctx.lineTo(-SHIP_RADIUS - 8 - Math.sin(now * 32) * 3, 0);
  ctx.stroke();

  ctx.restore();
}
