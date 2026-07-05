import { useEffect, useRef, useState, forwardRef, useImperativeHandle } from 'react';
import { Game } from '@/game/game';
import { GameState, PlayerNumber, DEFAULT_GAME_CONFIG } from '@/game/types';

interface GameCanvasProps {
  gameState: GameState;
  onStateChange: (state: GameState, winner?: PlayerNumber) => void;
  onHpChange: (p1Hp: number, p2Hp: number, p1Max: number, p2Max: number) => void;
  scale?: number;
}

export interface GameCanvasRef {
  setTouchInput: (
    player: 1 | 2,
    input: { left: boolean; right: boolean; up: boolean; attack: boolean; defend: boolean }
  ) => void;
  pressTouchAction: (player: 1 | 2, action: 'attack' | 'up') => void;
}

export const GameCanvas = forwardRef<GameCanvasRef, GameCanvasProps>(
  function GameCanvas({ gameState, onStateChange, onHpChange, scale = 1 }, ref) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const gameRef = useRef<Game | null>(null);
    const [isReady, setIsReady] = useState(false);

    useImperativeHandle(
      ref,
      () => ({
        setTouchInput: (player, input) => {
          gameRef.current?.setTouchInput(player, input);
        },
        pressTouchAction: (player, action) => {
          gameRef.current?.pressTouchAction(player, action);
        },
      }),
      []
    );

    useEffect(() => {
      if (!canvasRef.current) return;

      const game = new Game(canvasRef.current, undefined, {
        onStateChange,
        onHpChange,
      });
      gameRef.current = game;
      setIsReady(true);
      game.drawMenu();

      return () => {
        game.stop();
      };
    }, [onStateChange, onHpChange]);

    useEffect(() => {
      if (!gameRef.current || !isReady) return;

      const game = gameRef.current;

      if (gameState === 'playing' && game.state !== 'playing') {
        game.start();
      } else if (gameState === 'menu') {
        game.stop();
        game.state = 'menu';
        game.drawMenu();
      }
    }, [gameState, isReady]);

    const canvasWidth = DEFAULT_GAME_CONFIG.canvasWidth;
    const canvasHeight = DEFAULT_GAME_CONFIG.canvasHeight;
    const displayWidth = canvasWidth * scale;
    const displayHeight = canvasHeight * scale;

    return (
      <canvas
        ref={canvasRef}
        className="pixel-canvas"
        width={canvasWidth}
        height={canvasHeight}
        style={{
          width: displayWidth,
          height: displayHeight,
          maxWidth: '100%',
          maxHeight: '100%',
        }}
      />
    );
  }
);
