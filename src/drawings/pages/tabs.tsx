import { Drawing, Measure, opacity, type Stop, Timeline, Words } from '@/drawings/kit';

// The underline takes the place and the width of the chosen tab, and the panel shows only that tab.
// Sizes are the real ones in px: the underline variant, tabs 30 px tall with 2 px between them.
const real = { height: 30, gap: 2, pad: 10, line: 2, panelGap: 8, type: 14 };

const content = [
  {
    key: 'details',
    label: 'Details',
    text: 41.83,
    rows: [
      ['Supplier', 'Hartmann'],
      ['Site', 'Leeds · Bay 3'],
      ['Due', '18 December'],
    ],
  },
  {
    key: 'parts',
    label: 'Parts',
    text: 32.32,
    rows: [
      ['Hinge', '40'],
      ['Bracket', '12'],
      ['Cable set', '8'],
    ],
  },
  {
    key: 'history',
    label: 'History',
    text: 44.33,
    rows: [
      ['2 December', 'Ordered'],
      ['5 December', 'Approved'],
      ['9 December', 'Shipped'],
    ],
  },
] as const;

const tabs = content.map(({ text, ...tab }, index) => ({
  ...tab,
  width: text + real.pad * 2,
  x: content
    .slice(0, index)
    .reduce((left, before) => left + before.text + real.pad * 2 + real.gap, 0),
}));

const hold = 2.4;
const move = 0.6;
const slot = hold + move;
const loop = slot * tabs.length;

// Shown while its tab is chosen. `lead` and `tail` move the two ends: the words change as the
// underline sets off, as in the product, and a measure only shows while the underline rests.
const fade = 0.15;
const during = (at: number, lead: number, tail: number): Stop[] => {
  const on = slot * at + lead;
  const off = slot * at + hold + tail;
  return at === 0
    ? opacity(
        [0, 1],
        [off, 1],
        [off + fade, 0],
        [loop + lead, 0],
        [loop + lead + fade, 1],
        [loop, 1]
      )
    : opacity([0, 0], [on, 0], [on + fade, 1], [off, 1], [off + fade, 0], [loop, 0]);
};

const underline = (scale: number): Stop[] => {
  const place = (index: number) => {
    const tab = tabs.at(index % tabs.length);
    return `transform:translateX(${((tab?.x ?? 0) * scale).toFixed(2)}px) scaleX(${((tab?.width ?? 0) * scale).toFixed(2)})`;
  };
  return [
    ...tabs.flatMap((_, index): Stop[] => [
      [slot * index, place(index)],
      [slot * index + hold, place(index)],
    ]),
    [loop, place(0)],
  ];
};

const shared = Object.fromEntries(
  tabs.flatMap(({ key }, index) => [
    [key, during(index, -move + 0.05, 0.05)],
    [`${key}-width`, during(index, -fade, -fade)],
  ])
);

type PartProps = {
  name: string;
  width: number;
  top: number;
  scale: number;
  valueX: number;
  pitch: number;
};

const TabsPart = ({ name, width, top, scale, valueX, pitch }: PartProps) => {
  const size = real.type * scale;
  const tabMiddle = top + (real.height * scale) / 2;
  const edge = top + (real.height + 4) * scale;
  const panel = edge + real.panelGap * scale;

  return (
    <>
      <path d={`M0 ${edge}H${width}`} className="stroke-border" />
      {tabs.map(({ key, label, x, width: tabWidth }) => {
        const middle = (x + tabWidth / 2) * scale;
        return (
          <g key={key}>
            <Words
              x={middle}
              y={tabMiddle}
              size={size}
              anchor="middle"
              className="fill-muted-foreground"
            >
              {label}
            </Words>
            <g className={`tabs-${key}`}>
              <Words x={middle} y={tabMiddle} size={size} anchor="middle">
                {label}
              </Words>
            </g>
          </g>
        );
      })}
      <rect
        x="0"
        y={edge - (real.line * scale) / 2}
        width="1"
        height={real.line * scale}
        className={`fill-primary ${name}-underline`}
      />
      {tabs.map(({ key, rows }) => (
        <g key={key} className={`tabs-${key}`}>
          {rows.map(([term, value], row) => (
            <g key={term}>
              <Words
                x={real.pad * scale}
                y={panel + pitch * (row + 0.5)}
                size={size}
                className="fill-muted-foreground font-normal"
              >
                {term}
              </Words>
              <Words x={valueX} y={panel + pitch * (row + 0.5)} size={size} className="font-normal">
                {value}
              </Words>
            </g>
          ))}
        </g>
      ))}
    </>
  );
};

const hero = { name: 'tabs', width: 480, top: 38, scale: 1.3, valueX: 160, pitch: 36 };

export const Hero = () => (
  <Drawing width={480} height={224}>
    <Timeline name="tabs" loop={loop} tracks={{ ...shared, underline: underline(hero.scale) }} />
    <TabsPart {...hero} />
    {tabs.map(({ key, x, width }) => (
      <g key={key} className={`tabs-${key}-width`}>
        <Measure
          from={x * hero.scale}
          to={(x + width) * hero.scale}
          at={14}
          foot={hero.top + 2}
          label={String(Math.round(width))}
        />
      </g>
    ))}
  </Drawing>
);

const small = { name: 'tabs-small', width: 336, top: 0, scale: 1.15, valueX: 132, pitch: 28 };

export const Compact = () => (
  <Drawing width={336} height={136}>
    <Timeline name="tabs" loop={loop} tracks={shared} />
    <Timeline name="tabs-small" loop={loop} tracks={{ underline: underline(small.scale) }} />
    <TabsPart {...small} />
  </Drawing>
);
