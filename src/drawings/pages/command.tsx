import { SearchIcon } from 'lucide-react';
import { makeDrawing, shown } from '@/drawings/kit';
import { Box, Icon, Lit, Quiet, Rule, Text, Typed } from '@/drawings/ui';

// The first match is always highlighted, so Enter runs it.
const loop = 6.8;
const row = 24;
const lists = [
  {
    key: 'all',
    groups: [
      { name: 'Suggestions', items: ['Calendar', 'Clipboard history'] },
      { name: 'Commands', items: ['New order', 'Clear filters'] },
    ],
  },
  {
    key: 'some',
    groups: [
      { name: 'Suggestions', items: ['Clipboard history'] },
      { name: 'Commands', items: ['Clear filters'] },
    ],
  },
];
const shortcuts: Record<string, string> = { 'New order': '⌘N', 'Clear filters': '⌘⌫' };

const lines = (groups: (typeof lists)[number]['groups']) =>
  groups
    .flatMap(({ name, items }) => [
      { text: name, heading: true },
      ...items.map((text) => ({ text, heading: false })),
    ])
    .map((line, index) => ({ ...line, y: 44 + row * (index + 0.5) }));

export const { Hero, Compact } = makeDrawing({
  name: 'command',
  loop,
  width: 320,
  height: 192,
  scale: 1.14,
  tracks: {
    all: shown(loop, 0, 2.6),
    some: shown(loop, 2.6, 6.2),
  },
  part: lists.map(({ key, groups }) => (
    <g key={key} className={`command-${key}`}>
      <Box x={0} y={0} w={320} h={48 + lines(groups).length * row} look="popup" r={14} />
      <Icon of={SearchIcon} x={22} y={20} />
      {key === 'all' ? (
        <Quiet x={40} y={20}>
          Search or run a command
        </Quiet>
      ) : (
        <Typed x={40} y={20}>
          cl
        </Typed>
      )}
      <Rule d="M0 40.5h320" />
      <Lit x={4} y={44 + row} w={312} h={row} />
      {lines(groups).map(({ text, heading, y }) =>
        heading ? (
          <Quiet key={text} x={14} y={y} size={12}>
            {text}
          </Quiet>
        ) : (
          <g key={text}>
            <Text x={14} y={y}>
              {text}
            </Text>
            <Quiet x={306} y={y} size={12} anchor="end">
              {shortcuts[text] ?? ''}
            </Quiet>
          </g>
        )
      )}
    </g>
  )),
});
