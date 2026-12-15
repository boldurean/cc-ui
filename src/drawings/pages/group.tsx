import { EllipsisIcon, FileIcon, ImageIcon } from 'lucide-react';
import { across, makeDrawing, moves, Note, opacity } from '@/drawings/kit';
import { Box, Icon, Label, Rule } from '@/drawings/ui';

// Where two controls meet, the corners go square and one line stays between them.
const loop = 6.4;
const widths = [78, 84, 36];
const starts = [0, 78, 162];
const gap = 12;

const Contents = ({ index }: { index: number }) => {
  const x = starts.at(index) ?? 0;
  if (index === 2) return <Icon of={EllipsisIcon} x={x + 18} y={18} className="text-foreground" />;
  const [name, icon] = index === 0 ? ['Files', FileIcon] : ['Media', ImageIcon];
  return (
    <>
      <Icon of={icon} x={x + 19} y={18} className="text-foreground" />
      <Label x={x + 32} y={18}>
        {name}
      </Label>
    </>
  );
};

const slide = (distance: number) => moves(loop, 0.6, [2.4, across(0)], [5.8, across(distance)]);

export const { Hero, Compact } = makeDrawing({
  name: 'group',
  loop,
  width: 222,
  height: 36,
  scale: 1.9,
  tracks: {
    first: slide(-gap),
    second: slide(0),
    third: slide(gap),
    joined: opacity([0, 1], [2.4, 1], [2.5, 0], [6.3, 0], [6.4, 1]),
    apart: opacity([0, 0], [2.4, 0], [2.5, 1], [6.3, 1], [6.4, 0]),
  },
  part: (
    <g transform="translate(12 0)">
      <g className="group-joined">
        <Box x={0} y={0} w={198} h={36} look="field" />
        <Rule d="M78 0.5v35M162 0.5v35" className="stroke-input" />
      </g>
      {['first', 'second', 'third'].map((key, index) => (
        <g key={key} className={`group-${key}`}>
          <Box
            x={starts.at(index) ?? 0}
            y={0}
            w={widths.at(index) ?? 0}
            h={36}
            look="field"
            className="group-apart"
          />
          <Contents index={index} />
        </g>
      ))}
    </g>
  ),
  notes: ({ x, y }) => (
    <>
      <Note x={x(111)} y={y(52)} anchor="middle" className="group-joined">
        Together: one frame, round only at its ends
      </Note>
      <Note x={x(111)} y={y(52)} anchor="middle" className="group-apart">
        Apart: each round on its own
      </Note>
    </>
  ),
});
