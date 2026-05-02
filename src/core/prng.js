// Seeded pseudo-random number generator for deterministic wave generation.
// Implemented in later prompts.
export class PRNG {
  constructor(seed = 1) {
    this.seed = seed;
  }

  next() {
    return 0;
  }
}
