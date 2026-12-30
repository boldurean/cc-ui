import { beat, type Box, box, circle, mix, part, runsEvenly, soft } from '@/drawings/geometry';
import { Clip, Ink, Joint, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const page: Box = { x: 56, y: 54, w: 296, h: 186, r: 12 };
const cards: Box[] = [
  { x: 70, y: 88, w: 128, h: 138, r: 8 },
  { x: 210, y: 88, w: 128, h: 63, r: 8 },
  { x: 210, y: 163, w: 128, h: 63, r: 8 },
];
const line = { h: 10, r: 5 };
const shapes = [
  box({ x: 80, y: 98, w: 108, h: 72, r: 5 }),
  box({ x: 80, y: 184, w: 92, ...line }),
  box({ x: 80, y: 204, w: 60, ...line }),
  circle(234, 119.5, 14),
  box({ x: 258, y: 106, w: 68, ...line }),
  box({ x: 258, y: 123, w: 44, ...line }),
  circle(234, 194.5, 14),
  box({ x: 258, y: 181, w: 48, ...line }),
  box({ x: 258, y: 198, w: 40, ...line }),
].join('');

const rail = 22;
const lamp = { half: 36, top: 25, bottom: 39 };
const [from, to] = [48, 432];
const floor = page.y + page.h;
const slant = Math.tan(Math.PI / 6);
const aroundTitle = `M${page.x + 10} 62h50v20h-50z`;
const seenOn = `M8 ${lamp.bottom}H472V${page.y}H${page.x + page.w}V${floor}H${page.x}V${page.y}H8z${aroundTitle}`;

const sweep = { starts: 0.5, ends: 4.6 };
const back = { starts: 5, takes: 1.1 };
const loop = 6.5;

const lampAt = (time: number) =>
  mix(
    from,
    to,
    runsEvenly(part(time, sweep.starts, sweep.ends), 0.08) - beat(time, back.starts, back.takes)
  );
const lightAt = (time: number) =>
  soft(time, 0.1, 0.4) * (1 - soft(time, sweep.ends, sweep.ends + 0.3));

const edgeAt = (x: number) => `M${x} ${lamp.bottom}L${x - (floor - lamp.bottom) * slant} ${floor}`;
const beamAt = (x: number) => {
  const falls = (floor - lamp.bottom) * slant;
  return `M${x - lamp.half} ${lamp.bottom}h${2 * lamp.half}L${x + lamp.half - falls} ${floor}h${-2 * lamp.half}z`;
};

const Lamp = ({ x }: { x: number }) => (
  <>
    <Ink d={`M8 ${rail}H472M8 ${rail - 6}v12M472 ${rail - 6}v12`} />
    <Solid
      d={box({
        x: x - lamp.half,
        y: lamp.top,
        w: 2 * lamp.half,
        h: lamp.bottom - lamp.top,
        r: 4,
      })}
    />
    <Joint x={x - 22} y={rail} r={4} />
    <Joint x={x + 22} y={rail} r={4} />
  </>
);

export const { Hero, Compact } = makePlan({
  loop,
  still: 3.05,
  compact: { x: 4, y: 12, width: 356, height: 234 },
  draw: (time, id) => {
    const x = lampAt(time);
    const light = lightAt(time);

    return (
      <>
        <Clip id={`${id}-beam`} d={beamAt(x)} />
        <Clip id={`${id}-seen`} d={seenOn} />
        <Ink d={box(page)} />
        <Label anchor="start" x={page.x + 16} y={72}>
          Orders
        </Label>
        <Ink as="guide" d={cards.map(box).join('')} opacity={1.6} />
        <Tint d={shapes} />
        <Ink as="detail" d={shapes} />
        <g clipPath={`url(#${id}-beam)`} opacity={light}>
          <Tint d={shapes} opacity={4} />
          <Ink d={shapes} />
        </g>
        <Ink
          as="detail"
          clip={`${id}-seen`}
          d={edgeAt(x - lamp.half) + edgeAt(x + lamp.half)}
          opacity={light}
        />
        <Lamp x={x} />
        <Label quiet x={414} y={136}>
          One light
        </Label>
        <Label quiet x={414} y={152}>
          for the whole page
        </Label>
      </>
    );
  },
});
