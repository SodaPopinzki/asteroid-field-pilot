import { ASTEROID_SCORE, BG_COLOR, CANVAS_H, CANVAS_W } from './config.js';
import { Input } from './core/input.js';
import { GAME_STATE, GameState, resetGame } from './core/state.js';
import { bulletsVsAsteroids, shipVsAsteroids } from './systems/collision.js';
import { drawAsteroid } from './render/asteroid.js';
import { drawBullet } from './render/bullet.js';
import { drawHUD } from './render/hud.js';
import { drawGameOver } from './render/screens.js';
import { drawShip } from './render/ship.js';

const FIXED_DT = 1 / 60;
const MAX_FRAME_DT = 0.1;

const canvas = document.querySelector('#game-canvas');
const ctx = canvas.getContext('2d');
const input = new Input();
const state = new GameState();

let accumulator = 0;
let lastTime = 0;

canvas.width = CANVAS_W;
canvas.height = CANVAS_H;
input.bind();

function update(dt) {
  state.now += dt;

  if (state.phase === GAME_STATE.PLAY) {
    state.waveManager.update(dt, state);
    state.ship.update(dt, input);

    const bullet = state.ship.consumeFireRequest();
    if (bullet) {
      state.bullets.push(bullet);
      state.shotsFired += 1;
    }

    state.asteroids.forEach((asteroid) => asteroid.update(dt));
    state.bullets.forEach((shot) => shot.update(dt));

    const hits = bulletsVsAsteroids(state.bullets, state.asteroids);
    hits.forEach(({ bullet: shot, asteroid }) => {
      shot.alive = false;
      asteroid.alive = false;
      state.score += ASTEROID_SCORE[asteroid.size] * state.combo.value;
      state.combo.onHit(state);
      state.shotsHit += 1;
      state.asteroidsDestroyed += 1;
      state.asteroids.push(...asteroid.split());
    });

    const shipHit = shipVsAsteroids(state.ship, state.asteroids, state.now);
    if (shipHit) {
      state.killShip();
      state.combo.reset();
    }

    state.combo.update(dt);
    state.bullets = state.bullets.filter((shot) => shot.alive);
    state.asteroids = state.asteroids.filter((asteroid) => asteroid.alive);
  } else if (state.phase === GAME_STATE.OVER && input.wasPressed('r')) {
    resetGame(state);
  }

  input.update();
}

function render() {
  ctx.fillStyle = BG_COLOR;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  state.asteroids.forEach((asteroid) => drawAsteroid(ctx, asteroid));
  state.bullets.forEach((bullet) => drawBullet(ctx, bullet));

  if (state.ship.alive) {
    drawShip(ctx, state.ship, state.now);
  }

  drawHUD(ctx, state);

  if (state.phase === GAME_STATE.OVER) {
    drawGameOver(ctx, state);
  }
}

function frame(time) {
  const seconds = time / 1000;
  const frameDt = Math.min(seconds - lastTime || 0, MAX_FRAME_DT);
  lastTime = seconds;
  accumulator += frameDt;

  while (accumulator >= FIXED_DT) {
    update(FIXED_DT);
    accumulator -= FIXED_DT;
  }

  render();
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
