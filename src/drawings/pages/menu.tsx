import { CheckIcon, ChevronDownIcon, ChevronRightIcon } from 'lucide-react';
import { makeDrawing, pressed, shown } from '@/drawings/kit';
import { Box, Icon, Label, Lit, Quiet, Rule, Tap, Text } from '@/drawings/ui';

// A short list of actions behind a button: a pick runs it, and the menu is out of the way again.
const loop = 6.8;
const x = 140;
const y = 36;

export const { Hero, Compact } = makeDrawing({
  name: 'menu',
  loop,
  width: 340,
  height: 174,
  scale: 1.2,
  tracks: {
    open: shown(loop, 0, 2.7),
    copy: shown(loop, 2.7, 6.2),
    tap: pressed(loop, 2.5),
  },
  part: (
    <>
      <Box x={0} y={0} w={124} h={32} look="card" />
      <Text x={12} y={16} size={13}>
        Order 4821
      </Text>
      <g className="menu-copy">
        <Box x={0} y={40} w={124} h={32} look="card" />
        <Text x={12} y={56} size={13}>
          Order 4821 copy
        </Text>
      </g>
      <Box x={x} y={0} w={92} h={32} look="field" />
      <Label x={x + 12} y={16}>
        Actions
      </Label>
      <Icon of={ChevronDownIcon} x={x + 76} y={16} />
      <g className="menu-open">
        <Box x={x} y={y} w={200} h={138} look="popup" />
        <Lit x={x + 4} y={y + 32} w={192} />
        <Text x={x + 32} y={y + 18}>
          Edit
        </Text>
        <Quiet x={x + 186} y={y + 18} size={12} anchor="end">
          ⌘E
        </Quiet>
        <Text x={x + 32} y={y + 46}>
          Duplicate
        </Text>
        <Quiet x={x + 186} y={y + 46} size={12} anchor="end">
          ⌘D
        </Quiet>
        <Rule d={`M${x + 8} ${y + 64.5}h184M${x + 8} ${y + 101.5}h184`} />
        <Icon of={CheckIcon} x={x + 18} y={y + 83} className="text-foreground" />
        <Text x={x + 32} y={y + 83}>
          Show archived
        </Text>
        <Text x={x + 32} y={y + 120}>
          Export
        </Text>
        <Icon of={ChevronRightIcon} x={x + 182} y={y + 120} />
        <Tap x={x + 110} y={y + 46} className="menu-tap" />
      </g>
    </>
  ),
});
