import { areaY, defineChart, dot, lineY, ruleY, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Button } from '@/registry/default/ui/button';
import { Chart } from '@/registry/default/ui/charts';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

const full = 95;
const dateIn = (format: Intl.DateTimeFormatOptions) => {
  const { format: write } = new Intl.DateTimeFormat('en', { ...format, timeZone: 'UTC' });
  return (week: number) => write(new Date(Date.UTC(2026, 8, 29 + week * 7)));
};
const short = dateIn({ month: 'short', day: 'numeric' });
const long = dateIn({ month: 'long', day: 'numeric' });

const past = [58, 60, 61, 62, 63, 65, 67, 68, 70, 69, 73, 73, 74].map((share, week) => ({
  week,
  share,
  low: share,
  high: share,
}));
const today = past.length - 1;
const now = past.at(-1)?.share ?? 0;
const next = Array.from({ length: 17 }, (_, step) => ({
  week: today + step,
  share: Math.min(now + step * 1.75, 100),
  low: now + step * 1.1,
  high: Math.min(now + step * 2.5, 100),
}));
const fullAt = (field: 'share' | 'high') =>
  long(next.find((week) => week[field] >= full)?.week ?? today);

const definition = defineChart({
  marks: [
    decorative(
      areaY(next, {
        x: 'week',
        y1: 'low',
        y2: 'high',
        fill: 'var(--chart-petrol)',
        fillOpacity: 0.14,
      })
    ),
    ruleY([full], { stroke: 'var(--chart-orange)', strokeDasharray: '4 3' }),
    lineY(past, { x: 'week', y: 'share', stroke: 'var(--chart-petrol)' }),
    lineY(next, {
      x: 'week',
      y: 'share',
      stroke: 'var(--chart-petrol)',
      strokeDasharray: '4 4',
      lineCap: 'butt',
    }),
    decorative(dot(past.slice(-1), { x: 'week', y: 'share', r: 4.5, fill: 'var(--chart-petrol)' })),
    decorative(
      text([{ week: 0, share: full }], {
        x: 'week',
        y: 'share',
        text: () => `Full at ${full}%`,
        anchor: 'start',
        dx: 4,
        dy: -10,
        fontSize: 12,
        fontWeight: 500,
      })
    ),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([0, 28]),
      axis: {
        ticks: {
          values: [0, today, 20, 28],
          format: (week) => (week === today ? 'Today' : short(week)),
        },
      },
    },
    y: {
      scale: scaleLinear().domain([40, 104]),
      grid: true,
      axis: { ticks: { values: [40, 60, 80, 100], format: (share) => `${share}%` } },
    },
  },
  focus: 'nearest-x',
  tooltip: {
    use: tooltip,
    items: [
      { id: 'week', label: 'Week of', text: ({ datum }) => short(datum.week) },
      { id: 'share', label: 'In use', text: ({ datum }) => `${Math.round(datum.share)}%` },
      {
        id: 'range',
        label: 'Most likely',
        text: ({ datum }) =>
          datum.low === datum.high
            ? null
            : `${Math.round(datum.low)} to ${Math.round(datum.high)}%`,
      },
    ],
  },
});

export function LineChart22() {
  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center px-4 py-0">
        <FrameTitle>When the storage is full</FrameTitle>
      </FrameHeader>
      <FramePanel className="grid @xl:grid-cols-[1fr_11rem] gap-x-6 gap-y-4 p-4">
        <Chart
          ariaLabel={`Storage in use, ${now}% today. It will be full around ${fullAt('share')}`}
          definition={definition}
          height={230}
          initialWidth={426}
        />
        <div className="flex flex-col items-start gap-3 text-muted-foreground text-sm">
          <p>
            <span className="block font-bold text-2xl text-foreground">{fullAt('share')}</span>
            if it goes on like this
          </p>
          <p>{fullAt('high')} at the earliest. New disks need four weeks.</p>
          <Button className="mt-auto" size="sm" variant="outline">
            Order disks
          </Button>
        </div>
      </FramePanel>
    </Frame>
  );
}
