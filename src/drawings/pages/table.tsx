import { hidden, makeDrawing, Note, shown } from '@/drawings/kit';
import { Box, Quiet, Rule, Text } from '@/drawings/ui';

// Numbers end on one edge, so units, tens and cents line up and people compare them at a glance.
const loop = 7;
const rows = [
  ['Hinge', '€1,250.00'],
  ['Bracket', '€86.40'],
  ['Cable set', '€412.75'],
];
const edge = 304;

export const { Hero, Compact } = makeDrawing({
  name: 'table',
  loop,
  width: 320,
  height: 144,
  scale: 1.35,
  top: 24,
  tracks: {
    end: hidden(loop, 3, 5.8),
    start: shown(loop, 3, 5.8),
  },
  part: (
    <>
      <Box x={0} y={0} w={320} h={144} look="page" r={12} />
      <Quiet x={16} y={18} size={13} className="font-medium">
        Part
      </Quiet>
      <Rule d="M0 36.5h320M0 72.5h320M0 108.5h320" />
      <g className="table-end">
        <Quiet x={edge} y={18} size={13} anchor="end" className="font-medium">
          Budget
        </Quiet>
        <path d={`M${edge + 4.5} 42v96`} className="stroke-docs-ink" strokeDasharray="3 4" />
      </g>
      <Quiet x={212} y={18} size={13} className="table-start font-medium">
        Budget
      </Quiet>
      {rows.map(([part, budget], index) => (
        <g key={part}>
          <Text x={16} y={54 + index * 36}>
            {part}
          </Text>
          <Text x={edge} y={54 + index * 36} anchor="end" className="table-end">
            {budget}
          </Text>
          <Text x={212} y={54 + index * 36} className="table-start">
            {budget}
          </Text>
        </g>
      ))}
    </>
  ),
  notes: ({ x, y }) => (
    <>
      <Note x={x(0)} y={y(-11)} className="table-end">
        One edge, digit under digit
      </Note>
      <Note x={x(0)} y={y(-11)} className="table-start">
        Aligned left, the digits drift apart
      </Note>
    </>
  ),
});
