import { type Box, box, circle, shortNumbers } from '@/drawings/geometry';
import { Clip, Ink, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const pitch = 24;
const radius = 6;
const middle = { x: 208, y: 128 };
const paper: Box = { x: middle.x - 130, y: 10, w: 260, h: 236, r: 0 };
const panel: Box = { x: middle.x - 150, y: 80, w: 300, h: 96, r: 12 };
const rows = [106, 130];

const tracks = [
  { holes: 4, starts: 0.89 },
  { holes: 3, starts: 0.58 },
  { holes: 5, starts: 0.57 },
  { holes: 4, starts: 0.63 },
  { holes: 3, starts: 0.45 },
  { holes: 4, starts: 0.06 },
  { holes: 5, starts: 0.24 },
  { holes: 3, starts: 0 },
  { holes: 4, starts: 0.36 },
  { holes: 5, starts: 0.27 },
].map((track, index) => ({ ...track, x: middle.x + (index - 4.5) * pitch }));

const roller = 28;
const flat = paper.h / 2 - roller;
const length = 2 * flat + Math.PI * roller;
const loop = 8;
const slot = 22;

const punched = tracks.flatMap(({ holes, starts, x }) =>
  Array.from({ length: holes }, (_, index) => ({ x, at: ((index + starts) / holes) * length }))
);

const heightAt = (along: number) => {
  const over = Math.max(Math.abs(along) - flat, 0);
  const bent = roller * Math.sin(Math.min(over / roller, Math.PI / 2));
  return middle.y - Math.sign(along) * (Math.min(Math.abs(along), flat) + bent);
};

const holeAt = (x: number, along: number) => {
  const half = slot / 2;
  const [top, high] = [heightAt(along + half), heightAt(along + half - radius)];
  const [low, bottom] = [heightAt(along + radius - half), heightAt(along - half)];
  return `M${x - radius} ${high}A${radius} ${high - top} 0 0 1 ${x + radius} ${high}V${low}A${radius} ${bottom - low} 0 0 1 ${x - radius} ${low}z`;
};

const holesAt = (time: number) =>
  punched
    .map(({ x, at }) => holeAt(x, ((at + (length * time) / loop) % length) - length / 2))
    .join('');

const openings = rows.flatMap((y) => tracks.map(({ x }) => circle(x, y, radius))).join('');
const axles = [paper.y + roller, paper.y + paper.h - roller];

const Rollers = () => (
  <>
    <Ink
      as="axis"
      d={axles.map((y) => `M${paper.x - 26} ${y}H${paper.x + paper.w + 26}`).join('')}
    />
    {axles.map((y) => (
      <Solid key={y} d={box({ x: paper.x - 14, y: y - 5, w: paper.w + 28, h: 10, r: 3 })} />
    ))}
  </>
);

export const { Hero, Compact } = makePlan({
  loop,
  still: 2,
  compact: { x: 46, y: 2, width: 324, height: 252 },
  draw: (time, id) => {
    const holes = holesAt(time);

    return (
      <>
        <Rollers />
        <Solid d={box(paper)} />
        <Tint d={box(paper)} />
        <Solid d={holes} />
        <Solid d={box(panel)} />
        <Ink as="detail" d={openings} />
        <Clip id={`${id}-openings`} d={openings} />
        <path clipPath={`url(#${id}-openings)`} d={shortNumbers(holes)} fill="currentColor" />
        <Label x={middle.x} y={panel.y + panel.h - 17}>
          Loading 142 bins
        </Label>
        <Label anchor="start" quiet x={panel.x + panel.w + 14} y={110}>
          There is no
        </Label>
        <Label anchor="start" quiet x={panel.x + panel.w + 14} y={127}>
          shared beat
        </Label>
      </>
    );
  },
});
