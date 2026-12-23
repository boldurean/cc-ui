import { across, makeDrawing, moves, type Stop, shown } from '@/drawings/kit';
import { lineThrough } from '@/drawings/shapes';
import { Box, Label, Quiet, Rule } from '@/drawings/ui';

// The pointer goes along the line. The closest month answers with its number.
const loop = 8;
const floor = 140;
const months = [
  { month: 'Jul', closed: 212 },
  { month: 'Aug', closed: 188 },
  { month: 'Sep', closed: 246 },
  { month: 'Oct', closed: 291 },
  { month: 'Nov', closed: 274 },
  { month: 'Dec', closed: 318 },
].map((row, index) => ({ ...row, x: 24 + index * 50, y: floor - row.closed / 3.4 }));

const visits = [
  { name: 'Aug', from: 0, to: 2 },
  { name: 'Oct', from: 2, to: 4.2 },
  { name: 'Nov', from: 4.2, to: 7.4 },
].flatMap((visit) =>
  months.filter(({ month }) => month === visit.name).map((at) => ({ ...visit, ...at }))
);

const walk = (place: (at: { x: number; y: number }) => string): Stop[] =>
  moves(loop, 0.35, ...visits.map(({ to, x, y }) => [to, place({ x, y })] as const));

export const { Hero, Compact } = makeDrawing({
  name: 'line-chart',
  loop,
  width: 300,
  height: 162,
  scale: 1.3,
  tracks: {
    guide: walk(({ x }) => across(x)),
    dot: walk(({ x, y }) => across(x, y)),
    ...Object.fromEntries(visits.map(({ name, from, to }) => [name, shown(loop, from, to)])),
  },
  part: (
    <>
      <Rule d={`M0 ${floor}H300M0 ${floor - 50}H300`} />
      {months.map(({ month, x }) => (
        <Quiet anchor="middle" key={month} size={12} x={x} y={floor + 14}>
          {month}
        </Quiet>
      ))}
      <path className="line-chart-guide stroke-draw-line" d={`M0 30V${floor}`} />
      <path
        className="stroke-(--chart-petrol)"
        d={lineThrough(months.map(({ x, y }) => [x, y]))}
        strokeWidth="2"
      />
      <circle
        className="line-chart-dot fill-background stroke-(--chart-petrol)"
        r="4.5"
        strokeWidth="2"
      />
      <g className="line-chart-guide">
        <Box h={26} look="popup" r={8} w={76} x={-38} y={2} />
        {visits.map(({ name, closed }) => (
          <g className={`line-chart-${name}`} key={name}>
            <Quiet size={12} x={-28} y={15}>
              {name}
            </Quiet>
            <Label anchor="end" size={12} x={28} y={15}>
              {closed}
            </Label>
          </g>
        ))}
      </g>
    </>
  ),
});
