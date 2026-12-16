import { makeDrawing, Note, shown } from '@/drawings/kit';
import { Box, Btn, Check, Text } from '@/drawings/ui';

// The same setting twice: it applies at once, or it waits for a button. The job picks the part.
const loop = 8;

export const { Hero, Compact } = makeDrawing({
  name: 'which-component',
  loop,
  width: 300,
  height: 104,
  scale: 1.5,
  tracks: {
    switch: shown(loop, 0, 4),
    checkbox: shown(loop, 4.2, loop - 0.4),
  },
  part: (
    <>
      <Box x={0} y={0} w={300} h={48} look="page" r={12} />
      <g className="which-component-switch">
        <Text x={16} y={24}>
          Alerts
        </Text>
        <rect x={252} y={15} width={32} height={18} rx={9} className="fill-primary" />
        <circle cx={275} cy={24} r={7} className="fill-background" />
      </g>
      <g className="which-component-checkbox">
        <Check x={16} y={16} state="on" />
        <Text x={42} y={24}>
          Alerts
        </Text>
        <Btn x={0} y={62} w={118} look="main">
          Save changes
        </Btn>
      </g>
    </>
  ),
  notes: ({ x, y }) => (
    <>
      <Note x={x(0)} y={y(74)} className="which-component-switch">
        It happens at once: a switch
      </Note>
      <Note x={x(132)} y={y(78)} className="which-component-checkbox">
        It waits for a button: a checkbox
      </Note>
    </>
  ),
});
