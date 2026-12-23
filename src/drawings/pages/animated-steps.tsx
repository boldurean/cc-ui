import { makeDrawing, moves, pressed, type Stop } from '@/drawings/kit';
import { Box, Btn, Label, Tap, Text } from '@/drawings/ui';

// A press on Continue: the first step leaves to the left, the second comes from the right, and the
// panel grows with it.
const loop = 6.4;
const press = 1.8;
const back = 5;
const grown = 44;
const low = 122;
const width = 280;

const leaves: Stop[] = [
  [0, 'opacity:1;transform:translateX(0px)'],
  [press, 'opacity:1;transform:translateX(0px)'],
  [press + 0.14, 'opacity:0;transform:translateX(-20px)'],
  [back + 0.1, 'opacity:0;transform:translateX(-20px)'],
  [back + 0.4, 'opacity:1;transform:translateX(0px)'],
  [loop, 'opacity:1;transform:translateX(0px)'],
];
const comes: Stop[] = [
  [0, 'opacity:0;transform:translateX(20px)'],
  [press + 0.1, 'opacity:0;transform:translateX(20px)'],
  [press + 0.4, 'opacity:1;transform:translateX(0px)'],
  [back, 'opacity:1;transform:translateX(0px)'],
  [back + 0.14, 'opacity:0;transform:translateX(20px)'],
  [loop, 'opacity:0;transform:translateX(20px)'],
];
const follows = moves(
  loop,
  0.35,
  [press, 'translateY(0px)'],
  [back, `translateY(${grown}px)`],
  [loop, 'translateY(0px)']
);
const stretches = moves(
  loop,
  0.35,
  [press, 'scaleY(1)'],
  [back, `scaleY(${(low + grown) / low})`],
  [loop, 'scaleY(1)']
);

export const { Hero, Compact } = makeDrawing({
  name: 'animated-steps',
  loop,
  width,
  height: low + grown + 8,
  scale: 1.2,
  tracks: { comes, follows, leaves, press: pressed(loop, press), sheet: stretches },
  part: (
    <>
      <rect
        className="animated-steps-sheet fill-popover stroke-border"
        height={low}
        rx={12}
        style={{ transformOrigin: '0px 0px' }}
        vectorEffect="non-scaling-stroke"
        width={width}
      />
      <g className="animated-steps-leaves">
        <Label x={18} y={22}>
          What do you need?
        </Label>
        <Box h={32} look="field" w={244} x={18} y={40} />
        <Text x={30} y={56}>
          Laptop, 14 inch
        </Text>
      </g>
      <g className="animated-steps-comes" style={{ opacity: 0 }}>
        <Label x={18} y={22}>
          Where does it go?
        </Label>
        {['Leeds, floor 2', 'Desk 24'].map((text, index) => (
          <g key={text}>
            <Box h={32} look="field" w={244} x={18} y={40 + index * 44} />
            <Text x={30} y={56 + index * 44}>
              {text}
            </Text>
          </g>
        ))}
      </g>
      <g className="animated-steps-follows">
        <Btn h={28} look="main" w={82} x={180} y={82}>
          Continue
        </Btn>
        <Tap className="animated-steps-press" x={221} y={97} />
      </g>
    </>
  ),
});
