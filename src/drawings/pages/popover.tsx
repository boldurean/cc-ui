import { XIcon } from 'lucide-react';
import { makeDrawing, pressed, shown } from '@/drawings/kit';
import { Box, Btn, Icon, Label, Quiet, Ring, Tap, Typed } from '@/drawings/ui';

// A quick task in a small panel next to its button. The page stays in view all along.
const loop = 7;

export const { Hero, Compact } = makeDrawing({
  name: 'popover',
  loop,
  width: 270,
  height: 180,
  scale: 1.2,
  tracks: {
    open: shown(loop, 0, 3.6),
    short: shown(loop, 0, 1.4),
    long: shown(loop, 1.4, 6.6),
    tap: pressed(loop, 3.4),
    press: pressed(loop, loop - 0.31),
  },
  part: (
    <>
      <Btn x={178} y={0} w={92}>
        Feedback
      </Btn>
      <g className="popover-open">
        <Box x={0} y={36} w={270} h={144} look="popup" r={12} />
        <Label x={16} y={58}>
          Send feedback
        </Label>
        <Icon of={XIcon} x={250} y={58} />
        <Box x={16} y={76} w={238} h={48} look="field" />
        <Ring x={16} y={76} w={238} h={48} />
        <g className="popover-short">
          <Typed x={28} y={92}>
            The filter
          </Typed>
        </g>
        <g className="popover-long">
          <Typed x={28} y={92}>
            The filter forgets my site.
          </Typed>
        </g>
        <Quiet x={16} y={150} size={12}>
          We read every note.
        </Quiet>
        <Btn x={190} y={134} w={64} look="main">
          Send
        </Btn>
        <Tap x={222} y={150} className="popover-tap" />
      </g>
      <Tap x={224} y={16} className="popover-press" />
    </>
  ),
});
