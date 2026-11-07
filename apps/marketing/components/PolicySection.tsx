import type { ReactNode } from 'react';
import { Glyph, Tile, type Tint } from './Glyph';

export type Section = {
  id: string;
  label: string;
  glyph: string;
  tint: Tint;
};

export function PolicySection({
  section,
  contact,
  children,
}: {
  section: Section;
  contact?: boolean;
  children: ReactNode;
}) {
  return (
    <article
      id={section.id}
      className={contact ? 'policy policy-contact' : 'card policy'}
    >
      <div className="policy-head">
        {contact ? (
          <span className="policy-contact-icon">
            <Glyph name={section.glyph} />
          </span>
        ) : (
          <Tile glyph={section.glyph} tint={section.tint} size={40} />
        )}
        <h2>{section.label}</h2>
      </div>
      <div className="prose">{children}</div>
    </article>
  );
}

export function Inset({ children }: { children: ReactNode }) {
  return <div className="inset">{children}</div>;
}

export function InsetItem({
  glyph,
  tint,
  children,
}: {
  glyph: string;
  tint: Tint;
  children: ReactNode;
}) {
  return (
    <div className="inset-row inset-row-top">
      <Tile glyph={glyph} tint={tint} size={36} />
      <p>{children}</p>
    </div>
  );
}
