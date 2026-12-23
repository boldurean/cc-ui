import { areaY, defineChart, lineY } from '@tanstack/charts';
import { crosshair } from '@tanstack/charts/crosshair';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scaleUtc } from '@tanstack/charts/scales/time';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const used = [21, 24, 26, 31, 33, 38, 44, 46, 51, 57, 63, 68].map((terabytes, index) => ({
  month: new Date(Date.UTC(2026, index)),
  terabytes,
}));

const monthName = new Intl.DateTimeFormat('en-US', { month: 'long', timeZone: 'UTC' });

const definition = defineChart({
  marks: [
    crosshair({ x: true, y: false }),
    decorative(areaY(used, { x: 'month', y: 'terabytes', fillOpacity: 0.12 })),
    lineY(used, { x: 'month', y: 'terabytes' }),
  ],
  scales: {
    x: { scale: scaleUtc },
    y: {
      scale: scaleLinear().domain([0, 80]),
      grid: true,
      axis: { ticks: { count: 4, format: (value) => `${value} TB` } },
    },
  },
  focus: 'nearest-x',
  tooltip: {
    use: tooltip,
    items: [
      { channel: 'x', label: 'Month', text: ({ xValue }) => monthName.format(xValue) },
      { channel: 'y', label: 'In use', text: ({ yValue }) => `${yValue} TB` },
    ],
  },
});

export function AreaChart1() {
  return <Chart ariaLabel="Used storage by month" definition={definition} height={240} />;
}
