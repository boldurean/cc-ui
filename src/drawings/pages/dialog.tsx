import { XIcon } from 'lucide-react';
import { makeDrawing, pressed, shown } from '@/drawings/kit';
import {
  Backdrop,
  Box,
  Btn,
  Framed,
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
        Laptops, floor 2
      </Text>
      <Text x={110} y={68} className="dialog-new">
        Laptops, floor 3
      </Text>
      <Text x={20} y={108}>
        PO-48212
      </Text>
      <Text x={110} y={108}>
        Rack servers
      </Text>
      <g className="dialog-open">
        <Backdrop w={340} h={168} />
        <Framed x={30} y={6} w={280} h={150} sheet={98} />
        <Label x={48} y={30} size={16} className="font-semibold">
          Rename order
        </Label>
        <Icon of={XIcon} x={290} y={30} />
        <Quiet x={48} y={52} size={13}>
          People see this name in the list.
        </Quiet>
        <Box x={48} y={66} w={244} h={32} look="field" />
        <Ring x={48} y={66} w={244} h={32} />
        <g className="dialog-before">
          <Typed x={60} y={82}>
            Laptops, floor 2
          </Typed>
        </g>
        <g className="dialog-after">
          <Typed x={60} y={82}>
            Laptops, floor 3
          </Typed>
        </g>
        <Btn x={164} y={116} w={72}>
          Cancel
        </Btn>
        <Btn x={244} y={116} w={58} look="main">
          Save
        </Btn>
        <Tap x={273} y={132} className="dialog-tap" />
      </g>
    </Window>
  ),
});
