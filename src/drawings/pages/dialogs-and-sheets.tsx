import { areaOf, type Box, box, ease, mix, morph, part, slants, soft } from '@/drawings/geometry';
import { Clip, Ink, Label, makePlan } from '@/drawings/plan';

const wide: Box = { x: 32, y: 30, w: 296, h: 186, r: 12 };
const phone: Box = { x: 128, y: 30, w: 104, h: 186, r: 12 };
const control: Box = { x: 56, y: 52, w: 52, h: 18, r: 6 };

type Kind = { name: string; job: string; page: Box; shape: Box; waits: number };

const popover: Kind = {
  name: 'Popover',
  job: 'One control',
  page: wide,
  shape: { x: 56, y: 76, w: 108, h: 66, r: 8 },
  waits: 0,
};
const kinds: Kind[] = [
  popover,
  {
    name: 'Dialog',
    job: 'A short task',
    page: wide,
    shape: { x: 112, y: 74, w: 136, h: 98, r: 10 },
    waits: 1,
  },
  {
    name: 'Sheet',
    job: 'Details, or a longer task',
    page: wide,
    shape: { x: 204, y: 36, w: 118, h: 174, r: 8 },
    waits: 1,
  },
  {
    name: 'Drawer',
    job: 'The same, on a phone',
    page: phone,
    shape: { x: 134, y: 122, w: 92, h: 88, r: 8 },
    waits: 1,
  },
];
const stays = 1.5;
const takes = 2.3;

const kindAt = (time: number) => {
  const now = Math.floor(time / takes);
  const from = kinds.at(now) ?? popover;
  const to = kinds.at((now + 1) % kinds.length) ?? popover;
  const share = ease(part(time, now * takes + stays, (now + 1) * takes));
  return {
    page: morph(from.page, to.page, share),
    shape: morph(from.shape, to.shape, share),
    waits: mix(from.waits, to.waits, share),
    named: share < 0.5 ? from : to,
    said: Math.max(1 - soft(share, 0, 0.25), soft(share, 0.75, 1)),
  };
};

const shareOf = (shape: Box, page: Box) =>
  Math.round((100 * shape.w * shape.h) / (page.w * page.h));

export const { Hero, Compact, Still } = makePlan({
  loop: kinds.length * takes,
  still: 2.9,
  compact: { x: 26, y: 24, width: 308, height: 198 },
  draw: (time, id) => {
    const { page, shape, waits, named, said } = kindAt(time);

    return (
      <>
        <Clip id={`${id}-waits`} d={box(page) + box(shape)} />
        <Ink as="hatch" clip={`${id}-waits`} d={slants(areaOf(wide))} opacity={waits} />
        <Ink as="detail" d={box(page)} />
        <Ink as="detail" d={box(control)} opacity={1 - waits} />
        <Ink d={box(shape)} />
        <Ink as="axis" d={`M${wide.x + wide.w / 2} 16V230`} opacity={0.6} />
        <Label anchor="start" opacity={said} x={352} y={92}>
          {named.name}
        </Label>
        <Label quiet anchor="start" opacity={said} x={352} y={110}>
          {named.job}
        </Label>
        <Label quiet anchor="start" x={352} y={140}>
          {`${shareOf(shape, page)}% of the page`}
        </Label>
      </>
    );
  },
});
