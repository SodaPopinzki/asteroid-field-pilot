// Global game state machine: title, play, and game over.
// Implemented in later prompts.
export const GAME_STATE = {
  TITLE: 'TITLE',
  PLAY: 'PLAY',
  OVER: 'OVER',
};

export class GameState {
  constructor() {
    this.mode = GAME_STATE.TITLE;
  }

  setMode(mode) {
    this.mode = mode;
  }
}
