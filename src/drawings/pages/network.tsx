import { hidden, makeDrawing, shown } from '@/drawings/kit';
import { flowBetween, type Point } from '@/drawings/shapes';
import { Label, Quiet } from '@/drawings/ui';

// One switch stops, and everything that hangs on it stops too.
const loop = 7.5;
const from = 2.4;
const to = 6.6;
const router: Point = [64, 78];
const devices = [
  { name: 'Server 1', y: 10 },
  { name: 'Server 2', y: 37 },
  { name: 'Printer', y: 64 },
  { name: 'Phones', y: 91 },
  { name: 'Wi-Fi 1', y: 118 },
  { name: 'Wi-Fi 2', y: 145 },
];
const switches = [
  { y: 23, ends: devices.slice(0, 2), stops: false },
  { y: 78, ends: devices.slice(2, 4), stops: true },
  { y: 132, ends: devices.slice(4, 6), stops: false },
];

type BranchProps = { y: number; ends: typeof devices; color: string; dot: string };

const Branch = ({ y, ends, color, dot }: BranchProps) => (
  <>
    <path className={color} d={flowBetween(router, [134, y])} strokeWidth="1.5" />
    {ends.map((end) => (
      <g key={end.name}>
        <path className={color} d={flowBetween([134, y], [212, end.y])} strokeWidth="1.5" />
        <circle className={dot} cx={212} cy={end.y} r="5" />
      </g>
    ))}
    <circle className={dot} cx={134} cy={y} r="7" />
  </>
);

export const { Hero, Compact } = makeDrawing({
  name: 'network',
  loop,
  width: 290,
  height: 156,
  scale: 1.4,
  tracks: { runs: hidden(loop, from, to), stops: shown(loop, from + 0.1, to) },
  part: (
    <>
      {switches.map(({ y, ends, stops }) => (
        <g className={stops ? 'network-runs' : undefined} key={y}>
          <Branch color="stroke-(--chart-gray)" dot="fill-(--chart-petrol)" ends={ends} y={y} />
        </g>
      ))}
      {switches
        .filter(({ stops }) => stops)
        .map(({ y, ends }) => (
          <g className="network-stops" key={y}>
            <Branch color="stroke-(--chart-orange)" dot="fill-(--chart-orange)" ends={ends} y={y} />
          </g>
        ))}
      <circle className="fill-(--chart-petrol)" cx={64} cy={78} r="9" />
      <Label anchor="end" size={13} x={48} y={78}>
        Router
      </Label>
      {devices.map(({ name, y }) => (
        <Quiet key={name} size={13} x={224} y={y}>
          {name}
        </Quiet>
      ))}
    </>
  ),
});
