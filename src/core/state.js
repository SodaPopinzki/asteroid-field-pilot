import { SHIP_LIVES_START, SHIP_RESPAWN_INVULN } from '../config.js';
import { Ship } from '../entities/ship.js';
import { ComboTracker } from '../systems/multiplier.js';
import { WaveManager } from '../systems/waves.js';

export const GAME_STATE = {
  TITLE: 'TITLE',
  PLAY: 'PLAY',
  OVER: 'OVER',
};

export class GameState {
  constructor() {
    this.highScore = readHighScore();
    this.reset();
  }

  setMode(mode) {
    this.phase = mode;
  }

  reset() {
    this.phase = GAME_STATE.PLAY;
    this.now = 0;
    this.ship = new Ship();
    this.asteroids = [];
    this.bullets = [];
    this.waveManager = new WaveManager();
    this.combo = new ComboTracker();
    this.score = 0;
    this.lives = SHIP_LIVES_START;
    this.shotsFired = 0;
    this.shotsHit = 0;
    this.asteroidsDestroyed = 0;
    this.pendingHighScore = false;
    this.waveManager.start(this);
  }

  killShip() {
    this.ship.alive = false;
    this.lives -= 1;

    if (this.lives <= 0) {
      this.phase = GAME_STATE.OVER;
      this.pendingHighScore = this.score > this.highScore;

      if (this.pendingHighScore) {
        this.highScore = this.score;
        localStorage.setItem('afp:hs', String(this.highScore));
      }

      return;
    }

    this.ship.reset(this.now, SHIP_RESPAWN_INVULN);
  }
}

export function resetGame(state) {
  state.reset();
}

function readHighScore() {
  const saved = Number(localStorage.getItem('afp:hs'));
  return Number.isFinite(saved) ? saved : 0;
}
