import { makeDrawing, Note, pressed, shown } from '@/drawings/kit';
import { Field, Quiet, Ring, Tap, Typed } from '@/drawings/ui';

// One line that people type into: focus lights the frame, and the value replaces the placeholder.
const loop = 7.2;
const typed = [
  { key: 'empty', text: '', from: 1.8, to: 2.5 },
  { key: 'some', text: 'PO-', from: 2.5, to: 2.9 },
  { key: 'more', text: 'PO-482', from: 2.9, to: 3.3 },
  { key: 'all', text: 'PO-48213', from: 3.3, to: 6.6 },
];

export const { Hero, Compact } = makeDrawing({
  name: 'input',
  loop,
  width: 280,
  height: 56,
  scale: 1.6,
  tracks: {
    rest: shown(loop, 0, 1.8),
    hint: shown(loop, 0, 2.5),
    focus: shown(loop, 1.8, 6.6),
    tap: pressed(loop, 1.8),
    ...Object.fromEntries(typed.map(({ key, from, to }) => [key, shown(loop, from, to)])),
  },
  part: (
    <>
      <Field x={0} y={0} w={280} label="Order number" />
      <Ring x={0} y={24} w={280} h={32} className="input-focus" />
      <Quiet x={12} y={40} className="input-hint">
        e.g. PO-48213
      </Quiet>
      {typed.map(({ key, text }) => (
        <g key={key} className={`input-${key}`}>
          <Typed x={12} y={40}>
            {text}
          </Typed>
        </g>
      ))}
      <Tap x={150} y={40} className="input-tap" />
    </>
  ),
  notes: ({ x, y }) => (
    <>
      <Note x={x(0)} y={y(74)} className="input-hint">
        The placeholder is a hint, not a value
      </Note>
      <Note x={x(0)} y={y(74)} className="input-all">
        The value
      </Note>
    </>
  ),
});
