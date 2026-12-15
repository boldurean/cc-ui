import { CalendarIcon } from 'lucide-react';
import { makeDrawing, pressed, shown } from '@/drawings/kit';
import { Box, Icon, Label, Month, Quiet, Tap, Text } from '@/drawings/ui';

// One press picks, closes and writes the date in full.
const loop = 6.8;
const cell = { w: 30, h: 19 };
const month = { x: 8, y: 64 };
const day = { x: month.x + cell.w * 0.5, y: month.y + cell.h * 3.5 };

export const { Hero, Compact } = makeDrawing({
  name: 'date-picker',
  loop,
  width: 226,
  height: 184,
  scale: 1.2,
  tracks: {
    open: shown(loop, 0, 2.8),
    picked: shown(loop, 2.4, 6.2),
    empty: shown(loop, 0, 2.4),
    tap: pressed(loop, 2.5),
  },
  part: (
    <>
      <Box x={0} y={0} w={226} h={32} look="field" />
      <Icon of={CalendarIcon} x={20} y={16} />
      <Quiet x={36} y={16} className="date-picker-empty">
        Pick a date
      </Quiet>
      <Text x={36} y={16} className="date-picker-picked">
        14 December 2026
      </Text>
      <g className="date-picker-open">
        <Box x={0} y={36} w={226} h={148} look="popup" />
        <Label x={113} y={52} size={13} anchor="middle">
          December 2026
        </Label>
        <rect
          x={day.x - 14}
          y={day.y - 9}
          width="28"
          height="18"
          rx="6"
          className="date-picker-picked fill-primary"
        />
        <Month x={month.x} y={month.y} cell={cell} weeks={5} size={12} />
        <Label
          x={day.x}
          y={day.y}
          size={12}
          anchor="middle"
          className="date-picker-picked fill-primary-foreground"
        >
          14
        </Label>
        <Tap x={day.x} y={day.y} className="date-picker-tap" />
      </g>
    </>
  ),
});
