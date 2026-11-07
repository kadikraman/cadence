import { Glyph } from './Glyph';
import { Mark } from './Mark';
import { ThemeToggle } from './ThemeToggle';

export function Nav({ current }: { current?: 'support' }) {
  return (
    <header className="header">
      <a href="/" className="brand">
        <Mark size={30} />
        <span>Cadence</span>
      </a>
      <div className="header-actions">
        <div className="glass">
          <a
            href="/support"
            className="icon-btn hide-sm"
            aria-label="Support"
            aria-current={current === 'support' ? 'page' : undefined}
          >
            <Glyph name="help" />
          </a>
          <ThemeToggle />
        </div>
        <a href="/#download" className="pill get">
          Get Cadence
        </a>
      </div>
    </header>
  );
}
