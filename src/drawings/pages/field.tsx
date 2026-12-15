import { makeDrawing, Note, shown } from '@/drawings/kit';
import { Box, Field, Text } from '@/drawings/ui';

// The error joins the column at its end, so the label and the control never move.
const loop = 6.4;

export const { Hero, Compact } = makeDrawing({
  name: 'field',
  loop,
  width: 280,
  height: 80,
  scale: 1.55,
  tracks: {
    good: shown(loop, 0, 2.4),
    bad: shown(loop, 2.4, 5.8),
  },
  part: (
    <>
      <Field x={0} y={0} w={280} label="Email" />
      <Box x={0} y={24} w={280} h={32} look="line" className="field-bad stroke-destructive/64" />
      <Text x={12} y={40}>
        tim.collins@
      </Text>
      <Text x={0} y={72} size={12} className="field-bad fill-destructive-foreground">
        Enter a full email address, with a domain.
      </Text>
    </>
  ),
  notes: ({ x, y }) => (
    <Note x={x(0)} y={y(72)} className="field-good">
      No space is kept for an error
    </Note>
  ),
});
