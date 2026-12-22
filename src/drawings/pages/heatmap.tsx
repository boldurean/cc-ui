import { across, makeDrawing, moves, shown } from '@/drawings/kit';
import { Box, Label, Quiet } from '@/drawings/ui';

// A week of tickets. The strong colors are the busy hours, and pointing at one says how busy.
const loop = 8;
const cell = 32;
const days = [
  { day: 'Mon', tickets: [6, 22, 31, 18, 12, 9, 5] },
  { day: 'Tue', tickets: [4, 14, 19, 12, 10, 8, 3] },
  { day: 'Wed', tickets: [5, 12, 16, 11, 14, 24, 6] },
  { day: 'Thu', tickets: [3, 11, 14, 9, 8, 7, 2] },
];
const hours = ['8:00', '10:00', '12:00', '14:00'];

const visits = [
  { name: 'first', column: 2, row: 0, words: '31 tickets', from: 0, to: 2.4 },
  { name: 'second', column: 5, row: 2, words: '24 tickets', from: 2.4, to: 4.8 },
  { name: 'third', column: 1, row: 1, words: '14 tickets', from: 4.8, to: 7.5 },
];

export const { Hero, Compact } = makeDrawing({
  name: 'heatmap',
  loop,
  width: 270,
  height: 156,
  scale: 1.4,
  tracks: {
    at: moves(
      loop,
      0.35,
      ...visits.map(({ column, row, to }) => [to, across(column * cell, row * cell)] as const)
    ),
    ...Object.fromEntries(visits.map(({ name, from, to }) => [name, shown(loop, from, to)])),
  },
  part: (
    <>
      {days.map(({ day, tickets }, row) => (
        <g key={day}>
          <Quiet size={12} x={0} y={(row + 0.5) * cell}>
            {day}
          </Quiet>
          {tickets.map((count, column) => (
            <rect
              className="fill-(--chart-petrol)"
              fillOpacity={0.08 + (count / 31) * 0.92}
              height={cell - 3}
              // The seven hours of a day never change places.
              key={`${day} ${column + 8}`}
              rx={5}
              width={cell - 3}
              x={36 + column * cell}
              y={row * cell}
            />
          ))}
        </g>
      ))}
      {hours.map((hour, index) => (
        <Quiet anchor="middle" key={hour} size={12} x={50 + index * 2 * cell} y={4 * cell + 12}>
          {hour}
        </Quiet>
      ))}
      <g className="heatmap-at">
        <rect
          className="stroke-foreground"
          height={cell + 1}
          rx={7}
          strokeWidth="1.5"
          width={cell + 1}
          x={34}
          y={-2}
        />
        <Box h={26} look="popup" r={8} w={76} x={12} y={36} />
        {visits.map(({ name, words }) => (
          <Label anchor="middle" className={`heatmap-${name}`} key={name} size={12} x={50} y={49}>
            {words}
          </Label>
        ))}
      </g>
    </>
  ),
});
