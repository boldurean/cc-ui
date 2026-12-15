import { ChevronDownIcon } from 'lucide-react';
import { makeDrawing, type Stop, shown } from '@/drawings/kit';
import { Box, Icon, Label, Lit, Quiet } from '@/drawings/ui';

// One panel moves between the headings and takes the size of what it shows.
const loop = 6.8;
const menus = [
  {
    key: 'orders',
    x: 0,
    w: 250,
    links: [
      ['Open orders', 'What is on its way'],
      ['Suppliers', 'Who you buy from'],
      ['Returns', 'Parts that go back'],
    ],
  },
  {
    key: 'help',
    x: 90,
    w: 220,
    links: [
      ['Guides', 'How things work'],
      ['Contact', 'Talk to a person'],
    ],
  },
];

// The outgoing panel leaves toward the new heading, the incoming one arrives from the old.
const glide = (here: number, there: number, first: boolean): Stop[] => {
  const still = 'transform:translateX(0)';
  const away = `transform:translateX(${(there - here) / 2}px)`;
  return first
    ? [
        [0, still],
        [2.6, still],
        [2.9, away],
        [6, away],
        [6.3, still],
        [loop, still],
      ]
    : [
        [0, away],
        [2.6, away],
        [2.9, still],
        [6, still],
        [6.3, away],
        [loop, away],
      ];
};

export const { Hero, Compact } = makeDrawing({
  name: 'navigation-menu',
  loop,
  width: 320,
  height: 176,
  scale: 1.2,
  tracks: {
    orders: shown(loop, 0, 2.6),
    help: shown(loop, 2.65, 6),
    'orders-panel': glide(0, 90, true),
    'help-panel': glide(90, 0, false),
  },
  part: (
    <>
      <Lit x={0} y={0} w={86} h={32} className="navigation-menu-orders" />
      <Lit x={90} y={0} w={74} h={32} className="navigation-menu-help" />
      <Label x={12} y={16}>
        Orders
      </Label>
      <Icon of={ChevronDownIcon} x={71} y={16} size={14} />
      <Label x={102} y={16}>
        Help
      </Label>
      <Icon of={ChevronDownIcon} x={149} y={16} size={14} />
      <Label x={180} y={16}>
        Status
      </Label>
      {menus.map(({ key, x, w, links }) => (
        <g key={key} className={`navigation-menu-${key}`}>
          <g className={`navigation-menu-${key}-panel`}>
            <Box x={x} y={38} w={w} h={links.length * 44 + 6} look="popup" r={12} />
            {links.map(([title, words], index) => (
              <g key={title}>
                <Label x={x + 16} y={54 + index * 44}>
                  {title}
                </Label>
                <Quiet x={x + 16} y={72 + index * 44} size={13}>
                  {words}
                </Quiet>
              </g>
            ))}
          </g>
        </g>
      ))}
    </>
  ),
});
