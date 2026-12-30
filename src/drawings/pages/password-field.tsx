import { beat, type Box, box, circle, mix, part, rod, settle } from '@/drawings/geometry';
import { Clip, Dot, Ink, Joint, Label, makePlan, Solid } from '@/drawings/plan';

const pitch = 24;
const field: Box = { x: 36, y: 122, w: 268, h: 48, r: 10 };
const line = field.y + field.h / 2;
const edge = field.x + field.w;
const letters = [...'Cork+Rack7'].map((letter, index) => ({
  letter,
  x: field.x + field.w / 2 + (index - 4.5) * pitch,
}));

const way = 60;
const eye = { x: 388, y: line - way / 2, half: 56 };

const [opens, closes] = [0.9, 4.2];
const loop = 6;

const liftAt = (time: number) =>
  way * (beat(time, opens, 0.8) - settle(part(time, closes, closes + 0.6)));

const lidsAt = (level: number) => {
  const [left, right] = [eye.x - eye.half, eye.x + eye.half];
  const [below, above] = [2 * line - eye.y, 2 * level - eye.y];
  return `M${left} ${eye.y}Q${eye.x} ${below} ${right} ${eye.y}Q${eye.x} ${above} ${left} ${eye.y}z`;
};

const Eye = ({ id, level }: { id: string; level: number }) => {
  const looks = eye.x - mix(10, 0, (level - line + way) / way);
  return (
    <>
      <Clip id={`${id}-lids`} d={lidsAt(level)} />
      <g clipPath={`url(#${id}-lids)`}>
        <Ink d={circle(looks, eye.y, 17)} />
        <Dot x={looks} y={eye.y} r={6} />
      </g>
      <Ink d={lidsAt(level)} />
    </>
  );
};

const Shutter = ({ level }: { level: number }) => (
  <>
    <Solid d={box({ ...field, y: level - field.h / 2 })} />
    {letters.map(({ x }) => (
      <Dot key={x} x={x} y={level} r={3.5} />
    ))}
  </>
);

export const { Hero, Compact } = makePlan({
  loop,
  still: 2.6,
  compact: { x: 24, y: 28, width: 432, height: 172 },
  draw: (time, id) => {
    const lift = liftAt(time);
    const level = line - lift;
    const between = letters.map(({ x }) => `M${x} ${level + 8}V${line - 9}`);

    return (
      <>
        <Solid d={box(field)} />
        {letters.map(({ letter, x }) => (
          <Label key={x} x={x} y={line}>
            {letter}
          </Label>
        ))}
        <Shutter level={level} />
        {lift > 17 ? <Ink as="guide" d={between.join('')} opacity={2} /> : null}
        <Solid d={rod({ x: edge + 3, y: level }, { x: eye.x, y: level }, 3)} />
        <Eye id={id} level={level} />
        <Joint x={eye.x} y={level} r={4.5} />
        <Label quiet x={field.x + field.w / 2} y={210}>
          The letters stay where they are
        </Label>
      </>
    );
  },
});
