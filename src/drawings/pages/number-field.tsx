import { MinusIcon, PlusIcon } from 'lucide-react';
import { across, hidden, makeDrawing, moves, Note, pressed, shown } from '@/drawings/kit';
import { Box, Icon, Label, Rule, Tap } from '@/drawings/ui';

// One press, one step, and a stop at the limit: at 5 the plus turns off.
const loop = 8;
const steps = [1, 2, 3, 4, 5];
const tick = (value: number) => 8 + (value - 1) * 30;

export const { Hero, Compact } = makeDrawing({
  name: 'number-field',
  loop,
  width: 136,
  height: 92,
  scale: 2,
  tracks: {
    three: shown(loop, 0, 2),
    four: shown(loop, 2, 4),
    five: shown(loop, 4, 7.5),
    plus: hidden(loop, 4, 7.5),
    dot: moves(loop, 0.25, [2, across(0)], [4, across(30)], [7.5, across(60)]),
    tap: pressed(loop, 2, 4),
  },
  part: (
    <>
      <Box x={0} y={0} w={136} h={36} look="field" />
      <Rule d="M36 0.5v35M100 0.5v35" className="stroke-input" />
      <Icon of={MinusIcon} x={18} y={18} className="text-foreground" />
      <g className="opacity-64">
        <Icon of={PlusIcon} x={118} y={18} />
      </g>
      <g className="number-field-plus">
        <Icon of={PlusIcon} x={118} y={18} className="text-foreground" />
      </g>
      {['three', 'four', 'five'].map((key, index) => (
        <Label key={key} x={68} y={18} anchor="middle" className={`number-field-${key}`}>
          {String(index + 3)}
        </Label>
      ))}
      <Rule d={`M${tick(1)} 64h120`} className="stroke-draw-faint" />
      {steps.map((value) => (
        <path
          key={value}
          d={`M${tick(value)} 60v8`}
          className="stroke-draw-line"
          strokeWidth=".6"
        />
      ))}
      <circle cx={tick(3)} cy="64" r="4" className="number-field-dot fill-primary" />
      <Tap x={118} y={18} className="number-field-tap" />
    </>
  ),
  notes: ({ x, y }) => (
    <>
      {steps.map((value) => (
        <Note key={value} x={x(tick(value))} y={y(80)} anchor="middle">
          {String(value)}
        </Note>
      ))}
    </>
  ),
});
