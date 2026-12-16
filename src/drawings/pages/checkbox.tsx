import { hidden, makeDrawing, pressed, shown } from '@/drawings/kit';
import { Check, Tap, Text } from '@/drawings/ui';

// Tick as many as apply: the second joins the first, and a second press clears the first.
const loop = 6.4;
const rows = [
  { key: 'ship', label: 'Print the packing list' },
  { key: 'text', label: 'Add a return label' },
  { key: 'weekly', label: 'Include the serial numbers' },
];

export const { Hero, Compact } = makeDrawing({
  name: 'checkbox',
  loop,
  width: 230,
  height: 84,
  scale: 1.6,
  tracks: {
    ship: hidden(loop, 3.8, 6),
    text: shown(loop, 1.8, 6),
    'tap-text': pressed(loop, 1.8),
    'tap-ship': pressed(loop, 3.8),
  },
  part: rows.map(({ key, label }, index) => (
    <g key={key}>
      <Check x={0} y={index * 32 + 2} />
      {index < 2 ? (
        <Check x={0} y={index * 32 + 2} state="on" className={`checkbox-${key}`} />
      ) : null}
      <Text x={24} y={index * 32 + 10}>
        {label}
      </Text>
      {index < 2 ? <Tap x={8} y={index * 32 + 10} className={`checkbox-tap-${key}`} /> : null}
    </g>
  )),
});
