import { makeDrawing, type Stop } from '@/drawings/kit';
import { flowBetween, type Point } from '@/drawings/shapes';
import { Label, Quiet } from '@/drawings/ui';

// Tickets come in on the left and go to their team. The wider the way, the more of them take it.
const loop = 6;
const gap = 24;
const ways: { from: Point; to: Point; width: number; open?: boolean }[] = [
  { from: [78, 29], to: [216, 33], width: 42 },
  { from: [78, 60], to: [216, 100], width: 20 },
  { from: [78, 97], to: [216, 65], width: 22 },
  { from: [78, 118], to: [216, 120], width: 20 },
  { from: [78, 133], to: [216, 143], width: 10, open: true },
];

// The dots run the whole time, so the end of the loop is one dot further than its start.
const run = (left: number) => `stroke-dashoffset:${left};animation-timing-function:linear`;
const flow: Stop[] = [
  [0, run(0)],
  [loop, run(-gap * 6)],
];

export const { Hero, Compact } = makeDrawing({
  name: 'sankey',
  loop,
  width: 300,
  height: 156,
  scale: 1.4,
  tracks: { flow },
  part: (
    <>
      {ways.map(({ from, to, width, open }) => (
        <g
          className={open ? 'stroke-(--chart-orange)' : 'stroke-(--chart-petrol)'}
          key={flowBetween(from, to)}
        >
          <path d={flowBetween(from, to)} strokeOpacity="0.2" strokeWidth={width} />
          <path
            className="sankey-flow"
            d={flowBetween(from, to)}
            strokeDasharray={`0.1 ${gap - 0.1}`}
            strokeLinecap="round"
            strokeWidth="5"
          />
        </g>
      ))}
      {[
        { y: 8, h: 62 },
        { y: 86, h: 52 },
      ].map(({ y, h }) => (
        <rect className="fill-(--chart-petrol)" height={h} key={y} rx={3} width={8} x={70} y={y} />
      ))}
      <rect className="fill-(--chart-petrol)" height={64} rx={3} width={8} x={216} y={12} />
      <rect className="fill-(--chart-petrol)" height={40} rx={3} width={8} x={216} y={90} />
      <rect className="fill-(--chart-orange)" height={10} rx={3} width={8} x={216} y={138} />
      <Quiet anchor="end" size={13} x={62} y={39}>
        Mail
      </Quiet>
      <Quiet anchor="end" size={13} x={62} y={112}>
        Phone
      </Quiet>
      <Label size={13} x={232} y={44}>
        Help desk
      </Label>
      <Label size={13} x={232} y={110}>
        Network
      </Label>
      <Label size={13} x={232} y={143}>
        Open
      </Label>
    </>
  ),
});
