import { makeDrawing, pressed, shown } from '@/drawings/kit';
import { Btn, Label, Quiet, Rule, Tap } from '@/drawings/ui';

// Facts about one order. One of them is still missing, and it gets its value in the same place.
const loop = 7;
const added = 2.4;
const row = 40;
const facts = [
  ['Supplier', 'Hartmann'],
  ['Ordered by', 'Fergal Coffey'],
  ['Arrives', ''],
  ['Delivery to', 'Dublin, Hall 1'],
];
const middle = (index: number) => index * row + row / 2;

export const { Hero, Compact } = makeDrawing({
  name: 'description-list',
  loop,
  width: 320,
  height: row * facts.length,
  scale: 1.25,
  tracks: {
    missing: shown(loop, 0, added),
    known: shown(loop, added, 6.4),
    tap: pressed(loop, added),
  },
  part: (
    <>
      <Rule d="M0 40.5h320M0 80.5h320M0 120.5h320" />
      {facts.map(([label, value], index) => (
        <g key={label}>
          <Quiet x={0} y={middle(index)}>
            {label}
          </Quiet>
          <Label x={124} y={middle(index)}>
            {value}
          </Label>
        </g>
      ))}
      <g className="description-list-missing">
        <Quiet x={124} y={middle(2)}>
          –
        </Quiet>
        <Btn h={28} w={52} x={268} y={middle(2) - 14}>
          Add
        </Btn>
      </g>
      <g className="description-list-known">
        <Label x={124} y={middle(2)}>
          Thursday 17 December
        </Label>
      </g>
      <Tap className="description-list-tap" x={294} y={middle(2)} />
    </>
  ),
});
