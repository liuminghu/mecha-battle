export interface InputState {
  left: boolean;
  right: boolean;
  up: boolean;
  down: boolean;
  attack: boolean;
  defend: boolean;
  attackPressed?: boolean;
  upPressed?: boolean;
}

export class InputManager {
  private player1Keys: Record<string, keyof InputState> = {
    KeyA: 'left',
    KeyD: 'right',
    KeyW: 'up',
    KeyS: 'down',
    KeyJ: 'attack',
    KeyK: 'defend',
  };

  private player2Keys: Record<string, keyof InputState> = {
    ArrowLeft: 'left',
    ArrowRight: 'right',
    ArrowUp: 'up',
    ArrowDown: 'down',
    Digit1: 'attack',
    Digit2: 'defend',
  };

  public player1: InputState = {
    left: false,
    right: false,
    up: false,
    down: false,
    attack: false,
    defend: false,
  };

  public player2: InputState = {
    left: false,
    right: false,
    up: false,
    down: false,
    attack: false,
    defend: false,
  };

  private player1Pressed: Record<string, boolean> = {};
  private player2Pressed: Record<string, boolean> = {};

  private boundHandleKeyDown: (e: KeyboardEvent) => void;
  private boundHandleKeyUp: (e: KeyboardEvent) => void;

  constructor() {
    this.boundHandleKeyDown = this.handleKeyDown.bind(this);
    this.boundHandleKeyUp = this.handleKeyUp.bind(this);
  }

  attach() {
    window.addEventListener('keydown', this.boundHandleKeyDown);
    window.addEventListener('keyup', this.boundHandleKeyUp);
  }

  detach() {
    window.removeEventListener('keydown', this.boundHandleKeyDown);
    window.removeEventListener('keyup', this.boundHandleKeyUp);
  }

  private handleKeyDown(e: KeyboardEvent) {
    const code = e.code;

    if (this.player1Keys[code]) {
      e.preventDefault();
      const action = this.player1Keys[code];
      if (!this.player1Pressed[code]) {
        this.player1Pressed[code] = true;
        if (action === 'attack') {
          this.player1.attackPressed = true;
        } else if (action === 'up') {
          this.player1.upPressed = true;
        }
      }
      this.player1[action] = true;
    }

    if (this.player2Keys[code]) {
      e.preventDefault();
      const action = this.player2Keys[code];
      if (!this.player2Pressed[code]) {
        this.player2Pressed[code] = true;
        if (action === 'attack') {
          this.player2.attackPressed = true;
        } else if (action === 'up') {
          this.player2.upPressed = true;
        }
      }
      this.player2[action] = true;
    }
  }

  private handleKeyUp(e: KeyboardEvent) {
    const code = e.code;

    if (this.player1Keys[code]) {
      e.preventDefault();
      const action = this.player1Keys[code];
      this.player1[action] = false;
      this.player1Pressed[code] = false;
    }

    if (this.player2Keys[code]) {
      e.preventDefault();
      const action = this.player2Keys[code];
      this.player2[action] = false;
      this.player2Pressed[code] = false;
    }
  }

  consumePressed(player: 1 | 2, action: 'attack' | 'up'): boolean {
    const p = player === 1 ? this.player1 : this.player2;
    const key = action === 'attack' ? 'attackPressed' : 'upPressed';
    const val = p[key];
    if (val) {
      p[key] = false;
      return true;
    }
    return false;
  }

  reset() {
    this.player1 = {
      left: false,
      right: false,
      up: false,
      down: false,
      attack: false,
      defend: false,
    };
    this.player2 = {
      left: false,
      right: false,
      up: false,
      down: false,
      attack: false,
      defend: false,
    };
    this.player1Pressed = {};
    this.player2Pressed = {};
  }
}
