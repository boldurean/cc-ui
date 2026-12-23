import { across, makeDrawing, moves } from '@/drawings/kit';
import { Label, Quiet } from '@/drawings/ui';

// The longest goes first: the bars change places until they run down like stairs.
const loop = 8;
const row = 32;
const reasons = [
  { name: 'wifi', words: 'No Wi-Fi', tickets: 71, rank: 2 },
  { name: 'password', words: 'Password', tickets: 148, rank: 0 },
  { name: 'printer', words: 'Printer', tickets: 54, rank: 3 },
  { name: 'laptop', words: 'Slow laptop', tickets: 96, rank: 1 },
].map((reason, index) => ({ ...reason, index }));

export const { Hero, Compact } = makeDrawing({
  name: 'bar-chart',
  loop,
  width: 300,
  height: reasons.length * row,
  scale: 1.35,
  tracks: Object.fromEntries(
    reasons.map(({ name, index, rank }) => [
      name,
      moves(loop, 0.7, [2.2, across(0, 0)], [6.8, across(0, (rank - index) * row)]),
    ])
  ),
  part: reasons.map(({ name, words, tickets, index }) => (
    <g className={`bar-chart-${name}`} key={name}>
      <Quiet anchor="end" size={13} x={76} y={(index + 0.5) * row}>
        {words}
      </Quiet>
      <rect
        className="fill-(--chart-petrol)"
        height={18}
        rx={4}
        width={tickets * 1.2}
        x={86}
        y={index * row + 7}
      />
      <Label size={13} x={94 + tickets * 1.2} y={(index + 0.5) * row}>
        {tickets}
      </Label>
    </g>
  )),
});
