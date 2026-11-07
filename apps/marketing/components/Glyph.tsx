export type Tint =
  | 'sky'
  | 'lilac'
  | 'gray'
  | 'blue'
  | 'teal'
  | 'green'
  | 'orange'
  | 'pink'
  | 'yellow';

export function Glyph({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  return (
    <span className={className ? `ms ${className}` : 'ms'} aria-hidden="true">
      {name}
    </span>
  );
}

export function Tile({
  glyph,
  tint,
  size,
}: {
  glyph: string;
  tint: Tint;
  size?: 26 | 28 | 36 | 40;
}) {
  const sizeClass = size ? ` tile-${size}` : '';
  return <Glyph name={glyph} className={`tile t-${tint}${sizeClass}`} />;
}
