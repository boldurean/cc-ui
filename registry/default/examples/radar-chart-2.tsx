import { defineChart } from '@tanstack/charts';
import { angleGrid, polar, radialDot, radialGrid } from '@tanstack/charts/polar';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

// The angle is the direction from the access point, the distance is in meters.
const devices = [
  [12, 4],
  [31, 9],
  [48, 14],
  [66, 7],
  [88, 18],
  [104, 11],
  [127, 5],
  [141, 16],
  [163, 22],
  [188, 8],
  [205, 13],
  [219, 19],
  [246, 6],
  [262, 24],
  [287, 12],
  [301, 17],
  [322, 9],
  [345, 21],
].map(([angle = 0, meters = 0], index) => ({ id: `Laptop ${index + 1}`, angle, meters }));

const definition = defineChart({
  marks: [
    polar({
      radiusRatio: 0.9,
      scales: {
        angle: { scale: scaleLinear().domain([0, 360]) },
        radius: { scale: scaleLinear().domain([0, 25]) },
      },
      guides: [
        radialGrid({
          values: [5, 10, 15, 20, 25],
          labels: true,
          labelDx: 4,
          labelFill: 'var(--muted-foreground)',
          labelFontSize: 11,
          format: (value) => `${value} m`,
          stroke: 'var(--border)',
          strokeOpacity: 1,
        }),
        angleGrid({
          values: [0, 90, 180, 270],
          labels: false,
          stroke: 'var(--border)',
          strokeOpacity: 1,
        }),
      ],
      marks: [
        radialDot(devices, {
          angle: 'angle',
          radius: 'meters',
          r: 4.5,
          fill: ({ meters }) => (meters > 20 ? 'var(--chart-orange)' : 'var(--chart-petrol)'),
        }),
      ],
    }),
  ],
  scales: { x: null, y: null },
  tooltip: {
    use: tooltip,
    items: [
      { field: 'id', label: 'Device' },
      { id: 'meters', label: 'Distance', text: ({ datum }) => `${datum.meters} m` },
    ],
  },
});

export function RadarChart2() {
  return <Chart ariaLabel="Laptops around an access point" definition={definition} height={300} />;
}
