import { Grid2x2Icon } from 'lucide-react';
import { hidden, makeDrawing, Note, pressed, shown } from '@/drawings/kit';
import { Box, Icon, Label, Tap } from '@/drawings/ui';

// The fill holds what the press turned on: the view beside it is a grid while Grid is on.
const loop = 6.4;
const items = ['Hinge', 'Bracket', 'Cable set', 'Panel'];
const view = { x: 104, w: 236, gap: 8 };

const Item = ({
  x,
  y,
  w,
  h,
  name,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  name: string;
}) => (
  <>
    <Box x={x} y={y} w={w} h={h} look="card" />
    <Label x={x + 14} y={y + h / 2}>
      {name}
    </Label>
  </>
);

export const { Hero, Compact } = makeDrawing({
  name: 'toggle',
  loop,
  width: 340,
  height: 152,
  tracks: {
    on: hidden(loop, 2.4, 5.8),
    off: shown(loop, 2.4, 5.8),
    tap: pressed(loop, 2.4, 5.8),
  },
  part: (
    <>
      <Box x={0} y={60} w={68} h={32} look="field" />
      <Box
        x={0}
        y={60}
        w={68}
        h={32}
        look="field"
        className="toggle-on fill-input dark:fill-input"
      />
      <Icon of={Grid2x2Icon} x={16} y={76} className="text-foreground" />
      <Label x={29} y={76}>
        Grid
      </Label>
      <g className="toggle-on">
        {items.map((name, index) => (
          <Item
            key={name}
            x={view.x + (index % 2) * ((view.w + view.gap) / 2)}
            y={Math.floor(index / 2) * 80}
            w={(view.w - view.gap) / 2}
            h={72}
            name={name}
          />
        ))}
      </g>
      <g className="toggle-off">
        {items.map((name, index) => (
          <Item key={name} x={view.x} y={index * 40} w={view.w} h={32} name={name} />
        ))}
      </g>
      <Tap x={34} y={92} className="toggle-tap" />
    </>
  ),
  notes: ({ x, y }) => (
    <>
      <Note x={x(34)} y={y(44)} anchor="middle" className="toggle-on">
        On
      </Note>
      <Note x={x(34)} y={y(44)} anchor="middle" className="toggle-off">
        Off
      </Note>
    </>
  ),
});
