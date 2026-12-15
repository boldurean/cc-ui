import { XIcon } from 'lucide-react';
import { makeDrawing, pressed, shown } from '@/drawings/kit';
import {
  Backdrop,
  Box,
  Btn,
  Icon,
  Label,
  Quiet,
  Ring,
  Rule,
  Tap,
  Text,
  Typed,
  Window,
} from '@/drawings/ui';

// A short task over the page, and back when it is done: Save closes it and the row has the new name.
const loop = 7.4;

export const { Hero, Compact } = makeDrawing({
  name: 'dialog',
  loop,
  width: 340,
  height: 168,
  scale: 1.3,
  tracks: {
    open: shown(loop, 0, 3.4),
    before: shown(loop, 0, 1.4),
    after: shown(loop, 1.4, 3.4),
    old: shown(loop, 0, 3.4),
    new: shown(loop, 3.4, 6.9),
    tap: pressed(loop, 3.2),
  },
  part: (
    <Window w={340} h={168}>
      <Label x={20} y={26} size={16} className="font-semibold">
        Orders
      </Label>
      <Rule d="M0 48.5h340M0 88.5h340M0 128.5h340" />
      <Text x={20} y={68}>
        PO-48213
      </Text>
      <Text x={110} y={68} className="dialog-old">
        Pumps for line 2
      </Text>
      <Text x={110} y={68} className="dialog-new">
        Pumps for line 3
      </Text>
      <Text x={20} y={108}>
        PO-48212
      </Text>
      <Text x={110} y={108}>
        Cable sets
      </Text>
      <g className="dialog-open">
        <Backdrop w={340} h={168} />
        <Box x={30} y={10} w={280} h={148} look="popup" r={14} />
        <Label x={48} y={34} size={16} className="font-semibold">
          Rename order
        </Label>
        <Icon of={XIcon} x={290} y={34} />
        <Quiet x={48} y={56} size={13}>
          People see this name in the list.
        </Quiet>
        <Box x={48} y={70} w={244} h={32} look="field" />
        <Ring x={48} y={70} w={244} h={32} />
        <g className="dialog-before">
          <Typed x={60} y={86}>
            Pumps for line 2
          </Typed>
        </g>
        <g className="dialog-after">
          <Typed x={60} y={86}>
            Pumps for line 3
          </Typed>
        </g>
        <Btn x={154} y={116} w={72}>
          Cancel
        </Btn>
        <Btn x={234} y={116} w={58} look="main">
          Save
        </Btn>
        <Tap x={263} y={134} className="dialog-tap" />
      </g>
    </Window>
  ),
});
