import {
  ACCENT_COLOR,
  FG_COLOR,
  SHIP_FLAME_ALPHA,
  SHIP_FLAME_BASE_SCALE,
  SHIP_FLAME_FLICKER_MAX,
  SHIP_FLAME_FLICKER_MIN,
  SHIP_FLAME_FLICKER_LENGTH_SCALE,
  SHIP_FLAME_LENGTH_SCALE,
  SHIP_FLAME_WIDTH_SCALE,
  SHIP_INVULN_ALPHA_OFF,
  SHIP_INVULN_ALPHA_ON,
  SHIP_INVULN_BLINK_INTERVAL,
  SHIP_NOSE_RADIUS_SCALE,
  SHIP_RADIUS,
  SHIP_TAIL_INSET_SCALE,
  SHIP_TAIL_RADIUS_SCALE,
  SHIP_WING_RADIUS_SCALE,
  VECTOR_LINE_WIDTH,
} from '../config.js';

export function drawShip(ctx, ship, now) {
  ctx.save();
  ctx.translate(ship.x, ship.y);
  ctx.rotate(ship.rotation);

  if (ship.isInvulnerable(now)) {
    const blinkOn = Math.floor(now / SHIP_INVULN_BLINK_INTERVAL) % 2 === 0;
    ctx.globalAlpha = blinkOn ? SHIP_INVULN_ALPHA_ON : SHIP_INVULN_ALPHA_OFF;
  }

  ctx.beginPath();
  ctx.moveTo(SHIP_RADIUS * SHIP_NOSE_RADIUS_SCALE, 0);
  ctx.lineTo(-SHIP_RADIUS * SHIP_TAIL_RADIUS_SCALE, SHIP_RADIUS * SHIP_WING_RADIUS_SCALE);
  ctx.lineTo(-SHIP_RADIUS * SHIP_TAIL_INSET_SCALE, 0);
  ctx.lineTo(-SHIP_RADIUS * SHIP_TAIL_RADIUS_SCALE, -SHIP_RADIUS * SHIP_WING_RADIUS_SCALE);
  ctx.closePath();
  ctx.strokeStyle = FG_COLOR;
  ctx.lineWidth = VECTOR_LINE_WIDTH;
  ctx.stroke();

  if (ship.thrusting) {
    const flicker =
      SHIP_FLAME_FLICKER_MIN + Math.random() * (SHIP_FLAME_FLICKER_MAX - SHIP_FLAME_FLICKER_MIN);
    ctx.beginPath();
    ctx.moveTo(-SHIP_RADIUS * SHIP_FLAME_BASE_SCALE, 0);
    ctx.lineTo(
      -SHIP_RADIUS * (SHIP_FLAME_LENGTH_SCALE + flicker * SHIP_FLAME_FLICKER_LENGTH_SCALE),
      SHIP_RADIUS * SHIP_FLAME_WIDTH_SCALE,
    );
    ctx.lineTo(
      -SHIP_RADIUS * (SHIP_FLAME_LENGTH_SCALE + flicker * SHIP_FLAME_FLICKER_LENGTH_SCALE),
      -SHIP_RADIUS * SHIP_FLAME_WIDTH_SCALE,
    );
    ctx.closePath();
    ctx.strokeStyle = ACCENT_COLOR;
    ctx.globalAlpha *= SHIP_FLAME_ALPHA;
    ctx.stroke();
  }

  ctx.restore();
}
