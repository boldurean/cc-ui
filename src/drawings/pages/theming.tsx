import { makeDrawing, Note, opacity } from '@/drawings/kit';
import { Label, Text } from '@/drawings/ui';
import { cn } from 'cn';

// One role, two shades: a class on the page moves every role at once, and the card keeps its place.
// Both themes are drawn here side by side in time, so the shades are named, not taken from the page.
const loop = 7;
const themes = [
  {
    key: 'light',
    ground: 'fill-white stroke-gray-950/8',
    ink: 'fill-gray-900',
    quiet: 'fill-gray-700',
    action: 'fill-cobalt-800',
    label: 'fill-white',
    names: ['white', 'gray 900', 'cobalt 800'],
  },
  {
    key: 'dark',
    ground: 'fill-gray-950 stroke-white/12',
    ink: 'fill-gray-50',
    quiet: 'fill-gray-500',
    action: 'fill-gray-50',
    label: 'fill-navy-950',
    names: ['gray 950', 'gray 50', 'gray 50'],
  },
];
const roles = [
  { name: '--background', y: 20 },
  { name: '--foreground', y: 62 },
  { name: '--primary', y: 116 },
];

export const { Hero, Compact } = makeDrawing({
  name: 'theming',
  loop,
  width: 340,
  height: 144,
  scale: 1.35,
  top: 24,
  tracks: {
    light: opacity([0, 1], [3, 1], [3.3, 0], [6.4, 0], [6.7, 1], [loop, 1]),
    dark: opacity([0, 0], [3, 0], [3.3, 1], [6.4, 1], [6.7, 0], [loop, 0]),
  },
  part: (
    <>
      {themes.map(({ key, ground, ink, quiet, action, label, names }) => (
        <g key={key} className={`theming-${key}`}>
          <rect
            x="0.5"
            y="0.5"
            width="159"
            height="143"
            rx="13.5"
            vectorEffect="non-scaling-stroke"
            className={ground}
          />
          <Label x={18} y={50} size={16} className={cn('font-semibold', ink)}>
            Order 4821
          </Label>
          <Text x={18} y={74} className={quiet}>
            Ready to ship
          </Text>
          <rect x="18" y="100" width="64" height="32" rx="10" className={action} />
          <Label x={50} y={116} anchor="middle" className={label}>
            Save
          </Label>
          {roles.map(({ name, y }, index) => (
            <Text key={name} x={206} y={y + 18} size={13} className="fill-muted-foreground">
              {names.at(index)}
            </Text>
          ))}
        </g>
      ))}
      {roles.map(({ name, y }) => (
        <Text key={name} x={206} y={y} size={13} className="font-mono">
          {name}
        </Text>
      ))}
      <path
        d="M162 20h36M112 50h20l10 12h56M86 116h112"
        vectorEffect="non-scaling-stroke"
        className="stroke-draw-line"
      />
    </>
  ),
  notes: ({ x, y }) => (
    <>
      <Note x={x(0)} y={y(-8)} className="theming-light">
        Light
      </Note>
      <Note x={x(0)} y={y(-8)} className="theming-dark">
        Dark, the same card
      </Note>
    </>
  ),
});
