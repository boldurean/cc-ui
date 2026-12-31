import { around, beat, box, type Box, shortNumbers, soft, type Spot } from '@/drawings/geometry';
import { Ink, Joint, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const hook: Spot = { x: 240, y: 14 };
const reach = 206;
const pulledBy = 16;

const title: Box = { x: 174, y: 36, w: 132, h: 24, r: 8 };
const field: Box = { x: 151, y: 76, w: 178, h: 30, r: 9 };
const button: Box = { x: 198, y: 122, w: 84, h: 30, r: 9 };
const weight = 'M234 170h12v6h6v14l-12 30l-12 -30v-14h6z';

const swing = { from: 2, to: 7.2, every: 1.8 };

const angleAt = (time: number) =>
  time < swing.from
    ? pulledBy * beat(time, 1, 1)
    : pulledBy *
      (1 - soft(time, swing.from, swing.to)) *
      Math.cos((2 * Math.PI * (time - swing.from)) / swing.every);

const turned = (angle: number) => shortNumbers(`rotate(${angle} ${hook.x} ${hook.y})`);

const down = Math.PI / 2;
const side = (pulledBy * Math.PI) / 180;
const [left, right] = [around(hook, reach, down + side), around(hook, reach, down - side)];
const way = `M${left.x} ${left.y}A${reach} ${reach} 0 0 0 ${right.x} ${right.y}`;

const hatch = Array.from({ length: 14 }, (_, index) => `M${158 + index * 12} 12l8 -8`).join('');
const marks = [200, 220, 260, 280].map((x) => `M${x} 224v4`).join('');

const Place = () => (
  <>
    <Ink as="hatch" d={hatch} />
    <Ink d="M150 12H330" />
    <g transform={turned(pulledBy)}>
      <Ink as="hidden" d={`M${hook.x} ${hook.y}V170${weight}`} />
    </g>
    <Ink as="guide" d={way} />
    <Ink as="detail" d={`M180 226H300M240 222v8${marks}`} />
    <Label note x={240} y={244}>
      Everything hangs on one line
    </Label>
  </>
);

const Load = () => (
  <>
    <Ink d={`M${hook.x} ${hook.y}V170`} />
    <Solid d={box(title)} />
    <Solid d={box(field)} />
    <Ink as="detail" d="M163 91h64" />
    <Solid d={box(button)} />
    <Tint d={box(button)} />
    <Solid d={weight} />
    <Label x={hook.x} y={title.y + title.h / 2}>
      Orders
    </Label>
    <Label x={hook.x} y={button.y + button.h / 2}>
      Send
    </Label>
  </>
);

export const { Hero, Compact } = makePlan({
  loop: 8.4,
  still: 0,
  compact: { x: 30, y: 0, width: 420, height: 236 },
  draw: (time) => (
    <>
      <Place />
      <g transform={turned(angleAt(time))}>
        <Load />
      </g>
      <Joint {...hook} />
    </>
  ),
});
