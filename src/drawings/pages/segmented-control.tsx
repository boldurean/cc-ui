import { makeDrawing, Measure, moves, pressed, shown } from '@/drawings/kit';
import { Box, Label, Quiet, Tap } from '@/drawings/ui';

// The thumb takes the place and the width of the chosen segment. The number under it follows.
const loop = 9;
const segments = [
  { key: 'day', label: 'Day', x: 2, w: 46, orders: '24', note: 'orders today' },
  { key: 'week', label: 'Week', x: 50, w: 55, orders: '186', note: 'orders this week' },
  { key: 'month', label: 'Month', x: 107, w: 62, orders: '742', note: 'orders this month' },
];
const turn = loop / segments.length;

export const { Hero, Compact } = makeDrawing({
  name: 'segmented-control',
  loop,
  width: 220,
  height: 88,
  scale: 1.7,
  top: 44,
  tracks: {
    thumb: moves(
      loop,
      0.3,
      ...segments.map(
        ({ x, w }, index) =>
          [turn * (index + 1) - 0.3, `translateX(${x}px) scaleX(${w / 46})`] as const
      )
    ),
    ...Object.fromEntries(
      segments.flatMap(({ key }, index) => [
        [key, shown(loop, index === 0 ? 0 : turn * index - 0.3, turn * (index + 1) - 0.3)],
        [`tap-${key}`, pressed(loop, index === 0 ? loop - 0.31 : turn * index - 0.3)],
      ])
    ),
  },
  part: (
    <>
      <Box x={0} y={0} w={171} h={34} look="muted" />
      <rect
        x="0"
        y="2"
        width="46"
        height="30"
        rx="8"
        className="segmented-control-thumb fill-background stroke-input dark:fill-input"
        vectorEffect="non-scaling-stroke"
      />
      {segments.map(({ key, label, x, w, orders, note }) => (
        <g key={key}>
          <Label x={x + w / 2} y={17} anchor="middle" className="fill-muted-foreground">
            {label}
          </Label>
          <g className={`segmented-control-${key}`}>
            <Label x={x + w / 2} y={17} anchor="middle">
              {label}
            </Label>
            <Label x={0} y={66} size={26} className="font-semibold">
              {orders}
            </Label>
            <Quiet x={orders.length * 16 + 8} y={69}>
              {note}
            </Quiet>
          </g>
          <Tap x={x + w / 2} y={30} className={`segmented-control-tap-${key}`} />
        </g>
      ))}
    </>
  ),
  notes: ({ x, y }) =>
    segments.map(({ key, x: start, w }) => (
      <g key={key} className={`segmented-control-${key}`}>
        <Measure from={x(start)} to={x(start + w)} at={18} foot={y(0) - 6} label={String(w)} />
      </g>
    )),
});
