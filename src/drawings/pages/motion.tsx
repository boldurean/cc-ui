import { ListFilterIcon } from 'lucide-react';
import { makeDrawing, Note, pressed, shown, type Stop } from '@/drawings/kit';
import { Box, Btn, Check, Icon, Label, Tap, Text } from '@/drawings/ui';

// Every motion has a job: the panel grows out of its button, so people see where it came from.
const loop = 6.4;
const origin = '46px 36px';
const grown: Stop[] = [
  [0, 'transform:scale(1);opacity:1'],
  [2.6, 'transform:scale(1);opacity:1'],
  [3, 'transform:scale(.2);opacity:0'],
  [4.4, 'transform:scale(.2);opacity:0'],
  [5.2, 'transform:scale(1);opacity:1'],
  [loop, 'transform:scale(1);opacity:1'],
];
const options = ['Shipped', 'Packed', 'Ordered'];

export const { Hero, Compact } = makeDrawing({
  name: 'motion',
  loop,
  width: 220,
  height: 168,
  scale: 1.3,
  tracks: {
    panel: grown,
    trace: shown(loop, 2.7, 5),
    tap: pressed(loop, 2.6, 4.4),
  },
  part: (
    <>
      <Box x={0} y={0} w={92} h={32} look="field" />
      <Icon of={ListFilterIcon} x={20} y={16} className="text-foreground" />
      <Label x={36} y={16}>
        Filter
      </Label>
      <g className="motion-panel" style={{ transformOrigin: origin }}>
        <Box x={0} y={38} w={220} h={130} look="popup" r={12} />
        {options.map((option, index) => (
          <g key={option}>
            <Check x={16} y={54 + index * 26} state={index === 0 ? 'on' : 'off'} />
            <Text x={42} y={62 + index * 26}>
              {option}
            </Text>
          </g>
        ))}
        <Btn x={138} y={126} w={68} look="main">
          Apply
        </Btn>
      </g>
      <Tap x={46} y={16} className="motion-tap" />
    </>
  ),
  notes: ({ x, y, scale }) => (
    <>
      <Note x={x(0) - 14} y={y(38)} anchor="end">
        Grows from here
      </Note>
      <path d={`M${x(0) - 10} ${y(38)}H${x(44)}`} className="stroke-draw-faint" />
      <g className="motion-trace">
        {[0.4, 0.7].map((share) => (
          <rect
            key={share}
            x={x(46 - 46 * share)}
            y={y(36 + 2 * share)}
            width={220 * share * scale}
            height={130 * share * scale}
            rx={12 * share * scale}
            strokeDasharray="4 5"
            className="stroke-draw-faint"
          />
        ))}
      </g>
    </>
  ),
});
