import { makeDrawing, Note, pressed, shown } from '@/drawings/kit';
import { Box, Btn, Label, Quiet, Ring, Tap } from '@/drawings/ui';

// The same words lead to the same action: Move pieces… opens it, Move pieces does it.
const loop = 7.5;

export const { Hero, Compact } = makeDrawing({
  name: 'writing',
  loop,
  width: 300,
  height: 170,
  scale: 1.25,
  tracks: {
    open: shown(loop, 0, 5),
    same: shown(loop, 1, 3.6),
    tap: pressed(loop, 4.8),
    press: pressed(loop, loop - 0.31),
  },
  part: (
    <>
      <Btn x={0} y={0} w={118}>
        Move pieces…
      </Btn>
      <g className="writing-open">
        <Box x={0} y={44} w={300} h={126} look="popup" r={14} />
        <Label x={18} y={70} size={16} className="font-semibold">
          Move 3 pieces to Plant 2?
        </Label>
        <Quiet x={18} y={94}>
          They arrive on Friday.
        </Quiet>
        <Btn x={96} y={122} w={72}>
          Cancel
        </Btn>
        <Btn x={176} y={122} w={108} look="main">
          Move pieces
        </Btn>
        <Tap x={230} y={140} className="writing-tap" />
      </g>
      <g className="writing-same">
        <Ring x={0} y={0} w={118} h={32} />
        <Ring x={174} y={120} w={112} h={36} r={12} />
      </g>
      <Tap x={59} y={16} className="writing-press" />
    </>
  ),
  notes: ({ x, y }) => (
    <Note x={x(130)} y={y(16)} className="writing-same">
      The same words, not OK or Yes
    </Note>
  ),
});
