import { EllipsisIcon, PencilIcon, Trash2Icon } from 'lucide-react';
import { makeDrawing, Note, shown } from '@/drawings/kit';
import { Box, Icon, Lit, Rule, Text } from '@/drawings/ui';

// One icon for each action, the same on every screen, so people learn it once.
const loop = 7.5;
const turn = loop / 3;
const actions = [
  { key: 'edit', name: 'Edit', icon: PencilIcon },
  { key: 'delete', name: 'Delete', icon: Trash2Icon },
  { key: 'more', name: 'More actions', icon: EllipsisIcon },
];
const column = (index: number) => 260 + index * 30;

export const { Hero, Compact } = makeDrawing({
  name: 'icons',
  loop,
  width: 340,
  height: 148,
  scale: 1.35,
  tracks: Object.fromEntries(
    actions.map(({ key }, index) => [key, shown(loop, turn * index, turn * (index + 1))])
  ),
  part: (
    <>
      {actions.map(({ key, name, icon }, index) => (
        <g key={key}>
          <Lit x={0} y={20 + index * 40} w={132} h={32} className={`icons-${key}`} />
          <Icon of={icon} x={18} y={36 + index * 40} className="text-foreground" />
          <Text x={36} y={36 + index * 40}>
            {name}
          </Text>
        </g>
      ))}
      <Box x={156} y={0} w={184} h={88} look="page" />
      <Rule d="M156 44.5h184" />
      <Box x={156} y={100} w={184} h={48} look="card" />
      {[
        ['Laptop', 22],
        ['Monitor', 66],
        ['Quote 4480', 124],
      ].map(([name, y]) => (
        <g key={name}>
          <Text x={170} y={Number(y)} size={13}>
            {String(name)}
          </Text>
          {actions.map(({ key, icon }, index) => (
            <g key={key}>
              <Lit x={column(index) - 14} y={Number(y) - 14} w={28} className={`icons-${key}`} />
              <Icon of={icon} x={column(index)} y={Number(y)} />
              <g className={`icons-${key}`}>
                <Icon of={icon} x={column(index)} y={Number(y)} className="text-docs-ink" />
              </g>
            </g>
          ))}
        </g>
      ))}
    </>
  ),
  notes: ({ x, y }) => (
    <Note x={x(0)} y={y(6)}>
      Learned once
    </Note>
  ),
});
