import { EyeIcon, EyeOffIcon } from 'lucide-react';
import { hidden, makeDrawing, pressed, shown } from '@/drawings/kit';
import { Field, Icon, Tap, Typed } from '@/drawings/ui';

// A press on the eye turns the dots into words, and the next one turns them back.
const loop = 6;
const from = 1.6;
const to = 4.4;
const dots = Array.from({ length: 13 }, (_, index) => 16 + index * 9);

export const { Hero, Compact } = makeDrawing({
  name: 'password-field',
  loop,
  width: 280,
  height: 56,
  scale: 1.6,
  tracks: {
    dots: hidden(loop, from, to),
    words: shown(loop, from, to),
    tap: pressed(loop, from, to),
  },
  part: (
    <>
      <Field x={0} y={0} w={280} label="Password" />
      <g className="password-field-dots">
        {dots.map((x) => (
          <circle className="fill-foreground" cx={x} cy={40} key={x} r={2.75} />
        ))}
        <Icon of={EyeOffIcon} x={260} y={40} />
      </g>
      <g className="password-field-words">
        <Typed x={12} y={40}>
          copper window
        </Typed>
        <Icon of={EyeIcon} x={260} y={40} />
      </g>
      <Tap x={260} y={40} className="password-field-tap" />
    </>
  ),
});
