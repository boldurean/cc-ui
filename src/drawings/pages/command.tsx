import {
  ArrowDownIcon,
  ArrowUpIcon,
  CalendarIcon,
  ClipboardIcon,
  CornerDownLeftIcon,
  ListXIcon,
  NotebookPenIcon,
  SearchIcon,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { makeDrawing, Note, shown } from '@/drawings/kit';
import { Box, Icon, Quiet, Rule, Text, Typed } from '@/drawings/ui';

// The palette at its real measures: a gray window with an 8 px inset, the field as a white plate, 40
// px items and a white strip of key hints along the bottom. The list changes under the highlight,
// and the highlight stays on the first match, so Enter runs it.
const loop = 6.8;
const size = { w: 340, h: 224, r: 22 };
const firstRow = 92;
const rowPitch = 44;
const footer = { top: 180, middle: 202 };
const lists = [
  {
    key: 'all',
    group: 'Suggestions',
    items: [
      { name: 'Calendar', icon: CalendarIcon, keys: '' },
      { name: 'Notes', icon: NotebookPenIcon, keys: '' },
    ],
  },
  {
    key: 'some',
    group: 'Commands',
    items: [
      { name: 'Clipboard history', icon: ClipboardIcon, keys: '⌥C' },
      { name: 'Clear filters', icon: ListXIcon, keys: '⌥F' },
    ],
  },
];
const strip = `M.5 ${footer.top}H339.5V202a21.5 21.5 0 0 1 -21.5 21.5H22a21.5 21.5 0 0 1 -21.5 -21.5z`;

type KeyProps = { x: number; w?: number; children: ReactNode };

const Key = ({ x, w = 20, children }: KeyProps) => (
  <>
    <Box x={x} y={footer.middle - 10} w={w} h={20} r={6} look="muted" />
    {children}
  </>
);

const Hint = ({ x, anchor, children }: { x: number; anchor?: 'end'; children: string }) => (
  <Quiet x={x} y={footer.middle} size={12} anchor={anchor}>
    {children}
  </Quiet>
);

const Footer = () => (
  <>
    <path d={strip} className="fill-background dark:fill-muted" />
    <Rule d={`M0 ${footer.top + 0.5}h${size.w}`} />
    <Key x={20}>
      <Icon of={ArrowUpIcon} x={30} y={footer.middle} size={12} />
    </Key>
    <Key x={44}>
      <Icon of={ArrowDownIcon} x={54} y={footer.middle} size={12} />
    </Key>
    <Hint x={72}>Navigate</Hint>
    <Key x={138}>
      <Icon of={CornerDownLeftIcon} x={148} y={footer.middle} size={12} />
    </Key>
    <Hint x={166}>Open</Hint>
    <Key x={251} w={29}>
      <Quiet x={265.5} y={footer.middle} size={12} anchor="middle" className="font-medium">
        Esc
      </Quiet>
    </Key>
    <Hint x={320} anchor="end">
      Close
    </Hint>
  </>
);

export const { Hero, Compact } = makeDrawing({
  name: 'command',
  loop,
  width: size.w,
  height: size.h,
  scale: 0.97,
  tracks: {
    all: shown(loop, 0, 2.6),
    some: shown(loop, 2.6, 6.2),
  },
  part: (
    <>
      <Box x={0} y={0} {...size} look="card" className="dark:stroke-input" />
      <Box x={8} y={8} w={324} h={48} r={14} look="field" className="dark:fill-input" />
      <Icon of={SearchIcon} x={30} y={32} size={20} />
      <Quiet x={50} y={32} size={16} className="command-all">
        Search for apps and commands…
      </Quiet>
      <Typed x={50} y={32} size={16} className="command-some">
        cl
      </Typed>
      <rect x="8" y={firstRow} width="324" height="40" rx="14" className="fill-primary/8" />
      {lists.map(({ key, group, items }) => (
        <g key={key} className={`command-${key}`}>
          <Quiet x={20} y={74} size={12} className="font-medium">
            {group}
          </Quiet>
          {items.map(({ name, icon, keys }, index) => {
            const y = firstRow + 20 + index * rowPitch;
            return (
              <g key={name}>
                <Icon of={icon} x={30} y={y} className={index === 0 ? 'text-primary' : undefined} />
                <Text x={50} y={y}>
                  {name}
                </Text>
                <Quiet x={320} y={y} size={12} anchor="end" className="font-medium">
                  {keys}
                </Quiet>
              </g>
            );
          })}
        </g>
      ))}
      <Footer />
    </>
  ),
  notes: ({ x, y }) => (
    <>
      <Note x={x(0) - 14} y={y(firstRow + 12)} anchor="end">
        Always the first match,
      </Note>
      <Note x={x(0) - 14} y={y(firstRow + 12) + 16} anchor="end">
        so Enter runs it
      </Note>
    </>
  ),
});
