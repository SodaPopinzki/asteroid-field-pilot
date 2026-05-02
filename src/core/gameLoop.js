// Fixed-timestep update and render loop.
// Implemented in later prompts.
export class GameLoop {
  constructor({ update = () => {}, render = () => {} } = {}) {
    this.update = update;
    this.render = render;
  }

  start() {}

  stop() {}
}
