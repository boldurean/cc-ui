import { SearchIcon } from 'lucide-react';
import { makeDrawing, Note, shown } from '@/drawings/kit';
import { Box, Icon, LoaderDots, Rule, Text } from '@/drawings/ui';

// The wait, shown where people acted: in the field they typed into, until the results are in.
const loop = 7;
const results = ['Rack server, 1U', 'Rack server, 2U'];

export const { Hero, Compact } = makeDrawing({
  name: 'spinner',
  loop,
  width: 290,
  height: 116,
  scale: 1.5,
  tracks: {
    wait: shown(loop, 0, 3.2),
    ready: shown(loop, 3.2, 6.6),
  },
  part: (
    <>
      <Box x={0} y={0} w={290} h={32} look="field" />
      <Icon of={SearchIcon} x={20} y={16} />
      <Text x={36} y={16}>
        server
      </Text>
      <g className="spinner-wait">
        <LoaderDots x={262} y={11.5} />
      </g>
      <g className="spinner-ready">
        <Box x={0} y={40} w={290} h={76} look="card" />
        <Rule d="M0 78.5h290" />
        {results.map((result, index) => (
          <Text key={result} x={16} y={59 + index * 38}>
            {result}
          </Text>
        ))}
      </g>
    </>
  ),
  notes: ({ x, y }) => (
    <Note x={x(0)} y={y(50)} className="spinner-wait">
      A screen reader hears: Loading orders
    </Note>
  ),
});
