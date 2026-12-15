import { makeDrawing, Note, pressed, shown } from '@/drawings/kit';
import { Box, Label, Ring, Tap } from '@/drawings/ui';

// One paste fills every box: each digit takes its own place, and the space is dropped.
const loop = 6.4;
const boxes = [0, 1, 2, 3, 4, 5].map((index) => ({
  index,
  digit: String(index + 1),
  x: index * 44 + (index > 2 ? 20 : 0),
}));

export const { Hero, Compact } = makeDrawing({
  name: 'otp-field',
  loop,
  width: 276,
  height: 64,
  scale: 1.6,
  tracks: {
    focus: shown(loop, 0, 2.2),
    last: shown(loop, 2.8, 5.8),
    paste: shown(loop, 0, 2.2),
    tap: pressed(loop, 2),
    ...Object.fromEntries(
      boxes.map(({ index }) => [`digit-${index}`, shown(loop, 2.2 + index * 0.1, 5.8)])
    ),
  },
  part: (
    <>
      <Label x={0} y={8}>
        Code from your message
      </Label>
      {boxes.map(({ index, digit, x }) => (
        <g key={index}>
          <Box x={x} y={28} w={36} h={36} look="field" />
          <Label x={x + 18} y={46} size={18} anchor="middle" className={`otp-field-digit-${index}`}>
            {digit}
          </Label>
        </g>
      ))}
      <path d="M134 46h8" className="stroke-draw-line" strokeWidth="1.5" strokeLinecap="round" />
      <Ring x={0} y={28} w={36} h={36} className="otp-field-focus" />
      <Ring x={240} y={28} w={36} h={36} className="otp-field-last" />
      <Tap x={18} y={46} className="otp-field-tap" />
    </>
  ),
  notes: ({ x, y }) => (
    <g className="otp-field-paste">
      <Box x={x(0)} y={y(78)} w={104} h={26} r={6} look="muted" />
      <Note x={x(0) + 12} y={y(78) + 13}>
        Paste 123 456
      </Note>
    </g>
  ),
});
