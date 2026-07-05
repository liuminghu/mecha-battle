interface HealthBarProps {
  player: 1 | 2;
  currentHp: number;
  maxHp: number;
  label: string;
}

export function HealthBar({ player, currentHp, maxHp, label }: HealthBarProps) {
  const percentage = Math.max(0, (currentHp / maxHp) * 100);
  const isLow = percentage <= 30;

  const barColor =
    player === 1
      ? isLow
        ? 'bg-red-500'
        : 'bg-orange-500'
      : isLow
      ? 'bg-red-500'
      : 'bg-cyan-400';

  const borderColor = player === 1 ? 'border-orange-400' : 'border-cyan-400';
  const textColor = player === 1 ? 'text-orange-400' : 'text-cyan-400';

  return (
    <div className={`flex flex-col gap-1 ${player === 2 ? 'items-end' : ''}`}>
      <div className={`font-bold text-sm ${textColor}`} style={{ fontFamily: '"Courier New", monospace' }}>
        {label}
      </div>
      <div
        className={`relative w-48 h-6 border-4 ${borderColor} bg-gray-900`}
        style={{
          boxShadow: '4px 4px 0 rgba(0,0,0,0.5)',
        }}
      >
        <div
          className={`absolute top-0 left-0 h-full ${barColor} transition-all duration-200`}
          style={{
            width: `${percentage}%`,
            ...(player === 2 ? { right: 0, left: 'auto' } : {}),
          }}
        />
        <div
          className="absolute inset-0 flex items-center justify-center text-white text-xs font-bold"
          style={{ fontFamily: '"Courier New", monospace', textShadow: '1px 1px 0 #000' }}
        >
          {currentHp} / {maxHp}
        </div>
      </div>
    </div>
  );
}
