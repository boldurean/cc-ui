import { XIcon } from 'lucide-react';
import { makeDrawing, moves, pressed, type Stop } from '@/drawings/kit';
import { Box, Icon, Rule, Tap, Text } from '@/drawings/ui';

// A press on the cross: the second row fades where it stands, and the ones below glide up.
const loop = 6;
const press = 1.6;
const back = 4.6;
const height = 40;
const rows = [
  { key: 'laptop', name: 'Laptop, 14 inch' },
  { key: 'dock', name: 'Docking station' },
  { key: 'monitor', name: 'Monitor, 27 inch' },
  { key: 'headset', name: 'Headset' },
];
const fades: Stop[] = [
  [0, 'opacity:1;transform:scale(1)'],
  [press, 'opacity:1;transform:scale(1)'],
  [press + 0.15, 'opacity:0;transform:scale(.98)'],
  [back, 'opacity:0;transform:scale(.98)'],
  [back + 0.25, 'opacity:1;transform:scale(1)'],
  [loop, 'opacity:1;transform:scale(1)'],
];
const closesUp = moves(
  loop,
  0.35,
  [press, 'translateY(0px)'],
  [back, `translateY(${-height}px)`],
  [loop, 'translateY(0px)']
);

export const { Hero, Compact } = makeDrawing({
  name: 'animated-list',
  loop,
  width: 280,
  height: 176,
  scale: 1.3,
  tracks: { below: closesUp, gone: fades, press: pressed(loop, press) },
  part: (
    <>
      <Box h={176} look="popup" r={14} w={280} x={0} y={0} />
      {rows.map(({ key, name }, index) => {
        const y = 8 + index * height;
        return (
          <g
            className={['', 'animated-list-gone', 'animated-list-below', 'animated-list-below'].at(
              index
            )}
            key={key}
            style={{ transformOrigin: `140px ${y + height / 2}px` }}
          >
            <Text x={18} y={y + height / 2}>
              {name}
            </Text>
            <Icon className="text-muted-foreground" of={XIcon} x={256} y={y + height / 2} />
            {index < rows.length - 1 && <Rule d={`M18 ${y + height + 0.5}h246`} />}
          </g>
        );
      })}
      <Tap className="animated-list-press" x={256} y={8 + height * 1.5} />
    </>
  ),
});
