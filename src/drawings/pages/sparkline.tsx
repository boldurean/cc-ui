import { makeDrawing, shown, type Stop } from '@/drawings/kit';
import { lineThrough, type Point } from '@/drawings/shapes';
import { Box, Label, Quiet, Rule } from '@/drawings/ui';

// Three servers in a list. New values come in on the right, and the lines move on without a stop.
const loop = 9;
const step = 12;
const columns = 10;
const servers = [
  { server: 'SRV-01', shares: [30, 38, 34, 46, 40, 52, 44, 36, 42, 34], color: 'petrol' },
  { server: 'SRV-02', shares: [70, 78, 72, 88, 80, 92, 84, 90, 76, 82], color: 'orange' },
  { server: 'SRV-03', shares: [22, 18, 26, 20, 24, 16, 22, 28, 20, 24], color: 'petrol' },
].map((row, index) => ({ ...row, y: index * 44 }));
const strokes: Record<string, string> = {
  petrol: 'stroke-(--chart-petrol)',
  orange: 'stroke-(--chart-orange)',
};

// The values are there twice, one after the other. After one round the picture is the same again.
const pointsOf = (shares: readonly number[]) => {
  const low = Math.min(...shares);
  const range = Math.max(...shares) - low;
  return [...shares, ...shares, ...shares.slice(0, 2)].map((share, index): Point => [
    index * step,
    32 - ((share - low) / range) * 20,
  ]);
};
const roll: Stop[] = [
  [0, 'transform:translateX(0px);animation-timing-function:linear'],
  [loop, `transform:translateX(${-columns * step}px);animation-timing-function:linear`],
];
const readings = [
  { name: 'first', at: 0, from: 0, to: 2.9 },
  { name: 'second', at: 3, from: 2.9, to: 5.8 },
  { name: 'third', at: 6, from: 5.8, to: 8.7 },
];

export const { Hero, Compact } = makeDrawing({
  name: 'sparkline',
  loop,
  width: 270,
  height: 132,
  scale: 1.45,
  tracks: {
    roll,
    ...Object.fromEntries(readings.map(({ name, from, to }) => [name, shown(loop, from, to)])),
  },
  part: (
    <>
      <Box h={132} look="page" r={12} w={270} x={0} y={0} />
      <Rule d="M0 44H270M0 88H270" />
      {servers.map(({ server, shares, color, y }) => (
        <g key={server} transform={`translate(0 ${y})`}>
          <Quiet size={13} x={14} y={22}>
            {server}
          </Quiet>
          <svg height={44} overflow="hidden" width={columns * step} x={84}>
            <g className="sparkline-roll">
              <path
                className={strokes[color]}
                d={lineThrough(pointsOf(shares))}
                strokeWidth="1.75"
              />
            </g>
          </svg>
          {readings.map(({ name, at }) => (
            <Label anchor="end" className={`sparkline-${name}`} key={name} size={13} x={256} y={22}>
              {`${shares.at(at)}%`}
            </Label>
          ))}
        </g>
      ))}
    </>
  ),
});
