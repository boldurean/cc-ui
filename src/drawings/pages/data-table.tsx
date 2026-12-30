import {
  beat,
  type Box,
  box,
  circle,
  lineBetween,
  mix,
  part,
  path,
  soft,
} from '@/drawings/geometry';
import { Ink, Label, makePlan, Tint } from '@/drawings/plan';

const rows = [
  { id: 'A', rank: 4, name: 78 },
  { id: 'B', rank: 2, name: 54 },
  { id: 'C', rank: 6, name: 96 },
  { id: 'D', rank: 1, name: 62 },
  { id: 'E', rank: 5, name: 86 },
  { id: 'F', rank: 3, name: 48 },
];
const last = rows.length;
const followed = 'C';
const cell = 28;
const lane = { top: 62, height: 20, left: 74, right: 422 };
const scale = 254;
const bead = 5;
const orders = [
  { name: 'Any order', placeOf: (_: number, index: number) => index + 1 },
  { name: 'Low to high', placeOf: (rank: number) => rank },
  { name: 'High to low', placeOf: (rank: number) => last + 1 - rank },
];
const stays = 1.8;
const slides = 1;
const lag = 0.12;
const takes = stays + slides + lag * (last - 1);

const yOf = (place: number) => lane.top + (place - 1) * cell;
const xOf = (rank: number) => scale + (rank - 1) * cell;
const floor = yOf(last) + lane.height / 2;

const beadsAt = (time: number) => {
  const now = Math.floor(time / takes);
  const [from, to] = [orders.at(now), orders.at((now + 1) % orders.length)];
  return rows.map((row, index) => {
    const start = now * takes + stays + (row.rank - 1) * lag;
    const [old, next] = [from?.placeOf(row.rank, index) ?? 1, to?.placeOf(row.rank, index) ?? 1];
    const share = part(time, start, start + slides);
    const still = 1 - soft(share, 0.02, 0.2) + soft(share, 0.8, 0.98);
    return {
      ...row,
      settled: old === next ? 1 : still,
      x: xOf(row.rank),
      y: yOf(mix(old, next, beat(time, start, slides))),
    };
  });
};

const rowAt = (y: number): Box => ({
  x: lane.left,
  y: y - lane.height / 2,
  w: lane.right - lane.left,
  h: lane.height,
  r: 6,
});

const Row = ({ id, name, settled, x, y }: ReturnType<typeof beadsAt>[number]) => (
  <>
    {id === followed ? <Tint d={box(rowAt(y))} /> : null}
    <Ink as="detail" d={box(rowAt(y))} />
    <Ink as="detail" d={`M${lane.left + 36} ${y}h${name}`} opacity={settled} />
    <Ink d={circle(x, y, bead)} />
    <Label opacity={settled} x={lane.left + 17} y={y}>
      {id}
    </Label>
  </>
);

const goals = [
  path([
    { x: xOf(1), y: yOf(1) },
    { x: xOf(last), y: yOf(last) },
  ]),
  path([
    { x: xOf(1), y: yOf(last) },
    { x: xOf(last), y: yOf(1) },
  ]),
];

const goalOpacity = (time: number, order: number) => {
  const start = order * takes;
  return soft(time, start - 2.5, start - 2.1) * (1 - soft(time, start - 0.1, start + 0.1));
};

const nameOpacity = (time: number, order: number) => {
  const start = order * takes;
  const loops = order === 0 ? soft(time, orders.length * takes - 0.2, orders.length * takes) : 0;
  return Math.max(
    loops,
    soft(time, start - 0.2, start + 0.1) *
      (1 - soft(time, start + stays - 0.1, start + stays + 0.2))
  );
};

const Scale = () => (
  <>
    <Ink as="guide" d={rows.map(({ rank }) => `M${xOf(rank)} 36V${floor + 6}`).join('')} />
    {rows.map((_, index) => (
      <g key={xOf(index + 1)}>
        <Label quiet x={lane.left - 22} y={yOf(index + 1)}>
          {index + 1}
        </Label>
        <Label quiet x={xOf(index + 1)} y={24}>
          {index + 1}
        </Label>
      </g>
    ))}
    <Label quiet x={lane.left - 22} y={24}>
      Place
    </Label>
    <Label quiet anchor="end" x={xOf(1) - 18} y={24}>
      Key
    </Label>
    <Label quiet anchor="start" x={lane.left + 2} y={floor + 24}>
      The same six rows
    </Label>
  </>
);

export const { Hero, Compact, Still } = makePlan({
  loop: orders.length * takes,
  still: takes + 0.6,
  compact: { x: 68, y: 32, width: 360, height: 188 },
  draw: (time) => {
    const beads = beadsAt(time);
    const chain = beads.toSorted((a, b) => a.rank - b.rank);

    return (
      <>
        <Scale />
        {goals.map((goal, index) => (
          <Ink key={goal} as="hidden" d={goal} opacity={goalOpacity(time, index + 1)} />
        ))}
        {beads.map((row) => (
          <Row key={row.id} {...row} />
        ))}
        <Ink
          d={chain
            .slice(1)
            .map((row, index) => lineBetween(chain.at(index) ?? row, row, bead))
            .join('')}
        />
        {orders.map(({ name }, index) => (
          <Label
            key={name}
            opacity={nameOpacity(time, index)}
            x={(xOf(1) + xOf(last)) / 2}
            y={floor + 24}
          >
            {name}
          </Label>
        ))}
      </>
    );
  },
});
