import { ALERT_COLOR, CANVAS_H, CANVAS_W, ACCENT_COLOR, FG_COLOR } from '../config.js';

export function drawTitleScreen(ctx, state) {
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = FG_COLOR;
  ctx.font = '24px ui-monospace, monospace';
  ctx.fillText(`HIGH ${state.highScore}`, CANVAS_W / 2, CANVAS_H / 2 + 62);
  ctx.restore();
}

export function drawGameOver(ctx, state) {
  const pulse = 1 + Math.sin(state.now * 5) * 0.04;
  const accuracy = state.shotsFired > 0 ? Math.round((state.shotsHit / state.shotsFired) * 100) : 0;

  ctx.save();
  ctx.fillStyle = 'rgba(6, 8, 13, 0.78)';
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  ctx.translate(CANVAS_W / 2, CANVAS_H / 2 - 130);
  ctx.scale(pulse, pulse);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = ALERT_COLOR;
  ctx.shadowColor = ALERT_COLOR;
  ctx.shadowBlur = 18;
  ctx.font = '48px ui-monospace, monospace';
  ctx.fillText('GAME OVER', 0, 0);
  ctx.restore();

  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = FG_COLOR;
  ctx.font = '22px ui-monospace, monospace';
  const lines = [
    `WAVE: ${state.waveManager.wave}`,
    `SCORE: ${state.score}`,
    `MAX MULT: x${state.combo.maxValue}`,
    `ASTEROIDS: ${state.asteroidsDestroyed}`,
    `ACCURACY: ${accuracy}%`,
  ];

  lines.forEach((line, index) => {
    ctx.fillText(line, CANVAS_W / 2, CANVAS_H / 2 - 62 + index * 32);
  });

  if (state.pendingHighScore) {
    ctx.fillStyle = ACCENT_COLOR;
    ctx.shadowColor = ACCENT_COLOR;
    ctx.shadowBlur = 16;
    ctx.globalAlpha = 0.75 + Math.sin(state.now * 8) * 0.25;
    ctx.fillText('NEW HIGH SCORE!', CANVAS_W / 2, CANVAS_H / 2 + 124);
    ctx.globalAlpha = 1;
  }

  ctx.fillStyle = FG_COLOR;
  ctx.globalAlpha = 0.78;
  ctx.font = '18px ui-monospace, monospace';
  ctx.fillText('Press R to restart', CANVAS_W / 2, CANVAS_H - 66);
  ctx.restore();
}

export const drawGameOverScreen = drawGameOver;
