import { ChevronLeftIcon, ChevronRightIcon, EllipsisIcon } from 'lucide-react';
import { makeDrawing, Note, pressed, shown } from '@/drawings/kit';
import { Box, Icon, Label, Tap } from '@/drawings/ui';

// Seven slots that never move: the numbers change in them, and the current page keeps the middle.
const loop = 7.5;
const turn = loop / 3;
const pages = [4, 5, 6];
const slot = (index: number) => 18 + index * 38;

export const { Hero, Compact } = makeDrawing({
  name: 'pagination',
  loop,
  width: 340,
  height: 36,
  scale: 1.35,
  tracks: {
    ...Object.fromEntries(
      pages.map((page, index) => [`at-${page}`, shown(loop, turn * index, turn * (index + 1))])
    ),
    tap: pressed(loop, turn, turn * 2),
  },
  part: (
    <>
      <Icon of={ChevronLeftIcon} x={slot(0)} y={18} className="text-foreground" />
      <Icon of={ChevronRightIcon} x={slot(8)} y={18} className="text-foreground" />
      <Box x={slot(4) - 18} y={0} w={36} h={36} look="field" />
      <Icon of={EllipsisIcon} x={slot(2)} y={18} />
      <Icon of={EllipsisIcon} x={slot(6)} y={18} />
      <Label x={slot(1)} y={18} anchor="middle">
        1
      </Label>
      <Label x={slot(7)} y={18} anchor="middle">
        10
      </Label>
      {pages.map((page) => (
        <g key={page} className={`pagination-at-${page}`}>
          {[-1, 0, 1].map((step) => (
            <Label key={step} x={slot(4 + step)} y={18} anchor="middle">
              {page + step}
            </Label>
          ))}
        </g>
      ))}
      <Tap x={slot(8)} y={18} className="pagination-tap" />
    </>
  ),
  notes: ({ x, y }) => (
    <>
      <path
        d={`M${x(slot(1) - 14)} ${y(50)}v6H${x(slot(7) + 14)}v-6`}
        className="stroke-draw-line"
      />
      <Note x={x(slot(4))} y={y(68)} anchor="middle">
        Always seven slots, the current page in the middle
      </Note>
    </>
  ),
});
