import { areaOf, beat, type Box, box, mix, morph, slants, soft } from '@/drawings/geometry';
import { Clip, Ink, Label, makePlan } from '@/drawings/plan';

const page: Box = { x: 36, y: 30, w: 296, h: 196, r: 12 };
const trigger: Box = { x: 56, y: 48, w: 52, h: 20, r: 6 };
const dialog: Box = { x: 92, y: 72, w: 184, h: 112, r: 12 };
const cross: Box = { x: 246, y: 84, w: 16, h: 16, r: 5 };
const field: Box = { x: 108, y: 112, w: 152, h: 22, r: 6 };
const cancel: Box = { x: 160, y: 150, w: 46, h: 20, r: 6 };
const save: Box = { x: 214, y: 150, w: 46, h: 20, r: 6 };
const layers = { page: 382, backdrop: 412, dialog: 442, thick: 6 };
const middle = { x: page.x + page.w / 2, y: 128 };

const ringOf = ({ x, y, w, h, r }: Box): Box => ({
  x: x - 4,
  y: y - 4,
  w: w + 8,
  h: h + 8,
  r: r + 4,
});

const visits = [
  { at: 1.75, takes: 0.6, on: ringOf(field) },
  { at: 3, takes: 0.4, on: ringOf(cancel) },
  { at: 3.9, takes: 0.4, on: ringOf(save) },
  { at: 4.8, takes: 0.5, on: ringOf(cross) },
  { at: 5.8, takes: 0.5, on: ringOf(field) },
  { at: 6.9, takes: 0.5, on: dialog },
];

const focusAt = (time: number) =>
  visits.reduce((ring, { at, takes, on }) => morph(ring, on, beat(time, at, takes)), dialog);

const plate = (x: number, { y, h }: Box) =>
  box({ x: x - layers.thick / 2, y, w: layers.thick, h, r: 2 });

const Page = ({ id, shape, open }: { id: string; shape: Box; open: number }) => (
  <>
    <Clip id={`${id}-waits`} d={box(page) + box(shape)} />
    <Ink as="hatch" clip={`${id}-waits`} d={slants(areaOf(page))} opacity={0.8 * open} />
    <Ink as="detail" d={box(page) + box(trigger)} />
    <Ink as="axis" d={`M${middle.x} 16V234M20 ${middle.y}H462`} opacity={0.6} />
    <Ink as="hidden" d={box(dialog)} opacity={1 - open} />
  </>
);

const Inside = ({ time, open }: { time: number; open: number }) => (
  <>
    <g opacity={soft(open, 0.85, 1)}>
      <Ink
        as="detail"
        d={`${box(field)}${box(cancel)}${box(save)}M108 92h64M${cross.x + 4} ${cross.y + 4}l8 8m0 -8l-8 8`}
      />
    </g>
    <Ink d={box(focusAt(time))} opacity={open > 0.999 ? 1 : 0} />
  </>
);

const Side = ({ shape, open }: { shape: Box; open: number }) => {
  const front = mix(layers.page, layers.dialog, open);
  const edge = shape.x + shape.w - shape.r;
  return (
    <>
      <Ink as="guide" d={`M${edge} ${shape.y}H${front}M${edge} ${shape.y + shape.h}H${front}`} />
      <Ink d={plate(layers.page, page)} />
      <Ink
        as="hidden"
        d={plate(layers.backdrop, page) + plate(layers.dialog, dialog)}
        opacity={1 - open}
      />
      <Ink as="detail" d={plate(mix(layers.page, layers.backdrop, open), page)} />
      <Ink d={plate(front, shape)} />
    </>
  );
};

export const { Hero, Compact, Still } = makePlan({
  loop: 9,
  still: 2.6,
  compact: { x: 20, y: 24, width: 440, height: 208 },
  draw: (time, id) => {
    const open = beat(time, 0.8, 1) - beat(time, 7.3, 1);
    const shape = morph(ringOf(trigger), dialog, open);

    return (
      <>
        <Page id={id} shape={shape} open={open} />
        <Inside time={time} open={open} />
        <Ink d={box(shape)} />
        <Side shape={shape} open={open} />
        <Label quiet x={layers.page} y={242}>
          Page
        </Label>
        <Label quiet x={layers.backdrop} y={16}>
          Backdrop
        </Label>
        <Label note x={layers.dialog} y={200}>
          Dialog
        </Label>
        <Label quiet x={middle.x} y={244}>
          Focus goes in, round, and back
        </Label>
      </>
    );
  },
});
