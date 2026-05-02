export const CANVAS_W = 960;
export const CANVAS_H = 720;
export const TAU = Math.PI * 2;
export const HALF_PI = Math.PI / 2;
export const BG_COLOR = '#06080d';
export const FG_COLOR = '#e8eef7';
export const ACCENT_COLOR = '#ffcc55';
export const ALERT_COLOR = '#ff4d6d';
export const COMBO_COLOR = '#7cf2c0';

export const SHIP_RADIUS = 12;
export const SHIP_TURN_SPEED = 4.0;
export const SHIP_THRUST = 220;
export const SHIP_DRAG = 0.998;
export const SHIP_MAX_SPEED = 360;
export const SHIP_RESPAWN_INVULN = 2.5;
export const SHIP_LIVES_START = 3;

export const BULLET_SPEED = 600;
export const BULLET_LIFETIME = 0.9;
export const BULLET_RADIUS = 2.0;
export const FIRE_COOLDOWN_BASE = 0.18;
export const FIRE_COOLDOWN_RAPID = 0.06;

export const ASTEROID_SIZES = ['large', 'medium', 'small'];
export const ASTEROID_RADIUS = { large: 40, medium: 22, small: 12 };
export const ASTEROID_SCORE = { large: 20, medium: 50, small: 100 };
export const ASTEROID_SPEED_MIN = 30;
export const ASTEROID_SPEED_MAX = 90;
export const ASTEROID_WAVE_SCALE = 1.08;
export const ASTEROID_SHAPE_POINTS_MIN = 8;
export const ASTEROID_SHAPE_POINTS_MAX = 12;
export const ASTEROID_SHAPE_RADIUS_MIN = 0.8;
export const ASTEROID_SHAPE_RADIUS_MAX = 1.2;
export const ASTEROID_ROTATION_SPEED_MAX = 1;
export const ASTEROID_ROTATION_SPEED_RANGE = ASTEROID_ROTATION_SPEED_MAX * 2;
export const ASTEROID_SPLIT_CHILDREN = 2;
export const ASTEROID_SPLIT_PARENT_SPEED_FLOOR = 1;
export const ASTEROID_SPLIT_SPEED_MIN = 1.1;
export const ASTEROID_SPLIT_SPEED_MAX = 1.6;

export const WAVE_START_LARGE = 4;
export const WAVE_LARGE_GROWTH = 1;

export const COMBO_WINDOW = 2.5;
export const COMBO_MAX = 10;

export const POWERUP_DROP_CHANCE = 0.10;
export const POWERUP_LIFETIME = 8.0;
export const POWERUP_DURATION = 10.0;
export const POWERUPS = ['triple', 'rapid', 'shield', 'slow'];

export const PARTICLE_LIFETIME = 0.6;
export const PARTICLE_SPEED_MIN = 60;
export const PARTICLE_SPEED_MAX = 220;

export const SHAKE_DEFAULT = 6;
export const SHAKE_DECAY = 4.0;

export const LOOP_STEP = 1 / 60;
export const LOOP_ACCUMULATOR_MAX = 0.25;

export const KEYBOARD_DRAG_FPS_BASELINE = 60;
export const EDGE_SPAWN_SIDE_COUNT = 4;
export const VECTOR_LINE_WIDTH = 2;

export const SHIP_NOSE_RADIUS_SCALE = 1.4;
export const SHIP_TAIL_RADIUS_SCALE = 1;
export const SHIP_TAIL_INSET_SCALE = 0.65;
export const SHIP_WING_RADIUS_SCALE = 0.85;
export const SHIP_INVULN_BLINK_INTERVAL = 0.1;
export const SHIP_INVULN_ALPHA_ON = 0.5;
export const SHIP_INVULN_ALPHA_OFF = 0.2;
export const SHIP_FLAME_FLICKER_MIN = 0.7;
export const SHIP_FLAME_FLICKER_MAX = 1.3;
export const SHIP_FLAME_ALPHA = 0.85;
export const SHIP_FLAME_BASE_SCALE = 0.75;
export const SHIP_FLAME_LENGTH_SCALE = 1.45;
export const SHIP_FLAME_FLICKER_LENGTH_SCALE = 0.45;
export const SHIP_FLAME_WIDTH_SCALE = 0.42;
