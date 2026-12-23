import { areaY, defineChart, dot, lineY } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'];
const past = [38, 41, 45, 52, 56, 63].map((share, month) => ({
  month,
  share,
  low: share,
  high: share,
}));
const today = past.slice(-1);
// The further away, the less sure it is, so the space between low and high grows.
const next = [0, 1, 2, 3, 4, 5].map((step) => ({
  month: 5 + step,
  share: Math.round(63 + step * 4.6),
  low: Math.round(63 + step * 2.4),
  high: Math.round(63 + step * 7.2),
}));

const definition = defineChart({
  marks: [
    decorative(
      areaY(next, {
        x: 'month',
        y1: 'low',
        y2: 'high',
        fill: 'var(--chart-petrol)',
        fillOpacity: 0.14,
      })
    ),
    lineY(past, { x: 'month', y: 'share', stroke: 'var(--chart-petrol)' }),
    lineY(next, {
      x: 'month',
      y: 'share',
      stroke: 'var(--chart-petrol)',
      strokeDasharray: '4 4',
      lineCap: 'butt',
    }),
    decorative(dot(today, { x: 'month', y: 'share', r: 4.5, fill: 'var(--chart-petrol)' })),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([0, 10]),
      axis: {
        ticks: {
          values: [0, 5, 10],
          format: (month) => (month === 5 ? 'Today' : (months.at(month) ?? '')),
        },
      },
    },
    y: {
      scale: scaleLinear().domain([0, 100]),
      grid: true,
      axis: { ticks: { count: 5, format: (share) => `${share}%` } },
    },
  },
  focus: 'nearest-x',
  tooltip: {
    use: tooltip,
    items: [
      { id: 'month', label: 'Month', text: ({ datum }) => months.at(datum.month) ?? '' },
      { id: 'share', label: 'Storage', text: ({ datum }) => `${datum.share}%` },
      {
        id: 'range',
        label: 'Most likely',
        text: ({ datum }) => (datum.low === datum.high ? null : `${datum.low} to ${datum.high}%`),
      },
    ],
  },
});

export function LineChart20() {
  return (
    <Chart
      ariaLabel="Storage in use, 63% today. It will be between 75% and 99% in May"
      definition={definition}
      height={260}
    />
  );
}
