import { CheckIcon, ChevronsUpDownIcon } from 'lucide-react';
import { makeDrawing, pressed, shown } from '@/drawings/kit';
import { Box, Icon, Label, Lit, Tap, Text } from '@/drawings/ui';

// Pick one option from a short list: the list opens over the trigger and leaves the pick in it.
const loop = 7;
const options = ['Low', 'Normal', 'High', 'Urgent'];
const top = 14;

export const { Hero, Compact } = makeDrawing({
  name: 'select',
  loop,
  width: 220,
  height: 142,
  scale: 1.5,
  tracks: {
    open: shown(loop, 0, 2.8),
    normal: shown(loop, 0, 2.4),
    high: shown(loop, 2.4, 2.8),
    tap: pressed(loop, 2.6),
  },
  part: (
    <>
      <Label x={0} y={26}>
        Priority
      </Label>
      <Box x={0} y={46} w={220} h={32} look="field" />
      <Text x={12} y={62}>
        High
      </Text>
      <Icon of={ChevronsUpDownIcon} x={204} y={62} />
      <g className="select-open">
        <Box x={0} y={top} w={220} h={122} look="popup" />
        <Lit x={4} y={top + 33} w={212} className="select-normal" />
        <Lit x={4} y={top + 61} w={212} className="select-high" />
        {options.map((option, index) => (
          <Text key={option} x={32} y={top + 19 + index * 28}>
            {option}
          </Text>
        ))}
        <Icon of={CheckIcon} x={18} y={top + 47} className="text-foreground" />
        <Tap x={120} y={top + 75} className="select-tap" />
      </g>
    </>
  ),
});
