import {
  ASTEROID_RADIUS,
  ASTEROID_SPEED_MAX,
  ASTEROID_SPEED_MIN,
  BG_COLOR,
  CANVAS_H,
  CANVAS_W,
  EDGE_SPAWN_SIDE_COUNT,
  TAU,
  WAVE_START_LARGE,
} from './config.js';
import { startLoop } from './core/gameLoop.js';
import { InputSystem } from './core/input.js';
import { GameState } from './core/state.js';
import { Asteroid } from './entities/asteroid.js';
import { drawAsteroid } from './render/asteroid.js';
import { drawShip } from './render/ship.js';

const canvas = document.querySelector('#game-canvas');
const ctx = canvas.getContext('2d');

canvas.width = CANVAS_W;
canvas.height = CANVAS_H;

const input = new InputSystem();
const state = new GameState();

input.attach();
spawnStartingAsteroids(state);

function update(dt) {
  state.now += dt;
  state.ship.update(dt, input);
  state.asteroids.forEach((asteroid) => asteroid.update(dt));
}

function render() {
  ctx.fillStyle = BG_COLOR;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  drawShip(ctx, state.ship, state.now);
  state.asteroids.forEach((asteroid) => drawAsteroid(ctx, asteroid));
}

function spawnStartingAsteroids(gameState) {
  for (let i = 0; i < WAVE_START_LARGE; i += 1) {
    gameState.asteroids.push(createEdgeAsteroid(i));
  }
}

function createEdgeAsteroid(index) {
  const edge = index % EDGE_SPAWN_SIDE_COUNT;
  const spawnInset = ASTEROID_RADIUS.large;
  const speed = ASTEROID_SPEED_MIN + Math.random() * (ASTEROID_SPEED_MAX - ASTEROID_SPEED_MIN);
  const angle = Math.random() * TAU;
  let x = spawnInset;
  let y = spawnInset;

  if (edge === 0) {
    x = Math.random() * CANVAS_W;
    y = spawnInset;
  } else if (edge === 1) {
    x = CANVAS_W - spawnInset;
    y = Math.random() * CANVAS_H;
  } else if (edge === 2) {
    x = Math.random() * CANVAS_W;
    y = CANVAS_H - spawnInset;
  } else {
    x = spawnInset;
    y = Math.random() * CANVAS_H;
  }

  return new Asteroid(x, y, 'large', Math.cos(angle) * speed, Math.sin(angle) * speed);
}

if (import.meta.env.DEV) {
  window.__ASTEROID_FIELD_PILOT__ = state;
}

startLoop(update, render);
