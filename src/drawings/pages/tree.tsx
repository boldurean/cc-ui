import { across, hidden, makeDrawing, moves, pressed, shown } from '@/drawings/kit';
import { Box, Icon, Label, Lit, Tap, Text } from '@/drawings/ui';
import { Building2Icon, ChevronRightIcon, HardDriveIcon, ServerIcon } from 'lucide-react';

// A press on Rack A4: its arrow turns, two servers come out of it, and the rows below make room.
const loop = 7;
const press = 2;
const end = 5.6;
const row = 32;
const room = 2 * row;
const height = 6 * row + 16;

const y = (index: number) => 8 + row / 2 + index * row;
const step = 22;

type RowProps = { index: number; level: number; name: string; of: typeof ServerIcon };

const Row = ({ index, level, name, of }: RowProps) => (
  <>
    <Icon of={of} x={42 + level * step} y={y(index)} />
    <Text x={56 + level * step} y={y(index)}>
      {name}
    </Text>
  </>
);

export const { Hero, Compact } = makeDrawing({
  name: 'tree',
  loop,
  width: 250,
  height,
  scale: 1.05,
  tracks: {
    closed: hidden(loop, press, end),
    open: shown(loop, press, end),
    inside: shown(loop, press + 0.2, end),
    below: moves(loop, 0.35, [press, across(0, 0)], [end, across(0, room)]),
    press: pressed(loop, press),
    again: pressed(loop, end),
  },
  part: (
    <>
      <Box h={height} look="page" r={14} w={250} x={0} y={0} />
      <Icon
        className="rotate-90 origin-center [transform-box:fill-box]"
        of={ChevronRightIcon}
        size={14}
        x={20}
        y={y(0)}
      />
      <Row index={0} level={0} name="Dublin" of={Building2Icon} />
      <Lit h={row - 4} w={238} x={6} y={y(1) - row / 2 + 2} />
      <g className="tree-closed">
        <Icon of={ChevronRightIcon} size={14} x={20 + step} y={y(1)} />
      </g>
      <g className="tree-open">
        <Icon
          className="rotate-90 origin-center [transform-box:fill-box]"
          of={ChevronRightIcon}
          size={14}
          x={20 + step}
          y={y(1)}
        />
      </g>
      <Icon of={ServerIcon} x={42 + step} y={y(1)} />
      <Label className="font-semibold" x={56 + step} y={y(1)}>
        Rack A4
      </Label>
      <g className="tree-inside">
        <Row index={2} level={2} name="Server 1" of={HardDriveIcon} />
        <Row index={3} level={2} name="Server 2" of={HardDriveIcon} />
      </g>
      <g className="tree-below">
        <Icon of={ChevronRightIcon} size={14} x={20 + step} y={y(2)} />
        <Row index={2} level={1} name="Rack A5" of={ServerIcon} />
        <Icon of={ChevronRightIcon} size={14} x={20} y={y(3)} />
        <Row index={3} level={0} name="Leeds" of={Building2Icon} />
      </g>
      <Tap className="tree-press" x={150} y={y(1)} />
      <Tap className="tree-again" x={150} y={y(1)} />
    </>
  ),
});
