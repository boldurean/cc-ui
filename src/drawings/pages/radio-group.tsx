import { makeDrawing, pressed, shown } from '@/drawings/kit';
import { Quiet, Radio, Tap, Text } from '@/drawings/ui';

// Exactly one dot: a pick moves it, and the option before lets go.
const loop = 9;
const turn = loop / 3;
const options = [
  { key: 'standard', label: 'Standard', note: '3 to 5 days' },
  { key: 'express', label: 'Express', note: 'Next day' },
  { key: 'pickup', label: 'Pick up', note: 'Today, from Leeds' },
];

export const { Hero, Compact } = makeDrawing({
  name: 'radio-group',
  loop,
  width: 230,
  height: 92,
  scale: 1.6,
  tracks: Object.fromEntries(
    options.flatMap(({ key }, index) => [
      [key, shown(loop, turn * index, turn * (index + 1))],
      [`tap-${key}`, pressed(loop, index === 0 ? loop - 0.31 : turn * index)],
    ])
  ),
  part: options.map(({ key, label, note }, index) => (
    <g key={key}>
      <Radio x={8} y={10 + index * 36} />
      <Radio x={8} y={10 + index * 36} on className={`radio-group-${key}`} />
      <Text x={26} y={10 + index * 36}>
        {label}
      </Text>
      <Quiet x={110} y={10 + index * 36}>
        {note}
      </Quiet>
      <Tap x={8} y={10 + index * 36} className={`radio-group-tap-${key}`} />
    </g>
  )),
});
