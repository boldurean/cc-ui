import { hidden, makeDrawing, type Stop } from '@/drawings/kit';
import { Box, Label, Quiet, Rule } from '@/drawings/ui';

// The trend is drawn through the dots. The one that is far away from it shows up.
const loop = 8;
const floor = 136;
const servers = [
  [34, 112],
  [58, 108],
  [78, 94],
  [102, 98],
  [124, 82],
  [150, 84],
  [172, 66],
  [196, 70],
  [218, 52],
  [246, 48],
  [270, 34],
].map(([x = 0, y = 0]) => ({ x, y }));

const draw = (left: number, opacity = 1) => `stroke-dashoffset:${left};opacity:${opacity}`;
const trend: Stop[] = [
  [0, draw(0)],
  [2.6, draw(0)],
  [2.8, draw(0, 0)],
  [2.81, draw(100, 0)],
  [3.4, draw(100)],
  [4.6, draw(0)],
  [loop, draw(0)],
];

export const { Hero, Compact } = makeDrawing({
  name: 'scatter-chart',
  loop,
  width: 300,
  height: 156,
  scale: 1.35,
  tracks: { trend, odd: hidden(loop, 2.6, 5) },
  part: (
    <>
      <Rule d={`M16 ${floor}H300M16 ${floor}V8`} />
      <path
        className="scatter-chart-trend stroke-draw-line"
        d="M24 118L286 32"
        pathLength={100}
        strokeDasharray="100"
        strokeWidth="1.5"
      />
      {servers.map(({ x, y }) => (
        <circle className="fill-(--chart-petrol)" cx={x} cy={y} key={x} r="4.5" />
      ))}
      <circle className="fill-(--chart-petrol)" cx={88} cy={40} r="4.5" />
      <g className="scatter-chart-odd">
        <circle className="fill-(--chart-orange)" cx={88} cy={40} r="4.5" />
        <circle className="stroke-(--chart-orange)" cx={88} cy={40} r="9" strokeWidth="1.5" />
        <Box h={26} look="popup" r={8} w={92} x={104} y={14} />
        <Label size={12} x={114} y={27}>
          SRV-05, 71°
        </Label>
      </g>
      <Quiet size={12} x={16} y={floor + 13}>
        Little load
      </Quiet>
      <Quiet anchor="end" size={12} x={300} y={floor + 13}>
        A lot
      </Quiet>
    </>
  ),
});
