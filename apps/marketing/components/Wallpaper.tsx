import type { ReactNode } from 'react';

const BASE = '#e9928e';

const LAYERS = {
  hero: [
    ['#f3c7c3', 'polygon(0% 52%, 46% 100%, 0% 100%)'],
    ['#8f93ab', 'polygon(54% 0%, 100% 0%, 100% 58%, 72% 34%)'],
    ['#4c86a1', 'polygon(72% 34%, 100% 58%, 100% 100%, 46% 100%)'],
    ['#2a5878', 'polygon(82% 66%, 100% 80%, 100% 100%, 64% 100%)'],
  ],
  download: [
    ['#f3c7c3', 'polygon(0% 30%, 30% 100%, 0% 100%)'],
    ['#8f93ab', 'polygon(60% 0%, 100% 0%, 100% 50%, 78% 20%)'],
    ['#4c86a1', 'polygon(78% 20%, 100% 50%, 100% 100%, 58% 100%)'],
    ['#2a5878', 'polygon(88% 60%, 100% 75%, 100% 100%, 76% 100%)'],
  ],
};

export function Wallpaper({
  variant,
  className,
  children,
}: {
  variant: keyof typeof LAYERS;
  className: string;
  children: ReactNode;
}) {
  return (
    <div className={`wall ${className}`}>
      <div className="wall-layer" style={{ backgroundColor: BASE }} />
      {LAYERS[variant].map(([color, clipPath]) => (
        <div
          key={clipPath}
          className="wall-layer"
          style={{ backgroundColor: color, clipPath }}
        />
      ))}
      <div className="wall-layer wall-dim" />
      <div className="wall-content">{children}</div>
    </div>
  );
}
