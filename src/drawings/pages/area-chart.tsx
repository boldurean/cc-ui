import { hidden, makeDrawing, type Stop, shown } from '@/drawings/kit';
import { areaUnder, lineThrough, type Point } from '@/drawings/shapes';
import { Label, Quiet, Rule } from '@/drawings/ui';

// Twelve weeks of backups. The disk fills up from left to right, and the number goes with it.
const loop = 9;
const floor = 136;
const shares = [51, 53, 55, 60, 62, 65, 67, 71, 73, 76, 80, 82];
const points = shares.map((share, index): Point => [index * 26, floor - share * 1.1]);

const cut = (rest: number, opacity = 1) =>
  `clip-path:inset(-4px ${rest}% 0 -4px);opacity:${opacity}`;
const fill: Stop[] = [
  [0, cut(0)],
  [2.8, cut(0)],
  [3, cut(0, 0)],
  [3.01, cut(92, 0)],
  [3.2, cut(92)],
  [4.4, cut(64)],
  [5.6, cut(36)],
  [7, cut(0)],
  [loop, cut(0)],
];

export const { Hero, Compact } = makeDrawing({
  name: 'area-chart',
  loop,
  width: 300,
  height: 158,
  scale: 1.35,
  tracks: {
    fill,
    end: hidden(loop, 2.8, 6.8),
    first: shown(loop, 3, 4.2),
    second: shown(loop, 4.2, 5.6),
    third: shown(loop, 5.6, 6.8),
  },
  part: (
    <>
      <Label x={0} y={8}>
        Backup storage
      </Label>
      {[
        { track: 'end', share: '82%' },
        { track: 'first', share: '55%' },
        { track: 'second', share: '65%' },
        { track: 'third', share: '73%' },
      ].map(({ track, share }) => (
        <Label anchor="end" className={`area-chart-${track}`} key={track} x={286} y={8}>
          {share}
        </Label>
      ))}
      <Rule d={`M0 ${floor}H286M0 ${floor - 55}H286M0 ${floor - 110}H286`} />
      <g className="area-chart-fill">
        <path className="fill-(--chart-petrol)/16" d={areaUnder(points, floor)} />
        <path className="stroke-(--chart-petrol)" d={lineThrough(points)} strokeWidth="2" />
      </g>
      <Quiet size={12} x={0} y={floor + 14}>
        October
      </Quiet>
      <Quiet anchor="end" size={12} x={286} y={floor + 14}>
        Today
      </Quiet>
    </>
  ),
});
