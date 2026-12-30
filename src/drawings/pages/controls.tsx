import { beat, type Box, box, mix, settle, part, soft } from '@/drawings/geometry';
import { Ink, Label, makePlan, Tint } from '@/drawings/plan';

const top = 44;
const height = 168;
const left = 84;
const line = 352;
const [wide, narrow] = [440, 266];
const middle = top + height / 2 + 6;
const scale = 1.75;
const pad = 18;

const leaves = 1.1;
const returns = 5.7;
const takes = 1.6;

const edgeAt = (time: number) =>
  mix(wide, narrow, beat(time, leaves, takes) - beat(time, returns, takes));

const crosses = (from: number) => from + takes / 2;
const growthAt = (time: number) => {
  const up = settle(part(time, crosses(leaves), crosses(leaves) + 0.4));
  return up - settle(part(time, crosses(returns), crosses(returns) + 0.4));
};

const controlAt = (x: number, w: number, tall: number): Box => ({
  x,
  y: middle - (tall * scale) / 2,
  w,
  h: tall * scale,
  r: 10 * scale * 0.7,
});

const Height = ({ tall }: { tall: number }) => {
  const [from, to] = [middle - (tall * scale) / 2, middle + (tall * scale) / 2];
  const slash = (y: number) => `M${left - 24} ${y + 4}l8 -8`;
  return (
    <>
      <Ink
        as="guide"
        d={`M${left - 28} ${from}H${left + pad - 6}M${left - 28} ${to}H${left + pad - 6}`}
      />
      <Ink as="detail" d={`M${left - 20} ${from}V${to}${slash(from)}${slash(to)}`} />
      <Label anchor="end" x={left - 32} y={middle}>
        {Math.round(tall)}
      </Label>
    </>
  );
};

const Thumb = ({ around: { x, y, w, h }, opacity }: { around: Box; opacity: number }) => {
  const more = (44 * scale - h) / 2;
  return (
    <g opacity={opacity}>
      <Ink
        as="transfer"
        d={box({ x: x - more, y: y - more, w: w + 2 * more, h: h + 2 * more, r: 16 })}
      />
      <Label quiet x={x + w / 2} y={y - more - 12}>
        44 for a thumb
      </Label>
    </g>
  );
};

export const { Hero, Compact, Still } = makePlan({
  loop: 8.4,
  still: 4.4,
  compact: { x: 40, y: 32, width: 412, height: 192 },
  draw: (time) => {
    const edge = edgeAt(time);
    const tall = mix(32, 36, growthAt(time));
    const button = controlAt(edge - pad - 62, 62, tall);
    const field = controlAt(left + pad, button.x - left - pad - 10, tall);
    const thumb = soft(time, 2.9, 3.3) * (1 - soft(time, 5.2, 5.6));

    return (
      <>
        <Ink d={box({ x: left, y: top, w: edge - left, h: height, r: 14 })} />
        <Ink as="detail" d={`M${left} ${top + 24}H${edge}`} />
        <Ink as="axis" d={`M${line} ${top - 16}V${top + height + 16}`} />
        <Ink d={`M${edge} ${middle - 14}v28`} opacity={0.6} />
        <Tint d={box(button)} />
        <Ink d={box(field)} />
        <Ink d={box(button)} />
        <Label x={button.x + button.w / 2} y={middle}>
          Add
        </Label>
        <Label anchor="start" quiet x={field.x + 14} y={middle}>
          Site
        </Label>
        <Height tall={tall} />
        <Thumb around={button} opacity={thumb} />
        <Label quiet x={line} y={top - 26}>
          640
        </Label>
        <Label x={left + (narrow - left) / 2} y={top + height + 22}>
          Less room, bigger controls
        </Label>
      </>
    );
  },
});
