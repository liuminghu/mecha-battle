import { useState, useCallback, useRef, useEffect } from 'react';
import { GameCanvas, GameCanvasRef } from '@/components/GameCanvas';
import { HealthBar } from '@/components/HealthBar';
import { TouchControls } from '@/components/TouchControls';
import { GameState, PlayerNumber, DEFAULT_GAME_CONFIG } from '@/game/types';

export default function Home() {
  const [gameState, setGameState] = useState<GameState>('menu');
  const [winner, setWinner] = useState<PlayerNumber | null>(null);
  const [p1Hp, setP1Hp] = useState(100);
  const [p2Hp, setP2Hp] = useState(100);
  const [p1MaxHp, setP1MaxHp] = useState(100);
  const [p2MaxHp, setP2MaxHp] = useState(100);
  const [isMobile, setIsMobile] = useState(false);
  const [isLandscape, setIsLandscape] = useState(false);
  const [canvasScale, setCanvasScale] = useState(1);

  const gameCanvasRef = useRef<GameCanvasRef>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkDevice = () => {
      const mobile = window.innerWidth < 768;
      const landscape = window.innerWidth > window.innerHeight;
      setIsMobile(mobile);
      setIsLandscape(landscape);

      const maxWidth = Math.min(window.innerWidth - 32, 800);
      const maxHeight = Math.min(
        window.innerHeight - (mobile ? (landscape ? 20 : 240) : 180),
        500
      );
      const scaleX = maxWidth / DEFAULT_GAME_CONFIG.canvasWidth;
      const scaleY = maxHeight / DEFAULT_GAME_CONFIG.canvasHeight;
      setCanvasScale(Math.min(scaleX, scaleY, 1));
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);
    window.addEventListener('orientationchange', checkDevice);
    return () => {
      window.removeEventListener('resize', checkDevice);
      window.removeEventListener('orientationchange', checkDevice);
    };
  }, []);

  const handleStateChange = useCallback((state: GameState, win?: PlayerNumber) => {
    setGameState(state);
    if (win !== undefined) {
      setWinner(win);
    }
  }, []);

  const handleHpChange = useCallback(
    (hp1: number, hp2: number, max1: number, max2: number) => {
      setP1Hp(hp1);
      setP2Hp(hp2);
      setP1MaxHp(max1);
      setP2MaxHp(max2);
    },
    []
  );

  const handleStart = useCallback(() => {
    setGameState('playing');
    setWinner(null);
  }, []);

  const handleRestart = useCallback(() => {
    setGameState('menu');
    setWinner(null);
    setTimeout(() => {
      setGameState('playing');
    }, 50);
  }, []);

  const handleTouchInputP1 = useCallback(
    (input: { left: boolean; right: boolean; up: boolean; attack: boolean; defend: boolean }) => {
      gameCanvasRef.current?.setTouchInput(1, input);
    },
    []
  );

  const handleTouchInputP2 = useCallback(
    (input: { left: boolean; right: boolean; up: boolean; attack: boolean; defend: boolean }) => {
      gameCanvasRef.current?.setTouchInput(2, input);
    },
    []
  );

  const handleTouchPressP1 = useCallback((action: 'attack' | 'up') => {
    gameCanvasRef.current?.pressTouchAction(1, action);
  }, []);

  const handleTouchPressP2 = useCallback((action: 'attack' | 'up') => {
    gameCanvasRef.current?.pressTouchAction(2, action);
  }, []);

  const showTouchControls = isMobile && gameState === 'playing';

  return (
    <div className="min-h-screen w-full bg-[#0a0a1a] flex flex-col items-center justify-center overflow-hidden relative">
      {isMobile && !isLandscape && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm">
          <div className="text-center px-8">
            <div className="text-6xl mb-6">📱↻</div>
            <p
              className="text-cyan-400 text-lg mb-2"
              style={{ fontFamily: '"Courier New", monospace' }}
            >
              请横屏游玩
            </p>
            <p
              className="text-gray-500 text-sm"
              style={{ fontFamily: '"Courier New", monospace' }}
            >
              ROTATE YOUR DEVICE
            </p>
          </div>
        </div>
      )}

      <div ref={containerRef} className="relative w-full flex flex-col items-center">
        <div
          className={`flex justify-between items-center z-10 px-2 mb-2 w-full max-w-[800px]`}
          style={{
            width: DEFAULT_GAME_CONFIG.canvasWidth * canvasScale,
          }}
        >
          <HealthBar
            player={1}
            currentHp={p1Hp}
            maxHp={p1MaxHp}
            label={isMobile ? 'P1' : 'P1 - ORANGE'}
          />
          <HealthBar
            player={2}
            currentHp={p2Hp}
            maxHp={p2MaxHp}
            label={isMobile ? 'P2' : 'P2 - BLUE'}
          />
        </div>

        <div
          className="relative border-4 border-gray-700"
          style={{
            boxShadow: '8px 8px 0 rgba(0,0,0,0.6), 0 0 40px rgba(0, 245, 212, 0.1)',
          }}
        >
          <GameCanvas
            ref={gameCanvasRef}
            scale={canvasScale}
            gameState={gameState}
            onStateChange={handleStateChange}
            onHpChange={handleHpChange}
          />

          {showTouchControls && (
            <>
              <TouchControls
                player={1}
                side="left"
                onInputChange={handleTouchInputP1}
                onActionPress={handleTouchPressP1}
              />
              <TouchControls
                player={2}
                side="right"
                onInputChange={handleTouchInputP2}
                onActionPress={handleTouchPressP2}
              />
            </>
          )}

          {gameState === 'menu' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm">
              <h1
                className={`${isMobile ? 'text-3xl' : 'text-5xl'} font-bold mb-2 tracking-widest`}
                style={{
                  fontFamily: '"Courier New", monospace',
                  color: '#ff6b35',
                  textShadow: isMobile
                    ? '2px 2px 0 #9d4edd, 4px 4px 0 rgba(0,0,0,0.5)'
                    : '4px 4px 0 #9d4edd, 8px 8px 0 rgba(0,0,0,0.5)',
                  animation: 'titleGlow 2s ease-in-out infinite',
                }}
              >
                MECHA
              </h1>
              <h1
                className={`${isMobile ? 'text-3xl' : 'text-5xl'} font-bold mb-6 tracking-widest`}
                style={{
                  fontFamily: '"Courier New", monospace',
                  color: '#00f5d4',
                  textShadow: isMobile
                    ? '2px 2px 0 #3a0ca3, 4px 4px 0 rgba(0,0,0,0.5)'
                    : '4px 4px 0 #3a0ca3, 8px 8px 0 rgba(0,0,0,0.5)',
                  animation: 'titleGlow 2s ease-in-out infinite 1s',
                }}
              >
                BATTLE
              </h1>

              <button
                onClick={handleStart}
                className={`${isMobile ? 'px-6 py-3 text-base' : 'px-8 py-4 text-xl'} font-bold text-white border-4 border-orange-400 bg-orange-600 hover:bg-orange-500 active:translate-y-1 transition-all cursor-pointer mb-6`}
                style={{
                  fontFamily: '"Courier New", monospace',
                  boxShadow: isMobile ? '4px 4px 0 #9d4edd' : '6px 6px 0 #9d4edd',
                }}
              >
                START GAME
              </button>

              {!isMobile && (
                <div className="flex gap-12 mt-4">
                  <div className="text-center">
                    <h3
                      className="text-orange-400 font-bold mb-3 text-lg"
                      style={{ fontFamily: '"Courier New", monospace' }}
                    >
                      PLAYER 1
                    </h3>
                    <div
                      className="text-gray-300 text-sm space-y-1"
                      style={{ fontFamily: '"Courier New", monospace' }}
                    >
                      <p>
                        <span className="text-orange-400">W A D</span> - MOVE/JUMP
                      </p>
                      <p>
                        <span className="text-orange-400">J</span> - ATTACK
                      </p>
                      <p>
                        <span className="text-orange-400">K</span> - DEFEND
                      </p>
                    </div>
                  </div>
                  <div className="text-center">
                    <h3
                      className="text-cyan-400 font-bold mb-3 text-lg"
                      style={{ fontFamily: '"Courier New", monospace' }}
                    >
                      PLAYER 2
                    </h3>
                    <div
                      className="text-gray-300 text-sm space-y-1"
                      style={{ fontFamily: '"Courier New", monospace' }}
                    >
                      <p>
                        <span className="text-cyan-400">↑ ← →</span> - MOVE/JUMP
                      </p>
                      <p>
                        <span className="text-cyan-400">1</span> - ATTACK
                      </p>
                      <p>
                        <span className="text-cyan-400">2</span> - DEFEND
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {isMobile && (
                <div className="mt-4 text-center px-4 space-y-2">
                  <p
                    className="text-cyan-400 text-sm"
                    style={{ fontFamily: '"Courier New", monospace' }}
                  >
                    📱 横屏双人对战
                  </p>
                  <div className="flex gap-6 justify-center text-xs text-gray-400" style={{ fontFamily: '"Courier New", monospace' }}>
                    <div className="text-left">
                      <p className="text-orange-400 mb-1">P1 左侧</p>
                      <p>◀ ▶ 移动</p>
                      <p>▲ 跳跃</p>
                      <p>ATK 攻击 · DEF 防御</p>
                    </div>
                    <div className="text-left">
                      <p className="text-cyan-400 mb-1">P2 右侧</p>
                      <p>◀ ▶ 移动</p>
                      <p>▲ 跳跃</p>
                      <p>ATK 攻击 · DEF 防御</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {gameState === 'gameover' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 backdrop-blur-sm">
              <div
                className={`${isMobile ? 'text-4xl' : 'text-6xl'} font-bold mb-4`}
                style={{
                  fontFamily: '"Courier New", monospace',
                  color: winner === 1 ? '#ff6b35' : '#00f5d4',
                  textShadow: isMobile
                    ? '2px 2px 0 rgba(0,0,0,0.8)'
                    : '4px 4px 0 rgba(0,0,0,0.8), 0 0 20px rgba(255, 107, 53, 0.5)',
                  animation: 'winnerPulse 0.8s ease-in-out infinite',
                }}
              >
                PLAYER {winner}
              </div>
              <div
                className={`${isMobile ? 'text-xl' : 'text-3xl'} font-bold mb-6 text-yellow-400`}
                style={{
                  fontFamily: '"Courier New", monospace',
                  textShadow: isMobile ? '2px 2px 0 rgba(0,0,0,0.8)' : '3px 3px 0 rgba(0,0,0,0.8)',
                }}
              >
                WINS!
              </div>
              <button
                onClick={handleRestart}
                className={`${isMobile ? 'px-6 py-3 text-base' : 'px-8 py-4 text-xl'} font-bold text-white border-4 border-cyan-400 bg-cyan-600 hover:bg-cyan-500 active:translate-y-1 transition-all cursor-pointer`}
                style={{
                  fontFamily: '"Courier New", monospace',
                  boxShadow: isMobile ? '4px 4px 0 #3a0ca3' : '6px 6px 0 #3a0ca3',
                }}
              >
                REMATCH
              </button>
              <button
                onClick={() => setGameState('menu')}
                className={`mt-3 px-5 py-2 text-sm font-bold text-gray-300 border-2 border-gray-500 bg-gray-700 hover:bg-gray-600 active:translate-y-1 transition-all cursor-pointer`}
                style={{
                  fontFamily: '"Courier New", monospace',
                  boxShadow: '3px 3px 0 rgba(0,0,0,0.5)',
                }}
              >
                BACK TO MENU
              </button>
            </div>
          )}
        </div>

        {!isMobile && (
          <div
            className="mt-6 text-center text-gray-500 text-xs"
            style={{ fontFamily: '"Courier New", monospace' }}
          >
            <p>DEFEND reduces damage by 70% | ATTACK has 0.5s cooldown</p>
          </div>
        )}
      </div>

      <style>{`
        @keyframes titleGlow {
          0%, 100% { opacity: 1; filter: brightness(1); }
          50% { opacity: 0.8; filter: brightness(1.3); }
        }
        @keyframes winnerPulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
      `}</style>
    </div>
  );
}
