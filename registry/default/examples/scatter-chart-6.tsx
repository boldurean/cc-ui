import { defineChart, dot } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { densityContour } from '@tanstack/charts/spatial/density';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

// The same cloud of points on every visit, without a list of three hundred numbers.
const points = Array.from({ length: 300 }, (_, index) => {
  const far = Math.sqrt(-2 * Math.log(((index * 0.7549) % 1) * 0.98 + 0.01));
  const turn = ((index * 0.5698) % 1) * Math.PI * 2;
  const second = index % 3 === 0;
  return {
    id: index,
    size: (second ? 66 : 32) + far * Math.cos(turn) * 9,
    seconds: (second ? 34 : 18) + far * Math.sin(turn) * 5,
  };
});

const definition = defineChart({
  marks: [
    decorative(
      densityContour(points, {
        x: 'size',
        y: 'seconds',
        bandwidth: 18,
        thresholds: 8,
        fill: 'var(--chart-petrol)',
        fillOpacity: 0.1,
        stroke: 'var(--chart-petrol)',
        strokeOpacity: 0.4,
        strokeWidth: 1,
      })
    ),
    dot(points, { x: 'size', y: 'seconds', key: 'id', r: 1.5 }),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([0, 100]),
      axis: { label: 'Size of the backup', ticks: { count: 5, format: (value) => `${value} GB` } },
    },
    y: {
      scale: scaleLinear().domain([0, 50]),
      grid: true,
      axis: { ticks: { count: 5, format: (value) => `${value} s` } },
    },
  },
  tooltip: {
    use: tooltip,
    items: [
      { channel: 'x', label: 'Size', text: ({ xValue }) => `${Math.round(Number(xValue))} GB` },
      { channel: 'y', label: 'Time', text: ({ yValue }) => `${Math.round(Number(yValue))} s` },
    ],
  },
});

export function ScatterChart6() {
  return (
    <Chart
      ariaLabel="Size and time of 300 backups, with lines around the crowded places"
      definition={definition}
      height={300}
    />
  );
}
