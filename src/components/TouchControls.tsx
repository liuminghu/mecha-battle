import { useEffect, useRef } from 'react';

export interface TouchControlsProps {
  player: 1 | 2;
  onInputChange: (input: {
    left: boolean;
    right: boolean;
    up: boolean;
    attack: boolean;
    defend: boolean;
  }) => void;
  onActionPress: (action: 'attack' | 'up') => void;
  side: 'left' | 'right';
}

export function TouchControls({ player, onInputChange, onActionPress, side }: TouchControlsProps) {
  const stateRef = useRef({
    left: false,
    right: false,
    up: false,
    attack: false,
    defend: false,
  });

  const updateState = (updates: Partial<typeof stateRef.current>) => {
    stateRef.current = { ...stateRef.current, ...updates };
    onInputChange(stateRef.current);
  };

  const handleTouchStart = (
    e: React.TouchEvent,
    key: keyof typeof stateRef.current,
    isPressAction = false
  ) => {
    e.preventDefault();
    updateState({ [key]: true } as Partial<typeof stateRef.current>);
    if (isPressAction && (key === 'attack' || key === 'up')) {
      onActionPress(key as 'attack' | 'up');
    }
  };

  const handleTouchEnd = (
    e: React.TouchEvent,
    key: keyof typeof stateRef.current
  ) => {
    e.preventDefault();
    updateState({ [key]: false } as Partial<typeof stateRef.current>);
  };

  const handleMouseDown = (
    key: keyof typeof stateRef.current,
    isPressAction = false
  ) => {
    updateState({ [key]: true } as Partial<typeof stateRef.current>);
    if (isPressAction && (key === 'attack' || key === 'up')) {
      onActionPress(key as 'attack' | 'up');
    }
  };

  const handleMouseUp = (key: keyof typeof stateRef.current) => {
    updateState({ [key]: false } as Partial<typeof stateRef.current>);
  };

  useEffect(() => {
    const handleMouseUpGlobal = () => {
      stateRef.current = {
        left: false,
        right: false,
        up: false,
        attack: false,
        defend: false,
      };
      onInputChange(stateRef.current);
    };
    window.addEventListener('mouseup', handleMouseUpGlobal);
    return () => window.removeEventListener('mouseup', handleMouseUpGlobal);
  }, [onInputChange]);

  const btnBase =
    'flex items-center justify-center select-none touch-none active:scale-95 transition-transform';

  const dpadBtn = `${btnBase} w-12 h-12 md:w-14 md:h-14 rounded-lg border-2 bg-gray-800/80 backdrop-blur-sm`;
  const actionBtn = `${btnBase} w-14 h-14 md:w-16 md:h-16 rounded-full border-2 bg-gray-800/80 backdrop-blur-sm font-bold text-sm`;

  const playerColor =
    player === 1
      ? 'border-orange-500 text-orange-400 shadow-orange-500/30'
      : 'border-cyan-500 text-cyan-400 shadow-cyan-500/30';

  const shadowClass = 'shadow-lg';

  return (
    <div
      className={`absolute bottom-2 ${side === 'left' ? 'left-2' : 'right-2'} z-20`}
    >
      {side === 'left' ? (
        <div className="flex flex-col items-center gap-1">
          <button
            className={`${dpadBtn} ${playerColor} ${shadowClass}`}
            onTouchStart={(e) => handleTouchStart(e, 'up', true)}
            onTouchEnd={(e) => handleTouchEnd(e, 'up')}
            onMouseDown={() => handleMouseDown('up', true)}
            onMouseUp={() => handleMouseUp('up')}
            onMouseLeave={() => handleMouseUp('up')}
          >
            ▲
          </button>
          <div className="flex gap-1">
            <button
              className={`${dpadBtn} ${playerColor} ${shadowClass}`}
              onTouchStart={(e) => handleTouchStart(e, 'left')}
              onTouchEnd={(e) => handleTouchEnd(e, 'left')}
              onMouseDown={() => handleMouseDown('left')}
              onMouseUp={() => handleMouseUp('left')}
              onMouseLeave={() => handleMouseUp('left')}
            >
              ◀
            </button>
            <button
              className={`${dpadBtn} ${playerColor} ${shadowClass}`}
              onTouchStart={(e) => handleTouchStart(e, 'right')}
              onTouchEnd={(e) => handleTouchEnd(e, 'right')}
              onMouseDown={() => handleMouseDown('right')}
              onMouseUp={() => handleMouseUp('right')}
              onMouseLeave={() => handleMouseUp('right')}
            >
              ▶
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-2">
          <div className="flex gap-2">
            <button
              className={`${actionBtn} ${playerColor} ${shadowClass}`}
              onTouchStart={(e) => handleTouchStart(e, 'defend')}
              onTouchEnd={(e) => handleTouchEnd(e, 'defend')}
              onMouseDown={() => handleMouseDown('defend')}
              onMouseUp={() => handleMouseUp('defend')}
              onMouseLeave={() => handleMouseUp('defend')}
              style={{ fontFamily: '"Courier New", monospace' }}
            >
              DEF
            </button>
            <button
              className={`${actionBtn} ${playerColor} ${shadowClass} text-base`}
              onTouchStart={(e) => handleTouchStart(e, 'attack', true)}
              onTouchEnd={(e) => handleTouchEnd(e, 'attack')}
              onMouseDown={() => handleMouseDown('attack', true)}
              onMouseUp={() => handleMouseUp('attack')}
              onMouseLeave={() => handleMouseUp('attack')}
              style={{ fontFamily: '"Courier New", monospace' }}
            >
              ATK
            </button>
          </div>
          <button
            className={`${dpadBtn} ${playerColor} ${shadowClass}`}
            onTouchStart={(e) => handleTouchStart(e, 'up', true)}
            onTouchEnd={(e) => handleTouchEnd(e, 'up')}
            onMouseDown={() => handleMouseDown('up', true)}
            onMouseUp={() => handleMouseUp('up')}
            onMouseLeave={() => handleMouseUp('up')}
          >
            ▲
          </button>
        </div>
      )}
    </div>
  );
}
