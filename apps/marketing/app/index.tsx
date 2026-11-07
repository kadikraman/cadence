import type { GenerateMetadataFunction } from 'expo-router/server';
import { Feature } from '../components/Feature';
import { Footer } from '../components/Footer';
import { Glyph, Tile, type Tint } from '../components/Glyph';
import { HeroWidgets } from '../components/HeroWidgets';
import { AppIcon } from '../components/Mark';
import { Nav } from '../components/Nav';
import { StatsCard } from '../components/StatsCard';
import { StoreBadges } from '../components/StoreBadges';
import { Wallpaper } from '../components/Wallpaper';

const DATA_ROWS: { name: string; value: string; glyph: string; tint: Tint }[] =
  [
    { name: 'iCloud', value: 'Optional', glyph: 'cloud', tint: 'sky' },
    {
      name: 'Google Drive',
      value: 'Optional',
      glyph: 'add_to_drive',
      tint: 'green',
    },
    {
      name: 'JSON backup',
      value: 'Any time',
      glyph: 'data_object',
      tint: 'orange',
    },
  ];

const SMALL_THINGS = [
  { name: 'An optional To do tab', glyph: 'checklist' },
  { name: 'Log a task on a past date', glyph: 'history' },
  { name: "Change a task's cadence", glyph: 'tune' },
  { name: 'About 40 tints and glyphs', glyph: 'palette' },
  { name: 'Light and dark', glyph: 'dark_mode' },
  { name: 'Archive', glyph: 'inventory_2' },
];

const TINTS: Tint[] = [
  'sky',
  'lilac',
  'gray',
  'blue',
  'teal',
  'green',
  'orange',
  'pink',
  'yellow',
];

const TINT_GLYPHS = [
  'water_drop',
  'bed',
  'pets',
  'home',
  'local_laundry_service',
  'dishwasher_gen',
  'directions_car',
  'potted_plant',
  'call',
  'delete',
  'shower',
  'local_car_wash',
  'air',
  'oven_gen',
  'cake',
  'menu_book',
  'fitness_center',
  'coffee',
  'mail',
  'payments',
  'spa',
  'eco',
  'content_cut',
  'checkroom',
];

export const generateMetadata: GenerateMetadataFunction = () => ({
  title: 'Cadence · For the things that come back around',
  description:
    "Water the plants. Change the filter. Call your mum. Cadence knows how often each one comes back, and shows what's due right on your Home Screen. No notifications, ever.",
});

export default function Home() {
  return (
    <div className="site">
      <Nav />

      <section id="top" className="hero">
        <Wallpaper variant="hero" className="hero-wall">
          <div className="hero-body">
            <div className="card intro">
              <span className="eyebrow">Cadence</span>
              <h1>For the things that come back around.</h1>
              <p className="lede">
                Water the plants. Change the filter. Call your mum. Cadence
                knows how often each one comes back, and shows what&apos;s due
                right on your Home Screen. No notifications, ever.
              </p>
              <StoreBadges />
            </div>
            <HeroWidgets />
          </div>
        </Wallpaper>
      </section>

      <section className="features">
        <Feature
          label="Notifications"
          title="No pings. Not one."
          body="Cadence never sends a push notification. No reminders, no nudges, no red badges. The list sits on your Home Screen and waits until you look."
        >
          <p className="zero">
            <span className="zero-num">0</span>
            <span className="zero-label">pings, ever</span>
          </p>
        </Feature>

        <StatsCard />

        <Feature
          wide
          label="Rhythm"
          title="Set the rhythm once."
          body="Daily, weekly, monthly. Or every so many days, weeks or months. Each task is floating or fixed. Floating counts from when you actually did it. Fixed stays on the calendar, so every Sunday stays Sunday."
        >
          <div className="inset">
            <div className="inset-row">
              <Tile glyph="water_drop" tint="sky" size={40} />
              <div className="rhythm-text">
                <span className="rhythm-name">Water the plants</span>
                <span className="rhythm-repeat">
                  <Glyph name="sync" />
                  every 3 days
                </span>
              </div>
              <span className="chip chip-purple">Floating</span>
            </div>
            <div className="inset-row">
              <Tile glyph="delete" tint="green" size={40} />
              <div className="rhythm-text">
                <span className="rhythm-name">Put the bins out</span>
                <span className="rhythm-repeat">
                  <Glyph name="sync" />
                  every Sunday
                </span>
              </div>
              <span className="chip chip-blue">Fixed</span>
            </div>
          </div>
        </Feature>

        <Feature
          label="Your data"
          title="There is no Cadence server."
          body="No account to make. Your tasks live on your phone. Sync through your own iCloud or Google Drive if you want to, or export a JSON backup whenever you like."
        >
          <div className="data-rows">
            {DATA_ROWS.map(row => (
              <div key={row.name} className="data-row">
                <Tile glyph={row.glyph} tint={row.tint} size={36} />
                <span className="data-name">{row.name}</span>
                <span className="data-value">{row.value}</span>
              </div>
            ))}
          </div>
        </Feature>

        <article className="card details">
          <div className="details-text">
            <span className="card-label">Details</span>
            <h2 className="card-title">Small things.</h2>
            <ul className="small-things">
              {SMALL_THINGS.map(thing => (
                <li key={thing.name}>
                  <Glyph name={thing.glyph} />
                  {thing.name}
                </li>
              ))}
            </ul>
          </div>
          <div className="tintgrid" aria-hidden="true">
            {TINT_GLYPHS.map((glyph, index) => (
              <Tile
                key={glyph}
                glyph={glyph}
                tint={TINTS[(index * 4) % TINTS.length]}
              />
            ))}
          </div>
        </article>
      </section>

      <section id="download" className="download">
        <Wallpaper variant="download" className="download-wall">
          <AppIcon size={120} />
          <span className="wl wl-xl">Cadence</span>
        </Wallpaper>
        <h2>Let your phone be quiet again.</h2>
        <p className="lede">Free on the App Store and Google Play.</p>
        <StoreBadges centered />
      </section>

      <Footer />
    </div>
  );
}
