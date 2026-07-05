import {
  MechaData,
  MechaState,
  MechaConfig,
  DEFAULT_MECHA_CONFIG,
  GameConfig,
  FloatingText,
  Particle,
  PlayerNumber,
} from './types';
import {
  MECHA_SPRITES_P1,
  MECHA_SPRITES_P2,
  getPalette,
  drawPixelSprite,
  SPRITE_SCALE,
} from './sprites';

export class Mecha {
  public data: MechaData;
  private config: MechaConfig;
  private gameConfig: GameConfig;

  constructor(
    player: PlayerNumber,
    x: number,
    y: number,
    gameConfig: GameConfig,
    config?: Partial<MechaConfig>
  ) {
    this.config = { ...DEFAULT_MECHA_CONFIG, ...config };
    this.gameConfig = gameConfig;
    this.data = {
      x,
      y,
      vx: 0,
      vy: 0,
      width: this.config.width,
      height: this.config.height,
      hp: this.config.maxHp,
      maxHp: this.config.maxHp,
      facing: player === 1 ? 1 : -1,
      state: 'idle',
      stateTimer: 0,
      attackCooldownTimer: 0,
      isDefending: false,
      animFrame: 0,
      animTimer: 0,
      player,
      onGround: true,
      hurtFlashTimer: 0,
      attackHitFrame: 1,
      hasHit: false,
    };
  }

  update(
    dt: number,
    input: {
      left: boolean;
      right: boolean;
      up: boolean;
      attack: boolean;
      defend: boolean;
      attackPressed: boolean;
      upPressed: boolean;
    },
    opponent: Mecha,
    floatingTexts: FloatingText[],
    particles: Particle[]
  ) {
    const d = this.data;

    if (d.attackCooldownTimer > 0) {
      d.attackCooldownTimer -= dt;
    }

    if (d.hurtFlashTimer > 0) {
      d.hurtFlashTimer -= dt;
    }

    if (d.state === 'dead') {
      this.updateAnimation(dt);
      return;
    }

    if (d.state === 'hurt') {
      d.stateTimer -= dt;
      if (d.stateTimer <= 0) {
        d.state = 'idle';
      }
      this.applyPhysics(dt);
      this.updateAnimation(dt);
      return;
    }

    if (d.state === 'attack') {
      d.stateTimer -= dt;

      const attackFrames = this.getSpriteSet().attack;
      const frameDuration = 0.08;
      const currentFrame = Math.floor(d.stateTimer / frameDuration);
      d.animFrame = Math.max(0, attackFrames.length - 1 - currentFrame);

      if (
        !d.hasHit &&
        d.animFrame >= d.attackHitFrame &&
        d.animFrame <= d.attackHitFrame + 1
      ) {
        if (this.checkAttackHit(opponent)) {
          d.hasHit = true;
          this.dealDamage(opponent, floatingTexts, particles);
        }
      }

      if (d.stateTimer <= 0) {
        d.state = 'idle';
        d.hasHit = false;
      }
      this.applyPhysics(dt);
      return;
    }

    d.isDefending = false;
    if (input.defend && d.onGround) {
      d.state = 'defend';
      d.isDefending = true;
      d.vx = 0;
      this.applyPhysics(dt);
      this.updateAnimation(dt);
      this.updateFacing(opponent);
      return;
    }

    if (input.attackPressed && d.attackCooldownTimer <= 0 && d.onGround) {
      d.state = 'attack';
      d.stateTimer = 0.24;
      d.attackCooldownTimer = this.config.attackCooldown;
      d.animFrame = 0;
      d.hasHit = false;
      d.vx = 0;
      this.updateFacing(opponent);
      return;
    }

    if (input.upPressed && d.onGround) {
      d.vy = -this.config.jumpForce;
      d.onGround = false;
      d.state = 'jump';
    }

    let moving = false;
    if (input.left) {
      d.vx = -this.config.moveSpeed;
      moving = true;
    } else if (input.right) {
      d.vx = this.config.moveSpeed;
      moving = true;
    } else {
      d.vx = 0;
    }

    if (d.onGround) {
      if (moving) {
        d.state = 'walk';
      } else {
        d.state = 'idle';
      }
    } else {
      d.state = 'jump';
    }

    if (moving && d.onGround) {
      this.updateFacing(opponent);
    }

    this.applyPhysics(dt);
    this.updateAnimation(dt);
  }

  private updateFacing(opponent: Mecha) {
    if (this.data.x < opponent.data.x) {
      this.data.facing = 1;
    } else {
      this.data.facing = -1;
    }
  }

  private applyPhysics(dt: number) {
    const d = this.data;
    const gc = this.gameConfig;

    d.vy += gc.gravity;

    d.x += d.vx;
    d.y += d.vy;

    const groundY = gc.groundY - d.height;
    if (d.y >= groundY) {
      d.y = groundY;
      d.vy = 0;
      d.onGround = true;
    }

    if (d.x < gc.leftBoundary) {
      d.x = gc.leftBoundary;
    }
    if (d.x + d.width > gc.rightBoundary) {
      d.x = gc.rightBoundary - d.width;
    }
  }

  private updateAnimation(dt: number) {
    const d = this.data;
    const spriteSet = this.getSpriteSet();
    const frames = spriteSet[d.state];

    if (!frames || frames.length <= 1) {
      d.animFrame = 0;
      return;
    }

    d.animTimer += dt;
    const frameDuration = d.state === 'walk' ? 0.12 : 0.15;

    if (d.animTimer >= frameDuration) {
      d.animTimer = 0;
      d.animFrame = (d.animFrame + 1) % frames.length;
    }
  }

  private getSpriteSet() {
    return this.data.player === 1 ? MECHA_SPRITES_P1 : MECHA_SPRITES_P2;
  }

  private checkAttackHit(opponent: Mecha): boolean {
    const d = this.data;
    const o = opponent.data;

    const attackX = d.facing === 1 ? d.x + d.width : d.x - this.config.attackRange;
    const attackY = d.y + d.height * 0.2;
    const attackW = this.config.attackRange;
    const attackH = d.height * 0.6;

    return (
      attackX < o.x + o.width &&
      attackX + attackW > o.x &&
      attackY < o.y + o.height &&
      attackY + attackH > o.y
    );
  }

  private dealDamage(
    opponent: Mecha,
    floatingTexts: FloatingText[],
    particles: Particle[]
  ) {
    const o = opponent.data;
    let damage = this.config.attackDamage;

    if (o.isDefending) {
      damage = Math.floor(damage * (1 - this.config.defendDamageReduction));
      floatingTexts.push({
        x: o.x + o.width / 2,
        y: o.y - 10,
        text: 'BLOCK!',
        color: '#00f5d4',
        timer: 0.8,
        maxTimer: 0.8,
        vy: -1.5,
      });
    } else {
      floatingTexts.push({
        x: o.x + o.width / 2,
        y: o.y - 10,
        text: `-${damage}`,
        color: '#ff006e',
        timer: 1,
        maxTimer: 1,
        vy: -2,
      });
    }

    o.hp = Math.max(0, o.hp - damage);
    o.hurtFlashTimer = 0.2;

    if (!o.isDefending) {
      o.state = 'hurt';
      o.stateTimer = 0.3;
      o.vx = this.data.facing * 4;
      o.vy = -3;
      o.onGround = false;
    }

    for (let i = 0; i < 8; i++) {
      particles.push({
        x: o.x + o.width / 2,
        y: o.y + o.height / 2,
        vx: (Math.random() - 0.5) * 8,
        vy: (Math.random() - 0.5) * 8 - 2,
        size: Math.random() > 0.5 ? 4 : 2,
        color: o.isDefending ? '#00f5d4' : '#ff006e',
        life: 0.5,
        maxLife: 0.5,
      });
    }

    if (o.hp <= 0) {
      o.state = 'dead';
      o.hp = 0;
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    const d = this.data;
    const spriteSet = this.getSpriteSet();
    const frames = spriteSet[d.state];

    if (!frames || frames.length === 0) return;

    const frame = frames[Math.min(d.animFrame, frames.length - 1)];
    const palette = getPalette(d.player);

    const spriteWidth = frame[0].length * SPRITE_SCALE;
    const spriteHeight = frame.length * SPRITE_SCALE;
    const drawX = d.x + (d.width - spriteWidth) / 2;
    const drawY = d.y + (d.height - spriteHeight);

    if (d.hurtFlashTimer > 0 && Math.floor(d.hurtFlashTimer * 20) % 2 === 0) {
      ctx.globalCompositeOperation = 'source-over';
      drawPixelSprite(ctx, frame, drawX, drawY, palette, SPRITE_SCALE, d.facing === -1);
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
      ctx.fillRect(drawX, drawY, spriteWidth, spriteHeight);
      ctx.globalCompositeOperation = 'source-over';
    } else {
      drawPixelSprite(ctx, frame, drawX, drawY, palette, SPRITE_SCALE, d.facing === -1);
    }

    if (d.isDefending) {
      ctx.strokeStyle = '#00f5d4';
      ctx.lineWidth = 2;
      ctx.globalAlpha = 0.5 + Math.sin(Date.now() / 100) * 0.3;
      const shieldX = d.facing === 1 ? d.x + d.width - 5 : d.x - 5;
      ctx.beginPath();
      ctx.arc(shieldX, d.y + d.height / 2, d.height * 0.45, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
  }

  reset(x: number, y: number) {
    this.data.x = x;
    this.data.y = y;
    this.data.vx = 0;
    this.data.vy = 0;
    this.data.hp = this.config.maxHp;
    this.data.state = 'idle';
    this.data.stateTimer = 0;
    this.data.attackCooldownTimer = 0;
    this.data.isDefending = false;
    this.data.animFrame = 0;
    this.data.animTimer = 0;
    this.data.facing = this.data.player === 1 ? 1 : -1;
    this.data.onGround = true;
    this.data.hurtFlashTimer = 0;
    this.data.hasHit = false;
  }
}
