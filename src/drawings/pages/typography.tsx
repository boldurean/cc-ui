import { makeDrawing, Note, shown } from '@/drawings/kit';
import { Box, Text } from '@/drawings/ui';

// Text sets the size of what holds it: at 200% the words wrap and the row grows, nothing clips.
const loop = 7;

export const { Hero, Compact } = makeDrawing({
  name: 'typography',
  loop,
  width: 300,
  height: 104,
  scale: 1.5,
  top: 34,
  tracks: {
    small: shown(loop, 0, 3),
    large: shown(loop, 3.1, 6.5),
  },
  part: (
    <>
      <g className="typography-small">
        <Box x={0} y={0} w={300} h={36} look="page" />
        <Text x={14} y={18}>
          Leave it at the loading bay
        </Text>
      </g>
      <g className="typography-large">
        <Box x={0} y={0} w={300} h={104} look="page" />
        <Text x={14} y={34} size={28}>
          Leave it at the
        </Text>
        <Text x={14} y={70} size={28}>
          loading bay
        </Text>
      </g>
    </>
  ),
  notes: ({ x, y }) => (
    <>
      <Note x={x(0)} y={y(-10)} className="typography-small">
        Text at 100%, the row is 36 px tall
      </Note>
      <Note x={x(0)} y={y(-10)} className="typography-large">
        Text at 200%, the row grows with it
      </Note>
    </>
  ),
});
