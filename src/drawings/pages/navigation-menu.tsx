import {
  around,
  beat,
  type Box,
  box,
  circle,
  journey,
  lineBetween,
  morph,
  rod,
  soft,
} from '@/drawings/geometry';
import { Pointer } from '@/drawings/parts';
import { Clip, Ink, Joint, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const rail = 64;
const wheel = 8;
const axle = rail - wheel;
const under = { y: 82, r: 12 };

const linkAt = (x: number, y: number) =>
  `${box({ x, y, w: 16, h: 16, r: 4 })}M${x + 25} ${y + 3}h40m-40 9h66`;

const orders = {
  name: 'Orders',
  at: { ...under, x: 48, w: 236, h: 106 },
  links: [linkAt(18, 22), linkAt(18, 68), linkAt(130, 22), linkAt(130, 68)].join(''),
};
const stock = {
  name: 'Stock',
  at: { ...under, x: 173, w: 134, h: 140 },
  links: [linkAt(20, 20), linkAt(20, 62), linkAt(20, 104)].join(''),
};
const help = {
  name: 'Help',
  at: { ...under, x: 298, w: 152, h: 92 },
  links: [linkAt(20, 18), linkAt(20, 58)].join(''),
};
const headings = [orders, stock, help];

const takes = 1;
const moves = [
  { at: 1.4, from: orders, to: stock },
  { at: 3.6, from: stock, to: help },
  { at: 6.5, from: help, to: orders },
];

const panelAt = (time: number) =>
  moves.reduce<Box>((now, { at, to }) => morph(now, to.at, beat(time, at, takes)), orders.at);

const words = 32;
const over = (time: number, arrives: number) =>
  soft(Math.sin(Math.PI * beat(time, arrives - 0.7, 0.7)), 0, 0.45);
const handAt = (time: number) => {
  const { x, y } = journey(time, { x: orders.at.x + 64, y: words }, [
    { at: 1.6, x: stock.at.x + 60, y: words },
    { at: 3.8, x: help.at.x + 54, y: words },
    { at: 5.4, x: help.at.x + 126, y: 130 },
    { at: 6.8, x: orders.at.x + 64, y: words, takes: 1 },
  ]);
  return { x, y: y - 17 * (over(time, 1.6) + over(time, 3.8)) };
};

const slides = 45;
const contentAt = (time: number, name: string) =>
  moves.reduce(
    (now, { at, from, to }) => {
      const share = beat(time, at, takes);
      const way = Math.sign(to.at.x - from.at.x);
      if (share === 0) return now;
      if (to.name === name)
        return { shown: soft(share, 0.4, 1), shift: way * (1 - share) * slides };
      if (from.name === name)
        return { shown: 1 - soft(share, 0, 0.6), shift: -way * share * slides };
      return now;
    },
    { shown: name === orders.name ? 1 : 0, shift: 0 }
  );

const Runner = ({ x }: { x: number }) => {
  const center = { x, y: axle };
  const spokes = [0, 2, 4].map((third) =>
    lineBetween(center, around(center, wheel, x / wheel + (third * Math.PI) / 3), 0)
  );
  return (
    <>
      <Solid d={circle(x, axle, wheel)} />
      <Ink d={spokes.join('')} opacity={0.6} />
      <Solid d={rod({ x, y: axle + 3 }, { x, y: under.y + 6 }, 3)} />
      <Joint {...center} r={3} />
    </>
  );
};

export const { Hero, Compact } = makePlan({
  loop: 8,
  still: 2.9,
  compact: { x: 16, y: 8, width: 448, height: 224 },
  draw: (time, id) => {
    const panel = panelAt(time);

    return (
      <>
        <Clip id={`${id}-panel`} d={box(panel)} />
        {headings.map(({ name, at }) => (
          <g key={name}>
            <Tint
              d={box({ x: at.x, y: 18, w: 80, h: 27, r: 9 })}
              opacity={2 * contentAt(time, name).shown}
            />
            <Label anchor="start" x={at.x + 12} y={words}>
              {name}
            </Label>
          </g>
        ))}
        <Ink d={`M24 ${rail}H456M24 ${rail - 5}v10M456 ${rail - 5}v10`} />
        <Runner x={panel.x + 18} />
        <Runner x={panel.x + panel.w - 18} />
        <Solid d={box(panel)} />
        <g clipPath={`url(#${id}-panel)`}>
          {headings.map(({ name, links }) => {
            const { shown, shift } = contentAt(time, name);
            return (
              <g key={name} transform={`translate(${panel.x + shift} ${panel.y})`}>
                <Ink as="detail" d={links} opacity={shown} />
              </g>
            );
          })}
        </g>
        <Pointer {...handAt(time)} />
        <Label note x={240} y={240}>
          One panel for all headings
        </Label>
      </>
    );
  },
});
