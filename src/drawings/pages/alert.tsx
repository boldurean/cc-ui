import { TriangleAlertIcon } from 'lucide-react';
import { makeDrawing, Note, pressed, shown } from '@/drawings/kit';
import { Box, Btn, Icon, Label, Quiet, Tap, Text } from '@/drawings/ui';

// A message about this page that stays until its reason is gone, not until the next press.
const loop = 8;

export const { Hero, Compact } = makeDrawing({
  name: 'alert',
  loop,
  width: 340,
  height: 132,
  scale: 1.35,
  tracks: {
    here: shown(loop, 0, 4.6),
    low: shown(loop, 0, 4.4),
    full: shown(loop, 4.4, 7.6),
    ordered: shown(loop, 2.2, 4.4),
    tap: pressed(loop, 2),
  },
  part: (
    <>
      <g className="alert-here">
        <Box x={0} y={0} w={340} h={70} look="line" className="fill-warning/4 stroke-warning/32" />
        <Icon of={TriangleAlertIcon} x={24} y={24} className="text-warning" />
        <Label x={42} y={24}>
          Only 3 laptops left
        </Label>
        <Quiet x={42} y={46}>
          Order more before Friday.
        </Quiet>
        <Btn x={238} y={19} w={88}>
          Order more
        </Btn>
        <Tap x={282} y={35} className="alert-tap" />
      </g>
      <Box x={0} y={86} w={340} h={44} look="page" />
      <Text x={16} y={108}>
        Laptop
      </Text>
      <Text x={324} y={108} anchor="end" className="alert-low">
        3 in stock
      </Text>
      <Text x={324} y={108} anchor="end" className="alert-full">
        40 in stock
      </Text>
    </>
  ),
  notes: ({ x, y }) => (
    <>
      <Note x={x(0)} y={y(144)} className="alert-ordered">
        Ordered, but still low, so it stays
      </Note>
      <Note x={x(0)} y={y(144)} className="alert-full">
        The stock is in, and the alert is gone
      </Note>
    </>
  ),
});
