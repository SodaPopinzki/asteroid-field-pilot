import { ACCENT_COLOR, BG_COLOR, CANVAS_H, CANVAS_W, FG_COLOR } from './config.js';

const canvas = document.querySelector('#game-canvas');
const ctx = canvas.getContext('2d');

canvas.width = CANVAS_W;
canvas.height = CANVAS_H;

function drawPlaceholderShip(ctx, angle) {
  ctx.save();
  ctx.translate(CANVAS_W / 2, CANVAS_H / 2 + 52);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, -18);
  ctx.lineTo(14, 14);
  ctx.lineTo(0, 8);
  ctx.lineTo(-14, 14);
  ctx.closePath();
  ctx.strokeStyle = ACCENT_COLOR;
  ctx.lineWidth = 2;
  ctx.shadowColor = ACCENT_COLOR;
  ctx.shadowBlur = 12;
  ctx.stroke();
  ctx.restore();
}

function draw(time) {
  const seconds = time / 1000;

  ctx.fillStyle = BG_COLOR;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  ctx.fillStyle = FG_COLOR;
  ctx.font = "20px ui-monospace, 'SF Mono', Menlo, monospace";
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Asteroid Field Pilot — Scaffold OK', CANVAS_W / 2, CANVAS_H / 2);

  drawPlaceholderShip(ctx, seconds);

  requestAnimationFrame(draw);
}

requestAnimationFrame(draw);
