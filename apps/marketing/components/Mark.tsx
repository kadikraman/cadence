const HEAT = [
  [0, 0, 1, 1, 0, 0, 0],
  [0, 1, 2, 3, 1, 0, 0],
  [1, 2, 3, 4, 3, 1, 0],
  [1, 3, 4, 4, 4, 2, 1],
  [0, 1, 3, 4, 3, 1, 0],
  [0, 0, 1, 3, 1, 0, 0],
  [0, 0, 0, 1, 0, 0, 0],
];

function heatAt(x: number, y: number) {
  const col = Math.round(x + 3);
  const row = Math.round(y + 3);
  return HEAT[row]?.[col] ?? 0;
}

const DOTS = Array.from({ length: 7 }, (_, row) =>
  Array.from({ length: 9 }, (_, col) => {
    const j = row - 3;
    const x = (col - 4 + (Math.abs(j) % 2) * 0.5) * 1.06;
    const y = j * 0.95;
    const level = heatAt(x, y);
    return { x, y, level, r: level ? 0.37 : 0.16 };
  })
)
  .flat()
  .filter(dot => Math.hypot(dot.x, dot.y) <= 3.3);

export function Mark({ size }: { size: number }) {
  return (
    <svg
      viewBox="-3.6 -3.6 7.2 7.2"
      width={size}
      height={size}
      aria-hidden="true"
      className="mark"
    >
      {DOTS.map(dot => (
        <circle
          key={`${dot.x},${dot.y}`}
          cx={dot.x}
          cy={dot.y}
          r={dot.r}
          fill={`var(--mark-${dot.level})`}
        />
      ))}
    </svg>
  );
}

export function AppIcon({ size }: { size: 40 | 96 | 120 }) {
  return (
    <span className={`app-icon app-icon-${size}`} aria-hidden="true">
      <Mark size={Math.round(size * 0.8)} />
    </span>
  );
}
