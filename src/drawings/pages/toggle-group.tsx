import { TextAlignCenterIcon, TextAlignEndIcon, TextAlignStartIcon } from 'lucide-react';
import { across, makeDrawing, moves, pressed, shown } from '@/drawings/kit';
import { Box, Icon, Rule, Tap, Text } from '@/drawings/ui';

// One press turns an option on and releases the other. The text under it follows.
const loop = 9;
const lines = ['Leave the pallet at gate B.', 'Ring before 9:00.', 'Ask for Mira at reception.'];
const options = [
  { key: 'start', icon: TextAlignStartIcon, anchor: 'start', x: 16 },
  { key: 'middle', icon: TextAlignCenterIcon, anchor: 'middle', x: 150 },
  { key: 'end', icon: TextAlignEndIcon, anchor: 'end', x: 284 },
] as const;

export const { Hero, Compact } = makeDrawing({
  name: 'toggle-group',
  loop,
  width: 300,
  height: 156,
  tracks: {
    start: shown(loop, 0, 2.6),
    middle: shown(loop, 2.6, 5.6),
    end: shown(loop, 5.6, 8.6),
    fill: moves(loop, 0.2, [2.6, across(0)], [5.6, across(36)], [8.6, across(72)]),
    'tap-middle': pressed(loop, 2.6),
    'tap-end': pressed(loop, 5.6),
    'tap-start': pressed(loop, 8.6),
  },
  part: (
    <>
      <Box x={0} y={0} w={108} h={36} look="field" />
      <rect x="1" y="1" width="34" height="34" rx="8" className="toggle-group-fill fill-input" />
      <Rule d="M36 0.5v35M72 0.5v35" className="stroke-input" />
      {options.map(({ key, icon }, index) => (
        <Icon key={key} of={icon} x={18 + index * 36} y={18} className="text-foreground" />
      ))}
      <Box x={0} y={52} w={300} h={104} look="card" />
      {options.map(({ key, anchor, x }) => (
        <g key={key} className={`toggle-group-${key}`}>
          {lines.map((line, index) => (
            <Text key={line} x={x} y={78 + index * 26} anchor={anchor}>
              {line}
            </Text>
          ))}
        </g>
      ))}
      <Tap x={54} y={30} className="toggle-group-tap-middle" />
      <Tap x={90} y={30} className="toggle-group-tap-end" />
      <Tap x={18} y={30} className="toggle-group-tap-start" />
    </>
  ),
});
