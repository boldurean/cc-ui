import { defineChart, dot } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { linearRegressionY } from '@tanstack/charts/regression';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const servers = [
  [8, 19],
  [12, 21],
  [17, 20],
  [21, 24],
  [26, 23],
  [29, 27],
  [34, 26],
  [38, 31],
  [41, 28],
  [46, 33],
  [51, 31],
  [55, 36],
  [58, 34],
  [63, 39],
  [67, 37],
  [72, 43],
  [76, 40],
  [81, 46],
  [86, 44],
  [93, 51],
].map(([load = 0, heat = 0], index) => ({ id: `SRV-${index + 1}`, load, heat }));

const definition = defineChart({
  marks: [
    decorative(
      linearRegressionY(servers, {
        x: 'load',
        y: 'heat',
        ci: 0.95,
        stroke: 'var(--chart-orange)',
        strokeWidth: 2,
        fill: 'var(--chart-orange)',
        fillOpacity: 0.12,
      })
    ),
    dot(servers, { x: 'load', y: 'heat', key: 'id', r: 4, fillOpacity: 0.8 }),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([0, 100]),
      axis: { label: 'Load', ticks: { count: 5, format: (value) => `${value}%` } },
    },
    y: {
      scale: scaleLinear().domain([10, 60]),
      grid: true,
      axis: { ticks: { count: 5, format: (value) => `${value}°` } },
    },
  },
  tooltip: {
    use: tooltip,
    items: [
      { field: 'id', label: 'Server' },
      { channel: 'x', label: 'Load', text: ({ xValue }) => `${xValue}%` },
      { channel: 'y', label: 'Heat', text: ({ yValue }) => `${yValue}°` },
    ],
  },
});

export function ScatterChart3() {
  return (
    <Chart
      ariaLabel="Heat of 20 servers by load, with the trend"
      definition={definition}
      height={280}
    />
  );
}
