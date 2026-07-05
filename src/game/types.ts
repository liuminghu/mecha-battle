export type MechaState =
  | 'idle'
  | 'walk'
  | 'jump'
  | 'attack'
  | 'defend'
  | 'hurt'
  | 'dead';

export type GameState = 'menu' | 'playing' | 'gameover';

export type PlayerNumber = 1 | 2;

export interface MechaConfig {
  maxHp: number;
  moveSpeed: number;
  jumpForce: number;
  attackDamage: number;
  attackCooldown: number;
  defendDamageReduction: number;
  width: number;
  height: number;
  attackRange: number;
}

export interface MechaData {
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  hp: number;
  maxHp: number;
  facing: 1 | -1;
  state: MechaState;
  stateTimer: number;
  attackCooldownTimer: number;
  isDefending: boolean;
  animFrame: number;
  animTimer: number;
  player: PlayerNumber;
  onGround: boolean;
  hurtFlashTimer: number;
  attackHitFrame: number;
  hasHit: boolean;
}

export interface FloatingText {
  x: number;
  y: number;
  text: string;
  color: string;
  timer: number;
  maxTimer: number;
  vy: number;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
}

export interface GameConfig {
  canvasWidth: number;
  canvasHeight: number;
  groundY: number;
  gravity: number;
  leftBoundary: number;
  rightBoundary: number;
}

export const DEFAULT_MECHA_CONFIG: MechaConfig = {
  maxHp: 100,
  moveSpeed: 3,
  jumpForce: 12,
  attackDamage: 10,
  attackCooldown: 0.5,
  defendDamageReduction: 0.7,
  width: 48,
  height: 72,
  attackRange: 40,
};

export const DEFAULT_GAME_CONFIG: GameConfig = {
  canvasWidth: 800,
  canvasHeight: 500,
  groundY: 420,
  gravity: 0.6,
  leftBoundary: 50,
  rightBoundary: 750,
};

export const PLAYER1_COLORS = {
  primary: '#ff6b35',
  secondary: '#ffbe0b',
  dark: '#9d4edd',
  light: '#ffd6a5',
  eye: '#00f5d4',
};

export const PLAYER2_COLORS = {
  primary: '#3a86ff',
  secondary: '#00f5d4',
  dark: '#3a0ca3',
  light: '#a0c4ff',
  eye: '#ff006e',
};
