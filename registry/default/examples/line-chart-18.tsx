import { defineChart, dot, lineY, ruleX } from '@tanstack/charts';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Chart } from '@/registry/default/ui/charts';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';

const short = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', timeZone: 'UTC' });
const dateOf = (night: number) => short.format(new Date(Date.UTC(2026, 10, 22 + night)));

// A night without a backup has no number, so the line stays open there.
const nights = [
  45,
  48,
  46,
  44,
  47,
  50,
  46,
  48,
  45,
  46,
  null,
  47,
  53,
  52,
  51,
  55,
  53,
  51,
  53,
  51,
  52,
  null,
  58,
  53,
  54,
  54,
  59,
  57,
  58,
  58,
].map((minutes, night) => ({ night, minutes }));
const failed = nights.filter(({ minutes }) => minutes === null);
const last = nights.length - 1;

const definition = defineChart({
  marks: [
    ruleX(
      failed.map(({ night }) => night),
      { stroke: 'var(--chart-orange)', strokeOpacity: 0.5, strokeDasharray: '3 3' }
    ),
    lineY(nights, { x: 'night', y: 'minutes', stroke: 'var(--chart-petrol)' }),
    dot(failed, { x: 'night', y: () => 4, r: 5, fill: 'var(--chart-orange)' }),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([0, last]),
      axis: { ticks: { values: [0, ...failed.map(({ night }) => night), last], format: dateOf } },
    },
    y: {
      scale: scaleLinear().domain([0, 80]),
      grid: true,
      axis: { ticks: { count: 4, format: (minutes) => `${minutes} min` } },
    },
  },
  focus: 'nearest-x',
  tooltip: {
    use: tooltip,
    items: [
      { id: 'night', label: 'Night', text: ({ datum }) => dateOf(datum.night) },
      {
        id: 'time',
        label: 'Backup',
        text: ({ datum }) => (datum.minutes === null ? 'Failed' : `${datum.minutes} min`),
      },
    ],
  },
});

export function LineChart18() {
  return (
    <Frame className="w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Backup of SRV-02, last 30 nights</FrameTitle>
        <Badge variant="warning">{failed.length} failed</Badge>
      </FrameHeader>
      <FramePanel className="p-4">
        <Chart
          ariaLabel="How long the backup took each night. It failed on December 2 and December 13"
          definition={definition}
          height={230}
        />
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1 text-muted-foreground text-sm">
        Dec 2 and Dec 13 were done again by hand
        <Button size="sm" variant="outline">
          Show the log
        </Button>
      </FrameFooter>
    </Frame>
  );
}
