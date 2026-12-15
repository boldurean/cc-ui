import { across, hidden, makeDrawing, moves, Note, pressed, shown } from '@/drawings/kit';
import { Tap, Text } from '@/drawings/ui';

// The same part twice. A press changes the state of both, and only the styled one shows it: Base UI
// sets the attribute, our classes answer it. The bare part is dashed, as it has no look of its own.
const loop = 6.4;
const size = { w: 30, h: 18, thumb: 8 };
const columns = [
  { name: 'SwitchPrimitive', middle: 80 },
  { name: 'Switch', middle: 260 },
];
const states = [
  { key: 'on', words: 'data-checked' },
  { key: 'off', words: 'data-unchecked' },
];
const place = (middle: number) => `translate(${middle - size.w * 1.5} 0) scale(3)`;

const Bare = () => (
  <g transform={place(80)} strokeDasharray="4 5" className="stroke-draw-line">
    <rect x=".2" y=".2" width="29.6" height="17.6" rx="8.8" vectorEffect="non-scaling-stroke" />
    <circle cx="9" cy="9" r="6" vectorEffect="non-scaling-stroke" />
  </g>
);

const Styled = () => (
  <g transform={place(260)}>
    <rect width={size.w} height={size.h} rx="9" className="fill-input" />
    <rect width={size.w} height={size.h} rx="9" className="primitives-on fill-primary" />
    <circle cx="9" cy="9" r={size.thumb} className="primitives-thumb fill-background" />
  </g>
);

export const { Hero, Compact } = makeDrawing({
  name: 'primitives',
  loop,
  width: 340,
  height: 122,
  scale: 1.35,
  top: 16,
  tracks: {
    on: hidden(loop, 2.6, 5.6),
    off: shown(loop, 2.6, 5.6),
    thumb: moves(loop, 0.2, [2.6, across(12)], [5.6, across(0)]),
    tap: pressed(loop, 2.6, 5.6),
  },
  part: (
    <>
      <Bare />
      <Styled />
      {columns.map(({ name, middle }) => (
        <g key={name}>
          <Text x={middle} y={74} size={13} anchor="middle" className="font-mono">
            {name}
          </Text>
          <rect x={middle - 64} y="94" width="128" height="26" rx="7" className="fill-code-chip" />
          {states.map(({ key, words }) => (
            <Text
              key={key}
              x={middle}
              y={107}
              size={13}
              anchor="middle"
              className={`primitives-${key} fill-code-chip-foreground font-mono`}
            >
              {words}
            </Text>
          ))}
          <Tap x={middle} y={27} className="primitives-tap" />
        </g>
      ))}
    </>
  ),
  notes: ({ x, y }) => (
    <>
      <Note x={x(80)} y={y(138)} anchor="middle">
        The behavior, no look
      </Note>
      <Note x={x(260)} y={y(138)} anchor="middle">
        The same, with our classes
      </Note>
    </>
  ),
});
