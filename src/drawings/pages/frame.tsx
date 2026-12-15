import { makeDrawing, Note, opacity, shown } from '@/drawings/kit';
import { Box, Quiet, Text } from '@/drawings/ui';

// A section set apart on a tinted ground: the panels belong together, the words about them sit
// outside.
const loop = 7;
const settings = ['Order updates', 'Weekly summary'];

export const { Hero, Compact } = makeDrawing({
  name: 'frame',
  loop,
  width: 320,
  height: 160,
  scale: 1.35,
  tracks: {
    ground: opacity([0, 1], [3, 1], [3.4, 0], [5.8, 0], [6.2, 1], [loop, 1]),
    with: shown(loop, 0, 3),
    without: shown(loop, 3.4, 5.8),
  },
  part: (
    <>
      <Box x={0} y={0} w={320} h={160} r={18} look="muted" className="frame-ground" />
      <Text x={18} y={20} className="font-medium">
        Notifications
      </Text>
      {settings.map((name, index) => (
        <g key={name}>
          <Box x={4} y={38 + index * 44} w={312} h={40} r={14} look="page" />
          <Text x={18} y={58 + index * 44}>
            {name}
          </Text>
          <rect
            x="272"
            y={49 + index * 44}
            width="30"
            height="18"
            rx="9"
            className={index === 0 ? 'fill-primary' : 'fill-input'}
          />
          <circle
            cx={index === 0 ? 293 : 281}
            cy={58 + index * 44}
            r="8"
            className="fill-background"
          />
        </g>
      ))}
      <Quiet x={18} y={142} size={13}>
        You can change these at any time.
      </Quiet>
    </>
  ),
  notes: ({ x, y }) => (
    <g>
      <Note x={x(302)} y={y(20)} anchor="end" className="frame-with">
        One section
      </Note>
      <Note x={x(302)} y={y(20)} anchor="end" className="frame-without">
        Four loose parts
      </Note>
    </g>
  ),
});
