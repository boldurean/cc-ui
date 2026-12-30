import {
  areaOf,
  around,
  arrow,
  beat,
  type Box,
  box,
  mix,
  part,
  path,
  soft,
} from '@/drawings/geometry';
import { Dot, Ink, Joint, Label, makePlan, Span } from '@/drawings/plan';

const row = { x: 24, w: 88, h: 24, r: 6 };
const others = [66, 98, 162];
const lane = 130;
const rail = { left: 120, right: 456, top: 124, bottom: 160 };
const gate = { x: 292, y: 112 };
const flap = 47;
const waits = 172;
const away = 352;

const rowAt = (x: number, y = lane): Box => ({ ...row, x, y });

const placeAt = (time: number) => {
  const out = beat(time, 0.7, 0.9) - beat(time, 2.5, 0.8) + beat(time, 4.2, 0.9);
  return mix(mix(row.x, waits, out), away, beat(time, 5.7, 1.2));
};

const swingAt = (x: number) =>
  part(x + row.w, gate.x, gate.x + 34) * (1 - soft(x, gate.x - 4, gate.x + 24));

const List = () => (
  <>
    <Ink as="detail" d={others.map((y) => box(rowAt(row.x, y))).join('')} />
    <Ink as="detail" d="M36 78h44M36 110h58M36 174h36" />
    <Ink as="hidden" d={box(rowAt(row.x)) + box(rowAt(away))} />
    <Ink
      as="detail"
      d={`M${rail.left} ${rail.top}H${rail.right}M${rail.left} ${rail.bottom}H${rail.right}`}
    />
  </>
);

const Moved = ({ x, opacity }: { x: number; opacity: number }) => (
  <g opacity={opacity}>
    <Ink d={box(rowAt(x))} />
    <Ink as="detail" d={`M${x + 12} ${lane + row.h / 2}h50`} />
  </g>
);

const Gate = ({ swing }: { swing: number }) => (
  <>
    <Ink d={box({ x: gate.x - 10, y: rail.bottom - 9, w: 8, h: 8, r: 1 })} />
    <Ink
      as="transfer"
      d={`M${gate.x} ${gate.y + flap}A${flap} ${flap} 0 0 0 ${gate.x + flap} ${gate.y}`}
    />
    <Ink d={path([gate, around(gate, flap, Math.PI / 2 - swing * 1.35)])} />
    <Joint {...gate} r={4.5} />
    <Dot {...gate} r={1} />
  </>
);

const Notes = () => (
  <>
    <Span from={rail.left + 8} to={gate.x} at={86} foot={rail.top - 4}>
      Undo brings it back
    </Span>
    <Span from={gate.x} to={rail.right} at={86} foot={rail.top - 4}>
      Gone for good
    </Span>
    <Label x={gate.x} y={42}>
      Ask here
    </Label>
    <Label quiet x={gate.x + 62} y={areaOf(rowAt(away)).bottom + 26}>
      Opens one way
    </Label>
  </>
);

export const { Hero, Compact, Still } = makePlan({
  loop: 9.4,
  still: 1.9,
  compact: { x: 18, y: 58, width: 444, height: 134 },
  draw: (time) => {
    const x = placeAt(time);
    const undo = soft(time, 1.6, 1.9) * (1 - soft(time, 2.5, 2.8));
    const middle = lane + row.h / 2;

    return (
      <>
        <List />
        <Moved x={x} opacity={1 - soft(time, 7.6, 8.2)} />
        <Moved x={row.x} opacity={soft(time, 8.7, 9.2)} />
        <Gate swing={swingAt(x)} />
        <Ink as="transfer" d={`M${waits - 6} ${middle}H${rail.left + 6}`} opacity={undo} />
        <Ink d={arrow({ x: rail.left + 3, y: middle }, Math.PI)} opacity={0.6 * undo} />
        <Notes />
      </>
    );
  },
});
