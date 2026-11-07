import type { ReactNode } from 'react';

export function Feature({
  label,
  title,
  body,
  wide,
  children,
}: {
  label: string;
  title: string;
  body: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <article className={wide ? 'card feature feature-wide' : 'card feature'}>
      <span className="card-label">{label}</span>
      {children}
      <h2 className="card-title">{title}</h2>
      <p className="card-body">{body}</p>
    </article>
  );
}
