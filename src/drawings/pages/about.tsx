import { CheckIcon } from 'lucide-react';
import { hidden, makeDrawing, shown } from '@/drawings/kit';
import { Box, Icon, Label, Quiet, Ring } from '@/drawings/ui';

// What a component is made of, added one at a time: behavior, look, guidelines. With all three a
// bare OK has become a button that says what it does.
const loop = 10.4;
const bare = 3.2;
const steps = [
  { key: 'behavior', name: 'Behavior', adds: 'Focus and keys', at: 4.6, x: 0 },
  { key: 'look', name: 'Look', adds: 'Color and corners', at: 6.2, x: 116 },
  { key: 'words', name: 'Guidelines', adds: 'Clear words', at: 7.8, x: 244 },
];
const button = { x: 60, y: 3, w: 220, h: 72 };
const middle = { x: button.x + button.w / 2, y: button.y + button.h / 2, size: 26 };

export const { Hero, Compact } = makeDrawing({
  name: 'about',
  loop,
  width: 340,
  height: 146,
  scale: 1.35,
  tracks: {
    ...Object.fromEntries(steps.map(({ key, at }) => [key, hidden(loop, bare, at)])),
    bare: shown(loop, bare, 6.2),
    short: shown(loop, 6.2, 7.8),
  },
  part: (
    <>
      <g className="about-bare">
        <Box {...button} r={4} look="space" />
        <Label {...middle} anchor="middle">
          OK
        </Label>
      </g>
      <Box {...button} r={20} look="main" className="about-look" />
      <Label {...middle} anchor="middle" className="about-short fill-primary-foreground">
        OK
      </Label>
      <Label {...middle} anchor="middle" className="about-words fill-primary-foreground">
        Save order
      </Label>
      <g className="about-behavior">
        <Ring x={button.x - 5} y={button.y - 5} w={button.w + 10} h={button.h + 10} r={24} />
      </g>
      {steps.map(({ key, name, adds, x }) => (
        <g key={key}>
          <Label x={x + 20} y={112}>
            {name}
          </Label>
          <Quiet x={x + 20} y={133} size={13}>
            {adds}
          </Quiet>
          <g className={`about-${key}`}>
            <Icon of={CheckIcon} x={x + 8} y={112} className="text-docs-ink" />
          </g>
        </g>
      ))}
    </>
  ),
});
