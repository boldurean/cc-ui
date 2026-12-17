import { across, makeDrawing, moves, pressed, shown } from '@/drawings/kit';
import { Framed, Quiet, Rule, Tap, Text } from '@/drawings/ui';

// A press on a column name, and every row glides to its new place.
const loop = 7;
const sort = 2;
const back = 6;
const glide = 0.7;
const lane = 34;
const top = 56;
const edge = 284;
const height = 38 + lane * 5;

// Where each row stands before the press, and after it.
const rows = [
  { id: 'laptops', name: 'Laptops', stock: '8', from: 0, to: 3 },
  { id: 'cables', name: 'Patch cables', stock: '340', from: 1, to: 0 },
  { id: 'monitors', name: 'Monitors', stock: '31', from: 2, to: 2 },
  { id: 'fiber', name: 'Fiber cables', stock: '96', from: 3, to: 1 },
];

const glides = Object.fromEntries(
  rows.map(({ id, from, to }) => [
    id,
    moves(loop, glide, [sort, across(0, from * lane)], [back, across(0, to * lane)]),
  ])
);

export const { Hero, Compact } = makeDrawing({
  name: 'data-table',
  loop,
  width: 300,
  height,
  scale: 1.25,
  tracks: {
    ...glides,
    press: pressed(loop, sort),
    arrow: shown(loop, sort, back),
  },
  part: (
    <>
      <Framed h={height} sheet={lane * 4 + 36} w={300} x={0} y={0} />
      <Quiet className="font-medium" size={13} x={16} y={22}>
        Part
      </Quiet>
      <Quiet anchor="end" className="font-medium" size={13} x={edge} y={22}>
        In stock
      </Quiet>
      <path
        className="data-table-arrow stroke-foreground"
        d="M222 17v10M218 23l4 4l4 -4"
        strokeLinecap="round"
        strokeWidth="1.5"
      />
      <Rule
        d={`M4 39.5h292M4 ${39.5 + lane}h292M4 ${39.5 + lane * 2}h292M4 ${39.5 + lane * 3}h292`}
      />
      {rows.map(({ id, name, stock }) => (
        <g className={`data-table-${id}`} key={id}>
          <Text x={16} y={top}>
            {name}
          </Text>
          <Text anchor="end" x={edge} y={top}>
            {stock}
          </Text>
        </g>
      ))}
      <Quiet size={13} x={16} y={height - 17}>
        4 parts
      </Quiet>
      <Tap className="data-table-press" x={262} y={24} />
    </>
  ),
});
