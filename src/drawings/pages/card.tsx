import { makeDrawing, Note, shown } from '@/drawings/kit';
import { Btn, Field, Framed, Label, Quiet, Ring, Typed } from '@/drawings/ui';

// Everything inside belongs to one thing: what it is, what it needs and the action that ends it.
const loop = 7;

export const { Hero, Compact } = makeDrawing({
  name: 'card',
  loop,
  width: 290,
  height: 178,
  scale: 1.22,
  tracks: {
    hint: shown(loop, 0, 2),
    some: shown(loop, 2, 2.7),
    all: shown(loop, 2.7, 6.5),
    focus: shown(loop, 2, 6.5),
  },
  part: (
    <>
      <Framed x={0} y={0} w={290} h={178} sheet={132} />
      <Label x={20} y={26} size={16} className="font-semibold">
        Create project
      </Label>
      <Quiet x={20} y={48}>
        Start with a name.
      </Quiet>
      <Field x={20} y={68} w={250} label="Name" />
      <Ring x={20} y={92} w={250} h={32} className="card-focus" />
      <Quiet x={32} y={108} className="card-hint">
        Hall 2 upgrade
      </Quiet>
      <g className="card-some">
        <Typed x={32} y={108}>
          Rack C4
        </Typed>
      </g>
      <g className="card-all">
        <Typed x={32} y={108}>
          Rack C4 cabling
        </Typed>
      </g>
      <Btn x={212} y={141} w={70} h={30} look="main">
        Create
      </Btn>
    </>
  ),
  notes: ({ x, y }) => (
    <>
      {[
        ['Header', 36],
        ['Panel', 98],
        ['Footer', 157],
      ].map(([name, at]) => (
        <g key={name}>
          <path d={`M${x(0) - 8} ${y(Number(at))}h-12`} className="stroke-draw-line" />
          <Note x={x(0) - 26} y={y(Number(at))} anchor="end">
            {String(name)}
          </Note>
        </g>
      ))}
    </>
  ),
});
