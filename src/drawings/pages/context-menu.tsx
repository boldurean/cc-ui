import {
  areaOf,
  type Box,
  box,
  journey,
  part,
  scaled,
  seen,
  settle,
  soft,
  type Spot,
} from '@/drawings/geometry';
import { Pointer } from '@/drawings/parts';
import { Clip, Ink, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const page: Box = { x: 40, y: 20, w: 400, h: 204, r: 14 };
const { left, right, top, bottom } = areaOf(page);
const rowHeight = 34;
const rows = [0, 1, 2, 3, 4, 5].map((index) => top + index * rowHeight);
const menu = { w: 116, h: 86, r: 10 };

const presses = [
  { at: 0.9, spot: { x: 118, y: top + 1.72 * rowHeight }, corner: { x: 0, y: 0 } },
  { at: 3.2, spot: { x: 356, y: top + 1.72 * rowHeight }, corner: { x: 1, y: 0 } },
  { at: 5.5, spot: { x: 366, y: top + 4.72 * rowHeight }, corner: { x: 1, y: 1 } },
];
const stays = 1.7;
const loop = 7.8;

const menuAt = (spot: Spot, corner: Spot): Box => ({
  x: spot.x - corner.x * menu.w,
  y: spot.y - corner.y * menu.h,
  ...menu,
});

const corners = [0, 1].flatMap((x) => [0, 1].map((y) => ({ x, y })));

const Opened = ({ time, at, spot, corner }: (typeof presses)[number] & { time: number }) => {
  const opacity = seen(time, at, at + stays, 0.14);
  if (opacity === 0) return null;
  const grown = scaled(menuAt(spot, corner), spot, settle(part(time, at, at + 0.22)));
  const lines = [16, 34, 52, 70].map((y) => `M${grown.x + 14} ${grown.y + y}h${88 - (y % 5) * 9}`);
  return (
    <g opacity={opacity}>
      {corners.map((one) => (
        <Ink as="hidden" d={box(menuAt(spot, one))} key={`${one.x}${one.y}`} opacity={0.7} />
      ))}
      <Solid d={box(grown)} />
      <Tint d={box(grown)} />
      <Ink as="detail" d={lines.join('')} />
    </g>
  );
};

export const { Hero, Compact } = makePlan({
  loop,
  still: 1.9,
  compact: { x: 32, y: 12, width: 416, height: 220 },
  draw: (time, id) => {
    const from = { x: 230, y: 206 };
    const spot = journey(time, from, [
      ...presses.map(({ at, spot: to }) => ({ at: at - 0.05, takes: 0.55, ...to })),
      { at: loop, takes: 0.5, ...from },
    ]);
    const pressed = presses.findLast(({ at }) => time >= at);
    const row = pressed ? pressed.spot.y - 0.72 * rowHeight : top;
    const marked = pressed ? seen(time, pressed.at, pressed.at + stays, 0.14) : 0;
    const press = pressed ? soft(time, pressed.at - 0.05, pressed.at + 0.4) : 0;

    return (
      <>
        <Clip id={`${id}-page`} d={box(page)} />
        <Ink d={box(page)} />
        <g clipPath={`url(#${id}-page)`}>
          <Ink
            as="guide"
            d={rows
              .slice(1)
              .map((y) => `M${left} ${y}H${right}`)
              .join('')}
          />
          <Ink
            as="detail"
            d={rows.map((y, index) => `M${left + 18} ${y + 17}h${70 - (index % 3) * 14}`).join('')}
          />
          <Tint d={`M${left} ${row}H${right}v${rowHeight}H${left}z`} opacity={1.4 * marked} />
          <Ink as="axis" d={`M${left} ${spot.y}H${right}M${spot.x} ${top}V${bottom}`} />
          {presses.map((one) => (
            <Opened {...one} key={one.at} time={time} />
          ))}
        </g>
        <Pointer press={press} {...spot} />
        <Label quiet x={page.x + page.w / 2} y={bottom + 18}>
          Its corner is where you press
        </Label>
      </>
    );
  },
});
