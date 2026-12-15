import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { makeDrawing, opacity, pressed } from '@/drawings/kit';
import { Icon, Label, Month, Tap } from '@/drawings/ui';

// A range grows as a light band under its days. The two filled ends keep their shape on top of it.
const loop = 6.8;
const cell = { w: 40, h: 22 };
const grid = { x: 0, y: 30 };
const row = grid.y + cell.h * 3;
const column = (index: number) => grid.x + index * cell.w;
const middle = row + cell.h / 2;

const endAt = (index: number) =>
  `M${column(index) + 8} ${row}h24a8 8 0 0 1 8 8v6a8 8 0 0 1 -8 8h-24a8 8 0 0 1 -8 -8v-6a8 8 0 0 1 8 -8z`;

export const { Hero, Compact } = makeDrawing({
  name: 'calendar',
  loop,
  width: cell.w * 7,
  height: 184,
  scale: 1.2,
  tracks: {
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
        x={column(1.5)}
        y={row}
        width={cell.w * 3}
        height={cell.h}
        className="calendar-band fill-primary/8"
        style={{ transformOrigin: `${column(1.5)}px 0` }}
      />
      <path d={endAt(1)} className="fill-primary" />
      <path d={endAt(4)} className="calendar-end fill-primary" />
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
