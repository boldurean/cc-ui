import { type Box, box, journey, soft, type Spot } from '@/drawings/geometry';
import { Clip, Ink, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const [pitch, cell, gap] = [34, 30, 4];
const field: Spot = { x: 68, y: 44 };
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const hours = ['9', '10', '11', '12', '13', '14', '15', '16', '17'];
const legend = ['20', '15', '10', '5'];
const tickets = [
  [20, 20, 15, 10, 5, 10, 15, 10, 5],
  [15, 20, 20, 10, 5, 10, 15, 10, 5],
  [10, 15, 10, 10, 5, 5, 10, 10, 5],
  [10, 15, 15, 10, 5, 10, 20, 15, 10],
  [15, 15, 10, 5, 5, 5, 10, 5, 5],
];

const cellAt = (column: number, row: number): Spot => ({
  x: field.x + column * pitch,
  y: field.y + row * pitch,
});
const swatchAt = (step: number): Spot => ({ x: 408, y: field.y + (step * 4 * pitch) / 3 });

const linesIn = ({ x, y }: Spot, count: number) =>
  Array.from({ length: count }, (_, index) => ((index + 0.5) * 2 * cell) / count)
    .map((sum) => {
      const [low, high] = [Math.max(sum - cell, 0), Math.min(sum, cell)];
      return `M${x + high} ${y + sum - high}L${x + low} ${y + sum - low}`;
    })
    .join('');

const lines = [
  ...tickets.flatMap((row, index) =>
    row.map((count, column) => linesIn(cellAt(column, index), count))
  ),
  ...legend.map((count, step) => linesIn(swatchAt(step), Number(count))),
].join('');

const each = 1.9;
const reads = [
  { cell: cellAt(6, 1), swatch: swatchAt(1) },
  { cell: cellAt(8, 4), swatch: swatchAt(3) },
  { cell: cellAt(3, 2), swatch: swatchAt(2) },
  { cell: cellAt(1, 0), swatch: swatchAt(0) },
].map((read, index) => ({ ...read, at: (index + 1) * each - 0.5 }));
const cells = reads.map((read) => ({ ...read.cell, at: read.at }));
const swatches = reads.map((read) => ({ ...read.swatch, at: read.at + 0.35, takes: 0.5 }));

const slot = ({ x, y }: Spot): Box => ({
  x: x - gap,
  y: y - gap,
  w: cell + 2 * gap,
  h: cell + 2 * gap,
  r: 8,
});

type NamesProps = {
  names: readonly string[];
  placeOf: (index: number) => Spot;
  read: Spot;
  anchor?: 'start' | 'end';
};

const Names = ({ names, placeOf, read, anchor }: NamesProps) =>
  names.map((name, index) => {
    const { x, y } = placeOf(index);
    const far = soft(Math.hypot(x - read.x, y - read.y), 0.3 * pitch, 0.7 * pitch);
    return (
      <Label key={name} anchor={anchor} x={x} y={y} opacity={1 - 0.3 * far}>
        {name}
      </Label>
    );
  });

export const { Hero, Compact } = makePlan({
  loop: each * reads.length,
  still: 0.1,
  compact: { x: 6, y: 2, width: 466, height: 224 },
  draw: (time, id) => {
    const place = journey(time, cellAt(1, 0), cells);
    const match = journey(time, swatchAt(0), swatches);
    const middle = { x: place.x + cell / 2, y: place.y + cell / 2 };
    const slots = `${box(slot(place))}${box(slot(match))}`;
    const row = { ...slot(place), x: field.x - 56, w: 56 + hours.length * pitch };
    const column = { ...slot(place), y: field.y - 36, h: 36 + days.length * pitch };

    return (
      <>
        <Clip id={`${id}-slots`} d={slots} />
        <Tint d={box(row)} />
        <Tint d={box(column)} />
        <Ink d={lines} opacity={0.42} />
        <Solid d={slots} />
        <Tint d={slots} opacity={2} />
        <Ink clip={`${id}-slots`} d={lines} opacity={0.85} />
        <Names
          anchor="end"
          names={days}
          placeOf={(index) => ({ x: 42, y: cellAt(0, index).y + cell / 2 })}
          read={{ x: 42, y: middle.y }}
        />
        <Names
          names={hours}
          placeOf={(index) => ({ x: cellAt(index, 0).x + cell / 2, y: 16 })}
          read={{ x: middle.x, y: 16 }}
        />
        <Names
          anchor="start"
          names={legend}
          placeOf={(index) => ({ x: match.x + cell + 14, y: swatchAt(index).y + cell / 2 })}
          read={{ x: match.x + cell + 14, y: match.y + cell / 2 }}
        />
        <Label quiet x={match.x + cell / 2} y={16}>
          Tickets
        </Label>
        <Label note quiet x={field.x + (hours.length * pitch - gap) / 2} y={232}>
          One line for every ticket
        </Label>
      </>
    );
  },
});
