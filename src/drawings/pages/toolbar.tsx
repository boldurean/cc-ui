import { TextAlignCenterIcon, TextAlignEndIcon, TextAlignStartIcon } from 'lucide-react';
import { makeDrawing, shown } from '@/drawings/kit';
import { Box, Btn, Icon, Quiet, Rule } from '@/drawings/ui';

// One Tab stop, arrow keys inside. The focus ring walks from control to control and wraps back.
const step = 1.9;
const stops = [
  { key: 'start', x: 5, w: 36, press: 'Tab' },
  { key: 'middle', x: 45, w: 36, press: '→' },
  { key: 'end', x: 85, w: 36, press: '→' },
  { key: 'save', x: 138, w: 64, press: '→' },
];
const loop = step * stops.length;
const icons = [TextAlignStartIcon, TextAlignCenterIcon, TextAlignEndIcon];

export const { Hero, Compact } = makeDrawing({
  name: 'toolbar',
  loop,
  width: 207,
  height: 96,
  scale: 1.8,
  tracks: Object.fromEntries(
    stops.map(({ key }, index) => [key, shown(loop, step * index, step * (index + 1) - 0.15)])
  ),
  part: (
    <>
      <Box x={0} y={0} w={207} h={46} r={14} look="card" />
      {icons.map((icon, index) => (
        <Icon
          key={stops.at(index)?.key}
          of={icon}
          x={23 + index * 40}
          y={23}
          className="text-foreground"
        />
      ))}
      <Rule d="M129.5 11v24" />
      <Btn x={138} y={5} w={64} h={36} look="main">
        Save
      </Btn>
      {stops.map(({ key, x, w, press }) => (
        <g key={key} className={`toolbar-${key}`}>
          <rect
            x={x - 2}
            y={3}
            width={w + 4}
            height={40}
            rx="12"
            strokeWidth="2"
            className="stroke-ring"
          />
          <Box x={x + w / 2 - 17} y={66} w={34} h={26} r={6} look="muted" />
          <Quiet x={x + w / 2} y={79} size={12} anchor="middle" className="font-medium">
            {press}
          </Quiet>
        </g>
      ))}
    </>
  ),
});
