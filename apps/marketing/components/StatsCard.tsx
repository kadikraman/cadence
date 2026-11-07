import { Feature } from './Feature';
import { Tile, type Tint } from './Glyph';

type DotMark = 'skipped' | 'onTime' | 'late' | 'early';
type Dot = [position: number, mark: DotMark];

const S = 'skipped';
const G = 'onTime';
const O = 'late';
const B = 'early';

const LANES: { name: string; glyph: string; tint: Tint; dots: Dot[] }[] = [
  {
    name: 'Water the plants',
    glyph: 'water_drop',
    tint: 'sky',
    dots: [
      [38, S],
      [42, G],
      [46, G],
      [50, O],
      [54, G],
      [58, B],
      [62, G],
      [66, O],
      [70, G],
      [74, G],
      [78, B],
      [82, O],
      [86, G],
      [90, G],
      [94, B],
      [98, G],
    ],
  },
  {
    name: 'Call mum',
    glyph: 'call',
    tint: 'lilac',
    dots: [
      [4, S],
      [12, G],
      [20, O],
      [28, G],
      [36, G],
      [44, O],
      [52, G],
      [60, O],
      [68, G],
      [76, B],
      [84, O],
      [92, G],
      [99, G],
    ],
  },
  {
    name: 'Clean the oven',
    glyph: 'oven_gen',
    tint: 'gray',
    dots: [
      [10, S],
      [40, O],
      [72, G],
      [97, O],
    ],
  },
];

function onTimePct(dots: Dot[]) {
  const onTime = dots.filter(([, mark]) => mark === G).length;
  const late = dots.filter(([, mark]) => mark === O).length;
  return Math.round((100 * onTime) / Math.max(1, onTime + late));
}

const COMPLETIONS = LANES.flatMap(lane => lane.dots)
  .filter(([, mark]) => mark !== S)
  .sort((a, b) => a[0] - b[0]);

const TOTAL_PCT = onTimePct(COMPLETIONS);

export function StatsCard() {
  return (
    <Feature
      wide
      label="Stats"
      title="See what slips."
      body="Stats shows how often you're on time, with a lane per task on a shared timeline. Each task also has a dial for the current cycle, its past cycles, and its streak."
    >
      <div className="stat-head">
        <span className="stat-pct">{TOTAL_PCT}%</span>
        <span className="stat-label">on time</span>
      </div>
      <div className="stat-pills" aria-hidden="true">
        {COMPLETIONS.map(([position, mark], index) => (
          <span key={`${position}-${index}`} className={`dot-${mark}`} />
        ))}
      </div>
      <div>
        {LANES.map(lane => {
          const pct = onTimePct(lane.dots);
          return (
            <div key={lane.name} className="lane">
              <div className="lane-head">
                <Tile glyph={lane.glyph} tint={lane.tint} size={28} />
                <span className="lane-name">{lane.name}</span>
                <span
                  className={pct < 100 ? 'lane-pct lane-pct-late' : 'lane-pct'}
                >
                  {pct}%
                </span>
              </div>
              <div className="lane-track" aria-hidden="true">
                {lane.dots.map(([position, mark]) => (
                  <span
                    key={position}
                    className={`lane-dot dot-${mark}`}
                    style={{ left: `calc(${position}% - 4px)` }}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </Feature>
  );
}
