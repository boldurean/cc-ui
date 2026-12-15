import { across, makeDrawing, moves, pressed, shown } from '@/drawings/kit';
import { Box, Btn, Field, Quiet, Ring, Tap, Text, Typed } from '@/drawings/ui';

// Checked on submit: every error shows at once, and focus goes to the first one.
const loop = 7;
const fields = [
  { key: 'name', x: 0, label: 'Name', error: 'Enter a name.' },
  { key: 'email', x: 174, label: 'Email', error: 'Enter a full address.' },
];

export const { Hero, Compact } = makeDrawing({
  name: 'form',
  loop,
  width: 340,
  height: 128,
  scale: 1.38,
  tracks: {
    good: shown(loop, 0, 2.4),
    bad: shown(loop, 2.4, 6.4),
    send: moves(loop, 0.25, [2.4, across(0)], [6.4, across(0, 24)]),
    tap: pressed(loop, 2.4),
  },
  part: (
    <>
      {fields.map(({ key, x, label, error }) => (
        <g key={key}>
          <Field x={x} y={0} w={166} label={label} />
          <g className="form-bad">
            <Box x={x} y={24} w={166} h={32} look="line" className="stroke-destructive/64" />
            <Text x={x} y={70} size={12} className="fill-destructive-foreground">
              {error}
            </Text>
          </g>
        </g>
      ))}
      <Quiet x={12} y={40} className="form-good">
        Tim Collins
      </Quiet>
      <g className="form-bad">
        <Ring x={0} y={24} w={166} h={32} />
        <Typed x={12} y={40}>
          {''}
        </Typed>
      </g>
      <Text x={186} y={40}>
        tim.collins@
      </Text>
      <g className="form-send">
        <Btn x={0} y={72} w={96} look="main">
          Send order
        </Btn>
        <Tap x={48} y={96} className="form-tap" />
      </g>
    </>
  ),
});
