import { makeDrawing, Note, opacity, shown } from '@/drawings/kit';
import { Box, Rule, Text } from '@/drawings/ui';

// One thin line between groups, never under every item.
const loop = 7;
const actions = ['Edit', 'Rename', 'Archive', 'Delete'];
const links = [
  { name: 'Docs', x: 180 },
  { name: 'Support', x: 232 },
  { name: 'Status', x: 304 },
];

export const { Hero, Compact } = makeDrawing({
  name: 'separator',
  loop,
  width: 340,
  height: 133,
  scale: 1.35,
  tracks: {
    lines: opacity([0, 1], [3, 1], [3.3, 0], [5.8, 0], [6.1, 1], [loop, 1]),
    with: shown(loop, 0, 3),
    without: shown(loop, 3.3, 5.8),
  },
  part: (
    <>
      <Box x={0} y={0} w={140} h={133} look="popup" />
      {actions.map((action, index) => (
        <Text
          key={action}
          x={16}
          y={20 + index * 28 + (index > 1 ? 9 : 0)}
          className={index === 3 ? 'fill-destructive-foreground' : undefined}
        >
          {action}
        </Text>
      ))}
      {links.map(({ name, x }) => (
        <Text key={name} x={x - 4} y={66}>
          {name}
        </Text>
      ))}
      <g className="separator-lines">
        <Rule d="M8 66.5h124M217.5 58v16M289.5 58v16" className="stroke-foreground/24" />
      </g>
    </>
  ),
  notes: ({ x, y }) => (
    <>
      <Note x={x(176)} y={y(96)} className="separator-with">
        The groups show at a glance
      </Note>
      <Note x={x(176)} y={y(96)} className="separator-without">
        The groups run together
      </Note>
    </>
  ),
});
