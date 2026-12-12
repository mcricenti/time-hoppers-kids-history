const CONFETTI_PIECES = [
  { left: '6%', delay: '0s', color: '#f59e0b', size: 10 },
  { left: '14%', delay: '0.2s', color: '#3b82f6', size: 12 },
  { left: '22%', delay: '0.45s', color: '#22c55e', size: 9 },
  { left: '31%', delay: '0.1s', color: '#ec4899', size: 11 },
  { left: '40%', delay: '0.35s', color: '#eab308', size: 10 },
  { left: '49%', delay: '0.05s', color: '#8b5cf6', size: 12 },
  { left: '58%', delay: '0.3s', color: '#06b6d4', size: 9 },
  { left: '67%', delay: '0.15s', color: '#f97316', size: 11 },
  { left: '76%', delay: '0.4s', color: '#10b981', size: 10 },
  { left: '84%', delay: '0.25s', color: '#f43f5e', size: 12 },
  { left: '92%', delay: '0.08s', color: '#fde047', size: 10 },
];

export function ConfettiBurst() {
  return (
    <div className="confetti-layer" aria-hidden="true">
      {CONFETTI_PIECES.map((piece, idx) => (
        <span
          key={idx}
          className="confetti-piece"
          style={{
            left: piece.left,
            animationDelay: piece.delay,
            backgroundColor: piece.color,
            width: piece.size,
            height: piece.size * 1.4,
          }}
        />
      ))}
    </div>
  );
}
