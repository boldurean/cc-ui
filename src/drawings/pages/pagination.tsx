import { around, type Box, box, part, seen, soft, type Spot, swing } from '@/drawings/geometry';
import { Plate } from '@/drawings/parts';
import { Clip, Dot, Ink, Joint, Label, makePlan, Tint, Words } from '@/drawings/plan';

const rows = [52, 38, 60, 44, 56];
const pitch = 14;
const page = rows.length * pitch;
const sheets = [2, 3, 4, 5, 6];
const film = { left: 58, right: 238, top: 8, bottom: 194 };
const gate: Box = { x: 70, y: 66, w: 144, h: page, r: 8 };
const notch = { deep: 16, half: 4 };
const foot = 224;

const cam: Spot = { x: 333, y: gate.y + page / 2 };
const [rounding, rim, arm] = [10, 7, 22];
const side = page + 2 * rounding;
const sixth = Math.PI / 3;
const whole = 6 * sixth;

const rise = (angle: number) => (angle < sixth ? 1 - Math.cos(angle) : Math.cos(2 * sixth - angle));
const riseFrom = (angle: number, from: number) =>
  rise(2 * sixth * part(angle, from, from + 2 * sixth));
const reach = (heading: number) => {
  const angle = (heading + whole) % whole;
  return page * (1 - riseFrom(angle, sixth) + riseFrom(angle, 4 * sixth));
};

const [near, far] = [around(cam, page, 0), around(cam, page, sixth)];
const arcs = [cam, far, near, cam, far, near].map((center, turn) => {
  const radius = turn % 2 === 0 ? page + rounding : rounding;
  const { x, y } = around(center, radius, (turn + 1) * sixth);
  return `A${radius} ${radius} 0 0 1 ${x} ${y}`;
});
const camShape = `M${near.x + rounding} ${near.y}${arcs.join('')}`;

const takes = 1.6;
const presses = [
  { at: 0.6, by: 1 },
  { at: 2.6, by: 1 },
  { at: 4.6, by: -1 },
  { at: 6.6, by: -1 },
];
const turnedAt = (time: number) =>
  presses.reduce((sum, { at, by }) => sum + by * swing(part(time, at, at + takes)), 0);
const pressedAt = (time: number, way: number) =>
  Math.max(
    ...presses.map(({ at, by }) => (by === way ? seen(time, at - 0.15, at + 0.35, 0.12) : 0))
  );

const Film = ({ id, pulled }: { id: string; pulled: number }) => {
  const tops = sheets.map((sheet) => gate.y + (sheet - 3 - pulled) * page);
  const lines = tops.flatMap((top) => [
    ...rows.map((length, row) => {
      const y = top + (row + 0.5) * pitch;
      return `M${gate.x + 16} ${y}h${length}M${gate.x + 102} ${y}h26`;
    }),
    `M${film.left} ${top}H${film.right - notch.deep}`,
  ]);
  const notches = tops.map(
    (top) => `V${top - notch.half}h${-notch.deep}v${2 * notch.half}h${notch.deep}`
  );
  return (
    <>
      <Clip id={`${id}-in`} d={box(gate)} />
      <Clip id={`${id}-out`} d={`M0 ${film.top}H480V${film.bottom}H0z${box(gate)}`} />
      <Ink clip={`${id}-out`} d={lines.join('')} opacity={0.22} />
      <Ink
        clip={`${id}-out`}
        d={`M${film.left} 0V256M${film.right} 0${notches.join('')}V256`}
        opacity={0.6}
      />
      <Tint d={box(gate)} />
      <Ink clip={`${id}-in`} d={lines.join('')} opacity={0.6} />
      <Ink d={box(gate)} />
    </>
  );
};

const Claw = ({ angle }: { angle: number }) => {
  const x = cam.x - rounding - reach(1.5 * sixth - angle);
  const y = cam.y - rounding - reach(3 * sixth - angle);
  const size = side + 2 * rim;
  const outer: Box = { x: x - rim, y: y - rim, w: size, h: size, r: 10 };
  return (
    <>
      <Ink
        d={`M${outer.x} ${y + side / 2 - 4}h${3 - arm}a3 3 0 0 0 -3 3v2a3 3 0 0 0 3 3h${arm - 3}`}
      />
      <Ink d={box(outer) + box({ x, y, w: side, h: side, r: 3 })} />
      <g transform={`rotate(${((angle - 4.5 * sixth) * 180) / Math.PI} ${cam.x} ${cam.y})`}>
        <Tint d={camShape} opacity={1.6} />
        <Ink d={camShape} />
      </g>
      <Joint {...cam} r={4} />
      <Dot {...cam} />
    </>
  );
};

const Digits = ({ pulled }: { pulled: number }) =>
  [3, 4, 5].map((sheet) => {
    const ahead = sheet - 3 - pulled;
    return (
      <Label
        key={sheet}
        anchor="end"
        x={129}
        y={foot + ahead * 14}
        opacity={1 - soft(Math.abs(ahead), 0.1, 0.6)}
      >
        {`${sheet}`}
      </Label>
    );
  });

export const { Hero, Compact } = makePlan({
  loop: 8.8,
  still: 2.35,
  compact: { x: 46, y: 0, width: 386, height: 246 },
  draw: (time, id) => {
    const turned = turnedAt(time);
    const angle = (turned % 1) * whole;
    const pulled = Math.floor(turned) + riseFrom(angle, 0);

    return (
      <>
        <Film id={id} pulled={pulled} />
        <Claw angle={angle} />
        <Plate at={{ x: 80, y: foot - 12, w: 24, h: 24, r: 7 }} tint={2.6 * pressedAt(time, -1)} />
        <Plate at={{ x: 180, y: foot - 12, w: 24, h: 24, r: 7 }} tint={2.6 * pressedAt(time, 1)} />
        <Ink d={`M94 ${foot - 4}l-4 4 4 4M190 ${foot - 4}l4 4 -4 4`} />
        <Words>
          <Digits pulled={pulled} />
        </Words>
        <Label anchor="start" x={133} y={foot}>
          of 22
        </Label>
        <Label note x={cam.x} y={foot}>
          One press, one page
        </Label>
      </>
    );
  },
});
