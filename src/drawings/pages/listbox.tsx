import { CheckIcon } from 'lucide-react';
import { makeDrawing, pressed, shown } from '@/drawings/kit';
import { Box, Icon, Label, Lit, Tap, Text } from '@/drawings/ui';

// A list that is always open: a press ticks another row, and nothing opens or closes.
const loop = 6;
const rows = ['Order number', 'Supplier', 'Due on', 'Total'];
const top = 24;
const row = 28;

const y = (index: number) => top + 4 + row / 2 + index * row;

type TickProps = { index: number; className?: string };

const Tick = ({ index, className }: TickProps) => (
  <g className={className}>
    <Icon className="text-foreground" of={CheckIcon} x={18} y={y(index)} />
  </g>
);

export const { Hero, Compact } = makeDrawing({
  name: 'listbox',
  loop,
  width: 230,
  height: top + rows.length * row + 8,
  scale: 1.5,
  tracks: {
    due: shown(loop, 1.6, 5.4),
    total: shown(loop, 2.8, 5.4),
    'at-due': shown(loop, 1.2, 2.2),
    'at-total': shown(loop, 2.4, 3.6),
    first: pressed(loop, 1.6),
    second: pressed(loop, 2.8),
  },
  part: (
    <>
      <Label x={0} y={8}>
        Columns
      </Label>
      <Box x={0} y={top} w={230} h={rows.length * row + 8} look="field" />
      <Lit x={4} y={y(2) - row / 2} w={222} className="listbox-at-due" />
      <Lit x={4} y={y(3) - row / 2} w={222} className="listbox-at-total" />
      {rows.map((name, index) => (
        <Text key={name} x={32} y={y(index)}>
          {name}
        </Text>
      ))}
      <Tick index={0} />
      <Tick className="listbox-due" index={2} />
      <Tick className="listbox-total" index={3} />
      <Tap x={150} y={y(2)} className="listbox-first" />
      <Tap x={150} y={y(3)} className="listbox-second" />
    </>
  ),
});
