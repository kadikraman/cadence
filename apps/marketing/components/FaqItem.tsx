import type { ReactNode } from 'react';
import { Glyph, Tile, type Tint } from './Glyph';

export function FaqItem({
  question,
  glyph,
  tint,
  open,
  children,
}: {
  question: string;
  glyph: string;
  tint: Tint;
  open?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="faq-item">
      <details name="faq" open={open}>
        <summary className="faq-q">
          <Tile glyph={glyph} tint={tint} size={40} />
          <span className="faq-q-text">{question}</span>
          <Glyph name="add" className="faq-toggle faq-toggle-closed" />
          <Glyph name="remove" className="faq-toggle faq-toggle-open" />
        </summary>
        <div className="faq-a">{children}</div>
      </details>
    </div>
  );
}
