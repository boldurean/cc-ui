import { BoldIcon, ItalicIcon, LinkIcon, ListIcon } from 'lucide-react';
import { makeDrawing, pressed, shown } from '@/drawings/kit';
import { Box, Icon, Rule, Tap, Text } from '@/drawings/ui';

// One word is picked, a press on the B, and the word is bold.
const loop = 7;
const pick = 1.2;
const press = 2.8;
const end = 6.4;
const line = 66;

const tools = [
  { id: 'bold', Glyph: BoldIcon, x: 24 },
  { id: 'italic', Glyph: ItalicIcon, x: 54 },
  { id: 'list', Glyph: ListIcon, x: 98 },
  { id: 'link', Glyph: LinkIcon, x: 128 },
];

const rest = ' the switch, not the cable.';

export const { Hero, Compact } = makeDrawing({
  name: 'text-editor',
  loop,
  width: 300,
  height: 140,
  scale: 1.35,
  tracks: {
    plain: shown(loop, 0, press),
    strong: shown(loop, press, end),
    mark: shown(loop, pick, end),
    press: pressed(loop, press),
  },
  part: (
    <>
      <rect
        className="fill-[color-mix(in_srgb,var(--popover),var(--foreground)_10%)] stroke-border dark:fill-[color-mix(in_srgb,var(--popover),var(--foreground)_7%)]"
        height={139}
        rx={14}
        width={299}
        x={0.5}
        y={0.5}
      />
      <rect className="fill-popover" height={96} rx={10} width={292} x={4} y={40} />
      <g className="text-editor-strong">
        <rect className="fill-foreground/10" height={28} rx={8} width={28} x={10} y={6} />
      </g>
      {tools.map(({ id, Glyph, x }) => (
        <Icon className="text-foreground" key={id} of={Glyph} x={x} y={20} />
      ))}
      <Rule d="M75.5 12v16" />
      <g className="text-editor-mark">
        <rect className="fill-ring/24" height={22} rx={2} width={56} x={16} y={line - 11} />
      </g>
      <Text className="text-editor-plain" x={18} y={line}>
        Replace{rest}
      </Text>
      <Text className="text-editor-strong" x={18} y={line}>
        <tspan className="font-bold">Replace</tspan>
        {rest}
      </Text>
      <Text x={18} y={line + 28}>
        I will bring a new one at 15:30.
      </Text>
      <Box
        className="fill-foreground stroke-none"
        h={18}
        look="muted"
        r={1}
        w={2}
        x={212}
        y={line + 19}
      />
      <Tap className="text-editor-press" x={26} y={22} />
    </>
  ),
});
