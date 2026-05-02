# AGENTS.md — Asteroid Field Pilot

Codex reads this file on every task. Treat it as the single source of truth
for this project. If a task prompt conflicts with this file, this file wins
unless the prompt explicitly says "override AGENTS.md".

## Project

- Name: asteroid-field-pilot
- Owner: SodaPopinzki (GitHub)
- Type: single-player 2D arcade twitch shooter, browser-based
- Repo: github.com/SodaPopinzki/asteroid-field-pilot
- Live URL: asteroid-field-pilot.pages.dev (Cloudflare Pages, auto-deploys main)
- Inspiration: Asteroids (Atari, 1979), modernized with juice

## Hard stack constraints — DO NOT add dependencies

- Build tool: Vite (latest stable)
- Language: Vanilla JavaScript, ES modules. NO TypeScript.
- Rendering: HTML5 Canvas 2D context only. NO WebGL, NO PixiJS, NO Phaser.
- Physics: Hand-written. Newtonian integration + circle-circle overlap. NO
  matter.js, planck.js, or any physics library.
- UI: Plain HTML + plain CSS. NO Tailwind, NO React, NO UI framework.
- Audio: Web Audio API directly. Oscillator-generated SFX only. NO audio files.
- Total dependencies allowed in package.json: vite (devDependency only).
  Zero runtime dependencies. The shipped game must be a static bundle.

If a future task seems to need a new dependency, STOP and ask before adding it.

## Asset rules — NO external assets

- All visuals are drawn at runtime with Canvas2D primitives: lines, polygons,
  circles, gradients. No image files, no SVG files, no fonts beyond system
  monospace.
- All audio is Web Audio API oscillators + envelopes. No mp3/wav/ogg files.
- All "fonts" use canvas ctx.font with system stacks like
  "16px ui-monospace, 'SF Mono', Menlo, monospace".

## File structure (lock this in)

```
asteroid-field-pilot/
├── AGENTS.md
├── README.md
├── package.json
├── vite.config.js
├── index.html
├── public/
│   └── favicon.svg          # tiny inline-style triangle
└── src/
    ├── main.js              # boot: canvas, game loop, top-level state
    ├── style.css            # body + canvas styling, end-screen overlay
    ├── config.js            # ALL tunable constants live here
    ├── core/
    │   ├── gameLoop.js      # fixed-timestep update + render
    │   ├── state.js         # global game state machine (TITLE/PLAY/OVER)
    │   ├── input.js         # keyboard input
    │   └── prng.js          # seeded random for wave generation
    ├── entities/
    │   ├── ship.js          # player ship: position, velocity, rotation, fire
    │   ├── asteroid.js      # asteroid: size tiers, jagged polygon shape, drift
    │   ├── bullet.js        # bullet: velocity, lifetime
    │   ├── particle.js      # debris/spark particle
    │   └── powerup.js       # power-up pickup
    ├── systems/
    │   ├── physics.js       # wraparound, integration, circle overlap
    │   ├── collision.js     # ship-vs-asteroid, bullet-vs-asteroid, ship-vs-powerup
    │   ├── waves.js         # wave spawning + difficulty scaling
    │   ├── multiplier.js    # combo timer + multiplier state
    │   ├── audio.js         # Web Audio synth SFX
    │   └── shake.js         # screen-shake controller
    └── render/
        ├── ship.js          # draw ship (triangle + thrust flame + shield aura)
        ├── asteroid.js      # draw asteroid (jagged polygon)
        ├── bullet.js        # draw bullet (line + glow)
        ├── particle.js      # draw particles
        ├── hud.js           # draw HUD (lives, score, mult, wave)
        └── screens.js       # draw title screen, game-over screen
```

When creating new files, place them in this structure. Do not create files
outside src/, public/, or the root.

## Coding conventions

- ES modules. Always use import/export, never require.
- File names: camelCase for JS modules.
- One concept per file when possible. Keep files small and focused.
- No global variables on window except for debugging
  (gate with import.meta.env.DEV).
- Magic numbers: pull into config.js with a named export.
- All game state is owned by core/state.js. Entities update themselves and
  expose data; systems orchestrate; renderers are pure functions of state.
- Fixed timestep for game logic (60 Hz). Render at display refresh.

## Game-design constants (the source of truth — pull from config.js)

These live in src/config.js as named exports. Pull from there everywhere.
Do NOT hardcode any of these values in entity or system files.

- CANVAS_W = 960
- CANVAS_H = 720
- BG_COLOR = '#06080d'
- FG_COLOR = '#e8eef7'
- ACCENT_COLOR = '#ffcc55'   // power-ups, glow
- ALERT_COLOR = '#ff4d6d'    // damage flash, danger pulses
- COMBO_COLOR = '#7cf2c0'    // multiplier text glow

- SHIP_RADIUS = 12
- SHIP_TURN_SPEED = 4.0      // rad/sec
- SHIP_THRUST = 220           // px/sec^2
- SHIP_DRAG = 0.998           // velocity multiplier per frame at 60 Hz
- SHIP_MAX_SPEED = 360        // px/sec
- SHIP_RESPAWN_INVULN = 2.5   // seconds
- SHIP_LIVES_START = 3

- BULLET_SPEED = 600          // px/sec, plus ship velocity
- BULLET_LIFETIME = 0.9       // seconds
- BULLET_RADIUS = 2.0
- FIRE_COOLDOWN_BASE = 0.18   // seconds between shots
- FIRE_COOLDOWN_RAPID = 0.06  // rapid-fire power-up

- ASTEROID_SIZES = ['large', 'medium', 'small']
- ASTEROID_RADIUS = { large: 40, medium: 22, small: 12 }
- ASTEROID_SCORE = { large: 20, medium: 50, small: 100 }
- ASTEROID_SPEED_MIN = 30     // px/sec, scales with wave
- ASTEROID_SPEED_MAX = 90     // px/sec, scales with wave
- ASTEROID_WAVE_SCALE = 1.08  // speed *= scale per wave

- WAVE_START_LARGE = 4        // wave 1 has 4 large asteroids
- WAVE_LARGE_GROWTH = 1       // +1 large per wave

- COMBO_WINDOW = 2.5          // seconds since last hit before combo resets
- COMBO_MAX = 10              // multiplier cap

- POWERUP_DROP_CHANCE = 0.10  // medium/small asteroids drop power-ups
- POWERUP_LIFETIME = 8.0      // seconds on screen before despawn
- POWERUP_DURATION = 10.0     // seconds active when picked up
- POWERUPS = ['triple', 'rapid', 'shield', 'slow']

- PARTICLE_LIFETIME = 0.6     // seconds
- PARTICLE_SPEED_MIN = 60
- PARTICLE_SPEED_MAX = 220

- SHAKE_DEFAULT = 6           // px max offset
- SHAKE_DECAY = 4.0           // per second

## Game feel — REQUIRED juice

These aren't optional. They're what separates this from a tech demo.

- Screen shake on: ship-asteroid collision (heavy), large asteroid
  destruction (medium), small asteroid pop (tiny).
- Particle bursts on every asteroid destruction, scaled by size.
- Ship thrust flame: animated triangle tail, flickers, fades when not thrusting.
- Bullet glow: line + additive glow circle.
- Combo text pulses on the HUD when multiplier increments.
- Brief slow-mo (timeScale 0.4 for 0.2 sec) when ship dies.
- Damage flash: full-screen red overlay, 0.18 alpha, fades over 0.25 sec on hit.
- High-score callout: pulsing yellow text on the game-over screen if a new
  high score is achieved.

## Git workflow — every prompt does this autonomously

1. `git checkout main && git pull --ff-only origin main`
2. `git checkout -b codex/<short-feature-name>`
3. Do the work. Verify in the in-app browser. Take a screenshot.
4. `git add -A && git commit -m "<conventional message>"`
5. `git push -u origin codex/<short-feature-name>`
6. `gh pr create --base main --head codex/<branch> --title "<title>"
   --body "<body with file list, summary, and screenshot description>"`
7. After opening a PR, continue only when the user explicitly asks for the
   next git action.

Branch naming examples used in this project:
- codex/prompt-1-scaffold
- codex/prompt-2-ship-and-asteroids
- codex/prompt-3-combat-and-waves
- codex/prompt-4-juice-and-polish

If gh is not authenticated in the sandbox, push the branch and print the
exact PR-creation URL:
https://github.com/SodaPopinzki/asteroid-field-pilot/compare/main...codex/<branch>?expand=1

## In-app browser verification (use this every prompt)

After saving files but before committing, ALWAYS:
1. Confirm npm run dev is running (or start it).
2. Open http://localhost:5173 in the in-app browser.
3. Take a screenshot.
4. Compare the visible state to the prompt's success criteria.
5. If anything is off, fix it before committing.
6. Include the screenshot description in the PR body.

## Quality gates (run before every commit)

1. `npm run build` must succeed with zero errors.
2. `npm run dev` must boot and the page must render without console errors.
3. The in-app browser screenshot must match the prompt's success criteria.
4. No new files outside the structure above.
5. No new dependencies in package.json.

If any gate fails, fix it before committing. Do not commit broken code.

## Performance budget

- 60 FPS on a mid-range laptop.
- < 800 active particles at any moment (waves heavy in mid-game).
- Total bundle size < 80 KB gzipped.

## Things to NEVER do

- Add a runtime dependency. Vite is the only package allowed.
- Use document.write, eval, or innerHTML with untrusted input.
- Commit node_modules, dist/, .env, or any *.log file.
- Hardcode the live URL anywhere except README.md.
- Touch files outside the repo.
- Skip the in-app browser verification step.

## Things to ALWAYS do

- Update AGENTS.md if a prompt explicitly changes scope or constants.
- Verify in the in-app browser before committing.
- Include a screenshot description in every PR body.
- Open a PR, then wait for explicit user direction before any follow-up git
  action.
