const EMAIL = 'cadence@kadi.dev';

export function Footer({ current }: { current?: 'support' | 'privacy' }) {
  return (
    <footer className="footer">
      <span>Cadence · cadence.kadi.dev</span>
      <nav aria-label="Footer">
        <a
          href="/support"
          className="lnk"
          aria-current={current === 'support' ? 'page' : undefined}
        >
          Support
        </a>
        <a
          href="/privacy"
          className="lnk"
          aria-current={current === 'privacy' ? 'page' : undefined}
        >
          Privacy
        </a>
        <a href={`mailto:${EMAIL}`} className="lnk">
          {EMAIL}
        </a>
      </nav>
    </footer>
  );
}
