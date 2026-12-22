import { areaY, facetChart, lineY } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { Chart } from '@/registry/default/ui/charts';

const load = {
  'SRV-01': [32, 35, 41, 38, 44, 52, 49, 55],
  'SRV-02': [71, 68, 74, 82, 79, 88, 91, 86],
  'SRV-03': [18, 22, 19, 24, 21, 17, 23, 20],
  'SRV-04': [44, 61, 38, 72, 41, 66, 35, 58],
  'SRV-05': [55, 52, 48, 45, 41, 38, 33, 29],
  'SRV-06': [12, 14, 28, 47, 63, 58, 49, 44],
};
const hours = Object.entries(load).flatMap(([server, shares]) =>
  shares.map((share, index) => ({ server, share, hour: 8 + index }))
);

const definition = facetChart(hours, {
  by: 'server',
  minWidth: 180,
  gap: 20,
  label: (server) => `${server}`,
  chart: (rows) => ({
    marks: [
      decorative(
        areaY(rows, { x: 'hour', y: 'share', fill: 'var(--chart-petrol)', fillOpacity: 0.12 })
      ),
      lineY(rows, { x: 'hour', y: 'share', stroke: 'var(--chart-petrol)' }),
    ],
    scales: {
      x: {
        scale: scaleLinear().domain([8, 15]),
        axis: { ticks: { values: [9, 14], format: (hour) => `${hour}:00` } },
      },
      y: {
        scale: scaleLinear().domain([0, 100]),
        grid: true,
        axis: { ticks: { count: 2, format: (share) => `${share}%` } },
      },
    },
  }),
});

export function MultipleCharts1() {
  return (
    <Chart
      ariaLabel="Load of six servers from 8 to 15 o’clock"
      definition={definition}
      height={320}
    />
  );
}
