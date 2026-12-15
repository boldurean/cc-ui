import { hidden, makeDrawing, Note, pressed, shown } from '@/drawings/kit';
import { Box, Chevron, Label, Rule, Tap, Text } from '@/drawings/ui';

// Extra content behind a button, until people ask for it. Closed, it is not on the page at all.
const loop = 7;
const keys = ['K7QD-21MX', 'P4ZR-88TA', 'W9LN-03HC'];

export const { Hero, Compact } = makeDrawing({
  name: 'collapsible',
  loop,
  width: 260,
  height: 154,
  scale: 1.4,
  tracks: {
    open: hidden(loop, 2.8, 5.4),
    shut: shown(loop, 2.8, 5.4),
    tap: pressed(loop, 2.8, 5.4),
  },
  part: (
    <>
      <Box x={0} y={0} w={174} h={32} look="field" />
      <Label x={12} y={16} className="collapsible-open">
        Hide recovery keys
      </Label>
      <Label x={12} y={16} className="collapsible-shut">
        Show recovery keys
      </Label>
      <Chevron x={156} y={16} open="collapsible-open" closed="collapsible-shut" />
      <Box x={0} y={40} w={260} h={114} look="space" className="collapsible-shut" />
      <g className="collapsible-open">
        <Box x={0} y={40} w={260} h={114} look="card" />
        <Rule d="M0 78.5h260M0 116.5h260" />
        {keys.map((key, index) => (
          <Text key={key} x={16} y={59 + index * 38} className="font-mono">
            {key}
          </Text>
        ))}
      </g>
      <Tap x={156} y={16} className="collapsible-tap" />
    </>
  ),
  notes: ({ x, y }) => (
    <Note x={x(130)} y={y(97)} anchor="middle" className="collapsible-shut">
      Not on the page
    </Note>
  ),
});
