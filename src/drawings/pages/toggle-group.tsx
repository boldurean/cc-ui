import { type Box, box, ease, morph, part, soft } from '@/drawings/geometry';
import { Lines, Plate } from '@/drawings/parts';
import { Ink, Label, makePlan, Tint } from '@/drawings/plan';

const [field, send]: Box[] = [
  { x: 118, y: 24, w: 244, h: 34, r: 9 },
  { x: 274, y: 186, w: 88, h: 34, r: 9 },
];
const group: Box = { x: 118, y: 104, w: 244, h: 40, r: 10 };
const names = ['Left', 'Center', 'Right', 'Justify'];
const width = group.w / names.length;
const itemAt = (index: number): Box => ({
  x: group.x + index * width,
  y: group.y,
  w: width,
  h: group.h,
  r: 10,
});
const grow = ({ x, y, w, h, r }: Box): Box => ({
  x: x - 4,
  y: y - 4,
  w: w + 8,
  h: h + 8,
  r: r + 4,
});

const first = field ?? group;
const last = send ?? group;
const stops = [
  { at: 0.7, key: 'Tab', to: itemAt(1) },
  { at: 1.9, key: '→', to: itemAt(2) },
  { at: 2.8, key: '→', to: itemAt(3) },
  { at: 3.7, key: '→', to: itemAt(0) },
  { at: 4.9, key: 'Tab', to: last },
  { at: 6.4, key: 'Tab', to: first },
];
const loop = 7;
const takes = 0.26;

const ringAt = (time: number) =>
  stops.reduce((from, { at, to }) => morph(from, to, ease(part(time, at, at + takes))), first);

const restsAt = (time: number) => (stops.some(({ at }) => time > at && time < at + takes) ? 0 : 1);

const Route = () => (
  <Ink
    as="transfer"
    d={`M${first.x + 30} ${first.y + first.h + 8}V${group.y - 9}M${first.x + 25} ${group.y - 15}l5 6l5 -6M${last.x + 44} ${group.y + group.h + 9}V${last.y - 9}M${last.x + 39} ${last.y - 15}l5 6l5 -6`}
  />
);

const Hops = () => (
  <Ink
    as="guide"
    d={[1, 2]
      .map((index) => {
        const from = group.x + (index + 0.5) * width;
        return `M${from + 6} ${group.y + group.h + 6}q${width / 2 - 6} 16 ${width - 12} 0`;
      })
      .join('')}
    opacity={2}
  />
);

const Keys = ({ time }: { time: number }) => {
  const pressed = stops.findLast(({ at }) => time >= at - 0.1);
  return ['Tab', '→'].map((key, index) => {
    const down = pressed?.key === key ? 1 - soft(time, pressed.at + 0.1, pressed.at + 0.5) : 0;
    return (
      <g key={key} transform={`translate(0 ${2 * down})`}>
        <Plate
          at={{ x: 40, y: 92 + index * 34, w: index === 0 ? 44 : 28, h: 28, r: 7 }}
          name={key}
          tint={3 * down}
        />
      </g>
    );
  });
};

export const { Hero, Compact } = makePlan({
  loop,
  still: 3.3,
  compact: { x: 32, y: 12, width: 344, height: 220 },
  draw: (time) => {
    const ring = ringAt(time);
    return (
      <>
        <Ink as="detail" d={box(first)} />
        <Lines lengths={[84]} x={first.x + 14} y={first.y + first.h / 2} />
        <Ink d={box(group)} />
        <Ink
          as="detail"
          d={[1, 2, 3].map((index) => `M${group.x + index * width} ${group.y}v${group.h}`).join('')}
        />
        {names.map((name, index) => (
          <Label key={name} x={group.x + (index + 0.5) * width} y={group.y + group.h / 2}>
            {name}
          </Label>
        ))}
        <Ink as="detail" d={box(last)} />
        <Label x={last.x + last.w / 2} y={last.y + last.h / 2}>
          Send
        </Label>
        <Route />
        <Hops />
        <Keys time={time} />
        <Tint d={box(ring)} opacity={1.6 * restsAt(time)} />
        <Ink d={box(grow(ring))} />
        <Label anchor="start" quiet x={group.x + group.w + 18} y={group.y + group.h / 2}>
          One stop
        </Label>
      </>
    );
  },
});
