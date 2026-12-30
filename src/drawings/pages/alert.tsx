import { beat, type Box, box, circle, mix, part, settle, soft, trip } from '@/drawings/geometry';
import { Lines, Plate } from '@/drawings/parts';
import { Ink, Label, makePlan, Span, Tint } from '@/drawings/plan';

const [left, top] = [56, 56];
const [wide, narrow] = [368, 216];
const line = 296;
const [low, tall] = [76, 112];
const button = { w: 64, h: 26, r: 7 };
const text = left + 46;
const scale = 448 / line;

const [shrinks, grows, takes] = [1, 4.9, 1.8];
const widthAt = (time: number) => mix(wide, narrow, trip(time, shrinks, grows, takes));
const moments = Array.from({ length: 170 }, (_, index) => index * 0.05);
const falls = moments.find((time) => widthAt(time) < line) ?? 0;
const lifts = moments.find((time) => time > grows && widthAt(time) > line) ?? 0;

const dropAt = (time: number) =>
  settle(part(time, falls, falls + 0.45)) - settle(part(time, lifts, lifts + 0.45));

const Words = ({ width }: { width: number }) => {
  const room = left + width - text - 18;
  return (
    <>
      <Label anchor="start" x={text} y={top + 26}>
        Hartmann does not answer
      </Label>
      <Lines lengths={[Math.min(150, room), Math.min(118, room)]} x={text} y={top + 44} />
    </>
  );
};

export const { Hero, Compact } = makePlan({
  loop: 7.8,
  still: 3.6,
  compact: { x: 44, y: 28, width: 392, height: 166 },
  draw: (time) => {
    const width = widthAt(time);
    const drop = dropAt(time);
    const height = mix(low, tall, drop);
    const frame: Box = { x: left, y: top, w: width, h: height, r: 12 };
    const right = left + width;
    const action: Box = {
      x: right - 16 - button.w,
      y: mix(top + (low - button.h) / 2, top + tall - button.h - 14, drop),
      ...button,
    };
    const pushes = Math.max(beat(time, shrinks, 0.3) - beat(time, shrinks + takes, 0.3), 0);

    return (
      <>
        <Ink as="axis" d={`M${left + line} ${top - 34}V${top + tall + 34}`} />
        <Label quiet x={left + line} y={top - 44}>
          448
        </Label>
        <Tint d={box(frame)} />
        <Ink d={box(frame)} />
        <Ink d={circle(left + 24, top + 26, 9)} />
        <Ink d={`M${left + 24} ${top + 21}v6M${left + 24} ${top + 30.5}v0.5`} />
        <Ink as="axis" d={`M${text - 6} ${top - 12}V${top + tall + 18}`} />
        <Words width={width} />
        <Plate at={action} name="Try again" />
        <Ink d={`M${right + 7} ${top + 8}v${height - 16}`} opacity={0.3 + 0.7 * pushes} />
        <Span at={top + tall + 42} foot={top + height + 6} from={left} to={right}>
          {`${Math.round(width * scale)}`}
        </Span>
        <Label
          opacity={soft(time, falls + 0.3, falls + 0.7) * (1 - soft(time, grows - 0.2, grows))}
          quiet
          x={left + line + 62}
          y={top + tall - 28}
        >
          The button drops
        </Label>
      </>
    );
  },
});
