import { Trash2Icon } from 'lucide-react';
import { makeDrawing, Note, shown } from '@/drawings/kit';
import { Box, Icon, Label, Text } from '@/drawings/ui';

// The name people hear is the words they see: an icon alone says only "button".
const loop = 8;

export const { Hero, Compact } = makeDrawing({
  name: 'accessibility',
  loop,
  width: 330,
  height: 120,
  scale: 1.4,
  tracks: {
    named: shown(loop, 0, 4),
    bare: shown(loop, 4.2, 7.6),
  },
  part: (
    <>
      <Box x={0} y={0} w={330} h={48} look="page" />
      <Text x={16} y={24}>
        Order 4821
      </Text>
      <Box x={286} y={8} w={32} h={32} look="field" />
      <Icon of={Trash2Icon} x={302} y={24} className="text-foreground" />
      <g className="accessibility-named">
        <Box x={244} y={54} w={86} h={26} r={8} look="popup" />
        <Text x={287} y={67} size={12} anchor="middle">
          Delete order
        </Text>
        <Box x={0} y={76} w={170} h={36} look="space" />
        <Label x={14} y={94}>
          “Delete order, button”
        </Label>
      </g>
      <g className="accessibility-bare">
        <Box x={0} y={76} w={170} h={36} look="space" />
        <Label x={14} y={94} className="fill-muted-foreground">
          “Button”
        </Label>
      </g>
    </>
  ),
  notes: ({ x, y }) => (
    <>
      <Note x={x(0)} y={y(62)}>
        What a screen reader says
      </Note>
      <Note x={x(182)} y={y(94)} className="accessibility-named">
        Seen and heard, one name
      </Note>
      <Note x={x(182)} y={y(94)} className="accessibility-bare">
        No name, no clue what it does
      </Note>
    </>
  ),
});
