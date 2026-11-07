const APP_STORE_URL = 'https://apps.apple.com/app/id6754192837';
export const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=dev.kadi.cadence';

export function StoreBadges({ centered }: { centered?: boolean }) {
  return (
    <div className={centered ? 'badges badges-center' : 'badges'}>
      <a href={APP_STORE_URL} className="badge">
        <span className="badge-top">Download on the</span>
        <span className="badge-main">App Store</span>
      </a>
      <a href={PLAY_STORE_URL} className="badge">
        <span className="badge-caps">Get it on</span>
        <span className="badge-main">Google Play</span>
      </a>
    </div>
  );
}
