import { defineChart } from '@tanstack/charts';
import { contour } from '@tanstack/charts/spatial/contour';
import { Chart } from '@/registry/default/ui/charts';

const width = 48;
const height = 24;
const near = (x: number, y: number, size: number) => Math.exp(-(x * x + y * y) / size);

// One number for each spot on the floor: 21° in the room, more behind the racks.
const heat = Array.from({ length: width * height }, (_, index) => {
  const x = index % width;
  const y = Math.floor(index / width);
  return (
    21 + near(x - 12, y - 8, 60) * 14 + near(x - 30, y - 15, 90) * 18 + near(x - 42, y - 6, 30) * 9
  );
});
const steps = [23, 26, 29, 32, 35, 38];

const definition = defineChart({
  marks: [
    contour(heat, {
      width,
      height,
      value: (degrees) => degrees,
      thresholds: steps,
      smooth: true,
      fill: ({ value }) =>
        `color-mix(in oklab, var(--chart-orange) ${(value - 20) * 5}%, var(--background))`,
      stroke: 'var(--background)',
      strokeWidth: 1,
    }),
  ],
  scales: { x: null, y: null },
});

export function Heatmap3() {
  return (
    <Chart
      ariaLabel="Heat in the server room, seen from above. The hottest place is 39°"
      definition={definition}
      height={280}
    />
  );
}
