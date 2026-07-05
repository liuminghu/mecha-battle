import { Mecha } from './mecha';
import { InputManager } from './input';
import {
  GameConfig,
  DEFAULT_GAME_CONFIG,
  GameState,
  FloatingText,
  Particle,
  PlayerNumber,
} from './types';
import { drawBackground } from './sprites';

export class Game {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private config: GameConfig;
  private input: InputManager;

  public mecha1: Mecha;
  public mecha2: Mecha;
  public state: GameState = 'menu';
  public winner: PlayerNumber | null = null;

  private floatingTexts: FloatingText[] = [];
  private particles: Particle[] = [];

  private animFrameId: number | null = null;
  private lastTime: number = 0;
  private accumulator: number = 0;
  private readonly fixedDt: number = 1 / 60;

  private onStateChange?: (state: GameState, winner?: PlayerNumber) => void;
  private onHpChange?: (p1Hp: number, p2Hp: number, p1Max: number, p2Max: number) => void;

  private touchInput1 = {
    left: false,
    right: false,
    up: false,
    attack: false,
    defend: false,
  };
  private touchInput2 = {
    left: false,
    right: false,
    up: false,
    attack: false,
    defend: false,
  };
  private touchPressed1: { attack: boolean; up: boolean } = { attack: false, up: false };
  private touchPressed2: { attack: boolean; up: boolean } = { attack: false, up: false };

  constructor(
    canvas: HTMLCanvasElement,
    config?: Partial<GameConfig>,
    callbacks?: {
      onStateChange?: (state: GameState, winner?: PlayerNumber) => void;
      onHpChange?: (p1Hp: number, p2Hp: number, p1Max: number, p2Max: number) => void;
    }
  ) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Could not get 2d context');
    this.ctx = ctx;

    this.config = { ...DEFAULT_GAME_CONFIG, ...config };
    this.input = new InputManager();

    canvas.width = this.config.canvasWidth;
    canvas.height = this.config.canvasHeight;

    this.ctx.imageSmoothingEnabled = false;

    this.mecha1 = new Mecha(
      1,
      this.config.leftBoundary + 50,
      this.config.groundY - 72,
      this.config
    );
    this.mecha2 = new Mecha(
      2,
      this.config.rightBoundary - 50 - 48,
      this.config.groundY - 72,
      this.config
    );

    this.onStateChange = callbacks?.onStateChange;
    this.onHpChange = callbacks?.onHpChange;
  }

  start() {
    this.input.attach();
    this.reset();
    this.state = 'playing';
    this.winner = null;
    this.onStateChange?.('playing');
    this.lastTime = performance.now();
    this.loop();
  }

  stop() {
    if (this.animFrameId !== null) {
      cancelAnimationFrame(this.animFrameId);
      this.animFrameId = null;
    }
    this.input.detach();
  }

  reset() {
    this.mecha1.reset(
      this.config.leftBoundary + 50,
      this.config.groundY - 72
    );
    this.mecha2.reset(
      this.config.rightBoundary - 50 - 48,
      this.config.groundY - 72
    );
    this.floatingTexts = [];
    this.particles = [];
    this.winner = null;
    this.input.reset();
    this.onHpChange?.(
      this.mecha1.data.hp,
      this.mecha2.data.hp,
      this.mecha1.data.maxHp,
      this.mecha2.data.maxHp
    );
  }

  restart() {
    this.reset();
    this.state = 'playing';
    this.onStateChange?.('playing');
  }

  setTouchInput(
    player: 1 | 2,
    input: { left: boolean; right: boolean; up: boolean; attack: boolean; defend: boolean }
  ) {
    if (player === 1) {
      this.touchInput1 = { ...input };
    } else {
      this.touchInput2 = { ...input };
    }
  }

  pressTouchAction(player: 1 | 2, action: 'attack' | 'up') {
    if (player === 1) {
      this.touchPressed1[action] = true;
    } else {
      this.touchPressed2[action] = true;
    }
  }

  private loop = () => {
    const now = performance.now();
    let deltaTime = (now - this.lastTime) / 1000;
    this.lastTime = now;

    if (deltaTime > 0.25) deltaTime = 0.25;

    this.accumulator += deltaTime;

    while (this.accumulator >= this.fixedDt) {
      this.update(this.fixedDt);
      this.accumulator -= this.fixedDt;
    }

    this.render();
    this.animFrameId = requestAnimationFrame(this.loop);
  };

  private update(dt: number) {
    if (this.state !== 'playing') return;

    const key1 = this.input.player1;
    const t1 = this.touchInput1;
    const p1Input = {
      left: key1.left || t1.left,
      right: key1.right || t1.right,
      up: key1.up || t1.up,
      attack: key1.attack || t1.attack,
      defend: key1.defend || t1.defend,
      attackPressed: this.input.consumePressed(1, 'attack') || this.touchPressed1.attack,
      upPressed: this.input.consumePressed(1, 'up') || this.touchPressed1.up,
    };
    this.touchPressed1.attack = false;
    this.touchPressed1.up = false;

    const key2 = this.input.player2;
    const t2 = this.touchInput2;
    const p2Input = {
      left: key2.left || t2.left,
      right: key2.right || t2.right,
      up: key2.up || t2.up,
      attack: key2.attack || t2.attack,
      defend: key2.defend || t2.defend,
      attackPressed: this.input.consumePressed(2, 'attack') || this.touchPressed2.attack,
      upPressed: this.input.consumePressed(2, 'up') || this.touchPressed2.up,
    };
    this.touchPressed2.attack = false;
    this.touchPressed2.up = false;

    this.mecha1.update(dt, p1Input, this.mecha2, this.floatingTexts, this.particles);
    this.mecha2.update(dt, p2Input, this.mecha1, this.floatingTexts, this.particles);

    this.resolveBodyCollision();

    this.updateFloatingTexts(dt);
    this.updateParticles(dt);

    this.onHpChange?.(
      this.mecha1.data.hp,
      this.mecha2.data.hp,
      this.mecha1.data.maxHp,
      this.mecha2.data.maxHp
    );

    if (this.mecha1.data.hp <= 0 || this.mecha2.data.hp <= 0) {
      this.state = 'gameover';
      this.winner = this.mecha1.data.hp > 0 ? 1 : 2;
      this.onStateChange?.('gameover', this.winner);
    }
  }

  private resolveBodyCollision() {
    const a = this.mecha1.data;
    const b = this.mecha2.data;

    if (
      a.x < b.x + b.width &&
      a.x + a.width > b.x &&
      a.y < b.y + b.height &&
      a.y + a.height > b.y
    ) {
      const overlapLeft = a.x + a.width - b.x;
      const overlapRight = b.x + b.width - a.x;
      const minOverlap = Math.min(overlapLeft, overlapRight);

      if (overlapLeft < overlapRight) {
        a.x -= minOverlap / 2;
        b.x += minOverlap / 2;
      } else {
        a.x += minOverlap / 2;
        b.x -= minOverlap / 2;
      }

      a.x = Math.max(this.config.leftBoundary, a.x);
      b.x = Math.max(this.config.leftBoundary, b.x);
      a.x = Math.min(this.config.rightBoundary - a.width, a.x);
      b.x = Math.min(this.config.rightBoundary - b.width, b.x);
    }
  }

  private updateFloatingTexts(dt: number) {
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const t = this.floatingTexts[i];
      t.timer -= dt;
      t.y += t.vy;
      if (t.timer <= 0) {
        this.floatingTexts.splice(i, 1);
      }
    }
  }

  private updateParticles(dt: number) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.3;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
      }
    }
  }

  private render() {
    const ctx = this.ctx;
    const { canvasWidth, canvasHeight, groundY } = this.config;

    drawBackground(ctx, canvasWidth, canvasHeight, groundY);

    this.mecha1.draw(ctx);
    this.mecha2.draw(ctx);

    this.drawParticles(ctx);
    this.drawFloatingTexts(ctx);
  }

  private drawFloatingTexts(ctx: CanvasRenderingContext2D) {
    ctx.textAlign = 'center';
    ctx.font = 'bold 16px "Courier New", monospace';

    for (const t of this.floatingTexts) {
      const alpha = t.timer / t.maxTimer;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = '#000';
      ctx.fillText(t.text, t.x + 2, t.y + 2);
      ctx.fillStyle = t.color;
      ctx.fillText(t.text, t.x, t.y);
    }
    ctx.globalAlpha = 1;
  }

  private drawParticles(ctx: CanvasRenderingContext2D) {
    for (const p of this.particles) {
      const alpha = p.life / p.maxLife;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.fillRect(Math.floor(p.x), Math.floor(p.y), p.size, p.size);
    }
    ctx.globalAlpha = 1;
  }

  drawMenu() {
    const ctx = this.ctx;
    const { canvasWidth, canvasHeight, groundY } = this.config;

    drawBackground(ctx, canvasWidth, canvasHeight, groundY);

    this.mecha1.draw(ctx);
    this.mecha2.draw(ctx);
  }
}
