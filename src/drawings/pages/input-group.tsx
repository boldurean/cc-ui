import { makeDrawing, Note, pressed, shown } from '@/drawings/kit';
import { Box, Quiet, Ring, Tap, Text, Typed } from '@/drawings/ui';

// The whole frame is one field: a press on the addon lands in the input, and all of it lights.
const loop = 6.4;

export const { Hero, Compact } = makeDrawing({
  name: 'input-group',
  loop,
  width: 250,
  height: 32,
  scale: 1.8,
  tracks: {
    rest: shown(loop, 0, 2.2),
    focus: shown(loop, 2.2, 5.8),
    tap: pressed(loop, 2.2),
  },
  part: (
    <>
      <Box x={0} y={0} w={250} h={32} look="field" />
      <Box x={60} y={4} w={186} h={24} r={6} look="space" />
      <Quiet x={12} y={16}>
        https://
      </Quiet>
      <g className="input-group-rest">
        <Text x={68} y={16}>
          cc-ui.dev
        </Text>
      </g>
      <g className="input-group-focus">
        <Ring x={0} y={0} w={250} h={32} />
        <Typed x={68} y={16}>
          cc-ui.dev
        </Typed>
      </g>
      <Tap x={34} y={16} className="input-group-tap" />
    </>
  ),
  notes: ({ x, y }) => (
    <>
      <Note x={x(12)} y={y(50)}>
        Addon
      </Note>
      <Note x={x(60)} y={y(50)}>
        The input is only this part
      </Note>
    </>
  ),
});
