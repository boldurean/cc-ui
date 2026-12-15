import { makeDrawing, pressed, shown } from '@/drawings/kit';
import { Backdrop, Box, Btn, Label, Quiet, Rule, Tap, Text, Window } from '@/drawings/ui';

// It asks before the action happens. Only the answer writes the parts off.
const loop = 7;

export const { Hero, Compact } = makeDrawing({
  name: 'alert-dialog',
  loop,
  width: 340,
  height: 164,
  scale: 1.3,
  tracks: {
    open: shown(loop, 0, 2.8),
    before: shown(loop, 0, 2.8),
    after: shown(loop, 2.8, 6.5),
    tap: pressed(loop, 2.6),
  },
  part: (
    <Window w={340} h={164}>
      <Label x={20} y={26} size={16} className="font-semibold">
        Stock
      </Label>
      <Rule d="M0 48.5h340M0 88.5h340M0 128.5h340" />
      <Text x={20} y={68}>
        Hinge
      </Text>
      <Text x={320} y={68} anchor="end" className="alert-dialog-before">
        12 in stock
      </Text>
      <Quiet x={320} y={68} anchor="end" className="alert-dialog-after">
        None in stock
      </Quiet>
      <Text x={20} y={108}>
        Bracket
      </Text>
      <Text x={320} y={108} anchor="end">
        40 in stock
      </Text>
      <g className="alert-dialog-open">
        <Backdrop w={340} h={164} />
        <Box x={30} y={18} w={280} h={128} look="popup" r={14} />
        <Label x={48} y={44} size={16} className="font-semibold">
          Write off 12 hinges?
        </Label>
        <Quiet x={48} y={70} size={13}>
          They leave the stock count for good.
        </Quiet>
        <Btn x={126} y={98} w={72}>
          Cancel
        </Btn>
        <Btn x={206} y={98} w={86} look="danger">
          Write off
        </Btn>
        <Tap x={249} y={116} className="alert-dialog-tap" />
      </g>
    </Window>
  ),
});
