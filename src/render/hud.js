import { ACCENT_COLOR, COMBO_COLOR, FG_COLOR, SHIP_RADIUS } from '../config.js';

export function drawHUD(ctx, state) {
  ctx.save();
  ctx.font = '20px ui-monospace, monospace';
  ctx.textBaseline = 'top';
  ctx.fillStyle = FG_COLOR;
  ctx.shadowBlur = 0;

  ctx.textAlign = 'left';
  ctx.fillText(`SCORE ${state.score}`, 20, 18);
  ctx.fillText(`WAVE ${state.waveManager.wave}`, 20, 72);
  drawLives(ctx, state.lives, 20, 48);

  ctx.textAlign = 'right';
  ctx.globalAlpha = 0.72;
  ctx.fillText(`HIGH ${state.highScore}`, 940, 18);
  ctx.globalAlpha = 1;

  if (state.combo.value > 1) {
    const pulseTime = state.now - state.combo.lastIncrementAt;
    const pulse = pulseTime < 0.15 ? 1 + (1 - pulseTime / 0.15) * 0.35 : 1;

    ctx.translate(480, 18);
    ctx.scale(pulse, pulse);
    ctx.textAlign = 'center';
    ctx.fillStyle = COMBO_COLOR;
    ctx.shadowColor = COMBO_COLOR;
    ctx.shadowBlur = 14;
    ctx.fillText(`x${state.combo.value}.0`, 0, 0);
  }

  ctx.restore();
}

export const drawHud = drawHUD;

function drawLives(ctx, lives, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = FG_COLOR;
  ctx.textAlign = 'left';
  ctx.fillText('LIVES', 0, 0);

  for (let i = 0; i < lives; i += 1) {
    ctx.save();
    ctx.translate(78 + i * 22, 10);
    ctx.rotate(-Math.PI / 2);
    ctx.strokeStyle = i === 0 ? ACCENT_COLOR : FG_COLOR;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(SHIP_RADIUS * 0.65, 0);
    ctx.lineTo(-SHIP_RADIUS * 0.45, -SHIP_RADIUS * 0.45);
    ctx.lineTo(-SHIP_RADIUS * 0.25, 0);
    ctx.lineTo(-SHIP_RADIUS * 0.45, SHIP_RADIUS * 0.45);
    ctx.closePath();
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();
}
