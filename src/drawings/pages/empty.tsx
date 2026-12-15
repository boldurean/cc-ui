import { CalendarIcon } from 'lucide-react';
import { makeDrawing, pressed, shown } from '@/drawings/kit';
import { Box, Btn, Icon, Label, Quiet, Rule, Tap, Text } from '@/drawings/ui';

// Why there is nothing here yet, and the one thing to do next.
const loop = 7;
const meetings = [
  ['Stock review', 'Monday, 10:00'],
  ['Supplier call', 'Wednesday, 14:30'],
  ['Site visit, Leeds', 'Friday, 9:00'],
];

export const { Hero, Compact } = makeDrawing({
  name: 'empty',
  loop,
  width: 320,
  height: 160,
  scale: 1.35,
  tracks: {
    none: shown(loop, 0, 2.8),
    some: shown(loop, 2.8, 6.6),
    tap: pressed(loop, 2.6),
  },
  part: (
    <>
      <Box x={0} y={0} w={320} h={160} look="page" r={12} />
      <g className="empty-none">
        <g transform="rotate(-10 160 48)">
          <Box x={140} y={14} w={36} h={36} r={8} look="popup" />
        </g>
        <g transform="rotate(10 160 48)">
          <Box x={144} y={14} w={36} h={36} r={8} look="popup" />
        </g>
        <Box x={142} y={14} w={36} h={36} r={8} look="popup" />
        <Icon of={CalendarIcon} x={160} y={32} size={18} className="text-foreground" />
        <Label x={160} y={70} size={16} anchor="middle" className="font-semibold">
          No meetings yet
        </Label>
        <Quiet x={160} y={92} anchor="middle">
          Create one to invite people.
        </Quiet>
        <Btn x={97} y={112} w={126} look="main">
          Create meeting
        </Btn>
        <Tap x={160} y={130} className="empty-tap" />
      </g>
      <g className="empty-some">
        <Rule d="M0 53.5h320M0 106.5h320" />
        {meetings.map(([name, when], index) => (
          <g key={name}>
            <Text x={18} y={27 + index * 53}>
              {name}
            </Text>
            <Quiet x={302} y={27 + index * 53} anchor="end">
              {when}
            </Quiet>
          </g>
        ))}
      </g>
    </>
  ),
});
