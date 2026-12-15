import { ArchiveIcon } from 'lucide-react';
import { across, makeDrawing, moves, opacity, pressed, shown } from '@/drawings/kit';
import { Box, Btn, Icon, Label, Quiet, Rule, Tap, Text, Window } from '@/drawings/ui';

// Confirms what people just did, offers a way back, then leaves on its own.
const loop = 7;

export const { Hero, Compact } = makeDrawing({
  name: 'toast',
  loop,
  width: 340,
  height: 168,
  scale: 1.3,
  tracks: {
    card: moves(loop, 0.4, [2.4, across(0)], [5.4, across(0, 70)]),
    seen: opacity([0, 1], [2.4, 1], [2.8, 0], [5.4, 0], [5.6, 1], [loop, 1]),
    back: shown(loop, 3.2, 5.3),
    gone: opacity([0, 1], [3, 1], [3.2, 0], [5.3, 0], [5.5, 1], [loop, 1]),
    tap: pressed(loop, 5.3),
  },
  part: (
    <Window w={340} h={168}>
      <Label x={20} y={26} size={16} className="font-semibold">
        Orders
      </Label>
      <Rule d="M0 48.5h340M0 88.5h340M0 128.5h340" />
      <g className="toast-gone">
        <Text x={20} y={68}>
          Order 4820
        </Text>
        <Text x={20} y={108}>
          Order 4819
        </Text>
      </g>
      <g className="toast-back">
        <Text x={20} y={68}>
          Order 4821
        </Text>
        <Text x={20} y={108}>
          Order 4820
        </Text>
      </g>
      <Icon of={ArchiveIcon} x={312} y={68} />
      <Icon of={ArchiveIcon} x={312} y={108} />
      <Tap x={312} y={68} className="toast-tap" />
      <g className="toast-seen">
        <g className="toast-card">
          <Box x={104} y={96} w={224} h={60} look="popup" r={12} />
          <Label x={120} y={116}>
            Order archived
          </Label>
          <Quiet x={120} y={136} size={13}>
            Order 4821 left the list.
          </Quiet>
          <Btn x={268} y={104} w={50} h={26}>
            Undo
          </Btn>
        </g>
      </g>
    </Window>
  ),
});
