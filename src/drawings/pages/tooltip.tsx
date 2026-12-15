import { CopyIcon, PrinterIcon, Trash2Icon } from 'lucide-react';
import { across, makeDrawing, moves, shown } from '@/drawings/kit';
import { Box, Icon, Text } from '@/drawings/ui';

// An icon button says its name when the pointer rests on it.
const loop = 7.5;
const turn = loop / 3;
const buttons = [
  { key: 'print', icon: PrinterIcon, name: 'Print label', w: 76 },
  { key: 'copy', icon: CopyIcon, name: 'Duplicate', w: 70 },
  { key: 'remove', icon: Trash2Icon, name: 'Delete', w: 52 },
];

export const { Hero, Compact } = makeDrawing({
  name: 'tooltip',
  loop,
  width: 168,
  height: 76,
  scale: 2,
  tracks: {
    pointer: moves(
      loop,
      0.35,
      ...buttons.map((_, index) => [turn * (index + 1) - 0.4, across(index * 46)] as const)
    ),
    ...Object.fromEntries(
      buttons.map(({ key }, index) => [
        key,
        shown(loop, index === 0 ? 0 : turn * index, turn * (index + 1) - 0.4),
      ])
    ),
  },
  part: [
    ...buttons.map(({ key, icon, name, w }, index) => {
      const center = 38 + index * 46;
      return (
        <g key={key}>
          <Box x={center - 18} y={36} w={36} h={36} look="field" />
          <Icon of={icon} x={center} y={54} className="text-foreground" />
          <g className={`tooltip-${key}`}>
            <Box x={center - w / 2} y={4} w={w} h={26} r={8} look="popup" />
            <Text x={center} y={17} size={12} anchor="middle">
              {name}
            </Text>
          </g>
        </g>
      );
    }),
    <path
      key="pointer"
      d="M44 60v13l3.2-3 2 4.6 2.4-1-2-4.5h4.3z"
      vectorEffect="non-scaling-stroke"
      className="tooltip-pointer fill-foreground stroke-background"
    />,
  ],
});
