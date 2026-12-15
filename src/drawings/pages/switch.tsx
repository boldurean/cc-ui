import { across, hidden, makeDrawing, moves, pressed, shown } from '@/drawings/kit';
import { Box, Label, Quiet, Rule, Tap, Text } from '@/drawings/ui';

// A setting applied at once: the price changes with the switch, and there is no Save.
const loop = 6.4;

export const { Hero, Compact } = makeDrawing({
  name: 'switch',
  loop,
  width: 280,
  height: 112,
  scale: 1.5,
  tracks: {
    on: hidden(loop, 2.4, 5.8),
    off: shown(loop, 2.4, 5.8),
    thumb: moves(loop, 0.2, [2.4, across(12)], [5.8, across(0)]),
    tap: pressed(loop, 2.4, 5.8),
  },
  part: (
    <>
      <Box x={0} y={0} w={280} h={112} r={14} look="card" />
      <Text x={20} y={28}>
        Show prices with tax
      </Text>
      <rect x="230" y="19" width="30" height="18" rx="9" className="fill-input" />
      <rect x="230" y="19" width="30" height="18" rx="9" className="switch-on fill-primary" />
      <circle cx="239" cy="28" r="8" className="switch-thumb fill-background" />
      <Rule d="M0 56h280" />
      <Text x={20} y={84}>
        Drill, 18 V
      </Text>
      <g className="switch-on">
        <Quiet x={178} y={84} anchor="end">
          incl. tax
        </Quiet>
        <Label x={260} y={84} anchor="end">
          €119.00
        </Label>
      </g>
      <Label x={260} y={84} anchor="end" className="switch-off">
        €100.00
      </Label>
      <Tap x={245} y={28} className="switch-tap" />
    </>
  ),
});
