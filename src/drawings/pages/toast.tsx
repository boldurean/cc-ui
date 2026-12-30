import { type Box, box, journey, mix, part, path, seen, settle, soft } from '@/drawings/geometry';
import { Lines, Plate, Pointer } from '@/drawings/parts';
import { Clip, Ink, Joint, Label, makePlan } from '@/drawings/plan';

const screen: Box = { x: 40, y: 88, w: 400, h: 156, r: 14 };
const toast = { w: 190, h: 50, r: 10 };
const edge = 16;
const rest = { x: screen.x + screen.w - toast.w - edge, y: screen.y + screen.h - toast.h - edge };

const rail = { from: 88, to: 420, y: 44 };
const seconds = [0, 1, 2, 3, 4, 5];
const xOf = (second: number) => mix(rail.from, rail.to, second / 5);

const comes = 0.5;
const [enters, exits] = [2.6, 4.8];
const second = 0.95;
const halt = (enters - comes) / second;
const leaves = exits + (5 - halt) * second;
const loop = leaves + 1.6;

const clockAt = (time: number) =>
  Math.min(
    5,
    time < enters ? Math.max(0, time - comes) / second : halt + Math.max(0, time - exits) / second
  );

const Rail = ({ at, held }: { at: number; held: number }) => (
  <>
    <Ink
      as="detail"
      d={`M${rail.from} ${rail.y}H${rail.to}${seconds.map((one) => `M${xOf(one)} ${rail.y - 5}v10`).join('')}`}
    />
    <Ink d={`M${rail.from} ${rail.y}H${xOf(at)}`} />
    {seconds.map((one) => (
      <Label key={one} quiet x={xOf(one)} y={rail.y - 18}>
        {one}
      </Label>
    ))}
    <Joint x={xOf(at)} y={rail.y} r={5} />
    <Label note opacity={held} x={xOf(at)} y={rail.y + 20}>
      Waits while you read
    </Label>
  </>
);

export const { Hero, Compact } = makePlan({
  loop,
  still: 3.6,
  compact: { x: 32, y: 14, width: 416, height: 236 },
  draw: (time, id) => {
    const rises = settle(part(time, comes - 0.35, comes + 0.1));
    const out = soft(time, leaves, leaves + 0.4);
    const x = rest.x + 230 * out;
    const y = mix(screen.y + screen.h + 4, rest.y, rises);
    const held = seen(time, enters, exits + 0.2, 0.2);
    const pointer = journey(time, { x: 150, y: 150 }, [
      { at: enters, takes: 0.7, x: rest.x + 104, y: rest.y + 34 },
      { at: exits + 0.6, takes: 0.7, x: 150, y: 150 },
    ]);

    return (
      <>
        <Rail at={clockAt(time)} held={held} />
        <Clip id={`${id}-screen`} d={box(screen)} />
        <Ink d={box(screen)} />
        <Lines lengths={[92, 130, 74]} pitch={22} x={screen.x + 24} y={screen.y + 32} />
        <g clipPath={`url(#${id}-screen)`}>
          <Plate at={{ x, y, ...toast }} tint={1 + held} />
          <Label anchor="start" x={x + 16} y={y + 18}>
            Order sent
          </Label>
          <Ink as="detail" d={`M${x + 16} ${y + 35}h84`} />
          <Plate at={{ x: x + 134, y: y + 14, w: 44, h: 22, r: 6 }} name="Undo" />
        </g>
        <Ink
          as="guide"
          d={path([
            { x: rest.x + toast.w, y: rest.y - 12 },
            { x: rest.x + toast.w, y: screen.y + screen.h },
          ])}
        />
        <Ink as="guide" d={`M${rest.x - 12} ${rest.y + toast.h}H${screen.x + screen.w}`} />
        <Pointer {...pointer} />
      </>
    );
  },
});
