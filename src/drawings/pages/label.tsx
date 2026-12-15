import { makeDrawing, Measure, Note, pressed, shown } from '@/drawings/kit';
import { Box, Check, Tap, Text } from '@/drawings/ui';

// The whole label is the target: a press on the words ticks the box.
const loop = 6.4;
const real = { box: 16, gap: 8, text: 56.5, height: 20 };
const width = real.box + real.gap + real.text;

export const { Hero, Compact } = makeDrawing({
  name: 'label',
  loop,
  width,
  height: real.height,
  scale: 4,
  tracks: {
    on: shown(loop, 2.2, 5.8),
    tap: pressed(loop, 2.2, 5.8),
  },
  part: (
    <>
      <Box x={0} y={0} w={width} h={real.height} r={3} look="space" />
      <Check x={0} y={2} />
      <Check x={0} y={2} state="on" className="label-on" />
      <Text x={real.box + real.gap} y={10}>
        Email me
      </Text>
      <g transform={`translate(${real.box + real.gap + 38} 10) scale(.5)`}>
        <Tap x={0} y={0} className="label-tap" />
      </g>
    </>
  ),
  notes: ({ x, y }) => (
    <>
      <Measure
        from={x(0)}
        to={x(width)}
        at={34}
        foot={y(0) - 8}
        label={String(Math.round(width))}
      />
      <Measure
        from={x(0)}
        to={x(real.box)}
        at={y(real.height) + 34}
        foot={y(real.height) + 8}
        label={String(real.box)}
      />
      <Note x={x(real.box + real.gap)} y={y(real.height) + 34}>
        With its words, five times the box
      </Note>
    </>
  ),
});
