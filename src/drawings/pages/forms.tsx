import { across, makeDrawing, moves, opacity, pressed, shown } from '@/drawings/kit';
import { Box, Btn, Field, LoaderDots, Quiet, Tap, Text, Typed } from '@/drawings/ui';

const loop = 10;
const sent = 1.6;
const refused = 2.8;
const fixed = 5.2;
const sentAgain = 6.2;
const taken = 7.4;
const end = loop - 0.3;

const onItsWay = opacity(
  [0, 0],
  [sent, 0],
  [sent + 0.1, 1],
  [refused, 1],
  [refused + 0.1, 0],
  [sentAgain, 0],
  [sentAgain + 0.1, 1],
  [taken, 1],
  [taken + 0.1, 0],
  [loop, 0]
);

export const { Hero, Compact } = makeDrawing({
  name: 'forms',
  loop,
  width: 300,
  height: 128,
  scale: 1.5,
  tracks: {
    before: shown(loop, 0, refused),
    wrong: shown(loop, refused, fixed),
    right: shown(loop, fixed, sentAgain),
    after: shown(loop, sentAgain, end),
    ticket: shown(loop, taken, end),
    wait: onItsWay,
    send: moves(loop, 0.25, [refused, across(0)], [fixed, across(0, 24)]),
    tap: pressed(loop, sent, sentAgain),
  },
  part: (
    <>
      <Field x={0} y={0} w={300} label="Serial number" />
      <Text x={12} y={40} className="forms-before">
        SN-7731-0049
      </Text>
      <g className="forms-wrong">
        <Box x={0} y={24} w={300} h={32} look="line" className="stroke-destructive/64" />
        <Typed x={12} y={40}>
          SN-7731-0049
        </Typed>
        <Text x={0} y={70} size={12} className="fill-destructive-foreground">
          No device has this number.
        </Text>
      </g>
      <Typed x={12} y={40} className="forms-right">
        SN-7731-0048
      </Typed>
      <Text x={12} y={40} className="forms-after">
        SN-7731-0048
      </Text>
      <g className="forms-send">
        <Btn x={0} y={72} w={104} look="main">
          Send report
        </Btn>
        <g className="forms-wait">
          <Box x={0} y={72} w={104} h={32} look="main" />
          <LoaderDots x={45} y={85} className="fill-primary-foreground" />
        </g>
        <Tap x={52} y={96} className="forms-tap" />
      </g>
      <Quiet x={118} y={88} className="forms-ticket">
        Ticket T-2054 is open
      </Quiet>
    </>
  ),
});
