import { makeDrawing, pressed, shown } from '@/drawings/kit';
import { Field, Quiet, Ring, Tap, Text, Typed } from '@/drawings/ui';

// Text that runs over more than one line: it wraps inside the same frame.
const loop = 8;
const lines = [
  'Ring at gate B, then drive round to dock 4.',
  'The pallet goes on the left rack.',
  'Call Mira if nobody is there.',
];
const ends = [3, 4.2, 7.4];
const starts = [1.8, 3, 4.2];

export const { Hero, Compact } = makeDrawing({
  name: 'textarea',
  loop,
  width: 320,
  height: 124,
  scale: 1.4,
  tracks: {
    hint: shown(loop, 0, 1.8),
    focus: shown(loop, 1.8, 7.4),
    tap: pressed(loop, 1.8),
    ...Object.fromEntries(
      lines.flatMap((_, index) => [
        [`typing-${index}`, shown(loop, starts.at(index) ?? 0, ends.at(index) ?? 0)],
        [`line-${index}`, shown(loop, ends.at(index) ?? 0, 7.4)],
      ])
    ),
  },
  part: (
    <>
      <Field x={0} y={0} w={320} h={100} label="Delivery note" />
      <Ring x={0} y={24} w={320} h={100} className="textarea-focus" />
      <Quiet x={12} y={44} className="textarea-hint">
        Where should the driver leave it?
      </Quiet>
      {lines.map((line, index) => (
        <g key={line}>
          <g className={`textarea-typing-${index}`}>
            <Typed x={12} y={44 + index * 24}>
              {line}
            </Typed>
          </g>
          {index < 2 ? (
            <g className={`textarea-line-${index}`}>
              <Text x={12} y={44 + index * 24}>
                {line}
              </Text>
            </g>
          ) : null}
        </g>
      ))}
      <Tap x={160} y={74} className="textarea-tap" />
    </>
  ),
});
