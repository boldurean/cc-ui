import { CheckIcon, ChevronsUpDownIcon } from 'lucide-react';
import { makeDrawing, Note, shown } from '@/drawings/kit';
import { Box, Field, Icon, Lit, Quiet, Ring, Text, Typed } from '@/drawings/ui';

// Only real items hold the value: text that matches nothing is dropped when the list closes.
const loop = 8;
const sites = ['Derby', 'Hatton', 'Leeds'];

export const { Hero, Compact } = makeDrawing({
  name: 'combobox',
  loop,
  width: 250,
  height: 154,
  scale: 1.4,
  tracks: {
    open: shown(loop, 0, 2.2),
    typing: shown(loop, 2.2, 2.7),
    none: shown(loop, 2.7, 5),
    closed: shown(loop, 5, 7.6),
    focus: shown(loop, 0, 5),
  },
  part: (
    <>
      <Field x={0} y={0} w={250} label="Site" />
      <Ring x={0} y={24} w={250} h={32} className="combobox-focus" />
      <Icon of={ChevronsUpDownIcon} x={234} y={40} />
      <g className="combobox-open">
        <Typed x={12} y={40}>
          Hatton
        </Typed>
        <Box x={0} y={60} w={250} h={94} look="popup" />
        <Lit x={4} y={93} w={242} />
        {sites.map((site, index) => (
          <Text key={site} x={32} y={79 + index * 28}>
            {site}
          </Text>
        ))}
        <Icon of={CheckIcon} x={18} y={107} className="text-foreground" />
      </g>
      <g className="combobox-typing">
        <Typed x={12} y={40}>
          Hat
        </Typed>
        <Box x={0} y={60} w={250} h={36} look="popup" />
        <Lit x={4} y={64} w={242} />
        <Text x={32} y={78}>
          Hatton
        </Text>
        <Icon of={CheckIcon} x={18} y={78} className="text-foreground" />
      </g>
      <g className="combobox-none">
        <Typed x={12} y={40}>
          Hatx
        </Typed>
        <Box x={0} y={60} w={250} h={42} look="popup" />
        <Quiet x={125} y={81} anchor="middle">
          No sites match.
        </Quiet>
      </g>
      <g className="combobox-closed">
        <Text x={12} y={40}>
          Hatton
        </Text>
      </g>
    </>
  ),
  notes: ({ x, y }) => (
    <Note x={x(0)} y={y(74)} className="combobox-closed">
      The last real pick comes back
    </Note>
  ),
});
