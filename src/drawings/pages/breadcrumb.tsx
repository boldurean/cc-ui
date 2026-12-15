import { ChevronRightIcon } from 'lucide-react';
import { makeDrawing, pressed, shown } from '@/drawings/kit';
import { Icon, Label, Quiet, Rule, Tap, Text } from '@/drawings/ui';

// Where this page sits, and the way back up: a press on Orders makes it the page.
const loop = 7;
const trails = [
  {
    key: 'deep',
    steps: [
      ['Home', 0],
      ['Orders', 60],
      ['Order 4821', 128],
      ['Parts', 222],
    ],
    rows: [
      ['Laptop', '40'],
      ['Monitor', '12'],
    ],
  },
  {
    key: 'up',
    steps: [
      ['Home', 0],
      ['Orders', 60],
    ],
    rows: [
      ['Order 4821', 'Shipped'],
      ['Order 4820', 'Packed'],
    ],
  },
] as const;

export const { Hero, Compact } = makeDrawing({
  name: 'breadcrumb',
  loop,
  width: 320,
  height: 144,
  scale: 1.4,
  tracks: {
    deep: shown(loop, 0, 3),
    up: shown(loop, 3, 6.5),
    tap: pressed(loop, 2.9),
  },
  part: (
    <>
      {trails.map(({ key, steps, rows }) => (
        <g key={key} className={`breadcrumb-${key}`}>
          {steps.map(([name, x], index) =>
            index === steps.length - 1 ? (
              <Text key={name} x={x} y={10}>
                {name}
              </Text>
            ) : (
              <Quiet key={name} x={x} y={10}>
                {name}
              </Quiet>
            )
          )}
          {steps.slice(1).map(([name, x]) => (
            <Icon key={name} of={ChevronRightIcon} x={x - 11} y={10} size={14} />
          ))}
          <Label x={0} y={48} size={22} className="font-semibold">
            {steps.at(-1)?.[0]}
          </Label>
          <Rule d="M0 72.5h320M0 108.5h320" />
          {rows.map(([name, value], index) => (
            <g key={name}>
              <Text x={0} y={90 + index * 36}>
                {name}
              </Text>
              <Text x={320} y={90 + index * 36} anchor="end">
                {value}
              </Text>
            </g>
          ))}
        </g>
      ))}
      <Tap x={82} y={10} className="breadcrumb-tap" />
    </>
  ),
});
