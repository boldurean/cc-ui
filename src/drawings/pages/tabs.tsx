import { around, beat, type Box, box, circle, mix, path, type Spot } from '@/drawings/geometry';
import { Clip, Ink, Joint, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const names = ['Stock', 'People', 'Papers'];
const tooth = 10;
const [tab, panel] = [5 * tooth, 15 * tooth];
const [few, many] = [10, 30];
const radiusOf = (teeth: number) => (teeth * tooth) / (2 * Math.PI);
const hub: Spot = { x: 240, y: 92 };
const [upper, lower] = [hub.y - radiusOf(few), hub.y + radiusOf(many)];
const row: Box = { x: hub.x - panel / 2, y: 8, w: panel, h: 27, r: 9 };
const opening: Box = { x: hub.x - panel / 2, y: 154, w: panel, h: 84, r: 10 };
const foot = 246;

const slant = Math.PI / 9;
const [tip, root] = [3, 3.7];
const involute = (angle: number) => Math.tan(angle) - angle;

const gear = (teeth: number) => {
  const radius = radiusOf(teeth);
  const base = radius * Math.cos(slant);
  const flank = [radius - root, base, radius, radius + tip / 2, radius + tip].map((far) => ({
    far,
    half: Math.PI / (2 * teeth) + involute(slant) - involute(Math.acos(Math.min(1, base / far))),
  }));
  const headings = Array.from({ length: teeth }, (_, index) => (index * 2 * Math.PI) / teeth);
  const spots = headings.flatMap((heading) => [
    ...flank.map(({ far, half }) => around(hub, far, heading - half)),
    ...flank.toReversed().map(({ far, half }) => around(hub, far, heading + half)),
  ]);
  return `${path(spots)}z`;
};

const rack = (left: number, length: number, y: number, up: number) => {
  const [wide, narrow] = [tooth / 4 + root * Math.tan(slant), tooth / 4 - tip * Math.tan(slant)];
  return Array.from({ length: length / tooth }, (_, index) => left + (index + 0.5) * tooth).flatMap(
    (x) => [
      { x: x - wide, y: y + up * root },
      { x: x - narrow, y: y - up * tip },
      { x: x + narrow, y: y - up * tip },
      { x: x + wide, y: y + up * root },
    ]
  );
};

const markerAt = (x: number) => {
  const [left, right, top] = [x - panel / 2, x + panel / 2, upper - root - 7];
  const teeth = path(rack(left, panel, upper, -1).toReversed()).replace('M', 'L');
  return `M${x - 19} 38h38a2 2 0 0 1 0 4h-13V${top}H${right - 2}a2 2 0 0 1 2 2V${upper - root}${teeth}H${left}V${top + 2}a2 2 0 0 1 2 -2H${x - 6}V42h-13a2 2 0 0 1 0 -4z`;
};

const [small, large] = [gear(few), gear(many)];
const holes = [hub.x - 31.5, hub.x + 31.5].map((x) => circle(x, hub.y, 6.5)).join('');
const edge = path(rack(0, 3 * panel, lower, 1));
const strip = `M0 ${lower + root}V${foot}H${3 * panel}V${lower + root}M${panel} ${foot}V${lower + root}M${2 * panel} ${foot}V${lower + root}`;

const stock = [54, 38, 62, 46].map((length, index) => {
  const y = 172 + index * 16;
  return `M18 ${y}h${length}M112 ${y}h20`;
});
const people = [178, 214].flatMap((y) =>
  [28, 88].map((x) => `${circle(panel + x, y, 9)}M${panel + x + 16} ${y - 4}h20m-20 8h12`)
);
const papers = [18, 60, 102].map(
  (x) => `M${2 * panel + x} 174h20l10 10v36h-30zm20 0v10h10m-23 12h16m-16 10h10`
);
const content = [...stock, ...people, ...papers].join('');

const placeAt = (time: number) => beat(time, 1, 1) + beat(time, 3, 1) - 2 * beat(time, 5, 1.5);

const Panels = ({ id, left }: { id: string; left: number }) => (
  <>
    <Clip id={`${id}-in`} d={box(opening)} />
    <Clip id={`${id}-out`} d={`M16 120h448v128h-448z${box(opening)}`} />
    <Tint d={box(opening)} />
    <g clipPath={`url(#${id}-out)`}>
      <g transform={`translate(${left} 0)`}>
        <Ink d={strip + content} opacity={0.22} />
        <Ink d={edge} />
      </g>
    </g>
    <g clipPath={`url(#${id}-in)`}>
      <g transform={`translate(${left} 0)`}>
        <Ink d={strip + content} opacity={0.6} />
      </g>
    </g>
    <Ink d={box(opening)} />
  </>
);

export const { Hero, Compact } = makePlan({
  loop: 6.6,
  still: 2.5,
  compact: { x: 84, y: 3, width: 312, height: 248 },
  draw: (time, id) => {
    const place = placeAt(time);

    return (
      <>
        <Ink as="detail" d={box(row)} />
        {names.map((name, index) => (
          <Label
            key={name}
            opacity={mix(1, 0.65, Math.min(1, Math.abs(place - index)))}
            x={row.x + (index + 0.5) * tab}
            y={row.y + row.h / 2}
          >
            {name}
          </Label>
        ))}
        <Panels id={id} left={hub.x - (place + 0.5) * panel} />
        <g transform={`rotate(${(place - 1) * 180} ${hub.x} ${hub.y})`}>
          <Solid d={large} />
          <Ink as="detail" d={holes} />
          <Solid d={small} />
          <Joint {...hub} />
        </g>
        <Solid d={markerAt(hub.x + (place - 1) * tab)} />
        <Label note anchor="start" x={318} y={106}>
          One wheel moves both
        </Label>
      </>
    );
  },
});
