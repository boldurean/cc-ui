import { cell, defineChart } from '@tanstack/charts';
import { scaleBand } from '@tanstack/charts/scales/band';
import { Chart } from '@/registry/default/ui/charts';
import { still } from './still';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const load = {
  'Room A': [82, 64, 91, 77, 38],
  'Room B': [55, 71, 68, 49, 22],
  'Room C': [31, 44, 59, 62, 17],
  'Room D': [12, 28, 35, 41, 9],
};
const steps = ['1', '2', '3', '4', '5'];
const cells = Object.entries(load).flatMap(([room, shares]) =>
  shares.map((share, index) => ({
    room,
    day: days.at(index) ?? '',
    step: steps.at(Math.min(4, Math.floor(share / 20))) ?? '1',
  }))
);

const cellsIn = (range: readonly string[]) =>
  defineChart({
    marks: [
      cell(cells, {
        x: 'day',
        y: 'room',
        key: ({ room, day }) => `${room} ${day}`,
        inset: 1,
        radius: 4,
        color: 'step',
      }),
    ],
    scales: { x: { scale: () => scaleBand<string>().domain(days) }, y: { scale: scaleBand } },
    color: { domain: steps, range },
    ...still,
  });
const rainbow = cellsIn(
  ['sky', 'orange', 'teal', 'amber', 'petrol'].map((name) => `var(--chart-${name})`)
);
const shades = cellsIn(
  [8, 28, 50, 74, 100].map(
    (part) => `color-mix(in oklab, var(--chart-petrol) ${part}%, var(--background))`
  )
);

export const RainbowCells = () => (
  <Chart
    ariaLabel="Cells in five different colors"
    className="w-full"
    definition={rainbow}
    height={180}
  />
);
export const ShadedCells = () => (
  <Chart
    ariaLabel="Cells in five shades of one color"
    className="w-full"
    definition={shades}
    height={180}
  />
);
