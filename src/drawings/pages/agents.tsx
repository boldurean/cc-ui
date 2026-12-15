import { ArrowUpIcon } from 'lucide-react';
import { hidden, makeDrawing, Note, pressed, shown, type Stop } from '@/drawings/kit';
import { Box, Btn, Icon, Label, Tap, Text, Typed } from '@/drawings/ui';

// A sentence from this page goes in, and the dialog it asks for stands there.
const loop = 9;
const sent = 6.4;
const typing = [
  { from: 3.3, until: 3.9, lines: [''] },
  { from: 3.9, until: 4.5, lines: ['Add the @cc dialog'] },
  { from: 4.5, until: 5.1, lines: ['Add the @cc dialog and use it to'] },
  { from: 5.1, until: 5.7, lines: ['Add the @cc dialog and use it to', 'confirm deleting'] },
];
const request = ['Add the @cc dialog and use it to', 'confirm deleting an order.'];
const line = (index: number) => 20 + index * 20;

const arrives: Stop[] = [
  [0, 'transform:none;opacity:1'],
  [3, 'transform:none;opacity:1'],
  [3.2, 'transform:none;opacity:0'],
  [3.3, 'transform:translateY(8px) scale(.96);opacity:0'],
  [sent, 'transform:translateY(8px) scale(.96);opacity:0'],
  [sent + 0.35, 'transform:none;opacity:1'],
  [loop, 'transform:none;opacity:1'],
];

export const { Hero, Compact } = makeDrawing({
  name: 'agents',
  loop,
  width: 340,
  height: 162,
  scale: 1.3,
  tracks: {
    dialog: arrives,
    asked: hidden(loop, 3.2, 5.7),
    ...Object.fromEntries(
      typing.map(({ from, until }, index) => [`typed-${index}`, shown(loop, from, until)])
    ),
    send: pressed(loop, sent - 0.1),
  },
  part: (
    <>
      <Box x={0} y={0} w={262} h={60} r={14} look="field" />
      <g className="agents-asked">
        <Text x={16} y={line(0)}>
          {request.at(0)}
        </Text>
        <Typed x={16} y={line(1)}>
          {request.at(1)}
        </Typed>
      </g>
      {typing.map(({ until, lines }, index) => (
        <g key={until} className={`agents-typed-${index}`}>
          {lines.slice(0, -1).map((words, row) => (
            <Text key={words} x={16} y={line(row)}>
              {words}
            </Text>
          ))}
          <Typed x={16} y={line(lines.length - 1)}>
            {lines.at(-1)}
          </Typed>
        </g>
      ))}
      <circle cx="240" cy="38" r="12" className="fill-primary" />
      <Icon of={ArrowUpIcon} x={240} y={38} size={14} className="text-primary-foreground" />
      <Tap x={240} y={38} className="agents-send" />
      <g className="agents-dialog" style={{ transformOrigin: '205px 116px' }}>
        <Box x={70} y={70} w={270} h={92} look="popup" r={14} />
        <Label x={88} y={94} size={16} className="font-semibold">
          Delete order 4821?
        </Label>
        <Btn x={130} y={118} w={92}>
          Keep order
        </Btn>
        <Btn x={230} y={118} w={98} look="danger">
          Delete order
        </Btn>
      </g>
    </>
  ),
  notes: ({ x, y }) => (
    <>
      <Note x={x(274)} y={y(30)}>
        You ask
      </Note>
      <Note x={x(0)} y={y(116)}>
        You get
      </Note>
    </>
  ),
});
