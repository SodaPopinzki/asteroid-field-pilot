import { Ship } from '../entities/ship.js';

export const PHASES = {
  TITLE: 'title',
  PLAY: 'play',
  OVER: 'over',
};

export class GameState {
  constructor() {
    this.phase = PHASES.PLAY;
    this.ship = new Ship();
    this.asteroids = [];
    this.now = 0;
  }
}
