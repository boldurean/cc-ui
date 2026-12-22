import { defineChart, dot } from '@tanstack/charts';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { Chart } from '@/registry/default/ui/charts';
import { still } from './still';

/** A number between 0 and 1 that looks random and is the same on the server and in the browser. */
const chance = (seed: number) => {
  const wave = Math.sin(seed * 12.9898) * 43758.5453;
  return wave - Math.floor(wave);
};
// Most tickets are short and quick, so the dots crowd in one corner.
const tickets = Array.from({ length: 220 }, (_, index) => {
  const size = chance(index + 1) ** 2.4;
  return {
    id: index,
    words: 12 + size * 150 + chance(index + 300) * 26,
    hours: 2 + size * 24 + chance(index + 600) * (5 + size * 10),
  };
});

const dotsOf = (fillOpacity: number, r: number) =>
  defineChart({
    marks: [
      dot(tickets, {
        x: 'words',
        y: 'hours',
        key: 'id',
        r,
        fill: 'var(--chart-petrol)',
        fillOpacity,
      }),
    ],
    scales: {
      x: { scale: scaleLinear().domain([0, 190]), axis: { ticks: { count: 3 } } },
      y: { scale: scaleLinear().domain([0, 40]), grid: true, axis: { ticks: { count: 3 } } },
    },
    ...still,
  });
const solidDots = dotsOf(1, 6);
const paleDots = dotsOf(0.3, 4);

export const SolidDots = () => (
  <Chart
    ariaLabel="Solid dots that run into one spot"
    className="w-full"
    definition={solidDots}
    height={180}
  />
);
export const PaleDots = () => (
  <Chart
    ariaLabel="Pale dots that show where the crowd is"
    className="w-full"
    definition={paleDots}
    height={180}
  />
);
