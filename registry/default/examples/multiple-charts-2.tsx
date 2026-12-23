import { areaY, barY, defineChart, dot, lineY, rect, ruleX } from '@tanstack/charts';
import { focusDisabled } from '@tanstack/charts/focus/disabled';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { tooltip } from '@tanstack/charts/tooltip';
import type { ReactNode } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Chart } from '@/registry/default/ui/charts';
import {
  Frame,
  FrameDescription,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';

const chartOf = (values: number[], color: string) => {
  const points = values.map((value, index) => ({ index, value }));
  const low = Math.min(...values);
  const high = Math.max(...values);
  const room = (high - low) * 0.2;

  return defineChart({
    marks: [
      areaY(points, { x: 'index', y: 'value', y1: low - room, fill: color, fillOpacity: 0.12 }),
      lineY(points, { x: 'index', y: 'value', stroke: color, strokeWidth: 1.5 }),
      dot(points.slice(-1), { x: 'index', y: 'value', r: 2.5, fill: color }),
    ],
    scales: {
      x: { scale: scaleLinear, axis: false },
      y: { scale: scaleLinear().domain([low - room, high + room]), axis: false },
    },
    margin: 4,
    focus: focusDisabled,
    keyboard: false,
  });
};

// Only the number that goes the wrong way is orange.
const figures = [
  {
    name: 'New tickets',
    now: '236',
    values: [288, 301, 276, 264, 290, 271, 258, 262, 249, 255, 241, 236],
  },
  {
    name: 'First answer',
    now: '22 min',
    values: [41, 38, 39, 33, 35, 30, 31, 27, 26, 24, 25, 22],
  },
  {
    name: 'Uptime',
    now: '99.98%',
    values: [99.2, 99.5, 99.4, 99.7, 99.6, 99.8, 99.7, 99.9, 99.8, 99.9, 99.9, 99.98],
  },
  {
    name: 'Open repairs',
    now: '19',
    values: [9, 8, 11, 10, 12, 11, 14, 13, 15, 17, 16, 19],
    color: 'var(--chart-orange)',
  },
].map(({ values, color = 'var(--chart-petrol)', ...figure }) => ({
  ...figure,
  before: values.at(0),
  definition: chartOf(values, color),
}));

const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const tickets = Object.entries({
  Dublin: [212, 188, 246, 291, 274, 318],
  Leeds: [164, 171, 158, 183, 196, 181],
  Bristol: [121, 98, 134, 118, 142, 127],
  Cork: [74, 81, 69, 92, 88, 103],
}).flatMap(([site, counts]) =>
  counts.map((count, index) => ({ site, count, month: months.at(index) ?? '' }))
);

const bySite = defineChart({
  marks: [
    lineY(
      tickets.filter(({ site }) => site !== 'Dublin'),
      { x: 'month', y: 'count', z: 'site', stroke: 'var(--chart-gray)', strokeOpacity: 0.5 }
    ),
    lineY(
      tickets.filter(({ site }) => site === 'Dublin'),
      { x: 'month', y: 'count', z: 'site', stroke: 'var(--chart-petrol)', strokeWidth: 2.5 }
    ),
  ],
  scales: {
    x: { scale: () => scalePoint<string>().domain(months) },
    y: { scale: scaleLinear().domain([0, 350]), grid: true, axis: { ticks: { count: 4 } } },
  },
  focus: 'group-x',
  tooltip,
});

const week = [
  { day: 'Mon', tickets: 64 },
  { day: 'Tue', tickets: 58 },
  { day: 'Wed', tickets: 71 },
  { day: 'Thu', tickets: 43 },
  { day: 'Fri', tickets: 0 },
];

const byDay = defineChart({
  marks: [
    barY(week, {
      x: 'day',
      y: 'tickets',
      fill: ({ day }) => (day === 'Thu' ? 'var(--chart-petrol)' : 'var(--chart-soft)'),
      maxThickness: 36,
      radius: { end: 4 },
    }),
  ],
  scales: {
    x: { scale: () => scaleBand<string>().padding(0.2) },
    y: { scale: scaleLinear().domain([0, 80]), grid: true, axis: { ticks: { count: 3 } } },
  },
  focus: 'group-x',
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { channel: 'x', label: 'Day' },
      { channel: 'y', label: 'Tickets' },
    ],
  },
});

const goal = 30;
const waits = [
  { from: 0, to: 10, tickets: 42 },
  { from: 10, to: 20, tickets: 68 },
  { from: 20, to: 30, tickets: 51 },
  { from: 30, to: 40, tickets: 19 },
  { from: 40, to: 50, tickets: 11 },
  { from: 50, to: 60, tickets: 6 },
].map((step) => ({ ...step, state: step.to <= goal ? 'In time' : 'Too late' }));

const byWait = defineChart({
  marks: [
    rect(waits, {
      x1: 'from',
      x2: 'to',
      y1: () => 0,
      y2: 'tickets',
      color: 'state',
      inset: 1,
      radius: 3,
      states: [{ when: { focus: 'primary' }, style: { stroke: 'var(--ring)', strokeWidth: 2 } }],
    }),
    ruleX([goal], { stroke: 'var(--foreground)', strokeDasharray: '4 3' }),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([0, 60]),
      axis: { ticks: { values: [0, 30, 60], format: (minutes) => `${minutes} min` } },
    },
    y: { scale: scaleLinear().domain([0, 80]), grid: true, axis: { ticks: { count: 3 } } },
  },
  color: {
    domain: ['In time', 'Too late'],
    range: ['var(--chart-petrol)', 'var(--chart-orange)'],
  },
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { id: 'wait', label: 'Wait', text: ({ datum }) => `${datum.from} to ${datum.to} min` },
      { field: 'tickets', label: 'Tickets' },
    ],
  },
});

const Figures = () => (
  <dl className="grid grid-cols-2 @3xl:grid-cols-4 gap-px bg-border">
    {figures.map(({ name, now, before, definition }) => (
      <div className="flex min-w-0 flex-wrap items-end gap-x-4 bg-background p-4" key={name}>
        <dt className="w-full text-muted-foreground text-sm">{name}</dt>
        <dd className="font-semibold text-2xl tabular-nums">{now}</dd>
        <dd className="@max-md:w-full min-w-0 @md:flex-1">
          <Chart
            ariaLabel={`${name} over 12 weeks, from ${before} to ${now}`}
            className="ms-auto @max-md:ms-0 max-w-36"
            definition={definition}
            height={40}
            initialWidth={144}
          />
        </dd>
      </div>
    ))}
  </dl>
);

type PartProps = { title: string; note: string; badge?: ReactNode; children: ReactNode };

const Part = ({ title, note, badge, children }: PartProps) => (
  <div className="grid min-w-0 content-start gap-3 bg-background p-4 @3xl:first:col-span-2 @5xl:first:col-span-1">
    <div className="flex items-start justify-between gap-2 text-sm">
      <div>
        <p className="font-medium">{title}</p>
        <p className="text-muted-foreground">{note}</p>
      </div>
      {badge}
    </div>
    {children}
  </div>
);

export function MultipleCharts2() {
  return (
    <Frame className="@container w-full">
      <FrameHeader className="px-4">
        <FrameTitle>Help desk</FrameTitle>
        <FrameDescription>This week, Thursday 14:00</FrameDescription>
      </FrameHeader>
      <FramePanel className="grid gap-px overflow-hidden bg-border p-0">
        <Figures />
        <div className="grid @3xl:grid-cols-2 @5xl:grid-cols-[2fr_1fr_1fr] gap-px bg-border">
          <Part note="Dublin in color, each month" title="New tickets by site">
            <Chart
              ariaLabel="New tickets by month at four sites. Dublin has the most, 318 in December"
              definition={bySite}
              height={240}
            />
          </Part>
          <Part note="Today in color" title="New tickets by day">
            <Chart
              ariaLabel="New tickets by day this week. 43 today so far"
              definition={byDay}
              height={240}
              initialWidth={312}
            />
          </Part>
          <Part
            badge={<Badge variant="success">82% in time</Badge>}
            note="Our goal is 30 minutes"
            title="First answer"
          >
            <Chart
              ariaLabel="How long 197 tickets waited. 161 had an answer within 30 minutes"
              definition={byWait}
              height={240}
              initialWidth={312}
            />
          </Part>
        </div>
      </FramePanel>
      <FrameFooter className="px-4 py-3 text-muted-foreground text-sm">
        Three repairs more than last week, the rest goes well
      </FrameFooter>
    </Frame>
  );
}
