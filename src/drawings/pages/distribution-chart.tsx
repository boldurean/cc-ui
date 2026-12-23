import { makeDrawing, type Stop } from '@/drawings/kit';
import { Quiet, Rule } from '@/drawings/ui';

// Every ticket drops into the column of its time. The heap shows what is usual.
const loop = 9;
const floor = 128;
const size = 18;
const columns = [
  { minutes: '10', count: 2 },
  { minutes: '20', count: 5 },
  { minutes: '30', count: 6 },
  { minutes: '40', count: 3 },
  { minutes: '50', count: 1 },
  { minutes: '60', count: 1 },
].map((column, index) => ({ ...column, x: 28 + index * 48 }));

const tickets = columns.flatMap(({ minutes, count, x }) =>
  Array.from({ length: count }, (_, place) => ({
    name: `t${minutes}-${place + 1}`,
    late: minutes === '50' || minutes === '60',
    x,
    y: floor - size / 2 - 2 - place * (size + 1),
    place,
  }))
);

// From the bottom up, and within a row from here and there.
const order = tickets
  .map(({ name, place, x }) => ({ name, turn: place * 1000 + ((x * 7) % 41) }))
  .toSorted((a, b) => a.turn - b.turn)
  .map(({ name }) => name);

const at = (y: number, opacity: number) => `transform:translateY(${y}px);opacity:${opacity}`;
const dropOf = (name: string, y: number): Stop[] => {
  const start = 3 + order.indexOf(name) * 0.18;
  return [
    [0, at(0, 1)],
    [2.6, at(0, 1)],
    [2.8, at(0, 0)],
    [2.81, at(-y, 0)],
    [start, at(-y, 0)],
    [start + 0.05, at(-y, 1)],
    [start + 0.45, at(0, 1)],
    [loop, at(0, 1)],
  ];
};

export const { Hero, Compact } = makeDrawing({
  name: 'distribution-chart',
  loop,
  width: 300,
  height: 150,
  scale: 1.4,
  tracks: Object.fromEntries(tickets.map(({ name, y }) => [name, dropOf(name, y)])),
  part: (
    <>
      <Rule d={`M0 ${floor}H296`} />
      {tickets.map(({ name, x, y, late }) => (
        <g className={`distribution-chart-${name}`} key={name}>
          <circle
            className={late ? 'fill-(--chart-orange)' : 'fill-(--chart-petrol)'}
            cx={x}
            cy={y}
            r={size / 2}
          />
        </g>
      ))}
      {columns.map(({ minutes, x }) => (
        <Quiet anchor="middle" key={minutes} size={12} x={x} y={floor + 14}>
          {`${minutes} min`}
        </Quiet>
      ))}
    </>
  ),
});
