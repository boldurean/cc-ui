import { makeDrawing, shown } from '@/drawings/kit';
import { Box, Field, Lit, Ring, Text, Typed } from '@/drawings/ui';

// Every key narrows the list: what still matches closes up, and the list gets shorter.
const loop = 8;
const stages = [
  {
    key: 'one',
    typed: 'D',
    from: 0,
    to: 2,
    items: ['Desk lamp', 'Dock cable', 'Docking station', 'Door stop'],
  },
  {
    key: 'two',
    typed: 'Do',
    from: 2,
    to: 4,
    items: ['Dock cable', 'Docking station', 'Door stop'],
  },
  { key: 'three', typed: 'Doc', from: 4, to: 7.6, items: ['Dock cable', 'Docking station'] },
];

export const { Hero, Compact } = makeDrawing({
  name: 'autocomplete',
  loop,
  width: 250,
  height: 156,
  scale: 1.35,
  tracks: Object.fromEntries(stages.map(({ key, from, to }) => [key, shown(loop, from, to)])),
  part: (
    <g transform="translate(0 -24)">
      <Field x={0} y={0} w={250} />
      <Ring x={0} y={24} w={250} h={32} />
      {stages.map(({ key, typed, items }) => (
        <g key={key} className={`autocomplete-${key}`}>
          <Typed x={12} y={40}>
            {typed}
          </Typed>
          <Box x={0} y={60} w={250} h={items.length * 28 + 8} look="popup" />
          <Lit x={4} y={64} w={242} />
          {items.map((item, index) => (
            <Text key={item} x={12} y={78 + index * 28}>
              <tspan className="font-semibold">{item.slice(0, typed.length)}</tspan>
              {item.slice(typed.length)}
            </Text>
          ))}
        </g>
      ))}
    </g>
  ),
});
