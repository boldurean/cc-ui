import { beat, box, mix, part, slants, soft } from '@/drawings/geometry';
import { Plate } from '@/drawings/parts';
import { Clip, Ink, Joint, Label, makePlan, Solid, Words } from '@/drawings/plan';

const line = 28;
const [left, top, back, bottom] = [108, 40, 386, 240];
const floorAt = (lines: number) => top + 16 + lines * line;
const rowAt = (row: number) => top + 8 + (row + 0.5) * line;

const pivot = 346;
const claw = { reach: 34, tip: 22, lock: 10 };
const lever = 'M-5 33.6V0.7L-13.9 -23.7A5 5 0 0 1 -4.5 -27.1L5 -1V9L22 25.9A34 34 0 0 1 -5 33.6z';
const ledge = Math.sqrt(claw.reach ** 2 - claw.lock ** 2);
const [tooth, valley] = [pivot + claw.lock, pivot + claw.tip + 1];
const headingOf = (across: number) => Math.asin(across / claw.reach);
const released = headingOf(claw.tip) - headingOf(claw.lock);

const ledges = [5, 4, 3, 2].map((lines) => floorAt(lines) + ledge);
const post = `M${back} ${top + 12}V${bottom}H${tooth + 5}${ledges.map((y) => `L${tooth} ${y}H${valley}`).join('')}V${top}`;

const start = left + 16;
const [touches, end] = [pivot - 13.3, pivot - 3.8];
const rows = [
  { row: 2, from: 0.2, to: 1.7, reach: end },
  { row: 3, from: 2.2, to: 3.7, reach: end },
  { row: 4, from: 4.1, to: 4.9, reach: 230 },
];
const drops = [1.7, 3.7];
const [clears, rises] = [6, 6.3];

const fallAt = (time: number) =>
  drops.reduce((sum, at) => sum + part(time, at, at + 0.24) ** 2, 0) - 2 * beat(time, rises, 0.9);

const leanAt = (time: number, fall: number) => {
  const between = fall % 1;
  if (between > 0.001 && between < 0.999)
    return headingOf(claw.tip) - headingOf(mix(claw.lock, claw.tip, between));
  const typing = rows.find(({ from, to }) => time > from && time < to);
  const nose = typing ? mix(start, typing.reach, part(time, typing.from, typing.to)) : start;
  return released * part(nose, touches, end);
};

const Text = ({ time }: { time: number }) => {
  const kept = 1 - soft(time, clears, clears + 0.3);
  const typed = rows.filter(({ from }) => time > from);
  const last = typed.at(-1) ?? { row: 2, from: 0, to: 1, reach: start };
  const caret = mix(start, last.reach, part(time, last.from, last.to));
  return (
    <>
      <Ink as="detail" d={`M${start} ${rowAt(0)}H${end}M${start} ${rowAt(1)}H${end}`} />
      <g opacity={kept}>
        <Ink
          as="detail"
          d={typed
            .map(
              ({ row, from, to, reach }) =>
                `M${start} ${rowAt(row)}H${mix(start, reach, part(time, from, to))}`
            )
            .join('')}
        />
        <Ink d={`M${caret} ${rowAt(last.row) - 8}v16`} opacity={soft(time, 0, 0.2)} />
      </g>
    </>
  );
};

const slash = (x: number, y: number) => `M${x - 4} ${y + 4}l8 -8`;

const Sizes = ({ floor, lines }: { floor: number; lines: number }) => {
  const [upper, lower] = [floorAt(3) + ledge, floorAt(4) + ledge];
  const [own, one] = [left - 22, back + 16];
  return (
    <Words>
      <Ink
        as="guide"
        d={`M${left - 6} ${top}H${own - 5}M${left - 6} ${floor}H${own - 5}M${back + 6} ${upper}H${one + 5}M${back + 6} ${lower}H${one + 5}`}
      />
      <Ink
        as="detail"
        d={`M${own} ${top}V${floor}M${one} ${upper}V${lower}${slash(own, top)}${slash(own, floor)}${slash(one, upper)}${slash(one, lower)}`}
      />
      <Label anchor="end" x={own - 12} y={(top + floor) / 2}>
        {`${lines} lines`}
      </Label>
      <Label anchor="start" x={one + 12} y={(upper + lower) / 2}>
        1 line
      </Label>
    </Words>
  );
};

export const { Hero, Compact } = makePlan({
  loop: 7.4,
  still: 3.66,
  compact: { x: 98, y: 30, width: 298, height: 218 },
  draw: (time, id) => {
    const fall = fallAt(time);
    const floor = floorAt(3 + fall);
    const turned = (leanAt(time, fall) * 180) / Math.PI;

    return (
      <>
        <Clip id={`${id}-post`} d={`${post}H${back}z`} />
        <Ink
          as="hatch"
          clip={`${id}-post`}
          d={slants({ left: tooth, right: back, top, bottom }, 8)}
        />
        <Ink
          d={`M${left} ${floor}V${top + 12}a12 12 0 0 1 12 -12H${back - 12}a12 12 0 0 1 12 12${post}`}
        />
        <Ink as="guide" d={`M${left} ${floor}V${bottom}`} />
        <Text time={time} />
        <Ink as="detail" d={`M${left + 30} ${floor}v16M${left + 62} ${floor}v16`} />
        <Plate at={{ x: left + 14, y: floor + 16, w: 64, h: 26, r: 7 }} name="Send" />
        <Solid d={box({ x: left, y: floor - 3, w: pivot - left + 3, h: 6, r: 3 })} />
        <g transform={`translate(${pivot} ${floor}) rotate(${turned})`}>
          <Solid d={lever} />
        </g>
        <Joint x={pivot} y={floor} r={2.5} />
        <Sizes floor={floor} lines={Math.round(3 + fall)} />
        <Label quiet anchor="start" x={left + 1} y={top - 14}>
          Delivery note
        </Label>
      </>
    );
  },
});
