import { across, makeDrawing, moves, opacity, pressed } from '@/drawings/kit';
import { Backdrop, Btn, Fact, Label, Rule, Tap, Text, Window } from '@/drawings/ui';

// A full-height panel over the side of the page, with the details of the row people picked.
const loop = 7;
const rows = ['PO-48213', 'PO-48212', 'PO-48209'];
const side = 150;

export const { Hero, Compact } = makeDrawing({
  name: 'sheet',
  loop,
  width: 340,
  height: 168,
  scale: 1.3,
  tracks: {
    panel: moves(loop, 0.45, [2.8, across(0)], [5.6, across(192)]),
    dim: opacity([0, 1], [2.8, 1], [3.25, 0], [5.6, 0], [6.05, 1], [loop, 1]),
    tap: pressed(loop, 2.6),
    pick: pressed(loop, 5.5),
  },
  part: (
    <Window w={340} h={168}>
      <Label x={20} y={26} size={16} className="font-semibold">
        Orders
      </Label>
      <Rule d="M0 48.5h340M0 88.5h340M0 128.5h340" />
      {rows.map((row, index) => (
        <g key={row}>
          <Text x={20} y={68 + index * 40}>
            {row}
          </Text>
          <Text x={320} y={68 + index * 40} anchor="end">
            {['Shipped', 'Packed', 'Ordered'].at(index)}
          </Text>
        </g>
      ))}
      <Tap x={50} y={68} className="sheet-pick" />
      <Backdrop w={340} h={168} className="sheet-dim" />
      <g className="sheet-panel">
        <rect x={side} y="0" width="192" height="168" className="fill-popover" />
        <Rule d={`M${side + 0.5} 0v168M${side} 120.5h190`} />
        <Label x={side + 18} y={26} size={16} className="font-semibold">
          PO-48213
        </Label>
        <Fact x={side + 18} end={322} y={56} name="Supplier">
          Hartmann
        </Fact>
        <Fact x={side + 18} end={322} y={80} name="Site">
          Leeds
        </Fact>
        <Fact x={side + 18} end={322} y={104} name="Arrives">
          Friday
        </Fact>
        <Btn x={198} y={128} w={64}>
          Close
        </Btn>
        <Btn x={270} y={128} w={52} look="main">
          Edit
        </Btn>
        <Tap x={230} y={146} className="sheet-tap" />
      </g>
    </Window>
  ),
});
