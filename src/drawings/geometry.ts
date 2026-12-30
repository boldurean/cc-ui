export type Spot = { x: number; y: number };
export type Box = Spot & { w: number; h: number; r: number };

const between = (value: number, low: number, high: number) => Math.min(Math.max(value, low), high);

export const part = (time: number, from: number, to: number) =>
  between((time - from) / (to - from), 0, 1);
export const mix = (from: number, to: number, share: number) => from + (to - from) * share;

export const ease = (share: number) =>
  share < 0.5 ? 4 * share ** 3 : 1 - (2 - 2 * share) ** 3 / 2;
export const settle = (share: number) => 1 - (1 - share) ** 3;
export const swing = (share: number) => (1 - Math.cos(Math.PI * share)) / 2;

export const soft = (value: number, from: number, to: number) => {
  const share = part(value, from, to);
  return share * share * (3 - 2 * share);
};

export const beat = (time: number, at: number, takes: number) => ease(part(time, at, at + takes));

export const runsEvenly = (share: number, soften = 0.06) => {
  const scale = 1 - soften;
  if (share < soften) return share ** 2 / (2 * soften * scale);
  if (share > scale) return 1 - (1 - share) ** 2 / (2 * soften * scale);
  return (share - soften / 2) / scale;
};

export const around = ({ x, y }: Spot, radius: number, heading: number): Spot => ({
  x: x + radius * Math.cos(heading),
  y: y + radius * Math.sin(heading),
});

export const middleOf = (from: Spot, to: Spot, share = 0.5): Spot => ({
  x: mix(from.x, to.x, share),
  y: mix(from.y, to.y, share),
});

export const morph = (from: Box, to: Box, share: number): Box => ({
  x: mix(from.x, to.x, share),
  y: mix(from.y, to.y, share),
  w: mix(from.w, to.w, share),
  h: mix(from.h, to.h, share),
  r: mix(from.r, to.r, share),
});

export const circle = (x: number, y: number, r: number) =>
  `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;

export const box = ({ x, y, w, h, r }: Box) =>
  `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}z`;

export const path = (spots: readonly Spot[]) =>
  spots.map(({ x, y }, index) => `${index === 0 ? 'M' : 'L'}${x} ${y}`).join('');

export const rod = (from: Spot, to: Spot, r = 4) => {
  const side = Math.atan2(to.y - from.y, to.x - from.x) + Math.PI / 2;
  const [dx, dy] = [r * Math.cos(side), r * Math.sin(side)];
  return `M${from.x + dx} ${from.y + dy}A${r} ${r} 0 0 1 ${from.x - dx} ${from.y - dy}L${to.x - dx} ${to.y - dy}A${r} ${r} 0 0 1 ${to.x + dx} ${to.y + dy}z`;
};

export const lineBetween = (from: Spot, to: Spot, start: number, end = start) => {
  const far = Math.hypot(to.x - from.x, to.y - from.y);
  if (far <= start + end) return '';
  const [dx, dy] = [(to.x - from.x) / far, (to.y - from.y) / far];
  return `M${from.x + dx * start} ${from.y + dy * start}L${to.x - dx * end} ${to.y - dy * end}`;
};

export const arrow = (tip: Spot, heading: number, size = 6) => {
  const left = around(tip, -size, heading + Math.PI / 4);
  const right = around(tip, -size, heading - Math.PI / 4);
  return path([left, tip, right]);
};

const turns = (count: number) => Array.from({ length: count * 2 }, (_, index) => index);

export const spring = (x: number, top: number, bottom: number, half: number, count = 4) =>
  path([
    { x, y: top },
    ...turns(count).map((index) => ({
      x: x + (index % 2 === 0 ? half : -half),
      y: mix(top, bottom, (index + 0.5) / (count * 2)),
    })),
    { x, y: bottom },
  ]);

export const springAcross = (y: number, left: number, right: number, half: number, count = 4) =>
  path([
    { x: left, y },
    ...turns(count).map((index) => ({
      x: mix(left, right, (index + 0.5) / (count * 2)),
      y: y + (index % 2 === 0 ? half : -half),
    })),
    { x: right, y },
  ]);

type Area = { left: number; right: number; top: number; bottom: number };

export const slants = ({ left, right, top, bottom }: Area, pitch = 12) => {
  const height = bottom - top;
  return Array.from(
    { length: Math.ceil((right - left + height) / pitch) },
    (_, index) => left + (index + 0.5) * pitch
  )
    .map((x) => `M${x} ${top}L${x - height} ${bottom}`)
    .join('');
};

export const areaOf = ({ x, y, w, h }: Omit<Box, 'r'>): Area => ({
  left: x,
  right: x + w,
  top: y,
  bottom: y + h,
});

export const shortNumbers = (d: string) =>
  d.replaceAll(/-?\d+\.\d{3,}(?:e-?\d+)?/g, (number) => `${Number(Number(number).toFixed(2))}`);

export const trip = (time: number, goes: number, returns: number, takes: number) =>
  beat(time, goes, takes) - beat(time, returns, takes);

export const seen = (time: number, from: number, to: number, fades = 0.25) =>
  soft(time, from, from + fades) * (1 - soft(time, to - fades, to));

type Stop = Spot & { at: number; takes?: number };

export const journey = (time: number, start: Spot, stops: readonly Stop[]) =>
  stops.reduce<Spot>(
    (place, { at, takes = 0.7, x, y }) => middleOf(place, { x, y }, beat(time, at - takes, takes)),
    start
  );

export const fold = (value: number, low: number, high: number) => {
  const room = high - low;
  const along = (((value - low) % (2 * room)) + 2 * room) % (2 * room);
  return low + (along > room ? 2 * room - along : along);
};

export const scaled = ({ x, y, w, h, r }: Box, from: Spot, by: number): Box => ({
  x: mix(from.x, x, by),
  y: mix(from.y, y, by),
  w: w * by,
  h: h * by,
  r: r * by,
});

export const cornersOf = ({ x, y, w, h }: Box): Spot[] => [
  { x, y },
  { x: x + w, y },
  { x: x + w, y: y + h },
  { x, y: y + h },
];
