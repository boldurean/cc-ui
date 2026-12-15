import { makeDrawing, Measure, moves, Note, shown } from '@/drawings/kit';
import { Label, Quiet } from '@/drawings/ui';

// The fill is the value's place in its range: from 500 to 1000, 700 sits at 40% and 900 at 80%.
const loop = 7;
const width = 300;

export const { Hero, Compact } = makeDrawing({
  name: 'meter',
  loop,
  width,
  height: 36,
  scale: 1.5,
  top: 72,
  tracks: {
    bar: moves(loop, 0.6, [2.6, 'scaleX(.4)'], [6, 'scaleX(.8)']),
    low: shown(loop, 0, 2.6),
    high: shown(loop, 3, 6),
  },
  part: (
    <>
      <Label x={0} y={8}>
        Bandwidth
      </Label>
      <Quiet x={width} y={8} anchor="end" className="meter-low">
        700 Mbps
      </Quiet>
      <Quiet x={width} y={8} anchor="end" className="meter-high">
        900 Mbps
      </Quiet>
      <rect y="28" width={width} height="8" className="fill-input" />
      <rect y="28" width={width} height="8" className="meter-bar fill-primary" />
    </>
  ),
  notes: ({ x, y }) => (
    <>
      <Note x={x(0)} y={y(50)}>
        500
      </Note>
      <Note x={x(width)} y={y(50)} anchor="end">
        1000
      </Note>
      <g className="meter-low">
        <Measure from={x(0)} to={x(width * 0.4)} at={y(72)} foot={y(58)} label="40%" />
      </g>
      <g className="meter-high">
        <Measure from={x(0)} to={x(width * 0.8)} at={y(72)} foot={y(58)} label="80%" />
      </g>
    </>
  ),
});
