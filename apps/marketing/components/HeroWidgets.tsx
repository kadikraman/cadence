import { Glyph, Tile, type Tint } from './Glyph';
import { AppIcon } from './Mark';

type NextUp = { name: string; glyph: string; tint: Tint; due: string };

const NEXT_UP: NextUp[] = [
  { name: 'Water the plants', glyph: 'water_drop', tint: 'sky', due: '1d' },
  { name: 'Call mum', glyph: 'call', tint: 'lilac', due: '8d' },
];

function MediumWidget() {
  return (
    <div className="widget widget-medium">
      <div className="widget-head">
        <span className="widget-app">Cadence</span>
        <span className="widget-status">Nothing due today</span>
      </div>
      <div className="widget-clear">
        <span className="widget-check">
          <Glyph name="check" />
        </span>
        <span>All clear</span>
      </div>
      <span className="widget-kicker">Next up</span>
      {NEXT_UP.map(task => (
        <div key={task.name} className="widget-row">
          <Tile glyph={task.glyph} tint={task.tint} size={28} />
          <span className="widget-row-name">{task.name}</span>
          <span className="widget-row-due">{task.due}</span>
        </div>
      ))}
    </div>
  );
}

function SmallWidget() {
  return (
    <div className="widget widget-small">
      <div className="widget-head">
        <span className="widget-app">Cadence</span>
        <span className="widget-count">0</span>
      </div>
      <span className="widget-badge">
        <Glyph name="check_circle" />
        All clear today
      </span>
      <span className="widget-kicker">Next up</span>
      {NEXT_UP.map(task => (
        <div key={task.name} className="widget-row widget-row-small">
          <Tile glyph={task.glyph} tint={task.tint} size={26} />
          <div className="widget-row-text">
            <span className="widget-row-name">{task.name}</span>
            <span className="widget-row-due">{task.due}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export function HeroWidgets() {
  return (
    <div className="hero-widgets">
      <figure className="home-item">
        <MediumWidget />
        <figcaption className="wl">Cadence</figcaption>
      </figure>
      <div className="hero-widgets-row">
        <figure className="home-item">
          <SmallWidget />
          <figcaption className="wl">Cadence</figcaption>
        </figure>
        <figure className="home-item home-item-icon">
          <AppIcon size={96} />
          <figcaption className="wl wl-lg">Cadence</figcaption>
        </figure>
      </div>
    </div>
  );
}
