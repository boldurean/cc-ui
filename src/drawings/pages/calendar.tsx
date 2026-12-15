import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { makeDrawing, opacity, pressed, shown } from '@/drawings/kit';
import { Icon, Label, Month, Tap } from '@/drawings/ui';

// A range grows into one band: two filled ends, square where they meet the days between.
const loop = 6.8;
const cell = { w: 40, h: 22 };
const grid = { x: 0, y: 30 };
const row = grid.y + cell.h * 3;
const column = (index: number) => grid.x + index * cell.w;
const middle = row + cell.h / 2;

const startAlone = `M${column(1) + 8} ${row}h24a8 8 0 0 1 8 8v6a8 8 0 0 1 -8 8h-24a8 8 0 0 1 -8 -8v-6a8 8 0 0 1 8 -8z`;
const startJoined = `M${column(1) + 8} ${row}h32v22h-32a8 8 0 0 1 -8 -8v-6a8 8 0 0 1 8 -8z`;
const endJoined = `M${column(4)} ${row}h32a8 8 0 0 1 8 8v6a8 8 0 0 1 -8 8h-32z`;

export const { Hero, Compact } = makeDrawing({
  name: 'calendar',
  loop,
  width: cell.w * 7,
  height: 184,
  scale: 1.2,
  tracks: {
    one: shown(loop, 0, 2.6),
    range: shown(loop, 2.6, 6.2),
    band: [
      [0, 'transform:scaleX(0)'],
      [2.6, 'transform:scaleX(0)'],
      [3, 'transform:scaleX(1)'],
      [6.2, 'transform:scaleX(1)'],
      [6.5, 'transform:scaleX(0)'],
      [loop, 'transform:scaleX(0)'],
    ],
    end: opacity([0, 0], [2.9, 0], [3.05, 1], [6.2, 1], [6.35, 0], [loop, 0]),
    tap: pressed(loop, 2.6),
  },
  part: (
    <>
      <Label x={column(3.5)} y={12} anchor="middle">
        December 2026
      </Label>
      <Icon of={ChevronLeftIcon} x={column(0.5)} y={12} />
      <Icon of={ChevronRightIcon} x={column(6.5)} y={12} />
      <rect
        x={column(2)}
        y={row}
        width={cell.w * 2}
        height={cell.h}
        className="calendar-band fill-accent"
        style={{ transformOrigin: `${column(2)}px 0` }}
      />
      <path d={startAlone} className="calendar-one fill-primary" />
      <path d={startJoined} className="calendar-range fill-primary" />
      <path d={endJoined} className="calendar-end fill-primary" />
      <Month x={grid.x} y={grid.y} cell={cell} />
      <Label
        x={column(1.5)}
        y={middle}
        size={13}
        anchor="middle"
        className="fill-primary-foreground"
      >
        15
      </Label>
      <Label
        x={column(4.5)}
        y={middle}
        size={13}
        anchor="middle"
        className="calendar-end fill-primary-foreground"
      >
        18
      </Label>
      <Tap x={column(4.5)} y={middle} className="calendar-tap" />
    </>
  ),
});
