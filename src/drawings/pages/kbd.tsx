import { makeDrawing, Measure, shown } from '@/drawings/kit';
import { Box, Quiet } from '@/drawings/ui';

// One key, or a group of square keys: a single character is as wide as the key is tall.
const loop = 6.4;
const one = 26.57;
const pair = [
  { key: '⌘', x: 0 },
  { key: 'K', x: 24 },
];

export const { Hero, Compact } = makeDrawing({
  name: 'kbd',
  loop,
  width: 44,
  height: 20,
  scale: 6,
  top: 60,
  tracks: {
    one: shown(loop, 0, 2.8),
    two: shown(loop, 3, 6),
  },
  part: (
    <>
      <g className="kbd-one">
        <Box x={0} y={0} w={one} h={20} r={6} look="muted" />
        <Quiet x={one / 2} y={10} size={12} anchor="middle" className="font-medium">
          ⌘K
        </Quiet>
      </g>
      <g className="kbd-two">
        {pair.map(({ key, x }) => (
          <g key={key}>
            <Box x={x} y={0} w={20} h={20} r={6} look="muted" />
            <Quiet x={x + 10} y={10} size={12} anchor="middle" className="font-medium">
              {key}
            </Quiet>
          </g>
        ))}
      </g>
    </>
  ),
  notes: ({ x, y }) => (
    <>
      <g className="kbd-one">
        <Measure from={x(0)} to={x(one)} at={30} foot={y(0) - 8} label="27" />
      </g>
      <g className="kbd-two">
        <Measure from={x(0)} to={x(20)} at={30} foot={y(0) - 8} label="20" />
        <Measure from={x(24)} to={x(44)} at={30} foot={y(0) - 8} label="20" />
        <Measure from={x(20)} to={x(24)} at={y(20) + 24} foot={y(20) + 8} label="4" />
      </g>
    </>
  ),
});
