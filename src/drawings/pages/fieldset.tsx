import { makeDrawing, Note, opacity, shown } from '@/drawings/kit';
import { Box, Field, Label, Text } from '@/drawings/ui';

// One switch for the whole group: disabling the fieldset dims every field, not the legend.
const loop = 6.4;

export const { Hero, Compact } = makeDrawing({
  name: 'fieldset',
  loop,
  width: 336,
  height: 122,
  scale: 1.35,
  tracks: {
    fields: opacity([0, 1], [2.4, 1], [2.6, 0.64], [5.8, 0.64], [6.1, 1], [6.4, 1]),
    on: shown(loop, 0, 2.4),
    off: shown(loop, 2.4, 5.8),
  },
  part: (
    <>
      <Box x={0} y={0} w={336} h={122} r={12} look="space" />
      <Label x={16} y={24} size={16} className="font-semibold">
        Delivery address
      </Label>
      <g className="fieldset-fields">
        <Field x={16} y={48} w={190} label="Street" />
        <Text x={28} y={88}>
          12 Canal Road
        </Text>
        <Field x={218} y={48} w={102} label="City" />
        <Text x={230} y={88}>
          Leeds
        </Text>
      </g>
    </>
  ),
  notes: ({ x, y }) => (
    <>
      <Note x={x(0)} y={y(136)} className="fieldset-on">
        fieldset
      </Note>
      <Note x={x(0)} y={y(136)} className="fieldset-off">
        fieldset, disabled
      </Note>
    </>
  ),
});
